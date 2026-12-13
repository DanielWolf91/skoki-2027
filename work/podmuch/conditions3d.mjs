import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, ConeGeometry, DataTexture, DoubleSide, DynamicDrawUsage,
  FogExp2, LinearFilter, Mesh, Points, RGBAFormat, ShaderMaterial, SpotLight, Sprite, SpriteMaterial, Vector3, Vector4
} from 'three';

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};

const times={
  dawn:{sun:[.85,.22,-.46],horizon:[.81,.39,.23],zenith:[.045,.15,.34],low:[.19,.24,.38],
    cloud:[.96,.52,.34],glare:[1,.40,.15],fog:0xbcb0b4,ambient:0xb6c7ee,ground:0x75829e,
    direct:0xffbd85,key:2.34,hemi:1.22,fill:.42,exposure:1.08,disc:3.4,night:0},
  day:{sun:[-.48,.82,-.33],horizon:[.36,.58,.83],zenith:[.030,.18,.46],low:[.21,.32,.45],
    cloud:[.96,1.02,1.08],glare:[.64,.43,.25],fog:0xa7c6db,ambient:0xc7e1ff,ground:0x7b8fa4,
    direct:0xffefd9,key:2.96,hemi:1.54,fill:.35,exposure:1.02,disc:5.0,night:0},
  sunset:{sun:[.82,.15,.55],horizon:[.90,.31,.18],zenith:[.060,.105,.30],low:[.22,.20,.30],
    cloud:[1,.48,.33],glare:[1,.31,.13],fog:0xc4a6ae,ambient:0xa6b7e0,ground:0x79758b,
    direct:0xffa76d,key:2.65,hemi:1.12,fill:.44,exposure:1.13,disc:4.1,night:0},
  night:{sun:[.69,.48,.50],horizon:[.023,.051,.105],zenith:[.003,.010,.041],low:[.011,.021,.046],
    cloud:[.026,.047,.090],glare:[.052,.087,.17],fog:0x273a58,ambient:0xb3c8eb,ground:0x526682,
    direct:0xb4cbff,key:.48,hemi:.66,fill:.30,exposure:1.14,disc:1.38,night:1}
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
  function apply(selection,key,hemi,fill,time,settings,view,actor) {
    for(const {beam} of banks)beam.material.uniforms.clock.value=time;
    const id=selection.day+'-'+selection.weather;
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
    sun.fromArray(current.sun).normalize();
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
    scene.fog.color.copy(fogHue).lerp(weatherTint,haze);
    scene.fog.density=currentWeather.fog;
    for(let i=0;i<banks.length;i++) {
      const {lamp,halo,bulb,beam}=banks[i];
      lamp.visible=halo.visible=bulb.visible=current.night===1;
      if(!current.night)beam.visible=false;
      lamp.intensity=i===0?475:i<4?600:i<6?970:1310;

      beam.material.uniforms.mist.value=haze;
      beam.material.uniforms.strength.value=.041+haze*.25;
    }
    environment(selection.day,cover);
  }
  return {apply,sun,bloomSources:banks.map(bank=>bank.glow),setLamps(positions) {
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
  ${airborne?'varying float illuminated;':''}
  void main() {
    vec2 p=(gl_PointCoord-.5)*2.0;
    float rad=dot(p,p);
    vec2 q=vec2(dot(p,grainAxis),dot(p,vec2(-grainAxis.y,grainAxis.x)));
    ${airborne?`
    // Faceted, tumbling flakes resolve only close to the camera.
    q.y*=1.24;
    float edge=max(abs(q.x),dot(abs(q),vec2(.5,.866)));
    float coverage=1.0-smoothstep(.48,.92,edge);`:`
    // A compact grain with an irregular fringe of powder.
    float clump=length(q*vec2(.92,1.18))+.11*sin(q.x*7.0+q.y*3.0)*sin(q.y*5.0);
    float coverage=.68*(1.0-smoothstep(.27,.93,clump))+.32*(1.0-smoothstep(.13,.5,clump));`}
    float a=mix(1.0-smoothstep(.03,1.0,rad),coverage,resolved)*visibleAmount;
    if(a<.018) discard;
    gl_FragColor=vec4(${airborne?'mix(tint,vec3(1.30,1.27,1.23),illuminated*.86)':'tint'},a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;}

function flurries(lamps) {
  const count=1280,values=new Float32Array(count*3);
  for(let i=0;i<values.length;i++) values[i]=seeded(i);
  const geometry=new BufferGeometry();
  geometry.setAttribute('position',new BufferAttribute(values,3));
  const lights=lamps.map(()=>new Vector3()),directions=lamps.map(()=>new Vector3());
  const uniforms={clock:{value:new Vector4()},origin:{value:new Vector3()},tint:{value:new Color(0xeaf6ff)},
    lights:{value:lights},directions:{value:directions},dark:{value:0}};
  function setLamps(positions) {
    positions.forEach(({source,target},i)=>{
      lights[i].fromArray(source);
      directions[i].fromArray(target).sub(lights[i]).normalize();
    });
  }
  setLamps(lamps);
  const material=new ShaderMaterial({uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      uniform vec4 clock;
      uniform vec3 origin;
      uniform vec3 lights[${lamps.length}],directions[${lamps.length}];
      uniform float dark;
      varying float visibleAmount,illuminated,resolved;
      varying vec2 grainAxis;
      void main() {
        float angle=position.x*27.0+clock.x*(.7+position.z);
        vec3 volume=vec3(56.0,27.0,46.0);
        float s=.44+position.z*.94;
        vec3 stepWind=clock.x*vec3(-clock.y*(.48+s*.40),-s,clock.w*(.55+s*.40)+position.x*.43);
        vec3 p=mod(position*volume+stepWind-origin+volume*.5,volume)-volume*.5;
        p.x+=sin(clock.x*1.82+position.y*105.0)*.52;
        p.z+=cos(clock.x+position.z*94.0)*.59;
        vec4 mv=viewMatrix*vec4(origin+p,1.0);
        float depth=-mv.z;
        float edge=max(max(abs(p.x)/28.0,abs(p.y)/13.5),abs(p.z)/23.0);
        visibleAmount=(1.0-smoothstep(.76,1.0,edge))*smoothstep(.65,2.2,depth)
          *(1.0-smoothstep(14.0,28.0,depth))*(.35+position.y*.56);
        illuminated=0.0;
        if(dark>.5) {
          for(int i=0;i<${lamps.length};i++){
            vec3 fromLight=origin+p-lights[i];
            float len=max(length(fromLight),.1);
            float cone=smoothstep(.82,.96,dot(fromLight/len,directions[i]));
            illuminated=max(illuminated,cone*(1.0-smoothstep(24.0,86.0,len)));
          }
          visibleAmount*=.33+illuminated*1.94;
        }
        gl_PointSize=clamp((.024+position.z*.047)*clock.z/max(depth,.5),1.4,14.0);
        resolved=smoothstep(2.5,6.0,gl_PointSize);
        grainAxis=vec2(cos(angle),sin(angle));
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:snowFragment(true)
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,setLamps,update(view,actor,settings,time,ratio,darkness) {
    object.visible=settings.weather==='snow';
    if(!object.visible) return;
    const budget=settings.quality===2?count:settings.quality===1?870:485;
    geometry.setDrawRange(0,Math.round(budget*(settings.renderScale??1)*(settings.snowfall??1)));
    uniforms.origin.value.fromArray(view.eye);
    uniforms.clock.value.set(time,actor.wind,view.focal*ratio,actor.windSide);
    uniforms.tint.value.set(darkness?0xc6dff7:0xf2f7ff);
    uniforms.dark.value=darkness;
  }};
}

const powderSamples=Array.from({length:145},(_,i)=>({
  delay:seeded(i*5)*.18,back:2.6+seeded(i*5+1)*5.6,side:(seeded(i*5+2)-.5)*6.5,
  lift:.82+seeded(i*5+3)*3.2,size:.028+seeded(i*5+4)*.103
}));
function spray(terrain) {
  const positions=new Float32Array(powderSamples.length*3),visuals=new Float32Array(powderSamples.length*2);
  const geometry=new BufferGeometry();
  const position=new BufferAttribute(positions,3).setUsage(DynamicDrawUsage);
  const visual=new BufferAttribute(visuals,2).setUsage(DynamicDrawUsage);
  geometry.setAttribute('position',position);
  geometry.setAttribute('flake',visual);
  const uniforms={focal:{value:800},tint:{value:new Color(0xebf3ff)}};
  const material=new ShaderMaterial({uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec2 flake;
      uniform float focal;
      varying float visibleAmount,resolved;
      varying vec2 grainAxis;
      void main() {
        float angle=flake.x*97.0;
        vec4 mv=modelViewMatrix*vec4(position,1.0);
        gl_PointSize=clamp(flake.x*focal/max(.35,-mv.z),1.0,32.0);
        visibleAmount=flake.y;
        resolved=smoothstep(2.5,6.0,gl_PointSize);
        grainAxis=vec2(cos(angle),sin(angle));
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:snowFragment(false)
  });
  const object=new Points(geometry,material);
  object.frustumCulled=false;
  object.visible=false;
  return {object,update(view,actor,settings,ratio,darkness,{age,impact,skid,fall,powder},skiContacts) {
    const braking=skid>.035;
    const down=impact>0;
    const launchAge=actor.tick-actor.flightStart;
    const launch=actor.state==='flight'&&launchAge>=0&&launchAge<.42;
    object.visible=braking||down||launch;
    if(!object.visible) return;
    const budget=settings.quality===2?145:settings.quality===1?102:61;
    const speed=actor.touchdownSpeed??actor.v;
    const strength=braking?skid:down?impact:1;
    const max=powder?0:braking?budget:down?Math.floor(budget*mix(.54,1,clamp(impact-.57,0,1))):29;
    const spread=braking?1+skid*.55:fall?2.5:actor.landing==='Telemark'?.55:1.18;
    const yaw=braking?actor.yaw||0:actor.touchdownYaw||0;
    const cos=Math.cos(yaw),sin=Math.sin(yaw);
    let count=0;
    if(powder) for(const {x,y,z,size,opacity} of powder) {
      position.setXYZ(count,x,y,z);
      visual.setXY(count,size,opacity);
      count++;
    }
    for(let i=0;i<max;i++) {
      const sample=powderSamples[i],life=(braking?.23:down?(fall?.59:.32):.25)+sample.size*2.8;
      const delay=sample.delay*(down?(fall?1.45:.67):.43);
      const t=braking?(actor.tick*.81+sample.delay*9.4)%life:(down?age:launchAge)-delay;
      if(t<=0||t>=life) continue;
      const decay=ease(0,.035,t)*(1-ease(life*.25,life,t));
      const blade=i%2?1:-1;
      const ski=braking?skiContacts?.[i%2]:null;
      const tail=-.43-sample.delay*1.8+(!braking&&down?blade*(actor.touchdownPose?.stride??0):0);
      const edgeX=tail*cos-blade*.29*sin,edgeZ=tail*sin+blade*.29*cos;
      const x=braking?(ski?ski.x+tail*Math.cos(ski.angle):actor.x+edgeX)-t*(actor.v*.47+sample.back):
        down?actor.touchdownX+edgeX+delay*speed+t*(speed*.33-sample.back):-.45-t*(sample.back+3.7);
      const lift=Math.max(0,t*sample.lift*(braking?.70+skid:strength)-4.8*t*t)*(braking?.78:down?(fall?.64:1):.48);
      const y=(braking||down?terrain(x):.02-x*.183)+.055+lift;
      const fan=braking?(actor.runout?.plow?blade:-Math.sign(yaw)||blade)*skid*5.2:0;
      const z=braking?(ski?ski.z+tail*Math.sin(ski.angle):actor.z+edgeZ)+t*(sample.side*spread+fan):
        down?actor.touchdownZ+edgeZ+delay*(actor.touchdownVZ??0)+t*sample.side*spread:blade*.29+t*sample.side*.47;
      const size=sample.size*(1+t*2.8)*(braking?1+skid*1.20:Math.sqrt(strength));
      const opacity=decay*(braking?.92*skid:down?.57*strength:.36);
      position.setXYZ(count,x,y,z);
      visual.setXY(count,size,opacity);
      count++;
    }
    geometry.setDrawRange(0,count);
    position.needsUpdate=visual.needsUpdate=true;
    uniforms.focal.value=view.focal*ratio;
    uniforms.tint.value.set(darkness?0xb9d1f2:0xf3f9ff);
  }};
}

export function makeParticles(scene,terrain,lamps) {
  const snow=flurries(lamps),powder=spray(terrain);
  scene.add(snow.object,powder.object);
  return {setLamps:snow.setLamps,update(view,actor,settings,time,ratio,darkness,contact,skiContacts) {
    snow.update(view,actor,settings,time,ratio,darkness);
    powder.update(view,actor,settings,ratio,darkness,contact,skiContacts);
  }};
}
