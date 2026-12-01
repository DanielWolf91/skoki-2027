import {
  ACESFilmicToneMapping, BackSide, BufferAttribute, BufferGeometry, Color,
  DirectionalLight, DoubleSide, DynamicDrawUsage, HemisphereLight, Matrix4, Mesh,
  MeshPhysicalMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PMREMGenerator,
  Scene, ShaderMaterial, SphereGeometry, SRGBColorSpace, Vector2, Vector3, Vector4, WebGLRenderer
} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkeleton} from 'three/addons/utils/SkeletonUtils.js';
import {unzlibSync} from 'three/addons/libs/fflate.module.js';
import {makeBroadcastEffects} from './broadcast3d.mjs';
import {makeConditions,makeParticles} from './conditions3d.mjs';
import {makeMountainMaterial,makeSceneryMaterial,makeSnowMaterial,makeSurfaceTiles,
  reliefFunction,surfaceLayers,tileNormalFunction,tileUniform} from './surfaces3d.mjs';

const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const lightDirection=new Vector3(-.48,.82,-.33).normalize();

function boneBasis(start,end,right,axis,across,out,turn=0) {
  axis.subVectors(end,start).normalize();
  across.set(-Math.sin(turn),0,Math.cos(turn));
  across.addScaledVector(axis,-across.dot(axis)).normalize();
  right.crossVectors(axis,across).normalize();
  return out.makeBasis(right,axis,across);
}

const wordmarkMasks=[0b111100111001111,0b101101110101101,0b111101101101111,0b101101110101101,0b111010010010111,
  0,0b111001111100111,0b111101101101111,0b111001111100111,0b111001001001001];
const restCoordinates=`varying vec3 podmuchRest;
  uniform vec3 podmuchSuit,podmuchLegs,podmuchHelmet,podmuchFlex;
  uniform vec2 podmuchBib;
  uniform float podmuchTeamLivery;
  float inkBox(vec2 p,vec2 center,vec2 extent,float roundness) {
    vec2 q=abs(p-center)-extent+roundness;
    float sd=length(max(q,0.0))+min(max(q.x,q.y),0.0)-roundness;
    return 1.0-smoothstep(-max(fwidth(sd)*.70,.00045),max(fwidth(sd)*.70,.00045),sd);
  }
  float bibDigit(vec2 p,float digit) {
    float mask=digit<.5?63.0:digit<1.5?6.0:digit<2.5?91.0:digit<3.5?79.0:digit<4.5?102.0:
      digit<5.5?109.0:digit<6.5?125.0:digit<7.5?7.0:digit<8.5?127.0:111.0;
    float n=0.0;
    for(int i=0;i<7;i++) {
      float bit=mod(floor(mask/exp2(float(i))),2.0);
      bool horizontal=i==0||i==3||i==6;
      vec2 center=i==0?vec2(0,.048):i==3?vec2(0,-.048):i==6?vec2(0):
        vec2(i==1||i==2?.023:-.023,i==1||i==5?.024:-.024);
      vec2 extent=horizontal?vec2(.023,.008):vec2(.008,.023);
      n=max(n,bit*inkBox(p,center,extent,.003));
    }
    return n;
  }
  float teamWordmark(vec2 p) {
    vec2 pixel=floor(vec2((p.x+.097)/.005, (1.393-p.y)/.004));
    if(pixel.x<0.0||pixel.x>=39.0||pixel.y<0.0||pixel.y>=5.0) return 0.0;
    float letter=floor(pixel.x/4.0),col=mod(pixel.x,4.0);
    if(col>=3.0) return 0.0;
    float mask=0.0;
    ${wordmarkMasks.map((bits,i)=>`if(letter==${i}.0) mask=${bits}.0;`).join('\n')}
    return mod(floor(mask/exp2(14.0-(pixel.y*3.0+col))),2.0);
  }`;
