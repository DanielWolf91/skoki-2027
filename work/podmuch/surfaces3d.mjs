import {CanvasTexture,DataArrayTexture,DoubleSide,LinearFilter,LinearMipmapLinearFilter,MeshStandardMaterial,RepeatWrapping,Vector2,Vector3} from 'three';

export const surfaceLayers={powder:0,packed:1,ice:2,concrete:3,wood:4,steel:5,fabric:6,bark:7,rock:8,wornSnow:9,oak:10};


export function makeSurfaceTiles(packed,maxAnisotropy,profile=0) {
  return tileArray(packed,maxAnisotropy,profile,256,Object.keys(surfaceLayers).length);
}

export function makeVenueTiles(packed,maxAnisotropy,profile) {
  return tileArray(packed,maxAnisotropy,profile,1024,4);
}

function tileArray(packed,maxAnisotropy,profile,tileSize,layerCount) {
  const pixels=tileSize*tileSize;
  if(packed.length!==pixels*layerCount*4) throw new Error('Nieprawidłowy rozmiar tekstur powierzchni.');
  const source=new Uint8Array(packed.length);
  for(let layer=0;layer<layerCount;layer++) {
    const start=layer*pixels*4;
    for(let i=0;i<pixels;i++) for(let channel=0;channel<4;channel++) {
      source[start+i*4+channel]=packed[start+channel*pixels+i]*8;
    }
  }
  const sample={value:null};
  function setProfile(quality) {
    const q=Math.min(3,Math.max(0,quality));
    const size=tileSize/[4,2,1,1][q];
    if(sample.value?.image.width===size&&sample.value.anisotropy===Math.min(maxAnisotropy,[1,4,8,16][q])) return;
    const stride=tileSize/size;
    let data=source;
    if(stride>1) {
      data=new Uint8Array(size*size*layerCount*4);
      let offset=0;
      for(let layer=0;layer<layerCount;layer++) {
        for(let y=0;y<tileSize;y+=stride) for(let x=0;x<tileSize;x+=stride) {
          const start=((layer*tileSize+y)*tileSize+x)*4;
          for(let channel=0;channel<4;channel++) {
            let sum=0;
            for(let row=0;row<stride;row++) for(let col=0;col<stride;col++) {
              sum+=source[start+(row*tileSize+col)*4+channel];
            }
            data[offset++]=Math.round(sum/(stride*stride));
          }
        }
      }
    }
    const texture=new DataArrayTexture(data,size,size,layerCount);
    texture.wrapS=texture.wrapT=RepeatWrapping;
    texture.generateMipmaps=true;
    texture.magFilter=LinearFilter;
    texture.minFilter=LinearMipmapLinearFilter;
    texture.anisotropy=Math.min(maxAnisotropy,[1,4,8,16][Math.min(3,Math.max(0,quality))]);
    texture.needsUpdate=true;
    sample.value?.dispose();
    sample.value=texture;
  }
  setProfile(profile);
  return {sample,setProfile,dispose:()=>sample.value.dispose()};
}

const tileUniform='uniform highp sampler2DArray surfaceTiles;\n';
const tileNormalFunction=`
  vec3 tileNormal(vec3 p,vec3 n,vec2 dx,vec2 dy,vec2 slopes) {
    vec3 u=cross(dFdy(p),n),v=cross(n,dFdx(p));
    vec3 t=u*dx.x+v*dy.x,b=u*dx.y+v*dy.y;
    float scale=inversesqrt(max(1e-16,max(dot(t,t),dot(b,b))));
    return normalize(n+(t*slopes.x+b*slopes.y)*scale);
  }
  vec2 tileSlope(vec4 tile) {return (tile.rg-vec2(128.0/255.0))*2.0;}
`;

const snowSettings={
  powder:{layer:'powder',relief:.59,base:.84,variation:.42,rough:.36,gloss:.20,tracks:0,scale:[.44,.47]},
  groomed:{layer:'packed',relief:.42,base:.84,variation:.36,rough:.29,gloss:.27,tracks:.82,scale:[.48,.72]},
  packed:{layer:'packed',relief:.43,base:.66,variation:.35,rough:.30,gloss:.43,tracks:.26,scale:[.36,.51]},
  ice:{layer:'ice',relief:.16,base:.27,variation:.19,rough:.24,gloss:1.32,tracks:0,scale:[.48,4.4]}
};

