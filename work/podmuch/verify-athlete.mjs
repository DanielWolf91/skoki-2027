import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {Box3,DoubleSide,Mesh,MeshBasicMaterial,Raycaster,Vector3} from 'three';
import {loadAthlete} from './render3d.mjs';
import {makeSurfaceTiles,surfaceLayers} from './surfaces3d.mjs';
import {inflateSync} from 'node:zlib';

const built=fs.readFileSync(new URL('./Podmuch-built.html',import.meta.url),'utf8');
const packedTiles=Buffer.from(built.match(/window\.PodmuchSurfaceTiles="([a-zA-Z0-9+/=]+)";/)[1],'base64');
const detail=makeSurfaceTiles(inflateSync(packedTiles),4);
const baseTile=detail.sample.value;
assert.equal(baseTile.image.width,64);
assert.equal(baseTile.image.depth,Object.keys(surfaceLayers).length);
assert(baseTile.isDataArrayTexture);
let disposed=false;
baseTile.addEventListener('dispose',()=>{disposed=true;});
detail.setProfile(1);
const upgradedTile=detail.sample.value;
assert(disposed);
assert.equal(upgradedTile.image.width,128);
assert.equal(upgradedTile.image.data.length,128*128*baseTile.image.depth*4);
assert.equal(upgradedTile.anisotropy,4);
assert.equal(upgradedTile.generateMipmaps,true);
detail.setProfile(2);
assert.equal(detail.sample.value.image.width,256);
assert.equal(detail.sample.value.anisotropy,4);
detail.setProfile(0);
assert.deepEqual(detail.sample.value.image.data,baseTile.image.data);
detail.dispose();

