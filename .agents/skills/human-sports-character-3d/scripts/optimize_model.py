#!/usr/bin/env python3
"""Reduce redundant material slots and optionally limit exported skin weights or compress geometry."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from blender_tools import check_output, export_one, load, meshes, parser, run, script_args


def optimize(options):
    check_output(options.source, options.output, options.overwrite)
    load(options.source)
    removed = 0
    skipped = []
    for obj in meshes():
        data, slots = obj.data, tuple(obj.material_slots)
        if not slots:
            continue
        assignments = [polygon.material_index for polygon in data.polygons]
        used = sorted(set(assignments))
        if (data.users != 1 or any(slot.link != "DATA" for slot in slots) or
                any(index >= len(slots) or slots[index].material is None for index in used)):
            skipped.append(obj.name)
            continue
        # A single glTF primitive can now contain surfaces sharing this datablock.
        materials = list(dict.fromkeys(slots[index].material for index in used))
        if len(materials) == len(slots):
            continue
        remap = {index: materials.index(slots[index].material) for index in used}
        data.materials.clear()
        for material in materials:
            data.materials.append(material)
        for polygon, previous in zip(data.polygons, assignments):
            polygon.material_index = remap[previous]
        removed += len(slots) - len(materials)

    report = export_one(options, draco=options.draco, influences=options.max_influences)
    return {**report, "removed_material_slots": removed, "skipped_shared_or_overridden_meshes": skipped,
            "max_influences": options.max_influences}


if __name__ == "__main__":
    command = parser(__doc__)
    command.add_argument("output", type=Path)
    command.add_argument("--max-influences", type=int, choices=range(1, 9),
                         help="Export with this many joint influences; default preserves all")
    command.add_argument("--draco", action="store_true", help="Require verified Draco output")
    run(optimize, script_args(command))
