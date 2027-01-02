"""
Builds the proposed 57-bone ski-jumper model named '29gemini' in Blender 5.3.1
for SKOKI 2027 (Mixamo/Unreal-class articulation tailored for ski jumping).

Exact 57-bone hierarchy ('Armature_29gemini'):
  Core (7):
    root -> pelvis -> spineLower -> spineUpper -> chest -> neck -> head
  Arms + Twist + Full 5-Finger Gloves (2 x 20 = 40):
    clavicle{L,R} -> arm{L,R} -> upperArmTwist{L,R}
      -> forearm{L,R} -> forearmTwist{L,R} -> hand{L,R}
        -> thumb1/2, index1/2/3, middle1/2/3, ring1/2/3, pinky1/2/3
  Legs + Twist + Boot/Toe (2 x 5 = 10):
    thigh{L,R} -> thighTwist{L,R} -> shin{L,R} -> boot{L,R} -> toe{L,R}

Outputs (for visual approval BEFORE replacing v28.glb in game):
  - work/podmuch/29gemini.blend
  - work/podmuch/29gemini.glb
  - _29g_{front,side,back}.png (stitched externally to 29gemini_arkusz.png)
  - 29gemini_szkielet_57.png (3/4 glowing skeleton diagram)
"""
import argparse
import os
import sys

import bmesh
import bpy
from mathutils import Vector, Matrix


def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_lin(h):
    h = h.lstrip("#")
    return tuple(srgb_to_lin(int(h[i:i+2], 16) / 255.0) for i in (0, 2, 4))


NAVY_LIN = hex_lin("#1e2a3b")
NAVY_DARK_LIN = hex_lin("#131a26")
WHITE_LIN = hex_lin("#eceff3")
SILVER_LIN = hex_lin("#aeb8c4")
SKIN_LIN = hex_lin("#d9a98b")
BLACK_LIN = hex_lin("#0e1116")


def make_mat(name, color, roughness=0.58, metallic=0.0, coat=0.0, sheen=0.0, emission=None, emission_strength=0.0):
    m = bpy.data.materials.new(name)
    b = m.node_tree.nodes.get("Principled BSDF")
    if b:
        b.inputs["Base Color"].default_value = (*color, 1.0)
        b.inputs["Roughness"].default_value = roughness
        b.inputs["Metallic"].default_value = metallic
        if "Coat Weight" in b.inputs:
            b.inputs["Coat Weight"].default_value = coat
        if "Sheen Weight" in b.inputs:
            b.inputs["Sheen Weight"].default_value = sheen
        if emission is not None and "Emission Color" in b.inputs:
            b.inputs["Emission Color"].default_value = (*emission, 1.0)
            b.inputs["Emission Strength"].default_value = emission_strength
    return m


def make_textured_suit_mat(name, img_path):
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    b = nt.nodes.get("Principled BSDF")
    b.inputs["Roughness"].default_value = 0.50
    if "Sheen Weight" in b.inputs:
        b.inputs["Sheen Weight"].default_value = 0.36
    if "Coat Weight" in b.inputs:
        b.inputs["Coat Weight"].default_value = 0.14
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(img_path)
    tex.extension = "EXTEND"
    nt.links.new(tex.outputs["Color"], b.inputs["Base Color"])
    return m


def smoothstep(edge0, edge1, x):
    t = max(0.0, min(1.0, (x - edge0) / max(1e-6, edge1 - edge0)))
    return t * t * (3.0 - 2.0 * t)