const finishCode={
  cloth:`
    vec3 p=podmuchRest;
    float width=abs(p.z);
    float upper=smoothstep(.92,.98,p.y);
    vec3 base=mix(vec3(.008,.019,.040),vec3(.413,.017,.020),upper);
    vec3 tint=mix(podmuchLegs,podmuchSuit,upper);
    float pattern=.23+.77*clamp(dot(diffuseColor.rgb,vec3(.26,.56,.18))/max(.004,dot(base,vec3(.26,.56,.18))),0.0,1.47);
    diffuseColor.rgb=tint*pattern;
    if(podmuchTeamLivery>0.5) {
      float shoulderEdge=p.y+.53*p.x-1.249;
      float shoulderWidth=smoothstep(.174,.212,width);
      float thighEdge=width-(.172+.105*(.92-p.y)-.17*p.x);
      float legLength=smoothstep(.13,.20,p.y)*(1.0-smoothstep(.94,1.02,p.y));
      float shoulderPanel=smoothstep(-.004,.004,shoulderEdge)*shoulderWidth;
      float sidePanel=smoothstep(-.005,.007,thighEdge)*legLength;
      float piping=max((1.0-smoothstep(.002,.006,abs(shoulderEdge)))*shoulderWidth,
        (1.0-smoothstep(.002,.006,abs(thighEdge)))*legLength);
      diffuseColor.rgb=mix(podmuchLegs,podmuchSuit,max(shoulderPanel,sidePanel))*pattern;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.65,.63),piping*.91);
    }
    vec2 panel=vec2(p.x>0.0?-p.z:p.z,p.y);
    float bib=inkBox(panel,vec2(0,1.286),vec2(.136,.117),.026);
    float torsoSide=smoothstep(.055,.091,abs(p.x));
    float bibCoverage=bib*torsoSide;
    float seam=bib-inkBox(panel,vec2(0,1.286),vec2(.130,.111),.022);
    float bar=inkBox(panel,vec2(0.0,1.366),vec2(.075,.009),.004);
    float badge=inkBox(panel,vec2(.085,1.365),vec2(.016,.011),.004);
    float number=0.0;
    if(bibCoverage>0.0) {
      vec2 center=panel-vec2(0,1.284);
      float value=podmuchBib.x;
      number=value<10.0?bibDigit(center,value):max(
        bibDigit(center+vec2(.036,0),floor(value/10.0)),
        bibDigit(center-vec2(.036,0),mod(value,10.0)));
    }
    vec3 bibColor=mix(vec3(.78,.83,.86),vec3(.94,.65,.027),podmuchBib.y);
    vec3 canvasColor=mix(bibColor,vec3(.06,.12,.19),max(bar*.68,number));
    canvasColor=mix(canvasColor,vec3(.55,.038,.052),badge);
    if(podmuchTeamLivery>0.5&&bibCoverage>0.0) {
      float stroke=panel.y-.27*panel.x;
      float ribbon=inkBox(vec2(panel.x,stroke),vec2(0,1.185),vec2(.14,.014),.004);
      float aqua=inkBox(vec2(panel.x,stroke),vec2(0,1.164),vec2(.14,.004),.002);
      canvasColor=mix(bibColor,podmuchSuit,ribbon);
      canvasColor=mix(canvasColor,vec3(.027,.63,.60),aqua);
      canvasColor=mix(canvasColor,vec3(.012,.024,.043),max(teamWordmark(panel),number));
    }
    canvasColor*=1.0-seam*.24;
    diffuseColor.rgb=mix(diffuseColor.rgb,canvasColor,bibCoverage);
    float legJoin=width-.189-abs(p.x)*.29;
    float leg=smoothstep(.23,.32,p.y)*(1.0-smoothstep(.90,1.04,p.y));
    float legEdge=(1.0-smoothstep(.001,.004,abs(legJoin)))*leg;
    float legStitch=(1.0-smoothstep(.001,.0035,abs(legJoin-.008)))*leg;
    float shoulder=smoothstep(.98,1.16,p.y)*smoothstep(.167,.245,width);
    float armJoin=p.x+.037+.23*(p.y-1.26);
    float armEdge=(1.0-smoothstep(.001,.006,abs(armJoin)))*shoulder;
    float armStitch=(1.0-smoothstep(.001,.004,abs(armJoin-.009)))*shoulder;
    float stitchPhase=p.y*1060.0;
    float stitches=smoothstep(-.18,.33,sin(stitchPhase));
    float stitch=mix(.83,mix(.65,1.0,stitches),1.0-smoothstep(.65,2.4,fwidth(stitchPhase)));
    diffuseColor.rgb*=1.0-.34*max(legEdge,armEdge);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.32,.39),max(legStitch,armStitch)*stitch*.49);
    float weaveA=dot(p,vec3(532.0,109.0,-235.0));
    float weaveB=dot(p,vec3(-248.0,466.0,153.0));
    float threadFade=1.0-smoothstep(.58,2.4,max(fwidth(weaveA),fwidth(weaveB)));
    float thread=sin(weaveA)*sin(weaveB)*threadFade;
    diffuseColor.rgb*=1.0+thread*.13;
    float knee=(1.0-smoothstep(.016,.085,abs(p.y-.535)))*
      (1.0-smoothstep(-.041,.032,p.x))*mix(podmuchFlex.x,podmuchFlex.y,step(0.0,p.z));
    float hip=(1.0-smoothstep(.014,.104,abs(p.y-.96-.18*width)))*
      smoothstep(.01,.105,p.x)*podmuchFlex.z;
    float kneeFold=cos(p.y*147.0+p.x*36.0+p.z*14.0);
    float hipFold=cos(p.y*111.0-p.x*46.0-width*28.0);
    diffuseColor.rgb*=1.0+(kneeFold*knee*.105+hipFold*hip*.086)*(1.0-bibCoverage);
    podmuchRelief=(thread*.00018+legStitch*.00026+armStitch*.00026+
      kneeFold*knee*.00125+hipFold*hip*.0011)*(1.0-bibCoverage);
    podmuchRoughness=mix(.85+thread*.07,.60,bibCoverage);
    float collar=smoothstep(1.456,1.477,p.y)*(1.0-smoothstep(.069,.087,width));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.035,.039),collar*.86);`,
  shell:`
    vec3 p=podmuchRest;
    diffuseColor.rgb=podmuchHelmet;
    float canopy=abs(p.z);
    float stripe=1.0-smoothstep(.019,.022,canopy);
    float piping=1.0-smoothstep(.0015,.0045,abs(canopy-.0265));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.020,.044,.09),stripe);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.022,.044),piping);
    if(podmuchTeamLivery>0.5) {
      float diagonal=p.y-(1.684+.52*p.x);
      float flash=(1.0-smoothstep(.012,.017,abs(diagonal)))*smoothstep(.061,.084,canopy);
      diffuseColor.rgb=mix(podmuchHelmet,podmuchSuit,flash);
    }
    float notch=inkBox(vec2(p.x,canopy),vec2(-.017,.060),vec2(.029,.009),.006);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.042,.06,.085),notch*smoothstep(1.769,1.797,p.y));
    float lowerEdge=p.y-(1.587+.42*abs(p.x));
    float rim=1.0-smoothstep(.002,.009,abs(lowerEdge));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.04,.055,.062),rim*.79);
    diffuseColor.rgb*=1.0+.14*(1.0-smoothstep(.002,.004,abs(lowerEdge-.010)));
    podmuchRelief=.0006*rim;
    podmuchRoughness=.29+.12*rim;`,
  skin:`
    vec3 p=podmuchRest;
    float front=smoothstep(.094,.142,p.x);
    vec2 noseCoord=vec2((p.y-1.645)/.024,p.z/.022);
    float nose=exp(-dot(noseCoord,noseCoord));
    float lipY=(p.y-1.608)/.008,lipZ=p.z/.022;
    float lip=exp(-lipY*lipY-lipZ*lipZ*lipZ*lipZ);
    podmuchRoughness=.74-front*(.12*nose+.12*lip);`,
  goggles:`
    vec3 p=podmuchRest;
    float edge=smoothstep(.062,.100,abs(p.z));
    float angle=smoothstep(1.634,1.714,p.y-.15*abs(p.z));
    diffuseColor.rgb*=mix(vec3(.82,.93,1.08),vec3(1.05,1.00,.88),angle);
    podmuchRoughness=.16+.045*edge;`,
  rubber:`
    vec3 p=podmuchRest;
    float boot=1.0-smoothstep(.22,.29,p.y);
    float seam=1.0-smoothstep(.001,.004,abs(p.y-.066-abs(p.x)*.038));
    float sidewall=smoothstep(.036,.044,p.y)*(1.0-smoothstep(.054,.062,p.y));
    float tread=smoothstep(.42,.70,sin(p.x*225.0+p.y*47.0));
    if(podmuchTeamLivery<0.5) diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.06,.10,.16),boot);
    diffuseColor.rgb*=1.0+(seam*.66+mix(.34,-.25,tread)*sidewall)*boot;
    float stronger=inkBox(vec2(p.x,p.y),vec2(.041,.161),vec2(.030,.012),.003);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.45,.53,.57),stronger*boot*.67);
    float latchA=(1.0-smoothstep(.009,.013,abs(p.x-.028)))*smoothstep(.145,.158,p.y);
    float latchB=(1.0-smoothstep(.009,.013,abs(p.x-.091)))*smoothstep(.123,.138,p.y);
    podmuchMetal=.58*max(latchA,latchB)*boot;
    podmuchRoughness=mix(.72,.31,podmuchMetal/.58);
    podmuchRelief=.00055*seam+.0003*tread*sidewall;`
};
const athleteTiles={
  cloth:{layer:'fabric',uv:'vec2(p.z+p.x*.72,p.y)*vec2(4.2,4.8)',tone:.50,roughness:.43,relief:.43},
  shell:{layer:'equipment',uv:'vec2(p.x+p.z*.53,p.y)*5.7',tone:.13,roughness:.29,relief:.07},
  goggles:{layer:'equipment',uv:'p.zy*vec2(3.0,5.0)',tone:.09,roughness:.16,relief:.03},
  rubber:{layer:'equipment',uv:'vec2(p.x+p.z*.54,p.y)*9.2',tone:.23,roughness:.37,relief:.24}
};
function finishMaterial(material,outfit,tiles) {
  const name=material.name;
  const kind=name.startsWith('Kombinezon')?'cloth':name.startsWith('Kask')?'shell':
    name.startsWith('Buty')?'rubber':name==='Twarz'?'skin':name.startsWith('Gogle')?'goggles':null;
  if(kind==='goggles') {
    material.envMapIntensity=1.02;
    material.roughness=.18;
    material.metalness=.28;
    material.clearcoatRoughness=.13;
    material.iridescence=.31;
    material.iridescenceIOR=1.38;
    material.iridescenceThicknessMinimum=175;
    material.iridescenceThicknessMaximum=340;
  }
  if(!kind) return;
  if(kind==='shell') {
    material.envMapIntensity=.92;
    material.clearcoatRoughness=.23;
  }
  const tile=tiles&&athleteTiles[kind];
  material.customProgramCacheKey=()=>`podmuch-finish-${kind}-${Boolean(tile)}`;
  material.onBeforeCompile=shader=>{
    shader.uniforms.podmuchSuit={value:outfit.suit};
    shader.uniforms.podmuchLegs={value:outfit.legs};
    shader.uniforms.podmuchHelmet={value:outfit.helmet};
    shader.uniforms.podmuchFlex={value:outfit.flex};
    shader.uniforms.podmuchBib={value:outfit.bib};
    shader.uniforms.podmuchTeamLivery=outfit.team;
    if(tile) shader.uniforms.surfaceTiles=tiles;
    shader.vertexShader='varying vec3 podmuchRest;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\npodmuchRest=position;'
    );
    shader.fragmentShader=(tile?tileUniform+tileNormalFunction:'')+restCoordinates+reliefFunction+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float podmuchRelief=0.0,podmuchRoughness=roughness,podmuchMetal=metalness;
        {${finishCode[kind]}}
        ${tile?`
          vec3 p=podmuchRest;
          vec2 clothUv=${tile.uv};
          vec4 finish=texture(surfaceTiles,vec3(clothUv,${surfaceLayers[tile.layer]}.0));
          diffuseColor.rgb*=1.0+(finish.a-.5)*${tile.tone};
          podmuchRoughness=clamp(podmuchRoughness+(finish.b-.5)*${tile.roughness},.11,1.0);
        `:''}
      `)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        normal=heightNormal(-vViewPosition,normal,podmuchRelief);
        ${tile?`normal=tileNormal(-vViewPosition,normal,dFdx(clothUv),dFdy(clothUv),tileSlope(finish)*${tile.relief});`:''}
      `)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=podmuchRoughness;')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=podmuchMetal;');
    if(tile&&(kind==='shell'||kind==='goggles')) {
      shader.fragmentShader=shader.fragmentShader
        .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            material.clearcoatRoughness=clamp(material.clearcoatRoughness+(finish.b-.5)*.24,.06,1.0);
          #endif`);
    }
  };
}

