import {DataTexture,DoubleSide,LinearFilter,LinearMipmapLinearFilter,MeshStandardMaterial,RepeatWrapping,RGBAFormat} from 'three';

const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
const mix=(a,b,t)=>a+(b-a)*t;

function noiseGrid(period,seed) {
  const grid=new Float32Array(period*period);
  for(let i=0;i<grid.length;i++) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    grid[i]=seed/4294967296-.5;
  }
  return (x,y)=>{
    const u=x*period,v=y*period,col=Math.floor(u),row=Math.floor(v);
    const tu=u-col,tv=v-row;
    const s=tu*tu*(3-2*tu),t=tv*tv*(3-2*tv);
    const next=(col+1)%period,a=row*period,b=((row+1)%period)*period;
    return mix(mix(grid[a+col],grid[a+next],s),mix(grid[b+col],grid[b+next],s),t);
  };
}

function* snowTile(size) {
  const height=new Float32Array(size*size),data=new Uint8Array(size*size*4);
  const octaves=[[7,.46],[19,.35],[53,.16],[109,.085],[223,.047],[443,.024]]
    .filter(([period])=>period<=size*.45).map(([period,strength])=>[noiseGrid(period,89721+period),strength]);
  for(let y=0;y<size;y++) {
    for(let x=0;x<size;x++) {
      let value=0;
      for(const [sample,strength] of octaves) value+=sample(x/size,y/size)*strength;
      height[y*size+x]=value;
    }
    if(y%16===15) yield;
  }
  const mask=size-1;
  const encode=n=>Math.round(clamp(n,0,1)*255);
  for(let y=0;y<size;y++) {
    const next=((y+1)&mask)*size,previous=((y-1)&mask)*size,row=y*size;
    for(let x=0;x<size;x++) {
      const i=(row+x)*4;
      const dx=(height[row+((x+1)&mask)]-height[row+((x-1)&mask)])*size*.008;
      const dy=(height[next+x]-height[previous+x])*size*.008;
      const tone=height[row+x];
      // Two signed slopes, roughness and linear colour variation share one GPU lookup.
      data[i]=encode(.5-dx*.5);
      data[i+1]=encode(.5-dy*.5);
      data[i+2]=encode(.5+tone*1.85);
      data[i+3]=encode(.56+tone*1.46);
    }
    if(y%16===15) yield;
  }
  const texture=new DataTexture(data,size,size,RGBAFormat);
  texture.wrapS=texture.wrapT=RepeatWrapping;
  texture.generateMipmaps=true;
  texture.magFilter=LinearFilter;
  texture.minFilter=LinearMipmapLinearFilter;
  texture.needsUpdate=true;
  return texture;
}

export function makeSnowDetail(maxSize,maxAnisotropy,invalidate) {
  const tile=snowTile(256);
  let result=tile.next();
  while(!result.done) result=tile.next();
  const base=result.value,sample={value:base};
  let work=null,timer=null,disposed=false;
  function attach(texture,anisotropy) {
    const previous=sample.value;
    if(texture.anisotropy!==anisotropy) {
      texture.anisotropy=anisotropy;
      texture.needsUpdate=true;
    }
    sample.value=texture;
    if(previous!==base&&previous!==texture) previous.dispose();
  }
  function setProfile(quality) {
    const size=Math.min([256,512,1024][quality],2**Math.floor(Math.log2(maxSize)));
    const anisotropy=Math.min(maxAnisotropy,[1,4,8][quality]);
    clearTimeout(timer);
    work=null;
    if(sample.value.image.width===size) {
      attach(sample.value,anisotropy);
      return;
    }
    if(sample.value.image.width>size) attach(base,anisotropy);
    if(size<=256) return;
    work=snowTile(size);
    const advance=()=>{
      if(disposed) return;
      const end=performance.now()+3;
      let part;
      do part=work.next(); while(!part.done&&performance.now()<end);
      if(part.done) {
        work=null;
        attach(part.value,anisotropy);
        invalidate();
      } else timer=setTimeout(advance,12);
    };
    timer=setTimeout(advance,50);
  }
  return {sample,setProfile,dispose() {
    disposed=true;
    clearTimeout(timer);
    work=null;
    if(sample.value!==base) sample.value.dispose();
    base.dispose();
  }};
}