def build_57_bone_armature():
    """Build exact 57-bone 'Armature_29gemini' aligned to v28.glb (+X forward, ±Y sides, +Z up)."""
    arm_data = bpy.data.armatures.new("Armature_29gemini")
    arm_obj = bpy.data.objects.new("Armature_29gemini", arm_data)
    bpy.context.scene.collection.objects.link(arm_obj)

    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")
    eb = arm_data.edit_bones

    def add(name, head, tail, parent=None):
        b = eb.new(name)
        b.head = Vector(head)
        b.tail = Vector(tail)
        if parent is not None:
            b.parent = eb[parent]
        return b

    # Core / Spine / Head (7 bones)
    add("root",       (0.00, 0.0, 0.00), (0.00, 0.0, 0.12))
    add("pelvis",     (0.00, 0.0, 0.88), (0.00, 0.0, 1.00), "root")
    add("spineLower", (0.00, 0.0, 1.00), (0.01, 0.0, 1.14), "pelvis")
    add("spineUpper", (0.01, 0.0, 1.14), (0.015, 0.0, 1.29), "spineLower")
    add("chest",      (0.015, 0.0, 1.29), (0.02, 0.0, 1.48), "spineUpper")
    add("neck",       (0.02, 0.0, 1.48), (0.03, 0.0, 1.59), "chest")
    add("head",       (0.03, 0.0, 1.59), (0.04, 0.0, 1.80), "neck")

    # Left (+Y) & Right (-Y): 20 bones each = 40 upper + 5 bones each = 10 lower
    for tag, s in (("L", 1.0), ("R", -1.0)):
        add(f"clavicle{tag}",      (0.02, s * 0.05, 1.43), (0.02, s * 0.19, 1.42), "chest")
        add(f"arm{tag}",           (0.02, s * 0.19, 1.42), (0.01, s * 0.245, 1.29), f"clavicle{tag}")
        add(f"upperArmTwist{tag}", (0.01, s * 0.245, 1.29), (0.00, s * 0.30, 1.16), f"arm{tag}")
        add(f"forearm{tag}",       (0.00, s * 0.30, 1.16), (0.015, s * 0.36, 1.02), f"upperArmTwist{tag}")
        add(f"forearmTwist{tag}",  (0.015, s * 0.36, 1.02), (0.03, s * 0.42, 0.88), f"forearm{tag}")
        add(f"hand{tag}",          (0.03, s * 0.42, 0.88), (0.042, s * 0.448, 0.80), f"forearmTwist{tag}")

        # Articulated thumb (2 bones)
        add(f"thumb1{tag}", (0.058, s * 0.432, 0.845), (0.080, s * 0.420, 0.805), f"hand{tag}")
        add(f"thumb2{tag}", (0.080, s * 0.420, 0.805), (0.095, s * 0.410, 0.772), f"thumb1{tag}")

        # Full 4 fingers × 3 phalanges = 12 bones per hand!
        finger_specs = [
            ("index",   0.062, s * 0.442, 0.025),
            ("middle",  0.046, s * 0.452, 0.029),
            ("ring",    0.030, s * 0.450, 0.026),
            ("pinky",   0.016, s * 0.442, 0.021),
        ]
        for fname, fx, fy, seg_len in finger_specs:
            p0 = (fx, fy, 0.810)
            p1 = (fx + 0.004, fy + s * 0.008, 0.810 - seg_len)
            p2 = (fx + 0.007, fy + s * 0.013, 0.810 - seg_len * 1.92)
            p3 = (fx + 0.009, fy + s * 0.016, 0.810 - seg_len * 2.68)
            add(f"{fname}1{tag}", p0, p1, f"hand{tag}")
            add(f"{fname}2{tag}", p1, p2, f"{fname}1{tag}")
            add(f"{fname}3{tag}", p2, p3, f"{fname}2{tag}")

        # Legs + Thigh Twist + Boot + Toe Roll (5 bones per side)
        add(f"thigh{tag}",      (0.00, s * 0.105, 0.90), (0.01, s * 0.110, 0.70), "pelvis")
        add(f"thighTwist{tag}", (0.01, s * 0.110, 0.70), (0.02, s * 0.115, 0.50), f"thigh{tag}")
        add(f"shin{tag}",       (0.02, s * 0.115, 0.50), (0.01, s * 0.118, 0.14), f"thighTwist{tag}")
        add(f"boot{tag}",       (0.01, s * 0.118, 0.14), (0.11, s * 0.118, 0.06), f"shin{tag}")
        add(f"toe{tag}",        (0.11, s * 0.118, 0.06), (0.20, s * 0.118, 0.04), f"boot{tag}")

    bpy.ops.object.mode_set(mode="OBJECT")
    return arm_obj