export async function loadAthlete(binary,tiles) {
  const file=await new GLTFLoader().parseAsync(binary,'');
  return rigAthlete(file.scene,tiles);
}
function rigAthlete(model,tiles,ownMaterials=false) {
  const bindings=new Map();
  const a=new Vector3(),b=new Vector3(),right=new Vector3(),axis=new Vector3(),across=new Vector3();
  const matrix=new Matrix4(),stretch=new Matrix4();
  const prepared=new Set();
  const outfit={suit:new Color('#ac2027'),legs:new Color('#15263a'),helmet:new Color('#e8ecf4'),flex:new Vector3(),bib:new Vector2(1,0),team:{value:0}};
  const worn={};
  model.traverse(object=>{
    if(object.isMesh) {
      if(ownMaterials) object.material=object.material.clone();
      object.castShadow=true;
      object.receiveShadow=true;
      object.frustumCulled=false;
      if(!prepared.has(object.material)) {
        object.material.envMapIntensity=.62;
        finishMaterial(object.material,outfit,tiles);
        prepared.add(object.material);
      }
    }
    if(!object.isBone||!object.userData.restEnd) return;
    const end=new Vector3().fromArray(object.userData.restEnd);
    const basis=boneBasis(object.position,end,right,axis,across,new Matrix4()).transpose();
    bindings.set(object.name,{object,basis,length:object.position.distanceTo(end)});
    object.matrixAutoUpdate=false;
  });
  function bend(start,joint,end) {
    a.fromArray(joint).sub(right.fromArray(start)).normalize();
    b.fromArray(end).sub(right.fromArray(joint)).normalize();
    return clamp((1-a.dot(b))*.85,0,1);
  }
  function update(rig,style) {
    const {origin,roll,angle,joints,yaw=0}=rig;
    model.position.fromArray(origin);
    model.rotation.set(roll,-yaw,angle,'YZX');
    if(style) for(const key of ['suit','legs','helmet']) {
      if(style[key]===worn[key]) continue;
      outfit[key].set(style[key]);worn[key]=style[key];
    }
    outfit.team.value=style?.livery==='team27'?1:0;
    outfit.bib.set(style?.bibNumber??(outfit.team.value?27:1),style?.yellowBib?1:0);
    const [hipL,kneeL]=joints.thighL,[hipR,kneeR]=joints.thighR,[,shoulder]=joints.torso;
    outfit.flex.set(bend(hipL,kneeL,joints.shinL[1]),bend(hipR,kneeR,joints.shinR[1]),
      .5*(bend(kneeL,hipL,shoulder)+bend(kneeR,hipR,shoulder)));
    for(const [name,{object,basis,length}] of bindings) {
      const [start,end]=joints[name];
      a.fromArray(start);b.fromArray(end);
      const stretchY=clamp(a.distanceTo(b)/length,.52,1.65);
      const turn=name==='head'?rig.headTurn:name==='torso'?rig.torsoTurn:0;
      boneBasis(a,b,right,axis,across,matrix,turn)
        .multiply(stretch.makeScale(1,stretchY,1))
        .multiply(basis)
        .setPosition(a);
      object.matrix.copy(matrix);
      object.matrixWorldNeedsUpdate=true;
    }
  }
  return {model,bindings,update,copy:()=>rigAthlete(cloneSkeleton(model),tiles,true)};
}

