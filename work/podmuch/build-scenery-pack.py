"""
Builds a cohesive high-detail alpine ski-jumping scenery asset pack in Blender 5.3.1
for visual approval in SKOKI 2027 (v2 — refined geometry, lush spruce, rock-hugging snow,
rich AgX-calibrated alpine colors, architectural details, TV tower ladder, real ski pairs):
  1. Alpine snow-laden spruce tree (curved bark trunk, 16 dense drooping frond tiers, irregular snow pillows)
  2. FIS judges / timing booth (timber plank siding, dark steel frame, recessed door, mullions, FIS plate, desk + monitor)
  3. Alpine timber chalet (stone plinth, log cladding, shuttered mullioned warm windows, front door, balcony, heavy snowy gable roof)
  4. Team / service canopy tent (steel frame with diagonal wind braces, deep navy pitched canopy, valance signage, real paired skis)
  5. Steel TV / camera tower (braced lattice, access ladder, safety railing, glass broadcast box, camera body + matte lens hood)
  6. Snow-dusted granite boulder (form-fitting snow cap extracted from upper rock faces) & slatted alpine bench

Outputs:
  - work/podmuch/scenery-pack-v1.blend
  - 4 Cycles preview PNGs in --preview-dir
"""
import argparse
import importlib.util
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Vector, Matrix


def ensure_col(name, parent=None):
    c = bpy.data.collections.new(name)
    (parent or bpy.context.scene.collection).children.link(c)
    return c


def link_obj(name, mesh, col, loc=(0, 0, 0), rot=(0, 0, 0)):
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    col.objects.link(obj)
    return obj


def make_mat(name, color, roughness=0.72, metallic=0.0, emission=None, emission_strength=0.0, coat=0.0, alpha=1.0, sheen=0.0):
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
        if "Alpha" in b.inputs:
            b.inputs["Alpha"].default_value = alpha
        if emission is not None and "Emission Color" in b.inputs:
            b.inputs["Emission Color"].default_value = (*emission, 1.0)
            b.inputs["Emission Strength"].default_value = emission_strength
    return m


def make_text_sign_mat(name, text, bg_rgb, fg_rgb, stripe_rgb=None, w=512, h=128):
    """Create a crisp procedural sign texture using clean bitmap block glyphs in Blender."""
    glyphs = {
        "A": ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
        "C": ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
        "E": ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
        "F": ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
        "G": ["01111", "10000", "10000", "10111", "10001", "10001", "01110"],
        "I": ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
        "M": ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
        "N": ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
        "R": ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
        "S": ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
        "T": ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
        "V": ["10001", "10001", "10001", "10001", "01010", "01010", "00100"],
        " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
    }
    img = bpy.data.images.new(name + "_Img", width=w, height=h)
    px = [0.0] * (w * h * 4)
    for y in range(h):
        use_stripe = stripe_rgb is not None and (y < 14 or y >= h - 14)
        r, g, b = stripe_rgb if use_stripe else bg_rgb
        for x in range(w):
            o = (y * w + x) * 4
            px[o:o + 4] = [r, g, b, 1.0]

    scale = max(4, min(h // 10, (w - 40) // max(1, len(text) * 6 - 1)))
    text_w = (len(text) * 6 - 1) * scale
    text_h = 7 * scale
    ox = (w - text_w) // 2
    oy = (h - text_h) // 2
    for idx, ch in enumerate(text.upper()):
        pat = glyphs.get(ch, glyphs[" "])
        gx0 = ox + idx * 6 * scale
        for gy, row in enumerate(pat):
            for gx, bit in enumerate(row):
                if bit == "1":
                    for dy in range(scale):
                        for dx in range(scale):
                            py = oy + (6 - gy) * scale + dy
                            px_x = gx0 + gx * scale + dx
                            if 0 <= py < h and 0 <= px_x < w:
                                o = (py * w + px_x) * 4
                                px[o:o + 4] = [fg_rgb[0], fg_rgb[1], fg_rgb[2], 1.0]

    img.pixels.foreach_set(px)
    img.pack()
    m = bpy.data.materials.new(name)
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = 0.56
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    return m


def new_box(name, size, loc, mat, col, rot=(0, 0, 0), bevel=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0, matrix=Matrix.Diagonal((*size, 1.0)))
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=2, affect="EDGES", clamp_overlap=True)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat)
    for p in mesh.polygons:
        p.use_smooth = bevel > 0.0
    return link_obj(name, mesh, col, loc, rot)


def new_sign_panel(name, width, height, loc, mat, col, rot=(0, 0, 0)):
    """Flat quad facing -Y with exact [0..1] UVs so sign text reads left-to-right."""
    bm = bmesh.new()
    hw, hh = width * 0.5, height * 0.5
    v0 = bm.verts.new((-hw, 0.0, -hh))
    v1 = bm.verts.new((hw, 0.0, -hh))
    v2 = bm.verts.new((hw, 0.0, hh))
    v3 = bm.verts.new((-hw, 0.0, hh))
    f = bm.faces.new((v0, v1, v2, v3))
    uv_layer = bm.loops.layers.uv.new("UVMap")
    for loop, uv in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))):
        loop[uv_layer].uv = uv
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat)
    return link_obj(name, mesh, col, loc, rot)


def new_cyl(name, r1, r2, depth, loc, mat, col, segs=12, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat)
    for p in mesh.polygons:
        p.use_smooth = True
    return link_obj(name, mesh, col, loc, rot)


def new_bar(name, p0, p1, radius, mat, col, segs=8):
    v0, v1 = Vector(p0), Vector(p1)
    diff = v1 - v0
    length = diff.length
    mid = (v0 + v1) * 0.5
    obj = new_cyl(name, radius, radius, length, mid, mat, col, segs=segs)
    obj.rotation_euler = diff.to_track_quat("Z", "Y").to_euler()
    return obj


