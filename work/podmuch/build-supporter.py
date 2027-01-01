"""
Builds a high-detail, anatomically proportioned adult winter ski-jumping spectator
model (LOD0 + LOD1) in Blender 5.3.1 for SKOKI 2027.

Coordinate convention (matching Three.js in supporters.mjs):
  - X: left/right (meters, symmetric)
  - Y: up (0.00 = ground/soles, ~1.74 = adult crown, ~1.83 = beanie pom-pom)
  - Z: forward (+Z faces the landing slope / camera)

Blender works Z-up internally; we author in Blender Z-up (forward = -Y) and
convert cleanly to Three.js Y-up (x_three = x_bl, y_three = z_bl, z_three = -y_bl)
on JSON export.

Part IDs (fanPart.y):
  0 = jacket (tinted per instance by coat color)
  1 = dark winter gear (boots upper, mittens)
  2 = insulated pants
  3 = skin (face, ears, nose, neck)
  4 = knit beanie (tinted per instance)
  5 = knit scarf & cuffs (tinted per instance)
  6 = pom-pom (tinted per instance)
  7 = mirrored goggle lens
  8 = dark accents (goggle frame/strap, eyebrows, pupils, zipper, boot soles)
  9 = lips / mouth
 10 = sclera / eye whites
 11 = hair peeking out from under beanie (tinted per instance)
"""
import argparse
import json
import math
import os
import sys

import bmesh
import bpy
from mathutils import Vector

PART_JACKET = 0
PART_GEAR = 1
PART_PANTS = 2
PART_SKIN = 3
PART_BEANIE = 4
PART_SCARF = 5
PART_POM = 6
PART_GOGGLE_LENS = 7
PART_DARK = 8
PART_LIPS = 9
PART_SCLERA = 10
PART_HAIR = 11


def ensure_collection(name, parent=None):
    col = bpy.data.collections.new(name)
    (parent or bpy.context.scene.collection).children.link(col)
    return col


def make_material(name, color, roughness=0.78, metallic=0.0, coat=0.0, sheen=0.0):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (*color, 1.0)
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if "Coat Weight" in bsdf.inputs:
            bsdf.inputs["Coat Weight"].default_value = coat
        if "Sheen Weight" in bsdf.inputs:
            bsdf.inputs["Sheen Weight"].default_value = sheen
    return mat


def create_loft(bm, rings, cap_bottom=True, cap_top=True, part_id=0, arm_weights=None):
    """Build a closed quad loft from a list of rings [(x, y, z), ...]."""
    part_layer = bm.faces.layers.int.get("fan_part") or bm.faces.layers.int.new("fan_part")
    weight_layer = bm.verts.layers.float.get("arm_w") or bm.verts.layers.float.new("arm_w")

    vert_rings = []
    for r_idx, ring in enumerate(rings):
        vr = []
        w = arm_weights[r_idx] if arm_weights is not None else 0.0
        for pt in ring:
            v = bm.verts.new(pt)
            v[weight_layer] = w
            vr.append(v)
        vert_rings.append(vr)

    n_seg = len(rings[0])
    for r in range(len(vert_rings) - 1):
        r0, r1 = vert_rings[r], vert_rings[r + 1]
        for s in range(n_seg):
            sn = (s + 1) % n_seg
            try:
                f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
                f[part_layer] = part_id
                f.smooth = True
            except ValueError:
                pass

    if cap_bottom and n_seg >= 3:
        center = sum((Vector(p) for p in rings[0]), Vector()) / n_seg
        vc = bm.verts.new(center)
        vc[weight_layer] = arm_weights[0] if arm_weights else 0.0
        for s in range(n_seg):
            sn = (s + 1) % n_seg
            try:
                f = bm.faces.new((vc, vert_rings[0][sn], vert_rings[0][s]))
                f[part_layer] = part_id
                f.smooth = True
            except ValueError:
                pass

    if cap_top and n_seg >= 3:
        center = sum((Vector(p) for p in rings[-1]), Vector()) / n_seg
        vc = bm.verts.new(center)
        vc[weight_layer] = arm_weights[-1] if arm_weights else 0.0
        for s in range(n_seg):
            sn = (s + 1) % n_seg
            try:
                f = bm.faces.new((vc, vert_rings[-1][s], vert_rings[-1][sn]))
                f[part_layer] = part_id
                f.smooth = True
            except ValueError:
                pass


def ellipse_ring(cx, cy, cz, rx, ry, segs=12, z_tilt=0.0, front_push=0.0, back_push=0.0, rib_amp=0.0, rib_freq=18):
    pts = []
    for i in range(segs):
        a = (i / segs) * math.tau
        ca, sa = math.cos(a), math.sin(a)
        rib = 1.0 + rib_amp * math.cos(a * rib_freq) if rib_amp else 1.0
        x = cx + rx * rib * ca
        y_local = ry * rib * sa
        if y_local < 0:
            y_local -= front_push * (-sa)
        else:
            y_local += back_push * sa
        pts.append((x, cy + y_local, cz + z_tilt * sa))
    return pts


