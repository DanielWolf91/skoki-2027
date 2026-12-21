import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, ConeGeometry, DataTexture, DoubleSide,
  FogExp2, LineSegments, LinearFilter, Mesh, Points, RGBAFormat, ShaderMaterial, SpotLight, Sprite, SpriteMaterial, Vector3, Vector4
} from 'three';

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};

const times={
  dawn:{sun:[1,.078,-.25],horizon:[.81,.39,.23],zenith:[.045,.15,.34],low:[.19,.24,.38],
    cloud:[.96,.52,.34],glare:[1,.40,.15],fog:0xbcb0b4,ambient:0xb6c7ee,ground:0x75829e,
    direct:0xffbd85,key:2.34,hemi:1.22,fill:.42,exposure:1.08,disc:3.4,night:0},
  day:{sun:[-.48,.82,-.33],horizon:[.36,.58,.83],zenith:[.030,.18,.46],low:[.21,.32,.45],
    cloud:[.96,1.02,1.08],glare:[.64,.43,.25],fog:0xa7c6db,ambient:0xc7e1ff,ground:0x7b8fa4,
    direct:0xffefd9,key:2.96,hemi:1.54,fill:.35,exposure:1.02,disc:5.0,night:0},
  sunset:{sun:[1,.073,.28],horizon:[.90,.31,.18],zenith:[.060,.105,.30],low:[.22,.20,.30],
    cloud:[1,.48,.33],glare:[1,.31,.13],fog:0xc4a6ae,ambient:0xa6b7e0,ground:0x79758b,
    direct:0xffa76d,key:2.65,hemi:1.12,fill:.44,exposure:1.13,disc:4.1,night:0},
  night:{sun:[1,.076,-.19],horizon:[.018,.042,.096],zenith:[.002,.008,.034],low:[.009,.018,.041],
    cloud:[.022,.042,.085],glare:[.048,.082,.16],fog:0x1f314e,ambient:0xa8bfe6,ground:0x4b5f7a,
    direct:0xb4cbff,key:.52,hemi:.62,fill:.28,exposure:1.14,disc:1.38,night:1}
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
  let selected='',current=times.day,currentWeather=weather.clear;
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
          float density=0.;
          for(int i=0;i<8;i++){
            vec3 p=start+dir*((float(i)+.33+.34*jitter)*ds);
            float h=.5-p.y,r=length(p.xz)/max(.001,h);
            if(r>1.||h>1.)break;
            float drift=sin(17.*p.x+8.*p.z+clock*.45)*sin(21.*p.y-6.*p.z+clock*.31);
            float light=(1.-smoothstep(.10,.99,r))*(1.-smoothstep(.61,1.,h));
            density+=light*(1.+.27*mist*drift)*ds/(.18+h*h*2.7);
          }
          gl_FragColor=vec4(tint,1.-exp(-density*strength));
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
  function apply(selection,key,hemi,fill,time,settings,view,actor,hillId,clearMenu=false) {
    for(const {beam} of banks)beam.material.uniforms.clock.value=time;
    const id=selection.day+'-'+selection.weather+'-'+hillId+'-'+(clearMenu?'m':'g');
    if(id===selected&&!current.night)return;
    const changed=id!==selected;
    selected=id;
    current=times[selection.day]||times.day;
    currentWeather=weather[selection.weather]||weather.clear;
    if(current.night) {
      // Meter the floodlit snow in the camera direction. A soft shoulder preserves
      // highlights during close-ups. Avoid ray marching off-camera beams under load.
      const down=Math.max(0,-view.forward[1]);
      const rich=settings.quality>0&&(!settings.adaptive||settings.renderScale>=.72);
      renderer.toneMappingExposure=current.exposure*(1-.12*down+.045*Number(!!actor.ceremony));
      for(const {beam,halo,bulb,lamp} of banks) {
        const d=lamp.position.distanceToSquared(cameraPoint.fromArray(view.eye));
        const haloSize=4.2+currentWeather.haze*6.4;
        halo.scale.setScalar(haloSize*(.62+.38*Math.min(1,Math.sqrt(d)/65)));
        halo.material.opacity=(.28+currentWeather.haze*.29)*Math.min(1,d/105);
        bulb.material.opacity=.98;
        beam.visible=rich||d<55**2;
      }
    }
    if(!changed)return;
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
    if(!current.night)renderer.toneMappingExposure=current.exposure;
    key.color.set(current.direct);
    key.intensity=current.key*currentWeather.key;
    key.shadow.intensity=mix(.77,.33,cover);
    key.shadow.normalBias=current.night?.062:.040;
    key.shadow.radius=1.55+cover*3.5;
    hemi.color.set(current.ambient);
    hemi.groundColor.set(current.ground).lerp(hemi.color,current.night?.13:.24);
    hemi.intensity=current.hemi+diffuse;
    fill.intensity=current.fill+diffuse*.19;
    fogHue.set(current.fog);
    weatherTint.set(current.night?0x354761:0xc2d0db);
    scene.fog.color.copy(fogHue).lerp(weatherTint,clearMenu?Math.min(haze,.35):haze);
    scene.fog.density=clearMenu?Math.min(currentWeather.fog,.00145):currentWeather.fog;
    for(let i=0;i<banks.length;i++) {
      const {lamp,halo,bulb,beam}=banks[i];
      lamp.visible=halo.visible=bulb.visible=current.night===1;
      if(!current.night)beam.visible=false;
      lamp.intensity=i===0?475:i<4?600:i<6?970:1310;

      beam.material.uniforms.mist.value=haze;
      beam.material.uniforms.strength.value=.056+haze*.28;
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
  ${airborne?'varying float illuminated,stretch;':''}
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
    // A compact grain with an irregular fringe of powder.
    float clump=length(q*vec2(.92,1.18))+.11*sin(q.x*7.0+q.y*3.0)*sin(q.y*5.0);
    float coverage=.68*(1.0-smoothstep(.27,.93,clump))+.32*(1.0-smoothstep(.13,.5,clump));`}
    float a=mix(1.0-smoothstep(.03,1.0,rad),coverage,resolved)*visibleAmount;
    if(a<.018) discard;
    gl_FragColor=vec4(${airborne?'mix(tint,vec3(1.16,1.15,1.13),illuminated*.65)':'tint'},a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;}

function flurries(lamps) {
  const count=1100;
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
    tint:{value:new Color(0xeaf6ff)},lights:{value:lights},directions:{value:directions},dark:{value:0}};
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
      uniform vec3 origin,relFlow;
      uniform vec3 lights[${lamps.length}],directions[${lamps.length}];
      uniform float dark;
      varying float alpha,illuminated;
      void main() {
        vec3 volume=vec3(54.0,26.0,44.0);
        float fallSpeed=1.15+position.z*1.15;
        vec3 stepWind=vec3(-clock.y*(.55+fallSpeed*.34),-clock.x*fallSpeed,clock.w*(.55+fallSpeed*.34)+clock.x*(position.x-.5)*.32);
        vec3 p=mod(position*volume+stepWind-origin+volume*.5,volume)-volume*.5;
        float speed=length(relFlow);
        float swayFade=1.0-smoothstep(4.0,18.0,speed);
        p.x+=sin(clock.x*1.65+position.y*105.0)*.34*swayFade;
        p.z+=cos(clock.x*1.15+position.z*94.0)*.38*swayFade;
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
        // Soft tail fade -> crisp head tip, low overall intensity so the jump stays clear.
        alpha=fade*mix(.02,.32,end)*(.58+.42*position.y);
        gl_Position=clip;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha,illuminated;
      void main() {
        if(alpha<.012) discard;
        vec3 col=mix(tint,vec3(1.18,1.16,1.14),illuminated*.55);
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
    const budget=settings.quality===2?count:settings.quality===1?620:280;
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
  const capacity=384;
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
      varying float visibleAmount,resolved;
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
        float delay=landing?.014+position.x*.083+(telemark&&foot==0?.032:0.0):
          position.x*(fall?.26:.077);
        float life=landing?.16+.18*shape.z:(fall?.59:.23)+.32*shape.y;
        if(!launch)life*=1.0+.32*freshSnow;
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
        float lift=.82+3.2*shape.x;
        float diameter=.028+shape.y*.103;
        float intensity=1.0;
        if(landing){
          float eject=side*mix(.18,1.45,position.z)*(.68+.32*strength)*load;
          xz+=vec2(speed*(delay+t*mix(.61,.86,position.y)),lateral*(delay+t*.7))+across*t*eject;
          lift=mix(.65,2.2,shape.x)*sqrt(strength)*load*(telemark?.82:1.04);
          diameter=mix(.036,.104,shape.y)*(1.0+t*2.0);
          intensity=(.21+.26*strength)*load;
        }else if(braking){
          xz+=t*vec2(-speed*.47-vx,vz*(1.0+strength*.55)+(fan==0.0?side:fan)*strength*5.2);
          lift*=.70+strength;
          diameter*=1.0+strength*1.20;
          intensity=.78*strength;
        }else if(fall){
          xz+=vec2(delay*speed+t*(speed*.33-vx),delay*lateral+t*vz*2.5);
          lift*=strength;
          diameter*=sqrt(strength);
          intensity=.46*strength;
        }else{
          xz+=t*vec2(-vx-3.7,vz*.47);
          lift*=.69+.38*strength;
          intensity=.16+.25*strength;
        }
        if(!launch){
          lift*=.76+.24*softSnow+.37*freshSnow;
          diameter*=.78+.22*softSnow+.28*freshSnow;
          intensity*=.62+.38*softSnow+.37*freshSnow;
        }
        xz+=wind.xz*t*t*(.46+.6*shape.z);
        float height=max(0.0,t*lift-4.9*t*t);
        if(!landing){
          height*=braking?.78:fall?.64:.48;
          diameter*=1.0+t*2.8;
        }
        float y=launch?.075-xz.x*.183:surface(xz.x)+.034;
        vec4 mv=modelViewMatrix*vec4(xz.x,y+height,xz.y,1.0);
        gl_PointSize=clamp(diameter*focal/max(.35,-mv.z),1.0,32.0);
        float decay=smoothstep(0.0,.026,t)*(1.0-smoothstep(life*.22,life,t));
        visibleAmount=decay*intensity*smoothstep(.35,1.2,-mv.z);
        resolved=smoothstep(2.5,6.0,gl_PointSize);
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
    const budget=settings.quality===2?capacity:settings.quality===1?210:90;
    const {soft,fresh}=settings.snow;
    const density=.62+.17*soft+.21*fresh;
    const particles=launch?.23:landing?.53*density:density;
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
    uniforms.tint.value.set(darkness?0xb9d1f2:0xf3f9ff);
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
        float cycle=2.45;
        float t=fract((clock+seed.x*cycle)/cycle);
        float puff=smoothstep(0.,.14,t)*(1.-smoothstep(.38,1.,t));
        vec3 p=origin+vec3(.12+t*.28+seed.y*.06,.02+t*.26+seed.z*.05,(seed.z-.5)*.08);
        p+=wind*t*.18;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.,-mv.z);
        gl_PointSize=clamp((.09+.28*t)*focal/dist,1.5,54.);
        alpha=puff*opacity*(1.-t*.35);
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
    const budget=settings.quality===2?count:settings.quality===1?20:10;
    geometry.setDrawRange(0,budget);
    uniforms.origin.value.set(actor.x+.16,actor.y+1.46,actor.z||0);
    uniforms.wind.value.set(-(actor.wind??0)*.35,0,(actor.windSide??0)*.35);
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.opacity.value=clamp(.22*cold,0,.32);
    uniforms.tint.value.set(darkness?0xc8dcf7:0xf2f7ff);
  }};
}

function lipMist() {
  const count=44,seeds=new Float32Array(count*3);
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
      varying float alpha;
      void main(){
        float life=1.4+seed.x*1.1;
        float t=fract((clock+seed.y*life)/life);
        vec3 base=vec3(-1.35+seed.x*1.45,.08+seed.y*.22,(seed.z-.5)*4.6);
        vec3 p=base+wind*t*1.15+vec3(t*.85,t*.36-t*t*.42,sin(clock*1.7+seed.x*9.)*.18*t);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.5,-mv.z);
        gl_PointSize=clamp((.35+t*.85)*focal/dist,1.5,72.);
        alpha=smoothstep(0.,.18,t)*(1.-smoothstep(.45,1.,t))*opacity;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=pow(1.-d,2.2);
        gl_FragColor=vec4(tint,soft*alpha);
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
    const budget=settings.quality===2?count:settings.quality===1?28:14;
    geometry.setDrawRange(0,budget);
    uniforms.wind.value.set(-(actor.wind??0),0,actor.windSide??0);
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.opacity.value=.16*strength;
    uniforms.tint.value.set(darkness?0xb8cff0:0xf4f9ff);
  }};
}

function stadiumFlares() {
  const maxFlares=6;
  const smokePerFlare=10;
  const total=maxFlares*(1+smokePerFlare);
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
      varying float isCore;
      varying float alpha;
      varying float lifeT;
      void main(){
        isCore=step(meta.x,.5);
        vec3 p=position;
        float t=0.;
        if(isCore>.5){
          float flicker=.84+.16*sin(clock*13.7+meta.y*19.)*cos(clock*7.3+meta.y*11.);
          alpha=intensity*flicker;
          lifeT=0.;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          float dist=max(2.,-mv.z);
          gl_PointSize=clamp(5.2*focal/dist,10.,96.);
          gl_Position=projectionMatrix*mv;
        } else {
          float cycle=2.8+meta.z*1.1;
          t=fract((clock+meta.x*cycle)/cycle);
          lifeT=t;
          p+=vec3(sin(clock*1.4+meta.y*15.)*.45*t,t*5.4+meta.z*.6,cos(clock*1.1+meta.y*13.)*.35*t);
          p+=wind*t*1.25;
          alpha=intensity*smoothstep(0.,.18,t)*(1.-smoothstep(.35,1.,t))*.28;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          float dist=max(2.,-mv.z);
          gl_PointSize=clamp((2.2+t*6.8)*focal/dist,6.,120.);
          gl_Position=projectionMatrix*mv;
        }
      }`,
    fragmentShader:`
      varying float isCore;
      varying float alpha;
      varying float lifeT;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        if(isCore>.5){
          float core=exp(-d*d*18.);
          float halo=pow(1.-d,2.4)*.42;
          vec3 col=mix(vec3(1.,.26,.04),vec3(1.,.94,.72),clamp(core*1.6,0.,1.));
          gl_FragColor=vec4(col*(core+halo)*alpha,1.);
        } else {
          float soft=pow(1.-d,2.0);
          vec3 col=mix(vec3(1.,.38,.12),vec3(.62,.30,.24),lifeT);
          gl_FragColor=vec4(col*soft*alpha,1.);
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
    }
    posAttr.needsUpdate=true;
    metaAttr.needsUpdate=true;
    geometry.setDrawRange(0,at);
  }
  return {object,setFlares,update(view,actor,settings,time,ratio,darkness) {
    const night=clamp(darkness??0,0,1);
    const dusk=settings.time==='sunset'||settings.time==='dawn'?.35:0;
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
      varying float alpha;
      void main(){
        float rate=mix(1.4,4.2,cheer);
        float cycle=fract(clock*rate*meta.y+meta.x*11.3);
        float burst=smoothstep(.962,1.0,cycle);
        alpha=intensity*burst*(.65+.55*cheer);
        vec4 mv=modelViewMatrix*vec4(position,1.);
        float dist=max(2.,-mv.z);
        gl_PointSize=clamp((2.6+2.8*cheer)*focal/dist,3.,34.);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`
      varying float alpha;
      void main(){
        if(alpha<.02)discard;
        vec2 q=(gl_PointCoord-.5)*2.;
        float d=dot(q,q);
        if(d>1.)discard;
        float core=exp(-d*12.);
        float star=exp(-abs(q.x)*11.)*exp(-abs(q.y)*3.2)+exp(-abs(q.y)*11.)*exp(-abs(q.x)*3.2);
        vec3 col=vec3(.92,.96,1.)*(core+star*.35)*alpha;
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
    const budget=settings.quality===2?activeCount:settings.quality===1?Math.min(activeCount,32):Math.min(activeCount,18);
    geometry.setDrawRange(0,budget);
    uniforms.clock.value=time;
    uniforms.focal.value=view.focal*ratio;
    uniforms.intensity.value=night;
    uniforms.cheer.value=clamp(cheer,0,1);
  }};
}

export function makeParticles(scene,terrain,lamps) {
  const snow=flurries(lamps),powder=spray(terrain),breath=breathVapor(),mist=lipMist(),flares=stadiumFlares(),flashes=crowdFlashes();
  scene.add(snow.object,powder.object,breath.object,mist.object,flares.object,flashes.object);
  return {dispose(){
    for(const {object} of [snow,powder,breath,mist,flares,flashes]){
      scene.remove(object);
      object.geometry.dispose();
      object.material.dispose();
    }
  },setLamps:snow.setLamps,setFlares:flares.setFlares,setFlashes:flashes.setFlashes,update(view,actor,settings,time,ratio,darkness,contact,skiContacts,cheer=0) {
    snow.update(view,actor,settings,time,ratio,darkness);
    powder.update(view,actor,settings,ratio,darkness,contact,skiContacts);
    breath.update(view,actor,settings,time,ratio,darkness);
    mist.update(view,actor,settings,time,ratio,darkness);
    flares.update(view,actor,settings,time,ratio,darkness);
    flashes.update(view,settings,time,ratio,darkness,cheer);
  }};
}