# --- 1. LUSH ALPINE SNOW-LADEN SPRUCE TREE ---
def add_branch_spray(bm_pine, bm_snow, origin, angle, length, width, droop, rng, add_snow=True):
    """Build a curved multi-segment evergreen bough with organic volume and rounded snow pillow."""
    ca, sa = math.cos(angle), math.sin(angle)
    fwd = Vector((ca, sa, 0.0))
    side = Vector((-sa, ca, 0.0))
    up = Vector((0.0, 0.0, 1.0))

    # 5 longitudinal profile stations along an arched drooping curve
    stations = [
        (0.00, 0.24, 0.16, 0.04),
        (0.28, 0.92, 0.26, -0.14),
        (0.56, 1.00, 0.24, -0.44),
        (0.82, 0.64, 0.17, -0.78),
        (1.00, 0.12, 0.06, -1.00),
    ]
    rings = []
    snow_rings = []
    n_seg = 6
    for t, w_mul, h_mul, d_mul in stations:
        jitter_s = rng.uniform(-0.04, 0.04) * length * t
        center = origin + fwd * (t * length) + side * jitter_s + up * (d_mul * droop)
        rw = width * w_mul * rng.uniform(0.90, 1.12)
        rh = width * h_mul * rng.uniform(0.90, 1.10)
        ring = []
        for s in range(n_seg):
            a = (s / n_seg) * math.tau
            # Flatten bottom slightly and round top for authentic heavy spruce boughs
            az = math.sin(a)
            z_off = rh * (az * 1.15 if az > 0 else az * 0.55)
            y_off = rw * math.cos(a)
            ring.append(bm_pine.verts.new(center + side * y_off + up * z_off))
        rings.append(ring)

        if add_snow and 0.05 < t < 0.95:
            sc = center + up * (rh * 0.88)
            srw = rw * 0.72 * rng.uniform(0.88, 1.08)
            srh = max(0.025, rh * 0.52)
            sring = []
            for s in range(5):
                a = (s / 5) * math.tau
                sring.append(bm_snow.verts.new(sc + side * (srw * math.cos(a)) + up * (srh * math.sin(a))))
            snow_rings.append(sring)

    # Connect pine rings
    for r in range(len(rings) - 1):
        r0, r1 = rings[r], rings[r + 1]
        for s in range(n_seg):
            sn = (s + 1) % n_seg
            f = bm_pine.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
            f.smooth = True
    # Cap base & tip
    c_start = sum((v.co for v in rings[0]), Vector()) / n_seg
    v_cs = bm_pine.verts.new(c_start)
    for s in range(n_seg):
        sn = (s + 1) % n_seg
        f = bm_pine.faces.new((v_cs, rings[0][sn], rings[0][s]))
        f.smooth = True
    c_end = sum((v.co for v in rings[-1]), Vector()) / n_seg + fwd * (0.04 * length) - up * (0.02 * length)
    v_ce = bm_pine.verts.new(c_end)
    for s in range(n_seg):
        sn = (s + 1) % n_seg
        f = bm_pine.faces.new((v_ce, rings[-1][s], rings[-1][sn]))
        f.smooth = True

    # Connect organic snow cushion rings
    if len(snow_rings) >= 2:
        ns = len(snow_rings[0])
        for r in range(len(snow_rings) - 1):
            r0, r1 = snow_rings[r], snow_rings[r + 1]
            for s in range(ns):
                sn = (s + 1) % ns
                f = bm_snow.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
                f.smooth = True
        v_s0 = bm_snow.verts.new(sum((v.co for v in snow_rings[0]), Vector()) / ns - fwd * (0.06 * length))
        v_s1 = bm_snow.verts.new(sum((v.co for v in snow_rings[-1]), Vector()) / ns + fwd * (0.05 * length))
        for s in range(ns):
            sn = (s + 1) % ns
            bm_snow.faces.new((v_s0, snow_rings[0][sn], snow_rings[0][s])).smooth = True
            bm_snow.faces.new((v_s1, snow_rings[-1][s], snow_rings[-1][sn])).smooth = True