def migrate_weights_to_57_bones(body_obj, arm_obj):
    """Smoothly distribute v28's vertex weights across all 57 bones (spine, clavicles, twists, fingers, toes)."""
    old_names = {vg.index: vg.name for vg in body_obj.vertex_groups}
    v_old = []
    for v in body_obj.data.vertices:
        d = {}
        for g in v.groups:
            if g.weight > 1e-4:
                d[old_names[g.group]] = g.weight
        v_old.append(d)

    body_obj.vertex_groups.clear()
    new_vgs = {b.name: body_obj.vertex_groups.new(name=b.name) for b in arm_obj.data.bones}

    for vi, v in enumerate(body_obj.data.vertices):
        x, y, z = v.co.x, v.co.y, v.co.z
        ow = v_old[vi]
        nw = {}

        def add_w(name, val):
            if val > 1e-4:
                nw[name] = nw.get(name, 0.0) + val

        for bname, w in ow.items():
            if bname == "torso":
                w_pelvis = 1.0 - smoothstep(0.95, 1.06, z)
                w_spL = smoothstep(0.95, 1.06, z) * (1.0 - smoothstep(1.10, 1.20, z))
                w_spU = smoothstep(1.10, 1.20, z) * (1.0 - smoothstep(1.24, 1.35, z))
                w_chest = smoothstep(1.24, 1.35, z)
                w_clav = w_chest * smoothstep(0.11, 0.19, abs(y)) * 0.65
                add_w("pelvis", w * w_pelvis)
                add_w("spineLower", w * w_spL)
                add_w("spineUpper", w * w_spU)
                add_w("chest", w * (w_chest - w_clav))
                if w_clav > 0:
                    add_w("clavicleL" if y >= 0 else "clavicleR", w * w_clav)
            elif bname in ("armL", "armR"):
                tag = bname[-1]
                wt = smoothstep(1.22, 1.34, 2.55 - z)  # blend lower half of upper arm to twist bone
                wt = 1.0 - smoothstep(1.22, 1.34, z)
                add_w(f"arm{tag}", w * (1.0 - wt))
                add_w(f"upperArmTwist{tag}", w * wt)
            elif bname in ("forearmL", "forearmR"):
                tag = bname[-1]
                wt = 1.0 - smoothstep(0.96, 1.08, z)
                add_w(f"forearm{tag}", w * (1.0 - wt))
                add_w(f"forearmTwist{tag}", w * wt)
            elif bname in ("thighL", "thighR"):
                tag = bname[-1]
                wt = 1.0 - smoothstep(0.62, 0.78, z)
                add_w(f"thigh{tag}", w * (1.0 - wt))
                add_w(f"thighTwist{tag}", w * wt)
            elif bname in ("bootL", "bootR"):
                tag = bname[-1]
                wt = smoothstep(0.10, 0.16, x)
                add_w(f"boot{tag}", w * (1.0 - wt))
                add_w(f"toe{tag}", w * wt)
            elif bname in ("handL", "handR"):
                tag = bname[-1]
                if z > 0.815:
                    add_w(f"hand{tag}", w)
                else:
                    # Assign to nearest finger chain smoothly by X coordinate
                    if x > 0.068:
                        add_w(f"thumb1{tag}" if z > 0.79 else f"thumb2{tag}", w)
                    elif x > 0.053:
                        seg = "1" if z > 0.785 else "2" if z > 0.76 else "3"
                        add_w(f"index{seg}{tag}", w)
                    elif x > 0.037:
                        seg = "1" if z > 0.78 else "2" if z > 0.752 else "3"
                        add_w(f"middle{seg}{tag}", w)
                    elif x > 0.022:
                        seg = "1" if z > 0.785 else "2" if z > 0.76 else "3"
                        add_w(f"ring{seg}{tag}", w)
                    else:
                        seg = "1" if z > 0.79 else "2" if z > 0.77 else "3"
                        add_w(f"pinky{seg}{tag}", w)
            elif bname in new_vgs:
                add_w(bname, w)

        total = sum(nw.values())
        if total > 1e-5:
            for k, val in nw.items():
                new_vgs[k].add([vi], val / total, "REPLACE")

    for mod in body_obj.modifiers:
        if mod.type == "ARMATURE":
            mod.object = arm_obj
    body_obj.parent = arm_obj