// A prepared landing slope stays firm beneath the fresh layer.
export function snowSurface(selection) {
  const snowing=selection.weather==='snow';
  const fresh=snowing?Math.max(0,Math.min(1,selection.snowfall??1)):0;
  return {soft:selection.weather==='clear'?0:1,fresh};
}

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
  const {layer,relief,base,variation,rough,gloss,tracks,scale}=snowSettings[style];
  const f=n=>n.toFixed(3);
  const material=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:base,envMapIntensity:gloss});
  material.customProgramCacheKey=()=>`podmuch-snow-${style}`;
  material.onBeforeCompile=shader=>{
    shader.uniforms.surfaceTiles=detail;
    shader.uniforms.runHistory=shadows.tracks;
    shader.uniforms.trackSnow=shadows.trackSnow;
    shader.uniforms.snowScene=shadows.scene;
    shader.uniforms.snowSurface=shadows.surface;
    shader.uniforms.snowSun=shadows.sun;
    shader.uniforms.snowCloud=shadows.cloud??{value:new Vector2(0,0)};
    shader.uniforms.snowContact={value:shadows.contact};
    shader.uniforms.snowSkis={value:shadows.skis};
    shader.uniforms.snowLanding={value:shadows.landing};
    shader.vertexShader='varying float windowSpill; varying vec3 snowPoint;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nsnowPoint=position;windowSpill=uv.x;'
    );
    shader.fragmentShader=tileUniform+tileNormalFunction+reliefFunction+`
      varying vec3 snowPoint;
      varying float windowSpill;
      uniform sampler2D runHistory;
      uniform vec2 snowScene,snowSurface,snowCloud;
      uniform vec3 snowSun;
      uniform float trackSnow;
      uniform vec4 snowContact,snowSkis[2],snowLanding;
      float skiShade(vec4 path,vec3 p) {
        vec2 d=p.xz-path.xz;
        vec2 direction=vec2(cos(path.w),sin(path.w));
        vec2 axis=vec2(dot(d,direction),dot(d,vec2(-direction.y,direction.x)));
        float depth=abs(p.y-path.y-axis.x*snowContact.y);
        return .48*exp(-dot(axis,axis*vec2(1.36,64.0)))*(1.0-smoothstep(.025,.20,depth));
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 ground=snowPoint.xz;
      vec2 snowUv=ground*vec2(${f(scale[0])},${f(scale[1])});
      float drift=sin(dot(ground,vec2(.39,.54))+.70*sin(ground.x*.19));
      float wind=sin(dot(ground,vec2(.13,-.21)))*cos(dot(ground,vec2(.32,.19)));
      // Stochastic rotated dual-tap breaks tile repetition across large slopes.
      vec2 rotUv=vec2(snowUv.x*.866-snowUv.y*.500,snowUv.x*.500+snowUv.y*.866)*1.17+vec2(.37,.71);
      vec4 grain=texture(surfaceTiles,vec3(snowUv+vec2(drift,wind)*${style==='ice'?'.009':'.058'},${surfaceLayers[layer]}.0));
      ${style==='groomed'||style==='powder'?`
      if(length(vViewPosition)<95.0) {
        vec4 grainRot=texture(surfaceTiles,vec3(rotUv+vec2(wind,-drift)*.044,${surfaceLayers[layer]}.0));
        float stochW=smoothstep(-.62,.62,sin(ground.x*.11+ground.y*.09)*cos(ground.y*.13-ground.x*.07));
        grain=mix(grain,grainRot,stochW*.52);
      }
      // A second grain scale breaks up the repeating tile. Mipmaps average it at distance.
      vec4 crystals=texture(surfaceTiles,vec3(snowUv.yx*3.71+vec2(.27,.63),${surfaceLayers.powder}.0));
      float loose=smoothstep(-.70,.82,wind+.25*drift)*${style==='groomed'?'.25':'.58'};
      ${style==='groomed'?`
      // Add rounded drifts at a larger scale and blend in the grain of fresh snow.
      vec4 powder=texture(surfaceTiles,vec3(snowUv*.61+vec2(.09*wind,.07*drift),${surfaceLayers.powder}.0));
      float freshCover=snowSurface.y*(.83+.17*wind);
      loose+=snowSurface.x*.21+freshCover*.24;
      grain=mix(grain,powder,snowSurface.x*.28+freshCover*.48);
      `:''}
      grain.rg=mix(grain.rg,crystals.gr,loose);
      grain.ba=mix(grain.ba,crystals.ba,loose);
      `:''}
      ${style==='groomed'?`
      // The end of the landing slope moves with the hill's longitudinal scale.
      float runout=smoothstep(144.0,192.0,ground.x/snowScene.x);
      float wear=runout*(.36+.19*wind+.12*drift);
      vec2 scuffUv=ground*vec2(.34,.48)+vec2(.09*wind,.05*drift);
      vec4 scuff=texture(surfaceTiles,vec3(scuffUv,${surfaceLayers.wornSnow}.0));
      // Crushed, irregular plough ridges outside the polished ski paths.
      float ruts=ground.y*8.6+ground.x*.43+wind*1.6+drift*2.1;
      float plough=runout*(1.-smoothstep(.42,2.1,fwidth(ruts)))*smoothstep(.42,.91,scuff.a);
      grain=mix(grain,scuff,clamp(wear+.35*plough,0.,.86)*(1.-.86*freshCover));
      grain.g+=.09*plough*cos(ruts);
      diffuseColor.rgb*=1.+plough*(.066*sin(ruts)-.035);
      `:''}
      float ridges=ground.y*${style==='groomed'?'66.0':'38.5'}+.56*sin(ground.x*.92)+.36*sin(ground.x*.43+ground.y*3.2);
      float remaining=1.0-smoothstep(.38,2.1,fwidth(ridges));
      float compact=(1.0-smoothstep(1.8,7.2,abs(ground.y+.61*drift)))*.46;
      float groom=${f(tracks)}*remaining*mix(.36,.93,smoothstep(-.83,.78,wind+.19*drift))*(1.0-compact);
      ${style==='groomed'?'groom*=(1.0-.85*runout)*(1.-.66*snowSurface.x)*(1.-freshCover);':''}
      float track=0.0,bank=0.0;
      ${style==='groomed'||style==='packed'?`
        vec2 stamp=vec2(ground.x/(240.0*snowScene.x),.5+ground.y/16.0);
        // 2-step Parallax Occlusion Mapping (POM) near the camera keeps optical depth at half the bandwidth cost.
        float pomFade=1.0-smoothstep(10.,28.,length(vViewPosition));
        if(pomFade>.02&&stamp.x>=0.&&stamp.x<=1.&&stamp.y>=0.&&stamp.y<=1.) {
          vec3 vObj=normalize(cameraPosition-snowPoint);
          vec2 pStep=vec2(vObj.x/(240.0*snowScene.x),vObj.z/16.0)*(.018+.024*snowSurface.y)*pomFade/max(.22,abs(vObj.y));
          float depth=0.0,hSample=0.0;
          for(int k=0;k<2;k++){
            hSample=texture2D(runHistory,stamp-pStep*float(k)*1.6).r;
            if(hSample>depth) depth=mix(depth,hSample,.6);
          }
          stamp-=pStep*(depth*2.2);
        }
        track=texture2D(runHistory,stamp).r;
        vec2 side=vec2(0.,1./512.);
        bank=texture2D(runHistory,stamp+side).r-texture2D(runHistory,stamp-side).r;
        groom*=1.-track;
        // Polished track centers and displaced snow along each edge.
        float lip=max(0.,abs(bank)-.28*track);
        diffuseColor.rgb*=1.-vec3(.17,.135,.10)*track+(.035+.064*snowSurface.y)*lip;
      `:''}
      float grooves=sin(ridges)*groom;
      ${style==='ice'?`
      float polish=1.0-smoothstep(.018,.049,abs(abs(ground.y+.005)-.27));
      // Longitudinal anisotropic micro-scratches from ski edges in the ice groove.
      float scratchCoord=ground.y*420.0+sin(ground.x*1.4)*2.8;
      float scratchFade=1.0-smoothstep(.45,2.4,fwidth(scratchCoord));
      float scratches=sin(scratchCoord)*cos(ground.y*173.0-ground.x*.35)*scratchFade*polish;
      diffuseColor.rgb*=mix(vec3(.79,.88,.94),vec3(.94,1.01,1.04),polish)*(1.0+.045*scratches);
      // More fresh snow sticks to the lips of the groove than the ski contact patch.
      float dust=trackSnow*(1.-.73*polish)*(.6+.4*smoothstep(.15,.83,grain.a+.24*wind));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.925,.975),dust);
      `:''}
      diffuseColor.rgb*=1.0+${f(variation)}*(grain.a-.50)+.033*drift+.023*wind-.033*grooves;
      // Macro fBm-style irregular patches: mix cooler packed/icy snow with warmer matte snow.
      float mp1=sin(ground.x*.087+sin(ground.y*.13)*.9)*cos(ground.y*.115-sin(ground.x*.064)*.8);
      float mp2=sin(ground.x*.23-ground.y*.19+.7)*cos(ground.x*.17+ground.y*.26);
      float macroPatch=smoothstep(-.72,.72,mp1*.65+mp2*.35);
      diffuseColor.rgb*=mix(vec3(.935,.962,1.015),vec3(1.018,1.012,.994),macroPatch);
      ${style==='groomed'?`
      // Realistic trampled/slightly dirty snow near landing edges, braking zone & wet slushy spots.
      float freshClean=1.-.78*clamp(freshCover,0.,1.);
      float edgeNear=smoothstep(4.2,10.8,abs(ground.y));
      float dirtNoise=smoothstep(.28,.88,scuff.a*(.65+.35*macroPatch)+.18*sin(ground.x*.41+ground.y*.73));
      float edgeDirt=edgeNear*dirtNoise*freshClean;
      float brakingDirt=runout*smoothstep(.22,.82,scuff.a+.20*drift)*freshClean;
      float dirtAmt=clamp(edgeDirt*.16+brakingDirt*.22,0.,.28);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.78,.76,.72),dirtAmt);
      diffuseColor.rgb*=1.+freshCover*(.035+.13*(powder.a-.5));
      `:''}
      ${style==='powder'?`
      // Sparse dark soil/bark/pine-needle specks peeking through thin snow outside the landing zone.
      vec2 speckCell=floor(ground*14.0);
      float speckH=fract(sin(dot(speckCell,vec2(127.1,311.7)))*43758.5453);
      float thinSpot=smoothstep(.58,.92,mp1*.55+mp2*.45+(.22*(grain.a-.5)));
      float speckMask=step(.935,speckH)*thinSpot*(1.-.85*snowSurface.y)*smoothstep(95.,14.,length(vViewPosition));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.21,.17),speckMask*.58);
      `:''}
      if(snowLanding.w>0.0) {
        vec2 footprint=(ground-snowLanding.xy)/(vec2(1.75,.69)*snowLanding.z);
        float shade=exp(-1.6*dot(footprint,footprint))*snowLanding.w;
        diffuseColor.rgb*=1.0-vec3(1.28,1.18,1.05)*shade;
      }
      // Drifting procedural cloud shadows during daytime (zero extra draw calls).
      if(snowScene.y<.5&&snowCloud.y>.05) {
        vec2 cp=ground*.011+vec2(snowCloud.x*.036,snowCloud.x*.015);
        float c1=sin(cp.x+sin(cp.y*1.3)*.7)*cos(cp.y-sin(cp.x*.9)*.6);
        float c2=sin(cp.x*2.1-cp.y*1.4+.8)*.5;
        float shadowBand=smoothstep(.12,.86,(c1+c2)*.5+.5)*snowCloud.y;
        diffuseColor.rgb*=mix(vec3(1.0),vec3(.82,.87,.96),shadowBand*.30);
      }
    `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+(grain.b-.50)*${f(rough)}-.043*wind-.031*grooves-.19*track-${f(tracks)}*compact*.12,.16,.97);
      ${style==='groomed'?'roughnessFactor=clamp(roughnessFactor-.11*(1.-snowSurface.x)+.08*freshCover+mix(-.08,.10,macroPatch)+dirtAmt*.32,.26,.99);':''}
      ${style==='powder'?'roughnessFactor=clamp(roughnessFactor+mix(-.07,.09,macroPatch),.28,.99);':''}
      ${style==='ice'?'roughnessFactor=clamp(mix(mix(.44,roughnessFactor*.58,polish)-.055*scratches,.81,dust),.10,.95);':''}
    `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      vec2 slopes=tileSlope(grain)*${f(relief)};
      slopes.y+=cos(ridges)*groom*.135;
      ${style==='groomed'||style==='packed'?`
      // The height gradient follows both axes, including sideways braking marks.
      float compression=(.004+.006*snowSurface.x+.010*snowSurface.y);
      float trackHeight=compression*(lip*.65-track);
      normal=heightNormal(-vViewPosition,normal,trackHeight);
      `:''}
      normal=tileNormal(-vViewPosition,normal,dFdx(snowUv),dFdy(snowUv),slopes);
    `).replace('#include <aomap_fragment>',`#include <aomap_fragment>
      ${style==='powder'?'totalEmissiveRadiance+=vec3(.84,.38,.115)*windowSpill*snowScene.y;':''}
      ${style==='groomed'||style==='powder'?`
      // Multi-scale micro-facet diamond crystal Glint BRDF: world-locked tiny ice facets
      // sparkle crisply with camera motion without full-screen grain.
      vec3 viewDir=normalize(vViewPosition);
      vec3 sunView=normalize(mat3(viewMatrix)*snowSun);
      float resolved=1.-smoothstep(.018,.091,max(fwidth(snowUv.x),fwidth(snowUv.y)));
      float fleck=smoothstep(.55,.84,crystals.a)*smoothstep(.45,.78,crystals.b);
      vec2 facetCell=floor(ground*28.0);
      vec2 fHash=fract(sin(vec2(dot(facetCell,vec2(127.1,311.7)),dot(facetCell,vec2(269.5,183.3))))*43758.5453);
      vec3 microN=normalize(normal+vec3((fHash.x-.5)*.34,(fHash.y-.5)*.34,0.));
      vec3 halfRay=normalize(viewDir+sunView);
      float nDotH=max(0.,dot(halfRay,normal));
      float microSpark=pow(max(0.,dot(halfRay,microN)),164.)*step(.76,fHash.x)*smoothstep(42.,6.,length(vViewPosition));
      float glint=pow(nDotH,76.)*.68+pow(nDotH,196.)*1.15;
      float sheen=pow(nDotH,18.)*.16;
      float freshBoost=1.0+.46*snowSurface.y;
      vec3 glintTint=mix(vec3(1.0,.96,.88),vec3(.74,.86,1.05),snowScene.y);
      totalEmissiveRadiance+=glintTint*((glint*fleck*resolved+microSpark*1.35)*freshBoost+sheen*(1.-.55*snowSurface.x))*(1.-track)*(.46+.54*(1.-snowScene.y))*(1.-.52*snowSurface.x);
      // Physical Snow Subsurface Scattering (SSS): warm forward-scattered edges at low sun
      // + icy turquoise-blue deep subsurface scatter in shadow valleys and ski grooves.
      float fresnel=pow(1.-max(0.,dot(normal,viewDir)),3.0);
      float backScatter=pow(max(0.,dot(-viewDir,sunView)),3.2)*fresnel*(1.-snowScene.y);
      float lowSunFactor=1.-smoothstep(.16,.62,snowSun.y);
      float sssTrough=clamp(track*.65+max(0.,-grooves)*.45,0.,1.);
      float shadowSide=clamp(1.-max(0.,dot(normal,sunView))*1.35,0.,1.);
      vec3 skyShadowTint=mix(vec3(1.),vec3(.80,.90,1.09),shadowSide*(.36+.18*(1.-snowScene.y)));
      reflectedLight.indirectDiffuse*=skyShadowTint;
      reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.12,.28,.46)*sssTrough*(.14+.10*(1.-snowScene.y));
      reflectedLight.directDiffuse+=diffuseColor.rgb*mix(vec3(1.0,.92,.78),vec3(1.0,.76,.54),lowSunFactor)*backScatter*(.28+.24*lowSunFactor);
      `:''}
      // Subtle valley height fog enhances vertical scale below the takeoff tower (daytime only).
      float valleyFog=(1.-smoothstep(-78.,-8.,snowPoint.y))*smoothstep(18.,140.,length(vViewPosition))*(1.-snowScene.y);
      reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(.68,.79,.92),valleyFog*.22);
      float contactShade=1.0;
      if(snowContact.w>0.0) {
        vec2 body=snowPoint.xz-snowContact.xz;
        float under=.14*exp(-dot(body,body)*1.35);
        contactShade-=(max(skiShade(snowSkis[0],snowPoint),skiShade(snowSkis[1],snowPoint))+under)*snowContact.w;
      }
      reflectedLight.indirectDiffuse*=mix(vec3(1.0),vec3(.84,.91,1.05),(1.-contactShade)*.65)*contactShade;
      reflectedLight.directDiffuse*=mix(1.0,contactShade,.72);
    `);
  };
  return material;
}