def build_spruce(col, mats, loc=(0, 0, 0), height=9.4, seed=42):
    rng = random.Random(seed)
    root = bpy.data.objects.new("Spruce_Root", None)
    root.location = loc
    col.objects.link(root)

    # Organic tapered bark trunk
    trunk = new_cyl("Spruce_Trunk", 0.27, 0.045, height * 0.92, (0, 0, height * 0.46), mats["bark"], col, segs=12)
    trunk.parent = root

    bm_pine = bmesh.new()
    bm_snow = bmesh.new()

    tiers = 16
    for t_i in range(tiers):
        u = t_i / (tiers - 1)  # 0 bottom -> 1 near leader
        z = height * (0.14 + u * 0.78)
        # Classic narrow alpine spire taper with gentle fullness near bottom third
        envelope = (1.0 - 0.82 * (u ** 0.88)) * (0.92 + 0.14 * math.sin(u * math.pi))
        tier_len = height * 0.245 * envelope
        n_boughs = 9 if u < 0.38 else 8 if u < 0.68 else 6
        phase = t_i * 0.87 + rng.uniform(-0.18, 0.18)

        for b_i in range(n_boughs):
            ang = phase + (b_i / n_boughs) * math.tau + rng.uniform(-0.14, 0.14)
            blen = tier_len * rng.uniform(0.84, 1.14)
            bwidth = blen * rng.uniform(0.27, 0.34)
            droop = blen * (0.44 - 0.20 * u)
            origin = Vector((math.cos(ang) * 0.06, math.sin(ang) * 0.06, z + rng.uniform(-0.08, 0.08)))
            add_branch_spray(bm_pine, bm_snow, origin, ang, blen, bwidth, droop, rng, add_snow=(rng.random() > 0.12))

            # Add slight lateral side branchlets on lower lush tiers for irregular natural silhouette
            if u < 0.60 and rng.random() > 0.25:
                for sgn in (-1, 1):
                    if rng.random() > 0.45:
                        sub_ang = ang + sgn * rng.uniform(0.32, 0.52)
                        sub_orig = origin + Vector((math.cos(ang) * blen * 0.34, math.sin(ang) * blen * 0.34, -droop * 0.18))
                        add_branch_spray(
                            bm_pine, bm_snow, sub_orig, sub_ang,
                            blen * 0.48, bwidth * 0.56, droop * 0.42, rng,
                            add_snow=(rng.random() > 0.35),
                        )

    # Full rounded alpine spire crown tip (overlapping tufts instead of bare cone)
    for k in range(5):
        a = k * (math.tau / 5.0)
        add_branch_spray(
            bm_pine, bm_snow, Vector((0, 0, height * 0.90)), a,
            0.62, 0.20, 0.28, rng, add_snow=True,
        )
    bm_top = bmesh.new()
    bmesh.ops.create_cone(
        bm_top, cap_ends=True, segments=10, radius1=0.22, radius2=0.025, depth=1.15,
        matrix=Matrix.Translation((0, 0, height * 0.955)),
    )
    mesh_top = bpy.data.meshes.new("Spruce_Leader")
    bm_top.to_mesh(mesh_top)
    bm_top.free()
    mesh_top.materials.append(mats["pine_dark"])
    for p in mesh_top.polygons:
        p.use_smooth = True
    link_obj("Spruce_Leader", mesh_top, col).parent = root

    m_pine = bpy.data.meshes.new("Spruce_Boughs")
    bm_pine.to_mesh(m_pine)
    bm_pine.free()
    m_pine.materials.append(mats["pine"])
    link_obj("Spruce_Boughs", m_pine, col).parent = root

    m_snow = bpy.data.meshes.new("Spruce_Snow")
    bm_snow.to_mesh(m_snow)
    bm_snow.free()
    m_snow.materials.append(mats["snow"])
    link_obj("Spruce_Snow", m_snow, col).parent = root
    return root


# --- 2. FIS TIMING / JUDGES BOOTH ---
def build_fis_booth(col, mats, loc=(0, 0, 0)):
    root = bpy.data.objects.new("FIS_Booth", None)
    root.location = loc
    col.objects.link(root)

    def add(o):
        o.parent = root
        return o

    # Concrete plinth + front-right entry step
    add(new_box("Booth_Plinth", (3.65, 2.85, 0.34), (0, 0, 0.17), mats["concrete"], col, bevel=0.03))
    add(new_box("Booth_Step", (1.15, 0.56, 0.17), (1.92, 0.10, 0.085), mats["concrete"], col, bevel=0.02))

    # Timber lower walls with recessed horizontal plank shadow bands
    add(new_box("Booth_Body", (3.32, 2.48, 1.18), (0, 0, 0.92), mats["wood"], col, bevel=0.02))
    for pz in (0.54, 0.78, 1.02, 1.26):
        add(new_box("Booth_Plank", (3.36, 2.52, 0.035), (0, 0, pz), mats["wood_dark"], col))

    # Rear upper wall
    add(new_box("Booth_Back", (3.32, 0.24, 1.38), (0, 1.12, 2.18), mats["wood"], col, bevel=0.02))

    # Clean outer corner steel columns (pushed slightly proud to eliminate coplanar black artifacts)
    for sx in (-1.66, 1.66):
        for sy in (-1.24, 1.24):
            add(new_box("Booth_Post", (0.14, 0.14, 2.60), (sx, sy, 1.63), mats["steel_dark"], col, bevel=0.015))
    for mx in (-0.56, 0.56):
        add(new_box("Booth_Mullion", (0.08, 0.08, 1.34), (mx, -1.24, 2.18), mats["steel_dark"], col))

    # Window sills & panoramic glass windows
    add(new_box("Booth_SillF", (3.44, 0.18, 0.07), (0, -1.25, 1.56), mats["steel_dark"], col, bevel=0.01))
    add(new_box("Booth_GlassF", (3.18, 0.04, 1.18), (0, -1.22, 2.17), mats["glass"], col))
    for sx in (-1.63, 1.63):
        add(new_box("Booth_GlassS", (0.04, 2.28, 1.18), (sx, 0, 2.17), mats["glass"], col))

    # Interior desk + glowing timing screen
    add(new_box("Booth_Desk", (2.8, 0.65, 0.08), (0, -0.78, 1.48), mats["wood_dark"], col))
    add(new_box("Booth_Screen", (0.76, 0.05, 0.44), (-0.42, -0.82, 1.80), mats["screen"], col))

    # Deep crimson FIS trim stripe (slightly proud of plank bands)
    add(new_box("Booth_Stripe", (3.48, 2.64, 0.13), (0, 0, 1.46), mats["accent_red"], col, bevel=0.01))

    # Clean front-facing FIS TIMING sign plate mounted on the front roof fascia (100% unobstructed)
    add(new_box("Booth_SignBack", (2.36, 0.08, 0.34), (0, -1.80, 2.81), mats["steel_dark"], col, bevel=0.01))
    add(new_sign_panel("Booth_SignFace", 2.26, 0.28, (0, -1.845, 2.81), mats["sign_fis"], col))

    # Framed side door (set cleanly outside timber planks)
    add(new_box("Booth_DoorFrame", (0.10, 1.04, 2.14), (1.70, 0.10, 1.41), mats["steel_dark"], col, bevel=0.01))
    add(new_box("Booth_Door", (0.08, 0.88, 2.02), (1.74, 0.10, 1.38), mats["wood_dark"], col, bevel=0.015))
    add(new_box("Booth_DoorGlass", (0.09, 0.48, 0.62), (1.745, 0.10, 1.82), mats["glass"], col))
    add(new_box("Booth_Handle", (0.08, 0.14, 0.04), (1.80, -0.22, 1.24), mats["metal"], col))

    # Sloped overhanging slate roof + thick beveled snow cap
    add(new_box("Booth_Roof", (4.22, 3.55, 0.22), (0, 0.02, 3.00), mats["roof_dark"], col, rot=(0.12, 0, 0), bevel=0.025))
    add(new_box("Booth_RoofSnow", (4.12, 3.44, 0.25), (0, 0.05, 3.19), mats["snow"], col, rot=(0.12, 0, 0), bevel=0.09))
    add(new_cyl("Booth_Vent", 0.10, 0.10, 0.64, (-1.18, 0.72, 3.38), mats["metal"], col, segs=12))
    add(new_cyl("Booth_VentCap", 0.18, 0.04, 0.10, (-1.18, 0.72, 3.72), mats["steel_dark"], col, segs=12))
    return root


