"""Shared Blender background-mode import, reporting and atomic GLB export."""

import argparse
import json
import sys
import tempfile
from pathlib import Path

from gltf_io import AssetError, Gltf


def parser(description):
    command = argparse.ArgumentParser(description=description)
    command.add_argument("source", type=Path, help="Scene in .blend, .glb or .gltf")
    command.add_argument("--overwrite", action="store_true", help="Replace existing output files")
    command.add_argument("--static", action="store_true", help="Export the asset without embedded clips")
    return command


def script_args(command):
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    return command.parse_args(args)


def blender():
    try:
        import bpy
    except ImportError as error:
        raise AssetError("Run this script with Blender in background mode; see README.md") from error
    return bpy


def load(source):
    bpy = blender()
    if not source.is_file():
        raise AssetError(f"Source does not exist: {source}")
    suffix = source.suffix.lower()
    if suffix == ".blend":
        result = bpy.ops.wm.open_mainfile(filepath=str(source), load_ui=False, use_scripts=False)
    elif suffix in {".gltf", ".glb"}:
        bpy.ops.wm.read_factory_settings(use_empty=True)
        result = bpy.ops.import_scene.gltf(filepath=str(source))
    else:
        raise AssetError("Source must use .blend, .gltf or .glb")
    if "FINISHED" not in result:
        raise AssetError(f"Blender could not open {source}")
    if not meshes():
        raise AssetError("The active scene has no mesh objects")


def meshes():
    return [obj for obj in blender().context.scene.objects if obj.type == "MESH"]


def check_output(source, output, overwrite):
    if output.suffix.lower() != ".glb":
        raise AssetError(f"GLB output expected: {output}")
    if output.resolve() == source.resolve():
        raise AssetError("Write the result to a path different from the source")
    if output.exists() and not overwrite:
        raise AssetError(f"Output already exists: {output}; use --overwrite to replace it")
    output.parent.mkdir(parents=True, exist_ok=True)


def write_glb(path, static=False, draco=False, influences=None):
    bpy = blender()
    operator = bpy.ops.export_scene.gltf
    properties = operator.get_rna_type().properties
    settings = {
        "filepath": str(path), "export_format": "GLB", "use_active_scene": True,
        "export_yup": True, "export_skins": True, "export_morph": True,
        "export_extras": True, "export_animations": not static,
    }
    if influences is None:
        settings["export_all_influences"] = True
    else:
        if "export_influence_nb" in properties:
            settings["export_influence_nb"] = influences
        elif influences != 4:
            raise AssetError("This Blender glTF exporter only exposes its default limit of four influences")
        settings["export_all_influences"] = False
    if draco:
        if "export_draco_mesh_compression_enable" not in properties:
            raise AssetError("This Blender glTF exporter does not expose Draco compression")
        settings["export_draco_mesh_compression_enable"] = True
    result = operator(**settings)
    if "FINISHED" not in result or not path.is_file():
        raise AssetError(f"Blender did not export {path}")
    doc = Gltf(path).document
    if draco and "KHR_draco_mesh_compression" not in doc.get("extensionsUsed", []):
        raise AssetError("Draco was requested but did not encode a mesh; verify the installed Blender codec")
    return file_metrics(doc, path)


def file_metrics(doc, path):
    triangles = primitives = 0
    for mesh in doc.get("meshes", []):
        for primitive in mesh["primitives"]:
            primitives += 1
            indices = primitive.get("indices", primitive["attributes"]["POSITION"])
            count = doc["accessors"][indices]["count"]
            mode = primitive.get("mode", 4)
            triangles += count // 3 if mode == 4 else max(0, count - 2) if mode in (5, 6) else 0
    return {"bytes": path.stat().st_size, "primitives": primitives, "triangles": triangles,
            "skins": len(doc.get("skins", [])), "clips": len(doc.get("animations", [])),
            "materials": len(doc.get("materials", [])),
            "extensions": doc.get("extensionsUsed", [])}


def export_one(options, **settings):
    check_output(options.source, options.output, options.overwrite)
    with tempfile.TemporaryDirectory(dir=options.output.parent) as scratch:
        temporary = Path(scratch) / options.output.name
        report = write_glb(temporary, static=options.static, **settings)
        check_output(options.source, options.output, options.overwrite)
        temporary.replace(options.output)
    return {"output": str(options.output), **report}


def run(task, options):
    try:
        result = task(options)
        print(json.dumps(result, ensure_ascii=False))
    except (OSError, ValueError, RuntimeError, KeyError, TypeError) as error:
        # Let Blender --python-exit-code propagate the failure to the caller.
        raise RuntimeError(str(error)) from None
