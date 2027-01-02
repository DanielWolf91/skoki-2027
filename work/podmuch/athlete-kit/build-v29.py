"""Run with Blender 5.3.1: blender -b --python athlete-kit/build-v29.py.

Copy the sculpted rest vertices into the original GLB layout so skin weights,
canonical joint order and equipment nodes are bit-for-bit compatible with the game.
"""
import json
from pathlib import Path
import struct

import bpy
from mathutils import Vector
from mathutils.kdtree import KDTree

ROOT = Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(ROOT/'v28.glb'), bone_heuristic='TEMPERANCE')
names = [('V27Shell', 'V29 | Low-profile shell'),
         ('V27Visor', 'V29 | Panoramic visor'),
         ('V27Body', 'V29 | Tailored snow suit')]
base = {name: [(v.co.copy(), v.normal.copy()) for v in bpy.data.objects[name].data.vertices]
        for name, _ in names}
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'v29-source.blend'))

raw = (ROOT/'v28.glb').read_bytes()
magic, version, length, json_size, chunk = struct.unpack_from('<4sIII4s', raw)
assert (magic, version, length, chunk) == (b'glTF', 2, len(raw), b'JSON')
layout = json.loads(raw[20:20+json_size])
start = 20+json_size
assert raw[start+4:start+8] == b'BIN\x00'
binary = bytearray(raw[start+8:])


def location(index):
    accessor = layout['accessors'][index]
    view = layout['bufferViews'][accessor['bufferView']]
    assert accessor['componentType'] == 5126 and accessor['type'] == 'VEC3'
    offset = view.get('byteOffset', 0)+accessor.get('byteOffset', 0)
    return accessor, offset, view.get('byteStride', 12)


for original, sculpt in names:
    vertices = bpy.data.objects[sculpt].data.vertices
    rest = base[original]
    assert len(vertices) == len(rest)
    tree = KDTree(len(rest))
    for i, (position, _) in enumerate(rest):
        tree.insert(position, i)
    tree.balance()
    node = next(n for n in layout['nodes'] if n['name'] == original)
    for primitive in layout['meshes'][node['mesh']]['primitives']:
        attrs = primitive['attributes']
        accessor, offset, stride = location(attrs['POSITION'])
        _, normal_offset, normal_stride = location(attrs['NORMAL'])
        bounds = [[], [], []]
        for i in range(accessor['count']):
            x, y, z = struct.unpack_from('<3f', binary, offset+i*stride)
            nx, ny, nz = struct.unpack_from('<3f', binary, normal_offset+i*normal_stride)
            normal = Vector((nx, -nz, ny))
            candidates = tree.find_range(Vector((x, -z, y)), 1.5e-6)
            assert candidates, (original, i, x, y, z)
            _, index, _ = max(candidates, key=lambda match: rest[match[1]][1].dot(normal))
            point = vertices[index].co
            coordinates = (point.x, point.z, -point.y)
            struct.pack_into('<3f', binary, offset+i*stride, *coordinates)
            for axis, value in zip(bounds, coordinates):
                axis.append(value)
        accessor['min'] = [min(axis) for axis in bounds]
        accessor['max'] = [max(axis) for axis in bounds]

for material in layout['materials']:
    material['name'] = material['name'].replace('V28', 'V29')
    material['extras']['v29'] = True
    if material['extras']['channel'] in {'suit', 'legs', 'bib'}:
        values = material['pbrMetallicRoughness']
        values.update(metallicFactor=0, roughnessFactor=.80)
layout['asset']['generator'] = 'SKOKI 2027 / build-v29.py (Blender)'
text = json.dumps(layout, separators=(',', ':'), ensure_ascii=False).encode()
text += b' '*(-len(text)%4)
header = struct.pack('<4sIIII', b'glTF', 2, 28+len(text)+len(binary), len(text), 0x4E4F534A)
(ROOT/'v29.glb').write_bytes(header+text+struct.pack('<I4s', len(binary), b'BIN\x00')+binary)