// One alpha atlas keeps the vector artwork sharp without drawing each letter as a mesh.
export function makeBoardPrints(insert,sello,anisotropy) {
  const canvas=document.createElement('canvas');
  canvas.width=1024;
  canvas.height=1024;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='white';
  function drawLogo(art,row,draw) {
    ctx.save();
    ctx.translate(512,row*256+128);
    const scale=Math.min(750/art.width,188/art.height);
    ctx.scale(scale,scale);
    ctx.translate(-art.width/2,-art.height/2);
    draw();
    ctx.restore();
  }
  drawLogo(insert,0,()=>{
    ctx.beginPath();
    for(const triangle of insert.triangles) {
      const [a,b,c]=triangle.map(i=>insert.points[i]);
      ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...c);ctx.closePath();
    }
    ctx.fill('evenodd');
  });
  drawLogo(sello,1,()=>{
    for(const [x,y,right,bottom] of sello.rectangles) ctx.fillRect(x,y,right-x,bottom-y);
  });
  ctx.font='italic 900 138px sans-serif';
  ctx.textAlign='center';
  ctx.fillText('SKOKI 2027',512,690,816);
  for(let i=0;i<4;i++) {
    const x=260+i*138;
    ctx.beginPath();
    ctx.moveTo(x,808);ctx.lineTo(x+82,808);ctx.lineTo(x+162,896);
    ctx.lineTo(x+82,984);ctx.lineTo(x,984);ctx.lineTo(x+80,896);
    ctx.fill();
  }
  const atlas=new CanvasTexture(canvas);
  atlas.flipY=false;
  atlas.anisotropy=Math.min(anisotropy,8);
  return atlas;
}

