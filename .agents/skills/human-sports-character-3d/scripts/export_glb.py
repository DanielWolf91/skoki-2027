#!/usr/bin/env python3
"""Export a character scene to GLB using the installed Blender glTF exporter."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from blender_tools import check_output, export_one, load, parser, run, script_args


def export(options):
    check_output(options.source, options.output, options.overwrite)
    load(options.source)
    return export_one(options, draco=options.draco)


if __name__ == "__main__":
    command = parser(__doc__)
    command.add_argument("output", type=Path)
    command.add_argument("--draco", action="store_true", help="Require verified Draco output")
    run(export, script_args(command))