def add_uv_sphere(bm, center, rx, ry, rz, segs=12, rings=8, part_id=0, arm_w=0.0, rot_x=0.0, rot_z=0.0):
    part_layer = bm.faces.layers.int.get("fan_part") or bm.faces.layers.int.new("fan_part")
    weight_layer = bm.verts.layers.float.get("arm_w") or bm.verts.layers.float.new("arm_w")
    cx, cy, cz = center
    cxr, sxr = math.cos(rot_x), math.sin(rot_x)
    czr, szr = math.cos(rot_z), math.sin(rot_z)

    def xform(lx, ly, lz):
        # rotate X then Z
        y1 = ly * cxr - lz * sxr
        z1 = ly * sxr + lz * cxr
        x2 = lx * czr - y1 * szr
        y2 = lx * szr + y1 * czr
        return (cx + x2, cy + y2, cz + z1)

    all_rings = []
    for r in range(1, rings):
        phi = (r / rings) * math.pi
        sp, cp = math.sin(phi), math.cos(phi)
        ring = []
        for s in range(segs):
            th = (s / segs) * math.tau
            v = bm.verts.new(xform(rx * sp * math.cos(th), ry * sp * math.sin(th), rz * cp))
            v[weight_layer] = arm_w
            ring.append(v)
        all_rings.append(ring)

    v_top = bm.verts.new(xform(0.0, 0.0, rz))
    v_bot = bm.verts.new(xform(0.0, 0.0, -rz))
    v_top[weight_layer] = arm_w
    v_bot[weight_layer] = arm_w

    for s in range(segs):
        sn = (s + 1) % segs
        f = bm.faces.new((v_top, all_rings[0][s], all_rings[0][sn]))
        f[part_layer] = part_id
        f.smooth = True
    for r in range(len(all_rings) - 1):
        for s in range(segs):
            sn = (s + 1) % segs
            f = bm.faces.new((all_rings[r][s], all_rings[r + 1][s], all_rings[r + 1][sn], all_rings[r][sn]))
            f[part_layer] = part_id
            f.smooth = True
    for s in range(segs):
        sn = (s + 1) % segs
        f = bm.faces.new((v_bot, all_rings[-1][sn], all_rings[-1][s]))
        f[part_layer] = part_id
        f.smooth = True


def add_arc_tube(bm, pts, radii_h, radii_d, segs=8, part_id=0):
    """Sweep an elliptical tube along a 3D polyline."""
    rings = []
    for i, (px, py, pz) in enumerate(pts):
        rh, rd = radii_h[i], radii_d[i]
        ring = []
        for s in range(segs):
            a = (s / segs) * math.tau
            ring.append((px, py + rd * math.cos(a), pz + rh * math.sin(a)))
        rings.append(ring)
    create_loft(bm, rings, cap_bottom=True, cap_top=True, part_id=part_id)


