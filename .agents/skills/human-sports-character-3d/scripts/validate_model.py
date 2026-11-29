#!/usr/bin/env python3
"""Inspect a local glTF/GLB and record evidence-based character quality scores."""

import argparse
import json
import math
import sys
from pathlib import Path

from gltf_io import AssetError, DecoderRequired, Gltf, get, image_size


CRITERIA = (
    "anatomy", "face", "materials", "topology", "deformation",
    "animation", "biomechanics", "optimization", "mobile", "in_game",
)


def quality_review(path, threshold):
    document = json.loads(path.read_text(encoding="utf-8")) if path else {}
    criteria = {}
    for name in CRITERIA:
        value = document.get(name)
        if value is None:
            criteria[name] = {"score": None, "evidence": []}
            continue
        points, evidence = value.get("score"), value.get("evidence")
        if type(points) is not int or not 0 <= points <= 100:
            raise AssetError(f"Review {name}: score must be an integer from 0 to 100")
        if not isinstance(evidence, list) or not evidence or not all(isinstance(item, str) and item.strip() for item in evidence):
            raise AssetError(f"Review {name}: list actual evidence, such as screenshot or profiling records")
        criteria[name] = {"score": points, "evidence": evidence}
    missing = [name for name, value in criteria.items() if value["score"] is None]
    score = None if missing else round(sum(value["score"] for value in criteria.values()) / len(criteria), 1)
    status = "incomplete" if score is None else "pass" if score >= threshold else "below_threshold"
    return {"status": status, "overall_score": score, "requisite_score": threshold, "criteria": criteria, "missing": missing}


def mesh_metrics(asset, options, errors, warnings):
    doc = asset.document
    nodes, meshes, skins = [doc.get(name, []) for name in ("nodes", "meshes", "skins")]
    skin_limits, joint_names = {}, set()
    for index, skin in enumerate(skins):
        joints = skin["joints"]
        if not joints or len(joints) != len(set(joints)):
            errors.append(f"Skin {index}: joints must be a nonempty list without duplicates")
        for joint in joints:
            joint_names.add(get(nodes, joint, "joint").get("name", ""))
        if "inverseBindMatrices" in skin:
            accessor = skin["inverseBindMatrices"]
            matrices = asset.accessor(accessor)
            if matrices["type"] != "MAT4" or matrices["componentType"] != 5126 or matrices["count"] < len(joints):
                errors.append(f"Skin {index}: invalid inverse bind matrix accessor")
            else:
                try:
                    if any(not math.isfinite(value) for matrix in asset.values(accessor) for value in matrix):
                        errors.append(f"Skin {index}: non-finite values in the inverse bind matrices")
                except DecoderRequired as error:
                    warnings.append(f"Skin {index}: {error}; decode to inspect inverse bind matrices")
    for index, node in enumerate(nodes):
        if "mesh" not in node:
            if "skin" in node:
                errors.append(f"Node {index}: skin requires a mesh")
            continue
        mesh = node["mesh"]
        get(meshes, mesh, "mesh")
        if "skin" in node:
            size = len(get(skins, node["skin"], "skin")["joints"])
            skin_limits[mesh] = min(skin_limits.get(mesh, size), size)
    if options.require_skin and not skin_limits:
        errors.append("No skinned mesh instances")
    for name in options.joint:
        if name not in joint_names:
            errors.append(f"Required joint missing: {name}")

    vertices = triangles = primitives = 0
    for index, mesh in enumerate(meshes):
        for slot, primitive in enumerate(mesh["primitives"]):
            label = f"Mesh {index}, primitive {slot}"
            primitives += 1
            attributes = primitive["attributes"]
            position = asset.accessor(attributes["POSITION"])
            count = position["count"]
            if position["type"] != "VEC3":
                errors.append(f"{label}: POSITION must be a VEC3")
            vertices += count
            elements = asset.accessor(primitive["indices"])["count"] if "indices" in primitive else count
            mode = primitive.get("mode", 4)
            if mode == 4:
                triangles += elements // 3
                if elements % 3:
                    errors.append(f"{label}: incomplete triangle")
            elif mode in (5, 6):
                triangles += max(0, elements - 2)
            elif mode not in (0, 1, 2, 3):
                errors.append(f"{label}: unknown primitive mode {mode}")
            if "material" in primitive:
                get(doc.get("materials", []), primitive["material"], "material")
            if options.require_uv and "TEXCOORD_0" not in attributes:
                errors.append(f"{label}: missing UV0")
            if any(asset.accessor(accessor)["count"] != count for accessor in attributes.values()):
                errors.append(f"{label}: attribute counts differ")
                continue
            if "KHR_draco_mesh_compression" in primitive.get("extensions", {}):
                warnings.append(f"{label}: decode Draco to inspect vertex and skin values")
                continue
            try:
                if any(not math.isfinite(value) for row in asset.values(attributes["POSITION"]) for value in row):
                    errors.append(f"{label}: non-finite vertex coordinates")
                if "indices" in primitive:
                    indices = asset.accessor(primitive["indices"])
                    if indices["type"] != "SCALAR" or indices["componentType"] not in (5121, 5123, 5125):
                        errors.append(f"{label}: invalid index accessor")
                    elif any(not 0 <= i < count for (i,) in asset.values(primitive["indices"])):
                        errors.append(f"{label}: vertex index out of range")
                if index in skin_limits:
                    validate_weights(asset, attributes, skin_limits[index], label, errors)
            except DecoderRequired as error:
                warnings.append(f"{label}: {error}; decode to inspect vertex and skin values")
    if not primitives:
        errors.append("No mesh primitives")
    return {"triangles": triangles, "vertices": vertices, "primitives": primitives, "meshes": len(meshes),
            "skins": len(skins), "maximum_joints": max((len(skin["joints"]) for skin in skins), default=0)}


