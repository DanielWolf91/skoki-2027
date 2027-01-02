"""
Builds and renders all 30 career equipment items (10 skis, 10 boots, 10 bindings)
in Blender 5.3.1 (Cycles, transparent RGBA studio lighting, 480x255 per tile)
to /tmp/gear_renders/tile_00..29.png.

Reads palettes from work/podmuch/career-gear-finishes.json and top-sheet textures
from /tmp/gear_tex/ski_0..9.png.
"""
import json
import math
import os
import bmesh
import bpy
from mathutils import Matrix, Vector

OUT_DIR = "/tmp/gear_renders"
TEX_DIR = "/tmp/gear_tex"
os.makedirs(OUT_DIR, exist_ok=True)

with open("work/podmuch/career-gear-finishes.json", "r", encoding="utf-8") as f:
    FINISHES = json.load(f)


def srgb_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgba(h, mul=1.0):
    h = h.lstrip("#")
    return (
        min(1.0, srgb_lin(int(h[0:2], 16) / 255.0) * mul),
        min(1.0, srgb_lin(int(h[2:4], 16) / 255.0) * mul),
        min(1.0, srgb_lin(int(h[4:6], 16) / 255.0) * mul),
        1.0,
    )


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 4
    scene.cycles.diffuse_bounces = 2
    scene.cycles.glossy_bounces = 2
    scene.render.resolution_x = 480
    scene.render.resolution_y = 255
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.exposure = 0.25

    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.14, 0.19, 0.25, 1.0)
    bg.inputs["Strength"].default_value = 0.9

    cam_d = bpy.data.cameras.new("Cam")
    cam_o = bpy.data.objects.new("Cam", cam_d)
    scene.collection.objects.link(cam_o)
    scene.camera = cam_o
    return scene, cam_o


def add_area(col, name, loc, target, energy, size, color):
    ld = bpy.data.lights.new(name, type="AREA")
    ld.energy = energy
    ld.size = size
    ld.color = color
    lo = bpy.data.objects.new(name, ld)
    lo.location = loc
    lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    col.objects.link(lo)
    return lo


def aim(cam, loc, target, lens=55.0):
    cam.data.type = "PERSP"
    cam.data.lens = lens
    cam.location = loc
    cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def make_mat(name, rgba, roughness=0.35, metallic=0.0, coat=0.0, carbon=False):
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if "Coat Roughness" in bsdf.inputs:
        bsdf.inputs["Coat Roughness"].default_value = 0.12
    if carbon:
        coord = nt.nodes.new("ShaderNodeTexCoord")
        chk = nt.nodes.new("ShaderNodeTexChecker")
        chk.inputs["Scale"].default_value = 260.0
        chk.inputs["Color1"].default_value = rgba
        chk.inputs["Color2"].default_value = (rgba[0] * 0.56, rgba[1] * 0.56, rgba[2] * 0.56, 1.0)
        nt.links.new(coord.outputs["Object"], chk.inputs["Vector"])
        nt.links.new(chk.outputs["Color"], bsdf.inputs["Base Color"])
    return m


def make_tex_mat(name, img_path, roughness=0.22, coat=0.65):
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = 0.08
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if "Coat Roughness" in bsdf.inputs:
        bsdf.inputs["Coat Roughness"].default_value = 0.08
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(img_path)
    tex.extension = "EXTEND"
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    return m


def link_mesh(col, name, bm, mat, loc=(0, 0, 0), rot=(0, 0, 0), smooth=True):
    m = bpy.data.meshes.new(name)
    bm.to_mesh(m)
    bm.free()
    if mat:
        m.materials.append(mat)
    if smooth:
        for p in m.polygons:
            p.use_smooth = True
    o = bpy.data.objects.new(name, m)
    o.location = loc
    o.rotation_euler = rot
    col.objects.link(o)
    return o


def add_box(col, name, size, loc, mat, rot=(0, 0, 0), bevel=0.004):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0, matrix=Matrix.Diagonal((*size, 1.0)))
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
    return link_mesh(col, name, bm, mat, loc, rot, smooth=True)