const embeddedModel=name=>{
  const packed=Buffer.from(built.match(new RegExp(`window\\.Podmuch${name}="([a-zA-Z0-9+/=]+)";`))[1],'base64');
  const bytes=inflateSync(packed);
  return bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
};
const skiPrint=Buffer.from(built.match(/window\.PodmuchSkiMap="data:image\/webp;base64,([a-zA-Z0-9+/=]+)";/)[1],'base64');
assert.equal(skiPrint.toString('ascii',8,12),'WEBP');
// Node can read the embedded assets and build their geometry. Chromium checks the decoded textures.
globalThis.self=globalThis;
globalThis.createImageBitmap=async blob=>({type:blob.type});
const {model,bindings,update,copy}=await loadAthlete(
  embeddedModel('Athlete'),null,embeddedModel('Goggles'),embeddedModel('Face'),embeddedModel('Helmet')
);
assert.equal(bindings.size,15);
assert(bindings.has('neck'));
const parts=[];
model.traverse(o=>{if(o.isSkinnedMesh) parts.push(o);});
assert.equal(parts.length,7);
const bib=parts.find(part=>part.material.name==='Plastron');
assert(bib?.isSkinnedMesh&&bib.geometry.attributes.position.count>1000);
assert.equal(bib.material.side,DoubleSide);
assert(parts.some(part=>part.material.name==='Kołnierz'));
const strap=parts.find(part=>part.material.name==='Pasek kasku');
const {geometry}=strap;
const vertices=geometry.attributes.position.count;
const indices=geometry.index.array;
const edges=new Map();
for(let i=0;i<indices.length;i+=3) {
  for(let j=0;j<3;j++) {
    const a=indices[i+j],b=indices[i+(j+1)%3];
    const key=Math.min(a,b)*vertices+Math.max(a,b);
    const [count,balance]=edges.get(key)??[0,0];
    edges.set(key,[count+1,balance+(a<b?1:-1)]);
  }
}
for(const [count,balance] of edges.values()) {
  assert.equal(count,2,'Pasek kasku ma otwartą krawędź.');
  assert.equal(balance,0,'Pasek kasku ma niezgodną orientację trójkątów.');
}
const skin=model.getObjectByName('FaceScan');
assert(skin.isSkinnedMesh&&skin.material.map&&skin.material.normalMap);
const neckIndex=skin.skeleton.bones.indexOf(bindings.get('neck').object);
assert(neckIndex>=0);
const skinIndices=skin.geometry.getAttribute('skinIndex');
const skinWeights=skin.geometry.getAttribute('skinWeight');
assert(skinIndices.array.some((index,i)=>index===neckIndex&&skinWeights.array[i]>.5));
const head=bindings.get('head').object;
const helmet=head.getObjectByName('helmet');
assert.equal(helmet.material.name,'Kask Carbon Pro');
assert.equal(head.getObjectByName('goggles').material.name,'Carbon Pro · szyba');
assert.equal(skin.morphTargetInfluences.length,5);
for(const target of skin.geometry.morphAttributes.position) {
  assert(target.array.every(value=>Number.isFinite(value)&&Math.abs(value)<.026));
  assert(target.array.some(value=>Math.abs(value)>.001));
}
// The scan and pads share the rig's resting coordinates.
const cheekMaterial=new MeshBasicMaterial({side:DoubleSide});
const restFace=new Mesh(skin.geometry,cheekMaterial);
const restHelmet=new Mesh(helmet.parent.getObjectByName('Guma').geometry,cheekMaterial);
const cheekRay=new Raycaster();
const cheekStart=new Vector3(),cheekDirection=new Vector3();
for(const side of [-1,1]) {
  cheekDirection.set(0,0,side);
  for(const [x,y] of [[.033,1.649],[.052,1.639],[.046,1.624],[.036,1.610]]) {
    cheekRay.set(cheekStart.set(x,y,0),cheekDirection);
    const faceHits=cheekRay.intersectObject(restFace);
    const shellHits=cheekRay.intersectObject(restHelmet);
    assert(faceHits.length&&shellHits.length,'Policzek i osłona muszą stykać się z przekrojem.');
    const clearance=shellHits[0].distance-faceHits.at(-1).distance;
    assert(clearance>=.001&&clearance<=.012,`Nieprawidłowy luz osłony policzka: ${clearance.toFixed(3)} m`);
  }
  for(const [x,y] of [[.085,1.629],[.100,1.643]]) {
    cheekRay.set(cheekStart.set(x,y,0),cheekDirection);
    assert.equal(cheekRay.intersectObject(restHelmet).length,0,'Wyściółka zasłania policzek.');
    assert.equal(cheekRay.intersectObject(helmet).length,0,'Skorupa zasłania policzek.');
  }
}
cheekMaterial.dispose();
const podium=copy();
assert.equal(podium.model.getObjectByName('FaceScan').skeleton.bones[neckIndex],podium.bindings.get('neck').object);
assert.equal(podium.bindings.get('head').object.getObjectByName('helmet').geometry,helmet.geometry);
const cloth=parts.find(part=>part.material.name.startsWith('Kombinezon')).material;
const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
cloth.onBeforeCompile(shader);
const elements=new Map();
const document={activeElement:null,querySelector:()=>null,createElement:()=>({setAttribute(){},getContext:()=>null}),getElementById(id){
  if(!elements.has(id)) elements.set(id,{clientWidth:1280,clientHeight:800,getContext:()=>({setTransform(){}}),style:{},dataset:{},classList:{toggle(){}},addEventListener(){}});
  return elements.get(id);
}};
const mountainRelief=built.match(/window\.PodmuchMountainRelief="([a-zA-Z0-9+/=]+)";/)[1];
assert.equal(Buffer.from(mountainRelief,'base64').length,97**2);
const mountainTexture=built.match(/window\.PodmuchMountainDiffuse="data:image\/webp;base64,([a-zA-Z0-9+/=]+)";/)[1];
assert.equal(Buffer.from(mountainTexture,'base64').toString('ascii',8,12),'WEBP');
const context=vm.createContext({
  document,atob,window:{PodmuchMountainRelief:mountainRelief,addEventListener(){}},requestAnimationFrame(){},devicePixelRatio:1,
  localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout,console
});
const source=fs.readFileSync(new URL('./dist/index.html',import.meta.url),'utf8').match(/<script>([\s\S]+)<\/script>/)[1];
vm.runInContext(source,context);
assert(vm.runInContext(`
  worldFaces.filter(face=>face.material===3).every(face=>
    face.texcoords?.length===face.list.length && face.list.every(point=>point.every(Number.isFinite)))
`,context));
const skiClearances=vm.runInContext(`
  (() => {
    const initialHill=activeHill;
    const clearances=[45,82,140,207,250].map(hs=>{
        prepareHill({id:'inrun-test',name:'Test',k:Math.round(hs*.9),hs});
        const cache=[];
        let min=Infinity;
        for(const model of Object.keys(skiProfiles)){
          for(const ref of [-88,-60,-34,-33.5,-25,-12,-7,-3,-1.5,-.4,-.05]){
            const x=ref*hillScale;
            const actor={...s,state:'inrun',x,y:ramp(x),z:0,yaw:0,v:24,vx:24,tick:4,
              appearance:{...currentJumper(),skiModel:model},lipTime:4-x/24};
            skier(actor,{},null,cache);
            for(const {vertices} of cache)for(const {point:[x,y],y:base} of vertices){
              if(x>=0||base<.024) continue;
              const a=Math.floor(x/hillScale)*hillScale;
              const height=mix(ramp(a),ramp(a+hillScale),(x-a)/hillScale)+.030*hillHeight;
              const surface=x>-.065*hillScale?ramp(x)+.042*hillHeight:
                x>-.20*hillScale?ramp(x)+.037*hillHeight:height;
              min=Math.min(min,y-surface);
            }
          }
        }
        return {hs,clearance:min};
    });
    prepareHill(initialHill);
    return clearances;
  })()
`,context);
assert(skiClearances.every(({clearance})=>clearance>.003),
  'Narty przecinają powierzchnię torów lub progu: '+JSON.stringify(skiClearances));