export function makeVenueMaterial(tiles,prints,weather) {
  const material=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,envMapIntensity:.74});
  material.customProgramCacheKey=()=>'venue-panels';
  const varyings='varying vec3 venuePosition,venueFace; varying vec2 panelUV; varying float finishId;\n';
  material.onBeforeCompile=shader=>{
    shader.uniforms.venueTiles=tiles;
    shader.uniforms.boardPrints={value:prints};
    shader.uniforms.venueWeather=weather;
    shader.vertexShader='attribute float surfaceKind;\n'+varyings+shader.vertexShader.replace(
      '#include <begin_vertex>',`#include <begin_vertex>
      venuePosition=position;
      venueFace=abs(normal);
      panelUV=uv;
      finishId=surfaceKind-10.0;`);
    shader.fragmentShader=varyings+tileNormalFunction+reliefFunction+`
      uniform highp sampler2DArray venueTiles;
      uniform sampler2D boardPrints;
      uniform vec2 venueWeather;
    `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 p=venuePosition;
      bool metal=finishId<.5;
      bool rubber=finishId>.5&&finishId<1.5;
      bool padded=finishId>2.5;
      vec2 coords=venueFace.y>max(venueFace.z,venueFace.x)?p.xz:venueFace.x>venueFace.z?p.zy:p.xy;
      vec2 uvDetail=coords*(padded?1.8:metal?.48:rubber?.62:.41);
      vec4 scan=texture(venueTiles,vec3(uvDetail,min(3.0,finishId)));
      float finishRough=metal?.36:rubber?.83:padded?.49:.91;
      float finishMetal=metal?.47:0.0;
      float wrinkle=0.0;
      float damp=venueWeather.x;
      float detailFade=1.-smoothstep(15.,58.,length(vViewPosition));
      if(finishId>1.5&&finishId<2.5&&venueFace.y<.5) {
        vec2 wall=panelUV;
        vec2 spacing=vec2(2.2,1.14);
        vec2 local=fract(wall/spacing)*spacing;
        vec2 border=min(local,spacing-local);
        vec2 pixel=max(fwidth(wall),vec2(.0001));
        vec2 joint=1.-smoothstep(vec2(.003),vec2(.009)+pixel,border);
        float seam=max(joint.x,joint.y)*(1.-smoothstep(.015,.095,max(pixel.x,pixel.y)));
        // Small front panels already have individual physical anchors and gaps.
        float anchor=0.;
        if(venueFace.x<.5||abs(p.x)>.1) {
          float hole=length(border-vec2(.17,.28));
          anchor=(1.-smoothstep(.019,.032+max(pixel.x,pixel.y),hole))
            *(1.-smoothstep(.018,.075,max(pixel.x,pixel.y)));
        }
        float pour=sin(dot(floor(wall/spacing),vec2(4.17,7.23)));
        float run=texture(venueTiles,vec3(coords*vec2(1.38,.064),2.)).a;
        float drip=sin(coords.x*37.+sin(coords.x*12.))+sin(coords.x*63.);
        float streak=smoothstep(.43,.64,run+.055*drip)*exp(-local.y*2.6);
        float runoff=exp(-abs(local.y-.54)*5.)*smoothstep(.42,.68,run+.04*drip);
        float stain=(.17+.16*damp)*streak+.14*runoff+.065*exp(-wall.y*3.);
        diffuseColor.rgb*=1.+detailFade*(.045*pour-stain-.26*seam-.62*anchor)-.10*damp;
        wrinkle-=detailFade*(.005*seam+.013*anchor);
        finishRough=.86-.21*damp-.09*streak;
      }
      if(finishId>3.5) {
        vec2 st=panelUV;
        float row=finishId-4.0;
        vec2 mark=vec2(st.x,(row+.06+.88*st.y)*.25);
        float ink=texture(boardPrints,mark).a;
        vec3 printColor=row<.5?vec3(.001,.158,.48):row<1.5?vec3(.012,.115,.236):vec3(.97);
        float stripe=abs(st.x-.5+.033*(st.y-.5));
        float aa=max(fwidth(stripe),.0005);
        float slash=smoothstep(.435-aa,.435+aa,stripe)*(1.0-smoothstep(.458-aa,.458+aa,stripe));
        diffuseColor.rgb=mix(diffuseColor.rgb,printColor,max(ink,slash*.8));
        // Soft vinyl rolls towards the welded perimeter. Leave the logo area taut.
        vec2 edge=min(st,1.-st)*vec2(3.55,1.);
        float rim=min(edge.x,edge.y);
        float roll=1.-smoothstep(0.,.115,rim);
        float along=edge.x<edge.y?st.y:st.x*3.55;
        float pixel=max(.0001,fwidth(along));
        float resolved=1.-smoothstep(.006,.026,pixel);
        float seam=1.-smoothstep(.002,.006+pixel,abs(rim-.04));
        float thread=smoothstep(-.42,.08,cos(along*265.))*resolved;
        float phase=st.x*74.+sin(p.x*3.7+p.z*2.3)+st.y*6.;
        float folds=sin(phase)*.62+sin(phase*1.73+.8)*.38;
        float gather=exp(-edge.y*5.5)*(1.-smoothstep(.02,.09,pixel));
        float dirt=smoothstep(.77,1.,st.y)*(.32+.68*scan.a);
        float frost=venueWeather.y*(1.-smoothstep(.0,.038+.06*scan.a,st.y));
        wrinkle=detailFade*(-.032*roll-.003*seam*resolved+.009*folds*gather);
        diffuseColor.rgb*=1.-detailFade*(.29*roll+.28*seam*resolved-.19*thread*seam
          +.13*dirt-.16*folds*gather-.08*exp(-abs(rim-.08)*34.));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.88,.97),frost);
        finishRough=mix(.47-.064*ink-.095*damp+.08*dirt,.91,frost);
      }
      diffuseColor.rgb*=1.0+(scan.a-.5)*(rubber?.42:padded?.18:metal?.31:.64);
    `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(finishRough+(scan.b-.5)*.37,.19,.97);
    `).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
      metalnessFactor=finishMetal;
    `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      normal=heightNormal(-vViewPosition,normal,wrinkle);
      normal=tileNormal(-vViewPosition,normal,dFdx(uvDetail),dFdy(uvDetail),tileSlope(scan)*(padded?.32:.60));
    `);
  };
  return material;
}

