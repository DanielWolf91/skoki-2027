#!/usr/bin/env python3
"""Export independently simplified GLB variants from a clean source scene."""

import fnmatch
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from blender_tools import blender, check_output, load, meshes, parser, run, script_args, write_glb
from gltf_io import AssetError


def ratios(value):
    values = [float(token) for token in value.split(",")]
    if not values or any(not 0 < level < 1 for level in values) or any(a <= b for a, b in zip(values, values[1:])):
        raise ValueError("--ratios expects strictly descending numbers in (0, 1)")
    return values


def simplify(ratio, patterns):
    bpy = blender()
    selected = [obj for obj in meshes() if not patterns or any(fnmatch.fnmatchcase(obj.name, match) for match in patterns)]
    if not selected:
        raise AssetError("No meshes match --mesh")
    simplified, protected = [], []
    for obj in selected:
        if obj.data.shape_keys:
            protected.append(obj.name)
            continue
        # Keep shared source meshes independent and preserve the active armature modifier.
        if obj.data.users > 1:
            obj.data = obj.data.copy()
        bpy.context.view_layer.objects.active = obj
        decimate = obj.modifiers.new("Character LOD", "DECIMATE")
        decimate.decimate_type = "COLLAPSE"
        decimate.ratio = ratio
        decimate.use_collapse_triangulate = True
        bpy.ops.object.modifier_move_to_index(modifier=decimate.name, index=0)
        result = bpy.ops.object.modifier_apply(modifier=decimate.name)
        if "FINISHED" not in result:
            raise AssetError(f"Could not apply decimation to {obj.name}")
        simplified.append(obj.name)
    if not simplified:
        raise AssetError("All matching meshes have shape keys; supply authored LODs or target a mesh without morphs")
    return simplified, protected


def generate(options):
    levels = ratios(options.ratios)
    outputs = [options.output_dir / f"{options.source.stem}-lod{level}.glb" for level in range(1, len(levels) + 1)]
    for output in outputs:
        check_output(options.source, output, options.overwrite)

    reports = []
    with tempfile.TemporaryDirectory(dir=options.output_dir) as scratch:
        for ratio, output in zip(levels, outputs):
            load(options.source)
            simplified, protected = simplify(ratio, options.mesh)
            report = write_glb(Path(scratch) / output.name, static=options.static)
            reports.append({"output": str(output), "ratio": ratio, "simplified": simplified,
                            "protected_shape_key_meshes": protected, **report})
        for output in outputs:
            check_output(options.source, output, options.overwrite)
        for output in outputs:
            (Path(scratch) / output.name).replace(output)
    return {"source": str(options.source), "levels": reports}


if __name__ == "__main__":
    command = parser(__doc__)
    command.add_argument("output_dir", type=Path)
    command.add_argument("--ratios", default=".55,.25,.10")
    command.add_argument("--mesh", action="append", default=[], help="Mesh name glob; repeat as needed")
    run(generate, script_args(command))
