import {planFinish,clearView} from './finish-zone.mjs';
import {makeFacilities} from './finish-facilities.mjs';
import {makeStaff} from './finish-staff.mjs';
import {gpuBudget} from './gpu-budget.mjs';
import {presentation} from './presentation.mjs';
import {venueLighting} from './venue-light.mjs';
import {makeCrew} from "./crew3d.mjs";
import {makePodiumFlags,makeTrackMap,makeVideoBoard,makeForest,makeFireworks} from './stadium3d.mjs';
import {makeSupporters} from './supporters.mjs';
import {makeSceneryModels} from './scenery-models.mjs';
import {makeMountainRing} from './mountains-models.mjs';
import {
  AgXToneMapping, BackSide, BatchedMesh, CanvasTexture, BufferAttribute, BufferGeometry, Color,
  DirectionalLight, DoubleSide, DynamicDrawUsage, Frustum, HemisphereLight, InstancedMesh, Matrix4, Mesh,
  MeshPhysicalMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PMREMGenerator, PointLight,
  RepeatWrapping, Scene, ShaderMaterial, SkinnedMesh, Sphere, SphereGeometry, SRGBColorSpace, TextureLoader, Vector2, Vector3, Vector4, WebGLRenderer
} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {clone as cloneSkeleton} from 'three/addons/utils/SkeletonUtils.js';
import {unzlibSync} from 'three/addons/libs/fflate.module.js';
import {makeBroadcastEffects} from './broadcast3d.mjs';
import {makeConditions,makeParticles} from './conditions3d.mjs';
import {streamTiles,makeBoardPrints,makeVenueMaterial,makeVenueTiles,makeMountainMaterial,makeSceneryMaterial,makeSnowMaterial,makeSurfaceTiles,reliefFunction,snowSurface,surfaceLayers} from './surfaces3d.mjs';

const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const lightDirection=new Vector3(-.48,.82,-.33).normalize();

function boneBasis(start,end,right,axis,across,out,turn=0) {
  axis.subVectors(end,start).normalize();
  across.set(-Math.sin(turn),0,Math.cos(turn));
  across.addScaledVector(axis,-across.dot(axis)).normalize();
  right.crossVectors(axis,across).normalize();
  return out.makeBasis(right,axis,across);
}

const restCoordinates=`varying vec3 podmuchRest;
  uniform vec3 podmuchSuit,podmuchLegs,podmuchHelmet,podmuchFlex,podmuchBoots,podmuchLens,podmuchGloves;
  uniform vec2 podmuchBib,podmuchFlow,podmuchTraits,podmuchDust;
  uniform float podmuchTeamLivery,podmuchBootTint,podmuchV27,podmuchV29;
  uniform sampler2D podmuchPrint;
  float bibInk(vec2 uv,vec2 cell,vec2 size) {
    vec2 inset=clamp(uv,.012,.988);
    float mask=step(.0,min(min(uv.x,uv.y),min(1.0-uv.x,1.0-uv.y)));
    return mask*texture2D(podmuchPrint,(cell+inset*size)*.25).r;
  }
  float bibDigit(vec2 uv,float digit) {
    return bibInk(uv,vec2(mod(digit,4.0),floor(digit/4.0)),vec2(1.0));
  }
  float seam(float x,float w) {
    float aa=clamp(fwidth(x)*.66,.0004,w*3.0);
    return 1.0-smoothstep(w-aa,w+aa,abs(x));
  }`;