def apply_polished_materials(body_obj, front_mat, back_mat, glove_mat, boot_mat, white_mat, silver_mat, skin_mat):
    mesh = body_obj.data
    ys = [v.co.y for v in mesh.vertices]
    zs = [v.co.z for v in mesh.vertices]
    min_y, max_y = min(ys), max(ys)
    min_z, max_z = min(zs), max(zs)
    span_y = max(1e-5, max_y - min_y)
    span_z = max(1e-5, max_z - min_z)
    mid_y = 0.5 * (min_y + max_y)
    half_y = span_y * 0.54
    uv_z0 = min_z - 0.04
    uv_zspan = span_z + 0.16

    old_names = [m.name.lower() if m else "" for m in mesh.materials]
    mesh.materials.clear()
    for m in (front_mat, back_mat, glove_mat, boot_mat, white_mat, silver_mat, skin_mat):
        mesh.materials.append(m)
    IDX_FRONT, IDX_BACK, IDX_GLOVE, IDX_BOOT, IDX_WHITE, IDX_SILVER, _ = range(7)

    if not mesh.uv_layers:
        mesh.uv_layers.new(name="UVMap")
    uv_layer = mesh.uv_layers.active.data

    for poly in mesh.polygons:
        orig_idx = poly.material_index
        orig = old_names[orig_idx] if orig_idx < len(old_names) else ""
        c = poly.center
        nx = poly.normal.x

        for li in poly.loop_indices:
            co = mesh.vertices[mesh.loops[li].vertex_index].co
            u = 0.5 + (co.y - mid_y) / (2.0 * half_y)
            v = (co.z - uv_z0) / uv_zspan
            uv_layer[li].uv = (max(0.0, min(1.0, u)), max(0.0, min(1.0, v)))

        if "glove" in orig or (c.z < 0.87 and abs(c.y - mid_y) > 0.365):
            if nx > 0.08 and 0.78 < c.z < 0.825:
                poly.material_index = IDX_WHITE
            else:
                poly.material_index = IDX_GLOVE
        elif "boot" in orig or c.z < 0.27:
            if c.z < min_z + 0.032:
                poly.material_index = IDX_WHITE
            elif nx < -0.22 and c.z < min_z + 0.115:
                poly.material_index = IDX_WHITE
            else:
                poly.material_index = IDX_BOOT
        else:
            poly.material_index = IDX_FRONT if nx >= -0.08 else IDX_BACK


def add_flush_buckles_and_skis(col, body_obj, mats):
    def add_box(name, size, loc, mat, rot=(0, 0, 0), bevel=0.003):
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1.0, matrix=Matrix.Diagonal((*size, 1.0)))
        if bevel > 0:
            bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
        m = bpy.data.meshes.new(name)
        bm.to_mesh(m)
        bm.free()
        m.materials.append(mat)
        for p in m.polygons:
            p.use_smooth = True
        o = bpy.data.objects.new(name, m)
        o.location = loc
        o.rotation_euler = rot
        col.objects.link(o)
        return o

    verts = body_obj.data.vertices
    for side in (-1, 1):
        by = side * 0.118
        for k, bz in enumerate((0.095, 0.165, 0.232)):
            cands = [v.co.x for v in verts if abs(v.co.y - by) < 0.048 and abs(v.co.z - bz) < 0.025]
            front_x = max(cands) if cands else 0.085
            add_box(f"BootBuckle_{side}_{k}", (0.016, 0.088, 0.018), (front_x + 0.002, by, bz), mats["silver"], bevel=0.003)

    ski_len = 2.02
    for side in (-1, 1):
        sy = side * 0.305
        sx = 0.02
        add_box(f"RefSki_{side}", (0.020, 0.112, ski_len * 0.87), (sx, sy, 0.025 + ski_len * 0.435), mats["ski"], bevel=0.005)
        add_box(f"RefSkiTip_{side}", (0.018, 0.108, ski_len * 0.16), (sx - 0.042, sy, 0.025 + ski_len * 0.92), mats["ski"], rot=(0.0, -0.34, 0.0), bevel=0.006)
        add_box(f"RefBindToe_{side}", (0.058, 0.086, 0.15), (sx + 0.036, sy, 0.025 + ski_len * 0.43), mats["black"], bevel=0.006)
        add_box(f"RefBindHeel_{side}", (0.054, 0.070, 0.21), (sx + 0.034, sy, 0.025 + ski_len * 0.25), mats["silver"], bevel=0.005)


