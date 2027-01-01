// Approved Blender 5.3.1 scenery assets (excluding spruce forest):
// FIS timing booth, alpine timber chalet, RACE SERVICE canopy tent with paired skis,
// steel TV tower with access ladder, snow-dusted granite boulder, and slatted alpine bench.
import {
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  Quaternion,
  SRGBColorSpace,
  Vector3,
} from 'three';
import data from './scenery-v2.json' with {type:'json'};

function makeSignTexture(text, bg, fg, stripe=null, w=256, h=64) {
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  const ctx=c.getContext('2d');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,w,h);
  if(stripe) {
    ctx.fillStyle=stripe;
    ctx.fillRect(0,0,w,8);
    ctx.fillRect(0,h-8,w,8);
  }
  ctx.fillStyle=fg;
  ctx.font=`900 ${Math.round(h*0.54)}px system-ui, -apple-system, Arial, sans-serif`;
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(text,w/2,h/2+1,w-20);
  const tex=new CanvasTexture(c);
  tex.colorSpace=SRGBColorSpace;
  return tex;
}

function buildGeometry({p,i}) {
  const geo=new BufferGeometry();
  const pos=new Float32Array(p.length);
  for(let k=0;k<p.length;k++) pos[k]=p[k]/1000;
  geo.setAttribute('position',new Float32BufferAttribute(pos,3));
  geo.setIndex(i);
  geo.computeVertexNormals();
  return geo;
}

export function makeSceneryModels(scene) {
  const materials=new Map();
  const geometries=new Map();
  const signTextures=[];
  const signGeos=[];
  const signMats=[];
  const placed=[];

  for(const [name,def] of Object.entries(data.materials)) {
    const mat=new MeshStandardMaterial({
      color:def.c,
      roughness:def.r??0.75,
      metalness:def.m??0,
      side:DoubleSide,
    });
    if(def.a!==undefined&&def.a<0.99) {
      mat.transparent=true;
      mat.opacity=def.a;
      mat.depthWrite=false;
    }
    if(def.e&&def.es) {
      mat.emissive.set(def.e);
      mat.emissiveIntensity=def.es;
    }
    materials.set(name,mat);
  }

  for(const [kind,buckets] of Object.entries(data.assets)) {
    const parts=[];
    for(const [matName,raw] of Object.entries(buckets)) {
      const geo=buildGeometry(raw);
      const mat=materials.get(matName)??materials.values().next().value;
      parts.push({geo,mat,isGlass:Boolean(mat.transparent)});
    }
    geometries.set(kind,parts);
  }

  // Crisp CanvasTexture signage mounted at exact front face positions (Three.js Y-up, forward +Z).
  function makeSignsFor(kind) {
    if(typeof document==='undefined') return [];
    if(kind==='fis_booth') {
      const geo=new PlaneGeometry(2.26,0.28);
      const tex=makeSignTexture('FIS TIMING','#0e1b33','#f8fafc','#9e151a',384,64);
      const mat=new MeshStandardMaterial({map:tex,roughness:0.48});
      signGeos.push(geo);signTextures.push(tex);signMats.push(mat);
      const m=new Mesh(geo,mat);
      m.position.set(0,2.81,1.845);
      return [m];
    }
    if(kind==='service_tent') {
      const geo=new PlaneGeometry(2.55,0.27);
      const tex=makeSignTexture('RACE SERVICE','#0b2142','#f8fafc','#9e151a',384,64);
      const mat=new MeshStandardMaterial({map:tex,roughness:0.54});
      signGeos.push(geo);signTextures.push(tex);signMats.push(mat);
      const m=new Mesh(geo,mat);
      m.position.set(0,2.14,1.345);
      return [m];
    }
    if(kind==='tv_tower') {
      const geo=new PlaneGeometry(1.18,0.30);
      const tex=makeSignTexture('TV','#8c1015','#ffffff',null,192,64);
      const mat=new MeshStandardMaterial({map:tex,roughness:0.45});
      signGeos.push(geo);signTextures.push(tex);signMats.push(mat);
      const m=new Mesh(geo,mat);
      m.position.set(0,4.97,1.275);
      return [m];
    }
    return [];
  }

  function clear() {
    for(const obj of placed) {
      scene.remove(obj);
      if(obj.isInstancedMesh) obj.dispose();
    }
    placed.length=0;
  }

  return {
    place(faces) {
      clear();
      const grouped=new Map();
      for(const f of faces) {
        const sc=f.scenery;
        if(!sc||!geometries.has(sc.kind)) continue;
        if(!grouped.has(sc.kind)) grouped.set(sc.kind,[]);
        grouped.get(sc.kind).push(sc);
      }

      const mat4=new Matrix4(),pos=new Vector3(),quat=new Quaternion(),scl=new Vector3(),yAxis=new Vector3(0,1,0);

      for(const [kind,list] of grouped.entries()) {
        const parts=geometries.get(kind);
        if(list.length===1) {
          const item=list[0];
          const grp=new Group();
          grp.position.set(...item.pos);
          grp.rotation.y=item.rotY??0;
          const s=item.scale??1;
          grp.scale.set(s,s,s);
          for(const {geo,mat,isGlass} of parts) {
            const mesh=new Mesh(geo,mat);
            mesh.castShadow=!isGlass;
            mesh.receiveShadow=true;
            grp.add(mesh);
          }
          for(const sign of makeSignsFor(kind)) grp.add(sign);
          grp.updateMatrixWorld(true);
          scene.add(grp);
          placed.push(grp);
        } else {
          // Instanced batch for repeated props like alpine boulders & benches!
          for(const {geo,mat,isGlass} of parts) {
            const im=new InstancedMesh(geo,mat,list.length);
            list.forEach((item,idx)=>{
              pos.set(...item.pos);
              quat.setFromAxisAngle(yAxis,item.rotY??0);
              const sx=item.scaleX??item.scale??1;
              const sy=item.scaleY??item.scale??1;
              const sz=item.scaleZ??item.scale??1;
              scl.set(sx,sy,sz);
              mat4.compose(pos,quat,scl);
              im.setMatrixAt(idx,mat4);
            });
            im.castShadow=!isGlass;
            im.receiveShadow=true;
            im.computeBoundingSphere();
            im.boundingSphere.radius+=2;
            scene.add(im);
            placed.push(im);
          }
        }
      }
    },
    dispose() {
      clear();
      for(const parts of geometries.values()) for(const {geo} of parts) geo.dispose();
      for(const mat of materials.values()) mat.dispose();
      for(const g of signGeos) g.dispose();
      for(const t of signTextures) t.dispose();
      for(const m of signMats) m.dispose();
    },
  };
}
