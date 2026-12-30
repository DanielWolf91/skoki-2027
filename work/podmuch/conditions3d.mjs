import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, ConeGeometry, DataTexture, DoubleSide,
  FogExp2, LineSegments, LinearFilter, Mesh, Points, RGBAFormat, ShaderMaterial, SpotLight, Sprite, SpriteMaterial, Vector3, Vector4
} from 'three';

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};

const times={
  dawn:{sun:[1,.086,-.25],horizon:[.86,.42,.24],zenith:[.042,.15,.36],low:[.19,.24,.40],
    cloud:[1.0,.54,.36],glare:[1,.43,.17],fog:0xc2b2b8,ambient:0xaec3f0,ground:0x6e7c9c,
    direct:0xffbc7e,key:2.62,hemi:1.18,fill:.40,exposure:1.09,disc:3.6,night:0},
  day:{sun:[-.48,.80,-.33],horizon:[.35,.58,.85],zenith:[.028,.175,.48],low:[.21,.33,.47],
    cloud:[.97,1.02,1.08],glare:[.72,.50,.31],fog:0xa5c6de,ambient:0xc0deff,ground:0x748aa3,
    direct:0xfff1dc,key:3.22,hemi:1.48,fill:.33,exposure:1.03,disc:5.2,night:0},
  sunset:{sun:[1,.078,.28],horizon:[.94,.33,.18],zenith:[.055,.10,.31],low:[.22,.19,.30],
    cloud:[1,.50,.34],glare:[1,.33,.14],fog:0xc7a7b0,ambient:0x9eb2e2,ground:0x726e8a,
    direct:0xffa364,key:2.90,hemi:1.08,fill:.42,exposure:1.14,disc:4.3,night:0},
  night:{sun:[1,.076,-.19],horizon:[.018,.042,.096],zenith:[.002,.008,.034],low:[.009,.018,.041],
    cloud:[.022,.042,.085],glare:[.048,.082,.16],fog:0x1c2f4d,ambient:0x9eb8e6,ground:0x445875,
    direct:0xb4cbff,key:.58,hemi:.56,fill:.26,exposure:1.16,disc:1.42,night:1}
};
const weather={
  clear:{cover:.16,fog:.00113,haze:0,key:1,diffuse:0},
  overcast:{cover:.84,fog:.00182,haze:.24,key:.42,diffuse:.30},
  snow:{cover:.92,fog:.0052,haze:.61,key:.32,diffuse:.33},
  fog:{cover:.72,fog:.0145,haze:.81,key:.35,diffuse:.24}
};

function glowTexture() {
  const size=64,data=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const dist=Math.hypot(x-(size-1)/2,y-(size-1)/2)/(size/2);
    const alpha=(.50*Math.exp(-dist*dist*36)+.32*Math.exp(-dist*dist*9)+.18*Math.exp(-dist*dist*2.6))*(1-ease(.52,1,dist));
    const i=(y*size+x)*4;
    data.set([255,255,255,Math.round(alpha*255)],i);
  }
  const texture=new DataTexture(data,size,size,RGBAFormat);
  texture.minFilter=texture.magFilter=LinearFilter;
  texture.needsUpdate=true;
  return texture;
}

export function makeConditions(scene,lamps,renderer,sky,reflectedSky,environment) {
  const cameraPoint=new Vector3(),sun=new Vector3(),weatherTint=new Color(),fogHue=new Color();
  let selected='',lastClearMenu=null,current=times.day,currentWeather=weather.clear;
  const lens=glowTexture();
  const beamGeometry=new ConeGeometry(1,1,28,1,false);
  const up=new Vector3(0,1,0),axis=new Vector3();
  const banks=lamps.map(({source,target},index)=>{
    const lamp=new SpotLight(index%2?0xffe2c1:0xd2e6ff,0,index<4?85:113,index===0?.52:.60,.73,1.44);
    lamp.position.fromArray(source);
    lamp.target.position.fromArray(target);
    lamp.visible=false;
    scene.add(lamp,lamp.target);
    const halo=new Sprite(new SpriteMaterial({
      map:lens,color:lamp.color,transparent:true,depthWrite:false,blending:AdditiveBlending,fog:false
    }));
    halo.position.fromArray(source);
    halo.scale.set(2.3,2.3,1);
    halo.visible=false;
    scene.add(halo);
    const bulb=new Sprite(new SpriteMaterial({map:lens,color:0xfff5e9,transparent:true,depthWrite:false,
      blending:AdditiveBlending,toneMapped:false,fog:false}));
    bulb.position.fromArray(source);
    bulb.scale.set(.88,.52,1);
    bulb.visible=false;
    scene.add(bulb);
    const beam=new Mesh(beamGeometry,new ShaderMaterial({
      transparent:true,depthWrite:false,side:DoubleSide,forceSinglePass:true,blending:AdditiveBlending,
      uniforms:{strength:{value:0},tint:{value:lamp.color},mist:{value:0},clock:{value:0}},
      vertexShader:`
        varying vec3 localPos,localEye;
        void main(){
          localPos=position;
          localEye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec3 localPos,localEye;
        uniform float strength,mist,clock;
        uniform vec3 tint;
        void main(){
          // Integrate light scattering along the view ray inside a tapered light volume.
          bool inside=abs(localEye.y)<.5&&length(localEye.xz)<.5-localEye.y;
          if(inside==gl_FrontFacing)discard;
          vec3 ray=localPos-localEye;
          vec3 dir=normalize(ray);
          vec3 start=inside?localEye:localPos;
          float span=inside?length(ray):min(2.,(dir.y>0.?.5-start.y:-.5-start.y)/((abs(dir.y)<.0001)?.0001:dir.y));
          float ds=max(0.,span)*.125;
          float jitter=fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)));
          float forward=pow(max(0.,dot(-dir,normalize(vec3(0.,1.,0.)-localPos))),2.2);
          float mie=.78+.48*forward;
          float density=0.;
          for(int i=0;i<8;i++){
            vec3 p=start+dir*((float(i)+.33+.34*jitter)*ds);
            float h=.5-p.y,r=length(p.xz)/max(.001,h);
            if(r>1.||h>1.)break;
            float drift=sin(17.*p.x+8.*p.z+clock*.45)*sin(21.*p.y-6.*p.z+clock*.31);
            // Soft bell-curve radial edge and ground fade prevent hard cone intersections on snow/stands.
            float radial=pow(1.-smoothstep(.04,.98,r),1.45);
            float endFade=smoothstep(.0,.09,h)*(1.-smoothstep(.48,.96,h));
            float lowMist=1.0+.30*smoothstep(.32,.92,h)*mist;
            density+=radial*endFade*lowMist*(1.+.30*mist*drift)*ds/(.17+h*h*2.6);
          }
          gl_FragColor=vec4(tint*mie,1.-exp(-density*strength*1.18));
          #include <colorspace_fragment>
        }`
    }));
    beam.visible=false;
    scene.add(beam);
    const glow={position:new Vector3(),color:lamp.color,radius:.45};
    return {lamp,halo,bulb,beam,glow};
  });
  function aimBeam({lamp,beam,glow}) {
    axis.subVectors(lamp.position,lamp.target.position);
    const length=Math.min(88,axis.length());
    axis.normalize();
    glow.position.copy(lamp.position).addScaledVector(axis,-.30);
    beam.scale.set(length*.32,length,length*.32);
    beam.quaternion.setFromUnitVectors(up,axis);
    beam.position.copy(lamp.position).addScaledVector(axis,-length/2);
  }
  banks.forEach(aimBeam);
  scene.fog=new FogExp2(0xa7c6db,.00113);
  let adaptedExposure=times.day.exposure,lastAdaptTime=0;
  function apply(selection,key,hemi,fill,time,settings,view,actor,hillId,clearMenu=false) {
    for(const {beam} of banks)beam.material.uniforms.clock.value=time;
    const baseId=selection.day+'-'+selection.weather+'-'+hillId;
    const changed=baseId!==selected;
    const menuChanged=clearMenu!==lastClearMenu;
    // Smooth broadcast auto-exposure (eye adaptation): stops down slightly when facing bright sunlit snow/sun,
    // opens up slightly in shadow/dusk/night valleys to keep snow relief crisp without clipping.
    const dtAdapt=lastAdaptTime?clamp(time-lastAdaptTime,0,.15):.016;
    lastAdaptTime=time;
    const activeTime=times[selection.day]||times.day;
    const activeWeather=weather[selection.weather]||weather.clear;
    const down=Math.max(0,-view.forward[1]);
    const sunDot=Math.max(0,view.forward[0]*sun.x+view.forward[1]*sun.y+view.forward[2]*sun.z);
    let targetExposure=activeTime.exposure;
    if(activeTime.night) {
      const showAge=actor.outStart!==undefined?actor.tick-actor.outStart:-1;
      const showEnv=actor.ceremony?.45:
        ((actor.nightCelebration||actor.hsCelebration)&&showAge>=0&&showAge<5.5)?
          Math.min(1,showAge/.32)*(1-Math.max(0,(showAge-3.6)/1.9)):0;
      targetExposure=activeTime.exposure*(1-.12*down+.045*Number(!!actor.ceremony)+.04*showEnv);
    } else {
      const sunGlare=sunDot*sunDot*(1-activeWeather.cover*.72);
      const snowBounce=down*(1-activeWeather.cover*.45);
      targetExposure=activeTime.exposure*(1-.075*sunGlare-.055*snowBounce+.045*activeWeather.cover);
    }
    if(changed||settings.still) adaptedExposure=targetExposure;
    else adaptedExposure=mix(adaptedExposure,targetExposure,1-Math.exp(-dtAdapt/.58));
    renderer.toneMappingExposure=adaptedExposure;
    if(!changed&&!menuChanged&&!current.night)return;
    selected=baseId;
    lastClearMenu=clearMenu;
    current=activeTime;
    currentWeather=activeWeather;
    if(current.night) {
      // Meter the floodlit snow in the camera direction. A soft shoulder preserves
      // highlights during close-ups. Avoid ray marching off-camera beams under load.
      const rich=settings.quality>0&&(!settings.adaptive||settings.renderScale>=.72);
      const showAge=actor.outStart!==undefined?actor.tick-actor.outStart:-1;
      const showEnv=actor.ceremony?.45:
        ((actor.nightCelebration||actor.hsCelebration)&&showAge>=0&&showAge<5.5)?
          Math.min(1,showAge/.32)*(1-Math.max(0,(showAge-3.6)/1.9)):0;
      for(let i=0;i<banks.length;i++) {
        const bank=banks[i],{beam,halo,bulb,lamp}=bank;
        const d=lamp.position.distanceToSquared(cameraPoint.fromArray(view.eye));
        const wave=showEnv>0?(.5+.5*Math.sin(time*5.4-i*.92)):0;
        const haloSize=(4.2+currentWeather.haze*6.4)*(1+.18*showEnv*wave);
        halo.scale.setScalar(haloSize*(.62+.38*Math.min(1,Math.sqrt(d)/65)));
        halo.material.opacity=(.28+currentWeather.haze*.29+.16*showEnv*wave)*Math.min(1,d/105);
        bulb.material.opacity=.98;
        beam.visible=rich||d<55**2;
        if(bank.baseIntensity!==undefined) {
          lamp.intensity=bank.baseIntensity*(1+showEnv*(wave-.32)*.26);
          beam.material.uniforms.strength.value=bank.baseStrength+showEnv*wave*.22;
        }
      }
    }
    if(!changed) {
      if(menuChanged) {
        const {haze}=currentWeather;
        fogHue.set(current.fog);
        weatherTint.set(current.night?0x354761:0xc2d0db);
        scene.fog.color.copy(fogHue).lerp(weatherTint,clearMenu?Math.min(haze,.35):haze);
        scene.fog.density=clearMenu?Math.min(currentWeather.fog,.00145):currentWeather.fog;
      }
      return;
    }
    // Stable local bearing for each venue, including custom hills and replays.
    let seed=0;
    for(const letter of String(hillId))seed=(Math.imul(seed,31)+letter.charCodeAt(0))>>>0;
    const bearing=((seed%997)/996-.5)*.24;
    sun.fromArray(current.sun).normalize().applyAxisAngle(up,bearing);
    renderer.shadowMap.needsUpdate=true;
    const {cover,haze,diffuse}=currentWeather;
    for(const target of [sky,reflectedSky]) {
      const u=target.material.uniforms;
      u.sun.value.copy(sun);
      for(const name of ['horizon','zenith','low','cloud','glare']) u[name].value.fromArray(current[name]);
      u.cover.value=cover;
      u.night.value=current.night;
      u.disc.value=current.disc*(1-cover*.81);
    }
    key.color.set(current.direct);
    key.intensity=current.key*currentWeather.key;
    key.userData.baseIntensity=key.intensity;
    const ultraShadow=key.shadow.mapSize.x>=4096;
    key.shadow.intensity=mix(ultraShadow?.95:.92,.48,cover);
    key.shadow.normalBias=current.night?(ultraShadow?.026:.034):(ultraShadow?.016:.022);
    key.shadow.radius=(ultraShadow?.92:1.25)+cover*(ultraShadow?1.9:2.4);
    hemi.color.set(current.ambient);
    hemi.groundColor.set(current.ground).lerp(hemi.color,current.night?.13:.24);
    hemi.intensity=current.hemi+diffuse;
    fill.intensity=current.fill+diffuse*.19;
    fogHue.set(current.fog);
    weatherTint.set(current.night?0x354761:0xc2d0db);
    scene.fog.color.copy(fogHue).lerp(weatherTint,clearMenu?Math.min(haze,.35):haze);
    scene.fog.density=clearMenu?Math.min(currentWeather.fog,.00145):currentWeather.fog;
    for(let i=0;i<banks.length;i++) {
      const bank=banks[i],{lamp,halo,bulb,beam}=bank;
      lamp.visible=halo.visible=bulb.visible=current.night===1;
      if(!current.night)beam.visible=false;
      bank.baseIntensity=i===0?475:i<4?600:i<6?970:1310;
      bank.baseStrength=(ultraShadow?.078:.056)+haze*(ultraShadow?.34:.28);
      lamp.intensity=bank.baseIntensity;

      beam.material.uniforms.mist.value=haze;
      beam.material.uniforms.strength.value=bank.baseStrength;
    }
    environment(selection.day,cover);
  }
  return {apply,sun,bloomSources:banks.map(bank=>bank.glow),withFloodlights(enabled,prepare) {
    const visibility=banks.map(({lamp})=>lamp.visible);
    try {
      for(const {lamp} of banks)lamp.visible=enabled;
      return prepare();
    } finally {
      banks.forEach(({lamp},index)=>{lamp.visible=visibility[index];});
    }
  },setLamps(positions) {
    for(const [i,{source,target}] of positions.entries()) {
      const {lamp,halo,bulb}=banks[i];
      lamp.position.fromArray(source);lamp.target.position.fromArray(target);
      halo.position.fromArray(source);bulb.position.fromArray(source);
      aimBeam(banks[i]);
    }
  },get darkness(){return current.night;}};
}

