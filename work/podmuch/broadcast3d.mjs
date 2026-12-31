import {TemporalPass} from './temporal3d.mjs';
import {DepthTexture,HalfFloatType,Matrix4,UnsignedIntType,Vector2,Vector3,Vector4,WebGLRenderTarget} from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {SMAAPass} from 'three/addons/postprocessing/SMAAPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';

// Integrate cosine-weighted visibility between the two depth horizons of
// each slice (Jimenez et al., Practical Realtime Strategies for Accurate
// Indirect Occlusion). Radius and falloff are expressed in game metres.
const halfResSSR={
  name:'SkiHalfResSSR',
  uniforms:{tDiffuse:{value:null},tDepth:{value:null},inverseProjection:{value:new Matrix4()},projection:{value:new Matrix4()},
    size:{value:new Vector2()},ssrNight:{value:0},reversedDepth:{value:false}},
  vertexShader:`
    varying vec2 coords;
    void main() {
      coords=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }`,
  fragmentShader:`
    varying vec2 coords;
    uniform sampler2D tDiffuse,tDepth;
    uniform mat4 inverseProjection,projection;
    uniform vec2 size;
    uniform float ssrNight;
    uniform bool reversedDepth;
    vec3 surface(vec2 uv) {
      float z=texture2D(tDepth,uv).r;
      vec4 p=inverseProjection*vec4(uv*2.-1.,reversedDepth?z:z*2.-1.,1.);
      return p.xyz/p.w;
    }
    vec3 slopeAt(vec3 p,vec2 offset) {
      vec3 a=p-surface(coords-offset);
      vec3 b=surface(coords+offset)-p;
      return abs(a.z)<abs(b.z)?a:b;
    }
    void main() {
      vec3 p=surface(coords);
      if(-p.z>=90.) { gl_FragColor=vec4(0.0); return; }
      vec3 dx=slopeAt(p,vec2(1./size.x,0.));
      vec3 dy=slopeAt(p,vec2(0.,1./size.y));
      vec3 area=cross(dx,dy);
      if(dot(area,area)<=1e-15) { gl_FragColor=vec4(0.0); return; }
      vec3 n=normalize(area);
      vec3 color=texture2D(tDiffuse,coords).rgb;
      float brightness=max(color.r,max(color.g,color.b));
      vec3 viewDir=normalize(p);
      float ndv=max(0.,dot(-viewDir,n));
      float fresnel=pow(1.-ndv,2.8);
      float glossHint=smoothstep(.12,.52,fresnel)*(1.-smoothstep(1.9,3.4,brightness));
      float ssrMask=glossHint*(1.-smoothstep(32.,90.,-p.z));
      if(ssrMask<=.02) { gl_FragColor=vec4(0.0); return; }
      vec3 refl=reflect(viewDir,n);
      if(refl.z>=.18) { gl_FragColor=vec4(0.0); return; }
      float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      float hit=0.0;
      vec2 hitUv=coords;
      float prevT=0.0,currT=0.0;
      for(int k=1;k<=12;k++) {
        float fk=float(k)+dither*.75;
        currT=.22*fk+.045*fk*fk;
        vec3 ray=p+n*.04+refl*currT;
        vec4 clip=projection*vec4(ray,1.0);
        if(clip.w<=0.0) break;
        vec2 ruv=clip.xy/clip.w*.5+.5;
        if(any(greaterThan(abs(ruv-.5),vec2(.495)))) break;
        vec3 scenePos=surface(ruv);
        float diff=scenePos.z-ray.z;
        if(diff>.015&&diff<.65+currT*.35) {
          float lo=prevT,hi=currT;
          vec2 bestUv=ruv;
          for(int b=0;b<3;b++) {
            float mid=(lo+hi)*.5;
            vec3 mRay=p+n*.04+refl*mid;
            vec4 mClip=projection*vec4(mRay,1.0);
            vec2 mUv=mClip.xy/mClip.w*.5+.5;
            float mDiff=surface(mUv).z-mRay.z;
            if(mDiff>.01) {hi=mid;bestUv=mUv;} else lo=mid;
          }
          hit=1.0;
          hitUv=bestUv;
          break;
        }
        prevT=currT;
      }
      if(hit<=.5) { gl_FragColor=vec4(0.0); return; }
      vec2 edgeFade=smoothstep(vec2(0.),vec2(.09),min(hitUv,1.-hitUv));
      vec3 reflCol=texture2D(tDiffuse,hitUv).rgb;
      float nightPop=1.+ssrNight*.35*smoothstep(.55,1.6,max(reflCol.r,max(reflCol.g,reflCol.b)));
      float fade=clamp(edgeFade.x*edgeFade.y*ssrMask*.32*nightPop,0.,.42);
      gl_FragColor=vec4(reflCol,fade);
    }`
};