const snowSettings={
  powder:{relief:.89,base:.83,variation:.105,gloss:.20,tracks:0},
  groomed:{relief:.60,base:.70,variation:.073,gloss:.35,tracks:1},
  packed:{relief:.31,base:.66,variation:.049,gloss:.43,tracks:.26},
  ice:{relief:.14,base:.33,variation:.049,gloss:.72,tracks:.12}
};

export const reliefFunction=`
  vec3 heightNormal(vec3 p,vec3 n,float height) {
    vec3 dx=dFdx(p),dy=dFdy(p);
    vec3 r1=cross(dy,n),r2=cross(n,dx);
    float determinant=dot(dx,r1);
    vec2 gradient=vec2(dFdx(height),dFdy(height));
    return normalize(max(abs(determinant),1e-9)*n-sign(determinant)*(gradient.x*r1+gradient.y*r2));
  }
`;

export function makeSnowMaterial(style,detail,shadows) {
  const {relief,base,variation,gloss,tracks}=snowSettings[style];
  const f=n=>n.toFixed(3);
  const material=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:base,envMapIntensity:gloss});
  material.customProgramCacheKey=()=>`podmuch-snow-${style}`;
  material.onBeforeCompile=shader=>{
    shader.uniforms.snowDetail=detail;
    shader.uniforms.snowContact={value:shadows.contact};
    shader.uniforms.snowSkis={value:shadows.skis};
    shader.uniforms.snowLanding={value:shadows.landing};
    shader.vertexShader='varying vec3 snowPoint;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nsnowPoint=position;'
    );
    shader.fragmentShader=`
      varying vec3 snowPoint;
      uniform sampler2D snowDetail;
      uniform vec4 snowContact,snowSkis[2],snowLanding;
      float skiShade(vec4 path,vec3 p) {
        vec2 d=p.xz-path.xz;
        vec2 direction=vec2(cos(path.w),sin(path.w));
        vec2 axis=vec2(dot(d,direction),dot(d,vec2(-direction.y,direction.x)));
        float depth=abs(p.y-path.y-axis.x*snowContact.y);
        return .34*exp(-dot(axis,axis*vec2(1.36,64.0)))*(1.0-smoothstep(.025,.20,depth));
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 ground=snowPoint.xz;
      vec2 snowUv=vec2(ground.y*.27,ground.x*.35);
      float drift=sin(dot(ground,vec2(.39,.54))+.70*sin(ground.x*.19));
      float wind=sin(dot(ground,vec2(.13,-.21)))*cos(dot(ground,vec2(.32,.19)));
      vec4 grain=texture2D(snowDetail,snowUv+vec2(drift,wind)*.038);
      float ridges=ground.y*38.5+.56*sin(ground.x*.92)+.36*sin(ground.x*.43+ground.y*3.2);
      float remaining=1.0-smoothstep(.38,2.6,fwidth(ridges));
      float compact=(1.0-smoothstep(1.8,7.2,abs(ground.y+.61*drift)))*.46;
      float groom=${f(tracks)}*remaining*mix(.36,.93,smoothstep(-.83,.78,wind+.19*drift))*(1.0-compact);
      float grooves=sin(ridges)*groom;
      diffuseColor.rgb*=1.0+${f(variation)}*(grain.a-.55)+.028*drift+.019*wind-.028*grooves;
    `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+(grain.b-.50)*.24-.058*wind-.031*grooves-${f(tracks)}*compact*.12,.25,.97);
    `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      vec3 run=mat3(viewMatrix)*vec3(1.0,0.0,0.0);
      vec3 across=cross(run,normal);
      vec3 side=across*inversesqrt(max(dot(across,across),.01));
      vec2 slopes=(grain.rg*2.0-1.0)*${f(relief)};
      slopes.x+=cos(ridges)*groom*.082;
      normal=normalize(normal+side*slopes.x+cross(normal,side)*slopes.y);
    `).replace('#include <aomap_fragment>',`#include <aomap_fragment>
      float contactShade=1.0;
      if(snowContact.w>0.0) {
        vec2 body=snowPoint.xz-snowContact.xz;
        float under=.057*exp(-dot(body,body)*1.35);
        contactShade-=(max(skiShade(snowSkis[0],snowPoint),skiShade(snowSkis[1],snowPoint))+under)*snowContact.w;
      }
      if(snowLanding.w>0.0) {
        vec2 footprint=(snowPoint.xz-snowLanding.xz)/vec2(1.48,.78);
        contactShade*=1.0-exp(-2.0*dot(footprint,footprint))*snowLanding.w;
      }
      reflectedLight.indirectDiffuse*=contactShade;
      reflectedLight.directDiffuse*=mix(1.0,contactShade,.58);
    `);
  };
  return material;
}