function seeded(n) {
  const v=Math.sin((n+71.2)*78.233)*43758.5453;
  return v-Math.floor(v);
}

function snowFragment(airborne) {return `
  varying float visibleAmount;
  varying vec2 grainAxis;
  varying float resolved;
  uniform vec3 tint;
  ${airborne?'varying float illuminated,stretch;':'varying float glint;'}
  void main() {
    vec2 p=(gl_PointCoord-.5)*2.0;
    float rad=dot(p,p);
    vec2 q=vec2(dot(p,grainAxis),dot(p,vec2(-grainAxis.y,grainAxis.x)));
    ${airborne?`
    // Fine flakes stretch into thin, subtle motion streaks aligned with relative airflow.
    float tStretch=clamp((stretch-1.0)/3.0,0.0,1.0);
    q.x*=mix(1.0,0.72,tStretch);
    q.y*=mix(1.24,4.4,tStretch);
    float edge=max(abs(q.x),dot(abs(q),vec2(.5,.866)));
    float coverage=1.0-smoothstep(.42,.88,edge);`:`
    // A compact crystalline grain wrapped in a soft fringe of powder.
    float clump=length(q*vec2(.90,1.16))+.12*sin(q.x*7.5+q.y*3.2)*sin(q.y*5.4);
    float core=1.0-smoothstep(.10,.46,clump);
    float coverage=.64*(1.0-smoothstep(.24,.94,clump))+.36*core;`}
    float a=mix(1.0-smoothstep(.03,1.0,rad),coverage,resolved)*visibleAmount;
    if(a<.018) discard;
    ${airborne
      ?'vec3 col=mix(tint,vec3(1.16,1.15,1.13),illuminated*.65);'
      :'vec3 col=mix(tint*.90,tint*1.24,core*(.45+.55*glint));'}
    gl_FragColor=vec4(col,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;}

function flurries(lamps) {
  const count=4400;
  const positions=new Float32Array(count*2*3);
  const ends=new Float32Array(count*2);
  for(let i=0;i<count;i++) {
    const sx=seeded(i*3),sy=seeded(i*3+1),sz=seeded(i*3+2);
    const base=i*6;
    positions[base]=sx;positions[base+1]=sy;positions[base+2]=sz;
    positions[base+3]=sx;positions[base+4]=sy;positions[base+5]=sz;
    ends[i*2]=0;ends[i*2+1]=1;
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(positions,3));
  geometry.setAttribute('end',new BufferAttribute(ends,1));
  const lights=lamps.map(()=>new Vector3()),directions=lamps.map(()=>new Vector3());
  const uniforms={clock:{value:new Vector4()},origin:{value:new Vector3()},relFlow:{value:new Vector3()},
    skier:{value:new Vector3()},tint:{value:new Color(0xeaf6ff)},lights:{value:lights},directions:{value:directions},dark:{value:0}};
  function setLamps(positions) {
    positions.forEach(({source,target},i)=>{
      lights[i].fromArray(source);
      directions[i].fromArray(target).sub(lights[i]).normalize();
    });
  }
  setLamps(lamps);
  const material=new ShaderMaterial({uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      attribute float end;
      uniform vec4 clock;
      uniform vec3 origin,relFlow,skier;
      uniform vec3 lights[${lamps.length}],directions[${lamps.length}];
      uniform float dark;
      varying float alpha,illuminated,shimmer;
      void main() {
        vec3 volume=vec3(54.0,26.0,44.0);
        float fallSpeed=1.15+position.z*1.15;
        vec3 stepWind=vec3(-clock.y*(.55+fallSpeed*.34),-clock.x*fallSpeed,clock.w*(.55+fallSpeed*.34)+clock.x*(position.x-.5)*.32);
        vec3 p=mod(position*volume+stepWind-origin+volume*.5,volume)-volume*.5;
        float speed=length(relFlow);
        float swayFade=1.0-smoothstep(4.0,18.0,speed);
        // 3D curl-like wind eddy turbulence computed 100% on GPU.
        float tPhase=clock.x*1.45+position.y*105.0;
        p.x+=sin(tPhase)*.34*swayFade+cos(clock.x*.9+p.z*.25)*.14;
        p.y+=sin(clock.x*1.1+p.x*.22+position.z*63.0)*.16*swayFade;
        p.z+=cos(clock.x*1.15+position.z*94.0)*.38*swayFade+sin(clock.x*.85+p.x*.24)*.14;
        // Aerodynamic wake deflection around the moving skier.
        vec3 toFlake=(origin+p)-skier;
        float wakeDist=length(toFlake);
        if(wakeDist>.15&&wakeDist<3.6) {
          float push=(1.0-smoothstep(.4,3.6,wakeDist))*smoothstep(6.0,22.0,speed)*.55;
          p+=normalize(toFlake)*push;
        }
        // Relative flake velocity in world space: wind-driven snow minus observer/camera velocity.
        vec3 flakeVel=relFlow+vec3(0.0,-fallSpeed,0.0);
        float streakSec=mix(.038,.026,clamp((speed-6.0)/24.0,0.0,1.0));
        vec3 streak=flakeVel*streakSec;
        // Keep calm flakes as tiny delicate flecks (~5-11 cm) and cap long high-speed streaks cleanly.
        float maxLen=mix(.11,.78,clamp(speed/28.0,0.0,1.0));
        float lenS=length(streak);
        if(lenS>maxLen) streak*=maxLen/lenS;
        vec3 worldPos=origin+p-streak*(1.0-end);
        vec4 mv=viewMatrix*vec4(worldPos,1.0);
        float depth=-mv.z;
        float edge=max(max(abs(p.x)/27.0,abs(p.y)/13.0),abs(p.z)/22.0);
        float fade=(1.0-smoothstep(.76,1.0,edge))*smoothstep(3.0,5.5,depth)
          *(1.0-smoothstep(18.0,30.0,depth));
        vec4 clip=projectionMatrix*mv;
        vec2 ndc=clip.xy/max(clip.w,.001);
        float centerClear=.45+.55*smoothstep(.15,.60,length(ndc));
        fade*=mix(centerClear,1.0,smoothstep(8.0,14.0,depth));
        illuminated=0.0;
        if(dark>.5) {
          for(int i=0;i<${lamps.length};i++){
            vec3 fromLight=worldPos-lights[i];
            float l=max(length(fromLight),.1);
            float cone=smoothstep(.82,.96,dot(fromLight/l,directions[i]));
            illuminated=max(illuminated,cone*(1.0-smoothstep(24.0,86.0,l)));
          }
          fade*=.22+illuminated*.95;
        }
        shimmer=pow(max(0.0,sin(clock.x*4.2+position.x*193.0+position.z*137.0)),8.0)*(.35+.65*illuminated);
        // Soft tail fade -> crisp head tip, low overall intensity so the jump stays clear.
        alpha=fade*mix(.02,.32,end)*(.58+.42*position.y)*(1.0+.35*shimmer);
        gl_Position=clip;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha,illuminated,shimmer;
      void main() {
        if(alpha<.012) discard;
        vec3 col=mix(tint,vec3(1.22,1.20,1.16),clamp(illuminated*.55+shimmer*.35,0.0,1.0));
        gl_FragColor=vec4(col,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const object=new LineSegments(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  let lastTime=null,prevEye=null;
  const smoothCamVel=new Vector3();
  uniforms.clock.value.set(0,0,0,0);
  return {object,setLamps,update(view,actor,settings,time,ratio,darkness) {
    object.visible=settings.weather==='snow';
    if(!object.visible) return;
    const budget=settings.quality===3?count:settings.quality===2?1100:settings.quality===1?620:280;
    uniforms.skier.value.set(actor.x,actor.y+1.0,actor.z||0);
    const dt=lastTime===null||settings.still?0:clamp(time-lastTime,-.12,.12);
    lastTime=time;
    if(prevEye&&dt>.001) {
      const dx=view.eye[0]-prevEye[0],dy=view.eye[1]-prevEye[1],dz=view.eye[2]-prevEye[2];
      if(Math.hypot(dx,dy,dz)<8.0) {
        const vx=clamp(dx/dt,-45,45),vy=clamp(dy/dt,-35,35),vz=clamp(dz/dt,-35,35);
        smoothCamVel.lerp(new Vector3(vx,vy,vz),Math.min(1,dt*10));
      } else {
        smoothCamVel.set(0,0,0);
      }
    } else if(!prevEye) {
      prevEye=[...view.eye];
    }
    prevEye[0]=view.eye[0];prevEye[1]=view.eye[1];prevEye[2]=view.eye[2];
    const clock=uniforms.clock.value;
    clock.x+=dt;
    clock.y+=(actor.wind??0)*dt;
    clock.z=view.focal*ratio;
    clock.w+=(actor.windSide??0)*dt;
    // Relative velocity: wind-driven snow minus observer/camera velocity.
    // Moving right (+X) pushes flakes sharply left (-X) in the viewer frame.
    const relX=-(actor.wind??0)-smoothCamVel.x;
    const relY=-smoothCamVel.y;
    const relZ=(actor.windSide??0)-smoothCamVel.z;
    uniforms.relFlow.value.set(relX,relY,relZ);
    geometry.setDrawRange(0,Math.round(budget*(settings.renderScale??1)*(settings.snowfall??1))*2);
    uniforms.origin.value.fromArray(view.eye);
    uniforms.tint.value.set(darkness?0xc6dff7:0xf2f7ff);
    uniforms.dark.value=darkness;
  }};
}

// A persistent buffer of launch seeds. Compute each grain analytically from the
// event clock, so scrubbing or playing a slow replay does not accumulate drift.
function spray(terrain) {
  const capacity=720;
  const seeds=new Float32Array(capacity*3),shape=new Float32Array(capacity*3);
  for(let i=0;i<capacity;i++){
    for(let j=0;j<3;j++){
      seeds[i*3+j]=seeded(i*7+j);
      shape[i*3+j]=seeded(i*7+j+3);
    }
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(seeds,3));
  geometry.setAttribute('shape',new BufferAttribute(shape,3));
  const blades=[new Vector4(),new Vector4()];
  const floor=new Float32Array(25);
  const uniforms={
    focal:{value:800},tint:{value:new Color(0xebf3ff)},blade:{value:blades},
    eventTime:{value:0},mode:{value:0},strength:{value:0},speed:{value:0},
    lateral:{value:0},fan:{value:0},softSnow:{value:0},freshSnow:{value:0},telemark:{value:false},wind:{value:new Vector3()},
    floorStart:{value:0},floorStep:{value:1},heights:{value:floor}
  };
  const material=new ShaderMaterial({uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec3 shape;
      uniform float focal,eventTime,strength,speed,lateral,fan,floorStart,floorStep,softSnow,freshSnow;
      uniform float heights[25];
      uniform int mode;
      uniform bool telemark;
      uniform vec4 blade[2];
      uniform vec3 wind;
      varying float visibleAmount,resolved,glint;
      varying vec2 grainAxis;
      float surface(float x) {
        float u=clamp((x-floorStart)/floorStep,0.0,23.999);
        int i=int(u);
        return mix(heights[i],heights[i+1],fract(u));
      }
      void main() {
        int foot=gl_VertexID%2;
        float side=foot==0?-1.0:1.0;
        bool launch=mode==0,landing=mode==1,braking=mode==2,fall=mode==3;
        float load=landing&&telemark?(foot==0?.64:1.12):1.0;
        float delay=landing?.012+position.x*.078+(telemark&&foot==0?.030:0.0):
          position.x*(fall?.25:.072);
        float life=landing?.19+.22*shape.z:(fall?.64:.26)+.36*shape.y;
        if(!launch)life*=1.0+.34*freshSnow;
        float t=braking?mod(eventTime*.81+position.x*1.7,life):eventTime-delay;
        if(t<=0.0||t>=life){
          gl_Position=vec4(2.0,2.0,2.0,1.0);
          gl_PointSize=1.0;
          return;
        }
        vec4 ski=blade[foot];
        vec2 axis=ski.zw;
        vec2 across=vec2(-axis.y,axis.x);
        float tail=landing?-.16-.62*position.y:-.43-.34*position.x;
        vec2 xz=ski.xy+axis*tail+across*(side*.047);
        float vx=2.6+position.y*5.6;
        float vz=(position.z-.5)*6.5;
        float lift=.88+3.3*shape.x;
        float diameter=.028+shape.y*.108;
        float intensity=1.0;
        if(landing){
          float eject=side*mix(.20,1.58,position.z)*(.68+.32*strength)*load;
          xz+=vec2(speed*(delay+t*mix(.61,.86,position.y)),lateral*(delay+t*.7))+across*t*eject;
          lift=mix(.72,2.45,shape.x)*sqrt(strength)*load*(telemark?.84:1.08);
          diameter=mix(.038,.108,shape.y)*(1.0+t*2.2);
          intensity=(.24+.28*strength)*load;
        }else if(braking){
          xz+=t*vec2(-speed*.47-vx,vz*(1.0+strength*.60)+(fan==0.0?side:fan)*strength*5.6);
          lift*=.76+strength*1.05;
          diameter*=1.0+strength*1.25;
          intensity=.84*strength;
        }else if(fall){
          xz+=vec2(delay*speed+t*(speed*.33-vx),delay*lateral+t*vz*2.5);
          lift*=strength;
          diameter*=sqrt(strength);
          intensity=.50*strength;
        }else{
          xz+=t*vec2(-vx-3.7,vz*.47);
          lift*=.74+.42*strength;
          intensity=.18+.28*strength;
        }
        if(!launch){
          lift*=.76+.24*softSnow+.37*freshSnow;
          diameter*=.78+.22*softSnow+.28*freshSnow;
          intensity*=.62+.38*softSnow+.37*freshSnow;
        }
        xz+=wind.xz*t*t*(.52+.65*shape.z);
        float height=max(0.0,t*lift-4.9*t*t);
        if(!landing){
          height*=braking?.82:fall?.66:.52;
          diameter*=1.0+t*2.8;
        }
        float y=launch?.075-xz.x*.183:surface(xz.x)+.034;
        vec4 mv=modelViewMatrix*vec4(xz.x,y+height,xz.y,1.0);
        gl_PointSize=clamp(diameter*focal/max(.35,-mv.z),1.0,34.0);
        float decay=smoothstep(0.0,.024,t)*(1.0-smoothstep(life*.24,life,t));
        visibleAmount=decay*intensity*smoothstep(.35,1.2,-mv.z);
        resolved=smoothstep(2.5,6.0,gl_PointSize);
        glint=pow(max(0.0,sin(t*18.0+shape.z*47.0+position.y*23.0)),6.0);
        float angle=shape.y*27.0+t*shape.x*12.0;
        grainAxis=vec2(cos(angle),sin(angle));
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:snowFragment(false)
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(view,actor,settings,ratio,darkness,{age,impact,skid,fall,landingPaths,release},skiContacts) {
    const braking=skid>.035;
    const launchAge=actor.tick-actor.flightStart;
    const launch=actor.state==='flight'&&launchAge>=0&&launchAge<.42;
    object.visible=braking||impact>0||launch;
    if(!object.visible)return;
    const landing=!braking&&!launch&&!fall;
    const budget=settings.quality===3?capacity:settings.quality===2?384:settings.quality===1?210:90;
    const {soft,fresh}=settings.snow;
    const density=.62+.17*soft+.21*fresh;
    const particles=launch?.25:landing?.58*density:density;
    uniforms.softSnow.value=soft;
    uniforms.freshSnow.value=fresh;
    geometry.setDrawRange(0,Math.ceil(budget*particles*(settings.renderScale??1)*.5)*2);
    uniforms.eventTime.value=launch?launchAge:braking?actor.tick:age;
    uniforms.mode.value=launch?0:braking?2:fall?3:1;
    uniforms.strength.value=launch?release??0:braking?skid:impact;
    uniforms.speed.value=braking?actor.v:actor.touchdownSpeed??actor.v;
    uniforms.lateral.value=actor.touchdownVZ??0;
    uniforms.fan.value=actor.runout?.plow?0:-Math.sign(actor.yaw||0);
    uniforms.telemark.value=actor.landing==='Telemark';
    uniforms.wind.value.set(-(actor.wind??0),0,actor.windSide??0);
    const x=braking?actor.x:actor.touchdownX??actor.x;
    const z=braking?actor.z:actor.touchdownZ??actor.z;
    const yaw=braking?actor.yaw||0:actor.touchdownYaw||0;
    for(let i=0;i<2;i++){
      const side=i*2-1;
      const ski=braking?skiContacts?.[i]:landingPaths?.[i];
      if(launch) blades[i].set(0,side*.27,1,0);
      else if(ski) blades[i].set(ski.x,ski.z,ski.dx??Math.cos(ski.angle),ski.dz??Math.sin(ski.angle));
      else blades[i].set(x-side*.29*Math.sin(yaw),z+side*.29*Math.cos(yaw),Math.cos(yaw),Math.sin(yaw));
    }
    // One small height strip follows the emitter and respects custom hill profiles.
    if(!launch){
      const start=Math.floor(x)-(braking?20:5),step=braking?1:1.5;
      for(let i=0;i<floor.length;i++)floor[i]=terrain(start+i*step);
      uniforms.floorStep.value=step;
      uniforms.floorStart.value=start;
    }
    uniforms.focal.value=view.focal*ratio;
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0xb9d4f7:dusk?0xffe4cf:0xf4faff);
  }};
}

function breathVapor() {
  const count=28,seeds=new Float32Array(count*3);
  for(let i=0;i<count;i++) {
    seeds[i*3]=seeded(4109+i*3);
    seeds[i*3+1]=seeded(4109+i*3+1);
    seeds[i*3+2]=seeded(4109+i*3+2);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(new Float32Array(count*3),3));
  geometry.setAttribute('seed',new BufferAttribute(seeds,3));
  const uniforms={
    origin:{value:new Vector3()},
    wind:{value:new Vector3()},
    clock:{value:0},
    focal:{value:1},
    opacity:{value:0},
    tint:{value:new Color(0xf0f6ff)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      attribute vec3 seed;
      uniform vec3 origin,wind;
      uniform float clock,focal,opacity;
      varying float alpha;
      void main(){
        float cycle=2.85;
        float burst=smoothstep(-.25,.55,sin(clock*2.2));
        float t=fract((clock+seed.x*cycle)/cycle);
        float puff=smoothstep(0.,.12,t)*(1.-smoothstep(.35,1.,t));
        vec3 curl=vec3(sin(clock*1.9+seed.y*12.)*.04*t,t*.28+seed.z*.05,(seed.z-.5)*.09+cos(clock*1.5+seed.x*9.)*.04*t);
        vec3 p=origin+vec3(.12+t*.32+seed.y*.06,.02,0.)+curl;
        p+=wind*t*.22;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.,-mv.z);
        gl_PointSize=clamp((.08+.31*t)*focal/dist,1.5,56.);
        alpha=puff*opacity*(.65+.55*burst)*(1.-t*.38);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=pow(1.-d,2.1);
        gl_FragColor=vec4(tint,soft*alpha);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(view,actor,settings,time,ratio,darkness) {
    const waiting=(actor.state==='waiting'||actor.state==='ready')&&!actor.ceremony&&!actor.stageDeck&&!actor.hidden;
    const cold=(darkness?.75:.32)+.35*clamp(settings.snowfall??0,0,1);
    object.visible=waiting&&cold>.15&&settings.quality>=0;
    if(!object.visible)return;
    const budget=settings.quality>=2?count:settings.quality===1?20:10;
    geometry.setDrawRange(0,budget);
    uniforms.origin.value.set(actor.x+.16,actor.y+1.46,actor.z||0);
    uniforms.wind.value.set(-(actor.wind??0)*.35,0,(actor.windSide??0)*.35);
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.opacity.value=clamp(.24*cold,0,.35);
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0xc8dcf7:dusk?0xffead8:0xf2f7ff);
  }};
}

function lipMist() {
  const count=56,seeds=new Float32Array(count*3);
  for(let i=0;i<count;i++) {
    seeds[i*3]=seeded(8821+i*3);
    seeds[i*3+1]=seeded(8821+i*3+1);
    seeds[i*3+2]=seeded(8821+i*3+2);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(new Float32Array(count*3),3));
  geometry.setAttribute('seed',new BufferAttribute(seeds,3));
  const uniforms={
    wind:{value:new Vector3()},
    clock:{value:0},
    focal:{value:1},
    opacity:{value:0},
    tint:{value:new Color(0xf4f9ff)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      attribute vec3 seed;
      uniform vec3 wind;
      uniform float clock,focal,opacity;
      varying float alpha,isGrain;
      void main(){
        isGrain=step(.72,seed.z);
        float life=mix(1.3+seed.x*1.1,.85+seed.x*.65,isGrain);
        float t=fract((clock+seed.y*life)/life);
        float gust=.80+.35*sin(clock*1.4+seed.x*7.0);
        vec3 base=vec3(-1.45+seed.x*1.6,.06+seed.y*.26,(seed.z-.5)*4.9);
        vec3 p=base+wind*t*1.25*gust+vec3(t*mix(.85,1.45,isGrain),t*.38-t*t*.42,sin(clock*1.8+seed.x*9.)*.20*t);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.5,-mv.z);
        float sz=mix(.36+t*.92,.06+t*.09,isGrain);
        gl_PointSize=clamp(sz*focal/dist,1.5,76.);
        alpha=smoothstep(0.,.16,t)*(1.-smoothstep(.42,1.,t))*opacity*mix(1.0,1.55,isGrain);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha,isGrain;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=mix(pow(1.-d,2.2),1.-smoothstep(.15,.9,d),isGrain);
        vec3 col=mix(tint,tint*1.22,isGrain);
        gl_FragColor=vec4(col,soft*alpha);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(view,actor,settings,time,ratio,darkness) {
    const breeze=Math.hypot(actor.wind??0,actor.windSide??0);
    const snowfall=clamp(settings.snowfall??0,0,1);
    const strength=clamp((breeze-.55)/4.2+snowfall*.55,0,1);
    object.visible=strength>.05&&!actor.hidden;
    if(!object.visible)return;
    const budget=settings.quality>=2?count:settings.quality===1?36:16;
    geometry.setDrawRange(0,budget);
    uniforms.wind.value.set(-(actor.wind??0),0,actor.windSide??0);
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.opacity.value=.18*strength;
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0xb8d1f2:dusk?0xffe5d0:0xf4f9ff);
  }};
}

function stadiumFlares() {
  const maxFlares=6;
  const smokePerFlare=10;
  const sparksPerFlare=6;
  const total=maxFlares*(1+smokePerFlare+sparksPerFlare);
  const positions=new Float32Array(total*3);
  const meta=new Float32Array(total*3);
  let activeCount=0;
  const geometry=new BufferGeometry();
  const posAttr=new BufferAttribute(positions,3);
  const metaAttr=new BufferAttribute(meta,3);
  geometry.setAttribute('position',posAttr);
  geometry.setAttribute('meta',metaAttr);
  const uniforms={
    clock:{value:0},
    focal:{value:1},
    intensity:{value:0},
    wind:{value:new Vector3()}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms,
    vertexShader:`
      attribute vec3 meta;
      uniform float clock,focal,intensity;
      uniform vec3 wind;
      varying float kind;
      varying float alpha;
      varying float lifeT;
      void main(){
        kind=meta.x<.01?0.:meta.x<1.5?1.:2.;
        vec3 p=position;
        float t=0.;
        if(kind<.5){
          float flicker=.82+.18*sin(clock*14.7+meta.y*19.)*cos(clock*7.9+meta.y*11.);
          alpha=intensity*flicker;
          lifeT=0.;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          float dist=max(2.,-mv.z);
          gl_PointSize=clamp(5.6*focal/dist,10.,98.);
          gl_Position=projectionMatrix*mv;
        } else if(kind<1.5) {
          float cycle=2.8+meta.z*1.1;
          t=fract((clock+meta.x*cycle)/cycle);
          lifeT=t;
          p+=vec3(sin(clock*1.4+meta.y*15.)*.48*t,t*5.6+meta.z*.6,cos(clock*1.1+meta.y*13.)*.38*t);
          p+=wind*t*1.3;
          alpha=intensity*smoothstep(0.,.18,t)*(1.-smoothstep(.35,1.,t))*.30;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          float dist=max(2.,-mv.z);
          gl_PointSize=clamp((2.2+t*6.8)*focal/dist,6.,120.);
          gl_Position=projectionMatrix*mv;
        } else {
          float cycle=.95+meta.z*.65;
          t=fract((clock+(meta.x-2.)*cycle)/cycle);
          lifeT=t;
          float ang=meta.y*6.28318+clock*2.4;
          p+=vec3(cos(ang)*(.15+t*1.35),t*(2.8+meta.z*2.6)-t*t*1.4,sin(ang)*(.15+t*1.35));
          p+=wind*t*1.4;
          alpha=intensity*smoothstep(0.,.08,t)*(1.-smoothstep(.55,1.,t))*(.75+.25*sin(clock*26.+meta.y*41.));
          vec4 mv=modelViewMatrix*vec4(p,1.);
          float dist=max(2.,-mv.z);
          gl_PointSize=clamp((.55+.35*(1.-t))*focal/dist,2.,12.);
          gl_Position=projectionMatrix*mv;
        }
      }`,
    fragmentShader:`
      varying float kind;
      varying float alpha;
      varying float lifeT;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        if(kind<.5){
          float core=exp(-d*d*18.);
          float halo=pow(1.-d,2.4)*.46;
          vec3 col=mix(vec3(1.,.24,.04),vec3(1.,.95,.74),clamp(core*1.6,0.,1.));
          gl_FragColor=vec4(col*(core+halo)*alpha,1.);
        } else if(kind<1.5) {
          float soft=pow(1.-d,2.0);
          vec3 col=mix(vec3(1.,.38,.12),vec3(.62,.30,.24),lifeT);
          gl_FragColor=vec4(col*soft*alpha,1.);
        } else {
          float spark=exp(-d*d*9.);
          vec3 col=mix(vec3(1.,.90,.48),vec3(1.,.32,.06),lifeT);
          gl_FragColor=vec4(col*spark*alpha*1.35,1.);
        }
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  function setFlares(points=[]) {
    const list=points.slice(0,maxFlares);
    activeCount=list.length;
    let at=0;
    for(let f=0;f<activeCount;f++) {
      const [x,y,z]=list[f];
      const seedF=seeded(731+f*7);
      positions[at*3]=x;positions[at*3+1]=y+1.45;positions[at*3+2]=z;
      meta[at*3]=0;meta[at*3+1]=seedF;meta[at*3+2]=0;
      at++;
      for(let k=0;k<smokePerFlare;k++) {
        positions[at*3]=x;positions[at*3+1]=y+1.5;positions[at*3+2]=z;
        meta[at*3]=(k+1)/smokePerFlare;
        meta[at*3+1]=seeded(911+f*31+k*3);
        meta[at*3+2]=seeded(1201+f*29+k*3);
        at++;
      }
      for(let k=0;k<sparksPerFlare;k++) {
        positions[at*3]=x;positions[at*3+1]=y+1.52;positions[at*3+2]=z;
        meta[at*3]=2+k/sparksPerFlare;
        meta[at*3+1]=seeded(1511+f*37+k*5);
        meta[at*3+2]=seeded(1801+f*41+k*5);
        at++;
      }
    }
    posAttr.needsUpdate=true;
    metaAttr.needsUpdate=true;
    geometry.setDrawRange(0,at);
  }
  return {object,setFlares,update(view,actor,settings,time,ratio,darkness) {
    const night=clamp(darkness??0,0,1);
    const dusk=settings.time==='sunset'||settings.time==='dawn'?.38:0;
    const strength=Math.max(night,dusk);
    object.visible=activeCount>0&&strength>.05&&settings.quality>=0;
    if(!object.visible)return;
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.intensity.value=strength;
    uniforms.wind.value.set(-(actor.wind??0)*.45,0,(actor.windSide??0)*.45);
  }};
}

