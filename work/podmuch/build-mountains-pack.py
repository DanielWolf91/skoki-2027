"""
Builds sculpted 3D alpine mountain & background backdrop models in Blender 5.3.1
for visual approval in SKOKI 2027:
  1. Alpine_Peak_Hero       (towering jagged ridge peak with eroded couloirs & snow ledges)
  2. Rocky_Massif           (broad stratified cliff massif framing the far valley)
  3. Snowy_Cliff_Outcrop    (mid-distance rugged crag connecting slope to mountain walls)
  4. Distant_Foothill_Ridge (layered blue-green foothill ridge belt)

Uses vertex-normal slope + elevation blending in Cycles to cleanly separate exposed
stratified granite cliffs from crisp wind-packed alpine snow!

Outputs:
  - work/podmuch/mountains-pack-v1.blend
  - 4 Cycles preview PNGs in --preview-dir (day panorama, alpenglow sunset, peak closeup, outcrop closeup)
"""
import argparse
import math
import os
import sys

import bmesh
import bpy
from mathutils import Vector, noise


def ensure_col(name):
    c = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(c)
    return c


def fbm_ridged(x, y, octaves=5, lacunarity=2.12, gain=0.50, seed_off=0.0):
    amp = 0.55
    freq = 1.0
    total = 0.0
    norm = 0.0
    for i in range(octaves):
        p = Vector((x * freq + seed_off + i * 17.3, y * freq - seed_off * 0.7 + i * 11.1, i * 3.7))
        n = noise.noise(p)
        # Sharp glacial ridge!
        r = 1.0 - abs(n)
        r = r * r
        total += r * amp
        norm += amp
        freq *= lacunarity
        amp *= gain
    return total / max(norm, 1e-6)


def fbm_smooth(x, y, octaves=4, seed_off=0.0):
    amp = 0.5
    freq = 1.0
    total = 0.0
    norm = 0.0
    for i in range(octaves):
        p = Vector((x * freq + seed_off + i * 7.7, y * freq + i * 13.3, i * 2.1))
        total += (noise.noise(p) * 0.5 + 0.5) * amp
        norm += amp
        freq *= 2.05
        amp *= 0.5
    return total / max(norm, 1e-6)