# --- 3. ALPINE TIMBER CHALET ---
def build_chalet(col, mats, loc=(0, 0, 0)):
    root = bpy.data.objects.new("Alpine_Chalet", None)
    root.location = loc
    col.objects.link(root)

    def add(o):
        o.parent = root
        return o

    # Stone foundation plinth
    add(new_box("Chalet_Stone", (6.5, 5.25, 0.78), (0, 0, 0.39), mats["stone"], col, bevel=0.04))
    # Main warm dark-honey alpine timber body
    add(new_box("Chalet_Walls", (6.0, 4.8, 3.36), (0, 0, 2.44), mats["wood_warm"], col, bevel=0.02))

    # Subtle horizontal log courses along walls
    for lz in (1.15, 1.55, 1.95, 2.35, 2.75, 3.15, 3.55, 3.95):
        add(new_box("Chalet_Log", (6.06, 4.86, 0.04), (0, 0, lz), mats["wood_dark"], col))

    # Corner log trims
    for sx in (-3.0, 3.0):
        for sy in (-2.4, 2.4):
            add(new_box("Chalet_Corner", (0.30, 0.30, 3.44), (sx, sy, 2.44), mats["wood_dark"], col, bevel=0.02))

    # Warm-lit mullioned windows with deep-crimson alpine shutters
    for wx in (-1.75, 0.0, 1.75):
        for wz in (1.76, 3.26):
            if wz < 2.2 and wx == 0.0:
                # Ground-floor carved alpine timber entry door instead of middle window
                add(new_box("Chalet_DoorFrame", (1.18, 0.14, 1.88), (0.0, -2.44, 1.66), mats["wood_dark"], col, bevel=0.015))
                add(new_box("Chalet_Door", (0.98, 0.10, 1.76), (0.0, -2.47, 1.62), mats["accent_red"], col, bevel=0.015))
                add(new_box("Chalet_DoorWin", (0.48, 0.11, 0.42), (0.0, -2.48, 2.04), mats["win_warm"], col))
                add(new_box("Chalet_DoorStep", (1.42, 0.56, 0.22), (0.0, -2.72, 0.68), mats["stone"], col, bevel=0.02))
                continue
            add(new_box("Chalet_WinFrame", (1.02, 0.14, 0.98), (wx, -2.43, wz), mats["wood_dark"], col, bevel=0.01))
            add(new_box("Chalet_WinSill", (1.14, 0.24, 0.08), (wx, -2.50, wz - 0.50), mats["wood_dark"], col, bevel=0.01))
            add(new_box("Chalet_WinGlow", (0.82, 0.04, 0.78), (wx, -2.505, wz), mats["win_warm"], col))
            # Cross mullions sitting cleanly on glass surface
            add(new_box("Chalet_MulV", (0.05, 0.04, 0.79), (wx, -2.525, wz), mats["wood_dark"], col))
            add(new_box("Chalet_MulH", (0.83, 0.04, 0.05), (wx, -2.525, wz), mats["wood_dark"], col))
            for s in (-1, 1):
                add(new_box("Chalet_Shutter", (0.28, 0.06, 0.92), (wx + s * 0.65, -2.46, wz), mats["accent_red"], col, bevel=0.01))

    # Wooden front balcony with carved posts & bottom snow dust
    add(new_box("Chalet_BalcFloor", (4.7, 1.08, 0.16), (0, -2.88, 2.66), mats["wood_dark"], col, bevel=0.02))
    add(new_box("Chalet_BalcRail", (4.7, 0.11, 0.10), (0, -3.35, 3.55), mats["wood_dark"], col, bevel=0.015))
    add(new_box("Chalet_BalcSnow", (4.65, 0.12, 0.05), (0, -3.35, 3.62), mats["snow"], col, bevel=0.02))
    for rx in (-2.25, -1.5, -0.75, 0.0, 0.75, 1.5, 2.25):
        add(new_box("Chalet_BalcPost", (0.09, 0.09, 0.88), (rx, -3.35, 3.12), mats["wood_dark"], col))

    # Flush gable triangle walls overlapping top of timber walls to eliminate side slit
    bm_g = bmesh.new()
    for sx in (-3.01, 3.01):
        v0 = bm_g.verts.new((sx, -2.41, 3.92))
        v1 = bm_g.verts.new((sx, 2.41, 3.92))
        v2 = bm_g.verts.new((sx, 0.0, 5.84))
        bm_g.faces.new((v0, v1, v2) if sx > 0 else (v1, v0, v2))
    mg = bpy.data.meshes.new("Chalet_Gables")
    bm_g.to_mesh(mg)
    bm_g.free()
    mg.materials.append(mats["wood_warm"])
    add(link_obj("Chalet_Gables", mg, col))

    # Heavy overhanging gable roof + soft snow blankets
    pitch = 0.56
    for side in (-1, 1):
        add(new_box("Chalet_RoofSide", (7.35, 3.85, 0.24), (0, side * 1.50, 4.92), mats["roof_dark"], col, rot=(side * -pitch, 0, 0), bevel=0.03))
        add(new_box("Chalet_SnowSide", (7.22, 3.76, 0.30), (0, side * 1.52, 5.16), mats["snow"], col, rot=(side * -pitch, 0, 0), bevel=0.11))
    add(new_box("Chalet_Ridge", (7.38, 0.44, 0.28), (0, 0, 5.98), mats["snow"], col, bevel=0.09))

    # Stone chimney + snow cap
    add(new_box("Chalet_Chimney", (0.76, 0.76, 2.25), (1.85, 0.75, 5.75), mats["stone"], col, bevel=0.03))
    add(new_box("Chalet_ChimSnow", (0.88, 0.88, 0.16), (1.85, 0.75, 6.92), mats["snow"], col, bevel=0.06))
    return root