def build_anatomical_head(bm, high_detail=True):
    """
    Sculpted adult head (~0.236 m tall, chin at 1.490, crown at 1.724)
    with jawline taper, cheek fullness, brow ridge, eye sockets, nose bridge,
    eyes (sclera + iris/pupil), arched eyebrows, smiling lips, and angled ears.
    """
    segs = 24 if high_detail else 10

    # Vertical profile stations: (z, rx, ry_back, ry_front, cy, jaw_square, socket_depth, cheek_puff)
    stations = [
        (1.425, 0.056, 0.060, 0.054, 0.006, 0.000, 0.000, 0.000),  # neck base
        (1.468, 0.056, 0.058, 0.056, 0.004, 0.000, 0.000, 0.000),  # mid neck
        (1.492, 0.052, 0.054, 0.072, 0.000, 0.008, 0.000, 0.000),  # under-chin / chin point
        (1.514, 0.066, 0.066, 0.094, -0.004, 0.014, 0.000, 0.000),  # chin & lower jaw
        (1.540, 0.080, 0.084, 0.102, -0.004, 0.012, 0.000, 0.004),  # jawline / mouth area
        (1.566, 0.089, 0.096, 0.106, -0.003, 0.006, 0.000, 0.010),  # upper lip / lower cheek
        (1.592, 0.094, 0.102, 0.108, -0.002, 0.002, 0.000, 0.012),  # cheekbones
        (1.616, 0.095, 0.104, 0.106, 0.000, 0.000, 0.007, 0.004),  # eye sockets
        (1.640, 0.096, 0.106, 0.109, 0.001, 0.000, 0.000, 0.000),  # brow ridge
        (1.672, 0.094, 0.106, 0.105, 0.003, 0.000, 0.000, 0.000),  # forehead
        (1.702, 0.084, 0.096, 0.092, 0.005, 0.000, 0.000, 0.000),  # upper forehead
        (1.724, 0.056, 0.068, 0.064, 0.008, 0.000, 0.000, 0.000),  # crown
    ]
    if not high_detail:
        stations = [stations[0], stations[2], stations[4], stations[6], stations[8], stations[10], stations[11]]

    rings = []
    for z, rx, ry_b, ry_f, cy, jaw_sq, sock_d, cheek_p in stations:
        ring = []
        for i in range(segs):
            a = (i / segs) * math.tau
            ca, sa = math.cos(a), math.sin(a)
            x = rx * ca
            ry = ry_f if sa < 0 else ry_b
            y = cy + ry * sa

            if sa < 0:
                front_f = -sa  # 1 at dead center front, 0 at sides
                # Slight square jaw taper near chin corners
                if jaw_sq > 0:
                    corner = math.exp(-((abs(ca) - 0.52) / 0.28) ** 2)
                    x += math.copysign(jaw_sq * 0.45 * corner, ca)
                    y -= jaw_sq * 0.35 * corner
                # Warm cheek fullness at ~35 deg from center
                if cheek_p > 0:
                    cheek = math.exp(-((abs(ca) - 0.48) / 0.26) ** 2)
                    y -= cheek_p * cheek * front_f
                # Subtle eye socket recess on both sides of nose bridge
                if sock_d > 0:
                    eye_band = math.exp(-((abs(ca) - 0.33) / 0.14) ** 2)
                    y += sock_d * eye_band
                # Soft chin forward taper at exact midline
                if z <= 1.520:
                    mid = math.exp(-(ca / 0.28) ** 2)
                    y -= 0.008 * mid * front_f
            ring.append((x, y, z))
        rings.append(ring)

    create_loft(bm, rings, cap_bottom=True, cap_top=True, part_id=PART_SKIN)

    # Sculpted nose (bridge -> tip -> nostril wings)
    if high_detail:
        nose_rings = [
            ellipse_ring(0.0, -0.106, 1.584, 0.014, 0.010, 8),               # base under tip
            ellipse_ring(0.0, -0.116, 1.594, 0.015, 0.016, 8, front_push=0.009),  # tip
            ellipse_ring(0.0, -0.110, 1.612, 0.011, 0.012, 8, front_push=0.005),  # mid bridge
            ellipse_ring(0.0, -0.104, 1.630, 0.010, 0.008, 8),               # upper bridge
        ]
        create_loft(bm, nose_rings, cap_bottom=True, cap_top=True, part_id=PART_SKIN)
        # Subtle nostril wings
        for side in (-1, 1):
            add_uv_sphere(bm, (side * 0.013, -0.112, 1.590), 0.008, 0.009, 0.007, segs=6, rings=4, part_id=PART_SKIN)

        # Eyes: crisp sclera + dark iris/pupil seated cleanly in the sculpted sockets
        for side in (-1, 1):
            ex = side * 0.033
            # Sclera (slightly recessed white almond)
            add_uv_sphere(bm, (ex, -0.098, 1.616), 0.014, 0.009, 0.0095, segs=10, rings=6, part_id=PART_SCLERA)
            # Iris / pupil looking straight forward
            add_uv_sphere(bm, (ex, -0.106, 1.616), 0.0075, 0.0045, 0.0075, segs=8, rings=5, part_id=PART_DARK)
            # Upper lash/eyelid arc for strong readable eyes even from mid distance
            lash_pts = []
            lash_rh = []
            lash_rd = []
            for k in range(5):
                u = (k / 4) * 2.0 - 1.0
                lx = ex + u * 0.015
                ly = -0.103 + abs(u) * 0.005
                lz = 1.622 + 0.0045 * (1.0 - u * u)
                lash_pts.append((lx, ly, lz))
                lash_rh.append(0.0028)
                lash_rd.append(0.0045)
            add_arc_tube(bm, lash_pts, lash_rh, lash_rd, segs=6, part_id=PART_DARK)

            # Expressive arched winter-fan eyebrows
            brow_pts = []
            brow_rh = []
            brow_rd = []
            for k in range(5):
                u = (k / 4) * 2.0 - 1.0  # -1 inner -> +1 outer for right side
                bx = ex + u * side * 0.019
                by = -0.106 + (0.007 if u > 0 else 0.002) * abs(u)
                bz = 1.637 + 0.0045 * (1.0 - (u - 0.15) ** 2)
                brow_pts.append((bx, by, bz))
                brow_rh.append(0.0042 * (1.0 - 0.25 * abs(u)))
                brow_rd.append(0.005)
            add_arc_tube(bm, brow_pts, brow_rh, brow_rd, segs=6, part_id=PART_DARK)

        # Warm smiling mouth / lips
        mouth_pts = []
        mouth_rh = []
        mouth_rd = []
        for k in range(7):
            u = (k / 6) * 2.0 - 1.0  # -1..+1
            mx = u * 0.030
            my = -0.106 + 0.011 * (u * u)
            mz = 1.551 + 0.0085 * (u * u)
            mouth_pts.append((mx, my, mz))
            mouth_rh.append(0.0062 * (1.0 - 0.42 * u * u))
            mouth_rd.append(0.0068)
        add_arc_tube(bm, mouth_pts, mouth_rh, mouth_rd, segs=6, part_id=PART_LIPS)

        # Anatomically angled ears (upper rim + soft lobe)
        for side in (-1, 1):
            add_uv_sphere(bm, (side * 0.096, 0.008, 1.608), 0.013, 0.022, 0.032, segs=8, rings=5, part_id=PART_SKIN, rot_x=0.12, rot_z=side * -0.16)

        # Natural hair peeking out from under the beanie rim (sideburns, temple wisps, back nape)
        for side in (-1, 1):
            # Sideburn / temple lock flowing cleanly in front of ear
            sb_rings = [
                ellipse_ring(side * 0.090, -0.024, 1.602, 0.012, 0.018, 6),
                ellipse_ring(side * 0.094, -0.020, 1.628, 0.014, 0.024, 6),
                ellipse_ring(side * 0.096, -0.012, 1.654, 0.016, 0.030, 6),
            ]
            create_loft(bm, sb_rings, cap_bottom=True, cap_top=True, part_id=PART_HAIR)
            # Soft angled forehead hair fringe peeking just under the beanie edge
            bang_pts = [
                (side * 0.016, -0.104, 1.652),
                (side * 0.044, -0.098, 1.648),
                (side * 0.072, -0.074, 1.644),
            ]
            add_arc_tube(bm, bang_pts, [0.008, 0.011, 0.012], [0.010, 0.011, 0.012], segs=6, part_id=PART_HAIR)
        # Back nape hair tuft covering rear lower edge beneath the beanie
        nape_rings = [
            ellipse_ring(0.0, 0.094, 1.545, 0.068, 0.024, 10),
            ellipse_ring(0.0, 0.106, 1.600, 0.082, 0.028, 10),
            ellipse_ring(0.0, 0.108, 1.652, 0.086, 0.026, 10),
        ]
        create_loft(bm, nape_rings, cap_bottom=True, cap_top=True, part_id=PART_HAIR)
    else:
        # Lightweight LOD1 nose + nape hair hint
        add_uv_sphere(bm, (0.0, -0.112, 1.596), 0.014, 0.016, 0.018, segs=6, rings=4, part_id=PART_SKIN)
        nape_lod1 = [
            ellipse_ring(0.0, 0.094, 1.555, 0.064, 0.022, 6),
            ellipse_ring(0.0, 0.104, 1.648, 0.082, 0.024, 6),
        ]
        create_loft(bm, nape_lod1, cap_bottom=True, cap_top=True, part_id=PART_HAIR)


