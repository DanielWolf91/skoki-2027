"""Generate Carbon Pro equipment in the rest coordinates of the ski jumper (mm)."""
import json
import struct
from pathlib import Path

import numpy as np
from numpy import cos, sin, pi

OUT = Path(__file__).parent / "athlete-kit"


def finish(name, rgb, roughness, metal=0, coat=0):
    material = dict(name=name, doubleSided=True, pbrMetallicRoughness=dict(
        baseColorFactor=[*rgb, 1], roughnessFactor=roughness, metallicFactor=metal))
    if coat:
        material["extensions"] = {"KHR_materials_clearcoat": {"clearcoatFactor": coat}}
    return material


black = finish("Guma", [.011, .014, .02], .77)
gold = finish("Okucia", [.96, .53, .082], .29, .68)
shell = finish("Kask Carbon Pro", [1, 1, 1], .42, .12, .31)
lens = finish("Carbon Pro · szyba", [1, 1, 1], .085, .76, .64)


def xyz(x, y, z):
    return np.stack(np.broadcast_arrays(x, y, z), axis=-1)


class Equipment:
    def __init__(self):
        self.batches = {}

    def patch(self, material, nu, nv, surface):
        u, v = np.mgrid[0:1:complex(nu+1), 0:1:complex(nv+1)]
        p = surface(u, v)
        du, dv = np.gradient(p, axis=(0, 1))
        for axis, d in enumerate((du, dv)):
            if np.allclose(p.take(0, axis), p.take(-1, axis), atol=1e-6):
                a = np.swapaxes(d, axis, 0)
                a[0] = a[-1] = (a[0]+a[-1])*.5
        normals = np.cross(du, dv)
        normals /= np.maximum(1e-10, np.linalg.norm(normals, axis=-1, keepdims=True))
        i = np.arange(u.size).reshape(u.shape)[:-1, :-1].reshape(-1, 1)
        faces = i + [0, nv+1, 1, 1, nv+1, nv+2]
        _, batch = self.batches.setdefault(material["name"], (material, []))
        batch.append((p.reshape(-1, 3)*.001, normals.reshape(-1, 3), faces))

    def export(self, filename):
        data = bytearray()
        views, accessors, nodes, meshes, materials = [], [], [], [], []

        def store(array, vector=True):
            data.extend(bytes(-len(data) % 4))
            raw = array.astype('<f4' if vector else '<u2').tobytes()
            views.append(dict(buffer=0, byteLength=len(raw), byteOffset=len(data)))
            data.extend(raw)
            item = dict(bufferView=len(views)-1, componentType=5126 if vector else 5123,
                        count=len(array), type='VEC3' if vector else 'SCALAR')
            if vector:
                item.update(min=array.min(axis=0).tolist(), max=array.max(axis=0).tolist())
            accessors.append(item)
            return len(accessors)-1

        for material, parts in self.batches.values():
            offsets = np.cumsum([0]+[len(p) for p, _, _ in parts])
            assert offsets[-1] < 65536
            pos, normals = [np.concatenate(a) for a in list(zip(*parts))[:2]]
            indices = np.concatenate([f.ravel()+base for base, (_, _, f) in zip(offsets, parts)])
            attributes = dict(POSITION=store(pos), NORMAL=store(normals))
            primitive = dict(attributes=attributes, indices=store(indices, False), material=len(materials))
            nodes.append(dict(name=filename if not nodes else material["name"], mesh=len(meshes)))
            materials.append(material)
            meshes.append(dict(primitives=[primitive]))
        data.extend(bytes(-len(data) % 4))
        doc = dict(asset=dict(version="2.0"), scene=0, scenes=[dict(nodes=list(range(len(nodes))))],
                   nodes=nodes, materials=materials, meshes=meshes, buffers=[dict(byteLength=len(data))],
                   bufferViews=views, accessors=accessors, extensionsUsed=["KHR_materials_clearcoat"])
        header = json.dumps(doc, separators=(',', ':')).encode()
        header += b' '*(-len(header) % 4)
        blob = struct.pack('<4sIII4s', b'glTF', 2, 28+len(header)+len(data), len(header), b'JSON')
        (OUT / (filename+'.glb')).write_bytes(blob+header+struct.pack('<I4s', len(data), b'BIN\0')+data)


def dome(theta, elevation, depth=0):
    radius = cos(elevation)
    return xyz(32+(131+depth)*radius*cos(theta), 1685+119*sin(elevation),
               (97+depth)*radius*sin(theta))