def make_alpine_rock_snow_mat(name, snow_start=0.52, elev_snow=0.22, rock_col=(0.14, 0.16, 0.20), snow_col=(0.90, 0.94, 0.98)):
    """Slope-and-height blended Cycles shader: dark granite cliffs on steep faces, crisp snow on ledges."""
    mat = bpy.data.materials.new(name)
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    # Geometry normal Z (slope) + Object position Z (elevation)
    geom = nt.nodes.new("ShaderNodeNewGeometry")
    sep_n = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geom.outputs["Normal"], sep_n.inputs["Vector"])

    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    sep_p = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tex_coord.outputs["Generated"], sep_p.inputs["Vector"])

    # High-frequency procedural rock strata noise
    noise_tex = nt.nodes.new("ShaderNodeTexNoise")
    noise_tex.inputs["Scale"].default_value = 18.0
    noise_tex.inputs["Detail"].default_value = 9.0
    noise_tex.inputs["Roughness"].default_value = 0.62
    nt.links.new(tex_coord.outputs["Object"], noise_tex.inputs["Vector"])

    # Combine slope + height + noise into snow mask
    add_h = nt.nodes.new("ShaderNodeMath")
    add_h.operation = "MULTIPLY_ADD"
    add_h.inputs[1].default_value = elev_snow
    nt.links.new(sep_p.outputs["Z"], add_h.inputs[0])
    nt.links.new(sep_n.outputs["Z"], add_h.inputs[2])

    add_n = nt.nodes.new("ShaderNodeMath")
    add_n.operation = "MULTIPLY_ADD"
    add_n.inputs[1].default_value = 0.24
    nt.links.new(noise_tex.outputs["Fac"], add_n.inputs[0])
    nt.links.new(add_h.outputs["Value"], add_n.inputs[2])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = max(0.05, snow_start - 0.08)
    ramp.color_ramp.elements[0].color = (0, 0, 0, 1)
    ramp.color_ramp.elements[1].position = min(0.98, snow_start + 0.09)
    ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
    nt.links.new(add_n.outputs["Value"], ramp.inputs["Fac"])

    # Darken rock crevices slightly
    rock_ramp = nt.nodes.new("ShaderNodeValToRGB")
    rock_ramp.color_ramp.elements[0].position = 0.25
    rock_ramp.color_ramp.elements[0].color = (rock_col[0] * 0.58, rock_col[1] * 0.62, rock_col[2] * 0.68, 1.0)
    rock_ramp.color_ramp.elements[1].position = 0.78
    rock_ramp.color_ramp.elements[1].color = (rock_col[0] * 1.32, rock_col[1] * 1.28, rock_col[2] * 1.24, 1.0)
    nt.links.new(noise_tex.outputs["Fac"], rock_ramp.inputs["Fac"])

    mix_col = nt.nodes.new("ShaderNodeMix")
    mix_col.data_type = "RGBA"
    nt.links.new(ramp.outputs["Color"], mix_col.inputs["Factor"])
    nt.links.new(rock_ramp.outputs["Color"], mix_col.inputs["A"])
    mix_col.inputs["B"].default_value = (*snow_col, 1.0)
    nt.links.new(mix_col.outputs["Result"], bsdf.inputs["Base Color"])

    # Roughness: rock slightly rougher, snow sparkling soft matte
    mix_r = nt.nodes.new("ShaderNodeMapRange")
    mix_r.inputs["To Min"].default_value = 0.88
    mix_r.inputs["To Max"].default_value = 0.62
    nt.links.new(ramp.outputs["Color"], mix_r.inputs["Value"])
    nt.links.new(mix_r.outputs["Result"], bsdf.inputs["Roughness"])

    # Micro bump on rock faces
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.55
    bump.inputs["Distance"].default_value = 0.8
    nt.links.new(noise_tex.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def make_foothill_mat(name):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (0.12, 0.19, 0.24, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.90
    return mat


def build_terrain_mesh(name, width, depth, nx, ny, height_fn, mat, col, loc=(0, 0, 0)):
    bm = bmesh.new()
    verts = []
    for j in range(ny + 1):
        v = (j / ny) * 2.0 - 1.0  # -1..1
        row = []
        for i in range(nx + 1):
            u = (i / nx) * 2.0 - 1.0  # -1..1
            x = u * (width * 0.5)
            y = v * (depth * 0.5)
            z = height_fn(u, v, x, y)
            row.append(bm.verts.new((x, y, z)))
        verts.append(row)

    for j in range(ny):
        for i in range(nx):
            f = bm.faces.new((verts[j][i], verts[j][i + 1], verts[j + 1][i + 1], verts[j + 1][i]))
            f.smooth = True

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat)
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    col.objects.link(obj)
    return obj


def peak_height(u, v, x, y):
    # Dramatic sharp central alpine spire with flanking sub-ridges
    r = math.sqrt((u * 1.05) ** 2 + (v * 1.18) ** 2)
    falloff = max(0.0, 1.0 - r) ** 1.35
    spine = math.exp(-((v + 0.12 * math.sin(u * 2.6)) / 0.52) ** 2) * max(0.0, 1.0 - abs(u) * 0.96)
    ridge_detail = fbm_ridged(x * 0.018, y * 0.018, octaves=5, seed_off=12.4)
    erode = fbm_smooth(x * 0.045, y * 0.045, octaves=4, seed_off=3.1)
    # Sharp secondary spire to the left
    r2 = math.sqrt(((u + 0.42) * 1.8) ** 2 + ((v - 0.08) * 1.8) ** 2)
    sec = max(0.0, 1.0 - r2) ** 1.6 * 42.0
    h = (falloff * 54.0 + spine * 44.0) * (0.48 + 0.88 * ridge_detail) + sec * (0.65 + 0.45 * erode)
    # Crisp edge skirt taper to 0
    edge = max(0.0, 1.0 - max(abs(u), abs(v)) ** 5)
    return max(0.0, h * edge - 0.6)


def massif_height(u, v, x, y):
    # Broad dramatic Tatra/Dolomite-style stratified mountain wall
    wall = max(0.0, 1.0 - abs(v * 1.06)) ** 1.15 * max(0.0, 1.0 - abs(u * 0.98) ** 2.4)
    ridged = fbm_ridged(x * 0.014, y * 0.016, octaves=5, seed_off=44.2)
    strata = math.sin((ridged * 6.5)) * 2.4
    crest = (0.72 + 0.28 * math.cos(u * 4.2 + 0.6)) * 68.0
    edge = max(0.0, 1.0 - max(abs(u), abs(v)) ** 6)
    return max(0.0, (wall * crest * (0.55 + 0.72 * ridged) + strata * wall) * edge - 0.5)


def outcrop_height(u, v, x, y):
    # Rugged mid-distance cliff crag linking hill embankments to peaks
    r = math.sqrt((u * 1.02) ** 2 + (v * 1.10) ** 2)
    base = max(0.0, 1.0 - r) ** 1.12
    crag = fbm_ridged(x * 0.052, y * 0.052, octaves=4, seed_off=71.8)
    edge = max(0.0, 1.0 - max(abs(u), abs(v)) ** 4)
    return max(0.0, base * (11.0 + 21.0 * crag) * edge - 0.3)


def foothill_height(u, v, x, y):
    # Gentle sweeping forested foothill ridge framing the far valley
    wave = 0.58 + 0.26 * math.sin(u * 3.1 + 0.8) + 0.16 * math.cos(u * 6.7 - 0.4)
    band = max(0.0, 1.0 - abs(v * 1.05)) ** 1.35
    bump = fbm_smooth(x * 0.020, y * 0.020, octaves=4, seed_off=91.3)
    return max(0.0, band * wave * 28.0 * (0.65 + 0.55 * bump))


def setup_world_day(scene):
    world = bpy.data.worlds.new("AlpineDay")
    scene.world = world
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.48, 0.68, 0.94, 1.0)
    bg.inputs["Strength"].default_value = 0.78