export function makeSceneryMaterial(detail) {
  const material=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.78,envMapIntensity:.43});
  material.customProgramCacheKey=()=>'podmuch-arena-surfaces';
  material.onBeforeCompile=shader=>{
    shader.uniforms.surfaceTiles=detail;
    shader.vertexShader=`attribute float surfaceKind;
      varying vec3 arenaPoint,arenaNormal;
      varying float arenaKind;
    `+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\narenaPoint=position;arenaNormal=normal;arenaKind=surfaceKind;');
    shader.fragmentShader=tileUniform+tileNormalFunction+`varying vec3 arenaPoint,arenaNormal;
      varying float arenaKind;
      ${reliefFunction}
      vec2 wallCoords(vec3 p,vec3 facing) {
        return facing.y>max(facing.x,facing.z)?p.xz:facing.x>facing.z?p.zy:p.xy;
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 p=arenaPoint,dx=dFdx(p),dy=dFdy(p),facing=abs(arenaNormal);
      vec2 wall=wallCoords(p,facing),arenaDx=wallCoords(dx,facing),arenaDy=wallCoords(dy,facing);
      float layer=-1.0,tone=0.0,relief=0.0;
      vec2 tiling=vec2(1.0);
      float arenaRoughness=roughness;
      float arenaMetal=metalness;
      float arenaHeight=0.0;
      vec2 arenaSlopes=vec2(0.0);
      float fineDetail=1.0-smoothstep(24.0,86.0,length(vViewPosition));
      float needlesPhase=dot(p,vec3(138.0,100.0,119.0));
      float needlesFade=1.0-smoothstep(.8,5.0,fwidth(needlesPhase));
      float quilting=(p.y+.031*sin(dot(p.xz,vec2(3.0,2.4))))*51.0;
      float quiltingFade=1.0-smoothstep(.50,2.8,fwidth(quilting));
      if(arenaKind>.5 && arenaKind<1.5) {
        layer=${surfaceLayers.concrete}.0;tiling=vec2(.73);tone=.62;relief=.56;
        float stain=sin(dot(p,vec3(.56,.40,.44)))*cos(dot(p,vec3(.82,.24,-.78)));
        diffuseColor.rgb*=1.0+.14*stain;
        arenaRoughness=.87;
      } else if(arenaKind>1.5 && arenaKind<2.5) {
        layer=${surfaceLayers.wood}.0;tiling=vec2(.66,1.08);tone=.86;relief=.45;
        arenaRoughness=.75;
      } else if(arenaKind>2.5 && arenaKind<3.5) {
        layer=${surfaceLayers.steel}.0;tiling=vec2(1.13,.91);tone=.32;relief=.25;
        arenaMetal=.30;
        arenaRoughness=.49;
      } else if(arenaKind>3.5 && arenaKind<4.5) {
        arenaMetal=.20;
        arenaRoughness=.19;
        diffuseColor.rgb*=1.0+.12*sin(p.y*4.5+p.x*.42+p.z*.86);
      } else if(arenaKind>4.5 && arenaKind<5.5) {
        float needles=sin(needlesPhase)*sin(dot(p,vec3(127.0,-110.0,150.0)))*needlesFade;
        diffuseColor.rgb*=1.0+.19*needles+.09*sin(p.y*6.2+p.x*.86);
        arenaRoughness=.87;
        arenaHeight=.004*needles;
      } else if(arenaKind>5.5 && arenaKind<6.5) {
        layer=${surfaceLayers.bark}.0;tiling=vec2(1.6,.72);tone=1.05;relief=.72;
        arenaRoughness=.90;
      } else if(arenaKind>8.5) {
        layer=${surfaceLayers.oak}.0;tiling=vec2(.32,.68);tone=.94;relief=.62;
        arenaRoughness=.76;
        fineDetail=1.0-smoothstep(56.0,155.0,length(vViewPosition));
      } else if(arenaKind>6.5) {
        layer=${surfaceLayers.fabric}.0;tiling=vec2(5.5,6.6);tone=.60;relief=.44;
        vec3 u=vec3(.71,0.0,.71);
        wall=vec2(dot(p,u),p.y);
        arenaDx=vec2(dot(dx,u),dx.y);arenaDy=vec2(dot(dy,u),dy.y);
        arenaRoughness=.83;
        if(arenaKind>7.5) {
          float stitch=smoothstep(.73,.98,cos(quilting))*quiltingFade;
          diffuseColor.rgb*=1.0-.27*stitch;
          arenaHeight=-.009*stitch;
          arenaRoughness-=.10*stitch;
        }
      }
      if(layer>=0.0 && fineDetail>0.0) {
        arenaDx*=tiling;arenaDy*=tiling;
        vec4 tile=textureGrad(surfaceTiles,vec3(wall*tiling,layer),arenaDx,arenaDy);
        tile=mix(vec4(128.0/255.0,128.0/255.0,.50,.50),tile,fineDetail);
        diffuseColor.rgb*=1.0+(tile.a-.50)*tone;
        arenaSlopes=tileSlope(tile)*relief;
        arenaRoughness=clamp(arenaRoughness+(tile.b-.50)*.43,.22,1.0);
        if(arenaKind>2.5 && arenaKind<3.5) {
          float wear=smoothstep(.58,.73,tile.a)*smoothstep(.48,.65,tile.b);
          diffuseColor.rgb*=1.0-wear*.16;
          arenaMetal=mix(arenaMetal,.69,wear);
        }
      }
    `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=arenaRoughness;')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=arenaMetal;')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        normal=heightNormal(-vViewPosition,normal,arenaHeight);
        normal=tileNormal(-vViewPosition,normal,arenaDx,arenaDy,arenaSlopes);`);
  };
  return material;
}

export function makeMountainMaterial(detail,map,shadows) {
  const material=new MeshStandardMaterial({map,vertexColors:true,side:DoubleSide,roughness:1,envMapIntensity:.18});
  material.customProgramCacheKey=()=>'podmuch-distant-mountains';
  material.onBeforeCompile=shader=>{
    shader.uniforms.surfaceTiles=detail;
    shader.uniforms.mtnCloud=shadows?.cloud??{value:new Vector2(0,0)};
    shader.uniforms.mtnScene=shadows?.scene??{value:new Vector2(1,0)};
    shader.uniforms.mtnSun=shadows?.sun??{value:new Vector3(0,1,0)};
    shader.vertexShader='varying vec3 mountainPoint,mountainNormal;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nmountainPoint=position;mountainNormal=normal;'
    );
    shader.fragmentShader=tileUniform+reliefFunction+'varying vec3 mountainPoint,mountainNormal;\nuniform vec2 mtnCloud,mtnScene;\nuniform vec3 mtnSun;\n'+shader.fragmentShader.replace(
      '#include <normal_fragment_begin>',`#include <normal_fragment_begin>
        vec3 p=mountainPoint;
        float modelCoverage=0.0;
        #ifdef USE_MAP
          vec2 uvEdge=min(vMapUv,1.0-vMapUv);
          modelCoverage=smoothstep(.018,.11,min(uvEdge.x,uvEdge.y))*smoothstep(-52.0,45.0,p.y);
        #endif
        vec3 up=mat3(viewMatrix)*vec3(0.0,1.0,0.0);
        float grade=1.0-abs(dot(normal,up));
        float ridge=sin(p.x*.028+p.z*.029+.75*sin(p.y*.059));
        float strata=sin(p.y*.37+.75*sin(p.x*.056)+p.z*.044);
        // Triplanar 3-tap rock only on steep, elevated cliffs; flat/low slopes use a single tap.
        vec4 rock;
        if(grade>.12&&p.y>-45.0) {
          vec3 triW=pow(abs(normalize(mountainNormal))+vec3(.001),vec3(3.5));
          triW/=max(.001,triW.x+triW.y+triW.z);
          vec4 rockX=texture(surfaceTiles,vec3(p.zy*.0085,${surfaceLayers.rock}.0));
          vec4 rockY=texture(surfaceTiles,vec3(p.xz*.0075,${surfaceLayers.rock}.0));
          vec4 rockZ=texture(surfaceTiles,vec3(p.xy*.0085,${surfaceLayers.rock}.0));
          rock=rockX*triW.x+rockY*triW.y+rockZ*triW.z;
        } else {
          rock=texture(surfaceTiles,vec3(p.xz*.0075,${surfaceLayers.rock}.0));
        }
        float exposedFace=grade+ridge*.095+(rock.a-.50)*.52;
        float snowline=.13*smoothstep(-48.0,152.0,p.y);
        float stone=smoothstep(.008,.22,exposedFace-snowline);
        float dust=.055*sin(p.x*.147+p.z*.101)*cos(p.z*.16-p.y*.052);
        vec3 exposed=diffuseColor.rgb*vec3(.34,.41,.50)*(1.0+.18*strata+(rock.a-.50)*1.55);
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.0+.18*ridge+dust),exposed,stone*(.94-.42*modelCoverage));
        roughnessFactor=mix(roughnessFactor,clamp(.72+(rock.b-.50)*.52,.54,.96),stone);
        float mtnFade=1.0-smoothstep(420.0,1050.0,length(vViewPosition));
        float mtnRelief=((rock.a-.50)*1.35+strata*.22+ridge*.32)*mix(.16,1.0,stone)*mtnFade;
        #ifdef USE_MAP
          vec3 reliefColor=texture2D(map,vMapUv).rgb;
          diffuseColor.rgb*=mix(vec3(1.0),mix(vec3(.38,.44,.54),vec3(1.12),reliefColor),modelCoverage*.94);
        #endif
        float alpinePeak=smoothstep(38.0,156.0,p.y)*(1.0-stone*.48);
        diffuseColor.rgb*=1.0+alpinePeak*.16;
        // Golden-rose alpenglow on high snow summits facing low dawn/sunset sun + crisp blue sky fill in shade.
        if(mtnScene.y<.5) {
          vec3 wNorm=normalize(mountainNormal);
          float sunFace=clamp(dot(wNorm,normalize(mtnSun)),0.0,1.0);
          float lowSunGlow=(1.0-smoothstep(.08,.36,mtnSun.y))*smoothstep(-.04,.06,mtnSun.y);
          diffuseColor.rgb+=vec3(1.0,.62,.44)*alpinePeak*lowSunGlow*(.10+.22*sunFace);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.88,.95,1.08),(1.0-sunFace)*.16*(1.0-stone*.5));
        }
        if(mtnScene.y<.5&&mtnCloud.y>.05) {
          vec2 mcp=p.xz*.007+vec2(mtnCloud.x*.022,mtnCloud.x*.010);
          float mc=smoothstep(.15,.85,(sin(mcp.x+sin(mcp.y*1.2)*.6)*cos(mcp.y))*.5+.5)*mtnCloud.y;
          diffuseColor.rgb*=mix(vec3(1.0),vec3(.80,.86,.95),mc*.30);
        }
        float mtnHaze=(1.-smoothstep(-60.,48.,p.y))*(1.-mtnScene.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.88,.94,1.06),mtnHaze*.24);
      `
    ).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=heightNormal(-vViewPosition,normal,mtnRelief);')
      .replace('#include <map_fragment>','');
  };
  return material;
}

// Pages starts with small, ready-to-upload RGBA tiles. Keep the low tier for instant fallback.
export function streamTiles(name,initial,renderer,anisotropy,refresh) {
  const stadium=name==='venue',layers=stadium?4:11;
  const paths=window.SkokiAssets;
  const maxSize=stadium?1024:256;
  function rgba(buffer,level) {
    const tier=Math.min(2,Math.max(0,level));
    const side=maxSize/[4,2,1][tier];
    if(buffer.byteLength!==side*side*layers*4)throw new Error('Niekompletna tekstura '+name);
    const tile=new DataArrayTexture(new Uint8Array(buffer),side,side,layers);
    tile.generateMipmaps=true;
    return tile;
  }
  function configure(texture,level) {
    texture.wrapS=texture.wrapT=RepeatWrapping;
    texture.magFilter=LinearFilter;
    texture.minFilter=LinearMipmapLinearFilter;
    texture.anisotropy=Math.min(anisotropy,[1,4,8,16][Math.min(3,Math.max(0,level))]);
    texture.needsUpdate=true;
    return texture;
  }
  const base=configure(rgba(initial,0),0);
  const sample={value:base};
  let revision=0,disposed=false;
  async function load(level) {
    const tier=Math.min(2,Math.max(0,level));
    if(stadium&&tier===2) {
      try {
        const texture=await window.PodmuchGraphics.compressedVenue(renderer,paths);
        if(texture)return texture;
      } catch(error) {console.warn('KTX2: używam tekstur RGBA',error);}
    }
    return rgba(await window.SkokiBoot.unpack(paths[name][tier]),tier);
  }
  async function setProfile(level) {
    const request=++revision;
    try {
      const next=level?configure(await load(level),level):base;
      if(disposed||request!==revision) {
        if(next!==base)next.dispose();
        return;
      }
      const previous=sample.value;
      sample.value=next;
      if(previous!==base)previous.dispose();
      if(previous!==next)refresh();
    } catch(error) {console.warn('Pozostaje bieżąca jakość tekstur',error);}
  }
  return {sample,setProfile,dispose(){
    disposed=true;
    if(sample.value!==base)sample.value.dispose();
    base.dispose();
  }};
}