const shots=vm.runInContext(`
const shots=[];
function capturePose(name) {
  const rig={};
  const skis=skier(s,rig);
  if(s.state==='outrun') {
    const paths=skiPaths(s);
    rig.skiContacts.forEach((contact,i)=>{
      if(Math.hypot(contact.x-paths[i].x,contact.z-paths[i].z)>.065) throw Error('Ślad poza nartą');
    });
  }
  shots.push({name,rig,skis});
}
init(0);capturePose('belka');start();action();
while(s.x< -45) simulate(step);
capturePose('najazd');
while(s.state==='inrun') {
  if(secondsToLip(s)<=step&&s.takeoffX===undefined) action();
  simulate(step);
}
capturePose('wybicie');
const atLip=s.lipTime;
const deflection=(state,offset)=>skiDeflection({...s,state,tick:atLip+offset});
const [frontLoad,tailLoad]=deflection('flight',0);
if(frontLoad<.036||frontLoad>.077||tailLoad>=frontLoad) throw Error('Nieprawidłowe ugięcie na progu');
if(deflection('inrun',-.20)[0]!==0||deflection('inrun',-.08)[0]>=frontLoad) throw Error('Docisk nie narasta do progu');
const [frontRebound,tailRebound]=deflection('flight',.075);
if(frontRebound>=0||tailRebound<=0) throw Error('Narty nie odciążają się kolejno po wybiciu');
const glideBend=deflection('flight',.65);
if(glideBend[0]<.006||glideBend[0]>=frontLoad*.65||glideBend[1]<=0) throw Error('Brak stabilnego ugięcia pod wpływem nacisku powietrza');
if(skiDeflection({...s,state:'flight',tick:atLip+.65,v:0}).some(Boolean)) throw Error('Drgania po wybiciu nie zanikły');
function flyStep() {
  const error=s.pitch-idealFlightPitch;
  down.delete('up');down.delete('down');
  if(error>.4) down.add('down');
  if(error<-.4) down.add('up');
  simulate(step);
}
while(s.state==='flight'&&s.x<69) flyStep();
capturePose('lot');
const flightShot=shots.at(-1);
for(const tag of ['L','R']) {
  const [ankle,toe]=flightShot.rig.joints['boot'+tag];
  if(ankle[1]-toe[1]<.020) throw Error('Pięta nie unosi się nad nartą');
  const [hip,knee]=flightShot.rig.joints['thigh'+tag];
  const angle=Math.acos(clamp(dot(normalize(subtract(hip,knee)),normalize(subtract(ankle,knee))),-1,1));
  if(angle<radians(153)) throw Error('Za głębokie ugięcie kolana w ustabilizowanym locie');
}
if(flightShot.skis.filter(face=>face.color==='#27363c').length!==8) throw Error('Brak dwóch linek');
while(s.state==='flight'){
  if(s.landCountdown<=.30&&s.landingTime===null) action();
  flyStep();
}
while(s.tick-s.outStart<.16) simulate(step);
capturePose('telemark');
if(s.landing!=="Telemark") throw Error(s.landing);
s.runout={...s.runout,plow:false,brakeSide:1,brakeRange:30};
while(s.state==='outrun'&&s.brake<.68) simulate(step);
if(s.state!=='outrun'||Math.abs(s.yaw)<.35) throw Error('Hamowanie bokiem');
capturePose('hamowanie bokiem');
s.runout={...s.runout,plow:true};
s.yaw=0;
if(jumperPose(s).spread>=0) throw Error('Narty podczas hamowania pługiem rozchodzą się dziobami');
capturePose('hamowanie pługiem');
shots;
`,context);
podium.update({...shots[0].rig,smile:1},{});
assert.equal(podium.model.getObjectByName('FaceScan').morphTargetInfluences[0],1);
assert.equal(skin.morphTargetInfluences[0],0);
update(shots[0].rig,{livery:'team27',suit:'#e54838',legs:'#192943',helmet:'#eff3f7'});
assert.equal(shader.uniforms.podmuchTeamLivery.value,1);
assert.deepEqual(shader.uniforms.podmuchBib.value.toArray(),[27,0]);
update(shots[0].rig,{livery:'team27',suit:'#e54838',legs:'#192943',helmet:'#eff3f7',bibNumber:16,yellowBib:true});
assert.deepEqual(shader.uniforms.podmuchBib.value.toArray(),[16,1]);
const vertex=new Vector3();
for(const {name,rig,skis} of shots) {
  assert.equal(Object.keys(rig.joints).length,bindings.size);
  const topsheets=skis.filter(face=>face.material===7);
  assert(topsheets.length>=30,'Każda narta ma wierzch z pełnym profilem dziobu.');
  const uv=topsheets.flatMap(face=>face.texcoords);
  assert(uv.some(([u])=>u===0)&&uv.some(([u])=>u===1),'Grafika obejmuje całą długość narty.');
  assert(uv.every(([u,v])=>u>=0&&u<=1&&v>=0&&v<=1));
  assert.equal(skis.filter(face=>face.material===6).length,32,'Wiązania i linki obu nart.');
  for(const [joint,[start,end]] of Object.entries(rig.joints)) {
    if(!/^(thigh|shin|arm|forearm)[LR]$/.test(joint)) continue;
    const measured=Math.hypot(...end.map((value,i)=>value-start[i]));
    assert(Math.abs(measured-bindings.get(joint).length)<.001,`${name}, ${joint}: ${measured}`);
  }
  update(rig);model.updateMatrixWorld(true);
  const bounds=new Box3();
  for(const part of parts) {
    const pos=part.geometry.attributes.position;
    for(let i=0;i<pos.count;i+=Math.max(1,Math.floor(pos.count/440))) {
      part.getVertexPosition(i,vertex).applyMatrix4(part.matrixWorld);
      assert(vertex.toArray().every(Number.isFinite));
      bounds.expandByPoint(vertex);
    }
  }
  const dims=bounds.getSize(new Vector3()).toArray();
  assert(dims.every(v=>v>.16&&v<2.45),`${name}: ${dims}`);
  console.log(name, dims.map(v=>v.toFixed(2)).join(' × '));
}
const selectable=await loadAthlete(...['Athlete','Boot','Goggles','Face','Helmet','V27','V28','V29','V29Gemini'].map(embeddedModel));
const rival=selectable.copy();
const palette={suit:'#008ad1',legs:'#8716e0',gloves:'#a2be04',helmet:'#b91b36',boots:'#f2f60a'};
const standardFace=selectable.model.getObjectByName('FaceScan');
const v29Face=selectable.model.getObjectByName('FaceScanV29');
assert(v29Face.isSkinnedMesh&&v29Face.geometry!==standardFace.geometry);
assert.equal(v29Face.skeleton,standardFace.skeleton);
const fpsHeadwear=['helmet','goggles'].map(name=>selectable.model.getObjectByName(name).parent);
for(const variant of ['classic','v27','v28','v29','v29gemini']) {
  selectable.update(shots[0].rig,{model:variant});
  const restore=selectable.hideHeadForView();
  assert([standardFace,v29Face,...fpsHeadwear].every(part=>!part.visible));
  restore();
  assert(fpsHeadwear.every(part=>part.visible));
  assert.equal(standardFace.visible,variant!=='v29');
  assert.equal(v29Face.visible,variant==='v29');
}
for(const {name,rig} of shots) {
  const measureVariant=variant=>{
    selectable.update(rig,{model:variant});
    selectable.model.updateMatrixWorld(true);
    const b=new Box3();
    let parts=0;
    selectable.model.traverse(part=>{
      if(!part.isMesh||part.userData.variant!==variant)return;
      parts++;
      const pos=part.geometry.getAttribute('position');
      for(let i=0;i<pos.count;i+=8) {
        if(part.isSkinnedMesh) {
          assert.equal(part.skeleton.bones[0],selectable.bindings.get('torso').object);
          part.getVertexPosition(i,vertex);
        } else vertex.fromBufferAttribute(pos,i);
        assert(vertex.toArray().every(Number.isFinite));
        vertex.applyMatrix4(part.matrixWorld);
        b.expandByPoint(vertex);
      }
    });
    return {b,parts};
  };
  const m28=measureVariant('v28');
  const mGem=measureVariant('v29gemini');
  assert(mGem.parts>=3,`Expected v29gemini meshes, got ${mGem.parts}`);
  const dMin=m28.b.min.distanceTo(mGem.b.min);
  const dMax=m28.b.max.distanceTo(mGem.b.max);
  assert(dMin<0.12&&dMax<0.12,`v29gemini pose mismatch on ${name}: minΔ=${dMin.toFixed(3)} maxΔ=${dMax.toFixed(3)}`);
}
for(const variant of ['v27','v28','v29']) {
  const tinted=new Set();
  for(const {rig} of shots) {
    selectable.update(rig,{...palette,model:variant});
    rival.update(rig,{model:variant==='v27'?'v28':'v27'});
    assert.equal(v29Face.visible,variant==='v29');
    assert.equal(standardFace.visible,variant!=='v29');
    selectable.model.updateMatrixWorld(true);
    selectable.model.traverse(part=>{
      if(!part.isMesh||!part.userData.variant)return;
      assert.equal(part.visible,part.userData.variant===variant);
      if(!part.visible)return;
      const channel=part.material.userData.channel;
      if(palette[channel]) {
        assert.equal('#'+part.material.color.getHexString(),palette[channel]);
        tinted.add(channel);
      }
      if(part.isSkinnedMesh) {
        assert.equal(part.skeleton.bones[0],selectable.bindings.get('torso').object);
        part.getVertexPosition(0,vertex);
        assert(vertex.toArray().every(Number.isFinite));
      }
    });
    rival.model.traverse(part=>{
      if(part.userData.variant)assert.equal(part.visible,part.userData.variant===(variant==='v27'?'v28':'v27'));
    });
  }
  assert.equal(tinted.size,5);
}
let v29Bib;
selectable.model.traverse(part=>{
  if(part.userData.variant==='v29'&&part.material.userData.channel==='bib')v29Bib=part.material;
});
const bibShader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};
v29Bib.onBeforeCompile(bibShader);
assert.equal(bibShader.uniforms.podmuchV29.value,1);
selectable.update(shots[0].rig,{model:'v29',v29Palette:'chestnut'});
assert.deepEqual(bibShader.uniforms.podmuchBib.value.toArray(),[29,1]);
selectable.update(shots[0].rig,{model:'v29',bibNumber:41});
assert.deepEqual(bibShader.uniforms.podmuchBib.value.toArray(),[41,0]);
selectable.update(shots[0].rig,{});
assert(standardFace.visible&&!v29Face.visible);
selectable.model.traverse(part=>{
  if(part.userData.variant) assert.equal(part.visible,part.userData.variant==='classic');
});
console.log('Klasyczny, V27, V28 i V29: wspólny szkielet, plastrony V29 i niezależne kolory.');