def validate_weights(asset, attributes, joints_count, label, errors):
    pairs = {name[7:] for name in attributes if name.startswith("JOINTS_")}
    weights = {name[8:] for name in attributes if name.startswith("WEIGHTS_")}
    if "0" not in pairs or pairs != weights:
        errors.append(f"{label}: JOINTS_n / WEIGHTS_n pairs are missing")
        return
    channels = []
    for suffix in sorted(pairs):
        joint_id, weight_id = attributes["JOINTS_" + suffix], attributes["WEIGHTS_" + suffix]
        joint, weight = asset.accessor(joint_id), asset.accessor(weight_id)
        if joint["type"] != "VEC4" or joint["componentType"] not in (5121, 5123) or joint.get("normalized"):
            errors.append(f"{label}: invalid JOINTS_{suffix}")
            return
        if weight["type"] != "VEC4" or (weight["componentType"] != 5126 and not weight.get("normalized")):
            errors.append(f"{label}: invalid WEIGHTS_{suffix}")
            return
        channels.append(list(zip(asset.values(joint_id), asset.values(weight_id))))
    wrong_joint = wrong_weight = 0
    for vertex in zip(*channels):
        joint_values = [value for j, _ in vertex for value in j]
        weight_values = [value for _, w in vertex for value in w]
        wrong_joint += any(j >= joints_count or j < 0 for j in joint_values)
        wrong_weight += (any(not math.isfinite(w) or not 0 <= w <= 1 for w in weight_values) or
                         abs(sum(weight_values) - 1) > .02)
    if wrong_joint:
        errors.append(f"{label}: {wrong_joint} vertices reference joints outside the skin")
    if wrong_weight:
        errors.append(f"{label}: {wrong_weight} vertices have invalid or unnormalized weights")


def validate(path, options):
    asset = Gltf(path)
    doc, errors, warnings = asset.document, [], []
    metrics = mesh_metrics(asset, options, errors, warnings)
    images = []
    for index, image in enumerate(doc.get("images", [])):
        data = asset.image(index)
        dims = image_size(data)
        images.append({"name": image.get("name", f"Image {index}"), "size": dims, "encoded_bytes": len(data)})
        if options.max_texture_size is not None and dims and max(dims) > options.max_texture_size:
            errors.append(f"Image {index}: {dims[0]}x{dims[1]} exceeds {options.max_texture_size}px")
        if not dims or min(dims) < 1:
            warnings.append(f"Image {index}: dimensions could not be checked")
    metrics.update(materials=len(doc.get("materials", [])), images=images, file_bytes=path.stat().st_size)
    limits = (("triangles", options.max_triangles), ("maximum_joints", options.max_joints), ("materials", options.max_materials))
    for metric, limit in limits:
        if limit is not None and metrics[metric] > limit:
            errors.append(f"{metric}: {metrics[metric]} exceeds {limit}")
    quality = quality_review(options.review, options.min_score)
    return {"asset": str(path), "metrics": metrics, "errors": errors, "warnings": warnings,
            "required_extensions": doc.get("extensionsRequired", []), "quality": quality}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("asset", type=Path)
    for name in ("triangles", "joints", "materials", "texture-size"):
        parser.add_argument(f"--max-{name}", type=int)
    parser.add_argument("--require-uv", action="store_true")
    parser.add_argument("--require-skin", action="store_true")
    parser.add_argument("--joint", action="append", default=[], help="Required joint name, repeat as needed")
    parser.add_argument("--review", type=Path, help="Quality evidence JSON")
    parser.add_argument("--require-review", action="store_true")
    parser.add_argument("--strict", action="store_true", help="Fail when checks require a decoder or image format support")
    parser.add_argument("--min-score", type=int, default=80)
    options = parser.parse_args(argv)
    if not 0 <= options.min_score <= 100:
        parser.error("--min-score must be from 0 to 100")
    try:
        report = validate(options.asset, options)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, IndexError) as error:
        print(f"Model validation: {error}", file=sys.stderr)
        return 2
    print(json.dumps(report, ensure_ascii=False, indent=2))
    quality = report["quality"]["status"]
    return int(bool(report["errors"] or (options.strict and report["warnings"]) or
                    quality == "below_threshold" or (options.require_review and quality != "pass")))


if __name__ == "__main__":
    sys.exit(main())