function crowdFlashes() {
  const maxFlashes=48;
  const positions=new Float32Array(maxFlashes*3);
  const meta=new Float32Array(maxFlashes*3);
  let activeCount=0;
  const geometry=new BufferGeometry();
  const posAttr=new BufferAttribute(positions,3);
  const metaAttr=new BufferAttribute(meta,3);
  geometry.setAttribute('position',posAttr);
  geometry.setAttribute('meta',metaAttr);
  const uniforms={
    clock:{value:0},
    focal:{value:1},
    intensity:{value:0},
    cheer:{value:0}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms,
    vertexShader:`
      attribute vec3 meta;
      uniform float clock,focal,intensity,cheer;
      varying float alpha,warmth;
      void main(){
        float rate=mix(1.4,4.2,cheer);
        float cycle=fract(clock*rate*meta.y+meta.x*11.3);
        float burst=smoothstep(.960,1.0,cycle);
        alpha=intensity*burst*(.68+.58*cheer);
        warmth=meta.z;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        float dist=max(2.,-mv.z);
        gl_PointSize=clamp((2.8+3.0*cheer)*focal/dist,3.,36.);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying float alpha,warmth;
      void main(){
        if(alpha<.02)discard;
        vec2 q=(gl_PointCoord-.5)*2.;
        float d=dot(q,q);
        if(d>1.)discard;
        float core=exp(-d*12.);
        float star=exp(-abs(q.x)*11.)*exp(-abs(q.y)*3.2)+exp(-abs(q.y)*11.)*exp(-abs(q.x)*3.2);
        vec3 tint=mix(vec3(.88,.95,1.),vec3(1.,.93,.80),smoothstep(.62,.95,warmth));
        vec3 col=tint*(core+star*.42)*alpha;
        gl_FragColor=vec4(col,1.);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  function setFlashes(points=[]) {
    const list=points.slice(0,maxFlashes);
    activeCount=list.length;
    for(let i=0;i<activeCount;i++) {
      const [x,y,z]=list[i];
      positions[i*3]=x;positions[i*3+1]=y+1.35;positions[i*3+2]=z;
      meta[i*3]=seeded(2113+i*5);
      meta[i*3+1]=.45+.9*seeded(3109+i*7);
      meta[i*3+2]=seeded(4211+i*3);
    }
    posAttr.needsUpdate=true;
    metaAttr.needsUpdate=true;
    geometry.setDrawRange(0,activeCount);
  }
  return {object,setFlashes,update(view,settings,time,ratio,darkness,cheer=0) {
    const night=clamp(darkness??0,0,1);
    object.visible=activeCount>0&&night>.1&&settings.quality>=0;
    if(!object.visible)return;
    const budget=settings.quality>=2?activeCount:settings.quality===1?Math.min(activeCount,32):Math.min(activeCount,18);
    geometry.setDrawRange(0,budget);
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.intensity.value=night;
    uniforms.cheer.value=clamp(cheer,0,1);
  }};
}

function inrunMist() {
  const count=40,seeds=new Float32Array(count*3);
  for(let i=0;i<count;i++) {
    seeds[i*3]=seeded(6619+i*3);
    seeds[i*3+1]=seeded(6619+i*3+1);
    seeds[i*3+2]=seeded(6619+i*3+2);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(new Float32Array(count*3),3));
  geometry.setAttribute('seed',new BufferAttribute(seeds,3));
  const uniforms={
    origin:{value:new Vector3()},
    back:{value:new Vector3(-1,0,0)},
    wind:{value:new Vector3()},
    clock:{value:0},
    focal:{value:1},
    opacity:{value:0},
    tint:{value:new Color(0xf4f9ff)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      attribute vec3 seed;
      uniform vec3 origin,back,wind;
      uniform float clock,focal,opacity;
      varying float alpha;
      void main(){
        float life=.28+.24*seed.x;
        float t=fract((clock+seed.y*life)/life);
        float side=seed.z<.5?-0.27:0.27;
        vec3 spread=vec3(0.,t*(.18+.22*seed.x),(seed.z-.5)*t*.55);
        vec3 p=origin+vec3(0.,.06,side)+back*(.65+t*3.8)+spread+wind*t*.45;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.2,-mv.z);
        gl_PointSize=clamp((.10+.36*t)*focal/dist,2.,58.);
        alpha=smoothstep(0.,.14,t)*(1.-smoothstep(.35,1.,t))*opacity;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=pow(1.-d,2.1);
        gl_FragColor=vec4(tint,soft*alpha);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(view,actor,settings,time,ratio,darkness) {
    const speed=actor.v??0;
    const active=actor.state==='inrun'&&!actor.hidden&&speed>4;
    object.visible=active&&settings.quality>=0;
    if(!object.visible)return;
    const budget=settings.quality>=2?count:settings.quality===1?26:12;
    geometry.setDrawRange(0,budget);
    const power=clamp((speed-4)/21,0,1);
    const {soft=0,fresh=0}=settings.snow??{};
    const dirX=actor.vx??speed,dirY=actor.vy??0;
    const len=Math.max(1,Math.hypot(dirX,dirY));
    uniforms.origin.value.set(actor.x,actor.y,actor.z||0);
    uniforms.back.value.set(-dirX/len,-dirY/len,0);
    uniforms.wind.value.set(-(actor.wind??0)*.35,0,(actor.windSide??0)*.35);
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.opacity.value=power*power*(.14+.10*fresh+.05*soft);
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0xc2d8f5:dusk?0xffe8d6:0xf4f9ff);
  }};
}

function landingCloud(terrain) {
  const count=28,seeds=new Float32Array(count*3);
  for(let i=0;i<count;i++) {
    seeds[i*3]=seeded(5209+i*3);
    seeds[i*3+1]=seeded(5209+i*3+1);
    seeds[i*3+2]=seeded(5209+i*3+2);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(new Float32Array(count*3),3));
  geometry.setAttribute('seed',new BufferAttribute(seeds,3));
  const uniforms={
    origin:{value:new Vector3()},
    wind:{value:new Vector3()},
    age:{value:0},
    strength:{value:0},
    speed:{value:0},
    focal:{value:1},
    tint:{value:new Color(0xf4f9ff)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      attribute vec3 seed;
      uniform vec3 origin,wind;
      uniform float age,strength,speed,focal;
      varying float alpha;
      void main(){
        float life=.85+.55*seed.x;
        float t=clamp(age/life,0.,1.);
        float ang=seed.y*6.28318;
        float spread=(.55+t*mix(2.6,4.8,seed.z))*sqrt(max(.25,strength));
        vec3 p=origin+vec3(cos(ang)*spread*.9+t*speed*.22,(.12+t*.85*seed.z)*(1.-t*.35),sin(ang)*spread*1.15);
        p+=wind*t*.85;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.5,-mv.z);
        gl_PointSize=clamp((.55+t*1.95)*focal/dist,4.,110.);
        alpha=smoothstep(0.,.10,t)*(1.-smoothstep(.30,1.,t))*strength*.24*(1.-.45*seed.z);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=pow(1.-d,2.1);
        gl_FragColor=vec4(tint,soft*alpha);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(view,actor,settings,ratio,darkness,contact) {
    const {age=99,impact=0,fall=false}=contact??{};
    const active=impact>.08&&age>=0&&age<1.45&&!actor.hidden;
    object.visible=active&&settings.quality>=0;
    if(!object.visible)return;
    const budget=settings.quality>=2?count:settings.quality===1?18:10;
    geometry.setDrawRange(0,budget);
    const {soft=0,fresh=0}=settings.snow??{};
    const x=actor.touchdownX??actor.x,z=actor.touchdownZ??actor.z;
    uniforms.origin.value.set(x,terrain(x)+.12,z);
    uniforms.wind.value.set(-(actor.wind??0),0,actor.windSide??0);
    uniforms.age.value=age;
    uniforms.strength.value=clamp(impact*(fall?1.35:1)*(.82+.28*fresh+.18*soft),0,1.45);
    uniforms.speed.value=actor.touchdownSpeed??actor.v??0;
    uniforms.focal.value=view.focal*ratio;
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0xc0d6f4:dusk?0xffe7d2:0xf4f9ff);
  }};
}

function windStreaks() {
  const count=28,seeds=new Float32Array(count*3);
  const positions=new Float32Array(count*2*3);
  const ends=new Float32Array(count*2);
  for(let i=0;i<count;i++) {
    seeds[i*3]=seeded(9413+i*3);
    seeds[i*3+1]=seeded(9413+i*3+1);
    seeds[i*3+2]=seeded(9413+i*3+2);
    const b=i*6;
    positions[b]=seeds[i*3];positions[b+1]=seeds[i*3+1];positions[b+2]=seeds[i*3+2];
    positions[b+3]=seeds[i*3];positions[b+4]=seeds[i*3+1];positions[b+5]=seeds[i*3+2];
    ends[i*2]=0;ends[i*2+1]=1;
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(positions,3));
  geometry.setAttribute('end',new BufferAttribute(ends,1));
  const uniforms={
    clock:{value:0},
    wind:{value:new Vector3()},
    opacity:{value:0},
    tint:{value:new Color(0xf4f9ff)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      attribute float end;
      uniform float clock,opacity;
      uniform vec3 wind;
      varying float alpha;
      void main(){
        float speed=length(wind);
        vec3 dir=speed>.05?wind/speed:vec3(-1.,0.,0.);
        float cycle=1.6+position.z*1.1;
        float t=fract((clock*(.8+speed*.18)+position.x*cycle)/cycle);
        vec3 base=vec3(-1.5+position.x*22.,0.25+position.y*4.8-position.x*3.6,(position.z-.5)*11.);
        vec3 p=base+dir*(t*5.5-end*clamp(.65+speed*.32,.7,2.4));
        p.y+=sin(clock*2.2+position.y*12.)*.14;
        alpha=smoothstep(0.,.18,t)*(1.-smoothstep(.65,1.,t))*opacity*mix(.15,1.,end);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        if(alpha<.012)discard;
        gl_FragColor=vec4(tint,alpha);
      }`
  });
  const object=new LineSegments(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(actor,settings,time,darkness) {
    const breeze=Math.hypot(actor.wind??0,actor.windSide??0);
    const active=breeze>.65&&!actor.hidden&&settings.quality>=0;
    object.visible=active;
    if(!active)return;
    const budget=settings.quality>=2?count:settings.quality===1?18:10;
    geometry.setDrawRange(0,budget*2);
    uniforms.clock.value=time;
    uniforms.wind.value.set(-(actor.wind??0),0,actor.windSide??0);
    uniforms.opacity.value=clamp((breeze-.65)/3.8,0,1)*.18;
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0xb8d4f8:dusk?0xffe8d6:0xf4f9ff);
  }};
}

