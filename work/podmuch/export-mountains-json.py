"""
Exports the 4 approved alpine mountain & backdrop meshes from
work/podmuch/mountains-pack-v1.blend, decimated cleanly for silky-smooth WebGL
on both PC and mobile phones, into compact local-origin Three.js Y-up JSON
(work/podmuch/mountains-v1.json).

Coordinates converted: x_three = x_bl, y_three = z_bl, z_three = -y_bl
Values stored in decimeters (int(round(m * 10))) to keep JSON ultra-compact.
"""
import argparse
import json
import os
import sys

import bmesh
import bpy
from mathutils import Matrix

TARGETS = {
    "alpine_peak": ("Alpine_Peak_Hero", 0.24),
    "rocky_massif": ("Rocky_Massif", 0.22),
    "cliff_outcrop": ("Snowy_Cliff_Outcrop", 0.30),
    "foothill_ridge": ("Distant_Foothill_Ridge", 0.20),
}


def export_decimated_mesh(obj_name, ratio):
    obj = bpy.data.objects.get(obj_name)
    if not obj:
        raise RuntimeError(f"Object not found: {obj_name}")

    # Copy mesh, decimate using planar/collapse ratio for crisp silhouettes & low tris
    mesh_copy = obj.data.copy()
    tmp = bpy.data.objects.new("_tmp_exp", mesh_copy)
    bpy.context.scene.collection.objects.link(tmp)

    mod = tmp.modifiers.new("Dec", "DECIMATE")
    mod.ratio = ratio
    depsgraph = bpy.context.evaluated_depsgraph_get()
    eval_obj = tmp.evaluated_get(depsgraph)
    eval_mesh = eval_obj.to_mesh()

    bm = bmesh.new()
    bm.from_mesh(eval_mesh)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    # Keep local XY centered, base grounded cleanly at Y=0
    min_z = min(v.co.z for v in bm.verts)
    bm.transform(Matrix.Translation((0.0, 0.0, -min_z)))

    verts = []
    indices = []
    vmap = {}
    for face in bm.faces:
        for v in face.verts:
            # Blender Z-up -> Three.js Y-up, decimeters (0.1 m precision is ideal for 50-230m mountains)
            tx = int(round(v.co.x * 10))
            ty = int(round(v.co.z * 10))
            tz = int(round(-v.co.y * 10))
            key = (tx, ty, tz)
            idx = vmap.get(key)
            if idx is None:
                idx = len(verts) // 3
                vmap[key] = idx
                verts.extend(key)
            indices.append(idx)

    bm.free()
    eval_obj.to_mesh_clear()
    bpy.context.scene.collection.objects.unlink(tmp)
    bpy.data.objects.remove(tmp)
    bpy.data.meshes.remove(mesh_copy)
    return {"p": verts, "i": indices}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--blend", default="work/podmuch/mountains-pack-v1.blend")
    parser.add_argument("--out-json", default="work/podmuch/mountains-v1.json")
    args = parser.parse_args(argv)

    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(args.blend))

    assets = {}
    total_tris = 0
    for key, (obj_name, ratio) in TARGETS.items():
        assets[key] = export_decimated_mesh(obj_name, ratio)
        tris = len(assets[key]["i"]) // 3
        total_tris += tris
        print(f"  {key}: verts={len(assets[key]['p'])//3}, tris={tris}")

    with open(args.out_json, "w", encoding="utf-8") as f:
        json.dump(assets, f, separators=(",", ":"))

    print(f"MOUNTAINS_JSON_EXPORTED total_tris={total_tris} size_kb={os.path.getsize(args.out_json)/1024:.1f}")


if __name__ == "__main__":
    main()