# --- 4. TEAM / SERVICE CANOPY TENT ---
def build_service_tent(col, mats, loc=(0, 0, 0)):
    root = bpy.data.objects.new("Service_Tent", None)
    root.location = loc
    col.objects.link(root)

    def add(o):
        o.parent = root
        return o

    hw, hd, eave, peak = 1.65, 1.25, 2.30, 3.16
    # Weighted feet, aluminum frame legs, and angled corner wind braces
    for sx in (-hw, hw):
        for sy in (-hd, hd):
            add(new_box("Tent_Base", (0.26, 0.26, 0.10), (sx, sy, 0.05), mats["steel_dark"], col, bevel=0.02))
            add(new_cyl("Tent_Leg", 0.036, 0.036, eave, (sx, sy, eave * 0.5), mats["metal"], col, segs=10))
            add(new_bar("Tent_Brace", (sx, sy, 1.88), (sx - math.copysign(0.46, sx), sy, eave), 0.020, mats["metal"], col))

    # Tensioned pitched fabric canopy
    bm = bmesh.new()
    A = bm.verts.new((-hw - 0.06, -hd - 0.06, eave))
    B = bm.verts.new((hw + 0.06, -hd - 0.06, eave))
    C = bm.verts.new((hw + 0.06, hd + 0.06, eave))
    D = bm.verts.new((-hw - 0.06, hd + 0.06, eave))
    L = bm.verts.new((-0.44, 0, peak))
    R = bm.verts.new((0.44, 0, peak))
    for face in ((A, B, R, L), (B, C, R), (C, D, L, R), (D, A, L)):
        bm.faces.new(face)
    m_roof = bpy.data.meshes.new("Tent_Canopy")
    bm.to_mesh(m_roof)
    bm.free()
    m_roof.materials.append(mats["tent_navy"])
    add(link_obj("Tent_Canopy", m_roof, col))

    # Contrasting ridge trim bars
    for p0, p1 in (
        ((-hw - 0.06, -hd - 0.06, eave), (-0.44, 0, peak)),
        ((hw + 0.06, -hd - 0.06, eave), (0.44, 0, peak)),
        ((-0.44, 0, peak), (0.44, 0, peak)),
    ):
        add(new_bar("Tent_Seam", p0, p1, 0.018, mats["accent_red"], col))

    # Valance skirt with RACE SERVICE banner plate + drip trim
    add(new_box("Tent_ValF", (hw * 2 + 0.14, 0.05, 0.34), (0, -hd - 0.06, eave - 0.17), mats["tent_navy"], col))
    add(new_sign_panel("Tent_Banner", 2.55, 0.27, (0, -hd - 0.092, eave - 0.16), mats["sign_service"], col))
    add(new_box("Tent_TrimF", (hw * 2 + 0.16, 0.06, 0.055), (0, -hd - 0.075, eave - 0.34), mats["accent_red"], col))

    # Rear wind wall + equipment duffel mat
    add(new_box("Tent_BackWall", (hw * 2, 0.05, eave - 0.12), (0, hd, eave * 0.5), mats["tent_navy"], col))
    add(new_box("Tent_BackStripe", (hw * 2, 0.06, 0.13), (0, hd - 0.01, 1.25), mats["accent_red"], col))
    add(new_box("Tent_Mat", (hw * 2.04, hd * 2.00, 0.045), (0, 0, 0.022), mats["steel_dark"], col))

    # Grounded ski rack with 3 REAL pairs of jumping skis (curved tips + bindings)
    rx = -hw - 0.68
    add(new_box("Rack_BaseL", (0.08, 0.58, 0.07), (rx - 0.48, -0.35, 0.035), mats["steel_dark"], col))
    add(new_box("Rack_BaseR", (0.08, 0.58, 0.07), (rx + 0.48, -0.35, 0.035), mats["steel_dark"], col))
    add(new_box("Rack_PostL", (0.06, 0.06, 1.18), (rx - 0.48, -0.35, 0.60), mats["steel_dark"], col))
    add(new_box("Rack_PostR", (0.06, 0.06, 1.18), (rx + 0.48, -0.35, 0.60), mats["steel_dark"], col))
    add(new_box("Rack_Rail", (1.06, 0.08, 0.08), (rx, -0.35, 1.15), mats["steel_dark"], col))
    for i, col_mat in enumerate((mats["accent_red"], mats["accent_yellow"], mats["accent_teal"])):
        pair_x = rx - 0.30 + i * 0.30
        for s_off in (-0.065, 0.065):
            sx = pair_x + s_off
            # Ski body
            add(new_box("Rack_Ski", (0.105, 0.022, 1.98), (sx, -0.29, 1.02), col_mat, col, rot=(-0.06, 0, 0), bevel=0.004))
            # Upturned curved tip
            add(new_box("Rack_Tip", (0.098, 0.020, 0.24), (sx, -0.21, 2.08), col_mat, col, rot=(-0.38, 0, 0), bevel=0.004))
            # Dark binding block
            add(new_box("Rack_Bind", (0.086, 0.044, 0.18), (sx, -0.27, 0.72), mats["steel_dark"], col))
    return root