def build_spectator_bmesh(high_detail=True):
    bm = bmesh.new()
    segs_body = 20 if high_detail else 8
    segs_limb = 12 if high_detail else 6
    segs_acc = 20 if high_detail else 8

    # --- 1. WINTER BOOTS (part 1 upper + part 8 rugged sole) ---
    for side in (-1, 1):
        bx = side * 0.112
        toe_x = bx + side * 0.015
        # Dark rubber tread sole
        sole_rings = [
            ellipse_ring(bx, 0.002, 0.000, 0.058, 0.130, segs_limb, front_push=0.044, back_push=0.006),
            ellipse_ring(bx, 0.002, 0.022, 0.059, 0.131, segs_limb, front_push=0.045, back_push=0.006),
        ]
        for r_i in (0, 1):
            sole_rings[r_i] = [(p[0] + (toe_x - bx) * (0.45 if p[1] < 0 else 0.0), p[1], p[2]) for p in sole_rings[r_i]]
        create_loft(bm, sole_rings, cap_bottom=True, cap_top=True, part_id=PART_DARK)

        # Insulated boot upper
        boot_rings = [
            ellipse_ring(bx, 0.002, 0.020, 0.056, 0.125, segs_limb, front_push=0.040, back_push=0.004),
            ellipse_ring(bx, 0.000, 0.050, 0.054, 0.110, segs_limb, front_push=0.028, back_push=0.004),
            ellipse_ring(bx, 0.012, 0.115, 0.054, 0.078, segs_limb, front_push=0.010),
            ellipse_ring(bx, 0.016, 0.195, 0.058, 0.068, segs_limb),
        ]
        for r_i in (0, 1):
            boot_rings[r_i] = [(p[0] + (toe_x - bx) * (0.45 if p[1] < 0 else 0.0), p[1], p[2]) for p in boot_rings[r_i]]
        create_loft(bm, boot_rings, cap_bottom=True, cap_top=True, part_id=PART_GEAR)

    # --- 2. INSULATED WINTER PANTS (part 2) ---
    for side in (-1, 1):
        lx = side * 0.106
        rings = [
            ellipse_ring(lx, 0.016, 0.180, 0.068, 0.074, segs_limb),
            ellipse_ring(lx, 0.012, 0.340, 0.071, 0.076, segs_limb),
            ellipse_ring(lx, 0.002, 0.495, 0.072, 0.080, segs_limb, front_push=0.011),  # knee
            ellipse_ring(lx, 0.006, 0.675, 0.083, 0.088, segs_limb),
            ellipse_ring(lx * 0.88, 0.004, 0.840, 0.080, 0.082, segs_limb),
        ]
        create_loft(bm, rings, cap_bottom=True, cap_top=True, part_id=PART_PANTS)

    pelvis_rings = [
        ellipse_ring(0.0, 0.006, 0.785, 0.158, 0.102, segs_body),
        ellipse_ring(0.0, 0.008, 0.870, 0.164, 0.106, segs_body),
    ]
    create_loft(bm, pelvis_rings, cap_bottom=True, cap_top=False, part_id=PART_PANTS)

    # --- 3. QUILTED PUFFER JACKET (part 0 + zipper part 8) ---
    torso_profile = [
        (0.758, 0.194, 0.136, 0.008, 0.008),
        (0.812, 0.205, 0.146, 0.006, 0.012),
        (0.848, 0.193, 0.136, 0.005, 0.009),
        (0.908, 0.204, 0.148, 0.003, 0.014),
        (0.948, 0.191, 0.138, 0.002, 0.010),
        (1.015, 0.206, 0.150, 0.000, 0.016),
        (1.060, 0.196, 0.142, 0.000, 0.012),
        (1.135, 0.214, 0.156, 0.000, 0.018),
        (1.190, 0.208, 0.148, 0.002, 0.012),
        (1.270, 0.228, 0.152, 0.004, 0.010),
        (1.345, 0.220, 0.138, 0.006, 0.006),
        (1.402, 0.168, 0.116, 0.008, 0.004),
        (1.442, 0.110, 0.100, 0.010, 0.000),
    ]
    if not high_detail:
        torso_profile = torso_profile[::2] + [torso_profile[-1]]
    torso_rings = [
        ellipse_ring(0.0, cy, z, rx, ry, segs_body, front_push=fp)
        for z, rx, ry, cy, fp in torso_profile
    ]
    create_loft(bm, torso_rings, cap_bottom=True, cap_top=True, part_id=PART_JACKET)

    # Vertical front zipper strip on LOD0
    if high_detail:
        zip_rings = [
            ellipse_ring(0.0, -0.140, 0.770, 0.010, 0.007, 6),
            ellipse_ring(0.0, -0.158, 0.910, 0.010, 0.007, 6),
            ellipse_ring(0.0, -0.166, 1.015, 0.010, 0.007, 6),
            ellipse_ring(0.0, -0.172, 1.135, 0.010, 0.007, 6),
            ellipse_ring(0.0, -0.162, 1.270, 0.010, 0.007, 6),
            ellipse_ring(0.0, -0.140, 1.385, 0.010, 0.007, 6),
        ]
        create_loft(bm, zip_rings, cap_bottom=True, cap_top=True, part_id=PART_DARK)

    # Folded parka hood behind collar
    if high_detail:
        hood_rings = [
            ellipse_ring(0.0, 0.108, 1.335, 0.118, 0.056, 14),
            ellipse_ring(0.0, 0.126, 1.388, 0.128, 0.068, 14),
            ellipse_ring(0.0, 0.114, 1.442, 0.104, 0.054, 14),
        ]
        create_loft(bm, hood_rings, cap_bottom=True, cap_top=True, part_id=PART_JACKET)

    # --- 4. SEAMLESS SLEEVES + CUFFS + MITTENS ---
    for side in (-1, 1):
        arm_stations = [
            (0.148, 1.352, 0.080, 0.082, 0.00),
            (0.205, 1.352, 0.082, 0.084, 0.18),
            (0.265, 1.351, 0.077, 0.079, 0.48),
            (0.335, 1.350, 0.070, 0.072, 0.85),
            (0.410, 1.348, 0.064, 0.066, 1.00),
            (0.490, 1.347, 0.060, 0.062, 1.00),
            (0.562, 1.346, 0.055, 0.057, 1.00),
            (0.598, 1.346, 0.048, 0.050, 1.00),
        ]
        arm_rings, arm_ws = [], []
        for xd, zh, rz, ry, w in arm_stations:
            ring = []
            for i in range(segs_limb):
                a = (i / segs_limb) * math.tau
                ring.append((side * xd, 0.006 + ry * math.sin(a), zh + rz * math.cos(a)))
            arm_rings.append(ring)
            arm_ws.append(w)
        create_loft(bm, arm_rings, cap_bottom=True, cap_top=True, part_id=PART_JACKET, arm_weights=arm_ws)

        # Ribbed cuff (scarf color)
        mitten_rings = []
        for xd, rz, ry in [(0.590, 0.050, 0.052), (0.625, 0.049, 0.051)]:
            ring = []
            for i in range(segs_limb):
                a = (i / segs_limb) * math.tau
                ring.append((side * xd, 0.006 + ry * math.sin(a), 1.346 + rz * math.cos(a)))
            mitten_rings.append(ring)
        create_loft(bm, mitten_rings, cap_bottom=True, cap_top=True, part_id=PART_SCARF, arm_weights=[1.0, 1.0])

        # Contoured mitten + thumb
        add_uv_sphere(bm, (side * 0.674, 0.002, 1.346), 0.058, 0.040, 0.048, segs=segs_limb, rings=6, part_id=PART_GEAR, arm_w=1.0)
        if high_detail:
            add_uv_sphere(bm, (side * 0.648, -0.040, 1.364), 0.025, 0.020, 0.022, segs=8, rings=5, part_id=PART_GEAR, arm_w=1.0, rot_z=side * 0.35)

    # --- 5. THICK KNIT SCARF (part 5) ---
    scarf_rings = [
        ellipse_ring(0.0, 0.002, 1.400, 0.128, 0.122, segs_acc, front_push=0.018),
        ellipse_ring(0.0, -0.002, 1.448, 0.132, 0.126, segs_acc, front_push=0.022, rib_amp=0.025 if high_detail else 0.0, rib_freq=22),
        ellipse_ring(0.0, -0.004, 1.494, 0.114, 0.112, segs_acc, front_push=0.014),
    ]
    create_loft(bm, scarf_rings, cap_bottom=True, cap_top=True, part_id=PART_SCARF)
    if high_detail:
        tail_rings = [
            ellipse_ring(0.060, -0.156, 1.210, 0.042, 0.018, 10),
            ellipse_ring(0.058, -0.168, 1.310, 0.045, 0.020, 10),
            ellipse_ring(0.046, -0.140, 1.414, 0.046, 0.024, 10),
        ]
        create_loft(bm, tail_rings, cap_bottom=True, cap_top=True, part_id=PART_SCARF)

    # --- 6. ANATOMICAL HEAD & EXPRESSIVE FACE ---
    build_anatomical_head(bm, high_detail=high_detail)

    # --- 7. RIBBED KNIT BEANIE (part 4) + POM-POM (part 6) ---
    beanie_profile = [
        (1.652, 0.108, 0.120, 0.002, 0.008, 0.032),
        (1.674, 0.114, 0.126, 0.004, 0.008, 0.036),
        (1.696, 0.109, 0.122, 0.006, 0.006, 0.020),
        (1.720, 0.100, 0.112, 0.010, 0.002, 0.000),
        (1.746, 0.074, 0.084, 0.014, 0.000, 0.000),
        (1.766, 0.036, 0.042, 0.018, 0.000, 0.000),
    ]
    if not high_detail:
        beanie_profile = [beanie_profile[0], beanie_profile[2], beanie_profile[4], beanie_profile[5]]
    beanie_rings = [
        ellipse_ring(0.0, cy, z, rx, ry, segs_acc, front_push=fp, rib_amp=rib if high_detail else 0.0, rib_freq=20)
        for z, rx, ry, cy, fp, rib in beanie_profile
    ]
    create_loft(bm, beanie_rings, cap_bottom=True, cap_top=True, part_id=PART_BEANIE)

    # Fluffy knit pom-pom on top
    add_uv_sphere(bm, (0.0, 0.018, 1.800), 0.043, 0.043, 0.041, segs=14 if high_detail else 6, rings=8 if high_detail else 4, part_id=PART_POM)

    # --- 8. SKI GOGGLES PUSHED UP ON BEANIE FOREHEAD ---
    if high_detail:
        # Dark elastic strap pushed cleanly outside ribbed beanie cuff so zero z-fighting occurs
        strap_ring_lo = ellipse_ring(0.0, 0.005, 1.674, 0.121, 0.133, 20, front_push=0.010)
        strap_ring_hi = ellipse_ring(0.0, 0.005, 1.693, 0.120, 0.132, 20, front_push=0.010)
        create_loft(bm, [strap_ring_lo, strap_ring_hi], cap_bottom=False, cap_top=False, part_id=PART_DARK)

    # Dark goggle outer frame (resting on front of beanie)
    segs_g = 12 if high_detail else 6
    frame_rings, lens_rings = [], []
    for i in range(segs_g + 1):
        u = (i / segs_g) * 2.0 - 1.0
        ang = u * 0.66
        fx = math.sin(ang) * 0.106
        fy = -math.cos(ang) * 0.128 - 0.004
        fh = 0.030 * (0.86 + 0.14 * (1.0 - abs(u)))
        fd = 0.016
        fr, lr = [], []
        for s in range(8 if high_detail else 6):
            a = (s / (8 if high_detail else 6)) * math.tau
            fr.append((fx, fy + fd * math.cos(a), 1.686 + fh * math.sin(a)))
            lr.append((fx * 0.96, fy - 0.008 + (fd * 0.72) * math.cos(a), 1.686 + (fh * 0.80) * math.sin(a)))
        frame_rings.append(fr)
        lens_rings.append(lr)
    create_loft(bm, frame_rings, cap_bottom=True, cap_top=True, part_id=PART_DARK)
    create_loft(bm, lens_rings, cap_bottom=True, cap_top=True, part_id=PART_GOGGLE_LENS)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    return bm