def build_bone_viz(col, arm_obj, bone_mat, twist_mat, joint_mat):
    objs = []
    for bone in arm_obj.data.bones:
        h = arm_obj.matrix_world @ bone.head_local
        t = arm_obj.matrix_world @ bone.tail_local
        diff = t - h
        length = max(0.012, diff.length)
        mid = (h + t) * 0.5
        is_finger = any(k in bone.name for k in ("thumb", "index", "middle", "ring", "pinky"))
        is_twist = "Twist" in bone.name
        r1 = 0.005 if is_finger else 0.013
        r2 = 0.002 if is_finger else 0.004

        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=6, radius1=r1, radius2=r2, depth=length)
        m = bpy.data.meshes.new(f"BV_{bone.name}")
        bm.to_mesh(m)
        bm.free()
        m.materials.append(twist_mat if is_twist else bone_mat)
        o = bpy.data.objects.new(f"BV_{bone.name}", m)
        o.location = mid
        o.rotation_euler = diff.to_track_quat("Z", "Y").to_euler()
        col.objects.link(o)
        objs.append(o)

        bm_j = bmesh.new()
        bmesh.ops.create_uvsphere(bm_j, u_segments=8, v_segments=6, radius=0.006 if is_finger else 0.015)
        mj = bpy.data.meshes.new(f"JV_{bone.name}")
        bm_j.to_mesh(mj)
        bm_j.free()
        mj.materials.append(joint_mat)
        oj = bpy.data.objects.new(f"JV_{bone.name}", mj)
        oj.location = h
        col.objects.link(oj)
        objs.append(oj)
    return objs