// Mipmapped numeric atlas shared by all competitors. No canvas reads or uploads during a jump.
function racePrint() {
  if(typeof document==='undefined')return null;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  const pen=canvas.getContext('2d');
  pen.fillStyle='#000';pen.fillRect(0,0,1024,1024);
  pen.fillStyle='#fff';
  function print(text,x,y,w,h,slant){
    pen.save();
    pen.font='900 260px Arial, sans-serif';
    const m=pen.measureText(text);
    const height=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
    pen.translate(x,y+h);pen.transform(1,0,-slant,1,0,0);
    pen.scale((w-h*slant)/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h/height);
    pen.fillText(text,m.actualBoundingBoxLeft,-m.actualBoundingBoxDescent);
    pen.restore();
  }
  for(let i=0;i<10;i++) print(String(i),i%4*256+(i===1?52:15),Math.floor(i/4)*256+16,i===1?155:226,224,.104);
  print('SKOKI',24,794,564,204,.14);
  print('2027',628,794,369,204,.14);
  const texture=new CanvasTexture(canvas);
  texture.flipY=false;
  texture.anisotropy=4;
  return texture;
}
const finishCode={
  bib:`
    vec3 p=podmuchRest;
    float w=abs(p.z);
    vec2 panel=vec2(p.x>.012?-p.z:p.z,p.y);
    float face=smoothstep(.044,.075,abs(p.x-.012));
    float size=clamp(floor(podmuchBib.x+.5),0.0,999.0);
    float count=size<10.0?1.0:size<100.0?2.0:3.0;
    vec2 digit=vec2(count>2.0?.078:.101,.155);
    vec2 uv=vec2(panel.x,1.214-p.y)/digit+.5;
    float number=bibDigit(uv-vec2((count-1.0)*.475,0),mod(size,10.0));
    if(count>1.0)number=max(number,bibDigit(uv+vec2((3.0-count)*.475,0),mod(floor(size*.1),10.0)));
    if(count>2.0)number=max(number,bibDigit(uv+vec2(.95,0),floor(size*.01)));
    float word=bibInk(vec2(panel.x/.231,(1.347-p.y)/.045)+.5,vec2(0,3),vec2(4,1));
    float hem=p.y-.012*sin(14.0*p.z);
    float crown=p.y+.021*smoothstep(.02,.155,w);
    vec3 ink=vec3(.008,.018,.036);
    vec3 base=mix(vec3(.86,.91,.94),vec3(.99,.625,.018),podmuchBib.y);
    vec3 sun=vec3(1.,.352,.011);
    vec3 dye=mix(base,sun,smoothstep(1.304,1.307,crown));
    dye=mix(dye,ink,1.-smoothstep(1.105,1.109,hem));
    dye=mix(dye,ink,max(face*max(word,number),seam(crown-1.31,.002)));
    if(podmuchV27>.5) {
      dye=mix(base,ink,max(face*number,1.-smoothstep(1.088,1.091,hem)));
      dye=mix(dye,podmuchSuit,max(seam(hem-1.096,.006),smoothstep(.885,.9,w/.205)));
      dye=mix(dye,mix(podmuchSuit,ink,smoothstep(.35,.8,dot(podmuchSuit,vec3(.21,.72,.07)))),face*word);
    }
    for(int i=0;i<3;i++) {
      float bar=seam(panel.x-(p.y-1.087)*.54+.022-float(i)*.022,.0075);
      dye=mix(dye,i==2?sun:vec3(.83,.9,.95),face*bar*seam(hem-1.087,.009));
    }
    if(podmuchV29>.5) {
      vec3 white=vec3(.88,.91,.89),red=vec3(.70,.018,.045),yellow=vec3(.88,.46,.017);
      float printArea=face*seam(panel.x,.041)*seam(p.y-1.328,.009);
      float lower=1.-smoothstep(1.171,1.175,p.y);
      vec2 mark=vec2(panel.x,1.223-p.y)/digit+.5;
      float units=bibDigit(mark-vec2((count-1.0)*.475,0),mod(size,10.0));
      if(count>1.0)units=max(units,bibDigit(mark+vec2((3.0-count)*.475,0),mod(floor(size*.1),10.0)));
      if(count>2.0)units=max(units,bibDigit(mark+vec2(.95,0),floor(size*.01)));
      dye=mix(white,mix(red,yellow,podmuchBib.y),max(lower,podmuchBib.y*smoothstep(1.304,1.309,p.y)));
      dye=mix(dye,white,seam(p.y-1.053,.0025));
      dye=mix(dye,mix(red,white,podmuchBib.y),printArea);
      dye=mix(dye,ink,face*units);
    }
    float hemEdge=seam(hem-1.071,.0015)+seam(hem-1.078,.001);
    float ripple=sin(p.y*102.+p.z*37.+podmuchFlow.y*sin(podmuchFlow.x*18.+p.z*29.))*(1.-smoothstep(1.09,1.17,p.y));
    float knit=sin(760.*p.z)*cos(832.*p.y)*(1.-smoothstep(.7,2.4,fwidth(p.y)*832.));
    diffuseColor.rgb=dye*(1.+.09*knit+.056*ripple+.32*hemEdge);
    podmuchRelief=hemEdge*.00038+ripple*.00051+knit*.00014;
    podmuchRoughness=podmuchV29>.5?.79:.63-.085*number;`,
  v29cloth:`
    vec3 p=podmuchRest;
    float width=abs(p.z);
    float leg=1.-smoothstep(.88,1.01,p.y);
    float arm=smoothstep(.15,.26,width)*smoothstep(.95,1.06,p.y);
    float line=p.x+p.y*.21-.17;
    float legSide=leg*smoothstep(.16,.18,width);
    float seamLine=legSide*seam(line,.002)+arm*seam(p.y+.41*width-1.354,.002);
    float weaveA=dot(p,vec3(1170.,0.,1170.));
    float weaveB=1310.*p.y;
    float weave=sin(weaveA)*sin(weaveB)*(1.-smoothstep(.75,2.1,max(fwidth(weaveA),fwidth(weaveB))));
    float knee=leg*(1.-smoothstep(.015,.070,abs(p.y-.525)))*(1.-smoothstep(-.026,.071,p.x));
    float fold=knee*cos(230.*p.y+51.*width-18.*p.x);
    diffuseColor.rgb*=1.+.085*weave+.035*fold-.105*legSide*step(line,0.);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.74+vec3(.024),seamLine*.60);
    podmuchRelief=weave*.00019+seamLine*.00027+fold*.00037;
    podmuchRoughness=.81+.055*weave;`,
  cloth:`
    vec3 p=podmuchRest;
    float width=abs(p.z);
    float arm=smoothstep(.229,.263,width+.025*smoothstep(1.18,1.33,p.y))*smoothstep(.86,.94,p.y);
    float leg=1.0-smoothstep(.96,1.045,p.y);
    float outside=smoothstep(.149,.192,width);
    float line=p.x+.014+.04*sin(8.*p.y);
    float legJoin=line-.056*smoothstep(.48,.91,p.y);
    float armJoin=p.x+.024+.16*(p.y-1.28);
    float panel=mix(legJoin,armJoin,arm);
    float edge=max(leg*outside,arm);
    float lamination=smoothstep(.0,.004,-panel)*edge;
    vec3 dye=mix(podmuchLegs,podmuchSuit,smoothstep(.996,1.12,p.y));
    vec3 gold=vec3(.98,.342,.009);
    float shoulder=p.y+.26*p.x+.32*(width-.22);
    float yoke=smoothstep(1.384,1.393,shoulder)*smoothstep(.142,.194,width);
    dye=mix(dye,dye*.52+vec3(.004,.006,.009),lamination);
    dye=mix(dye,gold,yoke);
    float cuff=arm*seam(p.y-.963-.21*p.x,.013);
    float trim=edge*seam(panel-.009,.0023)*smoothstep(.26,.32,p.y);
    float flash=seam(shoulder-1.37,.0045)*arm;
    dye=mix(dye,gold,max(cuff,max(trim*.78,flash)));
    float stripe=arm*seam(p.y-1.27+.38*p.x,.03);
    dye=mix(dye,vec3(.017,.031,.048),stripe);
    for(int i=0;i<3;i++){
      float mark=seam(p.x+.026-float(i)*.021-.46*(p.y-1.27),.0064)*seam(p.y-1.27+.38*p.x,.014);
      dye=mix(dye,i==2?gold:vec3(.79,.84,.9),stripe*mark);
    }
    float threadPhase=p.y*1130.;
    float stitches=mix(.76,.6+.4*sin(threadPhase),1.-smoothstep(.75,2.,fwidth(threadPhase)));
    float seamEdge=edge*seam(panel,.0023);
    float stitched=edge*seam(abs(panel)-.005,.0013)*stitches;
    float zipper=seam(width,.0035)*step(.05,p.x)*smoothstep(.93,.95,p.y);
    dye*=1.-.41*seamEdge-.62*zipper;
    // Flatlock seams around the sleeve panels and contrasting knee reinforcement.
    float gusset=leg*outside*(1.-smoothstep(.082,.087,abs(p.y-.544+.32*p.x)));
    dye*=1.-.19*gusset;
    float piping=seam(abs(p.y-.544+.32*p.x)-.086,.002)*leg*outside;
    piping+=arm*seam(p.y-1.11+.28*p.x,.004);
    diffuseColor.rgb=mix(dye,gold,.78*piping)+stitched*.032;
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
    float clothPhase=dot(p,vec3(19.,80.,-24.));
    float flap=podmuchFlow.y*(1.-smoothstep(.65,2.1,fwidth(clothPhase)))*edge*
      sin(clothPhase+podmuchFlow.x*19.)*sin(p.y*13.+p.z*7.-podmuchFlow.x*6.);
    diffuseColor.rgb*=1.+.037*flap;
    diffuseColor.rgb*=1.0+(kneeFold*knee*.105+hipFold*hip*.086);
    float snowPatch=clamp(sin(p.x*27.+p.y*19.)*cos(p.z*23.-p.y*13.)*.5+.5,0.,1.);
    float suitSnow=podmuchDust.x*smoothstep(.26,.74,snowPatch)*(.38+.62*smoothstep(.5,.95,p.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.95,.99),suitSnow*.68);
    podmuchRelief=(thread*.00018+stitched*.00031+seamEdge*.00042+zipper*.00072+
      kneeFold*knee*.00125+hipFold*hip*.0011+flap*.00083);
    podmuchRoughness=mix(.81+thread*.08-.055*(hip+knee)-.09*lamination,.94,suitSnow*.55);`,
  glove:`
    vec3 p=podmuchRest;
    diffuseColor.rgb=podmuchGloves*(.8+min(1.,diffuseColor.g*12.)*.4);
    float edge=seam(p.y-.91,.0036)+seam(p.y-.922,.0018);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.342,.009),min(edge,1.));
    podmuchRoughness=.63;
    podmuchRelief=.00035*edge;`,
  shell:`
    vec3 p=podmuchRest;
    float panel=1.-smoothstep(1.655,1.682,p.y);
    float sweep=1.727+.013*cos(27.*(p.x+.008))-.095*p.x;
    float stripe=seam(p.y-sweep,.00135)*smoothstep(-.048,.025,p.x)
      *(1.-smoothstep(.110,.139,p.x));
    float fibre=sin(2140.*(p.x+p.y))*sin(2140.*(p.x-p.y))
      *(1.-smoothstep(.00024,.0013,fwidth(p.y)));
    vec3 paint=podmuchHelmet*(1.+.054*fibre);
    paint=mix(paint,paint*.58+vec3(.012,.014,.017),panel);
    diffuseColor.rgb=mix(paint,vec3(.94,.46,.045),stripe);
    float rail=abs(p.z)-.047-.018*cos(23.*p.x);
    float vent=seam(rail,.006)*smoothstep(1.733,1.754,p.y)*(1.-smoothstep(.052,.073,abs(p.x)));
    float rim=seam(abs(rail)-.007,.0018)*smoothstep(1.74,1.755,p.y);
    float helmPatch=clamp(sin(p.x*39.+p.z*29.)*.5+.5,0.,1.);
    float helmSnow=podmuchDust.x*smoothstep(.22,.78,helmPatch)*smoothstep(1.64,1.74,p.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.007,.012,.018),vent*.84)+rim*.13;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,.99),helmSnow*.62);
    podmuchRelief=.00072*rim-.0028*vent;
    podmuchRoughness=mix(.425+.08*panel-.16*stripe+.036*fibre,.93,helmSnow*.65);`,
  lens:`
    vec3 p=podmuchRest;
    float top=smoothstep(1.645,1.708,p.y);
    float mirror=.55+.23*top;
    float rimDist=max(smoothstep(.052,.088,abs(p.z)),1.-smoothstep(1.646,1.678,p.y));
    float frostGrain=clamp(sin(p.z*210.+p.y*160.)*.5+.5,0.,1.);
    float frost=podmuchDust.y*rimDist*(.45+.55*frostGrain);
    diffuseColor.rgb=mix(podmuchLens*mirror,vec3(.88,.94,.99),frost*.58);
    podmuchRoughness=mix(.083,.48,frost);`,
  skin:`
    vec3 p=podmuchRest;
    float side=abs(p.z);
    float cheek=smoothstep(.011,.043,side);
    float front=smoothstep(.023,.090,p.x);
    float flush=front*cheek*exp(-pow(abs((p.y-1.634)*53.),2.));
    float shadow=mix(.69,1.,smoothstep(1.574,1.614,p.y));
    shadow*=1.-.32*smoothstep(1.637,1.660,p.y);
    shadow*=1.-.26*cheek*(1.-smoothstep(.063,.093,p.x));
    vec3 skin=diffuseColor.rgb*vec3(.79,.644,.535)*shadow;
    skin*=vec3(1.+.12*flush,1.-.057*flush,1.-.047*flush);
    float lips=1.-smoothstep(.75,1.25,length(vec2(p.z/.029,(p.y-1.608)/.010)));
    float edge=1.598+.035*smoothstep(.012,.066,side);
    float jaw=1.-smoothstep(edge-.006,edge+.005,p.y);
    float moustache=(1.-smoothstep(.021,.036,side))
      *(1.-smoothstep(.004,.012,abs(p.y-1.619+.13*side)));
    float beard=max(jaw,moustache)*(1.-lips)*front*smoothstep(1.55,1.58,p.y)*podmuchTraits.y;
    skin*=mix(vec3(1.08,1.055,1.02),vec3(.49,.36,.31),podmuchTraits.x);
    vec2 cell=vec2(p.z+sign(p.z)*(.14-p.x)*.78,p.y+.32*p.x)*1120.;
    cell+=vec2(.24*sin(cell.y*1.83),.23*cos(cell.x*1.57));
    vec3 hash=fract(floor(cell).xyx*vec3(.1031,.1030,.0973));
    hash+=dot(hash,hash.yzx+33.33);
    float density=fract((hash.x+hash.y)*hash.z);
    float hair=1.-smoothstep(.14,.37,length(fract(cell)-.5));
    float detail=1.-smoothstep(.34,1.25,max(fwidth(cell.x),fwidth(cell.y)));
    float grain=mix(.24,step(.38,density)*hair,detail);
    diffuseColor.rgb=mix(skin,vec3(.016,.011,.009),beard*(.29+.62*grain));
    podmuchRoughness=.63+.12*beard-.19*lips;`,
  boots:`
    float luminance=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    float skin=mix(.14,.92,sqrt(clamp(luminance,0.0,1.0)));
    diffuseColor.rgb=mix(diffuseColor.rgb,podmuchBoots*skin,podmuchBootTint*.78);`
};
// Keep a fine mountain and forest silhouette in the lens, even with a filtered sky map.
const lensHorizon=`
  vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float heading=atan(ray.z,ray.x);
  float ridge=.11+.06*sin(heading*5.)+.035*cos(heading*13.)+.018*sin(heading*37.);
  float tree=heading*51.;
  float peak=1.-abs(fract(tree)*2.-1.);
  float line=.024*sin(heading*7.)+.013*cos(heading*15.);
  float width=max(.003,fwidth(ray.y));
  float branches=peak*fract(sin(floor(tree)*.37)*238.7)*(1.-smoothstep(.2,1.,fwidth(tree)));
  float wood=smoothstep(line-.06-width,line-.06+width,ray.y)
    *(1.-smoothstep(line+branches*.093-width,line+branches*.093+width,ray.y));
  float mountain=smoothstep(line-width,line+width,ray.y)*(1.-smoothstep(ridge-width,ridge+width,ray.y));
  outgoingLight*=1.-.39*mountain-.42*wood;
  outgoingLight+=podmuchLens*.12*exp(-abs(ray.y-line+.12)*15.);
`;
function finishMaterial(material,outfit) {
  const name=material.name;
  const {channel,v29}=material.userData;
  const v29cloth=v29&&['suit','legs'].includes(channel);
  if(['suit','legs','gloves','boots','helmet','trim'].includes(channel)) {
    if(channel==='helmet')material.envMapIntensity=1.12;
    material.color=outfit[channel==='trim'?(v29?'gloves':'suit'):channel];
    if(!v29cloth)return;
  }
  const kind=v29cloth?'v29cloth':channel==='bib'||channel==='lens'?channel:
    name==='Rękawice'?'glove':name==='Plastron'?'bib':name.startsWith('Kombinezon')?'cloth':name.startsWith('Kask')?'shell':
    name==='Carbon Pro · szyba'?'lens':name.startsWith('Twarz')?'skin':name==='TAHTO · Skan buta Ahonena'?'boots':null;
  if(!kind) return;
  if(kind==='shell') {
    material.envMapIntensity=1.12;
    material.clearcoat=.62;
    material.clearcoatRoughness=.18;
  } else if(kind==='lens') {
    material.envMapIntensity=1.52;
    material.roughness=v29?.24:.09;
    material.clearcoat=v29?.36:.88;
    material.clearcoatRoughness=.055;
    material.iridescence=.14;
    material.iridescenceThicknessMinimum=220;
    material.iridescenceThicknessMaximum=320;
  }
  material.customProgramCacheKey=()=>`podmuch-finish-${kind}`;
  material.onBeforeCompile=shader=>{
    if(kind==='bib') {
      shader.uniforms.podmuchPrint={value:outfit.print};
      shader.uniforms.podmuchV27={value:Number(channel==='bib')};
      shader.uniforms.podmuchV29={value:Number(!!v29)};
    }
    shader.uniforms.podmuchSuit={value:outfit.suit};
    shader.uniforms.podmuchLegs={value:outfit.legs};
    shader.uniforms.podmuchHelmet={value:outfit.helmet};
    shader.uniforms.podmuchBoots={value:outfit.boots};
    shader.uniforms.podmuchGloves={value:outfit.gloves};
    shader.uniforms.podmuchLens={value:outfit.goggles};
    shader.uniforms.podmuchBootTint=outfit.bootTint;
    shader.uniforms.podmuchFlex={value:outfit.flex};
    shader.uniforms.podmuchTraits={value:outfit.traits};
    shader.uniforms.podmuchFlow={value:outfit.flow};
    shader.uniforms.podmuchDust={value:outfit.dust};
    shader.uniforms.podmuchBib={value:outfit.bib};
    shader.uniforms.podmuchTeamLivery=outfit.team;
    shader.vertexShader='varying vec3 podmuchRest;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\npodmuchRest=position;'
    );
    shader.fragmentShader=restCoordinates+reliefFunction+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float podmuchRelief=0.0,podmuchRoughness=roughness;
        {${finishCode[kind]}}
      `)
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=heightNormal(-vViewPosition,normal,podmuchRelief);')
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=podmuchRoughness;')
      .replace('#include <aomap_fragment>',kind==='cloth'?`#include <aomap_fragment>
        float ndv=max(0.0,dot(normalize(vViewPosition),normal));
        float velvetSheen=pow(1.0-ndv,2.4);
        float crispContour=pow(1.0-ndv,5.2);
        vec3 sheenTint=mix(diffuseColor.rgb,vec3(.93,.97,1.0),0.58+.18*podmuchDust.x);
        totalEmissiveRadiance+=sheenTint*(velvetSheen*(.068+.048*podmuchFlex.z)+crispContour*(.085+.055*podmuchDust.x));`:
        (kind==='glove'||kind==='boots')?`#include <aomap_fragment>
        float gearRim=pow(1.0-max(0.0,dot(normalize(vViewPosition),normal)),3.8);
        totalEmissiveRadiance+=mix(diffuseColor.rgb,vec3(.88,.94,1.0),.62)*gearRim*.052;`:'#include <aomap_fragment>');
    if(kind==='lens')shader.fragmentShader=shader.fragmentShader.replace(
      '#include <opaque_fragment>',lensHorizon+'\n#include <opaque_fragment>'
    );
  };
}

function attachFace(model,face,hasV29) {
  const mesh=face.getObjectByProperty('isMesh',true);
  const rigMesh=model.getObjectByProperty('isSkinnedMesh',true);
  const {skeleton,bindMatrix}=rigMesh;
  const {geometry,material}=mesh;
  const position=geometry.getAttribute('position');
  const indices=new Uint16Array(position.count*4);
  const weights=new Float32Array(indices.length);
  const [torso,neck,head]=['torso','neck','head'].map(name=>skeleton.bones.findIndex(bone=>bone.name===name));
  const smooth=(min,max,value)=>{
    const t=clamp((value-min)/(max-min),0,1);
    return t*t*(3-2*t);
  };
  for(let i=0;i<position.count;i++) {
    const x=position.getX(i),y=position.getY(i);
    // Give the jaw breadth below the cheekbones, then taper into the neck.
    const z=position.getZ(i);
    const mandible=smooth(.054,.102,x)*(1-smooth(1.595,1.644,y));
    const throat=(1-smooth(1.535,1.581,y))*smooth(1.448,1.502,y);
    position.setXYZ(i,x+.004*mandible+.003*throat,y,
      z*(1+.21*mandible+throat*(.065+.055*(1-smooth(1.485,1.537,y)))));
    const shoulder=1-smooth(1.476,1.515,y);
    const jaw=smooth(.064,.112,x)*smooth(1.548,1.589,y);
    const skull=Math.max(smooth(1.555,1.624,y),jaw);
    const offset=i*4;
    indices[offset]=torso;
    indices[offset+1]=neck;
    indices[offset+2]=head;
    weights[offset]=shoulder;
    weights[offset+1]=(1-shoulder)*(1-skull);
    weights[offset+2]=(1-shoulder)*skull;
  }
  // Small facial blend shape driven by the celebration pose.
  const [smile,breadth,chin,nose,breath]=Array.from({length:5},()=>new Float32Array(position.count*3));
  for(let i=0;i<position.count;i++) {
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
    const corner=Math.exp(-(((Math.abs(z)-.024)/.014)**2+((y-1.608)/.015)**2))*smooth(.092,.123,x);
    // Keep the eye socket, ear pads and neck joins on the original contact surfaces.
    const lower=smooth(1.545,1.582,y)*(1-smooth(1.62,1.659,y))*smooth(.015,.083,x);
    const tip=Math.exp(-(((y-1.636)/.013)**2+(z/.019)**2))*smooth(.116,.139,x);
    breadth[3*i+2]=.17*z*lower;
    chin[3*i]=.009*lower*smooth(.104,.126,x);
    chin[3*i+1]=-.009*lower*(1-smooth(1.577,1.612,y));
    nose[3*i]=.008*tip;
    nose[3*i+2]=.17*z*tip;
    breath[3*i+1]=-.0037*lower*(1-smooth(1.60,1.611,y))*smooth(.082,.12,x);
    smile[3*i]=-.0018*corner;
    smile[3*i+1]=.0046*corner;
    smile[3*i+2]=.0032*Math.sign(z)*corner;
  }
  geometry.morphTargetsRelative=true;
  geometry.morphAttributes.position=[smile,breadth,chin,nose,breath].map(array=>new BufferAttribute(array,3));
  geometry.setAttribute('skinIndex',new BufferAttribute(indices,4));
  geometry.setAttribute('skinWeight',new BufferAttribute(weights,4));
  const skin=new SkinnedMesh(geometry,material);
  skin.name='FaceScan';
  skin.bind(skeleton,bindMatrix);
  model.add(skin);
  if(hasV29) {
    const shaped=geometry.clone();
    const rest=shaped.getAttribute('position');
    const normals=shaped.getAttribute('normal');
    const normal=new Vector3();
    for(let i=0;i<rest.count;i++) {
      const x=rest.getX(i),y=rest.getY(i),z=rest.getZ(i);
      const crown=y>1.682?1.682+(y-1.682)*.32:y;
      const weight=smooth(1.452,1.536,crown);
      const sx=1+.13*weight,sy=1+.115*weight,sz=1+.17*weight;
      rest.setXYZ(i,.031+(x-.031)*sx,1.554+(crown-1.554)*sy-.023*weight,z*sz);
      normal.set(normals.getX(i)/sx,normals.getY(i)/sy,normals.getZ(i)/sz).normalize();
      normals.setXYZ(i,normal.x,normal.y,normal.z);
    }
    const v29Face=new SkinnedMesh(shaped,material);
    v29Face.name='FaceScanV29';
    v29Face.visible=false;
    v29Face.bind(skeleton,bindMatrix);
    model.add(v29Face);
  }
}

// Outfit variants share one animated skeleton, face and removable headgear mounts.
function attachOutfits(model,items,helmet,goggles) {
  const reference=model.getObjectByProperty('isSkinnedMesh',true);
  const refIndex=new Map(reference.skeleton.bones.map((bone,index)=>[bone.name,index]));
  model.traverse(part=>{
    if(part.isMesh&&!['FaceScan','FaceScanV29'].includes(part.name)&&part.material.name!=='Pasek kasku') part.userData.variant='classic';
  });
  for(const [id,scene] of items) {
    for(const [parent,node] of [[model,'V27Body'],[helmet,'V27Shell'],[goggles,'V27Visor']]) {
      const group=scene.getObjectByName(node);
      group.traverse(part=>{
        if(part.isSkinnedMesh) {
          const ownBones=part.skeleton?.bones??[];
          const mismatch=ownBones.length!==reference.skeleton.bones.length||ownBones.some((b,i)=>b.name!==reference.skeleton.bones[i]?.name);
          if(mismatch) {
            const remap=ownBones.map(b=>refIndex.get(b.name)??0);
            const joints=part.geometry.getAttribute('skinIndex');
            if(joints) {
              for(let i=0;i<joints.count;i++) {
                joints.setXYZW(i,remap[joints.getX(i)]??0,remap[joints.getY(i)]??0,remap[joints.getZ(i)]??0,remap[joints.getW(i)]??0);
              }
              joints.needsUpdate=true;
            }
          }
          part.bind(reference.skeleton,reference.bindMatrix);
        }
        if(part.isMesh) part.userData.variant=id;
      });
      parent.add(group);
    }
  }
}

export async function loadAthlete(binary,bootAsset,gogglesAsset,faceAsset,helmetAsset,v27Asset,v28Asset,v29Asset,v29GeminiAsset) {
  const loader=new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const [file,boot,goggles,face,helmet,v27,v28,v29,v29Gemini]=await Promise.all([
    loader.parseAsync(binary,''),
    bootAsset?loader.parseAsync(bootAsset,''):null,
    gogglesAsset?loader.parseAsync(gogglesAsset,''):null,
    faceAsset?loader.parseAsync(faceAsset,''):null,
    helmetAsset?loader.parseAsync(helmetAsset,''):null,
    v27Asset?loader.parseAsync(v27Asset,''):null,
    v28Asset?loader.parseAsync(v28Asset,''):null,
    v29Asset?loader.parseAsync(v29Asset,''):null,
    v29GeminiAsset?loader.parseAsync(v29GeminiAsset,''):null
  ]);
  const model=file.scene;
  // Equipment is authored in the rig's resting coordinates.
  function mount(part,name) {
    const bone=model.getObjectByName(name);
    part.position.sub(bone.position);
    bone.add(part);
  }
  if(boot) {
    const left=boot.scene.clone();
    left.scale.z=-1;
    mount(left,'bootL');
    mount(boot.scene,'bootR');
  }
  if(face) attachFace(model,face.scene,!!v29);
  if(helmet) mount(helmet.scene,'head');
  if(goggles) mount(goggles.scene,'head');
  if(v27||v28||v29||v29Gemini) attachOutfits(model,[['v27',v27?.scene],['v28',v28?.scene],['v29',v29?.scene],['v29gemini',v29Gemini?.scene]].filter(([,scene])=>scene),helmet.scene,goggles.scene);
  return rigAthlete(model);
}
function rigAthlete(model,ownMaterials=false,print=racePrint()) {
  const bindings=new Map();
  const a=new Vector3(),b=new Vector3(),right=new Vector3(),axis=new Vector3(),across=new Vector3();
  const matrix=new Matrix4(),stretch=new Matrix4();
  const prepared=new Set();
  const variants=[];
  const availableVariants=new Set(['classic']);
  const outfit={print,suit:new Color('#365b69'),legs:new Color('#1e2e39'),helmet:new Color('#dde8e0'),
    boots:new Color('#353e48'),gloves:new Color('#192333'),goggles:new Color(.49,.69,.93),bootTint:{value:0},
    traits:new Vector2(),flex:new Vector3(),flow:new Vector2(),dust:new Vector2(),bib:new Vector2(1,0),team:{value:0}};
  const face=model.getObjectByName("FaceScan");
  const v29Face=model.getObjectByName('FaceScanV29');
  const shell=model.getObjectByName('helmet')?.parent;
  const visor=model.getObjectByName('goggles')?.parent;
  let chinstrap;
  // Both GLBs are mounted in head rest space. Translate the group, not just
  // its painted shell, so padding, strap and lens move together on each copy.
  function updateHeadgear(rig) {
    if(!shell||!visor||shell===visor)return;
    const lift=rig.visorLift||0,carry=rig.shellCarry||0;
    if(!lift&&!carry&&!worn.moved)return;
    worn.moved=!!(lift||carry);
    const head=bindings.get('head').object;
    shell.position.copy(head.position).negate();
    if(carry) {
      const [wrist,grip]=rig.joints.handL;
      a.fromArray(wrist).lerp(b.fromArray(grip),.5);
      a.x-=.056;
      a.y-=.036;
      a.z+=.112;
      a.applyMatrix4(matrix.copy(head.matrix).invert());
      // Centre of the shell in the original GLB.
      a.add(head.position).sub(b.set(.031,1.688,0));
      shell.position.addScaledVector(a,Math.min(1,carry*5));
    }
    visor.position.copy(shell.position);
    visor.position.y+=.067*lift;
    visor.position.x-=.011*lift;
    if(chinstrap)chinstrap.visible=worn.model!=='v29'&&carry<.01;
  }
  // A freshly cloned jumper may inherit a lifted visor from an interview.
  const worn={moved:ownMaterials};
  model.traverse(object=>{
    if(object.isMesh) {
      if(object.userData.variant) {
        variants.push(object);
        availableVariants.add(object.userData.variant);
        object.visible=object.userData.variant==='classic';
      }
      if(ownMaterials) object.material=object.material.clone();
      if(object.material.name==='Pasek kasku')chinstrap=object;
      object.castShadow=true;
      object.receiveShadow=true;
      object.frustumCulled=false;
      if(!prepared.has(object.material)) {
        object.material.envMapIntensity=.62;
        finishMaterial(object.material,outfit);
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
  function update(rig,style,actor=null,selection=null) {
    const {origin,roll,angle,joints,yaw=0}=rig;
    const variant=availableVariants.has(style?.model)?style.model:'classic';
    if(worn.model!==variant) {
      for(const part of variants) part.visible=part.userData.variant===variant;
      if(v29Face) {
        face.visible=variant!=='v29';
        v29Face.visible=variant==='v29';
      }
      if(chinstrap)chinstrap.visible=variant!=='v29'&&(rig.shellCarry??0)<.01;
      worn.model=variant;
    }
    if(face) {
      const id=style?.faceId??0;
      const shape=(variant==='v29'?v29Face??face:face).morphTargetInfluences;
      shape[0]=rig.smile??0;
      shape[1]=id?((id%4)-1.5)*.64:0;
      shape[2]=id?(Math.floor(id/4)-1.5)*.6:0;
      shape[3]=id?Math.sin(2.42*id):0;
      shape[4]=rig.breath??0;
      outfit.traits.set(id?(id*7%16)/16:.13,style?.beard??(id?[.03,.52,1,1.38][id%4]:1));
    }
    model.position.fromArray(origin);
    model.rotation.set(roll,-yaw,angle,'YZX');
    for(const [key,fallback] of [['suit','#365b69'],['legs','#1e2e39'],['helmet','#dde8e0'],['boots','#353e48'],['goggles','#bad9f7'],['gloves','#192333']]) {
      const paint=style?.[key]??fallback;
      if(paint===worn[key]) continue;
      if(key==='goggles'&&paint===fallback) outfit.goggles.setRGB(.49,.69,.93);
      else outfit[key].set(paint);
      worn[key]=paint;
    }
    outfit.bootTint.value=Number(worn.boots!=='#353e48');
    outfit.team.value=style?.livery==='team27'?1:0;
    outfit.flow.set(rig.fabricPhase??0,rig.fabricLoad??0);
    const snowfall=clamp(selection?.snowfall??0,0,1);
    const fell=actor?.landing==='Upadek'&&(actor.state==='outrun'||actor.state==='result')&&actor.outStart!==undefined;
    const fallAge=fell?Math.max(0,(actor.tick??0)-actor.outStart):0;
    const fallDust=fell?clamp(fallAge/.45,0,1)*.85:0;
    const weatherDust=actor&&!actor.ceremony&&!actor.outfitPreview?snowfall*.22:0;
    const coldFrost=actor&&!actor.ceremony?(selection?.time==='night'?.58:selection?.time==='dawn'||selection?.time==='sunset'?.38:.20)+snowfall*.38:0;
    outfit.dust.set(Math.max(fallDust,weatherDust),clamp(coldFrost,0,.85));
    outfit.bib.set(style?.bibNumber??(variant==='v29'?29:outfit.team.value||variant!=='classic'?27:1),
      style?.yellowBib||(variant==='v29'&&style?.v29Palette==='chestnut')?1:0);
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
    updateHeadgear(rig);
  }
  const headParts=[...new Set([shell,visor,face,v29Face,chinstrap].filter(Boolean))];
  function hideHeadForView() {
    const visible=headParts.filter(part=>part.visible);
    for(const part of visible)part.visible=false;
    return ()=>{for(const part of visible)part.visible=true;};
  }
  return {model,bindings,update,print,hideHeadForView,copy:()=>rigAthlete(cloneSkeleton(model),true,print)};
}

const skyGeometry=new SphereGeometry(1600,40,22);
function makeSky(reflections=false) {
  const material=new ShaderMaterial({
    side:BackSide,depthWrite:false,fog:false,
    uniforms:{
      panorama:{value:null},skyBlend:{value:0},skyHeading:{value:0},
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
      uniform float cover,night,disc,stadium,skyBlend,skyHeading;
      uniform sampler2D panorama;
      float hash(vec2 p) { vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float noise(vec2 p) {
        vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
      }
      float lunarSurface(vec2 uv) {
        float z=sqrt(max(0.,1.-dot(uv,uv)));
        float maria=smoothstep(.35,.68,noise(uv*3.1+4.)+.24*noise(uv*8.));
        vec2 cell=fract(uv*5.)-.5;
        float radius=.09+.22*hash(floor(uv*5.));
        float r=length(cell);
        float crater=smoothstep(radius-.085,radius,r)-smoothstep(radius,radius+.065,r);
        return (.56+.44*z)*(1.06-.60*maria+.27*crater+.13*noise(uv*17.));
      }
      void main() {
        vec3 d=normalize(ray);
        float mid=pow(max(d.y,0.0),.52);
        vec3 sky=mix(horizon,zenith,min(1.0,mid*1.24));
        sky=mix(sky,low,smoothstep(0.0,.57,-d.y));
        vec2 p=d.xz/max(.11,d.y+.27)*3.2;
        float coverNoise=noise(p)*.52+noise(p*2.08)*.25+noise(p*4.29)*.14+noise(p*8.52)*.06+noise(p*15.7)*.03;
        float coverage=smoothstep(.52-cover*.24,.77-cover*.15,coverNoise)*smoothstep(.005,.24,d.y);
        float cloudEdge=coverage*(1.0-smoothstep(.66,.92,coverNoise));
        float cloudThick=smoothstep(.62,.90,coverNoise)*coverage;
        vec3 muted=mix(vec3(.56,.66,.76),vec3(.036,.056,.088),night);
        vec3 horizonBand=vec3(.92,.96,1.0)*mix(.14,.28,max(0.,1.-sun.y))*(1.-night);
        sky+=horizonBand*exp(-max(d.y,0.)*12.)*(1.-cover*.55);
        sky=mix(sky,muted,cover*cover*.62);
        vec3 cloudBase=mix(cloud,muted,cover*.42);
        cloudBase=mix(cloudBase,cloudBase*mix(vec3(.68,.75,.86),vec3(.5,.58,.72),night),cloudThick*.58);
        float sunForward=pow(max(dot(d,sun),0.0),5.0);
        vec3 rimGlow=mix(vec3(1.0,.94,.82),vec3(.52,.66,.92),night)*(cloudEdge*(.18+.82*sunForward));
        sky=mix(sky,cloudBase+rimGlow*(1.-night*.65)*(1.-cover*.45),coverage*.94);
        float longitude=atan(d.z,d.x)*.15915494+skyHeading;
        float latitude=asin(clamp(d.y,0.0,1.0))*.63661977;
        vec3 hdr=(exp2(texture2D(panorama,vec2(longitude,latitude)).rgb*10.0)-1.0)/16.0;
        sky=mix(sky,min(hdr,vec3(3.0)),skyBlend*smoothstep(-.04,.17,d.y));
        float light=max(dot(d,sun),0.0);
        float separation=length(d-sun);
        float visibility=(1.-coverage*.88)*(1.-smoothstep(.26,1.,cover));
        float lowSun=(1.-night)*(1.-smoothstep(.17,.55,sun.y));
        float radius=mix(.013+.004*lowSun,.021,night);
        float edge=max(.0006,fwidth(separation)*.64);
        float disk=1.-smoothstep(radius-edge,radius+edge,separation);
        vec3 tint=mix(vec3(1.,.88,.65),vec3(.78,.88,1.),night);
        float halo=exp(-separation*18.)+.31*exp(-separation*6.);
        sky+=glare*halo*visibility*(.68+lowSun*.58+night*1.35);
        if(night>.5&&disk>0.) {
          vec3 east=normalize(cross(sun,vec3(0.,1.,0.)));
          vec2 uv=vec2(dot(d,east),dot(d,cross(east,sun)))/radius;
          tint*=lunarSurface(uv)*1.10;
        }
        sky+=tint*disc*disk*visibility;
        // Cloud gaps spread the low sun into fans, anchored in world space.
        if(lowSun>0.&&separation<.65&&d.y<sun.y&&stadium<.5) {
          float across=dot(d,normalize(cross(sun,vec3(0.,1.,0.))));
          float angle=atan(across,max(.001,sun.y-d.y));
          float rays=smoothstep(.28,.8,noise(vec2(angle*8.,4.7)));
          float fade=smoothstep(.012,.065,separation)*(1.-smoothstep(.1,.62,separation));
          sky+=glare*.32*rays*visibility*fade*smoothstep(0.,.04,sun.y-d.y);
        }
        // Two-layer starry night sky with subtle Milky Way dust band.
        float clearNight=night*smoothstep(.08,.48,d.y)*(1.0-cover)*(1.0-coverage*.92);
        vec2 stars1=vec2(atan(d.z,d.x)*95.0,d.y*181.0);
        float q1=hash(floor(stars1));
        vec2 d1=fract(stars1)-vec2(.24+q1*.45,.39+q1*.28);
        float spark1=(1.0-smoothstep(.048,.145,length(d1)))*smoothstep(.970,.997,q1);
        vec3 starHue=mix(vec3(.68,.80,1.0),vec3(1.0,.90,.74),hash(floor(stars1)+17.3));
        vec2 stars2=vec2(atan(d.z,d.x)*210.0+13.7,d.y*340.0+7.1);
        float q2=hash(floor(stars2));
        vec2 d2=fract(stars2)-vec2(.3+.4*q2,.3+.4*hash(floor(stars2)+5.9));
        float spark2=(1.0-smoothstep(.06,.18,length(d2)))*smoothstep(.978,.998,q2);
        float mwAxis=exp(-pow((d.y-.52+d.x*.32)*3.8,2.0));
        float mwDust=noise(vec2(atan(d.z,d.x)*4.5,d.y*7.0))*noise(vec2(atan(d.z,d.x)*11.0+3.1,d.y*14.0));
        sky+=(starHue*spark1*1.15+vec3(.64,.76,.98)*spark2*.52+vec3(.10,.14,.24)*mwAxis*mwDust*.42)*clearNight;
        // Subtle procedural aurora curtain across clear northern night skies (zero extra draw calls).
        if(clearNight>.01&&stadium<.5) {
          float az=atan(d.z,d.x);
          float band=exp(-pow((d.y-.33-.085*sin(az*2.1+.6)-.038*sin(az*5.0-1.1))*7.2,2.0));
          float curtain=noise(vec2(az*4.6+.5,d.y*3.2))*noise(vec2(az*11.5-1.3,d.y*2.0));
          float ray=smoothstep(.22,.82,curtain)*(.55+.45*sin(az*14.0+sin(az*3.0)*2.5));
          vec3 auroraCol=mix(vec3(.08,.78,.56),vec3(.34,.22,.78),smoothstep(.28,.56,d.y));
          sky+=auroraCol*band*ray*clearNight*.28;
        }
        // Rich stadium environment reflection dome: alpine peaks, dark spruce skyline, FIS perimeter boards,
        // bright snow-slope underside bounce, and night floodlight/tribune accents for goggles, skis, and glass.
        if(stadium>.5) {
          float az=atan(d.z,d.x);
          float peaks=.045+.075*pow(noise(vec2(az*3.2+.8,1.7)),1.4)+.032*noise(vec2(az*9.5,2.3));
          float ridge=.018+.038*noise(d.xz*16.0)+.022*noise(d.xz*48.0);
          vec3 peakCol=mix(vec3(.78,.86,.95),vec3(.04,.06,.11),night);
          vec3 snow=mix(vec3(.88,.93,1.0),vec3(.16,.22,.34),night);
          vec3 forest=mix(vec3(.055,.11,.135),vec3(.009,.016,.034),night);
          // Alpine distant ridge above the conifer treeline
          sky=mix(sky,peakCol,smoothstep(peaks+.018,peaks-.012,d.y)*smoothstep(ridge-.006,ridge+.022,d.y)*(1.-cover*.45));
          // Perimeter FIS blue/white ad-board ribbon right along the lower snowline
          float boardBand=smoothstep(.045,.018,abs(d.y+.032));
          vec3 boardHue=mix(vec3(.10,.36,.74),vec3(.92,.96,1.0),step(.5,fract(az*6.5)))*mix(1.0,.42,night);
          vec3 snowBounce=snow*(.82+.36*smoothstep(-.05,-.65,d.y));
          vec3 terrain=mix(forest,snowBounce,smoothstep(.015,.14,-d.y));
          terrain=mix(terrain,boardHue,boardBand*.58);
          sky=mix(sky,terrain,1.0-smoothstep(ridge-.012,ridge+.012,d.y));
          // Crisp stadium tribune glow band at night
          if(night>.5) {
            float tribune=exp(-pow((d.y+.01)*22.0,2.0))*pow(.5+.5*sin(az*2.0+.4),2.0);
            float warmSpots=.45+.55*pow(.5+.5*cos(az*38.0),4.0);
            sky+=vec3(1.0,.72,.42)*tribune*warmSpots*.85;
            // Subtle cyan/emerald scoreboard reflection accent on one side
            float boardGlow=exp(-pow((d.y-.04)*18.0,2.0))*exp(-pow(az+1.1,2.0)*6.0);
            sky+=vec3(.22,.82,1.0)*boardGlow*1.35;
          }
        }
        if(stadium*night>.5) {
          float bearing=atan(d.z,d.x);
          float mainRow=exp(-pow((d.y-.28)*18.0,2.0));
          float upperRow=.65*exp(-pow((d.y-.47)*23.0,2.0));
          float cool=pow(.5+.5*cos(bearing*4.0+.8),21.0);
          float warm=pow(.5+.5*cos(bearing*4.0-1.42),24.0);
          float lenses=.46+.54*pow(.5+.5*cos(bearing*47.0),2.0);
          sky+=(vec3(.46,.70,1.0)*cool+vec3(1.0,.62,.35)*warm)*(mainRow+upperRow)*lenses*5.4;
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

function materialSet(detail,shadows,mountainMap) {
  const snow=kind=>makeSnowMaterial(kind,detail,shadows);
  return [
    makeSceneryMaterial(detail),
    snow('powder'),snow('groomed'),
    makeMountainMaterial(detail,mountainMap,shadows),
    new MeshStandardMaterial({vertexColors:true,side:DoubleSide,emissive:0xffb362,emissiveIntensity:.04,roughness:.54}),
    snow('packed'),snow('ice')
  ];
}

const palette=new Map();
function colorOf(value) {
  if(!palette.has(value)) palette.set(value,new Color(value));
  return palette.get(value);
}
function triangleNormal(a,b,c,out) {
  const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
  const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,n=Math.hypot(nx,ny,nz)||1;
  out[0]=nx/n;out[1]=ny/n;out[2]=nz/n;
  return out;
}

// Only flat rectangular lamps can share a unit quad. Keep skewed, detailed
// and custom-normal faces in their original spatial chunks.
function lampTransform(face) {
  if(face.list.length!==4||face.normals||face.detail)return null;
  const [a,b,c,d]=face.list;
  const origin=new Vector3(...a),u=new Vector3(...b).sub(origin),v=new Vector3(...d).sub(origin);
  const normal=new Vector3().crossVectors(u,v);
  if(normal.lengthSq()<1e-14||Math.abs(u.dot(v))>1e-8)return null;
  if(new Vector3(...c).sub(origin).sub(u).sub(v).lengthSq()>1e-16)return null;
  return new Matrix4().makeBasis(u,v,normal.normalize()).setPosition(origin);
}

function lampPanels(panels,material) {
  const draw=writer(6);
  draw.write([{list:[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],color:0xffffff}]);
  const mesh=new InstancedMesh(draw.geometry,material,panels.length);
  panels.forEach(({matrix,color},i)=>{
    mesh.setMatrixAt(i,matrix);
    mesh.setColorAt(i,colorOf(color));
  });
  mesh.computeBoundingSphere();
  return mesh;
}

// Static, non-shadow-casting instances only. Keep the original transforms
// and colours so that each camera can select a different subset in order.
function instanceSector(mesh,shapes,padding) {
  const local=new Sphere(),matrix=new Matrix4(),bounds=[];
  for(const shape of shapes){
    if(!shape.boundingSphere)shape.computeBoundingSphere();
    local.union(shape.boundingSphere);
  }
  local.radius+=padding;
  const transforms=mesh.instanceMatrix,colors=mesh.instanceColor;
  const full=transforms.array.slice(),tints=colors?.array.slice();
  const slots=new Int32Array(mesh.count);
  for(let i=0;i<mesh.count;i++){
    slots[i]=i;
    mesh.getMatrixAt(i,matrix);
    bounds.push(local.clone().applyMatrix4(matrix));
  }
  return view=>{
    const sector=mesh.boundingSphere;
    if(!view.intersectsSphere(sector))return; // Three skips the entire sector.
    const fullyVisible=view.planes.every(plane=>plane.distanceToPoint(sector.center)>=sector.radius);
    let count=0,firstChanged=Infinity;
    for(let i=0;i<bounds.length;i++){
      if(!fullyVisible&&!view.intersectsSphere(bounds[i]))continue;
      if(slots[count]!==i){
        firstChanged=Math.min(firstChanged,count);
        slots[count]=i;
        for(let j=0;j<16;j++)transforms.array[count*16+j]=full[i*16+j];
        if(colors)for(let j=0;j<3;j++)colors.array[count*3+j]=tints[i*3+j];
      }
      count++;
    }
    mesh.count=count;
    if(firstChanged<count){
      // A feed and the main camera may both change the subset before an upload.
      // Keep all dirty ranges until Three has sent them.
      transforms.addUpdateRange(firstChanged*16,(count-firstChanged)*16);
      transforms.needsUpdate=true;
      if(colors){
        colors.addUpdateRange(firstChanged*3,(count-firstChanged)*3);
        colors.needsUpdate=true;
      }
    }
  };
}

// Opaque stadium materials use the same double-sided depth pass. Cache a
// position-only indexed mesh per sector, with exactly the original triangles.
const stadiumShadowLayer=7;
function stadiumShadowMeshes(sectors,material) {
  const geos=[];
  let totalVerts=0,totalIndices=0;
  for(const faces of sectors.values()){
    const points=[],indices=[],vertices=new Map();
    function index(point){
      const x=Math.fround(point[0]),y=Math.fround(point[1]),z=Math.fround(point[2]);
      const key=x+':'+y+':'+z;
      let id=vertices.get(key);
      if(id===undefined){
        id=points.length/3;
        vertices.set(key,id);
        points.push(x,y,z);
      }
      return id;
    }
    for(const {list} of faces){
      if(list.length<3)continue;
      const first=index(list[0]);
      let previous=index(list[1]);
      for(let i=2;i<list.length;i++){
        const next=index(list[i]);
        indices.push(first,previous,next);
        previous=next;
      }
    }
    if(!indices.length)continue;
    const geometry=new BufferGeometry();
    geometry.setAttribute('position',new BufferAttribute(new Float32Array(points),3));
    geometry.setIndex(indices);
    geometry.computeBoundingBox();
    geometry.boundingBox.expandByScalar(.03);
    geometry.computeBoundingSphere();
    totalVerts+=points.length/3;
    totalIndices+=indices.length;
    geos.push(geometry);
  }
  if(!geos.length)return [];
  const batch=new BatchedMesh(geos.length,totalVerts,totalIndices,material);
  batch.castShadow=true;
  batch.layers.set(stadiumShadowLayer);
  batch.matrixAutoUpdate=false;
  batch.sortObjects=false;
  batch.perObjectFrustumCulled=true;
  const identity=new Matrix4();
  for(const geo of geos) {
    const gid=batch.addGeometry(geo);
    const iid=batch.addInstance(gid);
    batch.setMatrixAt(iid,identity);
    geo.dispose();
  }
  batch.computeBoundingBox();
  batch.computeBoundingSphere();
  return [batch];
}

// Three's sphere test is loose for long boards and flat stretches of snow.
// Test the actual projection of each pass (including temporal jitter and the
// stadium feed). Static shadow casters are managed by the light camera.
function stadiumCulling(scene) {
  const view=new Frustum(),projection=new Matrix4(),lastProj=new Float32Array(16),hidden=[];
  let chunks=[],sectors=[],hasLastProj=false;
  function restore(){
    for(const chunk of hidden)chunk.visible=true;
    hidden.length=0;
  }
  scene.onBeforeRender=(renderer,scene,camera)=>{
    if(hidden.length)restore(); // Recover if the previous pass was interrupted.
    projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const pe=projection.elements;
    let same=hasLastProj;
    if(same) {
      for(let i=0;i<16;i++) if(Math.abs(pe[i]-lastProj[i])>1e-7){same=false;break;}
    }
    view.setFromProjectionMatrix(projection,camera.coordinateSystem,camera.reversedDepth);
    if(!same) {
      lastProj.set(pe);
      hasLastProj=true;
      for(const select of sectors)select(view);
    }
    for(const {chunk,bounds} of chunks){
      if(!chunk.visible||view.intersectsBox(bounds))continue;
      chunk.visible=false;
      hidden.push(chunk);
    }
  };
  scene.onAfterRender=restore;
  return (next,forest,supporters)=>{
    restore();
    hasLastProj=false;
    chunks=next;
    sectors=forest.groups.map(mesh=>instanceSector(mesh,forest.shapes,.02));
    // Include waving arms and bouncing in the local bounds of both fan models.
    for(const mesh of supporters.stands)sectors.push(instanceSector(mesh,supporters.shapes,.95));
  };
}

function worldGroups(faces) {
  const groups=new Map();
  for(const face of faces) {
    if(face.motion||face.fallbackFan||face.legacyTree||face.scenery) continue;
    const type=face.material===8?8:face.finish>=10?7:clamp(face.material,0,6),x=face.list[0][0],z=face.list[0][2];
    const nearby=x>-265&&x<566&&Math.abs(z)<200&&type!==3;
    if(type===4){
      const matrix=lampTransform(face);
      if(matrix){
        const key='lamps:'+nearby;
        if(!groups.has(key))groups.set(key,{type,nearby,detail:0,panels:[]});
        groups.get(key).panels.push({matrix,color:face.color});
        continue;
      }
    }
    const detail=face.detail||0;
    const sector=Math.floor(x/36)+':'+Math.floor(z/44);
    const key=nearby||detail?`${type}:${sector}:${detail}`:`${type}:distance:${Math.floor(x/140)}:${Math.floor(z/140)}`;
    if(!groups.has(key)) groups.set(key,{type,nearby,detail,sector,list:[],count:0});
    const group=groups.get(key);
    group.list.push(face);
    group.count+=3*(face.list.length-2);
  }
  return groups.values();
}

function writer(count,dynamic=false,scenery=false,withUV=false) {
  const geometry=new BufferGeometry();
  const position=new Float32Array(count*3),normal=new Float32Array(count*3),color=new Float32Array(count*3);
  const uv=dynamic||withUV?new Float32Array(count*2):null;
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
  const flatNormal=[0,0,0];
  function write(faces) {
    let n=0;
    for(const face of faces) {
      const {list,normals,texcoords}=face,c=colorOf(face.color);
      for(let i=1;i<list.length-1;i++) {
        const unit=normals?.[0]&&normals[i]&&normals[i+1]?null:triangleNormal(list[0],list[i],list[i+1],flatNormal);
        for(let corner=0;corner<3;corner++) {
          const j=corner===0?0:i+corner-1;
          if(n>=count) throw new Error('Przekroczono bufor geometrii sprzętu.');
          const p=list[j],direction=normals?.[j]||unit,k=n*3;
          position[k]=p[0];position[k+1]=p[1];position[k+2]=p[2];
          normal[k]=direction[0];normal[k+1]=direction[1];normal[k+2]=direction[2];
          color[n*3]=c.r;color[n*3+1]=c.g;color[n*3+2]=c.b;
          if(uv) {
            uv[n*2]=texcoords?.[j][0]??0;
            uv[n*2+1]=texcoords?.[j][1]??0;
          }
          if(surfaceKind) surfaceKind[n]=dynamic&&!scenery?(face.material===4?6:Math.max(0,face.material-5)):face.finish??0;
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

function equipmentMaterial(skiMap,tiles) {
  const material=new MeshPhysicalMaterial({
    vertexColors:true,side:DoubleSide,roughness:.54,metalness:.10,envMapIntensity:1.05,
    clearcoat:.92,clearcoatRoughness:.11
  });
  material.onBeforeCompile=shader=>{
    shader.uniforms.traceSnow=tiles;
    if(skiMap) shader.uniforms.skiPrint={value:skiMap};
    shader.vertexShader='attribute float surfaceKind;\nvarying float kitKind;\nvarying vec2 skiUV;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nkitKind=surfaceKind;skiUV=(surfaceKind>4.5&&surfaceKind<5.5)?position.xz*vec2(.65,1.3):uv;'
    );
    shader.fragmentShader='uniform highp sampler2DArray traceSnow;\n'+(skiMap?'uniform sampler2D skiPrint;\n':'')+'varying float kitKind;\nvarying vec2 skiUV;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        bool laser=kitKind>5.5;
        bool trace=kitKind>4.5&&!laser;
        bool careerPaint=kitKind>3.5&&!trace&&!laser;
        vec2 skiDx=dFdx(skiUV),skiDy=dFdy(skiUV);
        if(trace) {
          vec4 grain=textureGrad(traceSnow,vec3(skiUV,${surfaceLayers.wornSnow}.0),skiDx,skiDy);
          float lines=sin(skiUV.y*68.0+grain.a*2.0);
          float fade=1.0-smoothstep(.01,.05,abs(skiDx.y)+abs(skiDy.y));
          diffuseColor.rgb*=1.0+.54*(grain.a-.5)+.055*lines*fade;
        }
        float lacquer=careerPaint?1.0:1.0-smoothstep(.2,.6,abs(kitKind-2.0));
        float metalEdge=1.0-smoothstep(.2,.6,abs(kitKind-3.0));
        float bindingMask=1.0-smoothstep(.2,.6,abs(kitKind-1.0));
        ${skiMap?`
          if(lacquer>.5) {
            vec3 ink=textureGrad(skiPrint,skiUV,skiDx,skiDy).rgb;
            float pigment=smoothstep(.12,.32,ink.g-ink.b);
            if(careerPaint) {
              float shade=max(ink.r,max(ink.g,ink.b));
              diffuseColor.rgb*=mix(.45,1.04,smoothstep(.04,.65,shade));
            } else diffuseColor.rgb=mix(ink,diffuseColor.rgb*(ink.g/.745),pigment);
          }
        `:''}
      `)
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.34,lacquer);
        roughnessFactor=mix(roughnessFactor,.38,bindingMask);
        roughnessFactor=mix(roughnessFactor,.205,metalEdge);
        if(laser) roughnessFactor=.16;
      `)
      .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
        metalnessFactor=mix(metalnessFactor,.16,lacquer);
        metalnessFactor=mix(metalnessFactor,.36,bindingMask);
        metalnessFactor=mix(metalnessFactor,.83,metalEdge);
      `)
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        if(laser) totalEmissiveRadiance+=diffuseColor.rgb*1.48;
      `)
      .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
        material.clearcoat*=lacquer;
        float skiScratchCoord=skiUV.y*165.0+sin(skiUV.x*14.0)*.9;
        float skiScratchFade=(1.0-smoothstep(.35,1.8,fwidth(skiScratchCoord)))*lacquer;
        float skiScratch=sin(skiScratchCoord)*cos(skiUV.y*71.0-skiUV.x*4.5)*skiScratchFade;
        material.clearcoatRoughness=clamp(.13+.17*fwidth(skiUV.x)+.045*skiScratch,.09,.42);
      `);
  };
  return material;
}

