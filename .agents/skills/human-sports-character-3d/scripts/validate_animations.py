#!/usr/bin/env python3
"""Check timelines, channels, sample values and required glTF animation clips."""

import argparse
import json
import math
import sys
from pathlib import Path

from gltf_io import DecoderRequired, Gltf, get


def inspect(asset, required=(), require_animations=False):
    doc = asset.document
    nodes = doc.get("nodes", [])
    clips, errors, warnings = [], [], []
    for index, clip in enumerate(doc.get("animations", [])):
        name = clip.get("name", f"animation_{index}")
        channels, samplers = clip["channels"], clip["samplers"]
        covered, durations, timelines = set(), [], {}
        if not channels:
            errors.append(f"{name}: no channels")
        for channel in channels:
            target = channel["target"]
            path = target["path"]
            if path == "pointer":
                warnings.append(f"{name}: KHR_animation_pointer requires an engine test")
                continue
            label = f"{name}, {path} on node {target.get('node')}"
            if path not in {"translation", "rotation", "scale", "weights"}:
                errors.append(f"{label}: unsupported target path")
                continue
            node_index = target["node"]
            node = get(nodes, node_index, "animation node")
            if (node_index, path) in covered:
                errors.append(f"{label}: duplicate channel")
            covered.add((node_index, path))
            sampler = get(samplers, channel["sampler"], "animation sampler")
            interpolation = sampler.get("interpolation", "LINEAR")
            if interpolation not in {"STEP", "LINEAR", "CUBICSPLINE"}:
                errors.append(f"{label}: unsupported interpolation {interpolation}")
                continue
            try:
                input_id = sampler["input"]
                input_info = asset.accessor(input_id)
                if input_info["type"] != "SCALAR" or input_info["componentType"] != 5126:
                    errors.append(f"{label}: time input must be FLOAT SCALAR")
                    continue
                if input_id not in timelines:
                    timelines[input_id] = [t for (t,) in asset.values(input_id)]
                times = timelines[input_id]
                if (not times or times[0] < 0 or not all(math.isfinite(t) for t in times) or
                        any(b <= a for a, b in zip(times, times[1:]))):
                    errors.append(f"{label}: times must be finite, non-negative and strictly increasing")
                    continue
                durations.append(times[-1])
                multiplier = 3 if interpolation == "CUBICSPLINE" else 1
                expected_type = {"rotation": "VEC4", "weights": "SCALAR"}.get(path, "VEC3")
                targets = 1
                if path == "weights":
                    mesh = get(doc.get("meshes", []), node["mesh"], "morph mesh")
                    targets = len(mesh["primitives"][0].get("targets", []))
                outputs = asset.accessor(sampler["output"])
                if (not targets or outputs["type"] != expected_type or
                        outputs["count"] != len(times) * multiplier * targets):
                    errors.append(f"{label}: invalid output shape or sample count")
                    continue
                component = outputs["componentType"]
                integer_ok = (path in {"rotation", "weights"} and component in (5120, 5121, 5122, 5123)
                              and outputs.get("normalized"))
                if component != 5126 and not integer_ok:
                    errors.append(f"{label}: invalid output component type")
                    continue
                values = asset.values(sampler["output"])
                if any(not math.isfinite(value) for row in values for value in row):
                    errors.append(f"{label}: non-finite values")
                elif path == "rotation":
                    keys = values[1::3] if multiplier == 3 else values
                    if any(abs(math.sqrt(sum(v*v for v in key)) - 1) > .025 for key in keys):
                        errors.append(f"{label}: non-unit quaternion key")
            except DecoderRequired as error:
                warnings.append(f"{label}: {error}; decode before checking the samples")
        clips.append({"name": name, "duration_seconds": max(durations, default=0),
                      "channels": len(channels), "target_nodes": len({target for target, _ in covered})})
    names = {clip["name"] for clip in clips}
    errors.extend(f"Missing animation clip: {name}" for name in required if name not in names)
    if require_animations and not clips:
        errors.append("No embedded animation clips")
    if not clips and not errors:
        warnings.append("No embedded clips; verify runtime/procedural poses in the target engine")
    return {"asset": str(asset.path), "clips": clips, "errors": errors, "warnings": warnings}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("asset", type=Path)
    parser.add_argument("--require-clip", action="append", default=[])
    parser.add_argument("--require-animations", action="store_true")
    parser.add_argument("--strict", action="store_true")
    options = parser.parse_args(argv)
    try:
        result = inspect(Gltf(options.asset), options.require_clip, options.require_animations)
    except (OSError, ValueError, KeyError, TypeError, AttributeError, IndexError) as error:
        print(f"Animation validation: {error}", file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return int(bool(result["errors"] or (options.strict and result["warnings"])))


if __name__ == "__main__":
    sys.exit(main())