def add_studio(scene):
    world = bpy.data.worlds.new("RefStudio")
    scene.world = world
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.28, 0.29, 0.31, 1.0)
    bg.inputs["Strength"].default_value = 0.85

    col = bpy.data.collections.new("Studio")
    scene.collection.children.link(col)

    def area(name, loc, target, energy, size, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = energy
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        col.objects.link(lo)

    area("Key", (3.6, -2.4, 2.7), (0, 0, 0.96), 280.0, 2.4, (1.0, 0.97, 0.94))
    area("Fill", (2.8, 2.6, 1.8), (0, 0, 0.96), 145.0, 3.0, (0.86, 0.92, 1.0))
    area("Rim", (-3.4, 0.2, 2.6), (0, 0, 1.15), 240.0, 2.2, (0.94, 0.96, 1.0))

    cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
    col.objects.link(cam)
    scene.camera = cam

    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 28
    scene.cycles.use_denoising = False
    scene.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
    scene.view_settings.exposure = -0.20
    return cam, col


def aim(cam, loc, target, lens=48.0, ortho=False, ortho_scale=2.28):
    cam.location = loc
    cam.data.type = "ORTHO" if ortho else "PERSP"
    if ortho:
        cam.data.ortho_scale = ortho_scale
    else:
        cam.data.lens = lens
    cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-blend", default="work/podmuch/29gemini.blend")
    parser.add_argument("--out-glb", default="work/podmuch/29gemini.glb")
    parser.add_argument("--preview-dir", default="")
    args = parser.parse_args(argv)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.abspath("work/podmuch/athlete-kit/v28.glb"))
    bpy.ops.import_scene.gltf(filepath=os.path.abspath("work/podmuch/athlete-kit/face.glb"))

    for obj in list(bpy.data.objects):
        if obj.name == "Icosphere":
            bpy.data.objects.remove(obj, do_unlink=True)

    orig_arm = bpy.data.objects.get("Armature")
    body_obj = bpy.data.objects.get("V27Body")
    shell_obj = bpy.data.objects.get("V27Shell")
    visor_obj = bpy.data.objects.get("V27Visor")

    arm57 = build_57_bone_armature()
    migrate_weights_to_57_bones(body_obj, arm57)
    if orig_arm:
        bpy.data.objects.remove(orig_arm, do_unlink=True)

    print(f"29GEMINI_BONES_COUNT={len(arm57.data.bones)}")
    print("29GEMINI_BONES:", [b.name for b in arm57.data.bones])

    tex_dir = args.preview_dir or os.path.dirname(os.path.abspath(args.out_blend))
    front_png = os.path.join(tex_dir, "_v29_suit_front.png")
    back_png = os.path.join(tex_dir, "_v29_suit_back.png")

    mats = {
        "suit_front": make_textured_suit_mat("29gemini_SuitFront", front_png),
        "suit_back": make_textured_suit_mat("29gemini_SuitBack", back_png),
        "glove": make_mat("29gemini_Gloves", NAVY_DARK_LIN, roughness=0.56, sheen=0.18),
        "boot": make_mat("29gemini_Boots", NAVY_LIN, roughness=0.38, metallic=0.15, coat=0.35),
        "white": make_mat("29gemini_White", WHITE_LIN, roughness=0.42),
        "silver": make_mat("29gemini_Silver", SILVER_LIN, roughness=0.22, metallic=0.92),
        "skin": make_mat("29gemini_Skin", SKIN_LIN, roughness=0.58),
        "helmet": make_mat("29gemini_Helmet", NAVY_LIN, roughness=0.32, metallic=0.18, coat=0.55),
        "black": make_mat("29gemini_Black", BLACK_LIN, roughness=0.52),
        "lens": make_mat("29gemini_GoggleLens", (0.14, 0.22, 0.34), roughness=0.04, metallic=0.94, coat=1.0),
        "ski": make_mat("29gemini_Skis", (0.10, 0.14, 0.20), roughness=0.34, metallic=0.15, coat=0.6),
    }

    apply_polished_materials(
        body_obj, mats["suit_front"], mats["suit_back"], mats["glove"],
        mats["boot"], mats["white"], mats["silver"], mats["skin"],
    )

    if shell_obj:
        shell_obj.data.materials.clear()
        for m in (mats["black"], mats["silver"], mats["helmet"]):
            shell_obj.data.materials.append(m)
        for p in shell_obj.data.polygons:
            p.material_index = min(p.material_index, 2)
    if visor_obj:
        visor_obj.data.materials.clear()
        for m in (mats["black"], mats["lens"]):
            visor_obj.data.materials.append(m)
        for p in visor_obj.data.polygons:
            p.material_index = min(p.material_index, 1)

    scene = bpy.context.scene
    cam, studio_col = add_studio(scene)
    add_flush_buckles_and_skis(studio_col, body_obj, mats)

    # Export clean standalone 29gemini.glb (armature + body + helmet + goggles + face)
    for o in bpy.data.objects:
        o.select_set(False)
    for o in (arm57, body_obj, shell_obj, visor_obj):
        if o:
            o.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=os.path.abspath(args.out_glb),
        export_format="GLB",
        use_selection=True,
        export_yup=True,
    )
    print(f"29GEMINI_GLB_SAVED={os.path.abspath(args.out_glb)} size_kb={os.path.getsize(args.out_glb)/1024:.1f}")

    if args.preview_dir:
        # 1. Orthographic Front / Side / Back panels
        scene.render.resolution_x = 640
        scene.render.resolution_y = 900
        for label, loc in (("front", (4.0, 0.0, 0.98)), ("side", (0.0, -4.0, 0.98)), ("back", (-4.0, 0.0, 0.98))):
            aim(cam, loc, (0.0, 0.0, 0.98), ortho=True, ortho_scale=2.28)
            scene.render.filepath = os.path.join(args.preview_dir, f"_29g_{label}.png")
            bpy.ops.render.render(write_still=True)

        # 2. Dedicated 57-bone skeleton render (cyan = main, emerald = twist, amber = joints!)
        body_ghost = make_mat("GhostBody", (0.35, 0.42, 0.50), roughness=0.7)
        body_ghost.node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = 0.22
        orig_mats = list(body_obj.data.materials)
        body_obj.data.materials.clear()
        body_obj.data.materials.append(body_ghost)
        for p in body_obj.data.polygons:
            p.material_index = 0

        viz_col = bpy.data.collections.new("BoneViz")
        scene.collection.children.link(viz_col)
        bone_mat = make_mat("BoneGlow", (0.15, 0.85, 0.95), roughness=0.2, emission=(0.15, 0.90, 1.0), emission_strength=3.5)
        twist_mat = make_mat("TwistGlow", (0.20, 0.95, 0.55), roughness=0.2, emission=(0.20, 0.95, 0.55), emission_strength=4.0)
        joint_mat = make_mat("JointGlow", (1.0, 0.65, 0.15), roughness=0.2, emission=(1.0, 0.68, 0.15), emission_strength=4.5)
        viz_objs = build_bone_viz(viz_col, arm57, bone_mat, twist_mat, joint_mat)

        scene.render.resolution_x = 1024
        scene.render.resolution_y = 1024
        aim(cam, (3.15, -1.65, 1.32), (0.0, 0.0, 0.95), lens=48.0)
        scene.render.filepath = os.path.join(args.preview_dir, "29gemini_szkielet_57.png")
        bpy.ops.render.render(write_still=True)

        for o in viz_objs:
            bpy.data.objects.remove(o, do_unlink=True)
        bpy.data.collections.remove(viz_col)
        body_obj.data.materials.clear()
        for m in orig_mats:
            body_obj.data.materials.append(m)

    for img in bpy.data.images:
        if img.source == "FILE" and not img.packed_file:
            try:
                img.pack()
            except RuntimeError:
                pass
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.out_blend))
    print("29GEMINI_BLEND_SAVED", os.path.abspath(args.out_blend))


if __name__ == "__main__":
    main()