const skyGeometry=new SphereGeometry(1600,40,22);
function makeSky(reflections=false) {
  const material=new ShaderMaterial({
    side:BackSide,depthWrite:false,fog:false,
    uniforms:{
      sun:{value:new Vector3()},horizon:{value:new Vector3()},zenith:{value:new Vector3()},
      low:{value:new Vector3()},cloud:{value:new Vector3()},glare:{value:new Vector3()},
      cover:{value:0},night:{value:0},disc:{value:0},stadium:{value:reflections?1:0}
    },
    vertexShader:`
      varying vec3 ray;
      void main() { ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader:`
      varying vec3 ray;
      uniform vec3 sun,horizon,zenith,low,cloud,glare;
      uniform float cover,night,disc,stadium;
      float hash(vec2 p) { vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float noise(vec2 p) {
        vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
      }
      void main() {
        vec3 d=normalize(ray);
        float mid=pow(max(d.y,0.0),.52);
        vec3 sky=mix(horizon,zenith,min(1.0,mid*1.24));
        sky=mix(sky,low,smoothstep(0.0,.57,-d.y));
        vec2 p=d.xz/max(.11,d.y+.27)*3.2;
        float coverNoise=noise(p)*.56+noise(p*2.08)*.26+noise(p*4.29)*.14+noise(p*8.52)*.04;
        float coverage=smoothstep(.54-cover*.23,.78-cover*.15,coverNoise)*smoothstep(.01,.24,d.y);
        vec3 muted=mix(vec3(.58,.67,.75),vec3(.038,.057,.084),night);
        sky=mix(sky,muted,cover*cover*.63);
        sky=mix(sky,mix(cloud,muted,cover*.47),coverage*.93);
        float light=max(dot(d,sun),0.0);
        sky+=glare*pow(light,mix(20.0,46.0,night))*(1.0-cover*.73);
        vec3 discTint=mix(vec3(1.0,.70,.47),vec3(.67,.79,1.0),night);
        sky+=discTint*disc*smoothstep(.9986+night*.0007,.99966+night*.00020,light);
        vec2 stars=vec2(atan(d.z,d.x)*95.0,d.y*181.0);
        float q=hash(floor(stars));
        vec2 delta=fract(stars)-vec2(.24+q*.45,.39+q*.28);
        float spark=(1.0-smoothstep(.055,.16,length(delta)))*smoothstep(.977,.998,q);
        sky+=vec3(.52,.67,.98)*spark*night*smoothstep(.11,.55,d.y)*(1.0-cover)*(1.0-coverage);
        if(stadium*night>.5) {
          float bearing=atan(d.z,d.x);
          float mainRow=exp(-pow((d.y-.28)*18.0,2.0));
          float upperRow=.65*exp(-pow((d.y-.47)*23.0,2.0));
          float cool=pow(.5+.5*cos(bearing*4.0+.8),21.0);
          float warm=pow(.5+.5*cos(bearing*4.0-1.42),24.0);
          float lenses=.46+.54*pow(.5+.5*cos(bearing*47.0),2.0);
          sky+=(vec3(.46,.70,1.0)*cool+vec3(1.0,.62,.35)*warm)*(mainRow+upperRow)*lenses*5.1;
        }
        gl_FragColor=vec4(sky,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const sky=new Mesh(skyGeometry,material);
  sky.renderOrder=-10;
  sky.frustumCulled=false;
  return sky;
}

function materialSet(detail,shadows) {
  const snow=kind=>makeSnowMaterial(kind,detail,shadows);
  return [
    makeSceneryMaterial(detail),
    snow('powder'),snow('groomed'),
    makeMountainMaterial(detail),
    new MeshStandardMaterial({vertexColors:true,side:DoubleSide,emissive:0xffb362,emissiveIntensity:.04,roughness:.54}),
    snow('packed'),snow('ice')
  ];
}

const palette=new Map();
function colorOf(value) {
  if(!palette.has(value)) palette.set(value,new Color(value));
  return palette.get(value);
}
function triangleNormal(a,b,c) {
  const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
  const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,n=Math.hypot(nx,ny,nz)||1;
  return [nx/n,ny/n,nz/n];
}

function worldGroups(faces) {
  const groups=new Map();
  for(const face of faces) {
    if(face.motion) continue;
    const type=clamp(face.material,0,6),x=face.list[0][0],z=face.list[0][2];
    const nearby=x>-265&&x<566&&Math.abs(z)<200&&type!==3;
    const detail=face.detail||0;
    const key=nearby?`${type}:${Math.floor(x/52)}:${Math.floor(z/62)}:${detail}`:`${type}:distance`;
    if(!groups.has(key)) groups.set(key,{type,nearby,detail,list:[],count:0});
    const group=groups.get(key);
    group.list.push(face);
    group.count+=3*(face.list.length-2);
  }
  return groups.values();
}

function writer(count,dynamic=false,scenery=false) {
  const geometry=new BufferGeometry();
  const position=new Float32Array(count*3),normal=new Float32Array(count*3),color=new Float32Array(count*3);
  const uv=dynamic?new Float32Array(count*2):null;
  const surfaceKind=dynamic||scenery?new Uint8Array(count):null;
  const descriptors=[
    ['position',position,3],['normal',normal,3],['color',color,3]
  ];
  if(uv) descriptors.push(['uv',uv,2]);
  if(surfaceKind) descriptors.push(['surfaceKind',surfaceKind,1]);
  const buffers=descriptors.map(([name,data,size])=>{
    const buffer=new BufferAttribute(data,size);
    if(dynamic) buffer.setUsage(DynamicDrawUsage);
    geometry.setAttribute(name,buffer);
    return buffer;
  });
  function write(faces) {
    let n=0;
    for(const face of faces) {
      const {list,normals,texcoords}=face,c=colorOf(face.color);
      for(let i=1;i<list.length-1;i++) {
        const unit=triangleNormal(list[0],list[i],list[i+1]);
        for(const j of [0,i,i+1]) {
          if(n>=count) throw new Error('Przekroczono bufor geometrii sprzętu.');
          position.set(list[j],n*3);normal.set(normals?.[j]||unit,n*3);
          color[n*3]=c.r;color[n*3+1]=c.g;color[n*3+2]=c.b;
          if(uv) {
            uv[n*2]=texcoords?.[j][0]??0;
            uv[n*2+1]=texcoords?.[j][1]??0;
          }
          if(surfaceKind) surfaceKind[n]=dynamic?Math.max(0,face.material-5):face.finish??0;
          n++;
        }
      }
    }
    geometry.setDrawRange(0,n);
    if(dynamic&&n>0) {
      for(const buffer of buffers) {
        buffer.clearUpdateRanges();
        buffer.addUpdateRange(0,n*buffer.itemSize);
        buffer.needsUpdate=true;
      }
    }
  }
  return {geometry,write};
}

function equipmentMaterial(tiles) {
  const material=new MeshPhysicalMaterial({
    vertexColors:true,side:DoubleSide,roughness:.59,metalness:.08,envMapIntensity:.76,
    clearcoat:.69,clearcoatRoughness:.19
  });
  material.onBeforeCompile=shader=>{
    shader.uniforms.surfaceTiles=tiles;
    shader.vertexShader='attribute float surfaceKind;\nvarying float kitKind;\nvarying vec2 skiUV;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nkitKind=surfaceKind;skiUV=uv;'
    );
    shader.fragmentShader=tileUniform+tileNormalFunction+'varying float kitKind;\nvarying vec2 skiUV;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float lacquer=1.0-smoothstep(.2,.6,abs(kitKind-2.0));
        float metalEdge=1.0-smoothstep(.2,.6,abs(kitKind-3.0));
        float base=1.0-smoothstep(.2,.6,abs(kitKind-4.0));
        float bindingMask=1.0-smoothstep(.2,.6,abs(kitKind-1.0));
        vec2 kitUv=skiUV*vec2(mix(4.0,1.18,base),mix(.85,.45,base));
        vec2 kitDx=dFdx(kitUv),kitDy=dFdy(kitUv);
        vec4 finish=vec4(.5);
        if(lacquer+base>.5) finish=textureGrad(surfaceTiles,vec3(kitUv,${surfaceLayers.equipment}.0),kitDx,kitDy);
        diffuseColor.rgb*=1.0+(finish.a-.50)*(.38*lacquer+.85*base);
      `)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.23+(finish.b-.50)*.29,lacquer);
        roughnessFactor=mix(roughnessFactor,.54+(finish.b-.50)*.48,base);
        roughnessFactor=mix(roughnessFactor,.32,max(metalEdge,bindingMask*.72));
      `)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        normal=tileNormal(-vViewPosition,normal,kitDx,kitDy,tileSlope(finish)*(.13*lacquer+.30*base));`)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
        metalnessFactor=mix(metalnessFactor,.16,lacquer);
        metalnessFactor=mix(metalnessFactor,.67,max(metalEdge,bindingMask*.61));
      `)
      .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
        material.clearcoat*=lacquer;
        material.clearcoatRoughness=clamp(material.clearcoatRoughness+(finish.b-.5)*.31,.07,1.0);
      `);
  };
  return material;
}

function fromBase64(value) {
  const data=atob(value),bytes=new Uint8Array(data.length);
  for(let i=0;i<data.length;i++) bytes[i]=data.charCodeAt(i);
  return unzlibSync(bytes).buffer;
}

function makeCrowd(faces,scene,tiles) {
  const moving=faces.filter(face=>face.motion);
  const count=moving.reduce((n,face)=>n+3*(face.list.length-2),0);
  const draw=writer(count,false,true);
  draw.write(moving);
  const data=new Float32Array(count*4),directions=new Float32Array(count*2);
  let n=0;
  for(const {list,motion} of moving) {
    const {phase,direction,fan,flag}=motion;
    for(let i=1;i<list.length-1;i++) for(const j of [0,i,i+1]) {
      const [x,y,z]=list[j];
      const distance=flag?clamp(((x-flag.pole[0])*flag.span[0]+(z-flag.pole[2])*flag.span[1])/flag.width,0,1):0;
      const lift=fan?clamp((y-fan.y)*1.61,0,1)*fan.strength:0;
      data.set([phase,lift,distance,flag?1:0],n*4);
      directions.set(direction,n*2);
      n++;
    }
  }
  draw.geometry.setAttribute('motionData',new BufferAttribute(data,4));
  draw.geometry.setAttribute('motionDirection',new BufferAttribute(directions,2));
  const clock=new Vector4();
  const material=makeSceneryMaterial(tiles);
  material.roughness=.83;
  material.envMapIntensity=.34;
  const compileSurfaces=material.onBeforeCompile;
  material.customProgramCacheKey=()=>'podmuch-flag-and-fans';
  material.onBeforeCompile=shader=>{
    compileSurfaces(shader);
    shader.uniforms.crowdClock={value:clock};
    shader.vertexShader=`
      attribute vec4 motionData;
      attribute vec2 motionDirection;
      uniform vec4 crowdClock;
    `+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      float period=crowdClock.x;
      float cheer=crowdClock.y;
      float phase=motionData.x;
      float sway=sin(period*3.7+phase)*(.039+cheer*.11);
      float bounce=(.5+.5*sin(period*5.4+phase*.53))*(.033+cheer*.17);
      vec2 side=vec2(motionDirection.y,-motionDirection.x);
      transformed.y+=motionData.y*bounce;
      transformed.xz+=side*sway*motionData.y;
      float u=motionData.z;
      float gust=abs(crowdClock.z);
      float flag=pow(u,1.28)*motionData.w;
      float wave=sin(u*7.7-period*(4.6+gust*.88)+phase)+.34*sin(u*13.0-period*7.3+phase*.9);
      transformed.xz+=motionDirection*wave*flag*(.095+gust*.028);
      transformed.y+=cos(u*5.4-period*5.1+phase)*flag*.042;
    `);
  };
  const mesh=new Mesh(draw.geometry,material);
  mesh.receiveShadow=true;
  scene.add(mesh);
  return {update(actor,time,cheer) {
    clock.set(time,cheer,actor.wind,0);
  },dispose(){scene.remove(mesh);mesh.geometry.dispose();material.dispose();}};
}

export async function create({faces,asset,surfaceAsset,reference,lamps,terrain,quality}) {
  const renderer=new WebGLRenderer({alpha:false,antialias:true,powerPreference:'high-performance'});
  const layer=renderer.domElement;
  layer.setAttribute('aria-hidden','true');
  renderer.outputColorSpace=SRGBColorSpace;
  renderer.toneMapping=ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.02;
  renderer.shadowMap.type=PCFShadowMap;
  const scene=new Scene();
  const sky=makeSky();
  scene.add(sky);
  const camera=new PerspectiveCamera(55,1,.22,2300);
  let postEffects,canUsePost=typeof Image!=='undefined'&&renderer.extensions.has('EXT_color_buffer_float');
  const hemisphere=new HemisphereLight(0xc7e1ff,0x7b8fa4,1.54);
  scene.add(hemisphere);
  const key=new DirectionalLight(0xffefd9,2.96);
  key.position.copy(lightDirection).multiplyScalar(124);
  key.castShadow=true;
  key.shadow.normalBias=.048;
  key.shadow.bias=-.00014;
  key.shadow.radius=2;
  key.shadow.intensity=.72;
  scene.add(key,key.target);
  const fill=new DirectionalLight(0x9ebde5,.35);
  fill.position.set(3,3,5);
  scene.add(fill);
  const tiles=makeSurfaceTiles(new Uint8Array(fromBase64(surfaceAsset)),
    Math.max(1,renderer.capabilities.getMaxAnisotropy()),quality);
  const athlete=await loadAthlete(fromBase64(asset),tiles.sample);
  scene.add(athlete.model);
  const podiumAthletes=[];
  const environmentScene=new Scene();
  const reflectedSky=makeSky(true);
  environmentScene.add(reflectedSky);
  const prefilter=new PMREMGenerator(renderer);
  let environment;
  const skyConditions=makeConditions(scene,lamps,renderer,sky,reflectedSky,()=>{
    const next=prefilter.fromScene(environmentScene,.045,.1,1900,{size:96});
    scene.environment=next.texture;
    environment?.dispose();
    environment=next;
  });
  const particles=makeParticles(scene,terrain,lamps);
  let crowd,world=[];
  const shadowRight=new Vector3(),shadowUp=new Vector3(),worldUp=new Vector3(0,1,0);
  const shadows={contact:new Vector4(),skis:[new Vector4(),new Vector4()],landing:new Vector4()};
  const materials=materialSet(tiles.sample,shadows);
  const visor=new Vector3(),visorOffset=new Vector3(.128,-.007,0);
  function setWorld(nextFaces,nextLamps) {
    renderer.shadowMap.needsUpdate=true;
    for(const {chunk} of world) {scene.remove(chunk);chunk.geometry.dispose();}
    world=[];
    crowd?.dispose();
    for(const {type,nearby,detail,list,count} of worldGroups(nextFaces)) {
      const draw=writer(count,false,type===0);
      draw.write(list);
      const chunk=new Mesh(draw.geometry,materials[type]);
      chunk.castShadow=nearby&&type===0&&!detail;
      chunk.receiveShadow=nearby;
      chunk.geometry.computeBoundingSphere();
      scene.add(chunk);
      world.push({chunk,detail});
    }
    crowd=makeCrowd(nextFaces,scene,tiles.sample);
    skyConditions.setLamps(nextLamps);
    particles.setLamps(nextLamps);
  }
  setWorld(faces,lamps);
  const dynamic=writer(16384,true);
  const kit=new Mesh(dynamic.geometry,equipmentMaterial(tiles.sample));
  kit.castShadow=true;kit.receiveShadow=true;kit.frustumCulled=false;
  scene.add(kit);
  const overlayBuffer=writer(16384,true);
  const overlay=new Mesh(overlayBuffer.geometry,kit.material);
  overlay.castShadow=true;overlay.receiveShadow=true;overlay.frustumCulled=false;
  scene.add(overlay);
  let previousOverlays=[],lastShadow=-Infinity,shadowDay;
  let renderWidth=0,renderHeight=0,renderRatio=1,currentQuality=-1;
  function resize(width,height,ratio) {
    if(ratio!==renderRatio) {
      renderRatio=ratio;
      renderer.setPixelRatio(ratio);
    }
    if(width!==renderWidth||height!==renderHeight) {
      renderWidth=width;renderHeight=height;
      renderer.setSize(width,height,false);
    }
  }
  function frame(view,kitFaces,actor,rig,settings,selection,time,hill) {
    if(!renderWidth||!renderHeight) return;
    skyConditions.apply(selection,key,hemisphere,fill);
    materials[4].emissiveIntensity=skyConditions.darkness?.78:.025;
    const {eye,aim,up,focal,centerX,centerY}=view;
    camera.position.fromArray(eye);camera.up.fromArray(up);
    for(const {chunk,detail} of world) {
      if(!detail) continue;
      const bound=chunk.geometry.boundingSphere;
      const reach=detail*(settings.quality===2?1:settings.quality===1?.74:.46)+bound.radius;
      chunk.visible=camera.position.distanceToSquared(bound.center)<reach*reach;
    }
    camera.lookAt(aim[0],aim[1],aim[2]);
    camera.fov=2*Math.atan(renderHeight/(2*focal))*180/Math.PI;
    camera.aspect=renderWidth/renderHeight;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8]=1-2*centerX/renderWidth;
    camera.projectionMatrix.elements[9]=2*centerY/renderHeight-1;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    sky.position.copy(camera.position);
    if(settings.quality!==currentQuality) {
      currentQuality=settings.quality;
      renderer.shadowMap.enabled=currentQuality>0;
      renderer.shadowMap.autoUpdate=currentQuality===2;
      renderer.shadowMap.needsUpdate=true;
      const size=currentQuality===2?2048:1024;
      key.shadow.map?.dispose();
      key.shadow.map=null;
      key.shadow.mapSize.set(size,size);
      tiles.setProfile(currentQuality);
      for(const material of materials) material.needsUpdate=true;
    }
    const panorama=hill.view===2,close=hill.view===0||hill.view===3||hill.view===4;
    const extent=panorama?164*hill.scale:close?(currentQuality===2?44:54):70;
    if(hill.view===6) key.target.position.fromArray(aim);
    else key.target.position.set(panorama?36*hill.scale:actor.x+10,panorama?-29*hill.height:actor.y-5,panorama?0:actor.z);
    if(renderer.shadowMap.enabled) {
      const now=performance.now();
      if(currentQuality===1&&(now-lastShadow>=32||shadowDay!==selection.day)) renderer.shadowMap.needsUpdate=true;
      if(renderer.shadowMap.needsUpdate) {
        lastShadow=now;
        shadowDay=selection.day;
      }
      shadowRight.crossVectors(worldUp,skyConditions.sun).normalize();
      shadowUp.crossVectors(skyConditions.sun,shadowRight);
      const texel=2*extent/key.shadow.mapSize.x;
      for(const axis of [shadowRight,shadowUp]) {
        const position=key.target.position.dot(axis);
        key.target.position.addScaledVector(axis,Math.round(position/texel)*texel-position);
      }
      Object.assign(key.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,near:.5,far:330});
      key.shadow.camera.updateProjectionMatrix();
    }
    key.position.copy(key.target.position).addScaledVector(skyConditions.sun,124);
    athlete.model.visible=!actor.hidden;
    if(rig?.joints) athlete.update(rig,hill.athlete);
    const podium=hill.podium||[];
    for(let i=0;i<podium.length;i++) {
      if(!podiumAthletes[i]) {
        podiumAthletes[i]=athlete.copy();
        scene.add(podiumAthletes[i].model);
      }
      const other=podiumAthletes[i];
      other.model.visible=true;
      other.update(podium[i].rig,podium[i].appearance);
    }
    for(let i=podium.length;i<podiumAthletes.length;i++) podiumAthletes[i].model.visible=false;
    const grounded=actor.state==='flight'?clamp(1-(actor.tick-actor.flightStart)*8,0,1):1;
    const groundAmount=actor.hidden||!rig?.skiContacts||actor.ceremony||actor.exitAge!==undefined?0:grounded;
    shadows.contact.set(actor.x,Math.tan(rig?.angle??0),actor.z,groundAmount);
    if(groundAmount) {
      for(let i=0;i<2;i++) {
        const path=rig.skiContacts[i];
        shadows.skis[i].set(path.x,path.y,path.z,path.angle);
      }
    }
    const finalApproach=actor.state==='flight'?clamp(1-(actor.landCountdown??Infinity)/.95,0,1):0;
    const touchdown=actor.state==='outrun'?clamp(1-(actor.tick-actor.outStart)/.20,0,1):0;
    shadows.landing.set(actor.x,0,actor.z,Math.max(finalApproach,touchdown)*.32);
    dynamic.write(kitFaces);
    if(hill.overlays.some((faces,i)=>faces[0]!==previousOverlays[i]?.first||faces.length!==previousOverlays[i]?.length)) {
      overlayBuffer.write(hill.overlays.flat());
      previousOverlays=hill.overlays.map(faces=>({first:faces[0],length:faces.length}));
      overlay.visible=overlayBuffer.geometry.drawRange.count>0;
    }
    particles.update(view,actor,{...settings,weather:selection.weather},time,renderRatio,skyConditions.darkness,hill.contact,rig?.skiContacts);
    crowd.update(actor,time,hill.cheer??0);
    const useEffects=canUsePost&&currentQuality>0&&(currentQuality===2||skyConditions.darkness);
    if(useEffects) {
      try {
        postEffects??=makeBroadcastEffects(renderer,scene,camera,skyConditions.bloomSources);
        const goggles=skyConditions.darkness&&!actor.hidden&&rig?.joints?.head?
          athlete.model.localToWorld(visor.fromArray(rig.joints.head[1]).add(visorOffset)):null;
        postEffects.render(view,renderHeight,currentQuality,skyConditions.darkness,goggles);
        return;
      } catch(error) {
        console.warn('Efekty transmisji zostały wyłączone:',error);
        canUsePost=false;
        postEffects?.dispose();
        postEffects=null;
        renderer.setRenderTarget(null);
        renderer.autoClear=true;
      }
    }
    renderer.render(scene,camera);
  }
  reference.after(layer);
  return {layer,resize,frame,setWorld,usesRig:true,dispose(){
    postEffects?.dispose();
    scene.traverse(o=>{if(o.isMesh&&o.geometry!==skyGeometry) o.geometry.dispose();});
    for(const other of podiumAthletes) other.model.traverse(o=>{if(o.isMesh) o.material.dispose();});
    tiles.dispose();
    for(const material of materials) material.dispose();
    kit.material.dispose();
    environment?.dispose();prefilter.dispose();reflectedSky.material.dispose();renderer.dispose();
  }};
}