# --- 5. STEEL TV / CAMERA TOWER ---
def build_tv_tower(col, mats, loc=(0, 0, 0)):
    root = bpy.data.objects.new("TV_Tower", None)
    root.location = loc
    col.objects.link(root)

    def add(o):
        o.parent = root
        return o

    bw, tw, deck_z = 1.35, 1.05, 4.35
    corners_b = [(-bw, -bw), (bw, -bw), (bw, bw), (-bw, bw)]
    corners_t = [(-tw, -tw), (tw, -tw), (tw, tw), (-tw, tw)]
    for i in range(4):
        bx, by = corners_b[i]
        tx, ty = corners_t[i]
        add(new_box("Tower_Foot", (0.46, 0.46, 0.28), (bx, by, 0.14), mats["concrete"], col, bevel=0.025))
        add(new_bar("Tower_Leg", (bx, by, 0.22), (tx, ty, deck_z), 0.065, mats["steel_dark"], col))

    for tier_z0, tier_z1 in ((0.4, 2.35), (2.35, deck_z - 0.15)):
        f0, f1 = tier_z0 / deck_z, tier_z1 / deck_z
        for i in range(4):
            j = (i + 1) % 4
            p00 = (corners_b[i][0] + (corners_t[i][0] - corners_b[i][0]) * f0, corners_b[i][1] + (corners_t[i][1] - corners_b[i][1]) * f0, tier_z0)
            p10 = (corners_b[j][0] + (corners_t[j][0] - corners_b[j][0]) * f0, corners_b[j][1] + (corners_t[j][1] - corners_b[j][1]) * f0, tier_z0)
            p01 = (corners_b[i][0] + (corners_t[i][0] - corners_b[i][0]) * f1, corners_b[i][1] + (corners_t[i][1] - corners_b[i][1]) * f1, tier_z1)
            p11 = (corners_b[j][0] + (corners_t[j][0] - corners_b[j][0]) * f1, corners_b[j][1] + (corners_t[j][1] - corners_b[j][1]) * f1, tier_z1)
            add(new_bar("Tower_Brace", p00, p11, 0.026, mats["metal"], col))
            add(new_bar("Tower_Brace", p10, p01, 0.026, mats["metal"], col))
            add(new_bar("Tower_H", p01, p11, 0.032, mats["steel_dark"], col))

    # Access ladder running up the left face to the platform deck
    lx_bot = -bw - 0.14
    lx_top = -tw - 0.18
    for sy in (-0.24, 0.24):
        add(new_bar("Tower_LadRail", (lx_bot, sy, 0.05), (lx_top, sy, deck_z + 0.15), 0.024, mats["metal"], col))
    for k in range(13):
        t = (k + 0.5) / 13.0
        rx = lx_bot + (lx_top - lx_bot) * t
        rz = 0.05 + (deck_z - 0.05) * t
        add(new_bar("Tower_LadRung", (rx, -0.24, rz), (rx, 0.24, rz), 0.016, mats["metal"], col))

    # Platform deck + safety railings
    add(new_box("Tower_Deck", (2.60, 2.60, 0.18), (0, 0, deck_z), mats["steel_dark"], col, bevel=0.02))
    rail_z = deck_z + 1.02
    pts = [(-1.22, -1.22), (1.22, -1.22), (1.22, 1.22), (-1.22, 1.22)]
    for rx, ry in pts:
        add(new_bar("Tower_RPost", (rx, ry, deck_z), (rx, ry, rail_z), 0.030, mats["metal"], col))
    for i in range(4):
        a, b = pts[i], pts[(i + 1) % 4]
        add(new_bar("Tower_RailTop", (a[0], a[1], rail_z), (b[0], b[1], rail_z), 0.028, mats["metal"], col))
        add(new_bar("Tower_RailMid", (a[0], a[1], deck_z + 0.54), (b[0], b[1], deck_z + 0.54), 0.022, mats["metal"], col))

    # Matte broadcast cabin on top with red TV sign plate mounted cleanly on front railing
    add(new_box("Tower_BoxBase", (1.90, 1.78, 0.90), (0, 0.14, deck_z + 0.54), mats["matte_steel"], col, bevel=0.02))
    add(new_box("Tower_SignBack", (1.28, 0.06, 0.36), (0, -1.24, deck_z + 0.62), mats["steel_dark"], col, bevel=0.01))
    add(new_sign_panel("Tower_Sign", 1.18, 0.30, (0, -1.275, deck_z + 0.62), mats["sign_tv"], col))
    add(new_box("Tower_BoxGlass", (1.80, 0.05, 0.98), (0, -0.72, deck_z + 1.48), mats["glass"], col))
    add(new_box("Tower_BoxRoof", (2.20, 2.10, 0.16), (0, 0.10, deck_z + 2.04), mats["roof_dark"], col, bevel=0.02))
    add(new_box("Tower_BoxSnow", (2.10, 2.00, 0.20), (0, 0.10, deck_z + 2.22), mats["snow"], col, bevel=0.08))

    # Broadcast TV camera body & matte telephoto lens hood
    add(new_box("Tower_CamBody", (0.42, 0.56, 0.36), (0.0, -0.58, deck_z + 1.40), mats["matte_steel"], col, bevel=0.02))
    add(new_cyl("Tower_TVLens", 0.12, 0.15, 0.52, (0.0, -0.96, deck_z + 1.40), mats["matte_steel"], col, rot=(math.pi / 2, 0, 0), segs=16))
    add(new_cyl("Tower_TVGlass", 0.11, 0.11, 0.04, (0.0, -1.21, deck_z + 1.40), mats["glass"], col, rot=(math.pi / 2, 0, 0), segs=16))
    return root


