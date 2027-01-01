// Adult winter spectator model (LOD0 + LOD1) built in Blender 5.3.1 (build-supporter.py)
// plus lightweight instanced animated crowd props: flags, cameras, horns and banners.
import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  InstancedMesh,
  Matrix4,
  MeshStandardMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  Vector3,
} from 'three';
import models from './supporter.json' with {type:'json'};

function supporterGeometry({vertices,indices}) {
  const geometry=new BufferGeometry();
  const positions=[],parts=[];
  for(let i=0;i<vertices.length;i+=5) {
    positions.push(vertices[i]/1000,vertices[i+1]/1000,vertices[i+2]/1000);
    parts.push(vertices[i+3],vertices[i+4]);
  }
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('fanPart',new Float32BufferAttribute(parts,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function hash01(x,z,salt=0) {
  const s=Math.sin(x*12.9898+z*78.233+salt*37.719)*43758.5453;
  return s-Math.floor(s);
}

function makeFlagTexture(colors,horizontal=true) {
  const c=document.createElement('canvas');
  c.width=64;c.height=40;
  const ctx=c.getContext('2d');
  if(horizontal) {
    const h=c.height/colors.length;
    colors.forEach((col,i)=>{ctx.fillStyle=col;ctx.fillRect(0,i*h,c.width,h+1);});
  } else {
    const w=c.width/colors.length;
    colors.forEach((col,i)=>{ctx.fillStyle=col;ctx.fillRect(i*w,0,w+1,c.height);});
  }
  const tex=new CanvasTexture(c);
  tex.colorSpace=SRGBColorSpace;
  return tex;
}

function makeBannerTexture(label,bg,fg,stripe) {
  const c=document.createElement('canvas');
  c.width=256;c.height=96;
  const ctx=c.getContext('2d');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle=stripe;
  ctx.fillRect(0,0,c.width,12);
  ctx.fillRect(0,c.height-12,c.width,12);
  ctx.font='900 44px system-ui, -apple-system, sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillStyle=fg;
  ctx.fillText(label,c.width/2,c.height/2+2);
  const tex=new CanvasTexture(c);
  tex.colorSpace=SRGBColorSpace;
  return tex;
}

function mergeSimpleParts(parts) {
  // parts: [{geo, color: [r,g,b]}] -> single BufferGeometry with vertex colors
  let vertCount=0,idxCount=0;
  for(const {geo} of parts) {
    vertCount+=geo.attributes.position.count;
    idxCount+=geo.index?geo.index.count:geo.attributes.position.count;
  }
  const pos=new Float32Array(vertCount*3);
  const nrm=new Float32Array(vertCount*3);
  const col=new Float32Array(vertCount*3);
  const idx=new Uint32Array(idxCount);
  let vOff=0,iOff=0;
  for(const {geo,color} of parts) {
    const p=geo.attributes.position.array;
    const n=geo.attributes.normal.array;
    pos.set(p,vOff*3);
    nrm.set(n,vOff*3);
    for(let i=0;i<geo.attributes.position.count;i++) {
      col[(vOff+i)*3]=color[0];
      col[(vOff+i)*3+1]=color[1];
      col[(vOff+i)*3+2]=color[2];
    }
    if(geo.index) {
      const ix=geo.index.array;
      for(let i=0;i<ix.length;i++) idx[iOff+i]=ix[i]+vOff;
      iOff+=ix.length;
    } else {
      for(let i=0;i<geo.attributes.position.count;i++) idx[iOff+i]=vOff+i;
      iOff+=geo.attributes.position.count;
    }
    vOff+=geo.attributes.position.count;
    geo.dispose();
  }
  const out=new BufferGeometry();
  out.setAttribute('position',new Float32BufferAttribute(pos,3));
  out.setAttribute('normal',new Float32BufferAttribute(nrm,3));
  out.setAttribute('color',new Float32BufferAttribute(col,3));
  out.setIndex(Array.from(idx));
  return out;
}

function makeCrowdProps(faces,scene,clock) {
  const disposable=[];
  const meshes=[];
  if(typeof document==='undefined') return {meshes,dispose(){}};

  const flagPick=[],hornPick=[],camPick=[],bannerPick=[];
  for(const {supporter} of faces) {
    if(!supporter) continue;
    const [x,,z]=supporter.origin;
    const r=hash01(x,z,3.1);
    if(r<.026) bannerPick.push(supporter);
    else if(r<.135) flagPick.push(supporter);
    else if(r<.205) hornPick.push(supporter);
    else if(r<.258) camPick.push(supporter);
  }

  const m=new Matrix4(),scale=new Vector3(),v=new Vector3();

  // 1. Waving National Flags (grouped by flag texture so each nation batches into 1 draw call)
  if(flagPick.length) {
    const flagDefs=[
      {cols:['#ffffff','#dc143c'],horiz:true},
      {cols:['#c8102e','#ffffff','#00205b','#ffffff','#c8102e'],horiz:true},
      {cols:['#ed2939','#ffffff','#ed2939'],horiz:true},
      {cols:['#111111','#dd0000','#ffce00'],horiz:true},
      {cols:['#ffffff','#005da4','#ed1c24'],horiz:true},
      {cols:['#003580','#ffffff','#003580'],horiz:false},
    ];
    const poleGeo=new CylinderGeometry(.016,.020,1.42,6);
    poleGeo.translate(.34,1.62,.16);
    const poleMat=new MeshStandardMaterial({color:0xd8dce0,roughness:.55,metalness:.35});
    const clothGeo=new PlaneGeometry(.88,.54,8,1);
    clothGeo.translate(.78,2.04,.16);
    const texList=flagDefs.map(d=>makeFlagTexture(d.cols,d.horiz));
    const clothMats=texList.map(map=>{
      const mat=new MeshStandardMaterial({map,roughness:.82,side:DoubleSide});
      mat.onBeforeCompile=shader=>{
        shader.uniforms.fanClock={value:clock};
        shader.vertexShader='uniform vec4 fanClock;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
          float fs=fract(dot(instanceMatrix[3].xz,vec2(.371,.793)));
          float u=clamp((position.x-.34)/.88,0.0,1.0);
          float gust=abs(fanClock.z);
          float wave=sin(u*6.8-fanClock.x*(5.0+gust*1.1)+fs*25.0);
          transformed.z+=wave*u*(.10+gust*.03);
          transformed.y+=fanClock.y*.18*smoothstep(.0,.5,u)+cos(u*4.2-fanClock.x*4.4+fs*17.0)*u*.03;
        `);
      };
      return mat;
    });
    disposable.push(poleGeo,poleMat,clothGeo,...texList,...clothMats);

    const poleMesh=new InstancedMesh(poleGeo,poleMat,flagPick.length);
    const buckets=flagDefs.map(()=>[]);
    flagPick.forEach((s,i)=>{
      const [ox,,oz]=s.origin;
      const b=Math.floor(hash01(ox,oz,9.2)*flagDefs.length)%flagDefs.length;
      buckets[b].push(s);
      m.makeRotationY(Math.atan2(s.direction[0],s.direction[1]));
      const h=s.height/1.74;
      m.scale(scale.set(h,h,h));
      m.setPosition(...s.origin);
      poleMesh.setMatrixAt(i,m);
    });
    poleMesh.computeBoundingSphere();
    poleMesh.boundingSphere.radius+=2;
    scene.add(poleMesh);
    meshes.push(poleMesh);

    buckets.forEach((list,b)=>{
      if(!list.length) return;
      const cm=new InstancedMesh(clothGeo,clothMats[b],list.length);
      list.forEach((s,i)=>{
        m.makeRotationY(Math.atan2(s.direction[0],s.direction[1]));
        const h=s.height/1.74;
        m.scale(scale.set(h,h,h));
        m.setPosition(...s.origin);
        cm.setMatrixAt(i,m);
      });
      cm.computeBoundingSphere();
      cm.boundingSphere.radius+=2;
      scene.add(cm);
      meshes.push(cm);
    });
  }

  // 2. Alpine Trumpets / Stadium Horns
  if(hornPick.length) {
    const bellGeo=new ConeGeometry(.10,.46,8,1,true);
    bellGeo.rotateX(Math.PI*.42);
    bellGeo.translate(.22,1.56,.34);
    const tubeGeo=new CylinderGeometry(.022,.028,.22,6);
    tubeGeo.rotateX(Math.PI*.42);
    tubeGeo.translate(.14,1.53,.19);
    const hornGeo=mergeSimpleParts([
      {geo:bellGeo,color:[0.92,0.72,0.16]},
      {geo:tubeGeo,color:[0.18,0.18,0.20]},
    ]);
    const hornMat=new MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.72,side:DoubleSide});
    hornMat.onBeforeCompile=shader=>{
      shader.uniforms.fanClock={value:clock};
      shader.vertexShader='uniform vec4 fanClock;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        float hs=fract(dot(instanceMatrix[3].xz,vec2(.371,.793)));
        transformed.y+=fanClock.y*(.09+.06*sin(fanClock.x*7.5+hs*19.0));
      `);
    };
    disposable.push(hornGeo,hornMat);
    const hornMesh=new InstancedMesh(hornGeo,hornMat,hornPick.length);
    hornPick.forEach((s,i)=>{
      m.makeRotationY(Math.atan2(s.direction[0],s.direction[1]));
      const h=s.height/1.74;
      m.scale(scale.set(h,h,h));
      m.setPosition(...s.origin);
      hornMesh.setMatrixAt(i,m);
    });
    hornMesh.computeBoundingSphere();
    hornMesh.boundingSphere.radius+=2;
    scene.add(hornMesh);
    meshes.push(hornMesh);
  }

  // 3. DSLR Telephoto Cameras
  if(camPick.length) {
    const bodyGeo=new BoxGeometry(.16,.11,.08);
    bodyGeo.translate(0,1.54,.24);
    const lensGeo=new CylinderGeometry(.042,.048,.16,10);
    lensGeo.rotateX(Math.PI/2);
    lensGeo.translate(0,1.54,.34);
    const ringGeo=new CylinderGeometry(.049,.049,.02,10);
    ringGeo.rotateX(Math.PI/2);
    ringGeo.translate(0,1.54,.39);
    const camGeo=mergeSimpleParts([
      {geo:bodyGeo,color:[0.10,0.11,0.13]},
      {geo:lensGeo,color:[0.07,0.08,0.09]},
      {geo:ringGeo,color:[0.82,0.85,0.88]},
    ]);
    const camMat=new MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.55});
    disposable.push(camGeo,camMat);
    const camMesh=new InstancedMesh(camGeo,camMat,camPick.length);
    camPick.forEach((s,i)=>{
      m.makeRotationY(Math.atan2(s.direction[0],s.direction[1]));
      const h=s.height/1.74;
      m.scale(scale.set(h,h,h));
      m.setPosition(...s.origin);
      camMesh.setMatrixAt(i,m);
    });
    camMesh.computeBoundingSphere();
    camMesh.boundingSphere.radius+=2;
    scene.add(camMesh);
    meshes.push(camMesh);
  }

  // 4. Wide Two-Pole Stadium Cheer Banners
  if(bannerPick.length) {
    const bannerDefs=[
      {label:'POLSKA!',bg:'#ffffff',fg:'#c8102e',stripe:'#c8102e'},
      {label:'LEĆ!',bg:'#c8102e',fg:'#ffffff',stripe:'#ffffff'},
      {label:'BRAWO!',bg:'#102a4e',fg:'#ffffff',stripe:'#f2b705'},
      {label:'GO! GO!',bg:'#14532d',fg:'#ffffff',stripe:'#e5e7eb'},
    ];
    const poleL=new CylinderGeometry(.016,.018,1.10,6);
    poleL.translate(-.68,1.98,.20);
    const poleR=new CylinderGeometry(.016,.018,1.10,6);
    poleR.translate(.68,1.98,.20);
    const polesGeo=mergeSimpleParts([
      {geo:poleL,color:[0.82,0.84,0.86]},
      {geo:poleR,color:[0.82,0.84,0.86]},
    ]);
    const polesMat=new MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.30});
    const clothGeo=new PlaneGeometry(1.36,.52,6,1);
    clothGeo.translate(0,2.22,.20);
    const texList=bannerDefs.map(d=>makeBannerTexture(d.label,d.bg,d.fg,d.stripe));
    const clothMats=texList.map(map=>{
      const mat=new MeshStandardMaterial({map,roughness:.84,side:DoubleSide});
      mat.onBeforeCompile=shader=>{
        shader.uniforms.fanClock={value:clock};
        shader.vertexShader='uniform vec4 fanClock;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
          float bs=fract(dot(instanceMatrix[3].xz,vec2(.371,.793)));
          float lift=fanClock.y*.16+sin(fanClock.x*3.6+bs*21.0)*.035;
          transformed.y+=lift;
          transformed.z+=sin(position.x*4.2-fanClock.x*4.0+bs*15.0)*.035*(1.0-abs(position.x)/.70);
        `);
      };
      return mat;
    });
    disposable.push(polesGeo,polesMat,clothGeo,...texList,...clothMats);

    const poleMesh=new InstancedMesh(polesGeo,polesMat,bannerPick.length);
    const buckets=bannerDefs.map(()=>[]);
    bannerPick.forEach((s,i)=>{
      const [ox,,oz]=s.origin;
      const b=Math.floor(hash01(ox,oz,14.7)*bannerDefs.length)%bannerDefs.length;
      buckets[b].push(s);
      m.makeRotationY(Math.atan2(s.direction[0],s.direction[1]));
      const h=s.height/1.74;
      m.scale(scale.set(h,h,h));
      m.setPosition(...s.origin);
      poleMesh.setMatrixAt(i,m);
    });
    poleMesh.computeBoundingSphere();
    poleMesh.boundingSphere.radius+=2;
    scene.add(poleMesh);
    meshes.push(poleMesh);

    buckets.forEach((list,b)=>{
      if(!list.length) return;
      const bm=new InstancedMesh(clothGeo,clothMats[b],list.length);
      list.forEach((s,i)=>{
        m.makeRotationY(Math.atan2(s.direction[0],s.direction[1]));
        const h=s.height/1.74;
        m.scale(scale.set(h,h,h));
        m.setPosition(...s.origin);
        bm.setMatrixAt(i,m);
      });
      bm.computeBoundingSphere();
      bm.boundingSphere.radius+=2;
      scene.add(bm);
      meshes.push(bm);
    });
  }

  return {
    meshes,
    dispose() {
      for(const mesh of meshes) {scene.remove(mesh);mesh.dispose();}
      for(const res of disposable) res.dispose();
    },
  };
}

export function makeSupporters(faces,scene,clock) {
  const geometry=models.map(supporterGeometry);
  const material=new MeshStandardMaterial({roughness:.82,side:DoubleSide});
  material.onBeforeCompile=shader=>{
    shader.uniforms.fanClock={value:clock};
    shader.vertexShader='attribute vec2 fanPart; uniform vec4 fanClock;\n'+shader.vertexShader
      .replace('#include <color_vertex>',`#include <color_vertex>
        float seed=fract(dot(instanceMatrix[3].xz,vec2(.371,.793)));
        float phase=seed*31.4;
        float beat=fanClock.x*(3.4+seed*1.6)+phase;
        float response=smoothstep(.04,.85,fanClock.y*(.86+.5*seed));
        vec3 accent=mix(vec3(.64,.025,.045),vec3(.85,.89,.92),step(.46,seed));
        float h2=fract(seed*13.7);
        float h3=fract(seed*23.1);
        float h4=fract(seed*41.3);
        vec3 beanieTint=h2<.22?vec3(.64,.04,.06):h2<.44?vec3(.07,.24,.48):h2<.62?vec3(.08,.36,.34):h2<.80?vec3(.76,.56,.12):vec3(.86,.89,.93);
        vec3 scarfTint=h3<.25?vec3(.72,.08,.10):h3<.50?vec3(.04,.16,.28):h3<.75?vec3(.14,.40,.38):vec3(.84,.87,.90);
        vec3 goggleTint=h2<.33?vec3(.025,.045,.070):h2<.66?vec3(.10,.36,.64):vec3(.78,.36,.06);
        vec3 hairTint=h4<.26?vec3(.06,.045,.035):h4<.54?vec3(.24,.14,.07):h4<.76?vec3(.56,.40,.20):h4<.90?vec3(.38,.17,.08):vec3(.42,.42,.44);
        if(fanPart.y==1.0) vColor.xyz=vec3(.024,.030,.040);
        if(fanPart.y==2.0) vColor.xyz=mix(vec3(.032,.050,.084),vec3(.088,.108,.130),seed);
        if(fanPart.y==3.0){
          vec3 skin=mix(vec3(.48,.25,.14),vec3(.94,.66,.50),fract(seed*7.0));
          float blush=smoothstep(.04,.09,position.z)*(1.0-smoothstep(1.60,1.64,position.y))*smoothstep(1.55,1.59,position.y);
          vColor.xyz=mix(skin,vec3(.88,.44,.42),blush*.20);
        }
        if(fanPart.y==4.0) vColor.xyz=beanieTint;
        if(fanPart.y==5.0) vColor.xyz=scarfTint;
        if(fanPart.y==6.0) vColor.xyz=mix(vec3(.94),beanieTint,.35);
        if(fanPart.y==7.0) vColor.xyz=goggleTint;
        if(fanPart.y==8.0) vColor.xyz=vec3(.022,.020,.020);
        if(fanPart.y==9.0) vColor.xyz=vec3(.66,.28,.26);
        if(fanPart.y==10.0) vColor.xyz=vec3(.93,.92,.90);
        if(fanPart.y==11.0) vColor.xyz=hairTint;
        if(fanPart.y==0.0){
          float torso=1.0-step(.168,abs(position.x));
          float quilt=sin(position.y*52.0+seed*3.0);
          vColor.xyz*=1.0+.11*quilt;
          if(seed>.63&&position.y>1.10&&position.y<1.18) vColor.xyz=mix(vColor.xyz,accent,torso*.78);
        }
        float side=sign(position.x);
        float enthusiasm=smoothstep(.12,.58,seed);
        float reach=side>0.0?1.0:enthusiasm;
        float delay=.55+.45*sin(beat*.41);
        float lift=mix(-.88,1.72,response*reach*(.82+.18*sin(beat+side)));
        if(seed>.3&&seed<.52) lift+=.48*delay+.30*sin(beat*1.78)*response;
        if(seed>.84) lift=-.76+.14*sin(beat);
        if(seed<.25&&side>0.0) lift=1.32+.22*sin(beat);
        float angle=side*lift*fanPart.x;
        mat2 wave=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
      `)
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        objectNormal.xy=wave*objectNormal.xy;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vec2 shoulder=vec2(side*.165,1.352);
        transformed.xy=shoulder+wave*(position.xy-shoulder);
        transformed.x+=.024*sin(beat*.52)*position.y*.8;
        transformed.y+=response*max(0.0,sin(beat*1.55))*.10;
        transformed.z+=.018*cos(beat*.42)*position.y*.8;
        float turn=.28*sin(phase+fanClock.x*.87)*smoothstep(1.48,1.56,position.y);
        transformed.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*transformed.xz;
      `);
  };
  const groups=new Map();
  for(const {supporter} of faces) {
    if(!supporter) continue;
    const [x,,z]=supporter.origin;
    const key=Math.floor(x/20)+':'+Math.floor(z/16);
    if(!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(supporter);
  }
  const stands=[],matrix=new Matrix4(),scale=new Vector3(),color=new Color();
  for(const group of groups.values()) {
    const mesh=new InstancedMesh(geometry[1],material,group.length);
    group.forEach(({origin,direction,height,coat},i)=>{
      matrix.makeRotationY(Math.atan2(direction[0],direction[1]));
      const hScale=height/1.74;
      const wScale=hScale*(.94+.10*Math.sin(origin[0]*12.7));
      matrix.scale(scale.set(wScale,hScale,wScale));
      matrix.setPosition(...origin);
      mesh.setMatrixAt(i,matrix);
      mesh.setColorAt(i,color.set(coat));
    });
    mesh.receiveShadow=true;
    mesh.computeBoundingSphere();
    mesh.boundingSphere.radius+=2;
    scene.add(mesh);
    stands.push(mesh);
  }
  const props=makeCrowdProps(faces,scene,clock);
  return {
    stands,shapes:geometry,
    update(camera,quality,scale=1) {
      const range=[12,30,48,88][quality]*scale;
      for(const mesh of stands) {
        const bound=mesh.boundingSphere;
        const limit=range+bound.radius+(mesh.geometry===geometry[0]?4:0);
        mesh.geometry=geometry[Number(camera.position.distanceToSquared(bound.center)>limit*limit)];
      }
    },
    dispose() {
      props.dispose();
      for(const mesh of stands) {scene.remove(mesh);mesh.dispose();}
      for(const shape of geometry) shape.dispose();
      material.dispose();
    }
  };
}