def rim(theta):
    # Brow, temple, then a lower edge protecting the back of the head.
    c = cos(theta)
    return .198-.145*(1-c)-.39/(1+np.exp(12*(c-.22)))


def helmet():
    kit = Equipment()
    def crown(u, v):
        theta = u*2*pi
        return dome(theta, rim(theta)*(1-v)+v*(pi/2-.0001))
    kit.patch(shell, 96, 27, crown)
    kit.patch(black, 96, 12, lambda u,v: dome(2*pi*u, rim(2*pi*u)+.033*sin(2*pi*v), -6+7*cos(2*pi*v)))
    for side in (-1, 1):
        # A contoured ear cup with a rolled cushion, recessed panel and two fasteners.
        def ear(angle, r, depth):
            x = 25+46*r*cos(angle)+9*r*sin(angle)
            y = 1646+53*r*sin(angle)
            z = 94-.0037*(x-26)**2-.0034*(y-1653)**2+depth
            return xyz(x, y, side*z)
        kit.patch(black, 64, 12, lambda u,v: ear(2*pi*u, .97+.10*cos(2*pi*v), -6+7*sin(2*pi*v)))
        kit.patch(shell, 64, 10, lambda u,v: ear(2*pi*u, .0001+.958*v, 2.4-3*v**4))
        def foam(u, v):
            angle = 2*pi*u
            contact = ear(angle, .0001+.96*v, -10)
            # Foam is thicker underneath the ear and wraps around the strap.
            contact[..., 2] -= side*(2+16*np.clip((1645-contact[..., 1])/40, 0, 1))
            return contact
        kit.patch(black, 64, 9, foam)
        kit.patch(black, 64, 3, lambda u,v: (1-v[..., None])*foam(u, 1)+v[..., None]*ear(2*pi*u, .96, -6))
        for angle in (-.68, -.23):
            center = ear(angle, .70, 2.2)
            kit.patch(gold, 18, 8, lambda u,v: center+xyz(2.4*cos(2*pi*u)*cos(1.569*v),
                                                         2.4*sin(2*pi*u)*cos(1.569*v), side*sin(1.569*v)))
    kit.export('helmet')


def goggles():
    kit = Equipment()
    # The nose cut rises independently of the panoramic toric lens curvature.
    def shield(u, v, inset=0):
        s = 2*u-1
        corner = 1-(2*v-1)**8*.049
        angle = 1.25*s*corner
        low = 1649+21*np.exp(-(s/.212)**2)+12*s**4
        high = 1706-8*s**4
        bow = 4*(1-(2*v-1)**2)-inset
        return xyz(54+(115+bow)*cos(angle), low+v*(high-low), (92+bow)*sin(angle))
    kit.patch(lens, 72, 16, shield)
    for edge in (0, 1):
        kit.patch(black, 72, 3, lambda u,v: shield(u, edge, 16*v)+xyz(0, (2*edge-1)*v*3, 0))
        kit.patch(black, 4, 20, lambda u,v: shield(edge, v, 16*u))
        # Close the triangular opening between the shell and the strap.
        side = 2*edge-1
        kit.patch(black, 10, 4, lambda u,v: xyz(65+29*u, 1675+19*v, side*(89-7*u)))
    # The strap follows the shell, easing out over the temples to hold the lens.
    def band(theta, width, depth):
        c = cos(theta)
        y = 1674+width-9*(1-c)
        p = dome(theta, np.arcsin((y-1685)/119), depth)
        p[..., 2] *= 1+.067*np.exp(-((c-.46)/.24)**2)
        return p
    def belt(u, v):
        t = 1.044+u*(2*pi-2.088)
        angle = 2*pi*v
        return band(t, 15*np.tanh(3*sin(angle)), 4+2.6*cos(angle))
    kit.patch(black, 88, 16, belt)
    for side in (-1, 1):
        def clip(u, v):
            angle = 2*pi*v
            return band(side*(1.013+.109*u), 16*np.tanh(3*sin(angle)), 3.5+5*cos(angle))
        kit.patch(gold, 6, 20, clip)
        kit.patch(black, 6, 12, lambda u,v: band(side*(1.037+.062*u), 13*np.tanh(3*sin(v*2*pi)), 8.5+cos(v*2*pi)))
    kit.export('goggles')


if __name__ == '__main__':
    helmet()
    goggles()