def setup_world_sunset(scene):
    world = scene.world
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.46, 0.26, 0.34, 1.0)
    bg.inputs["Strength"].default_value = 0.42


def add_sun(name, rot_deg, energy, color, col):
    ld = bpy.data.lights.new(name, type="SUN")
    ld.energy = energy
    ld.color = color
    ld.angle = math.radians(1.2)
    lo = bpy.data.objects.new(name, ld)
    lo.rotation_euler = tuple(math.radians(a) for a in rot_deg)
    col.objects.link(lo)
    return lo


def configure_cycles(scene, w=1280, h=720, samples=28):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    scene.render.resolution_x = w
    scene.render.resolution_y = h
    scene.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
    scene.view_settings.exposure = -0.35
    if hasattr(scene.view_settings, "look"):
        looks = [i.identifier for i in scene.view_settings.bl_rna.properties["look"].enum_items]
        for pref in ("AgX - Medium High Contrast", "AgX - Base Contrast"):
            if pref in looks:
                scene.view_settings.look = pref
                break


def aim(cam, loc, target, lens=32.0):
    cam.location = loc
    cam.data.lens = lens
    cam.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-blend", default="work/podmuch/mountains-pack-v1.blend")
    parser.add_argument("--preview-dir", default="")
    args = parser.parse_args(argv)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    configure_cycles(scene)
    setup_world_day(scene)

    mat_peak = make_alpine_rock_snow_mat("AlpinePeakMat", snow_start=0.77, elev_snow=0.05, rock_col=(0.075, 0.088, 0.115))
    mat_massif = make_alpine_rock_snow_mat("MassifMat", snow_start=0.79, elev_snow=0.04, rock_col=(0.085, 0.095, 0.118))
    mat_outcrop = make_alpine_rock_snow_mat("OutcropMat", snow_start=0.74, elev_snow=0.05, rock_col=(0.080, 0.090, 0.115))
    mat_foothill = make_alpine_rock_snow_mat("FoothillMat", snow_start=0.95, elev_snow=0.04, rock_col=(0.055, 0.105, 0.095))

    snow_ground_mat = bpy.data.materials.new("ValleySnow")
    snow_ground_mat.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (0.86, 0.91, 0.96, 1.0)
    snow_ground_mat.node_tree.nodes.get("Principled BSDF").inputs["Roughness"].default_value = 0.78

    studio = ensure_col("Studio")
    bm_g = bmesh.new()
    bmesh.ops.create_grid(bm_g, x_segments=1, y_segments=1, size=480.0)
    gm = bpy.data.meshes.new("ValleyFloor")
    bm_g.to_mesh(gm)
    bm_g.free()
    gm.materials.append(snow_ground_mat)
    floor_obj = bpy.data.objects.new("ValleyFloor", gm)
    floor_obj.location.z = -0.35
    studio.objects.link(floor_obj)

    sun = add_sun("AlpineSun", (60, 0, -48), 5.6, (1.0, 0.96, 0.89), studio)
    cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
    cam.data.clip_end = 1500.0
    studio.objects.link(cam)
    scene.camera = cam

    c_mtn = ensure_col("Mountains")
    build_terrain_mesh("Alpine_Peak_Hero", 190.0, 130.0, 96, 64, peak_height, mat_peak, c_mtn, loc=(-12.0, 95.0, -0.4))
    build_terrain_mesh("Rocky_Massif", 230.0, 120.0, 96, 52, massif_height, mat_massif, c_mtn, loc=(135.0, 128.0, -0.4))
    build_terrain_mesh("Snowy_Cliff_Outcrop", 56.0, 42.0, 52, 40, outcrop_height, mat_outcrop, c_mtn, loc=(-95.0, 18.0, -0.4))
    build_terrain_mesh("Distant_Foothill_Ridge", 400.0, 82.0, 96, 28, foothill_height, mat_foothill, c_mtn, loc=(22.0, 34.0, -0.6))

    if args.preview_dir:
        os.makedirs(args.preview_dir, exist_ok=True)

        # 1. Daytime panoramic alpine backdrop
        aim(cam, (-18.0, -148.0, 28.0), (22.0, 88.0, 32.0), lens=26.0)
        scene.render.filepath = os.path.join(args.preview_dir, "gory_panorama_dzien.png")
        bpy.ops.render.render(write_still=True)

        # 2. Hero peak close-up showing full summit ridge, dark cliffs, snow couloirs
        aim(cam, (26.0, -76.0, 32.0), (-12.0, 92.0, 42.0), lens=34.0)
        scene.render.filepath = os.path.join(args.preview_dir, "gory_szczyt_zblizenie.png")
        bpy.ops.render.render(write_still=True)

        # 3. Mid-distance rocky cliff outcrop close-up (clean snow base, zero seam)
        aim(cam, (-46.0, -44.0, 14.0), (-95.0, 18.0, 10.0), lens=36.0)
        scene.render.filepath = os.path.join(args.preview_dir, "gory_wychodnia_skala.png")
        bpy.ops.render.render(write_still=True)

        # 4. Golden-hour alpenglow sunset panorama!
        setup_world_sunset(scene)
        sun.rotation_euler = (math.radians(80), 0.0, math.radians(-58))
        sun.data.energy = 6.8
        sun.data.color = (1.0, 0.54, 0.30)
        scene.view_settings.exposure = -0.10
        aim(cam, (-18.0, -148.0, 28.0), (22.0, 88.0, 32.0), lens=26.0)
        scene.render.filepath = os.path.join(args.preview_dir, "gory_panorama_zachod.png")
        bpy.ops.render.render(write_still=True)

    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(args.out_blend))
    print("MOUNTAINS_PACK_BUILT", os.path.abspath(args.out_blend))


if __name__ == "__main__":
    main()
