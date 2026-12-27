// Adapted from Cesium Man © 2017 Cesium, CC BY 4.0. Credits and source in the game's help.
import {BufferGeometry,Color,DoubleSide,Float32BufferAttribute,InstancedMesh,Matrix4,MeshStandardMaterial,Vector3} from 'three';
import models from './supporter.json' with {type:'json'};

function supporterGeometry({vertices,indices},level) {
  const geometry=new BufferGeometry();
  const positions=[],parts=[];
  for(let i=0;i<vertices.length;i+=5) {
    positions.push(vertices[i]/1000,vertices[i+1]/1000,vertices[i+2]/1000);
    parts.push(vertices[i+3],vertices[i+4]);
  }
  // Knit cap, rolled brim, padded scarf, nose and goggles on the near crowd mesh.
  const triangles=indices.slice();
  function accessory(x,y,z,rx,ry,rz,part) {
    const start=positions.length/3,segments=8;
    for(let i=0;i<=4;i++) {
      const t=i*Math.PI/4;
      for(let j=0;j<segments;j++) {
        const a=j*Math.PI/4;
        positions.push(x+rx*Math.sin(t)*Math.cos(a),y+ry*Math.cos(t),z+rz*Math.sin(t)*Math.sin(a));
        parts.push(0,part);
        if(i===4)continue;
        const u=start+i*segments+j,v=start+i*segments+(j+1)%segments;
        if(i>0)triangles.push(u,v,u+segments);
        if(i<3)triangles.push(v,v+segments,u+segments);
      }
    }
  }
  if(level===0) {
    accessory(0,1.317,.018,.112,.032,.119,5);
    accessory(0,1.426,.009,.038,.041,.039,6);
    accessory(0,1.146,.008,.142,.058,.134,5);
    accessory(0,1.233,.131,.021,.024,.021,3);
    for(const side of [-1,1])accessory(.04*side,1.265,.112,.037,.019,.016,7);
  }
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('fanPart',new Float32BufferAttribute(parts,2));
  geometry.setIndex(triangles);
  geometry.computeVertexNormals();
  return geometry;
}

export function makeSupporters(faces,scene,clock) {
  const geometry=models.map(supporterGeometry);
  const material=new MeshStandardMaterial({roughness:.84,side:DoubleSide});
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
        vec3 beanieTint=h2<.22?vec3(.64,.04,.06):h2<.44?vec3(.07,.24,.48):h2<.62?vec3(.08,.36,.34):h2<.80?vec3(.76,.56,.12):vec3(.86,.89,.93);
        vec3 scarfTint=h3<.25?vec3(.72,.08,.10):h3<.50?vec3(.04,.16,.28):h3<.75?vec3(.14,.40,.38):vec3(.84,.87,.90);
        vec3 goggleTint=h2<.33?vec3(.018,.034,.052):h2<.66?vec3(.09,.28,.46):vec3(.68,.30,.05);
        if(fanPart.y==1.0) vColor.xyz=vec3(.018,.024,.032);
        if(fanPart.y==2.0) vColor.xyz=mix(vec3(.026,.043,.074),vec3(.082,.10,.12),seed);
        if(fanPart.y==3.0){
          vec3 skin=mix(vec3(.44,.22,.12),vec3(.95,.66,.49),fract(seed*7.0));
          float blush=smoothstep(.04,.09,position.z)*(1.0-smoothstep(1.62,1.68,position.y))*smoothstep(1.53,1.59,position.y);
          vColor.xyz=mix(skin,vec3(.88,.44,.42),blush*.18);
        }
        if(fanPart.y==4.0) vColor.xyz=beanieTint;
        if(fanPart.y==5.0) vColor.xyz=scarfTint;
        if(fanPart.y==6.0) vColor.xyz=mix(vec3(.94),beanieTint,.35);
        if(fanPart.y==7.0) vColor.xyz=goggleTint;
        if(fanPart.y==0.0){
          float torso=1.0-step(.155,abs(position.x));
          float quilt=sin(position.y*52.0+seed*3.0);
          vColor.xyz*=1.0+.12*quilt;
          if(abs(position.x)<.009&&position.z>.03) vColor.xyz=vec3(.035);
          if(seed>.63&&position.y>1.26&&position.y<1.33)vColor.xyz=mix(vColor.xyz,accent,torso*.78);
        }
        float side=sign(position.x);
        float enthusiasm=smoothstep(.12,.58,seed);
        float reach=side>0.0?1.0:enthusiasm;
        float delay=.55+.45*sin(beat*.41);
        float lift=mix(-.83,1.88,response*reach*(.82+.18*sin(beat+side)));
        if(seed>.3&&seed<.52) lift+=.55*delay+.32*sin(beat*1.78)*response;
        if(seed>.84) lift=-.70+.14*sin(beat);
        if(seed<.25&&side>0.0) lift=1.38+.24*sin(beat);
        float angle=side*lift*fanPart.x;
        mat2 wave=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
      `)
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        objectNormal.xy=wave*objectNormal.xy;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vec2 shoulder=vec2(side*.142,1.395);
        transformed.xy=shoulder+wave*(position.xy-shoulder);
        transformed.x+=.026*sin(beat*.52)*position.y*.8;
        transformed.y+=response*max(0.0,sin(beat*1.55))*.11;
        transformed.z+=.019*cos(beat*.42)*position.y*.8;
        float turn=.30*sin(phase+fanClock.x*.87)*smoothstep(1.46,1.54,position.y);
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
      for(const mesh of stands) {scene.remove(mesh);mesh.dispose();}
      for(const shape of geometry) shape.dispose();
      material.dispose();
    }
  };
}
