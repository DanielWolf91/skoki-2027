// Adapted from Cesium Man © 2017 Cesium, CC BY 4.0. Credits and source in the game's help.
import {BufferGeometry,Color,DoubleSide,Float32BufferAttribute,InstancedMesh,Matrix4,MeshStandardMaterial,Vector3} from 'three';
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
        if(fanPart.y==1.0) vColor.xyz=vec3(.018,.024,.032);
        if(fanPart.y==2.0) vColor.xyz=mix(vec3(.026,.043,.074),vec3(.082,.10,.12),seed);
        if(fanPart.y==3.0) vColor.xyz=mix(vec3(.42,.21,.115),vec3(.93,.62,.44),fract(seed*7.0));
        if(fanPart.y==4.0) vColor.xyz=accent;
        if(fanPart.y==5.0) vColor.xyz=mix(accent,vec3(.025,.065,.11),step(.5,seed));
        float side=sign(position.x);
        float enthusiasm=smoothstep(.12,.58,seed);
        float reach=side>0.0?1.0:enthusiasm;
        float lift=mix(-.83,1.88,response*reach*(.82+.18*sin(beat+side)));
        if(seed>.84) lift=-.70+.14*sin(beat);
        if(seed<.25&&side>0.0) lift=1.38+.24*sin(beat);
        float angle=side*lift*fanPart.x;
        mat2 wave=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
      `)
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        objectNormal.xy=wave*objectNormal.xy;`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vec2 shoulder=vec2(side*.135,1.065);
        transformed.xy=shoulder+wave*(position.xy-shoulder);
        transformed.x+=.028*sin(beat*.52)*position.y;
        transformed.y+=response*max(0.0,sin(beat*1.55))*.11;
        transformed.z+=.021*cos(beat*.42)*position.y;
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
      matrix.scale(scale.setScalar(height/1.43));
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
    update(camera,quality) {
      const range=[12,30,48][quality];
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