const gtao={
  name:'SkiGTAO',
  uniforms:{tDiffuse:{value:null},tDepth:{value:null},tSSR:{value:null},inverseProjection:{value:new Matrix4()},projection:{value:new Matrix4()},cameraWorld:{value:new Matrix4()},
    sunScreen:{value:new Vector3()},sunView:{value:new Vector3(0,1,0)},fogHue:{value:new Vector3(.66,.78,.94)},size:{value:new Vector2()},focalPixels:{value:0},fogDensity:{value:0},dofFocus:{value:0},packDepth:{value:false},pcUltra:{value:false},gtaoSlices:{value:3},ssrNight:{value:0},reversedDepth:{value:false}},
  vertexShader:`
    varying vec2 coords;
    void main() {
      coords=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }`,
  fragmentShader:`
    varying vec2 coords;
    uniform sampler2D tDiffuse,tDepth,tSSR;
    uniform mat4 inverseProjection,projection,cameraWorld;
    uniform vec2 size;
    uniform float focalPixels,ssrNight,fogDensity,dofFocus;
    uniform int gtaoSlices;
    uniform vec3 sunScreen,sunView,fogHue;
    uniform bool packDepth,pcUltra,reversedDepth;
    const float halfPi=1.570796327;

    vec3 surface(vec2 uv) {
      float z=texture2D(tDepth,uv).r;
      vec4 p=inverseProjection*vec4(uv*2.-1.,reversedDepth?z:z*2.-1.,1.);
      return p.xyz/p.w;
    }
    float isSky(vec2 uv) {
      float z=texture2D(tDepth,uv).r;
      return reversedDepth?step(z,1e-6):step(.9999999,z);
    }

    // Use the nearest depth difference at silhouettes, where a quad
    // derivative can cross from the athlete onto the slope behind.
    vec3 slopeAt(vec3 p,vec2 offset) {
      vec3 a=p-surface(coords-offset);
      vec3 b=surface(coords+offset)-p;
      return abs(a.z)<abs(b.z)?a:b;
    }

    float horizon(vec3 p,vec3 eyeDir,vec2 direction,float radius,float baseline) {
      float peak=baseline;
      for(int k=1;k<=3;k++){
        float fraction=float(k)/3.;
        vec2 shift=round(direction*mix(1.,radius,fraction*fraction));
        vec2 uv=coords+shift/size;
        if(any(greaterThan(abs(uv-.5),vec2(.5))))continue;
        vec3 delta=surface(uv)-p;
        float len=max(.001,length(delta));
        float cosAngle=(dot(delta,eyeDir)-.008)/len;
        float weight=1.-smoothstep(.2,1.25,len);
        peak=max(peak,mix(baseline,cosAngle,weight));
      }
      return acos(clamp(peak,-1.,1.));
    }
    float visibilityIntegral(float angle,float n) {
      return .25*(cos(n)-cos(2.*angle-n)+2.*angle*sin(n));
    }
    float occlusion(vec3 p,vec3 normal){
      vec3 eyeDir=normalize(-p);
      float radius=clamp(focalPixels*1.02/max(-p.z,1.),3.,31.);
      // Interleave slice orientations so individual taps do not leave rings.
      float rotation=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      float visible=0.,open=0.;
      float sliceStep=3.14159265/float(gtaoSlices);
      for(int i=0;i<3;i++){
        if(i>=gtaoSlices) break;
        float angle=(float(i)+rotation)*sliceStep;
        vec2 dir=vec2(cos(angle),sin(angle));
        vec3 axis=normalize(cross(eyeDir,vec3(dir,0.)));
        vec3 tangent=cross(axis,eyeDir);
        vec2 projected=vec2(dot(normal,tangent),max(.001,dot(normal,eyeDir)));
        float weight=length(projected);
        float n=atan(projected.x,projected.y);
        float right=horizon(p,eyeDir,dir,radius,cos(halfPi+n));
        float left=horizon(p,eyeDir,-dir,radius,cos(halfPi-n));
        visible+=weight*(visibilityIntegral(right,n)+visibilityIntegral(-left,n));
        open+=weight*(visibilityIntegral(halfPi+n,n)+visibilityIntegral(n-halfPi,n));
      }
      return clamp(1.-visible/max(.001,open),0.,.72)*(1.-smoothstep(42.,94.,-p.z));
    }
    // Short 4-step screen-space raymarch toward the main light locks skis, boots, fences,
    // and spectators crisply onto surfaces without floating.
    float contactShadow(vec3 p,vec3 n,float jitter) {
      float ndl=dot(n,sunView);
      if(ndl<.06||-p.z>42.) return 0.0;
      float occ=0.0;
      for(int k=1;k<=4;k++) {
        float dist=(float(k)-.35+.55*jitter)*.115;
        vec3 sampleP=p+sunView*dist+n*.012;
        vec4 clip=projection*vec4(sampleP,1.0);
        if(clip.w<=0.0) break;
        vec2 uv=clip.xy/clip.w*.5+.5;
        if(any(greaterThan(abs(uv-.5),vec2(.495)))) break;
        vec3 sceneP=surface(uv);
        float diff=sceneP.z-sampleP.z;
        if(diff>.014&&diff<.22) {
          occ=max(occ,(1.-smoothstep(.09,.22,diff))*(1.-float(k-1)*.18));
        }
      }
      return occ*smoothstep(.06,.24,ndl)*(1.-smoothstep(22.,42.,-p.z));
    }
    void main() {
      vec3 p=surface(coords);
      vec3 color=texture2D(tDiffuse,coords).rgb;
      // Subtle telephoto optical DoF on far background exclusively during directed TV replays.
      if(dofFocus>1.0&&-p.z>dofFocus*1.45) {
        float coc=clamp((-p.z-dofFocus*1.45)/max(14.0,dofFocus*2.4),0.0,1.0);
        if(coc>.02) {
          vec2 dofStep=(coc*(pcUltra?4.2:2.8))/size;
          vec3 acc=color;
          float wSum=1.0;
          for(int i=0;i<6;i++) {
            float fi=float(i);
            float ang=fi*2.3999632+.35;
            float ring=.48+.52*(fi/5.0);
            vec2 tuv=coords+vec2(cos(ang),sin(ang))*dofStep*ring;
            if(any(greaterThan(abs(tuv-.5),vec2(.498)))) continue;
            float tz=-surface(tuv).z;
            float bgMask=smoothstep(dofFocus*1.20,dofFocus*1.55,tz);
            if(bgMask>.01) {
              vec3 tc=texture2D(tDiffuse,tuv).rgb;
              float lum=dot(tc,vec3(.2126,.7152,.0722));
              float specW=bgMask*(1.0+.22*smoothstep(.85,2.2,lum));
              acc+=tc*specW;
              wSum+=specW;
            }
          }
          color=mix(color,acc/wSum,smoothstep(.02,.85,coc)*.76);
        }
      }
      if(-p.z<94.) {
        vec3 dx=slopeAt(p,vec2(1./size.x,0.));
        vec3 dy=slopeAt(p,vec2(0.,1./size.y));
        vec3 area=cross(dx,dy);
        if(dot(area,area)>1e-15){
          vec3 n=normalize(area);
          float brightness=max(color.r,max(color.g,color.b));
          float diffuse=1.-smoothstep(.65,2.4,brightness);
          float occ=occlusion(p,n);
          float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
          float cShad=contactShadow(p,n,dither);
          vec3 shadowTint=mix(vec3(.82,.90,1.06),vec3(.78,.86,1.02),ssrNight);
          color*=mix(vec3(1.),shadowTint*(1.-.52*diffuse*occ),clamp(occ,0.,1.));
          color*=mix(vec3(1.),shadowTint*.64,cShad*.46*diffuse);
          if(pcUltra) {
            // Subtle SSGI snow bounce: nearby bright surfaces tint facing shadow creases.
            vec3 bounce=vec3(0.0);
            vec2 off=(focalPixels*.55/max(-p.z,1.))/size;
            for(int i=0;i<3;i++) {
              float ang=float(i)*2.0943951+.5;
              vec2 suv=coords+vec2(cos(ang),sin(ang))*off;
              if(any(greaterThan(abs(suv-.5),vec2(.5)))) continue;
              vec3 sc=texture2D(tDiffuse,suv).rgb;
              float lum=dot(sc,vec3(.2126,.7152,.0722));
              bounce+=sc*smoothstep(.38,1.25,lum);
            }
            vec3 bounceTint=mix(vec3(.88,.95,1.08),vec3(.82,.88,1.02),ssrNight);
            color+=bounce*bounceTint*occ*diffuse*.058;
            // Composite precomputed half-resolution SSR with hardware bilinear filtering (75% fewer raymarch fragments).
            vec4 ssr=texture2D(tSSR,coords);
            if(ssr.a>.004) color=mix(color,ssr.rgb,clamp(ssr.a,0.,.42));
          }
        }
      }
      // Subtle layered valley height fog (aerial perspective pooling in the lower valley bowl).
      if(fogDensity>.001&&-p.z>58.&&isSky(coords)<.5) {
        vec4 wp=cameraWorld*vec4(p,1.0);
        float heightFade=1.-smoothstep(-48.,18.,wp.y);
        float distFade=1.-exp(-max(0.,-p.z-58.)*fogDensity);
        float vFog=clamp(heightFade*distFade,0.,.42);
        color=mix(color,fogHue,vFog);
      }
      // Physical sun glare, depth-occluded crepuscular rays, anamorphic streak & 3-element optical multi-ghost.
      if(sunScreen.z>0.&&-p.z>8.) {
        vec2 offset=(coords-sunScreen.xy)*size/focalPixels;
        float distanceFromSun=length(offset);
        float source=isSky(sunScreen.xy);
        if(source>.5&&distanceFromSun<.72) {
          float openSky=0.;
          for(int i=0;i<6;i++) {
            vec2 uv=mix(coords,sunScreen.xy,(float(i)+.5)/6.);
            openSky+=isSky(uv);
          }
          float angle=atan(offset.x,max(.001,-offset.y));
          float fan=.6+.23*cos(angle*17.)+.17*sin(angle*29.);
          float haze=openSky/6.*fan*smoothstep(10.,85.,-p.z)*smoothstep(.0,.08,-offset.y);
          float flare=.115*exp(-distanceFromSun*6.0)+.036*exp(-distanceFromSun*2.3);
          float anam=exp(-abs(offset.x)*3.4)*exp(-abs(offset.y)*42.)*.14;
          vec3 glareHue=mix(vec3(1.,.93,.82),vec3(1.,.63,.27),clamp(sunScreen.z,0.,1.));
          color+=glareHue*source*sunScreen.z*(haze*.24+flare+anam)
            *(1.-smoothstep(.16,.72,distanceFromSun));
        }
        // 3 internal optical lens ghosts along the sun -> screen-center axis.
        if(source>.5&&sunScreen.z>.20) {
          vec2 axis=vec2(.5)-sunScreen.xy;
          for(int g=0;g<3;g++) {
            float gScale=g==0?.62:g==1?1.35:1.92;
            float gRad=g==0?.055:g==1?.11:.042;
            vec2 gPos=sunScreen.xy+axis*gScale;
            float gDist=length((coords-gPos)*size/focalPixels);
            if(gDist<gRad*1.3) {
              float ring=smoothstep(gRad*.42,gRad*.82,gDist)*(1.-smoothstep(gRad*.82,gRad*1.25,gDist));
              float core=exp(-gDist*gDist/(gRad*gRad*.18));
              vec3 gTint=g==0?vec3(1.0,.84,.62):g==1?vec3(.68,.88,1.0):vec3(.78,.68,1.0);
              color+=gTint*sunScreen.z*(ring*.028+core*.020);
            }
          }
        }
      }
      gl_FragColor=vec4(color,packDepth?-p.z:1.);
    }`
};