def add_cyl(col, name, r, depth, loc, mat, rot=(0, 0, 0), segs=20):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=segs, radius1=r, radius2=r, depth=depth)
    return link_mesh(col, name, bm, mat, loc, rot, smooth=True)


# ============================================================================
# 1. SKIS (10 variants)
# ============================================================================
def build_single_ski(col, name, y_off, top_mat, dark_mat, metal_mat):
    bm = bmesh.new()
    n_seg = 44
    L = 2.46
    rings = []
    for i in range(n_seg + 1):
        t = i / n_seg
        x = (t - 0.5) * L
        # Authentic wide ski jumping profile with rounded shovel tip
        if t > 0.88:
            tt = (t - 0.88) / 0.12
            w = 0.058 * math.sqrt(max(0.06, 1.0 - tt * tt * 0.92))
            z_bend = 0.105 * (tt ** 2.15)
            h = 0.0075 * (1.0 - 0.35 * tt)
        elif t < 0.05:
            tt = (0.05 - t) / 0.05
            w = 0.054 * (1.0 - 0.18 * tt * tt)
            z_bend = 0.008 * (tt ** 2.0)
            h = 0.008
        else:
            # Slight waist taper
            w = 0.056 + 0.003 * math.cos((t - 0.5) * math.pi * 2.0)
            # Subtle camber arch in middle
            z_bend = 0.014 * math.sin(t * math.pi)
            h = 0.0085 + 0.004 * math.exp(-((t - 0.48) / 0.18) ** 2)

        # 6-point cross-section (beveled top deck + base)
        pts = [
            (x, -w * 0.86, z_bend + h),
            (x,  0.0,      z_bend + h * 1.15),
            (x,  w * 0.86, z_bend + h),
            (x,  w,        z_bend),
            (x,  0.0,      z_bend - 0.002),
            (x, -w,        z_bend),
        ]
        rings.append([bm.verts.new(p) for p in pts])

    for i in range(n_seg):
        r0, r1 = rings[i], rings[i + 1]
        for k in range(6):
            k2 = (k + 1) % 6
            f = bm.faces.new((r0[k], r1[k], r1[k2], r0[k2]))
            f.material_index = 0 if k in (0, 1) else 1

    # Cap ends
    bm.faces.new(rings[0][::-1]).material_index = 1
    bm.faces.new(rings[-1]).material_index = 1

    m = bpy.data.meshes.new(name)
    bm.to_mesh(m)
    bm.free()
    m.materials.append(top_mat)
    m.materials.append(dark_mat)

    uv = m.uv_layers.new(name="UVMap").data
    for poly in m.polygons:
        poly.use_smooth = True
        for li in poly.loop_indices:
            co = m.vertices[m.loops[li].vertex_index].co
            u = (co.x + L * 0.5) / L
            v = (co.y + 0.060) / 0.120
            uv[li].uv = (max(0.0, min(1.0, u)), max(0.0, min(1.0, v)))

    ski_o = bpy.data.objects.new(name, m)
    ski_o.location = (0.0, y_off, 0.0)
    col.objects.link(ski_o)

    # Binding rail & plate on top of ski
    add_box(col, f"{name}_plate", (0.44, 0.072, 0.015), (-0.04, y_off, 0.028), dark_mat, bevel=0.004)
    add_box(col, f"{name}_toe", (0.085, 0.076, 0.024), (0.11, y_off, 0.036), metal_mat, bevel=0.004)
    add_box(col, f"{name}_heel", (0.105, 0.066, 0.026), (-0.19, y_off, 0.037), dark_mat, bevel=0.004)
    add_box(col, f"{name}_bridge", (0.18, 0.026, 0.014), (-0.04, y_off, 0.038), metal_mat, bevel=0.003)