def bmesh_to_object(name, bm, collection, materials):
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    part_attr = bm.faces.layers.int.get("fan_part")
    for mat in materials:
        mesh.materials.append(mat)
    if part_attr:
        bm.faces.ensure_lookup_table()
        for idx, poly in enumerate(mesh.polygons):
            pid = bm.faces[idx][part_attr]
            poly.material_index = min(max(pid, 0), len(materials) - 1)
            poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    collection.objects.link(obj)
    return obj


def export_bmesh_to_json_lod(bm):
    part_layer = bm.faces.layers.int.get("fan_part")
    weight_layer = bm.verts.layers.float.get("arm_w")
    vertices, indices = [], []
    vert_map = {}
    for face in bm.faces:
        pid = face[part_layer] if part_layer else 0
        tri_idx = []
        for v in face.verts:
            tx = int(round(v.co.x * 1000))
            ty = int(round(v.co.z * 1000))
            tz = int(round(-v.co.y * 1000))
            aw = round(v[weight_layer], 3) if weight_layer else 0.0
            key = (tx, ty, tz, aw, pid)
            idx = vert_map.get(key)
            if idx is None:
                idx = len(vertices) // 5
                vert_map[key] = idx
                vertices.extend([tx, ty, tz, aw, pid])
            tri_idx.append(idx)
        indices.extend(tri_idx)
    return {"vertices": vertices, "indices": indices}