export function makeSceneryMaterial() {
  const material=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.78,envMapIntensity:.43});
  material.customProgramCacheKey=()=>'podmuch-arena-surfaces';
  material.onBeforeCompile=shader=>{
    shader.vertexShader=`attribute float surfaceKind;
      varying vec3 arenaPoint;
      varying float arenaKind;
    `+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\narenaPoint=position;arenaKind=surfaceKind;');
    shader.fragmentShader=`varying vec3 arenaPoint;
      varying float arenaKind;
      ${reliefFunction}
      float arenaWave(float phase) {
        return sin(phase)*(1.0-smoothstep(.8,5.0,fwidth(phase)));
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float arenaHeight=0.0;
      float arenaRoughness=roughness;
      float arenaMetal=metalness;
      if(arenaKind>.5) {
        vec3 p=arenaPoint;
        float courses=arenaWave(p.y*29.0);
        float relief=arenaWave(dot(p,vec3(19.0,41.0,27.0)))*arenaWave(dot(p,vec3(35.0,-21.0,17.0)));
        if(arenaKind<1.5) {
          float pores=arenaWave(dot(p,vec3(159.0,137.0,101.0)))*arenaWave(dot(p,vec3(109.0,157.0,-131.0)));
          float stain=sin(dot(p,vec3(.56,.40,.44)))*cos(dot(p,vec3(.82,.24,-.78)));
          diffuseColor.rgb*=1.0+.105*stain+.12*pores;
          arenaRoughness=.89+.06*relief;
          arenaHeight=.004*relief+.0013*pores;
        } else if(arenaKind<2.5) {
          float grain=arenaWave(p.y*132.0+2.5*sin(p.x*1.7+p.z*1.5));
          float seam=smoothstep(.75,.98,courses);
          diffuseColor.rgb*=1.0+.08*grain-.17*seam+.07*relief;
          arenaRoughness=.71+.11*relief;
          arenaHeight=.0018*grain-.006*seam;
        } else if(arenaKind<3.5) {
          diffuseColor.rgb*=1.0+.045*relief;
          arenaMetal=.58;
          arenaRoughness=.33+.09*relief;
          arenaHeight=.0008*relief;
        } else if(arenaKind<4.5) {
          arenaMetal=.20;
          arenaRoughness=.19;
          diffuseColor.rgb*=1.0+.12*sin(p.y*4.5+p.x*.42+p.z*.86);
        } else {
          float needles=arenaWave(dot(p,vec3(138.0,100.0,119.0)))*arenaWave(dot(p,vec3(127.0,-110.0,150.0)));
          diffuseColor.rgb*=1.0+.15*needles+.13*relief;
          arenaRoughness=.87;
          arenaHeight=.004*needles;
        }
      }
    `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=arenaRoughness;')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=arenaMetal;')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=heightNormal(-vViewPosition,normal,arenaHeight);');
  };
  return material;
}

export function makeMountainMaterial() {
  const material=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:1,envMapIntensity:.15});
  material.customProgramCacheKey=()=>'podmuch-distant-mountains';
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 mountainPoint;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nmountainPoint=position;'
    );
    shader.fragmentShader='varying vec3 mountainPoint;\n'+shader.fragmentShader.replace(
      '#include <normal_fragment_begin>',`#include <normal_fragment_begin>
        vec3 p=mountainPoint;
        vec3 up=mat3(viewMatrix)*vec3(0.0,1.0,0.0);
        float grade=1.0-abs(dot(normal,up));
        float ridge=sin(p.x*.028+p.z*.029+.75*sin(p.y*.059));
        float strata=sin(p.y*.37+.75*sin(p.x*.056)+p.z*.044);
        float stone=smoothstep(.10,.36,grade+ridge*.068);
        float dust=.03*sin(p.x*.147+p.z*.101)*cos(p.z*.16-p.y*.052);
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.0+.08*ridge+dust),
          diffuseColor.rgb*vec3(.56,.63,.70)*(1.0+.16*strata),stone*.65);
      `
    );
  };
  return material;
}