def render_skis():
    for i in range(10):
        scene, cam = clear_scene()
        col = scene.collection
        add_area(col, "Key", (0.6, -1.5, 2.2), (0, 0, 0), 210.0, 2.4, (1.0, 0.99, 0.97))
        add_area(col, "Rim", (-1.4, 1.4, 1.8), (0, 0, 0), 180.0, 2.0, (0.82, 0.93, 1.0))
        add_area(col, "Fill", (1.8, 0.6, 1.2), (0, 0, 0), 95.0, 2.0, (0.92, 0.96, 1.0))

        top_mat = make_tex_mat(f"SkiTop_{i}", os.path.join(TEX_DIR, f"ski_{i}.png"),
                               roughness=0.26 if i < 4 else 0.18, coat=0.45 if i < 4 else 0.80)
        dark_mat = make_mat(f"SkiDark_{i}", (0.022, 0.026, 0.032, 1.0), roughness=0.42, metallic=0.1)
        metal_mat = make_mat(f"SkiMetal_{i}", (0.52, 0.56, 0.62, 1.0) if i != 6 else (0.76, 0.56, 0.12, 1.0),
                             roughness=0.25, metallic=0.85)

        build_single_ski(col, "SkiL", 0.095, top_mat, dark_mat, metal_mat)
        build_single_ski(col, "SkiR", -0.095, top_mat, dark_mat, metal_mat)

        # Full pair framing with generous clean margin around tips and tails
        aim(cam, (0.12, -1.42, 3.05), (0.02, 0.0, 0.02), lens=48.0)
        scene.render.filepath = os.path.join(OUT_DIR, f"tile_{i:02d}.png")
        bpy.ops.render.render(write_still=True)
        print(f"RENDERED SKI {i+1}/10")