function fromBase64(value) {
  if(value instanceof ArrayBuffer)return value;
  const data=atob(value),bytes=new Uint8Array(data.length);
  for(let i=0;i<data.length;i++) bytes[i]=data.charCodeAt(i);
  return unzlibSync(bytes).buffer;
}

function makeCrowd(faces,scene,tiles) {
  // Cull sections of the stands independently, allowing room for animated flags.
  const sectors=new Map();
  for(const face of faces) {
    if(!face.motion) continue;
    const [x,,z]=face.list[0];
    const sector=Math.floor(x/36)*2+Number(z>0);
    if(!sectors.has(sector)) sectors.set(sector,[]);
    sectors.get(sector).push(face);
  }
  const clock=new Vector4();
  const supporters=makeSupporters(faces,scene,clock);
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
      float motionDetail=1.0-smoothstep(42.0,126.0,distance(cameraPosition,position));
      float period=crowdClock.x;
      float cheer=crowdClock.y;
      float phase=motionData.x;
      float sway=sin(period*3.7+phase)*(.039+cheer*.11);
      float bounce=(.5+.5*sin(period*5.4+phase*.53))*(.033+cheer*.17);
      vec2 side=vec2(motionDirection.y,-motionDirection.x);
      // Negative weights mark the flag marshal's arm. Anchor the motion at the shoulder.
      float marshal=max(-motionData.y,0.);
      float fans=max(motionData.y,0.);
      float sector=sin(phase*.37+position.x*.032+period*2.15);
      transformed.y+=(fans*bounce*(1.+.29*cheer*sector)-marshal*(.18-.13*crowdClock.w))*motionDetail;
      transformed.xz+=side*(sway*fans+marshal*crowdClock.w*.52)*motionDetail;
      float u=motionData.z;
      float gust=abs(crowdClock.z);
      float flag=pow(u,1.28)*motionData.w;
      float wave=sin(u*7.7-period*(4.6+gust*.88)+phase)+.34*sin(u*13.0-period*7.3+phase*.9);
      transformed.xz+=motionDirection*wave*flag*(.095+gust*.028);
      transformed.y+=cos(u*5.4-period*5.1+phase)*flag*.042;
    `);
  };
  const meshes=[];
  for(const moving of sectors.values()) {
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
        const lift=fan?clamp((y-fan.y)*1.61,0,1)*fan.strength*(fan.signal?-1:1):0;
        data.set([phase,lift,distance,flag?1:0],n*4);
        directions.set(direction,n*2);
        n++;
      }
    }
    draw.geometry.setAttribute('motionData',new BufferAttribute(data,4));
    draw.geometry.setAttribute('motionDirection',new BufferAttribute(directions,2));
    draw.geometry.computeBoundingSphere();
    draw.geometry.boundingSphere.radius+=2;
    const mesh=new Mesh(draw.geometry,material);
    mesh.matrixAutoUpdate=false;
    mesh.receiveShadow=true;
    scene.add(mesh);
    meshes.push(mesh);
  }
  return {supporters,update(actor,time,cheer,camera,quality,scale) {
    supporters.update(camera,quality,scale);
    const age=actor.tick-actor.outStart;
    const wave=actor.state==='inrun'?Math.sin(actor.tick*5.2)*Math.min(1,actor.tick*4)*clamp((1.65-actor.tick)*3,0,1):
      actor.state==='outrun'&&age>0?Math.sin(age*7.1)*cheer:0;
    clock.set(time,cheer,actor.wind,wave);
  },dispose(){
    supporters.dispose();
    for(const mesh of meshes) {
      scene.remove(mesh);
      mesh.geometry.dispose();
    }
    material.dispose();
  }};
}

export async function create({faces,asset,v27Asset,v28Asset,v29Asset,v29GeminiAsset,bootAsset,gogglesAsset,faceAsset,helmetAsset,surfaceAsset,skyMaps,venueAsset,insertArt,sponsorArt,skiMap,mountainDiffuse,reference,lamps,terrain,quality,refresh}) {
  const renderer=new WebGLRenderer({alpha:false,antialias:true,powerPreference:'high-performance',reversedDepthBuffer:true});
  const layer=renderer.domElement;
  const budget=gpuBudget(renderer.getContext());
  const output=presentation(layer,refresh);
  layer.setAttribute('aria-hidden','true');
  renderer.outputColorSpace=SRGBColorSpace;
  renderer.toneMapping=AgXToneMapping;
  renderer.toneMappingExposure=1.0;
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
  key.shadow.camera.layers.enable(stadiumShadowLayer);
  key.shadow.normalBias=.022;
  key.shadow.bias=-.00009;
  key.shadow.radius=1.25;
  key.shadow.intensity=.92;
  scene.add(key,key.target);
  // Second shadow cascade (far CSM) active only on Ultra (PC) for simultaneous close + stadium-wide crisp shadows.
  const farKey=new DirectionalLight(0xffefd9,0);
  farKey.visible=false;
  farKey.castShadow=false;
  farKey.shadow.camera.layers.enable(stadiumShadowLayer);
  farKey.shadow.normalBias=.045;
  farKey.shadow.bias=-.00018;
  farKey.shadow.radius=1.45;
  farKey.shadow.intensity=.92;
  farKey.shadow.mapSize.set(2048,2048);
  farKey.shadow.autoUpdate=false;
  farKey.shadow.needsUpdate=true;
  scene.add(farKey,farKey.target);
  const fill=new DirectionalLight(0x9ebde5,.35);
  fill.position.set(3,3,5);
  scene.add(fill);
  const portraitLight=new PointLight(0xfff2e7,0,4.8);
  scene.add(portraitLight);
  // Permanent dynamic local light (zero shader recompile): start traffic signal, night torches, LED wall spill.
  const accentLight=new PointLight(0x38f29c,0,16,1.55);
  scene.add(accentLight);
  const nightAltSun=new Vector3(),farShadowRight=new Vector3(),farShadowUp=new Vector3();
  const effectiveSettings={},particleOpts={},postFrame={};
  const playerShadowObj={x:0,y:0,z:0,yaw:0},playerShadowList=[playerShadowObj],emptyShadowList=[];
  const anisotropy=Math.max(1,renderer.capabilities.getMaxAnisotropy());
  const tiles=window.SkokiBoot?streamTiles('surface',surfaceAsset,renderer,anisotropy,refresh):makeSurfaceTiles(new Uint8Array(fromBase64(surfaceAsset)),anisotropy,quality);
  const venueTiles=window.SkokiBoot?streamTiles('venue',venueAsset,renderer,anisotropy,refresh):makeVenueTiles(new Uint8Array(fromBase64(venueAsset)),anisotropy,quality);
  const boardPrints=makeBoardPrints(insertArt,sponsorArt,anisotropy);
  const [athlete,skiPrint,mountainMap,...panoramas]=await Promise.all([
    loadAthlete(fromBase64(asset),fromBase64(bootAsset),fromBase64(gogglesAsset),fromBase64(faceAsset),fromBase64(helmetAsset),
      v27Asset&&fromBase64(v27Asset),v28Asset&&fromBase64(v28Asset),v29Asset&&fromBase64(v29Asset),v29GeminiAsset&&fromBase64(v29GeminiAsset)),
    skiMap?new TextureLoader().loadAsync(skiMap).catch(()=>null):null,
    mountainDiffuse?new TextureLoader().loadAsync(mountainDiffuse).catch(()=>null):null,
    ...skyMaps.map(src=>new TextureLoader().loadAsync(src).catch(()=>null))
  ]);
  for(const texture of panoramas)if(texture)texture.wrapS=RepeatWrapping;
  if(skiPrint) {
    skiPrint.colorSpace=SRGBColorSpace;
    skiPrint.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  }
  if(mountainMap) {
    mountainMap.colorSpace=SRGBColorSpace;
    mountainMap.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  }
  scene.add(athlete.model);
  const podiumAthletes=[];
  const environmentScene=new Scene();
  const reflectedSky=makeSky(true);
  environmentScene.add(reflectedSky);
  const prefilter=new PMREMGenerator(renderer);
  let environment;
  const skyConditions=makeConditions(scene,lamps,renderer,sky,reflectedSky,(day,cover)=>{
    const sunset=day==='sunset'||day==='dawn';
    for(const dome of [sky,reflectedSky]) {
      const u=dome.material.uniforms;
      u.panorama.value=panoramas[Number(sunset)];
      u.skyBlend.value=!u.panorama.value||day==='night'?0:(1-cover*.91)*(day==='dawn'?.59:.88);
      const sun=u.sun.value;
      u.skyHeading.value=(sunset?.600:.620)-Math.atan2(sun.z,sun.x)/(Math.PI*2);
    }
    const next=prefilter.fromScene(environmentScene,.016,.1,1900,{size:256});
    scene.environment=next.texture;
    environment?.dispose();
    environment=next;
  });
  const particles=makeParticles(scene,terrain,lamps);
  let crowd,world=[],detailChunks=[],staticCasters=[];
  const stadiumDepthMaterial=new MeshStandardMaterial({side:DoubleSide});
  const setCullingWorld=stadiumCulling(scene);
  const forest=makeForest(scene);
  const sceneryModels=makeSceneryModels(scene);
  const crew=makeCrew(scene);
  const staff=makeStaff(scene),facilities=makeFacilities(scene);
  const flags=await makePodiumFlags(scene,window.PodmuchFlags);
  window.SkokiBoot?.progress('Przygotowanie stadionu',89);
  const fireworks=makeFireworks(scene);
  const video=makeVideoBoard(scene,renderer);
  const shadowRight=new Vector3(),shadowUp=new Vector3(),worldUp=new Vector3(0,1,0);
  const history=makeTrackMap();
  const shadows={trackSnow:{value:0},tracks:{value:history.texture},surface:{value:new Vector2()},sun:{value:new Vector3(0,1,0)},cloud:{value:new Vector2()},scene:{value:new Vector2(1,0)},contact:new Vector4(),skis:[new Vector4(),new Vector4()],landing:new Vector4()};
  const materials=materialSet(tiles.sample,shadows,mountainMap);
  const mountainRing=makeMountainRing(scene,materials[3]);
  const venueWeather={value:new Vector2()};
  materials.push(makeVenueMaterial(venueTiles.sample,boardPrints,venueWeather));
  materials.push(new MeshStandardMaterial({color:0xb6dfef,metalness:.24,roughness:.13,
    side:DoubleSide,transparent:true,opacity:.32,depthWrite:false,envMapIntensity:1.55}));
  const lighting=venueLighting(materials,shadows.scene);
  const visor=new Vector3(),visorOffset=new Vector3(.128,-.007,0);
  function* worldSteps(nextFaces,nextLamps) {
    lighting.setWorld(nextFaces,nextLamps);
    budget.reset();
    renderer.shadowMap.needsUpdate=true;
    farKey.shadow.needsUpdate=true;
    for(const {chunk} of world) {scene.remove(chunk);if(chunk.isInstancedMesh)chunk.dispose();chunk.geometry.dispose();}
    world=[];
    detailChunks=[];
    for(const mesh of staticCasters){mesh.removeFromParent();mesh.dispose?.();mesh.geometry?.dispose();}
    const shadowSectors=new Map();
    crowd?.dispose();
    yield;
    for(const {type,nearby,detail,sector,list,count,panels} of worldGroups(nextFaces)) {
      yield;
      let chunk;
      if(panels) chunk=lampPanels(panels,materials[type]);
      else {
        const draw=writer(count,false,type===0||type===7,type===1||type===3||type===7);
        draw.write(list);
        chunk=new Mesh(draw.geometry,materials[type]);
      }
      chunk.matrixAutoUpdate=false;
      if(nearby&&(type===0||type===7)&&!detail) {
        if(!shadowSectors.has(sector))shadowSectors.set(sector,[]);
        const casters=shadowSectors.get(sector);
        for(const face of list)casters.push(face);
      }
      chunk.receiveShadow=nearby;
      chunk.geometry.computeBoundingSphere();
      scene.add(chunk);
      // Static chunks use world coordinates. Instanced bounds include every lamp.
      const source=chunk.isInstancedMesh?chunk:chunk.geometry;
      source.computeBoundingBox();
      world.push({chunk,detail,bounds:source.boundingBox.clone().expandByScalar(.03)});
    }
    yield;
    staticCasters=stadiumShadowMeshes(shadowSectors,stadiumDepthMaterial);
    scene.add(...staticCasters);
    yield;
    forest.plant(nextFaces);
    yield;
    crew.place(nextFaces);
    yield;
    crowd=makeCrowd(nextFaces,scene,tiles.sample);
    setCullingWorld(world,forest,crowd.supporters);
    skyConditions.setLamps(nextLamps);
    detailChunks=world.filter(entry=>entry.detail);
    particles.setLamps(nextLamps);
    const flarePoints=[];
    const standMat=new Matrix4(),standPos=new Vector3();
    const standList=crowd?.supporters?.stands??[];
    const leftC=[],rightC=[];
    for(const mesh of standList) {
      const count=mesh.count??0;
      const step=Math.max(1,Math.floor(count/60));
      for(let i=0;i<count;i+=step) {
        mesh.getMatrixAt(i,standMat);
        standPos.setFromMatrixPosition(standMat);
        if(standPos.x<38)continue;
        (standPos.z<0?leftC:rightC).push([standPos.x,standPos.y,standPos.z]);
      }
    }
    for(const side of [leftC,rightC]) {
      side.sort((a,b)=>a[0]-b[0]);
      if(!side.length)continue;
      for(const frac of [.18,.52,.82]) {
        const pick=side[Math.min(side.length-1,Math.floor(side.length*frac))];
        if(pick)flarePoints.push(pick);
      }
    }
    particles.setFlares?.(flarePoints);
    const allStands=[...leftC,...rightC];
    const flashPoints=[];
    const fStep=Math.max(1,Math.floor(allStands.length/48));
    for(let i=0;i<allStands.length&&flashPoints.length<48;i+=fStep) flashPoints.push(allStands[i]);
    particles.setFlashes?.(flashPoints);
    const chimneyPoints=[],torchPoints=[];
    for(const f of nextFaces) {
      if(f.chimney&&f.list?.[2]) chimneyPoints.push(f.list[2]);
      else if(f.torch&&f.list?.length) {
        let sx=0,sy=0,sz=0;
        for(const p of f.list){sx+=p[0];sy+=p[1];sz+=p[2];}
        torchPoints.push([sx/f.list.length,sy/f.list.length+.18,sz/f.list.length]);
      }
    }
    particles.setChimneys?.(chimneyPoints);
    particles.setTorches?.(torchPoints);
    const fountainPoints=[];
    for(const side of [leftC,rightC]) {
      if(!side.length)continue;
      for(const frac of [.68,.84,.96]) {
        const pick=side[Math.min(side.length-1,Math.floor(side.length*frac))];
        if(pick) fountainPoints.push([pick[0],terrain(pick[0])+.22,pick[2]*.68]);
      }
    }
    particles.setFountains?.(fountainPoints);
  }
  function setWorld(nextFaces,nextLamps) {for(const _ of worldSteps(nextFaces,nextLamps));}
  // Rebuilds the venue in slices (~budget ms each) so the page stays responsive; stops if superseded.
  function setWorldAsync(nextFaces,nextLamps,current=()=>true,budget=7) {
    return new Promise((resolve,reject)=>{
      const steps=worldSteps(nextFaces,nextLamps);
      const tick=()=>{
        if(!current()){resolve(false);return;}
        const end=performance.now()+budget;
        try {
          for(;;) {
            if(steps.next().done){resolve(true);return;}
            if(performance.now()>=end)break;
          }
        } catch(error){reject(error);return;}
        setTimeout(tick,0);
      };
      tick();
    });
  }
  setWorld(faces,lamps);
  const dynamic=writer(24576,true),boardKit=writer(8192,true);
  const kit=new Mesh(dynamic.geometry,equipmentMaterial(skiPrint,tiles.sample));
  kit.castShadow=true;kit.receiveShadow=true;kit.frustumCulled=false;
  scene.add(kit);
  const overlayBuffer=writer(16384,true);
  const overlay=new Mesh(overlayBuffer.geometry,kit.material);
  overlay.castShadow=true;overlay.receiveShadow=true;overlay.frustumCulled=false;
  scene.add(overlay);
  const startLayers=[0,7].map(type=>{
    const buffer=writer(8192,true,true,true);
    const object=new Mesh(buffer.geometry,materials[type]);
    object.castShadow=true;object.receiveShadow=true;object.frustumCulled=false;
    object.visible=false;
    scene.add(object);
    return {type,buffer,object};
  });
  let previousStartParts=[];
  const measureGpu=new URLSearchParams(window.location.search).get('perf')==='1';
  let shaderReady=Promise.resolve();
  let previousOverlays=[],lastShadow=-Infinity,lastFarShadow=-Infinity,shadowDay,shadowView,shadowNightDual=false,warmProfile;
  let renderWidth=0,renderHeight=0,renderRatio=1,currentQuality=-1,measuringGpu=false;
  const shadowAxes=[shadowRight,shadowUp],farShadowAxes=[farShadowRight,farShadowUp];
  function resize(width,height,ratio) {
    if(width===renderWidth&&height===renderHeight&&ratio===renderRatio) return;
    renderWidth=width;renderHeight=height;renderRatio=ratio;
    renderer.setDrawingBufferSize(width,height,ratio);
  }
  const gl=renderer.getContext();
  const scenePixel=new Uint8Array(4);
  const sceneSamples=new Uint8Array(8);
  let sampleBuffer=null,sampleFence=null,checkedFirstFrame=false;
  function clearSceneProbe() {
    if(sampleFence)gl.deleteSync(sampleFence);
    sampleFence=null;
  }
  function probeSceneAsync() {
    if(sampleFence)return;
    const width=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
    if(!width||!height)return;
    sampleBuffer??=gl.createBuffer();
    if(!sampleBuffer)return;
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,sampleBuffer);
    try {
      gl.bufferData(gl.PIXEL_PACK_BUFFER,sceneSamples.byteLength,gl.STREAM_READ);
      gl.readPixels(Math.floor(width*.5),Math.floor(height*.27),1,1,gl.RGBA,gl.UNSIGNED_BYTE,0);
      gl.readPixels(Math.floor(width*.5),Math.floor(height*.72),1,1,gl.RGBA,gl.UNSIGNED_BYTE,4);
      sampleFence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    } finally {gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
  }
  function emptySceneProbe() {
    if(!sampleFence)return false;
    const state=gl.clientWaitSync(sampleFence,0,0);
    if(state===gl.TIMEOUT_EXPIRED)return false;
    clearSceneProbe();
    if(state===gl.WAIT_FAILED)return false;
    gl.bindBuffer(gl.PIXEL_PACK_BUFFER,sampleBuffer);
    try {gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,sceneSamples);}
    finally {gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
    return !sceneSamples.some((value,index)=>index%4!==3&&value!==0);
  }
  function hasScenePixels() {
    const width=gl.drawingBufferWidth,height=gl.drawingBufferHeight;
    if(!width||!height||gl.isContextLost())return false;
    for(const y of [.27,.72]) {
      gl.readPixels(Math.floor(width*.5),Math.floor(height*y),1,1,gl.RGBA,gl.UNSIGNED_BYTE,scenePixel);
      if(scenePixel[0]||scenePixel[1]||scenePixel[2])return true;
    }
    return false;
  }
  function frame(view,kitFaces,actor,rig,settings,selection,time,hill) {
    if(!renderWidth||!renderHeight) return;
    const collectGpuTime=settings.adaptive||measureGpu;
    if(currentQuality!==settings.quality||collectGpuTime!==measuringGpu)budget.reset();
    measuringGpu=collectGpuTime;
    output.setEnabled(!!settings.webgpu);
    const previousSceneEmpty=emptySceneProbe();
    budget.begin(collectGpuTime);
    try {
      drawScene(view,kitFaces,actor,rig,settings,selection,time,hill);
    } finally {
      budget.end();
    }
    const firstCheck=hill.checkScene&&!checkedFirstFrame;
    if(firstCheck)checkedFirstFrame=true;
    if((firstCheck||previousSceneEmpty)&&!hasScenePixels()) {
      // The buffer can be empty without a context-loss event or a thrown draw error.
      renderer.setRenderTarget(null);
      renderer.autoClear=true;
      renderer.render(scene,camera);
      if(!hasScenePixels())throw Error('Pusta klatka WebGL');
      canUsePost=false;
      postEffects?.dispose();
      postEffects=null;
    }
    if(hill.checkScene&&!firstCheck)probeSceneAsync();
    output.draw(renderWidth,renderHeight,currentQuality);
  }
  function drawScene(view,kitFaces,actor,rig,settings,selection,time,hill) {
    // Decrease non-essential detail first, preserving the player model and physics.
    const pressure=settings.adaptive?budget.level:0;
    if(pressure){
      Object.assign(effectiveSettings,settings);
      effectiveSettings.renderScale=Math.min(settings.renderScale,pressure===1?.83:.69);
      settings=effectiveSettings;
    }
    skyConditions.apply(selection,key,hemisphere,fill,time,settings,view,actor,hill.hillId,hill.view===2);
    if(actor.outfitPreview) {
      portraitLight.position.set(actor.x+1.48,actor.y+2.18,actor.z-.73);
      portraitLight.intensity=9;
      accentLight.intensity=0;
    } else {
      portraitLight.intensity=0;
      const nightOn=skyConditions.darkness>.5;
      const pulse=hill.laserPulse;
      if((actor.state==='waiting'||(actor.state==='inrun'&&actor.tick<.85))&&!actor.hidden) {
        // Start gate traffic signal illuminates the jumper's helmet, suit, and skis on the bar.
        const fade=actor.state==='waiting'?1:Math.max(0,1-actor.tick/.85);
        const warning=actor.state==='waiting'&&(actor.waited??0)>7.6;
        accentLight.color.setHex(warning?0xffb648:0x2ff098);
        accentLight.position.set(actor.x+1.55,actor.y+1.45,actor.z-1.15);
        accentLight.distance=7.5;
        accentLight.intensity=(nightOn?7.5:3.8)*fade;
      } else if(pulse?.strength>.01&&!actor.hidden) {
        // Broadcast laser line crossing flash on snow and skis (record emerald / leader cyan).
        accentLight.color.setHex(pulse.record?0x42ffa1:0x5ce0ff);
        accentLight.position.set(pulse.x,pulse.y+1.25,actor.z??0);
        accentLight.distance=16;
        accentLight.intensity=(nightOn?18.5:9.8)*pulse.strength;
      } else if(nightOn&&(actor.state==='outrun'||actor.ceremony||actor.exitAge!==undefined)&&!actor.hidden) {
        // Warm flickering stadium torch & celebration glow in the night finish bowl.
        const flicker=.86+.14*Math.sin(time*9.2)+.08*Math.sin(time*17.5);
        const celeb=actor.nightCelebration||actor.hsCelebration||actor.ceremony;
        accentLight.color.setHex(celeb?0xffa042:0x66c8ff);
        accentLight.position.set(actor.x+2.6,actor.y+2.4,actor.z+(celeb?-3.2:4.0));
        accentLight.distance=celeb?22:18;
        accentLight.intensity=(celeb?13.5:6.2)*flicker;
      } else if(actor.x>120*hill.scale&&!actor.hidden) {
        // Subtle cyan-white LED video wall spill onto snow & skier near the finish bowl.
        accentLight.color.setHex(0x88d4ff);
        accentLight.position.set(actor.x+5.5,actor.y+3.8,actor.z-6.5);
        accentLight.distance=20;
        accentLight.intensity=nightOn?8.5:2.4;
      } else accentLight.intensity=0;
    }
    const snow=snowSurface(selection);
    const damp=selection.weather==='fog'?.8:snow.fresh*.62;
    venueWeather.value.set(damp,snow.fresh);
    history.update(hill,snow.fresh);
    shadows.surface.value.set(snow.soft,snow.fresh);
    shadows.sun.value.copy(skyConditions.sun);
    shadows.cloud.value.set(settings.still?0:time,sky.material.uniforms.cover.value);
    shadows.scene.value.set(hill.scale,skyConditions.darkness);
    materials[4].emissiveIntensity=skyConditions.darkness?.78:.025;
    const {eye,aim,up,focal,centerX,centerY}=view;
    camera.position.fromArray(eye);camera.up.fromArray(up);
    // Spend fewer vertices on distant details as the projected image shrinks.
    const detailScale=Math.min(1,renderRatio,settings.renderScale??1)*(settings.quality>=2?1:settings.quality===1?.74:.46);
    for(const {chunk,detail} of detailChunks) {
      const bound=chunk.geometry.boundingSphere;
      const reach=detail*detailScale+bound.radius;
      const limit=chunk.visible?reach+6:reach;
      chunk.visible=camera.position.distanceToSquared(bound.center)<limit*limit;
    }
    camera.lookAt(aim[0],aim[1],aim[2]);
    camera.fov=2*Math.atan(renderHeight/(2*focal))*180/Math.PI;
    camera.aspect=renderWidth/renderHeight;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8]=1-2*centerX/renderWidth;
    camera.projectionMatrix.elements[9]=2*centerY/renderHeight-1;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
    sky.position.copy(camera.position);
    if(settings.quality!==currentQuality) {
      currentQuality=settings.quality;
      renderer.shadowMap.enabled=currentQuality>0;
      renderer.shadowMap.autoUpdate=false;
      renderer.shadowMap.needsUpdate=true;
      farKey.shadow.needsUpdate=true;
      const maxTex=renderer.capabilities.maxTextureSize||2048;
      const size=Math.min(maxTex,currentQuality===3?4096:currentQuality===2?2048:1024);
      key.shadow.bias=currentQuality===3?-.00006:-.00009;
      key.shadow.normalBias=currentQuality===3?.016:.022;
      key.shadow.map?.dispose();
      key.shadow.map=null;
      key.shadow.mapSize.set(size,size);
      tiles.setProfile(currentQuality);
      venueTiles.setProfile(currentQuality);
      for(const material of materials) material.needsUpdate=true;
    }
    const panorama=hill.view===2,close=hill.view===0||hill.view===3||hill.view===4;
    const exitWalk=actor.exitAge!==undefined&&!actor.hidden;
    const pcUltra=currentQuality===3;
    const farCascadeEnabled=pcUltra&&renderer.shadowMap.enabled;
    const dualCascade=farCascadeEnabled&&!panorama;
    // On Ultra (PC) dual-cascade CSM: key covers tight near ski/boot detail (~1.5 cm/texel),
    // farKey statically covers the full stadium, tower, stands, and trees (rendered once per hill/day).
    // Keep farKey.visible/castShadow constant while Ultra (PC) is active so leaving/entering
    // the main menu panorama never triggers WebGL shader recompilation.
    const extent=panorama?(pcUltra?120:136)*hill.scale:dualCascade?(exitWalk||close?16:24):exitWalk?(currentQuality===2?24:32):close?(currentQuality===2?26:36):(currentQuality===2?44:54);
    if(hill.view===6) key.target.position.fromArray(aim);
    else if(exitWalk) key.target.position.set(actor.x,actor.y,actor.z);
    else key.target.position.set(panorama?36*hill.scale:actor.x+(dualCascade?4:10),panorama?-29*hill.height:actor.y-(dualCascade?2:5),panorama?0:actor.z);
    farKey.visible=farKey.castShadow=farCascadeEnabled;
    const baseKey=key.userData.baseIntensity??key.intensity;
    const nightDual=dualCascade&&skyConditions.darkness>.5;
    // Altitude-dependent penumbra (PCSS behavior): razor-sharp at ground contact, smoothly softer high in flight.
    const flightSpread=actor.state==='flight'?clamp((hill.shadow?.spread??1)-1,0,1.5)/1.5:0;
    const weatherCover=sky.material.uniforms.cover.value||0;
    const baseRadius=(pcUltra?.82:1.15)+weatherCover*(pcUltra?1.65:2.1);
    key.shadow.radius=baseRadius*(1+flightSpread*1.18);
    if(dualCascade) {
      key.intensity=baseKey*(nightDual?.62:.68);
      farKey.intensity=baseKey*(nightDual?.42:.32);
      if(nightDual) farKey.color.setHex(0xd6e8ff);
      else farKey.color.copy(key.color);
      farKey.shadow.intensity=key.shadow.intensity*(nightDual?.82:1);
      farKey.shadow.radius=key.shadow.radius*(nightDual?1.45:1.2);
      if(nightDual) farKey.target.position.set(actor.x+2,actor.y-1,actor.z);
      else farKey.target.position.set(36*hill.scale,-29*hill.height,0);
    } else {
      key.intensity=baseKey;
      farKey.intensity=0;
      if(farCascadeEnabled) farKey.target.position.set(36*hill.scale,-29*hill.height,0);
    }
    if(renderer.shadowMap.enabled) {
      const now=performance.now();
      const moving=actor.state==='flight'||actor.state==='inrun'||actor.state==='outrun'||actor.ceremony||exitWalk;
      const stressed=settings.adaptive&&settings.renderScale<.91;
      const interval=moving?(currentQuality===3?16:currentQuality===2?22:stressed||panorama?52:34):actor.outfitPreview?66:150;
      const dayChanged=shadowDay!==selection.day;
      if(now-lastShadow>=interval||dayChanged||shadowView!==hill.view) renderer.shadowMap.needsUpdate=true;
      if(renderer.shadowMap.needsUpdate) {
        lastShadow=now;
        shadowDay=selection.day;
        shadowView=hill.view;
      }
      shadowRight.crossVectors(worldUp,skyConditions.sun).normalize();
      shadowUp.crossVectors(skyConditions.sun,shadowRight);
      const texel=2*extent/key.shadow.mapSize.x;
      for(let i=0;i<2;i++) {
        const axis=shadowAxes[i],position=key.target.position.dot(axis);
        key.target.position.addScaledVector(axis,Math.round(position/texel)*texel-position);
      }
      const kCam=key.shadow.camera;
      kCam.left=-extent;kCam.right=extent;kCam.top=extent;kCam.bottom=-extent;
      kCam.near=panorama?.5:18;kCam.far=panorama?330:260;
      kCam.updateProjectionMatrix();
      if(farCascadeEnabled) {
        const farInterval=nightDual?(moving?45:180):Infinity;
        if(dayChanged||shadowNightDual!==nightDual||(nightDual&&now-lastFarShadow>=farInterval)) {
          farKey.shadow.needsUpdate=true;
          renderer.shadowMap.needsUpdate=true;
        }
        if(farKey.shadow.needsUpdate) {
          lastFarShadow=now;
          shadowNightDual=nightDual;
          // At night, aim farKey from the opposite floodlight bank for authentic crossed World Cup double shadows.
          const farDir=nightDual
            ?nightAltSun.set(-skyConditions.sun.x*.48,Math.max(.62,skyConditions.sun.y+.36),-skyConditions.sun.z*.95).normalize()
            :skyConditions.sun;
          const farExtent=nightDual?(exitWalk||close?28:46):118*hill.scale;
          const farTexel=2*farExtent/farKey.shadow.mapSize.x;
          farShadowRight.crossVectors(worldUp,farDir).normalize();
          farShadowUp.crossVectors(farDir,farShadowRight);
          for(let i=0;i<2;i++) {
            const axis=farShadowAxes[i],position=farKey.target.position.dot(axis);
            farKey.target.position.addScaledVector(axis,Math.round(position/farTexel)*farTexel-position);
          }
          const fCam=farKey.shadow.camera;
          fCam.left=-farExtent;fCam.right=farExtent;fCam.top=farExtent;fCam.bottom=-farExtent;
          fCam.near=.5;fCam.far=340;
          fCam.updateProjectionMatrix();
          farKey.position.copy(farKey.target.position).addScaledVector(farDir,145);
        }
      }
    }
    key.position.copy(key.target.position).addScaledVector(skyConditions.sun,124);
    athlete.model.visible=!actor.hidden;
    if(rig?.joints) athlete.update(rig,hill.athlete,actor,selection);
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
    shadows.trackSnow.value=selection.trackSnow??0;
    const grounded=actor.state==='flight'?clamp(1-(actor.tick-actor.flightStart)*8,0,1):1;
    const groundAmount=actor.hidden||!rig?.skiContacts?.length||actor.ceremony||actor.stageDeck||actor.exitAge!==undefined?0:grounded;
    shadows.contact.set(actor.x,Math.tan(rig?.angle??0),actor.z,groundAmount);
    if(groundAmount) {
      for(let i=0;i<2;i++) {
        const path=rig.skiContacts[i];
        shadows.skis[i].set(path.x,path.y,path.z,path.angle);
      }
    }
    const shadow=hill.shadow;
    shadows.landing.set(shadow?.x??0,shadow?.z??0,shadow?.spread??1,shadow?.opacity??0);
    dynamic.write(kitFaces);
    const startParts=hill.startParts??[];
    if(startParts.length!==previousStartParts.length||startParts.some((faces,i)=>faces!==previousStartParts[i])) {
      const faces=startParts.flat();
      for(const {type,buffer,object} of startLayers){
        buffer.write(faces.filter(face=>(face.finish>=10)===(type===7)));
        object.visible=buffer.geometry.drawRange.count>0;
      }
      previousStartParts=startParts;
      renderer.shadowMap.needsUpdate=true;
      farKey.shadow.needsUpdate=true;
    }
    if(hill.overlays.some((faces,i)=>faces[0]!==previousOverlays[i]?.first||faces.length!==previousOverlays[i]?.length)) {
      overlayBuffer.write(hill.overlays.flat());
      previousOverlays=hill.overlays.map(faces=>({first:faces[0],length:faces.length}));
      overlay.visible=overlayBuffer.geometry.drawRange.count>0;
    }
    Object.assign(particleOpts,settings);
    particleOpts.weather=selection.weather;
    particleOpts.snowfall=selection.snowfall;
    particleOpts.snow=snow;
    particles.update(view,actor,particleOpts,time,renderRatio,skyConditions.darkness,hill.contact,rig?.skiContacts,hill.cheer??0);
    crowd.update(actor,time,hill.cheer??0,camera,currentQuality,settings.renderScale);
    forest.update(camera,currentQuality);
    crew.update(actor,camera,currentQuality,settings.still);
    const zone=hill.finishZone;
    let playerShadow=emptyShadowList;
    if(exitWalk) {
      playerShadowObj.x=actor.x;playerShadowObj.y=actor.y;playerShadowObj.z=actor.z;playerShadowObj.yaw=actor.yaw??0;
      playerShadow=playerShadowList;
    }
    staff.update(zone?.staff??[],zone?.time??0,settings.still,camera,zone?.skiers,playerShadow);
    facilities.update(zone?.venue,zone?.rows,zone?.time??0,settings.still,zone?.level);
    flags.update(hill.awardFlags);
    fireworks.update(hill.fireworks,camera,renderHeight);
    const profile=currentQuality*2+Number(skyConditions.darkness>0);
    if(warmProfile!==profile&&(actor.state==='waiting'||actor.state==='ready')) {
      const previousProfile=warmProfile;
      warmProfile=profile;
      try {
        const night=!!skyConditions.darkness;
        const compile=passCamera=>renderer.compile(scene,passCamera);
        // Offscreen passes use linear output and different program variants
        // from the canvas. Three traverses hidden snow and spray meshes too.
        if(previousProfile===undefined||Math.floor(previousProfile/2)!==currentQuality){
          skyConditions.withFloodlights(!night,()=>video.prepare(compile));
        }
        video.prepare(compile);
        if(canUsePost&&currentQuality>0&&!postEffects){
          postEffects=makeBroadcastEffects(renderer,scene,camera,skyConditions.bloomSources);
          if(!night)postEffects.prepareNight();
        }
        if(renderer.extensions.has('KHR_parallel_shader_compile')){
          shaderReady=renderer.compileAsync(scene,camera)
            .catch(error=>console.warn('Przygotowanie shaderów:',error));
        } else compile(camera);
      } catch(error) {
        console.warn('Przygotowanie shaderów:',error);
      }
    }
    // The second pass gets its own dynamic ski buffer. Restore the main rig before shadows/post.
    video.update(camera,actor,hill,time,currentQuality,(feed,subject)=>{
      sky.position.copy(feed.position);
      if(!subject) {
        try { return renderer.render(scene,feed); }
        finally { sky.position.copy(camera.position); }
      }
      const replay=hill.screen.build(subject,hill.athlete);
      const visible=athlete.model.visible;
      try {
        boardKit.write(replay.faces);
        kit.geometry=boardKit.geometry;
        athlete.model.visible=true;
        athlete.update(replay.rig,hill.athlete);
        renderer.render(scene,feed);
      } finally {
        sky.position.copy(camera.position);
        kit.geometry=dynamic.geometry;
        athlete.model.visible=visible;
        if(rig?.joints)athlete.update(rig,hill.athlete);
      }
    });
    // The main helmet camera may sit inside the face. Keep the stadium screen's
    // external shot intact by applying this only after its pass.
    const restoreHead=hill.firstPerson?athlete.hideHeadForView():null;
    try {
      const useEffects=canUsePost&&currentQuality>0&&(currentQuality>=2||skyConditions.darkness);
      const reducedEffects=settings.adaptive&&(renderRatio<.8||settings.renderScale<.8);
      if(useEffects) {
        try {
          postEffects??=makeBroadcastEffects(renderer,scene,camera,skyConditions.bloomSources);
          const goggles=!hill.firstPerson&&skyConditions.darkness&&!actor.hidden&&rig?.joints?.head?
            athlete.model.localToWorld(visor.fromArray(rig.joints.head[1]).add(visorOffset)):null;
          postFrame.actor=actor;postFrame.still=settings.still;postFrame.viewId=hill.view;
          postFrame.day=selection.day;postFrame.weather=selection.weather;postFrame.sun=skyConditions.sun;postFrame.time=time;
          postFrame.replayDirected=Boolean(hill.replayDirected);
          postEffects.render(view,renderHeight,currentQuality,skyConditions.darkness,goggles,reducedEffects,postFrame);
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
    } finally {restoreHead?.();}
  }
  reference.after(layer);
  return {layer,resize,frame,planFinish,clearView,setWorld,setWorldAsync,prepared:()=>shaderReady,usesRig:true,
    isContextLost:()=>renderer.getContext().isContextLost(),
    get backend(){return output.status;},
    metrics:()=>({...budget.report(),backend:output.status,reversedDepth:Boolean(renderer.capabilities.reversedDepthBuffer)}),dispose(){
    for(const {chunk} of world)if(chunk.isInstancedMesh)chunk.dispose();
    for(const mesh of staticCasters)mesh.dispose?.();
    farKey.shadow.map?.dispose();
    lighting.dispose();
    particles.dispose();
    budget.reset();
    clearSceneProbe();
    if(sampleBuffer)gl.deleteBuffer(sampleBuffer);
    output.dispose();
    postEffects?.dispose();
    scene.traverse(o=>{if(o.isMesh&&o.geometry!==skyGeometry) o.geometry.dispose();});
    for(const other of podiumAthletes) other.model.traverse(o=>{if(o.isMesh) o.material.dispose();});
    history.dispose();
    forest.dispose();
    sceneryModels.dispose();
    mountainRing.dispose();
    staff.dispose();facilities.dispose();
    crew.dispose();
    flags.dispose();
    video.dispose();
    fireworks.dispose();
    for(const texture of panoramas)texture?.dispose();
    tiles.dispose();
    venueTiles.dispose();
    boardPrints.dispose();
    athlete.print?.dispose();
    skiPrint?.dispose();
    mountainMap?.dispose();
    for(const material of materials) material.dispose();
    stadiumDepthMaterial.dispose();
    boardKit.geometry.dispose();
    kit.material.dispose();
    environment?.dispose();prefilter.dispose();reflectedSky.material.dispose();renderer.dispose();
  }};
}