class GTAOPass extends ShaderPass {
  constructor() {
    super(gtao);
    this.material.depthTest=false;
    this.material.depthWrite=false;
    this.ssrTarget=new WebGLRenderTarget(32,32,{type:HalfFloatType,depthBuffer:false});
    this.ssrPass=new ShaderPass(halfResSSR);
    this.ssrPass.material.depthTest=false;
    this.ssrPass.material.depthWrite=false;
    this.ssrPass.renderToScreen=false;
    this.uniforms.tSSR.value=this.ssrTarget.texture;
  }
  setSize(width,height) {
    this.uniforms.size.value.set(width,height);
    const hw=Math.max(32,Math.round(width*.5)),hh=Math.max(32,Math.round(height*.5));
    this.ssrTarget.setSize(hw,hh);
    this.ssrPass.uniforms.size.value.set(hw,hh);
  }
  render(renderer,writeBuffer,readBuffer) {
    this.uniforms.tDepth.value=readBuffer.depthTexture;
    if(this.uniforms.pcUltra.value) {
      const su=this.ssrPass.uniforms;
      su.tDiffuse.value=readBuffer.texture;
      su.tDepth.value=readBuffer.depthTexture;
      su.inverseProjection.value.copy(this.uniforms.inverseProjection.value);
      su.projection.value.copy(this.uniforms.projection.value);
      su.ssrNight.value=this.uniforms.ssrNight.value;
      su.reversedDepth.value=this.uniforms.reversedDepth.value;
      this.ssrPass.render(renderer,this.ssrTarget,readBuffer);
    }
    super.render(renderer,writeBuffer,readBuffer);
  }
  dispose() {
    this.ssrTarget.dispose();
    this.ssrPass.dispose();
    super.dispose();
  }
}

