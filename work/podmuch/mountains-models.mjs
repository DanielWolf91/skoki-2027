// Sculpted 3D alpine mountain & backdrop ring (Blender 5.3.1, decimated to 7.4k tris / 132 KB).
// Reuses the game's makeMountainMaterial so peaks inherit triplanar rock/snow textures,
// atmospheric distance haze, day/night lighting, and golden-hour alpenglow automatically.
import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
} from 'three';
import data from './mountains-v1.json' with {type:'json'};

function buildMountainGeo({p,i}) {
  const geo=new BufferGeometry();
  const n=p.length;
  const pos=new Float32Array(n);
  const col=new Float32Array(n);
  for(let k=0;k<n;k+=3) {
    pos[k]=p[k]/10;
    pos[k+1]=p[k+1]/10;
    pos[k+2]=p[k+2]/10;
    // Neutral cool alpine snow base — makeMountainMaterial blends rock cliffs via normal/slope.
    col[k]=0.86;
    col[k+1]=0.90;
    col[k+2]=0.95;
  }
  geo.setAttribute('position',new Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new Float32BufferAttribute(col,3));
  geo.setIndex(i);
  geo.computeVertexNormals();
  return geo;
}

// Cohesive panoramic ring framing the entire ski-jumping valley well clear of playable terrain.
// Coordinates centered around the valley midpoint (x ≈ 110, z ≈ 0).
const RING_LAYOUT=[
  // Dramatic distant peaks framing the outrun horizon (visible during flight, landing & TV replays!)
  {kind:'alpine_peak',   pos:[460,-28,-120], rotY:-0.55, sx:2.4, sy:2.5, sz:2.2},
  {kind:'rocky_massif',  pos:[540,-34,  95], rotY:-1.25, sx:2.5, sy:2.3, sz:2.3},
  {kind:'alpine_peak',   pos:[420,-30, 310], rotY:-2.10, sx:2.1, sy:2.1, sz:2.0},
  // Flanking valley walls visible from side broadcast cameras & jump tower
  {kind:'rocky_massif',  pos:[140,-36,-410], rotY: 0.15, sx:2.6, sy:2.3, sz:2.2},
  {kind:'alpine_peak',   pos:[-160,-32,-380], rotY: 0.72, sx:2.3, sy:2.2, sz:2.1},
  {kind:'rocky_massif',  pos:[120,-34, 420], rotY: 3.00, sx:2.5, sy:2.1, sz:2.2},
  {kind:'alpine_peak',   pos:[-190,-30, 370], rotY: 2.35, sx:2.2, sy:2.0, sz:2.0},
  // Backdrop behind the takeoff tower
  {kind:'rocky_massif',  pos:[-430,-24,  20], rotY: 1.55, sx:2.4, sy:2.2, sz:2.2},
  // Mid-distance craggy outcrops linking embankments into the mountain walls
  {kind:'cliff_outcrop', pos:[330,-26,-230], rotY: 0.85, sx:2.2, sy:2.1, sz:2.0},
  {kind:'cliff_outcrop', pos:[340,-28, 225], rotY:-0.95, sx:2.1, sy:1.9, sz:2.0},
  {kind:'cliff_outcrop', pos:[-260,-22,-220], rotY: 1.90, sx:2.0, sy:1.8, sz:1.9},
  // Soft layered foothill belts framing the lower valley silhouette
  {kind:'foothill_ridge', pos:[380,-34, -20], rotY: 1.52, sx:1.6, sy:1.6, sz:1.8},
  {kind:'foothill_ridge', pos:[ 90,-38,-315], rotY: 0.04, sx:1.7, sy:1.5, sz:1.7},
  {kind:'foothill_ridge', pos:[ 90,-36, 325], rotY: 3.10, sx:1.7, sy:1.4, sz:1.7},
];

export function makeMountainRing(scene, mountainMaterial) {
  const group=new Group();
  group.name='AlpineMountainRing';
  const geos=new Map();
  for(const [kind,raw] of Object.entries(data)) {
    geos.set(kind,buildMountainGeo(raw));
  }
  for(const item of RING_LAYOUT) {
    const geo=geos.get(item.kind);
    if(!geo) continue;
    const mesh=new Mesh(geo,mountainMaterial);
    mesh.position.set(...item.pos);
    mesh.rotation.y=item.rotY;
    mesh.scale.set(item.sx,item.sy,item.sz);
    mesh.matrixAutoUpdate=false;
    mesh.updateMatrix();
    mesh.receiveShadow=false;
    mesh.castShadow=false;
    group.add(mesh);
  }
  scene.add(group);
  return {
    group,
    dispose() {
      scene.remove(group);
      for(const geo of geos.values()) geo.dispose();
    },
  };
}