def make_outfit_materials(prefix, jacket, beanie, scarf, pom, goggle, skin=(0.86, 0.62, 0.48), hair=(0.18, 0.11, 0.06)):
    return [
        make_material(f"{prefix}_Jacket", jacket, roughness=0.70, sheen=0.18),
        make_material(f"{prefix}_Gear", (0.045, 0.052, 0.064), roughness=0.58),
        make_material(f"{prefix}_Pants", (0.06, 0.09, 0.14), roughness=0.84),
        make_material(f"{prefix}_Skin", skin, roughness=0.62),
        make_material(f"{prefix}_Beanie", beanie, roughness=0.92, sheen=0.40),
        make_material(f"{prefix}_Scarf", scarf, roughness=0.88, sheen=0.35),
        make_material(f"{prefix}_Pom", pom, roughness=0.96, sheen=0.50),
        make_material(f"{prefix}_GoggleLens", goggle, roughness=0.08, metallic=0.90, coat=1.0),
        make_material(f"{prefix}_Dark", (0.032, 0.028, 0.026), roughness=0.48),
        make_material(f"{prefix}_Lips", (0.64, 0.28, 0.26), roughness=0.55),
        make_material(f"{prefix}_Sclera", (0.94, 0.93, 0.91), roughness=0.22),
        make_material(f"{prefix}_Hair", hair, roughness=0.74, sheen=0.25),
    ]