const fullscreenVertex=`
  varying vec2 coords;
  void main() {coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;

class SelectiveBloom extends ShaderPass {
  constructor(camera,sources) {
    super({uniforms:{tDiffuse:{value:null},tGlow:{value:null}},vertexShader:fullscreenVertex,fragmentShader:`
      varying vec2 coords;
      uniform sampler2D tDiffuse,tGlow;
      void main() {
        vec4 scene=texture2D(tDiffuse,coords);
        gl_FragColor=vec4(scene.rgb+.46*texture2D(tGlow,coords).rgb,scene.a);
      }
    `});
    this.material.depthTest=false;
    this.material.depthWrite=false;
    this.camera=camera;
    this.sources=sources;
    this.point=new Vector3();
    this.projected=Array.from({length:sources.length+1},()=>new Vector4());
    this.mask=new WebGLRenderTarget(32,32,{type:HalfFloatType,depthBuffer:false});
    this.glow=new UnrealBloomPass(new Vector2(32,32),.58,.35,.33);
    this.emission=new ShaderPass({uniforms:{tDepth:{value:null},tScene:{value:null},
      size:{value:new Vector2()},clipPlanes:{value:new Vector2(camera.near,camera.far)},
      points:{value:this.projected},tints:{value:sources.map(source=>source.color)},dayMode:{value:0}},vertexShader:fullscreenVertex,fragmentShader:`
      varying vec2 coords;
      uniform sampler2D tDepth,tScene;
      uniform vec2 size,clipPlanes;
      uniform float dayMode;
      uniform vec4 points[${sources.length+1}];
      uniform vec3 tints[${sources.length}];
      float depthAt(vec2 uv) {
        float n=clipPlanes.x,f=clipPlanes.y;
        return n*f/(f+(n-f)*texture2D(tDepth,uv).r);
      }
      float core(vec4 source) {
        vec2 d=(coords-source.xy)*size/max(.1,source.w);
        return 1.0-smoothstep(.06,1.0,dot(d,d));
      }
      float streak(vec4 source) {
        vec2 d=(coords-source.xy)*size/max(.1,source.w);
        return exp(-abs(d.x)*.26)*exp(-abs(d.y)*2.8);
      }
      float starburst(vec4 source) {
        vec2 d=(coords-source.xy)*size/max(.1,source.w);
        float r=length(d);
        if(r>5.5) return 0.0;
        float ang=atan(d.y,d.x);
        float rays=pow(max(0.0,cos(ang*3.0)*cos(ang*3.0)),10.0);
        return rays*exp(-r*.78)*.26;
      }
      void main() {
        vec3 light=vec3(0.0);
        if(dayMode>.5) {
          // High-threshold daytime HDR bloom on crisp sun glints (skis, ice groove, visor).
          vec3 sceneCol=texture2D(tScene,coords).rgb;
          float lum=dot(sceneCol,vec3(.2126,.7152,.0722));
          float knee=smoothstep(1.18,2.15,lum);
          light+=sceneCol*knee*.52;
        } else {
          float surface=depthAt(coords);
          for(int i=0;i<${sources.length};i++) {
            vec4 source=points[i];
            if(source.w>0.0&&source.z<=surface+.46) {
              float c=core(source);
              float anam=streak(source)*.16;
              float star=starburst(source);
              light+=tints[i]*(3.5*c+(anam+star)*vec3(.82,.92,1.08));
            }
          }
          vec4 lens=points[${sources.length}];
          float glint=lens.w>0.0&&lens.z<=surface+.12?core(lens):0.0;
          if(glint>0.0) {
            vec3 reflection=texture2D(tScene,coords).rgb;
            float luminance=dot(reflection,vec3(.2126,.7152,.0722));
            light+=reflection*glint*smoothstep(.51,1.4,luminance)*.75;
          }
        }
        gl_FragColor=vec4(light,1.0);
      }
    `});
    this.emission.material.depthTest=false;
    this.emission.material.depthWrite=false;
    this.emission.uniforms.points.value=this.projected;
  }
  setSize(width,height) {
    const scale=this.resolutionScale??.52;
    const w=Math.max(32,Math.round(width*scale)),h=Math.max(32,Math.round(height*scale));
    this.mask.setSize(w,h);
    this.glow.setSize(w,h);
    this.emission.uniforms.size.value.set(w,h);
  }
  project(position,radius,output) {
    const {camera,point,mask}=this;
    const depth=-point.copy(position).applyMatrix4(camera.matrixWorldInverse).z;
    if(depth<=camera.near) {output.set(0,0,0,0);return;}
    point.applyMatrix4(camera.projectionMatrix);
    const focal=mask.height*.5*camera.projectionMatrix.elements[5];
    output.set(point.x*.5+.5,point.y*.5+.5,depth,Math.max(.85,focal*radius/depth));
  }
  hasVisibleSource() {
    this.sources.forEach(({position,radius},i)=>this.project(position,radius,this.projected[i]));
    const lens=this.projected.at(-1);
    if(this.visor)this.project(this.visor,.095,lens);
    else lens.set(0,0,0,0);
    return this.projected.some(({x,y,w})=>{
      if(!w)return false;
      const dx=w/this.mask.width,dy=w/this.mask.height;
      return x>=-dx&&x<=1+dx&&y>=-dy&&y<=1+dy;
    });
  }
  render(renderer,writeBuffer,readBuffer) {
    const {emission,glow,mask}=this;
    emission.uniforms.tDepth.value=this.sceneTarget.depthTexture;
    emission.uniforms.tScene.value=this.sceneTarget.texture;
    emission.render(renderer,mask,null);
    glow.render(renderer,null,mask,0,false);
    this.uniforms.tGlow.value=mask.texture;
    super.render(renderer,writeBuffer,readBuffer);
  }
  dispose() {
    this.mask.dispose();
    this.glow.dispose();
    this.emission.dispose();
    super.dispose();
  }
}

export function makeBroadcastEffects(renderer,scene,camera,sources) {
  const target=new WebGLRenderTarget(1,1,{type:HalfFloatType,depthTexture:new DepthTexture(1,1,UnsignedIntType)});
  const composer=new EffectComposer(renderer,target);
  const contact=new GTAOPass();
  const bloom=new SelectiveBloom(camera,sources);
  const antialias=new SMAAPass();
  // Resolve low-contrast edges of the skis against bright snow.
  antialias._materialEdges.defines.SMAA_THRESHOLD='0.075';
  const grade=new ShaderPass({
    uniforms:{
      tDiffuse:{value:null},
      shadowTint:{value:new Vector3(.95,.98,1.04)},
      highTint:{value:new Vector3(1.03,1.0,.96)},
      speedGlow:{value:0},
      lensDrops:{value:0},
      gradeTime:{value:0},
      aspect:{value:1.6}
    },
    vertexShader:fullscreenVertex,
    fragmentShader:`
      varying vec2 coords;
      uniform sampler2D tDiffuse;
      uniform vec3 shadowTint,highTint;
      uniform float speedGlow,lensDrops,gradeTime,aspect;
      float lensCrystal(vec2 uv,vec2 center,float radius,float seed){
        vec2 d=(uv-center)*vec2(aspect,1.0);
        float dist=length(d)/radius;
        if(dist>1.0)return 0.0;
        float rim=smoothstep(.45,.92,dist)*(1.0-smoothstep(.92,1.0,dist));
        float glint=exp(-dot(d-vec2(-.28,.30)*radius,d-vec2(-.28,.30)*radius)/(radius*radius*.09));
        float shimmer=.78+.22*sin(gradeTime*2.6+seed);
        return (rim*.34+glint*.68)*shimmer;
      }
      void main() {
        vec4 tex=texture2D(tDiffuse,coords);
        vec3 col=max(vec3(0.0),tex.rgb);
        if(speedGlow>.02) {
          // Subtle edge-only radial chromatic aberration at high speed (keeps center jumper razor sharp).
          vec2 off=coords-.5;
          float edgeMask=smoothstep(.28,.68,length(off));
          vec2 ca=off*edgeMask*speedGlow*.0032;
          col.r=max(0.0,texture2D(tDiffuse,coords+ca).r);
          col.b=max(0.0,texture2D(tDiffuse,coords-ca).b);
        }
        float luma=dot(col,vec3(.2126,.7152,.0722));
        col*=mix(shadowTint,highTint,smoothstep(.18,.86,luma));
        // Clean winter TV contrast S-curve (zero grain).
        col=mix(col,col*col*(3.0-2.0*clamp(col,0.0,1.0)),.08);
        if(speedGlow>.002){
          vec2 off=coords-.5;
          float r=length(off);
          float edge=smoothstep(.32,.66,r);
          if(edge>.001){
            float ang=atan(off.y,off.x);
            float ray=pow(max(0.0,sin(ang*26.0+gradeTime*5.5)*.5+.5),5.0);
            float fine=pow(max(0.0,sin(ang*44.0-gradeTime*8.2+1.7)*.5+.5),7.0);
            float streak=(ray*.58+fine*.42)*edge*speedGlow;
            col+=vec3(.78,.91,1.0)*streak*.16;
          }
        }
        if(lensDrops>.002){
          float drop=0.0;
          drop+=lensCrystal(coords,vec2(.07,.89),.016,1.1);
          drop+=lensCrystal(coords,vec2(.92,.85),.019,2.4);
          drop+=lensCrystal(coords,vec2(.05,.15),.015,3.7);
          drop+=lensCrystal(coords,vec2(.94,.18),.017,5.2);
          drop+=lensCrystal(coords,vec2(.12,.80),.011,6.5);
          if(drop>.001){
            col=mix(col,col*1.12+vec3(.86,.95,1.0)*.24,clamp(drop*lensDrops,0.0,.42));
          }
        }
        col=col/(1.0+col*.09);
        gl_FragColor=vec4(max(vec3(0.0),col),tex.a);
      }`
  });
  const output=new OutputPass();
  const scenePass=new RenderPass(scene,camera);
  const temporal=new TemporalPass();
  const passes=[scenePass,contact,bloom,temporal,antialias,grade,output];
  const dofTarget=new Vector3();
  // Keep the bloom pyramid valid before the first resize, including on 1×1 canvases.
  composer.setPixelRatio(1);
  composer.setSize(32,32);
  for(const pass of passes) composer.addPass(pass);
  let scaledWidth=0,scaledHeight=0;
  return {prepareNight(){
    // Exercise the real bloom passes at the initial 32×32 size, offscreen.
    const enabled=passes.map(pass=>pass.enabled),renderToScreen=composer.renderToScreen;
    const target=renderer.getRenderTarget();
    try {
      composer.renderToScreen=false;
      for(const pass of passes)pass.enabled=pass===bloom;
      bloom.sceneTarget=composer.readBuffer;
      composer.render(0);
    } finally {
      passes.forEach((pass,index)=>{pass.enabled=enabled[index];});
      composer.renderToScreen=renderToScreen;
      renderer.setRenderTarget(target);
    }
  },render(view,height,quality,night,visor,reducedEffects,frame={}){
    const w=Math.max(32,renderer.domElement.width);
    const h=Math.max(32,renderer.domElement.height);
    const bloomScale=reducedEffects?.22:quality===3?.52:quality===2?.46:.30;
    if(w!==scaledWidth||h!==scaledHeight) {
      bloom.resolutionScale=bloomScale;
      scaledWidth=w;scaledHeight=h;
      composer.setSize(w,h);
    } else if(bloom.resolutionScale!==bloomScale) {
      bloom.resolutionScale=bloomScale;
      bloom.setSize(w,h);
    }
    contact.enabled=quality>=2&&!reducedEffects;
    if(contact.enabled&&w*h<=4200000&&frame.actor&&!frame.still) {
      temporal.begin(camera,frame);
    } else {
      temporal.enabled=false;
      temporal.lastTime=-Infinity;
    }
    if(contact.enabled) {
      const source=contact.uniforms.sunScreen.value;
      source.set(0,0,0);
      if(frame.sun) {
        contact.uniforms.sunView.value.copy(frame.sun).transformDirection(camera.matrixWorldInverse).normalize();
      }
      if(frame.sun&&frame.weather!=='fog'&&(frame.day==='dawn'||frame.day==='sunset'||(frame.day==='day'&&frame.weather==='clear'))) {
        const dayBoost=frame.day==='day'?.56:1.0;
        const weatherScale=(frame.weather==='clear'?1:frame.weather==='overcast'?.5:.38)*dayBoost;
        source.copy(frame.sun).transformDirection(camera.matrixWorldInverse);
        if(source.z<-.1) {
          source.applyMatrix4(camera.projectionMatrix);
          const edge=Math.max(Math.abs(source.x),Math.abs(source.y));
          source.set(.5+.5*source.x,.5+.5*source.y,Math.min(1,Math.max(0,(1-edge)*8))*weatherScale);
        } else source.z=0;
      }
      contact.uniforms.packDepth.value=temporal.enabled;
      contact.uniforms.inverseProjection.value.copy(camera.projectionMatrixInverse);
      contact.uniforms.projection.value.copy(camera.projectionMatrix);
      contact.uniforms.cameraWorld.value.copy(camera.matrixWorld);
      const dusk=frame.day==='dawn'||frame.day==='sunset';
      contact.uniforms.fogDensity.value=night?.0014:dusk?.0022:frame.weather==='overcast'?.0020:.0013;
      if(night) contact.uniforms.fogHue.value.set(.08,.13,.22);
      else if(dusk) contact.uniforms.fogHue.value.set(.86,.68,.58);
      else contact.uniforms.fogHue.value.set(.68,.80,.94);
      contact.uniforms.pcUltra.value=quality===3;
      contact.uniforms.gtaoSlices.value=quality===3?3:2;
      contact.uniforms.ssrNight.value=night?1:0;
      contact.uniforms.reversedDepth.value=Boolean(renderer.capabilities.reversedDepthBuffer);
      contact.uniforms.focalPixels.value=view.focal*h/height;
      if(frame.replayDirected&&!frame.still&&frame.actor&&!frame.actor.hidden) {
        const focusDepth=-dofTarget.set(frame.actor.x,frame.actor.y+.85,frame.actor.z??0).applyMatrix4(camera.matrixWorldInverse).z;
        contact.uniforms.dofFocus.value=focusDepth>2.5?focusDepth:0;
      } else contact.uniforms.dofFocus.value=0;
    }
    grade.enabled=!reducedEffects;
    if(grade.enabled) {
      const dusk=frame.day==='dawn'||frame.day==='sunset';
      if(night) {
        grade.uniforms.shadowTint.value.set(.92,.96,1.06);
        grade.uniforms.highTint.value.set(1.01,1.01,1.03);
      } else if(dusk) {
        grade.uniforms.shadowTint.value.set(.94,.95,1.05);
        grade.uniforms.highTint.value.set(1.06,1.00,.93);
      } else {
        grade.uniforms.shadowTint.value.set(.96,.99,1.04);
        grade.uniforms.highTint.value.set(1.03,1.01,.97);
      }
      const actor=frame.actor;
      const speed=actor?.v??0;
      const fastPhase=actor&&(actor.state==='inrun'||actor.state==='flight')&&!actor.ceremony&&!actor.outfitPreview&&!frame.still;
      const behindCam=frame.viewId===0||frame.viewId===8||frame.viewId===9;
      const rawSpeed=fastPhase?Math.min(1,Math.max(0,(speed-24.2)/6.2)):0;
      grade.uniforms.speedGlow.value=rawSpeed*(behindCam?1.0:.62);
      const outAge=actor?.outStart!==undefined?actor.tick-actor.outStart:-1;
      const sprayDrops=(outAge>=0&&outAge<2.4&&!actor?.ceremony)?Math.min(1,outAge/.15)*(1-Math.max(0,(outAge-1.1)/1.3)):0;
      const snowDrops=frame.weather==='snow'?.65:0;
      grade.uniforms.lensDrops.value=Math.max(snowDrops,sprayDrops*.9)*(quality===3?1.0:.78);
      grade.uniforms.gradeTime.value=frame.time??0;
      grade.uniforms.aspect.value=w/Math.max(1,h);
    }
    bloom.visor=visor;
    const dayBloom=quality>=2&&!reducedEffects&&!night&&frame.weather!=='fog';
    bloom.emission.uniforms.dayMode.value=dayBloom?1:0;
    bloom.enabled=(Boolean(night)&&bloom.hasVisibleSource())||dayBloom;
    bloom.sceneTarget=composer.readBuffer;
    bloom.glow.strength=dayBloom?(quality===3?.34:.28):(quality===3?.54:quality===2?.49:.38);
    try {
      composer.render();
    } finally {
      temporal.restore(camera);
    }
  },dispose(){
    for(const pass of passes) pass.dispose();
    composer.dispose();
  }};
}
