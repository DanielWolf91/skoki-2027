import {DataTexture,LinearFilter} from 'three';

// Project static surfaces into a common world-space atlas. Measure visible sky
// at three radii and bake indirect spill around the floodlight targets.
const width=1024,height=256,cell=.625,originX=-200,originZ=-80;
const directions=[1,-1,width,-width,width+1,width-1,1-width,-1-width];
function project(top,a,b,c){
  const ax=(a[0]-originX)/cell,az=(a[2]-originZ)/cell;
  const bx=(b[0]-originX)/cell,bz=(b[2]-originZ)/cell;
  const cx=(c[0]-originX)/cell,cz=(c[2]-originZ)/cell;
  const det=(bx-ax)*(cz-az)-(bz-az)*(cx-ax);
  if(Math.abs(det)<.12)return;
  const left=Math.max(0,Math.ceil(Math.min(ax,bx,cx)));
  const right=Math.min(width-1,Math.floor(Math.max(ax,bx,cx)));
  const near=Math.max(0,Math.ceil(Math.min(az,bz,cz)));
  const far=Math.min(height-1,Math.floor(Math.max(az,bz,cz)));
  for(let z=near;z<=far;z++)for(let x=left;x<=right;x++){
    const u=((x-ax)*(cz-az)-(z-az)*(cx-ax))/det;
    const v=((z-az)*(bx-ax)-(x-ax)*(bz-az))/det;
    if(u<-.00001||v<-.00001||u+v>1.00001)continue;
    const k=x+z*width;
    top[k]=Math.max(top[k],a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]));
  }
}
function bake(faces,lamps){
  const top=new Float32Array(width*height).fill(-Infinity);
  for(const face of faces){
    if(face.motion||face.fallbackFan||face.detail||face.legacyTree||face.scenery||face.material===3||face.material===8)continue;
    const p=face.list;
    for(let i=2;i<p.length;i++)project(top,p[0],p[i-1],p[i]);
  }
  const pixels=new Uint8Array(width*height*4);
  for(let z=12;z<height-12;z++)for(let x=12;x<width-12;x++){
    const i=x+z*width,y=top[i];
    if(!Number.isFinite(y))continue;
    let blocked=0;
    for(const d of directions){
      const slope=Math.max((top[i+2*d]-y)/2,(top[i+5*d]-y)/5,(top[i+12*d]-y)/12);
      // A sloping piste by itself should not darken the snow.
      blocked+=Math.min(1,Math.max(0,(slope-.52)*.85));
    }
    pixels[i*4]=Math.round(255*blocked/8);
    const altitude=Math.min(65535,Math.max(0,Math.round((y+192)*128)));
    pixels[i*4+2]=altitude>>8;
    pixels[i*4+3]=altitude&255;
  }
  for(const {target:[tx,ty,tz]} of lamps){
    const u=(tx-originX)/cell,v=(tz-originZ)/cell;
    for(let z=Math.max(0,Math.floor(v-52));z<Math.min(height,v+53);z++)
      for(let x=Math.max(0,Math.floor(u-52));x<Math.min(width,u+53);x++){
        const i=x+z*width;
        const falloff=((x-u)**2+(z-v)**2)*cell*cell+(top[i]-ty)**2;
        const spill=Math.max(0,1-falloff/1024);
        pixels[i*4+1]=Math.min(255,pixels[i*4+1]+Math.round(176*spill*spill));
      }
  }
  return pixels;
}

export function venueLighting(materials,scene){
  const texture=new DataTexture(null,width,height);
  texture.magFilter=texture.minFilter=LinearFilter;
  const cache=new WeakMap();
  for(const id of [0,1,2,5,6,7]){
    const material=materials[id],prepare=material.onBeforeCompile;
    const key=material.customProgramCacheKey();
    material.customProgramCacheKey=()=>key+'-baked';
    material.onBeforeCompile=(shader,renderer)=>{
      prepare.call(material,shader,renderer);
      shader.uniforms.venueIrradiance={value:texture};
      shader.uniforms.venueCycle=scene;
      shader.vertexShader='varying vec3 lightPoint;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nlightPoint=position;');
      shader.fragmentShader='varying vec3 lightPoint; uniform sampler2D venueIrradiance; uniform vec2 venueCycle;\n'+
        shader.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
        vec2 atlasUV=((lightPoint.xz-vec2(${originX}.0,${originZ}.0))/${cell}+.5)/vec2(${width}.0,${height}.0);
        vec4 baked=texture2D(venueIrradiance,atlasUV);
        float roof=dot(baked.ba,vec2(510.,1.9921875))-192.;
        float cover=smoothstep(.55,4.,roof-lightPoint.y);
        float shelter=min(.58,.68*baked.r+.28*cover);
        reflectedLight.indirectDiffuse*=(1.-shelter)*mix(vec3(1.),vec3(.86,.93,1.06),shelter*.55);
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.13,.15,.185)*baked.g*venueCycle.y*(1.-cover);
        reflectedLight.directDiffuse*=1.-.18*shelter;`);
    };
  }
  return {setWorld(faces,lamps){
    if(!cache.has(faces))cache.set(faces,bake(faces,lamps));
    texture.image.data=cache.get(faces);
    texture.needsUpdate=true;
  },dispose:()=>texture.dispose()};
}