def configure_cycles_render(scene, width=1024, height=768, samples=32):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
    scene.view_settings.exposure = -0.65
    world = bpy.data.worlds.new("WinterStudio")
    scene.world = world
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.76, 0.84, 0.94, 1.0)
        bg.inputs["Strength"].default_value = 0.68


def add_studio_lights(col):
    def area(name, loc, target, energy, size, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = energy
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        direction = Vector(target) - Vector(loc)
        lo.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        col.objects.link(lo)

    area("KeyLight", (2.6, -3.2, 3.1), (0, 0, 1.1), 360.0, 2.0, (1.0, 0.96, 0.90))
    area("FillLight", (-3.2, -2.5, 2.0), (0, 0, 1.1), 135.0, 2.6, (0.78, 0.88, 1.0))
    area("RimLight", (0.5, 3.2, 2.8), (0, 0, 1.25), 250.0, 2.0, (0.85, 0.93, 1.0))


def aim_camera(cam_obj, loc, target, lens=55.0):
    cam_obj.location = loc
    cam_obj.data.lens = lens
    direction = Vector(target) - Vector(loc)
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def render_previews(preview_dir, bm_lod0, bm_lod1):
    os.makedirs(preview_dir, exist_ok=True)
    scene = bpy.context.scene
    configure_cycles_render(scene)

    studio_col = ensure_collection("Studio")
    floor_mesh = bpy.data.meshes.new("SnowFloor")
    fbm = bmesh.new()
    bmesh.ops.create_grid(fbm, x_segments=1, y_segments=1, size=10.0)
    fbm.to_mesh(floor_mesh)
    fbm.free()
    floor_mesh.materials.append(make_material("SnowFloorMat", (0.82, 0.87, 0.93), roughness=0.72))
    studio_col.objects.link(bpy.data.objects.new("SnowFloor", floor_mesh))

    add_studio_lights(studio_col)
    cam_obj = bpy.data.objects.new("PreviewCam", bpy.data.cameras.new("PreviewCam"))
    studio_col.objects.link(cam_obj)
    scene.camera = cam_obj

    hero_mats = make_outfit_materials(
        "Hero",
        jacket=(0.68, 0.05, 0.08),
        beanie=(0.88, 0.90, 0.94),
        scarf=(0.72, 0.07, 0.10),
        pom=(0.70, 0.05, 0.08),
        goggle=(0.10, 0.42, 0.78),
    )
    hero_col = ensure_collection("HeroFan")
    hero = bmesh_to_object("Spectator_LOD0", bm_lod0, hero_col, hero_mats)

    # 1. Front 3/4 full body
    aim_camera(cam_obj, (1.42, -3.12, 1.38), (0.0, 0.0, 0.92), lens=48.0)
    scene.render.filepath = os.path.join(preview_dir, "kibic_przod_34.png")
    bpy.ops.render.render(write_still=True)

    # 2. Tight portrait close-up showing face anatomy, eyes, brows, nose, smile, ribbed beanie, goggles
    aim_camera(cam_obj, (0.34, -0.78, 1.63), (0.0, -0.02, 1.59), lens=65.0)
    scene.render.filepath = os.path.join(preview_dir, "kibic_zblizenie.png")
    bpy.ops.render.render(write_still=True)

    # 3. Rear 3/4 view (hood, puffer baffles, goggle strap, boot soles)
    aim_camera(cam_obj, (-1.45, 2.95, 1.42), (0.0, 0.0, 0.94), lens=48.0)
    scene.render.filepath = os.path.join(preview_dir, "kibic_tyl_34.png")
    bpy.ops.render.render(write_still=True)

    # 4. Lineup (5 outfits + LOD1 on far right)
    hero.location.x = -3.05
    hero.rotation_euler.z = 0.16
    outfits = [
        ("Fan_NOR", (-1.52, -0.15, 0.0), (0.05, 0.18, 0.50), (0.72, 0.05, 0.09), (0.88, 0.90, 0.94), (0.88, 0.90, 0.94), (0.88, 0.40, 0.05), 0.08, True, (0.90, 0.68, 0.54), (0.58, 0.42, 0.22)),
        ("Fan_SLO", (0.0, 0.10, 0.0), (0.06, 0.42, 0.36), (0.08, 0.28, 0.50), (0.90, 0.92, 0.95), (0.06, 0.42, 0.36), (0.06, 0.10, 0.16), -0.04, True, (0.82, 0.58, 0.44), (0.10, 0.07, 0.05)),
        ("Fan_AUT", (1.52, -0.12, 0.0), (0.84, 0.87, 0.91), (0.68, 0.06, 0.09), (0.68, 0.06, 0.09), (0.90, 0.92, 0.95), (0.10, 0.32, 0.64), -0.10, True, (0.88, 0.64, 0.50), (0.34, 0.16, 0.08)),
        ("Fan_LOD1", (3.05, 0.05, 0.0), (0.78, 0.48, 0.06), (0.08, 0.11, 0.17), (0.82, 0.86, 0.90), (0.78, 0.48, 0.06), (0.06, 0.08, 0.12), -0.16, False, (0.84, 0.60, 0.46), (0.18, 0.12, 0.08)),
    ]
    lineup_col = ensure_collection("Lineup")
    for name, loc, j, b, s, p, g, rot, is_hi, skin, hair in outfits:
        obj = bmesh_to_object(name, bm_lod0 if is_hi else bm_lod1, lineup_col, make_outfit_materials(name, j, b, s, p, g, skin=skin, hair=hair))
        obj.location = loc
        obj.rotation_euler.z = rot

    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    aim_camera(cam_obj, (0.0, -7.85, 1.65), (0.0, 0.0, 0.94), lens=38.0)
    scene.render.filepath = os.path.join(preview_dir, "kibic_trybuna_warianty.png")
    bpy.ops.render.render(write_still=True)


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-json", default="work/podmuch/supporter-v2.json")
    parser.add_argument("--out-blend", default="work/podmuch/supporter-v2.blend")
    parser.add_argument("--preview-dir", default="")
    args = parser.parse_args(argv)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bm_lod0 = build_spectator_bmesh(high_detail=True)
    bm_lod1 = build_spectator_bmesh(high_detail=False)

    lod0_data = export_bmesh_to_json_lod(bm_lod0)
    lod1_data = export_bmesh_to_json_lod(bm_lod1)

    with open(args.out_json, "w", encoding="utf-8") as f:
        json.dump([lod0_data, lod1_data], f, separators=(",", ":"))

    print(
        f"SUPPORTER_V2_BUILT "
        f"LOD0(verts={len(lod0_data['vertices'])//5}, tris={len(lod0_data['indices'])//3}) "
        f"LOD1(verts={len(lod1_data['vertices'])//5}, tris={len(lod1_data['indices'])//3}) "
        f"size_kb={os.path.getsize(args.out_json)/1024:.1f}"
    )

    if args.preview_dir:
        render_previews(args.preview_dir, bm_lod0, bm_lod1)

    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.out_blend))
    bm_lod0.free()
    bm_lod1.free()


if __name__ == "__main__":
    main()