# ============================================================================
# 2. BOOTS (10 variants)
# ============================================================================
def build_boot_scene(col, idx, primary_hex, accent_hex):
    is_carbon = idx >= 7
    is_buckles = idx >= 7
    primary_m = make_mat(f"BootMain_{idx}", hex_rgba(primary_hex),
                         roughness=0.48 if idx < 4 else 0.34 if idx < 7 else 0.24,
                         coat=0.08 if idx < 4 else 0.25 if idx < 7 else 0.65, carbon=is_carbon)
    accent_m = make_mat(f"BootAcc_{idx}", hex_rgba(accent_hex), roughness=0.35,
                        metallic=0.15 if not is_buckles else 0.72, coat=0.35)
    sole_m = make_mat(f"BootSole_{idx}", (0.02, 0.023, 0.028, 1.0), roughness=0.72)
    carbon_m = make_mat(f"BootCarb_{idx}", (0.035, 0.04, 0.048, 1.0), roughness=0.28, coat=0.45, carbon=True)
    metal_m = make_mat(f"BootMet_{idx}", (0.72, 0.76, 0.80, 1.0) if idx != 9 else (0.85, 0.64, 0.14, 1.0),
                       roughness=0.22, metallic=0.90)
    liner_m = make_mat(f"BootLiner_{idx}", (0.04, 0.045, 0.055, 1.0), roughness=0.82)

    # Sole base (slim, contoured ski jumping sole)
    add_box(col, "SoleMid", (0.28, 0.104, 0.022), (0.01, 0.0, 0.012), sole_m, bevel=0.006)
    add_box(col, "SoleHeel", (0.095, 0.098, 0.028), (-0.095, 0.0, 0.015), sole_m, bevel=0.006)
    add_box(col, "SoleAccent", (0.085, 0.106, 0.009), (0.045, 0.0, 0.012), accent_m, bevel=0.003)

    # Front FIS steel toe pin + bracket
    add_box(col, "ToePlate", (0.038, 0.068, 0.016), (0.155, 0.0, 0.014), metal_m, bevel=0.003)
    add_cyl(col, "ToePin", 0.0055, 0.064, (0.172, 0.0, 0.015), metal_m, rot=(math.pi * 0.5, 0.0, 0.0))

    # Foot / vamp sculpted via multi-section loft
    bm = bmesh.new()
    vamp_specs = [
        (-0.125, 0.022, 0.046, 0.044),
        (-0.070, 0.024, 0.050, 0.060),
        (-0.005, 0.024, 0.052, 0.068),
        (0.065,  0.022, 0.050, 0.052),
        (0.125,  0.020, 0.043, 0.034),
        (0.150,  0.018, 0.032, 0.022),
    ]
    v_rings = []
    segs = 14
    for x, z0, ry, rz in vamp_specs:
        ring = []
        for s in range(segs):
            ang = 2.0 * math.pi * s / segs
            cy = ry * math.cos(ang)
            cz = z0 + rz * (0.5 + 0.5 * math.sin(ang))
            ring.append(bm.verts.new((x, cy, cz)))
        v_rings.append(ring)
    for r in range(len(v_rings) - 1):
        for s in range(segs):
            s2 = (s + 1) % segs
            bm.faces.new((v_rings[r][s], v_rings[r + 1][s], v_rings[r + 1][s2], v_rings[r][s2]))
    bm.faces.new(v_rings[0][::-1])
    bm.faces.new(v_rings[-1])
    link_mesh(col, "FootVamp", bm, primary_m)

    # Tall forward-leaning sculpted ankle cuff
    bm = bmesh.new()
    cuff_specs = [
        (-0.062, 0.062, 0.064, 0.051),
        (-0.054, 0.125, 0.060, 0.049),
        (-0.042, 0.195, 0.057, 0.047),
        (-0.026, 0.265, 0.056, 0.046),
        (-0.016, 0.312, 0.054, 0.044),
    ]
    c_rings = []
    for cx, cz, rx, ry in cuff_specs:
        ring = []
        for s in range(segs):
            ang = 2.0 * math.pi * s / segs
            px = cx + rx * math.cos(ang)
            py = ry * math.sin(ang)
            # Higher rear collar like real ski jumping boots
            z_extra = 0.024 * max(0.0, -math.cos(ang)) if cz > 0.25 else 0.0
            ring.append(bm.verts.new((px, py, cz + z_extra)))
        c_rings.append(ring)
    for r in range(len(c_rings) - 1):
        for s in range(segs):
            s2 = (s + 1) % segs
            bm.faces.new((c_rings[r][s], c_rings[r + 1][s], c_rings[r + 1][s2], c_rings[r][s2]))
    bm.faces.new(c_rings[-1])
    link_mesh(col, "AnkleCuff", bm, primary_m)

    # Soft inner collar & tongue
    add_cyl(col, "InnerCollar", 0.044, 0.055, (-0.018, 0.0, 0.318), liner_m, rot=(0.0, 0.14, 0.0))
    add_box(col, "Tongue", (0.036, 0.052, 0.22), (0.012, 0.0, 0.195), liner_m, rot=(0.0, -0.18, 0.0), bevel=0.008)

    # Reinforced carbon heel counter
    add_box(col, "HeelCarbon", (0.088, 0.098, 0.082), (-0.092, 0.0, 0.064), carbon_m, rot=(0.0, 0.12, 0.0), bevel=0.012)
    # Ankle pivot rivet
    add_cyl(col, "AnkleRivet", 0.015, 0.106, (-0.056, 0.0, 0.105), accent_m, rot=(math.pi * 0.5, 0.0, 0.0))
    add_cyl(col, "AnkleRivetCore", 0.008, 0.110, (-0.056, 0.0, 0.105), sole_m, rot=(math.pi * 0.5, 0.0, 0.0))

    # Accent trim strips along collar & side seam
    add_box(col, "CollarTrim", (0.112, 0.096, 0.014), (-0.018, 0.0, 0.316), accent_m, rot=(0.0, -0.16, 0.0), bevel=0.005)
    add_box(col, "SideAccent", (0.022, 0.102, 0.165), (-0.028, 0.0, 0.195), accent_m, rot=(0.0, 0.16, 0.0), bevel=0.005)

    # Laces flush across instep
    for k in range(5):
        lx = 0.068 - k * 0.015
        lz = 0.068 + k * 0.020
        add_box(col, f"Lace_{k}", (0.010, 0.056, 0.007), (lx, 0.0, lz), accent_m, rot=(0.0, 0.35, 0.0), bevel=0.002)

    # Dual power straps (levels 1-7) OR 3 metallic CNC buckles (levels 8-10)
    if not is_buckles:
        for k, (sx, sz) in enumerate(((-0.024, 0.258), (-0.036, 0.196))):
            add_box(col, f"Strap_{k}", (0.124, 0.104, 0.034), (sx, 0.0, sz), primary_m, rot=(0.0, -0.12, 0.0), bevel=0.006)
            add_box(col, f"StrapTip_{k}", (0.036, 0.108, 0.030), (sx - 0.044, 0.0, sz + 0.004), accent_m, rot=(0.0, -0.12, 0.0), bevel=0.004)
    else:
        for k, (sx, sz) in enumerate(((-0.022, 0.264), (-0.034, 0.204), (0.028, 0.098))):
            rot_y = -0.12 if k < 2 else 0.42
            add_box(col, f"BuckleBand_{k}", (0.118, 0.106, 0.020), (sx, 0.0, sz), metal_m, rot=(0.0, rot_y, 0.0), bevel=0.004)
            add_box(col, f"BuckleLever_{k}", (0.044, 0.112, 0.026), (sx - 0.022, 0.0, sz), accent_m, rot=(0.0, rot_y, 0.0), bevel=0.004)