function aeroTrails() {
  const segsPerSki=10;
  const totalSegs=segsPerSki*2;
  const positions=new Float32Array(totalSegs*2*3);
  const meta=new Float32Array(totalSegs*2*2);
  for(let side=0;side<2;side++) {
    for(let i=0;i<segsPerSki;i++) {
      const idx=side*segsPerSki+i;
      const b=idx*6;
      positions[b]=side*2-1;positions[b+1]=i/segsPerSki;positions[b+2]=0;
      positions[b+3]=side*2-1;positions[b+4]=(i+1)/segsPerSki;positions[b+5]=0;
      meta[idx*4]=side*2-1;meta[idx*4+1]=i/segsPerSki;
      meta[idx*4+2]=side*2-1;meta[idx*4+3]=(i+1)/segsPerSki;
    }
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(positions,3));
  geometry.setAttribute('meta',new BufferAttribute(meta,2));
  const uniforms={
    origin:{value:new Vector3()},
    back:{value:new Vector3(-1,0,0)},
    across:{value:new Vector3(0,0,1)},
    clock:{value:0},
    opacity:{value:0},
    span:{value:.55},
    length:{value:2.6},
    tint:{value:new Color(0xf4f9ff)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      attribute vec2 meta;
      uniform vec3 origin,back,across;
      uniform float clock,opacity,span,length;
      varying float alpha;
      void main(){
        float side=meta.x,u=meta.y;
        float sway=sin(clock*18.0+u*11.0+side*1.7)*.03*u;
        vec3 p=origin+across*(side*(span+u*.18))+back*(.95+u*length)+vec3(0.,-.10+u*.08+sway,0.);
        alpha=(1.-smoothstep(.08,1.,u))*smoothstep(0.,.14,u)*opacity;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        if(alpha<.008)discard;
        gl_FragColor=vec4(tint,alpha);
      }`
  });
  const object=new LineSegments(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(actor,settings,time,darkness) {
    const speed=actor.v??0;
    const active=actor.state==='flight'&&!actor.hidden&&speed>20&&settings.quality>=0;
    object.visible=active;
    if(!active)return;
    const p=clamp((speed-20)/11,0,1);
    const humidity=settings.weather==='snow'||settings.weather==='fog'?1.25:settings.weather==='overcast'?.95:.72;
    const vx=actor.vx??speed,vy=actor.vy??0,vz=actor.vz??0;
    const len=Math.max(1,Math.hypot(vx,vy,vz));
    const bx=-vx/len,by=-vy/len,bz=-vz/len;
    const ax=Math.hypot(bz,bx)||1;
    uniforms.origin.value.set(actor.x,actor.y,actor.z||0);
    uniforms.back.value.set(bx,by,bz);
    uniforms.across.value.set(-bz/ax,0,bx/ax);
    uniforms.clock.value=time;
    uniforms.span.value=.52+.16*p;
    uniforms.length.value=2.0+2.1*p;
    uniforms.opacity.value=p*p*.13*humidity;
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0xc4dcfa:dusk?0xffe9d8:0xf4f9ff);
  }};
}

function iceMotes() {
  const count=56,seeds=new Float32Array(count*3);
  for(let i=0;i<count;i++) {
    seeds[i*3]=seeded(7717+i*3);
    seeds[i*3+1]=seeded(7717+i*3+1);
    seeds[i*3+2]=seeded(7717+i*3+2);
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(seeds,3));
  const uniforms={
    origin:{value:new Vector3()},
    clock:{value:0},
    focal:{value:1},
    opacity:{value:0},
    tint:{value:new Color(0xdcebff)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms,
    vertexShader:`
      uniform vec3 origin;
      uniform float clock,focal,opacity;
      varying float alpha;
      void main(){
        vec3 volume=vec3(28.,14.,24.);
        vec3 drift=vec3(sin(clock*.28+position.y*19.)*.9,-clock*.18*(.6+position.z),cos(clock*.22+position.x*17.)*.9);
        vec3 p=mod(position*volume+drift-origin+volume*.5,volume)-volume*.5+origin;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.8,-mv.z);
        float twinkle=pow(.5+.5*sin(clock*3.4+position.x*97.+position.y*61.),6.);
        gl_PointSize=clamp((.025+.035*position.z)*focal/dist,1.5,6.5);
        alpha=opacity*twinkle*(1.-smoothstep(10.,22.,dist))*smoothstep(2.,4.5,dist);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        if(alpha<.01)discard;
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        gl_FragColor=vec4(tint*(1.-d*d)*alpha,1.);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(view,actor,settings,time,ratio,darkness) {
    const active=darkness>.5&&settings.weather!=='fog'&&!actor.hidden&&settings.quality>=1;
    object.visible=active;
    if(!active)return;
    const budget=settings.quality>=2?count:30;
    geometry.setDrawRange(0,budget);
    uniforms.origin.value.set(actor.x,actor.y+1.5,actor.z||0);
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.opacity.value=.46;
  }};
}

function takeoffBurst() {
  const count=96;
  const seeds=new Float32Array(count*3);
  const sides=new Float32Array(count);
  for(let i=0;i<count;i++) {
    seeds[i*3]=seeded(9311+i*5);
    seeds[i*3+1]=seeded(9311+i*5+1);
    seeds[i*3+2]=seeded(9311+i*5+2);
    sides[i]=i%2?1:-1;
  }
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(new Float32Array(count*3),3));
  geometry.setAttribute('seed',new BufferAttribute(seeds,3));
  geometry.setAttribute('side',new BufferAttribute(sides,1));
  const uniforms={
    age:{value:0},
    speed:{value:25},
    focal:{value:1},
    opacity:{value:0},
    wind:{value:new Vector3()},
    tint:{value:new Color(0xf4faff)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms,
    vertexShader:`
      attribute vec3 seed;
      attribute float side;
      uniform float age,speed,focal,opacity;
      uniform vec3 wind;
      varying float alpha,glint;
      void main(){
        float delay=seed.x*.10;
        float t=age-delay;
        float life=.34+seed.z*.24;
        if(t<=0.0||t>=life){
          alpha=0.0;glint=0.0;gl_PointSize=0.0;gl_Position=vec4(2.0,2.0,2.0,1.0);return;
        }
        float u=t/life;
        float fwd=(.14+.22*seed.y)*speed*t;
        float spread=(.55+seed.y*1.45)*side*(.18+u*1.15);
        float lift=(.42+seed.z*.88)*t-3.9*t*t;
        vec3 p=vec3(.08+fwd-delay*speed*.18,.09+lift,side*.28+spread);
        p+=wind*t*t*.42;
        vec4 mv=modelViewMatrix*vec4(p,1.0);
        float dist=max(.6,-mv.z);
        gl_PointSize=clamp((.032+.055*seed.z)*(1.0+.75*u)*focal/dist,1.5,14.0);
        alpha=opacity*smoothstep(0.0,.08,u)*(1.0-smoothstep(.35,1.0,u));
        glint=pow(.5+.5*sin(t*38.0+seed.y*63.0+seed.z*29.0),4.0);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha,glint;
      void main(){
        if(alpha<.01)discard;
        float d=length(gl_PointCoord-.5)*2.0;
        if(d>1.0)discard;
        float soft=pow(1.0-d,1.85);
        vec3 col=mix(tint,vec3(1.0),glint*.62);
        gl_FragColor=vec4(col*soft*alpha*(.85+.65*glint),1.0);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(view,actor,settings,ratio,darkness) {
    const age=actor.tick-actor.flightStart;
    const active=actor.state==='flight'&&!actor.hidden&&age>=0&&age<.62&&settings.quality>=0;
    object.visible=active;
    if(!active)return;
    const budget=settings.quality>=2?count:settings.quality===1?64:32;
    geometry.setDrawRange(0,budget);
    uniforms.age.value=age;
    uniforms.speed.value=clamp(actor.takeoffSpeed??actor.v??25,18,34);
    uniforms.focal.value=view.focal*ratio;
    uniforms.opacity.value=darkness?.62:.46;
    uniforms.wind.value.set(-(actor.wind??0),0,actor.windSide??0);
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0xc8e0ff:dusk?0xffe8d2:0xf4faff);
  }};
}

function valleySmoke() {
  const maxChimneys=6,puffsPer=16,total=maxChimneys*puffsPer;
  const positions=new Float32Array(total*3);
  const meta=new Float32Array(total*3);
  let activeCount=0;
  const geometry=new BufferGeometry();
  const posAttr=new BufferAttribute(positions,3);
  const metaAttr=new BufferAttribute(meta,3);
  geometry.setAttribute('position',posAttr);
  geometry.setAttribute('meta',metaAttr);
  const uniforms={
    clock:{value:0},
    focal:{value:1},
    opacity:{value:0},
    wind:{value:new Vector3()},
    tint:{value:new Color(0xe4ecf2)}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,uniforms,
    vertexShader:`
      attribute vec3 meta;
      uniform float clock,focal,opacity;
      uniform vec3 wind;
      varying float alpha;
      void main(){
        float cycle=6.2+meta.z*2.4;
        float t=fract((clock+meta.x*cycle)/cycle);
        vec3 curl=vec3(sin(clock*.7+meta.y*13.0+t*4.5)*.45*t,t*(7.2+meta.z*3.6),cos(clock*.6+meta.y*11.0+t*4.0)*.45*t);
        vec3 p=position+curl+wind*(t*t*3.2+t*1.1);
        vec4 mv=modelViewMatrix*vec4(p,1.0);
        float dist=max(3.0,-mv.z);
        gl_PointSize=clamp((.42+2.35*pow(t,.75))*focal/dist,2.0,64.0);
        alpha=opacity*smoothstep(0.0,.14,t)*(1.0-smoothstep(.45,1.0,t))*(1.0-smoothstep(180.0,320.0,dist));
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        if(alpha<.006)discard;
        float d=length(gl_PointCoord-.5)*2.0;
        if(d>1.0)discard;
        float soft=pow(1.0-d,1.9);
        gl_FragColor=vec4(tint,soft*alpha);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  function setChimneys(points=[]) {
    const list=points.slice(0,maxChimneys);
    activeCount=list.length;
    let at=0;
    for(let c=0;c<activeCount;c++) {
      const [x,y,z]=list[c];
      for(let k=0;k<puffsPer;k++) {
        positions[at*3]=x;positions[at*3+1]=y+.25;positions[at*3+2]=z;
        meta[at*3]=(k+seeded(6101+c*19+k*3))/puffsPer;
        meta[at*3+1]=seeded(6401+c*23+k*5);
        meta[at*3+2]=seeded(6701+c*29+k*7);
        at++;
      }
    }
    posAttr.needsUpdate=true;
    metaAttr.needsUpdate=true;
    geometry.setDrawRange(0,at);
  }
  return {object,setChimneys,update(view,actor,settings,time,ratio,darkness) {
    object.visible=activeCount>0&&settings.quality>=1;
    if(!object.visible)return;
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.opacity.value=darkness?.15:settings.weather==='fog'?.14:.22;
    uniforms.wind.value.set(-(actor.wind??0)*.85-.35,0,(actor.windSide??0)*.85);
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    uniforms.tint.value.set(darkness?0x9cb2c9:dusk?0xf2ddd0:0xe6eef4);
  }};
}

function stadiumTorches() {
  const maxTorches=10,embersPer=6,perTorch=1+embersPer,total=maxTorches*perTorch;
  const positions=new Float32Array(total*3);
  const meta=new Float32Array(total*3);
  let activeCount=0;
  const geometry=new BufferGeometry();
  const posAttr=new BufferAttribute(positions,3);
  const metaAttr=new BufferAttribute(meta,3);
  geometry.setAttribute('position',posAttr);
  geometry.setAttribute('meta',metaAttr);
  const uniforms={
    clock:{value:0},
    focal:{value:1},
    intensity:{value:0},
    wind:{value:new Vector3()}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms,
    vertexShader:`
      attribute vec3 meta;
      uniform float clock,focal,intensity;
      uniform vec3 wind;
      varying float kind,alpha,lifeT;
      void main(){
        kind=meta.x<.5?0.0:1.0;
        vec3 p=position;
        if(kind<.5){
          float flick=.82+.18*sin(clock*16.0+meta.y*31.0)+.08*sin(clock*29.0+meta.z*47.0);
          p.y+=.12+.04*sin(clock*11.0+meta.y*19.0);
          p+=wind*.06;
          vec4 mv=modelViewMatrix*vec4(p,1.0);
          float dist=max(1.5,-mv.z);
          gl_PointSize=clamp((.58+.14*flick)*focal/dist,3.0,34.0);
          alpha=intensity*flick*(1.0-smoothstep(130.0,260.0,dist));
          lifeT=0.0;
          gl_Position=projectionMatrix*mv;
        } else {
          float cycle=1.1+meta.z*.9;
          float t=fract((clock+meta.x*cycle)/cycle);
          lifeT=t;
          float ang=meta.y*6.28318+clock*2.2;
          p+=vec3(cos(ang)*(.06+t*.32),t*(1.4+meta.z*1.3),sin(ang)*(.06+t*.32))+wind*t*.42;
          vec4 mv=modelViewMatrix*vec4(p,1.0);
          float dist=max(1.5,-mv.z);
          gl_PointSize=clamp((.10+.09*(1.0-t))*focal/dist,1.5,8.0);
          alpha=intensity*smoothstep(0.0,.12,t)*(1.0-smoothstep(.5,1.0,t))*(1.0-smoothstep(120.0,220.0,dist));
          gl_Position=projectionMatrix*mv;
        }
      }`,
    fragmentShader:`
      varying float kind,alpha,lifeT;
      void main(){
        if(alpha<.01)discard;
        float d=length(gl_PointCoord-.5)*2.0;
        if(d>1.0)discard;
        if(kind<.5){
          float core=exp(-d*d*11.0);
          float halo=pow(1.0-d,2.2)*.55;
          vec3 col=mix(vec3(1.0,.38,.06),vec3(1.0,.92,.58),clamp(core*1.5,0.0,1.0));
          gl_FragColor=vec4(col*(core+halo)*alpha,1.0);
        } else {
          float spark=exp(-d*d*8.0);
          vec3 col=mix(vec3(1.0,.86,.42),vec3(1.0,.30,.05),lifeT);
          gl_FragColor=vec4(col*spark*alpha*1.2,1.0);
        }
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  function setTorches(points=[]) {
    const list=points.slice(0,maxTorches);
    activeCount=list.length;
    let at=0;
    for(let i=0;i<activeCount;i++) {
      const [x,y,z]=list[i];
      positions[at*3]=x;positions[at*3+1]=y;positions[at*3+2]=z;
      meta[at*3]=0;meta[at*3+1]=seeded(5209+i*11);meta[at*3+2]=seeded(5309+i*13);
      at++;
      for(let k=0;k<embersPer;k++) {
        positions[at*3]=x;positions[at*3+1]=y+.12;positions[at*3+2]=z;
        meta[at*3]=1+k/embersPer;
        meta[at*3+1]=seeded(5407+i*29+k*5);
        meta[at*3+2]=seeded(5603+i*31+k*7);
        at++;
      }
    }
    posAttr.needsUpdate=true;
    metaAttr.needsUpdate=true;
    geometry.setDrawRange(0,at);
  }
  return {object,setTorches,update(view,actor,settings,time,ratio,darkness) {
    const night=clamp(darkness??0,0,1);
    const dusk=settings.time==='sunset'||settings.time==='dawn'?.55:0;
    const strength=Math.max(night,dusk);
    object.visible=activeCount>0&&strength>.1&&settings.quality>=0;
    if(!object.visible)return;
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.intensity.value=strength;
    uniforms.wind.value.set(-(actor.wind??0)*.35,0,(actor.windSide??0)*.35);
  }};
}

function sparklerFountains() {
  const maxFountains=8,sparksPer=24,total=maxFountains*sparksPer;
  const positions=new Float32Array(total*3);
  const meta=new Float32Array(total*3);
  let activeCount=0;
  const geometry=new BufferGeometry();
  const posAttr=new BufferAttribute(positions,3);
  const metaAttr=new BufferAttribute(meta,3);
  geometry.setAttribute('position',posAttr);
  geometry.setAttribute('meta',metaAttr);
  const uniforms={
    clock:{value:0},
    focal:{value:1},
    intensity:{value:0},
    wind:{value:new Vector3()}
  };
  const material=new ShaderMaterial({
    transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms,
    vertexShader:`
      attribute vec3 meta;
      uniform float clock,focal,intensity;
      uniform vec3 wind;
      varying float alpha,lifeT;
      void main(){
        float cycle=.92+meta.z*.55;
        float t=fract((clock+meta.x*cycle)/cycle);
        lifeT=t;
        float ang=meta.y*6.28318;
        float spread=.45+.85*meta.z;
        float vy=6.8+meta.z*4.2;
        vec3 p=position+vec3(cos(ang)*spread*t,vy*t-4.9*t*t,sin(ang)*spread*t)+wind*t*t*.45;
        vec4 mv=modelViewMatrix*vec4(p,1.0);
        float dist=max(1.5,-mv.z);
        gl_PointSize=clamp((.16+.14*(1.0-t))*focal/dist,2.0,13.0);
        alpha=intensity*smoothstep(0.0,.06,t)*(1.0-smoothstep(.58,1.0,t));
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying float alpha,lifeT;
      void main(){
        if(alpha<.01)discard;
        float d=length(gl_PointCoord-.5)*2.0;
        if(d>1.0)discard;
        float core=exp(-d*d*10.0);
        vec3 col=mix(vec3(1.0,.97,.78),vec3(1.0,.52,.10),lifeT);
        gl_FragColor=vec4(col*core*alpha*1.55,1.0);
      }`
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  function setFountains(points=[]) {
    const list=points.slice(0,maxFountains);
    activeCount=list.length;
    let at=0;
    for(let f=0;f<activeCount;f++) {
      const [x,y,z]=list[f];
      for(let k=0;k<sparksPer;k++) {
        positions[at*3]=x;positions[at*3+1]=y;positions[at*3+2]=z;
        meta[at*3]=k/sparksPer;
        meta[at*3+1]=seeded(8111+f*37+k*5);
        meta[at*3+2]=seeded(8419+f*41+k*7);
        at++;
      }
    }
    posAttr.needsUpdate=true;
    metaAttr.needsUpdate=true;
    geometry.setDrawRange(0,at);
  }
  return {object,setFountains,update(view,actor,settings,time,ratio,darkness) {
    const dusk=settings.time==='sunset'||settings.time==='dawn';
    const showAge=actor.outStart!==undefined?actor.tick-actor.outStart:-1;
    const celeb=(actor.nightCelebration||actor.hsCelebration)&&showAge>=0&&showAge<5.5;
    const env=actor.ceremony?.82:celeb?Math.min(1,showAge/.25)*(1-Math.max(0,(showAge-3.8)/1.7)):0;
    const light=(darkness>.3||dusk)?1:.42;
    object.visible=activeCount>0&&env>.02&&settings.quality>=0;
    if(!object.visible)return;
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.intensity.value=env*light;
    uniforms.wind.value.set(-(actor.wind??0)*.4,0,(actor.windSide??0)*.4);
  }};
}

export function makeParticles(scene,terrain,lamps) {
  const snow=flurries(lamps),powder=spray(terrain),cloud=landingCloud(terrain),gusts=windStreaks(),trails=aeroTrails(),motes=iceMotes(),breath=breathVapor(),mist=lipMist(),trackMist=inrunMist(),flares=stadiumFlares(),flashes=crowdFlashes();
  const launchBurst=takeoffBurst(),smoke=valleySmoke(),torches=stadiumTorches(),fountains=sparklerFountains();
  const all=[snow,powder,cloud,gusts,trails,motes,breath,mist,trackMist,flares,flashes,launchBurst,smoke,torches,fountains];
  scene.add(...all.map(item=>item.object));
  return {dispose(){
    for(const {object} of all){
      scene.remove(object);
      object.geometry.dispose();
      object.material.dispose();
    }
  },setLamps:snow.setLamps,setFlares:flares.setFlares,setFlashes:flashes.setFlashes,setChimneys:smoke.setChimneys,setTorches:torches.setTorches,setFountains:fountains.setFountains,update(view,actor,settings,time,ratio,darkness,contact,skiContacts,cheer=0) {
    snow.update(view,actor,settings,time,ratio,darkness);
    powder.update(view,actor,settings,ratio,darkness,contact,skiContacts);
    cloud.update(view,actor,settings,ratio,darkness,contact);
    gusts.update(actor,settings,time,darkness);
    trails.update(actor,settings,time,darkness);
    motes.update(view,actor,settings,time,ratio,darkness);
    breath.update(view,actor,settings,time,ratio,darkness);
    mist.update(view,actor,settings,time,ratio,darkness);
    trackMist.update(view,actor,settings,time,ratio,darkness);
    flares.update(view,actor,settings,time,ratio,darkness);
    flashes.update(view,settings,time,ratio,darkness,cheer);
    launchBurst.update(view,actor,settings,ratio,darkness);
    smoke.update(view,actor,settings,time,ratio,darkness);
    torches.update(view,actor,settings,time,ratio,darkness);
    fountains.update(view,actor,settings,time,ratio,darkness);
  }};
}
