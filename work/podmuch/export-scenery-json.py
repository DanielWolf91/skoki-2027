"""
Exports the 5 approved Blender 5.3.1 scenery assets (EXCLUDING Spruce!) from
work/podmuch/scenery-pack-v1.blend into compact local-origin Three.js Y-up JSON
(work/podmuch/scenery-v2.json) for synchronous zero-latency bundling in SKOKI 2027.

Each exported asset contains material buckets:
  { "<mat_name>": { "p": [mm ints...], "i": [tri indices...] } }
Plus a compact materials palette dictionary with linear->sRGB colors and PBR flags.
"""
import argparse
import json
import os
import sys

import bmesh
import bpy
from mathutils import Vector


def lin_to_srgb(c):
    if c <= 0.0031308:
        return c * 12.92
    return 1.055 * (c ** (1.0 / 2.4)) - 0.055


def rgb_hex(rgba):
    r = max(0, min(255, int(round(lin_to_srgb(rgba[0]) * 255))))
    g = max(0, min(255, int(round(lin_to_srgb(rgba[1]) * 255))))
    b = max(0, min(255, int(round(lin_to_srgb(rgba[2]) * 255))))
    return f"#{r:02x}{g:02x}{b:02x}"


def extract_collection_asset(col_name, name_filter=None, origin_override=None):
    col = bpy.data.collections.get(col_name)
    if not col:
        raise RuntimeError(f"Collection not found: {col_name}")

    # Collect mesh objects (and compute root origin so each asset sits at local (0,0,0), Y=0 ground)
    objs = [o for o in col.all_objects if o.type == "MESH"]
    if name_filter is not None:
        objs = [o for o in objs if name_filter(o.name)]
    if not objs:
        return None

    # Find collection root empty if present
    origin = Vector(origin_override) if origin_override is not None else Vector((0, 0, 0))
    if origin_override is None:
        for o in col.objects:
            if o.type == "EMPTY" and o.parent is None:
                origin = o.matrix_world.translation.copy()
                break

    buckets = {}
    depsgraph = bpy.context.evaluated_depsgraph_get()

    for obj in objs:
        # Skip text sign faces — we apply crisp CanvasTextures in Three.js for razor-sharp signage!
        if obj.name in ("Booth_SignFace", "Tent_Banner", "Tower_Sign"):
            continue
        eval_obj = obj.evaluated_get(depsgraph)
        mesh = eval_obj.to_mesh()
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bm.transform(obj.matrix_world)
        bm.transform(type(obj.matrix_world).Translation(-origin))
        bmesh.ops.triangulate(bm, faces=bm.faces)

        for face in bm.faces:
            mat = mesh.materials[face.material_index] if face.material_index < len(mesh.materials) else None
            mname = mat.name if mat else "Default"
            b = buckets.get(mname)
            if b is None:
                b = {"p": [], "i": [], "map": {}}
                buckets[mname] = b
            vmap = b["map"]
            for v in face.verts:
                # Blender Z-up (forward -Y) -> Three.js Y-up (forward +Z)
                tx = int(round(v.co.x * 1000))
                ty = int(round(v.co.z * 1000))
                tz = int(round(-v.co.y * 1000))
                key = (tx, ty, tz)
                idx = vmap.get(key)
                if idx is None:
                    idx = len(b["p"]) // 3
                    vmap[key] = idx
                    b["p"].extend(key)
                b["i"].append(idx)

        bm.free()
        eval_obj.to_mesh_clear()

    out = {}
    for mname, b in buckets.items():
        if b["i"]:
            out[mname] = {"p": b["p"], "i": b["i"]}
    return out


def collect_materials():
    pal = {}
    for mat in bpy.data.materials:
        if mat.name.startswith("RefFan") or mat.name.startswith("Sign"):
            continue
        bsdf = mat.node_tree.nodes.get("Principled BSDF") if mat.node_tree else None
        if not bsdf:
            continue
        bc = bsdf.inputs["Base Color"].default_value
        rough = float(bsdf.inputs["Roughness"].default_value)
        metal = float(bsdf.inputs["Metallic"].default_value)
        alpha = float(bsdf.inputs["Alpha"].default_value) if "Alpha" in bsdf.inputs else 1.0
        em_s = float(bsdf.inputs["Emission Strength"].default_value) if "Emission Strength" in bsdf.inputs else 0.0
        em_c = bsdf.inputs["Emission Color"].default_value if "Emission Color" in bsdf.inputs else (0, 0, 0, 1)
        entry = {
            "c": rgb_hex(bc),
            "r": round(rough, 2),
        }
        if metal > 0.05:
            entry["m"] = round(metal, 2)
        if alpha < 0.99:
            entry["a"] = round(alpha, 2)
        if em_s > 0.05:
            entry["e"] = rgb_hex(em_c)
            entry["es"] = round(min(em_s, 1.8), 2)
        pal[mat.name] = entry
    return pal


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--blend", default="work/podmuch/scenery-pack-v1.blend")
    parser.add_argument("--out-json", default="work/podmuch/scenery-v2.json")
    args = parser.parse_args(argv)

    bpy.ops.wm.open_mainfile(filepath=os.path.abspath(args.blend))

    assets = {
        "fis_booth": extract_collection_asset("FIS_Booth"),
        "alpine_chalet": extract_collection_asset("Alpine_Chalet"),
        "service_tent": extract_collection_asset("Service_Tent"),
        "tv_tower": extract_collection_asset("TV_Tower"),
        "alpine_boulder": extract_collection_asset(
            "Boulder_Bench",
            name_filter=lambda n: "Boulder" in n,
            origin_override=(-0.9 - 0.95, -3.9, 0.0),
        ),
        "alpine_bench": extract_collection_asset(
            "Boulder_Bench",
            name_filter=lambda n: "Bench" in n,
            origin_override=(-0.9 + 0.95, -3.9, 0.0),
        ),
    }

    payload = {
        "materials": collect_materials(),
        "assets": assets,
    }

    with open(args.out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, separators=(",", ":"))

    total_tris = sum(sum(len(b["i"]) // 3 for b in a.values()) for a in assets.values())
    size_kb = os.path.getsize(args.out_json) / 1024
    print(f"SCENERY_JSON_EXPORTED assets={list(assets.keys())} total_tris={total_tris} size_kb={size_kb:.1f}")


if __name__ == "__main__":
    main()