def render_boots():
    for i, (p_hex, a_hex) in enumerate(FINISHES["boots"]):
        scene, cam = clear_scene()
        col = scene.collection
        add_area(col, "Key", (0.45, -0.85, 0.65), (0.0, 0.0, 0.16), 34.0, 0.9, (1.0, 0.98, 0.95))
        add_area(col, "Rim", (-0.65, 0.55, 0.55), (0.0, 0.0, 0.16), 28.0, 0.7, (0.78, 0.92, 1.0))
        add_area(col, "Fill", (0.65, 0.45, 0.30), (0.0, 0.0, 0.16), 14.0, 0.8, (0.88, 0.94, 1.0))

        build_boot_scene(col, i, p_hex, a_hex)

        # Clean 3/4 side hero profile with full cuff and sole margins
        aim(cam, (0.20, -1.16, 0.26), (0.015, 0.0, 0.172), lens=54.0)
        scene.render.filepath = os.path.join(OUT_DIR, f"tile_{10 + i:02d}.png")
        bpy.ops.render.render(write_still=True)
        print(f"RENDERED BOOT {i+1}/10")


# ============================================================================
# 3. BINDINGS (10 variants — precision CNC FIS/Slatnar style)
# ============================================================================
def build_binding_scene(col, idx, primary_hex, accent_hex):
    is_carbon_plate = idx >= 8
    plate_m = make_mat(f"BindPlate_{idx}", hex_rgba(primary_hex),
                       roughness=0.28 if not is_carbon_plate else 0.24,
                       metallic=0.82 if not is_carbon_plate else 0.15,
                       coat=0.25 if not is_carbon_plate else 0.55,
                       carbon=is_carbon_plate)
    accent_m = make_mat(f"BindAcc_{idx}", hex_rgba(accent_hex),
                        roughness=0.22, metallic=0.86, coat=0.25)
    dark_m = make_mat(f"BindDark_{idx}", (0.028, 0.033, 0.040, 1.0), roughness=0.40, metallic=0.20, carbon=(idx >= 6))
    steel_m = make_mat(f"BindSteel_{idx}", (0.76, 0.80, 0.84, 1.0), roughness=0.18, metallic=0.94)

    # 1. Precision CNC baseplate
    add_box(col, "BasePlate", (0.34, 0.094, 0.016), (0.0, 0.0, 0.008), plate_m, bevel=0.004)
    # Recessed mounting bolt holes (6 anodized/steel bolts)
    for bx in (-0.11, -0.02, 0.07):
        for by in (-0.028, 0.028):
            add_cyl(col, f"Bolt_{bx}_{by}", 0.0075, 0.004, (bx, by, 0.0165), steel_m, segs=12)
            add_cyl(col, f"BoltIn_{bx}_{by}", 0.004, 0.005, (bx, by, 0.017), dark_m, segs=6)

    # 2. Front toe pivot bracket & locking latch (for boot pin)
    for by in (-0.034, 0.034):
        add_box(col, f"ToeJaw_{by}", (0.046, 0.014, 0.036), (0.125, by, 0.028), accent_m, bevel=0.003)
    add_cyl(col, "ToeRoller", 0.007, 0.076, (0.126, 0.0, 0.036), steel_m, rot=(math.pi * 0.5, 0.0, 0.0))
    add_box(col, "ToeLatch", (0.056, 0.034, 0.012), (0.148, 0.0, 0.020), dark_m, rot=(0.0, 0.22, 0.0), bevel=0.003)
    add_box(col, "ToeLatchBase", (0.042, 0.044, 0.014), (0.115, 0.0, 0.018), accent_m, bevel=0.003)

    # 3. Rear heel wedge pivot assembly (Slatnar / FIS hinged wedge)
    for by in (-0.034, 0.034):
        add_box(col, f"HeelEar_{by}", (0.068, 0.015, 0.052), (-0.075, by, 0.036), accent_m, bevel=0.003)
    add_cyl(col, "HeelAxle", 0.011, 0.088, (-0.075, 0.0, 0.048), steel_m, rot=(math.pi * 0.5, 0.0, 0.0))

    # Sculpted curved heel wedge arm
    add_box(col, "WedgeArm", (0.036, 0.046, 0.115), (-0.095, 0.0, 0.088), dark_m, rot=(0.0, -0.46, 0.0), bevel=0.007)
    add_box(col, "WedgeCap", (0.040, 0.042, 0.022), (-0.122, 0.0, 0.132), accent_m, rot=(0.0, -0.46, 0.0), bevel=0.005)
    add_cyl(col, "WedgeScrew", 0.006, 0.042, (-0.098, 0.0, 0.092), steel_m, rot=(0.0, math.pi * 0.5 - 0.46, 0.0))

    # Rear slide rail
    add_box(col, "RearRail", (0.062, 0.054, 0.016), (-0.135, 0.0, 0.018), dark_m, bevel=0.003)
    add_box(col, "RearStop", (0.016, 0.062, 0.024), (-0.158, 0.0, 0.024), accent_m, bevel=0.003)

    # 4. Coiled safety leash + carabiner on side
    for k in range(7):
        t = k / 6.0
        cx = -0.105 + t * 0.075
        cy = -0.058 - 0.016 * math.sin(t * math.pi)
        cz = 0.020 + 0.006 * math.sin(t * math.pi)
        add_cyl(col, f"Coil_{k}", 0.007, 0.006, (cx, cy, cz), dark_m, rot=(0.0, math.pi * 0.5, 0.2), segs=12)
    add_box(col, "Carabiner", (0.032, 0.018, 0.007), (-0.022, -0.066, 0.016), steel_m, rot=(0.0, 0.0, 0.35), bevel=0.002)


def render_bindings():
    for i, (p_hex, a_hex) in enumerate(FINISHES["bindings"]):
        scene, cam = clear_scene()
        col = scene.collection
        add_area(col, "Key", (0.42, -0.52, 0.56), (0.0, 0.0, 0.04), 28.0, 0.65, (1.0, 0.98, 0.95))
        add_area(col, "Rim", (-0.52, 0.44, 0.48), (0.0, 0.0, 0.04), 24.0, 0.55, (0.78, 0.92, 1.0))
        add_area(col, "Fill", (0.35, 0.48, 0.30), (0.0, 0.0, 0.04), 12.0, 0.65, (0.90, 0.95, 1.0))

        build_binding_scene(col, i, p_hex, a_hex)

        # Isometric 3/4 product hero shot with full margins
        aim(cam, (0.48, -0.50, 0.38), (-0.02, -0.008, 0.055), lens=54.0)
        scene.render.filepath = os.path.join(OUT_DIR, f"tile_{20 + i:02d}.png")
        bpy.ops.render.render(write_still=True)
        print(f"RENDERED BINDING {i+1}/10")


if __name__ == "__main__":
    render_skis()
    render_boots()
    render_bindings()
    print("ALL_30_GEAR_RENDERS_DONE")