# --- 6. SNOW-DUSTED GRANITE BOULDER (FORM-FITTING SNOW) & ALPINE BENCH ---
def build_boulder_and_bench(col, mats, loc=(0, 0, 0)):
    root = bpy.data.objects.new("Props_Small", None)
    root.location = loc
    col.objects.link(root)

    # Sculpted irregular granite boulder
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=0.88)
    rng = random.Random(11)
    for v in bm.verts:
        p = v.co
        n = 0.88 + 0.18 * math.sin(p.x * 3.1 + p.y * 2.4) + 0.10 * math.cos(p.z * 4.3 - p.x * 2.2) + rng.uniform(-0.04, 0.04)
        p.x *= 1.18 * n
        p.y *= 0.90 * n
        p.z = max(-0.06, p.z * 0.72 * n)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m_rock = bpy.data.meshes.new("Alpine_Boulder")
    bm.to_mesh(m_rock)
    for p in m_rock.polygons:
        p.use_smooth = False
    m_rock.materials.append(mats["stone"])
    r_obj = link_obj("Alpine_Boulder", m_rock, col, (-0.95, 0.0, 0.12))
    r_obj.parent = root

    # Form-fitting snow cap extracted directly from upward-facing faces of the boulder!
    bm_snow = bm.copy()
    bm.free()
    to_del = [f for f in bm_snow.faces if f.normal.z < 0.42 or f.calc_center_median().z < 0.18]
    bmesh.ops.delete(bm_snow, geom=to_del, context="FACES")
    bmesh.ops.solidify(bm_snow, geom=bm_snow.faces[:], thickness=0.09)
    for v in bm_snow.verts:
        v.co.z += 0.06
    bm_snow.normal_update()
    m_snow = bpy.data.meshes.new("Boulder_SnowCap")
    bm_snow.to_mesh(m_snow)
    bm_snow.free()
    for p in m_snow.polygons:
        p.use_smooth = True
    m_snow.materials.append(mats["snow"])
    s_obj = link_obj("Boulder_SnowCap", m_snow, col, (-0.95, 0.0, 0.12))
    s_obj.parent = root

    # Slatted alpine timber bench with rich dark steel legs and snow trim
    bx = 0.95
    for lx in (-0.68, 0.68):
        l1 = new_box("Bench_Leg", (0.08, 0.48, 0.46), (bx + lx, 0.0, 0.23), mats["matte_steel"], col, bevel=0.01)
        l2 = new_box("Bench_BackPost", (0.07, 0.07, 0.56), (bx + lx, 0.23, 0.66), mats["matte_steel"], col, rot=(-0.18, 0, 0))
        l1.parent = l2.parent = root
    for sy in (-0.16, 0.0, 0.16):
        s = new_box("Bench_Seat", (1.68, 0.12, 0.05), (bx, sy, 0.47), mats["wood_warm"], col, bevel=0.01)
        s.parent = root
    for sz in (0.64, 0.82):
        bk = new_box("Bench_Back", (1.68, 0.05, 0.12), (bx, 0.24, sz), mats["wood_warm"], col, rot=(-0.18, 0, 0), bevel=0.01)
        bk.parent = root
    sn_back = new_box("Bench_SnowBack", (1.64, 0.11, 0.055), (bx, 0.24, 0.90), mats["snow"], col, bevel=0.025)
    sn_seat = new_box("Bench_SnowSeat", (1.60, 0.10, 0.032), (bx, 0.08, 0.505), mats["snow"], col, bevel=0.014)
    sn_back.parent = sn_seat.parent = root
    return root


def configure_cycles(scene, w=1280, h=720, samples=32):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    scene.render.resolution_x = w
    scene.render.resolution_y = h
    scene.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
    scene.view_settings.exposure = -1.05
    if hasattr(scene.view_settings, "look"):
        looks = [i.identifier for i in scene.view_settings.bl_rna.properties["look"].enum_items]
        for pref in ("AgX - Medium High Contrast", "AgX - Base Contrast"):
            if pref in looks:
                scene.view_settings.look = pref
                break

    world = bpy.data.worlds.new("AlpineStudio")
    scene.world = world
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.64, 0.76, 0.92, 1.0)
        bg.inputs["Strength"].default_value = 0.65


def add_lights(col):
    def area(name, loc, target, energy, size, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = energy
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        col.objects.link(lo)

    area("SunKey", (15.0, -18.0, 17.0), (0, 0, 2.2), 20500.0, 7.0, (1.0, 0.94, 0.85))
    area("SkyFill", (-16.0, -10.0, 10.0), (0, 0, 2.2), 4600.0, 12.0, (0.68, 0.82, 1.0))
    area("BackRim", (2.0, 18.0, 12.0), (0, 0, 2.5), 10500.0, 10.0, (0.80, 0.90, 1.0))


def aim(cam, loc, target, lens=35.0):
    cam.location = loc
    cam.data.lens = lens
    cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-blend", default="work/podmuch/scenery-pack-v1.blend")
    parser.add_argument("--preview-dir", default="")
    args = parser.parse_args(argv)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    configure_cycles(scene)

    mats = {
        "snow": make_mat("Snow", (0.88, 0.92, 0.96), roughness=0.72),
        "bark": make_mat("Bark", (0.11, 0.062, 0.036), roughness=0.94),
        "pine": make_mat("Pine", (0.025, 0.095, 0.055), roughness=0.88),
        "pine_dark": make_mat("PineDark", (0.016, 0.065, 0.038), roughness=0.90),
        "wood": make_mat("WoodSiding", (0.24, 0.125, 0.055), roughness=0.78),
        "wood_warm": make_mat("WoodWarm", (0.29, 0.145, 0.062), roughness=0.76),
        "wood_dark": make_mat("WoodDark", (0.085, 0.048, 0.026), roughness=0.82),
        "stone": make_mat("Stone", (0.22, 0.24, 0.28), roughness=0.90),
        "concrete": make_mat("Concrete", (0.36, 0.38, 0.42), roughness=0.86),
        "steel_dark": make_mat("SteelDark", (0.055, 0.068, 0.088), roughness=0.46, metallic=0.72),
        "matte_steel": make_mat("MatteSteel", (0.062, 0.072, 0.088), roughness=0.68, metallic=0.42),
        "metal": make_mat("Aluminum", (0.58, 0.63, 0.68), roughness=0.34, metallic=0.84),
        "roof_dark": make_mat("RoofSlate", (0.065, 0.085, 0.115), roughness=0.58, metallic=0.35),
        "glass": make_mat("Glass", (0.06, 0.16, 0.26), roughness=0.06, metallic=0.25, coat=1.0, alpha=0.56),
        "screen": make_mat("TimingScreen", (0.08, 0.72, 0.66), roughness=0.2, emission=(0.12, 0.86, 0.76), emission_strength=3.8),
        "win_warm": make_mat("WindowWarm", (1.0, 0.64, 0.22), roughness=0.18, emission=(1.0, 0.56, 0.16), emission_strength=3.4),
        "tent_navy": make_mat("TentNavy", (0.020, 0.095, 0.215), roughness=0.70, sheen=0.22),
        "accent_red": make_mat("AccentRed", (0.42, 0.018, 0.026), roughness=0.58),
        "accent_yellow": make_mat("AccentYellow", (0.78, 0.50, 0.025), roughness=0.36),
        "accent_teal": make_mat("AccentTeal", (0.025, 0.34, 0.32), roughness=0.36),
        "sign_fis": make_text_sign_mat("SignFIS", "FIS TIMING", (0.04, 0.08, 0.16), (0.96, 0.98, 1.0), stripe_rgb=(0.56, 0.03, 0.04)),
        "sign_service": make_text_sign_mat("SignService", "RACE SERVICE", (0.02, 0.09, 0.20), (0.96, 0.98, 1.0), stripe_rgb=(0.56, 0.03, 0.04)),
        "sign_tv": make_text_sign_mat("SignTV", "TV", (0.48, 0.02, 0.03), (0.98, 0.98, 1.0), w=256, h=128),
    }

    studio = ensure_col("Studio")
    fbm = bmesh.new()
    bmesh.ops.create_grid(fbm, x_segments=1, y_segments=1, size=38.0)
    fm = bpy.data.meshes.new("GroundSnow")
    fbm.to_mesh(fm)
    fbm.free()
    fm.materials.append(mats["snow"])
    link_obj("GroundSnow", fm, studio)
    add_lights(studio)

    cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
    studio.objects.link(cam)
    scene.camera = cam

    build_spruce(ensure_col("Spruce"), mats, loc=(-11.6, 1.5, 0.0), height=9.4, seed=42)
    build_fis_booth(ensure_col("FIS_Booth"), mats, loc=(-5.9, -0.2, 0.0))
    build_chalet(ensure_col("Alpine_Chalet"), mats, loc=(1.1, 2.2, 0.0))
    build_service_tent(ensure_col("Service_Tent"), mats, loc=(7.8, -0.4, 0.0))
    build_tv_tower(ensure_col("TV_Tower"), mats, loc=(13.2, 0.8, 0.0))
    build_boulder_and_bench(ensure_col("Boulder_Bench"), mats, loc=(-0.9, -3.9, 0.0))

    # Scale reference 1.74m spectator standing cleanly in the clear gap beside the chalet bench
    spec = importlib.util.spec_from_file_location("bs", os.path.abspath("work/podmuch/build-supporter.py"))
    bs = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(bs)
    bm_fan = bs.build_spectator_bmesh(high_detail=True)
    fan_obj = bs.bmesh_to_object("ScaleRef_Fan", bm_fan, studio, bs.make_outfit_materials(
        "RefFan", (0.44, 0.025, 0.035), (0.88, 0.90, 0.94), (0.48, 0.03, 0.04), (0.44, 0.025, 0.035), (0.06, 0.30, 0.62)
    ))
    fan_obj.location = (2.35, -3.6, 0.0)
    bm_fan.free()

    if args.preview_dir:
        os.makedirs(args.preview_dir, exist_ok=True)
        # 1. Wide panoramic lineup (full spruce tip & full TV tower snow roof inside frame)
        aim(cam, (0.9, -27.5, 8.2), (0.9, 0.3, 3.0), lens=32.0)
        scene.render.filepath = os.path.join(args.preview_dir, "scenery_zestaw.png")
        bpy.ops.render.render(write_still=True)

        # 2. Spruce hero close-up
        aim(cam, (-7.4, -11.8, 4.9), (-11.6, 1.5, 4.4), lens=42.0)
        scene.render.filepath = os.path.join(args.preview_dir, "scenery_swierk.png")
        bpy.ops.render.render(write_still=True)

        # 3. FIS booth + Alpine chalet + boulder/bench close-up
        aim(cam, (-2.6, -12.6, 3.6), (-1.8, 0.8, 2.5), lens=36.0)
        scene.render.filepath = os.path.join(args.preview_dir, "scenery_budka_chata.png")
        bpy.ops.render.render(write_still=True)

        # 4. Service tent + paired skis + TV tower (full height with ladder & snow roof)
        aim(cam, (10.3, -14.2, 4.6), (10.4, 0.4, 3.2), lens=32.0)
        scene.render.filepath = os.path.join(args.preview_dir, "scenery_namiot_wieza.png")
        bpy.ops.render.render(write_still=True)

    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.out_blend))
    print("SCENERY_PACK_V2_BUILT", os.path.abspath(args.out_blend))


if __name__ == "__main__":
    main()
