
'use strict';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mix = (a,b,t) => a+(b-a)*t;
function smooth(start,end,value) {
  const t=clamp((value-start)/(end-start),0,1);
  return t*t*(3-2*t);
}
const radians = a => a*Math.PI/180;
const $ = id => document.getElementById(id);
const numericFormats=new Map();
function num(n,digits=1) {
  let format=numericFormats.get(digits);
  if(!format) {
    format=new Intl.NumberFormat('pl-PL',{minimumFractionDigits:digits,maximumFractionDigits:digits});
    numericFormats.set(digits,format);
  }
  return format.format(n);
}
const profile=[[0,-2.85,-.11],[12,-4.65,-.185],[28,-9.4,-.37],[49,-19,-.52],[72,-31,-.565],
  [94,-42.9,-.52],[110,-50.4,-.42],[132,-58.2,-.30],[156,-63.3,-.13],[176,-64.5,0],[244,-64.5,0]];
const baseRunoutEnd=232,baseStart=-88;
const takeoffClearance=12;
const baseExitX=baseRunoutEnd-8.6,exitHalfGap=1.60;
const exitOpeningBefore=7.8,exitOpeningAfter=3.8;
const defaultGate=6,gateNumbers=Array.from({length:10},(_,i)=>i+1);
// Gate separation is measured along the track, not along the horizontal axis.
let gateDx=.52;
const startGateX=gate=>initialX-(gate-defaultGate)*gateDx;
let runoutEnd=baseRunoutEnd,initialX=baseStart,hillScale=1,hillHeight=1,hillWidth=1;
const inrunNames={slope:'Na stoku',tower:'Wieża betonowa'};
const zakopane={id:'zakopane',name:'Wielka Krokiew',k:125,hs:140,inrun:'slope',windFactor:10.8,gateFactor:7.56,gateStep:.63};
const tourHills=[
  {id:'oberstdorf',name:'Oberstdorf',k:120,hs:137,inrun:'tower',windFactor:9.9},
  {id:'garmisch',name:'Garmisch-Partenkirchen',k:125,hs:142,inrun:'tower',windFactor:10.44},
  {id:'innsbruck',name:'Innsbruck',k:120,hs:128,inrun:'tower',windFactor:9.9},
  {id:'bischofshofen',name:'Bischofshofen',k:125,hs:142,inrun:'slope',windFactor:10.8}
];
const cupExtraHills=[
  ['lillehammer','Lillehammer',123,140,'slope'],['ruka','Ruka',120,142,'slope'],
  ['wisla','Wisła',120,134,'tower'],['titisee','Titisee-Neustadt',125,142,'slope'],
  ['engelberg','Engelberg',125,140,'slope'],['sapporo','Sapporo',123,137,'slope'],
  ['willingen','Willingen',130,147,'slope',11.70],['lake-placid','Lake Placid',115,128,'tower'],
  ['lahti','Lahti · normalna',90,100,'tower'],['lahti-duza','Lahti · duża',116,130,'tower'],
  ['vikersund','Vikersund',200,240,'slope'],['oslo','Oslo · Holmenkollen',120,134,'tower'],
  ['planica','Planica',200,240,'slope']
].map(([id,name,k,hs,inrun,windFactor])=>({id,name,k,hs,inrun,windFactor}));
const cupCalendar=[
  ['lillehammer','21.11','22.11'],['ruka','28.11','29.11'],['wisla','05.12','06.12'],
  ['titisee','12.12','13.12'],['engelberg','19.12','20.12'],['oberstdorf','29.12'],
  ['garmisch','01.01'],['innsbruck','03.01'],['bischofshofen','06.01'],['zakopane','17.01'],
  ['sapporo','23.01','24.01'],['willingen','30.01','31.01'],['lake-placid','06.02'],['lahti','14.02'],
  ['vikersund','20.02','21.02'],['oslo','13.03','14.03'],['planica','19.03','21.03']
].flatMap(([id,...dates])=>dates.map(date=>({
  hill:[zakopane,...tourHills,...cupExtraHills].find(h=>h.id===id),date,
  previousResults:['13.12','31.01','14.03'].includes(date),
  seasonFinal:id==='planica'&&date==='21.03'
})));
const starterHills=[zakopane,{id:'sosnowa',name:'Sosnowa Dolina',k:70,hs:82,inrun:'slope'},
  {id:'graniowa',name:'Skocznia na Grani',k:90,hs:104,inrun:'tower'},
  {id:'srebrna',name:'Srebrna Przełęcz',k:185,hs:207,inrun:'slope'},...tourHills,...cupExtraHills];
const countries={POL:'Polska',AUT:'Austria',NOR:'Norwegia',SLO:'Słowenia',GER:'Niemcy',SUI:'Szwajcaria',FRA:'Francja',ITA:'Włochy',
  JPN:'Japonia',FIN:'Finlandia',USA:'USA',EST:'Estonia',KAZ:'Kazachstan',BUL:'Bułgaria',CHN:'Chiny',UKR:'Ukraina',SVK:'Słowacja'};
const judgePanel=['AUT','NOR','SLO','GER','SUI'];
const skiLime='#b8e023';
const defaultAthlete={name:'Zawodnik',country:'POL',suit:'#365b69',legs:'#1e2e39',helmet:'#dde8e0',skis:skiLime,
  boots:'#353e48',goggles:'#bad9f7',bindings:'#283940',gloves:'#192333',model:'classic'};
const athleteColors=[['suit','Kombinezon'],['legs','Spodnie'],['helmet','Kask'],['skis','Narty'],
  ['boots','Buty'],['goggles','Szyba gogli'],['bindings','Wiązania'],['gloves','Rękawice']];
// Each combination has a shared base, accent, and neutral for small equipment.
const athletePalettes=[
  ['#ac263f','#28182c','#fff0e4','#fa9d3e','#ffc592'],
  ['#244fa3','#152541','#e9f4ff','#e9c334','#a1daff'],
  ['#11716b','#163539','#e5fbef','#75dfaf','#a1eadb'],
  ['#cf4824','#382321','#fff1d2','#eead40','#f3c08e'],
  ['#653b94','#2b1d49','#f1e4fd','#c7f450','#c8bcff'],
  ['#f1bc32','#263143','#f8fbff','#427be3','#a0dfff'],
  ['#347741','#183626','#f4f4dc','#efcf56','#b2e0a6'],
  ['#ae3f78','#331c38','#fff0f8','#f087aa','#fbc6ec'],
  ['#c5dae0','#22404c','#edfffc','#ed684b','#96dbe4'],
  ['#29364f','#151f33','#dfedff','#15c7cf','#8fe9fc']
];
const athletePoseControls={
  inrun:[['tuckHeight','Wysokość bioder',-8,8,'cm'],['tuckTorso','Kąt tułowia',-8,8,'°'],['tuckHands','Odstęp dłoni od bioder',-5,5,'cm']],
  flight:[['flightTorso','Kąt tułowia nad nartami',-8,8,'°'],['flightV','Rozwarcie nart V',-10,10,'°'],['flightArms','Odstęp ramion od tułowia',-5,5,'cm']]
};
const athletePosePresets={
  inrun:[['Neutralna',[0,0,0]],['Niska',[-6,-5,-3]],['Wyższa',[6,5,1]]],
  flight:[['Neutralna',[0,0,0]],['Wąskie V',[-4,-8,-3]],['Szerokie V',[3,8,2]]]
};
const falconAthlete={...defaultAthlete,name:'Sokół',suit:'#158c83',legs:'#152c41',helmet:'#d9eef0',skis:'#ff836b'};
const v27Athlete={...defaultAthlete,name:'Skoczek V27',model:'v27',suit:'#dc0935',legs:'#101d36',
  helmet:'#f5faff',skis:'#d8fc24',boots:'#f6faff',goggles:'#ff790f',bindings:'#101d36',gloves:'#101d36'};
const v28Athlete={...defaultAthlete,name:'Skoczek V28',model:'v28',suit:'#cd1035',legs:'#18263c',
  helmet:'#f5f2ee',skis:'#e8d071',boots:'#27364d',goggles:'#8ab8e5',bindings:'#27364d',gloves:'#19283b',beard:0};
const v29Athlete={...defaultAthlete,name:'29gpt',model:'v29',suit:'#254859',legs:'#254859',
  helmet:'#f3f4ef',skis:'#276281',boots:'#171c22',goggles:'#142938',bindings:'#17202b',gloves:'#17202b',beard:0};
const v29Chestnut={...v29Athlete,v29Palette:'chestnut',suit:'#6e352a',legs:'#6e352a',
  skis:'#d0e22b',boots:'#e6e9eb',goggles:'#0d4963'};
const v29Colors=palette=>palette==='chestnut'?v29Chestnut:v29Athlete;
const v29GeminiAthlete={...defaultAthlete,name:'29gemini',model:'v29gemini',suit:'#d84b4b',legs:'#1e2a3b',
  helmet:'#1e2430',skis:'#1f2a3d',boots:'#1b2230',goggles:'#1d2533',bindings:'#17202b',gloves:'#1e2430',beard:0};
const athleteModelPresets={v27:v27Athlete,v28:v28Athlete,v29:v29Athlete,v29gemini:v29GeminiAthlete};
const teamAthlete={
  ...defaultAthlete,name:'Skoczek 27',livery:'team27',
  suit:'#303b50',legs:'#161d2a',helmet:'#293345',skis:'#ffa814',goggles:'#1684e2'
};
const controls={mouse:true,sensitivity:100,invert:false,sound:true};
let frameFrozen=false;
let athlete={...defaultAthlete},draftOutfit=null,savedHills=[],storedHill='zakopane',activeHill=zakopane;
let facePreview=false;
let athletePreview={phase:'standing',angle:55,pitch:14,zoom:100},returnFromAthleteEditor=null;
const cloudSettings=window.__SKOKI_SETTINGS__;
const pendingKey='podmuch-cloud-pending';
let pendingSettings={},syncTimer,syncInProgress=false;
if(cloudSettings) {
  try {pendingSettings=JSON.parse(localStorage.getItem(pendingKey))||{};} catch {}
}
function persistPending() {
  try {localStorage.setItem(pendingKey,JSON.stringify(pendingSettings));} catch {}
}
async function syncSettings() {
  if(syncInProgress||!Object.keys(pendingSettings).length) return;
  syncInProgress=true;
  const batch={...pendingSettings};
  const body=JSON.stringify(batch);
  let retry=500;
  try {
    const response=await fetch('/api/settings',{
      method:'PUT',headers:{'Content-Type':'application/json'},body,keepalive:body.length<16000
    });
    if(!response.ok) throw new Error(String(response.status));
    for(const [key,value] of Object.entries(batch)) {
      if(cloudSettings) cloudSettings[key]=value;
      if(pendingSettings[key]===value) delete pendingSettings[key];
    }
    persistPending();
  } catch {retry=10000;}
  finally {
    syncInProgress=false;
    if(Object.keys(pendingSettings).length) queueSettingsSync(retry);
  }
}
function queueSettingsSync(delay=500) {
  clearTimeout(syncTimer);
  syncTimer=setTimeout(syncSettings,delay);
}
if(cloudSettings) {
  window.addEventListener('online',()=>queueSettingsSync(0));
  window.addEventListener('pagehide',()=>syncSettings());
  if(Object.keys(pendingSettings).length) queueSettingsSync();
}
function stored(key,fallback) {
  if(cloudSettings) {
    if(Object.hasOwn(pendingSettings,key)) return pendingSettings[key];
    if(Object.hasOwn(cloudSettings,key)) return cloudSettings[key];
  }
  try {return JSON.parse(localStorage.getItem(key))??fallback;} catch {return fallback;}
}
function remember(key,value) {
  const serialized=JSON.stringify(value);
  if(cloudSettings) {
    pendingSettings[key]=JSON.parse(serialized);
    persistPending();
    queueSettingsSync();
  }
  try {localStorage.setItem(key,serialized);return true;} catch {return !!cloudSettings;}
}
const validHill=h=>h&&/^[a-z0-9-]+$/.test(h.id)&&typeof h.name==='string'&&h.name.trim().length>0&&h.name.length<=36&&
  Number.isInteger(h.k)&&h.k>=25&&h.k<=230&&Number.isInteger(h.hs)&&h.hs>=45&&h.hs<=250&&h.hs>h.k&&
  (h.inrun===undefined||Object.hasOwn(inrunNames,h.inrun));
const hillStore=stored('podmuch-hills-v1',[]);
if(Array.isArray(hillStore)) savedHills=hillStore.filter(validHill);
storedHill=stored('podmuch-active-hill','zakopane');
const outfitStore=stored('podmuch-athlete-v1',{...teamAthlete,name:defaultAthlete.name});
function normalizeAthlete(value) {
  const team=value?.livery===teamAthlete.livery;
  const profile={...(value?.model==='v29'?v29Colors(value.v29Palette):team?teamAthlete:defaultAthlete)};
  if(Object.hasOwn(athleteModelPresets,value?.model)) profile.model=value.model;
  if(typeof value?.name==='string'&&value.name.trim()) profile.name=value.name.trim().slice(0,28);
  if(Object.hasOwn(countries,value?.country)) profile.country=value.country;
  for(const [color] of athleteColors) if(/^#[0-9a-f]{6}$/i.test(value?.[color]||'')) profile[color]=value[color];
  if(Number.isInteger(value?.faceId)&&value.faceId>=0&&value.faceId<16)profile.faceId=value.faceId;
  if([0,.5,1,1.4].includes(value?.beard))profile.beard=value.beard;
  const technique={};
  for(const [id,,min,max] of Object.values(athletePoseControls).flat()) {
    const raw=value?.technique?.[id];
    if(Number.isFinite(raw)&&raw!==0) technique[id]=Math.max(min,Math.min(max,Math.round(raw)));
  }
  if(Object.keys(technique).length) profile.technique=technique;
  if(value?.customSkiPaint===true) profile.customSkiPaint=true;
  return profile;
}
athlete=normalizeAthlete(outfitStore);
let athleteRoster=Array.isArray(outfitStore?.roster)?outfitStore.roster.slice(0,8).map(normalizeAthlete):[];
let athleteSlot=Number.isInteger(outfitStore?.slot)&&athleteRoster[outfitStore.slot]?outfitStore.slot:-1;
const controlStore=stored('podmuch-controls-v1',{});
if(typeof controlStore.mouse==='boolean') controls.mouse=controlStore.mouse;
if(typeof controlStore.invert==='boolean') controls.invert=controlStore.invert;
if(typeof controlStore.tiltInvert==='boolean') controls.tiltInvert=controlStore.tiltInvert;
if(typeof controlStore.sound==='boolean') controls.sound=controlStore.sound;
if(Number.isFinite(controlStore.sensitivity)) controls.sensitivity=clamp(controlStore.sensitivity,40,200);

function baseTerrain(x) {
  if (x<0) return -2.85-x*.11;
  for (let i=1;i<profile.length;i++) {
    const [b,yb,db]=profile[i];
    if(x>b) continue;
    const [a,ya,da]=profile[i-1], span=b-a, t=(x-a)/span, u=1-t;
    return u*u*((1+2*t)*ya+t*span*da)+t*t*((3-2*t)*yb-u*span*db);
  }
  return -64.5;
}
function baseRamp(x) {
  if(x< -34) return baseRamp(-34)-(x+34)*.5826;
  const t=Math.min(x+7,0);
  return -.183*x+.0074*t*t;
}
const terrain=x=>baseTerrain(x/hillScale)*hillHeight;
const ramp=x=>baseRamp(x/hillScale)*hillHeight;
const slope = (f,x) => (f(x+.03)-f(x-.03))/.06;

let distanceAt=[];
function buildDistances() {
  distanceAt=[0];
  for(let i=1;i<=Math.ceil(runoutEnd*2);i++) distanceAt[i]=distanceAt[i-1]+Math.hypot(.5,terrain(i*.5)-terrain((i-1)*.5));
}
buildDistances();
function distanceAtX(x) {
  const at=clamp(x*2,0,distanceAt.length-1),i=Math.floor(at);
  return mix(distanceAt[i],distanceAt[Math.min(i+1,distanceAt.length-1)],at-i);
}
function xAtDistance(d) {
  const i=distanceAt.findIndex(v=>v>=d);
  return i<1?0:(i-1+(d-distanceAt[i-1])/(distanceAt[i]-distanceAt[i-1]))*.5;
}

const down = new Set();
const touchHeld=new Map();
const step=1/120;
// Reference speeds in km/h. Fictional and custom hills interpolate by HS.
const inrunSpeedPoints=[[45,54],[70,69],[82,75],[100,83],[107,85.5],[125,88],[140,90],[147,92],[185,97],[240,103],[250,105]];
const venueInrunSpeeds={lillehammer:89.2,zakopane:90,planica:104,vikersund:100};
let inrunDrive=1,inrunSpeed=25,flightSpeedScale=1;
function referenceInrunSpeed(hill) {
  if(Object.hasOwn(venueInrunSpeeds,hill.id)) return venueInrunSpeeds[hill.id]/3.6;
  const index=inrunSpeedPoints.findIndex(([hs])=>hs>=hill.hs);
  if(index<=0) return inrunSpeedPoints[index===0?0:inrunSpeedPoints.length-1][1]/3.6;
  const [a,va]=inrunSpeedPoints[index-1],[b,vb]=inrunSpeedPoints[index];
  return mix(va,vb,(hill.hs-a)/(b-a))/3.6;
}
function inrunAcceleration(gradient,speedSquared,drive) {
  return -9.81*gradient/Math.hypot(1,gradient)*drive-.12-(.0025/hillScale)*speedSquared;
}
function inrunProfile(startX) {
  const dx=-startX/240;
  return Array.from({length:240},(_,i)=>{
    const gradient=slope(ramp,startX+(i+.5)*dx);
    return [gradient,2*dx*Math.hypot(1,gradient)];
  });
}
function inrunSpeedSquared(profile,drive) {
  let speedSquared=0;
  for(const [gradient,delta] of profile) {
    speedSquared=Math.max(0,speedSquared+delta*inrunAcceleration(gradient,speedSquared,drive));
  }
  return speedSquared;
}
function calibrateInrun(target) {
  const profile=inrunProfile(initialX);
  let low=.35,high=2.7;
  for(let i=0;i<16;i++) {
    const drive=(low+high)*.5;
    if(inrunSpeedSquared(profile,drive)<target*target) low=drive;
    else high=drive;
  }
  flightSpeedScale=target/Math.sqrt(inrunSpeedSquared(profile,1));
  return (low+high)*.5;
}
let s;
let best=0;
// Keep only the contact paths, never the full recordings of earlier jumpers.
const snowRuns=[];
let recording=null,replay=null,afterJump=null,cpuShow=null,ceremony=null;
let onlineJump=null,onlineReview=null,onlineLive=null,roomGame=null;
let openingFilm=null;
const screenedEvents=new WeakSet();
function endOpening(){
  if(!openingFilm)return;
  const interview=openingFilm.interview;
  openingFilm=null;
  $('meet-intro').hidden=true;
  cameraReset=true;last=0;s.waitStamp=performance.now();
  if(interview)returnToMenu(true);
}
function openMeet(){
  if(!competition||onlineJump||careerAttempt?.checkpoint||competition.stage==='trial'||
    !window.performance?.now||reducedArcMotion?.matches)return;
  const event=competition.events[competition.index];
  if(screenedEvents.has(event))return;
  screenedEvents.add(event);
  $('venue-intro').hidden=true;
  $('meet-venue').textContent=activeHill.name+' · HS '+activeHill.hs;
  $('meet-sky').textContent=dayNames[conditions.day]+' · '+weatherNames[conditions.weather]+' · '+eventRoundName();
  $('meet-intro').hidden=false;
  openingFilm={start:performance.now(),time:0};
}
function introView(){
  const t=openingFilm.time;
  if(t<1.6)return {plannedEye:[(207-t*14)*hillScale,terrain(154*hillScale)+38,-65*hillWidth],
    plannedAim:[119*hillScale,terrain(119*hillScale)+5,4],focal:Math.min(.78,width/height*.8)};
  const [x,y,z]=deckOrigin();
  return {plannedEye:[x+1.6-(t-1.6)*.58,y+1.64,z+3.45],
    plannedAim:[x-.15,y+1.04,z-.12],focal:Math.min(1.02,width/height*.67)};
}
function waitingAthlete(other){
  const [x,y,z]=deckOrigin(),tick=openingFilm.time+(other?1.88:0);
  const entry=other?competition.roster.find(a=>!a.human):competition.players[0];
  return {state:'ready',stageDeck:true,partner:other,appearance:competitionAppearance(entry||competition.active),
    tick,x:x+(other?1.46:-.32),y:y+.006,z:z+(other?-.34:.22),yaw:other?2.36:.97,
    wind:0,windSide:0,v:0,vx:0,vy:0};
}
let competition=null,modeChoice='training',trialChoice=false;
const startGateKey='podmuch-start-gates';
const storedGates=stored(startGateKey,{});
const startGates=Object.fromEntries(['training','contest'].map(mode=>[
  mode,gateNumbers.includes(storedGates?.[mode])?storedGates[mode]:null
]));
const recommendedTrainingGates={planica:9,vikersund:8};
function recommendedGateForConditions(hill=activeHill,wind=s?.baseWind??0,cond=conditions,mode=modeChoice) {
  const base=mode==='training'?(recommendedTrainingGates[hill.id]??defaultGate):defaultGate;
  const windShift=clamp(wind>=0?-Math.round(wind*1.35):Math.round(-wind*1.55),-4,4);
  const sp=snowPhysics(cond,hill);
  const condShift=sp.trackDrag>=.045?1:(sp.hardness>=.78&&wind>=-.2?-1:0);
  const gate=clamp(base+windShift+condShift,1,gateNumbers.length);
  const reasons=[];
  if(windShift<0) reasons.push('pod wiatr');
  else if(windShift>0) reasons.push('w plecy');
  if(condShift>0) reasons.push(cond?.weather==='snow'?'śnieg':'wolne tory');
  else if(condShift<0) reasons.push('lód');
  return {gate,base,shift:gate-base,reason:reasons.join(' · ')||'bazowa'};
}
function menuStartGate(mode,wind=s?.baseWind??0,cond=conditions) {
  return startGates[mode]??recommendedGateForConditions(activeHill,wind,cond,mode).gate;
}
const selectedGate=(wind=s?.baseWind??0,cond=conditions)=>competition?.gate??(!competition&&!careerAttempt&&!onlineJump?menuStartGate(modeChoice,wind,cond):defaultGate);
let careerAttempt=null,careerReview=null;
const cupDifficulties={easy:{reach:-.57,style:-4,fall:.045},medium:{reach:0,style:0,fall:.022},hard:{reach:.47,style:3,fall:.010}};
const careerRivalAdjustment={easy:-1,medium:0,hard:1};
const hardCareerReach=[0,.025,.06,.10,.14,.18];
const savedCupDifficulty=stored('podmuch-cup-difficulty','medium');
let cupDifficulty=Object.hasOwn(cupDifficulties,savedCupDifficulty)?savedCupDifficulty:'medium';
const cupGuestSlots=new Set();
function currentJumper() {return onlineJump?.profile??(competition?.active?competitionAppearance(competition.active):careerAttempt?.profile??athlete);}
function cupProfiles() {
  return [athlete,...athleteRoster.filter((_,slot)=>slot!==athleteSlot&&cupGuestSlots.has(slot))];
}
const hotSeatKey='podmuch-hot-seat';
const savedHotSeat=stored(hotSeatKey,{});
const hotSeatNames=Array.isArray(savedHotSeat?.names)?savedHotSeat.names.slice(0,8):[];
const hotSeatOutfits=Array.isArray(savedHotSeat?.outfits)?savedHotSeat.outfits.slice(0,8):[];
const hotSeatHillIds=Array.isArray(savedHotSeat?.hills)?[...new Set(savedHotSeat.hills)].filter(id=>typeof id==='string'):[];
let hotSeatCourse=['tour','custom'].includes(savedHotSeat?.course)?savedHotSeat.course:'single';
function hotSeatHills(hill=activeHill) {
  if(hotSeatCourse==='tour')return tourHills;
  if(hotSeatCourse==='custom') {
    const available=new Map([...starterHills,...savedHills].map(venue=>[venue.id,venue]));
    const selected=hotSeatHillIds.map(id=>available.get(id)).filter(Boolean);
    return selected.length?selected:[hill];
  }
  return [hill];
}
function hotSeatProfiles() {
  const count=Math.max(2,hotSeatNames.length);
  return Array.from({length:count},(_,index)=>{
    const entered=hotSeatNames[index];
    const name=typeof entered==='string'&&entered.trim()?entered.trim():index===0?athlete.name:`Gracz ${index+1}`;
    const defaults=index===0?athlete:{...defaultAthlete,suit:cpuSuitColors[(index-1)%cpuSuitColors.length],faceId:index};
    return normalizeAthlete({...defaults,...hotSeatOutfits[index],name});
  });
}
function saveHotSeat() {
  return remember(hotSeatKey,{names:hotSeatNames,course:hotSeatCourse,outfits:hotSeatOutfits,hills:hotSeatHillIds});
}
let menuHill=null;
const modeNames={training:'Trening',contest:'Konkurs',cup:'Puchar Świata',tour:'Turniej Czterech Skoczni',hotseat:'Turniej hot seat'};
const roundNames={trial:'Trening',qual:'Kwalifikacje',first:'1. seria',second:'2. seria',third:'3. seria',final:'2. seria'};
const cupPoints=[100,80,60,50,45,40,36,32,29,26,24,22,20,18,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1];
const tenth=value=>Math.round(value*10)/10;
function metreValue(k) {
  return [[180,1.2],[165,1.4],[135,1.6],[100,1.8],[80,2],[70,2.2],[60,2.4],[50,2.8],[40,3.2],[35,3.6],[30,4],[25,4.4],[0,4.8]]
    .find(([minimum])=>k>=minimum)[1];
}
function distancePoints(hill,distance) {
  return tenth((hill.k>=180?120:60)+(distance-hill.k)*metreValue(hill.k));
}
function windCompensation(hill,wind) {
  const head=hill.windFactor??clamp((hill.hs-25)*.094,3.3,18.5);
  const tail=hill.tailwindFactor??head*1.5;
  return tenth(-wind*(wind<0?tail:head));
}
// FIS 2026JP3114RL, Zakopane. Other venues use estimates unless measured.
const gateSpeedCache=new Map();
function gateProfile(hill) {
  const scale=venueScale(hill).length;
  return {step:hill.gateStep??.63*scale,factor:hill.gateFactor??4.2*metreValue(hill.k)};
}
function gateCompensation(hill,reference,gate) {
  if(reference===gate)return 0;
  const {step,factor}=gateProfile(hill);
  return tenth((reference-gate)*step*factor);
}
function gateSpeedChange(hill,gate) {
  if(gate===defaultGate)return 0;
  if(hill.id!==activeHill.id)return (gate-defaultGate)*referenceInrunSpeed(hill)*.0028;
  if(!gateSpeedCache.has(gate)) {
    const speed=Math.sqrt(inrunSpeedSquared(inrunProfile(startGateX(gate)),inrunDrive));
    gateSpeedCache.set(gate,speed-inrunSpeed);
  }
  return gateSpeedCache.get(gate);
}
// A deterministic simulated jury. Decisions only use completed jumps on
// the current gate. The original gate stays the reference for the entire round.
function juryGate(hill,reference,rows) {
  const gate=rows.at(-1)?.gate??reference;
  const last=rows.slice(-3);
  if(last.length<3||last.some(row=>(row.gate??reference)!==gate))return gate;
  const lower=last.filter(row=>row.distance>=hill.hs).length>=2||
    last.some(row=>row.distance>hill.hs*1.065);
  const raise=last.every(row=>!row.fall&&row.distance<hill.k*.91);
  return clamp(gate+(lower?-1:raise?1:0),Math.max(1,reference-2),Math.min(gateNumbers.length,reference+2));
}
function roundGate(hill,stage,rows) {
  const reference=competition.gate??defaultGate;
  if(competition.mode==='hotseat')return {gate:recommendedTrainingGates[hill.id]??defaultGate,gatePoints:0};
  if(stage==='trial'||competition.events[competition.index].team)return {gate:reference,gatePoints:0};
  const gate=juryGate(hill,reference,rows??(stage===competition.stage?[...competition.jumps.values()]:[]));
  return {gate,gatePoints:gateCompensation(hill,reference,gate)};
}
function totalJumpPoints(distance,style,wind,gate=0) {
  return Math.max(0,tenth(distance+style+wind+gate));
}
const gameVersion='1.8.11'.startsWith('__')?'1.8.7':'1.8.11';
const isDesktopApp=typeof location==='object'&&new URLSearchParams(location.search||'').get('desktop')==='1';
function fullscreenActive(){return Boolean(typeof document==='object'&&(document.fullscreenElement||document.webkitFullscreenElement));}
function fullscreenSupported(){return Boolean(typeof document==='object'&&(document.fullscreenEnabled||document.webkitFullscreenEnabled));}
function toggleFullscreen(){
  if(typeof document!=='object')return;
  if(fullscreenActive()){(document.exitFullscreen?.()||document.webkitExitFullscreen?.())?.catch?.(()=>{});}
  else{const el=document.documentElement;(el.requestFullscreen?.()||el.webkitRequestFullscreen?.())?.catch?.(()=>{});}
}
if(isDesktopApp&&typeof document==='object'){
  const quitBtn=document.getElementById?.('menu-desktop-quit');
  if(quitBtn){
    quitBtn.hidden=false;
    quitBtn.addEventListener('click',()=>{
      fetch('/api/desktop/quit',{method:'POST',keepalive:true}).catch(()=>{});
      setTimeout(()=>{try{window.close();}catch{}},90);
    });
  }
  const pingDesktop=()=>fetch('/api/desktop/heartbeat',{method:'POST',keepalive:true}).catch(()=>{});
  pingDesktop();
  setInterval(pingDesktop,3000);
}
const globalRecordsRawUrl='https://raw.githubusercontent.com/DanielWolf91/skoki-2027/main/records.json';
let globalRecords={};
let globalRecordsLoaded=false,globalRecordsBusy=false,recordsScope='global',recordsApiUrl=null;
function hillRecord(hill) {
  return Number(stored('podmuch-record-'+hill.id,hill.id===zakopane.id?stored('podmuch-v1-best',0):0))||0;
}
function hillRecordMeta(hill) {
  const dist=hillRecord(hill);
  if(!dist) return null;
  const meta=stored('podmuch-record-meta-'+hill.id,null);
  if(meta&&typeof meta==='object'&&Number(meta.distance)===dist) return meta;
  return {distance:dist,athlete:athlete?.name||'Zawodnik',country:athlete?.country||'POL',version:meta?.version||'—'};
}
function saveLocalHillRecord(hill,distance,jumper=currentJumper()) {
  const dist=Math.round(distance*2)/2;
  remember('podmuch-record-'+hill.id,dist);
  const entry={distance:dist,athlete:(jumper?.name||'Zawodnik').slice(0,28),
    country:Object.hasOwn(countries,jumper?.country)?jumper.country:'POL',
    version:gameVersion,updatedAt:new Date().toISOString()};
  remember('podmuch-record-meta-'+hill.id,entry);
  return entry;
}
async function resolveRecordsApi() {
  if(recordsApiUrl!==null) return recordsApiUrl;
  try {
    const res=await fetch(new URL('multiplayer-config.json',location.href),{cache:'no-store'});
    const cfg=await res.json();
    if(typeof cfg?.api==='string'&&cfg.api) {
      recordsApiUrl=new URL(cfg.api,location.href).href.replace(/\/api\/rooms\/?$/,'/api/records');
      return recordsApiUrl;
    }
  } catch {}
  recordsApiUrl='';
  return '';
}
function mergeGlobalRecords(source) {
  if(!source||typeof source!=='object') return;
  for(const [id,rec] of Object.entries(source)) {
    if(!rec||!Number.isFinite(Number(rec.distance))) continue;
    const prev=globalRecords[id];
    if(!prev||Number(rec.distance)>Number(prev.distance)) {
      globalRecords[id]={distance:Number(rec.distance),athlete:String(rec.athlete||'Zawodnik').slice(0,28),
        country:Object.hasOwn(countries,rec.country)?rec.country:'POL',
        version:String(rec.version||'—').slice(0,16),updatedAt:rec.updatedAt||''};
    }
  }
}
async function loadGlobalRecords(force=false) {
  if(globalRecordsBusy||(globalRecordsLoaded&&!force)) {renderRecordsTab();return;}
  globalRecordsBusy=true;
  const status=$('records-sync-status');
  if(status) status.textContent='Ładowanie…';
  let syncedFrom='';
  try {
    const gh=await fetch(`${globalRecordsRawUrl}?t=${Math.floor(Date.now()/30000)}`,{cache:'no-store'});
    if(gh.ok) {
      const payload=await gh.json();
      mergeGlobalRecords(payload?.records);
      syncedFrom='GitHub';
    }
  } catch {}
  if(!syncedFrom) {
    try {
      const localFile=await fetch(new URL('records.json',location.href),{cache:'no-store'});
      if(localFile.ok) {
        const payload=await localFile.json();
        mergeGlobalRecords(payload?.records);
        syncedFrom='GitHub';
      }
    } catch {}
  }
  try {
    const endpoint=await resolveRecordsApi();
    if(endpoint) {
      const apiRes=await fetch(endpoint,{cache:'no-store'});
      if(apiRes.ok) {
        const payload=await apiRes.json();
        mergeGlobalRecords(payload?.records);
        syncedFrom=syncedFrom?'GitHub + Live':'Live';
      }
    }
  } catch {}
  globalRecordsLoaded=true;
  globalRecordsBusy=false;
  if(status) status.textContent=syncedFrom?`${syncedFrom} · v${gameVersion}`:`Offline · v${gameVersion}`;
  renderRecordsTab();
}
async function submitGlobalRecord(hill,entry) {
  if(!hill||!entry||!starterHills.some(h=>h.id===hill.id)) return;
  const currentGlobal=globalRecords[hill.id];
  if(!currentGlobal||entry.distance>currentGlobal.distance) {
    globalRecords[hill.id]={...entry};
    if(activeMenuTab==='records') renderRecordsTab();
  }
  try {
    const endpoint=await resolveRecordsApi();
    if(!endpoint) return;
    const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({hillId:hill.id,hs:hill.hs,distance:entry.distance,athlete:entry.athlete,country:entry.country,version:entry.version})});
    if(res.ok) {
      const payload=await res.json();
      mergeGlobalRecords(payload?.records);
      if(activeMenuTab==='records') renderRecordsTab();
    }
  } catch {}
}
function renderRecordsTab() {
  const tbody=$('records-tab-rows');
  if(!tbody) return;
  tbody.innerHTML='';
  const isGlobal=recordsScope==='global';
  $('records-scope-global')?.setAttribute('aria-pressed',String(isGlobal));
  $('records-scope-local')?.setAttribute('aria-pressed',String(!isGlobal));
  const list=isGlobal?[activeHill,...starterHills.filter(item=>item.id!==activeHill.id)]:
    [activeHill,...[...starterHills,...savedHills].filter(item=>item.id!==activeHill.id)];
  for(const hill of list) {
    const rec=isGlobal?globalRecords[hill.id]:hillRecordMeta(hill);
    const tr=document.createElement('tr');
    if(hill.id===activeHill.id) tr.dataset.current='';
    const tdHill=document.createElement('td');
    tdHill.textContent=hill.name;
    const tdDist=document.createElement('td');
    tdDist.className='rec-dist';
    tdDist.textContent=rec?`${num(rec.distance)} m`:'—';
    const tdSkier=document.createElement('td');
    if(rec) {
      const wrap=document.createElement('span');
      wrap.className='rec-skier';
      const flag=document.createElement('span');
      flag.className='flag';
      flag.dataset.flag=rec.country||'POL';
      flag.setAttribute('aria-hidden','true');
      const nameSpan=document.createElement('span');
      nameSpan.textContent=rec.athlete||'Zawodnik';
      wrap.title=rec.athlete||'Zawodnik';
      wrap.append(flag,nameSpan);
      tdSkier.append(wrap);
    } else tdSkier.textContent='—';
    const tdVer=document.createElement('td');
    if(rec&&rec.version&&rec.version!=='—') {
      const badge=document.createElement('span');
      badge.className='rec-ver';
      badge.textContent=rec.version.startsWith('v')?rec.version:`v${rec.version}`;
      tdVer.append(badge);
    } else tdVer.textContent='—';
    tr.append(tdHill,tdDist,tdSkier,tdVer);
    tbody.append(tr);
  }
}
const menuTabs=['quick','career','online','records'];
let activeMenuTab='quick';
const careerChapterNames=['Młodzik','Junior','FIS Cup','Puchar Kontynentalny','Puchar Świata','Sezon mistrzowski'];
const careerClubNames={podhale:'KS Podhale',beskidy:'KS Beskidy'};
function selectMenuTab(tab) {
  if(!menuTabs.includes(tab)) return;
  activeMenuTab=tab;
  for(const name of menuTabs) {
    $('menu-tab-'+name).setAttribute('aria-selected',String(name===tab));
    $('menu-pane-'+name).hidden=name!==tab;
  }
  if(tab==='records') loadGlobalRecords();
}
function refreshCareerSummary() {
  let saved=null;
  try {
    const raw=localStorage.getItem('podmuch-career-v1');
    if(raw) saved=JSON.parse(raw);
  } catch {}
  const tabBadge=$('menu-career-tab-badge'),cardBadge=$('menu-career-card-badge'),card=$('menu-career-card');
  if(!saved||typeof saved!=='object') {
    tabBadge.textContent='Nowa';
    cardBadge.textContent='Nowa';
    tabBadge.dataset.alert='false';
    cardBadge.dataset.alert='false';
    card.dataset.alert='false';
    $('menu-career-title').textContent='Droga na szczyt';
    $('menu-career-sub').textContent='Od młodzika i klubowych zawodów po MŚ, Igrzyska i Planicę.';
    $('menu-career-next').textContent='10 konkursów FIS Cup · 15 Pucharu Kontynentalnego · treningi, sprzęt i kadra.';
    return;
  }
  const pending=Boolean(saved.pending);
  const season=Number(saved.season)||1;
  const chapterName=careerChapterNames[saved.chapter]||'Kariera';
  const clubName=careerClubNames[saved.club]||'';
  const skierName=saved.profile?.name||athlete.name;
  const budget=Number.isFinite(saved.budget)?Math.round(saved.budget):null;
  const readiness=Number.isFinite(saved.readiness)?Math.round(saved.readiness):null;
  const badge=pending?'Seria!':`S${season}`;
  const alert=pending?'true':'false';
  tabBadge.textContent=badge;
  cardBadge.textContent=badge;
  tabBadge.dataset.alert=alert;
  cardBadge.dataset.alert=alert;
  card.dataset.alert=alert;
  $('menu-career-title').textContent=clubName?`${skierName} · ${clubName}`:skierName;
  const parts=[`${chapterName} · Sezon ${season}`];
  if(budget!==null) parts.push(`${budget} zł`);
  if(readiness!==null) parts.push(`Gotowość ${readiness}%`);
  $('menu-career-sub').textContent=parts.join(' · ');
  $('menu-career-next').textContent=pending?
    'Masz niedokończony konkurs — wznów serię w Centrum kariery.':
    'Otwórz Centrum kariery: treningi, sprzęt, kalendarz startów i kadra.';
}
function updateSeriesSummary() {
  const rec=recommendedGateForConditions(activeHill,s?.baseWind??0,conditions,modeChoice);
  const parts=[];
  if(Object.hasOwn(startGates,modeChoice)) {
    const gate=startGates[modeChoice];
    parts.push(`Belka: ${gate==null?`Auto · ${rec.gate}${rec.shift!==0?` (${rec.reason})`:''}`:gate}`);
  }
  if(modeChoice!=='training') parts.push(trialChoice?'Z próbnym':'Bez próbnego');
  $('menu-series-summary').textContent=parts.join(' · ')||'Domyślne';
  $('menu-series-wrap').hidden=parts.length===0;
}
function refreshMenu() {
  $('hill-name').textContent=activeHill.name;
  $('hill-details').textContent=`K${activeHill.k} / HS${activeHill.hs}`;
  updateModeMenu();
  $('menu-athlete-name').textContent=athlete.name;
  $('menu-athlete-flag').dataset.flag=athlete.country;
  $('menu-online-athlete').textContent=athlete.name;
  $('menu-online-flag').dataset.flag=athlete.country;
  const inputLabel=window.matchMedia?.('(any-pointer: coarse)').matches?'Dotyk i przechył':controls.mouse?'Klawiatura i mysz':'Klawiatura';
  $('menu-input').textContent=inputLabel;
  $('menu-controls').title=`Sterowanie: ${inputLabel}`;
  $('mouse-hint').hidden=!controls.mouse;
  $('menu-camera-name').textContent=cameraNames[cameraSettings.view];
  best=hillRecord(activeHill);
  $('best').textContent=best?`${num(best)} m`:'—';
  refreshCareerSummary();
}

const windView={x:1,z:0};
function windReading(actor) {
  const x=-actor.wind,z=actor.windSide,yaw=actor.yaw||0;
  const speed=Math.hypot(x,z),ahead=x*Math.cos(yaw)+z*Math.sin(yaw),side=-x*Math.sin(yaw)+z*Math.cos(yaw);
  const across=side>0?'z lewej':'z prawej';
  const along=ahead<0?'Pod narty':'W plecy';
  const direction=speed<.05?'Cisza':Math.abs(ahead)<speed*.35?
    across[0].toUpperCase()+across.slice(1):Math.abs(side)<speed*.35?along:`${along} ${across}`;
  return {speed,direction,skierAngle:Math.atan2(-side,-ahead)*180/Math.PI};
}
function updateWind(actor=s) {
  const {speed,direction,skierAngle}=windReading(actor);
  const shown=tenth(speed),calm=shown===0;
  const up=actor.windUp||0;
  const vert=Math.abs(up)>=.35?(up>0?' ▲':' ▼'):'';
  const label=`${num(shown)}${vert}`;
  const vertDesc=Math.abs(up)>=.35?(up>0?' · prąd wznoszący':' · prąd zstępujący'):'';
  const description=(calm?'Cisza':`Wiatr · ${direction}`)+vertDesc;
  const directionIcon=$('wind-direction');
  if($('wind').textContent!==label) $('wind').textContent=label;
  if(directionIcon.getAttribute?.('aria-label')!==description) directionIcon.setAttribute?.('aria-label',description);
  const arrow=$('wind-arrow');
  if(arrow.dataset.calm!==String(calm)) arrow.dataset.calm=String(calm);
  const fill=$('wind-level-fill');
  const level=Math.min(5,Math.ceil(shown));
  const width=`${level*20}%`;
  if(fill.style.width!==width) fill.style.width=width;
  const transform=`rotate(${skierAngle.toFixed(1)}deg)`;
  if(arrow.style.transform!==transform) arrow.style.transform=transform;
  updateWindTarget(actor);
}
const referenceStylePoints=57;
function finalField(previous,earlier,rivals,remaining) {
  return {previous,rivals:rankScores(rivals),remaining,
    startPlace:earlier.length?1+earlier.filter(row=>row.points>previous).length:null};
}
function contestFinalField(active) {
  const {events,index,jumps,order}=competition,event=events[index];
  if(event.team) return null;
  const earlier=finalStartScores(event).filter(row=>event.finalists.some(entry=>entry.bib===row.bib));
  const previous=new Map(earlier.map(row=>[row.bib,row.points]));
  const rivals=[...jumps.values()].filter(row=>row.bib!==active&&previous.has(row.bib))
    .map(row=>({...row,points:tenth(row.points+previous.get(row.bib))}));
  const remaining=Math.max(0,(order?.length??event.finalists.length)-jumps.size-1);
  return finalField(previous.get(active)??0,earlier,rivals,remaining);
}
function onlineRoundField(room,active=room.you) {
  if(room.round!==1&&room.round!==2) return null;
  const scores=room.results.filter(row=>(row.event??0)===(room.event??0)&&row.round>0&&!row.missed);
  const first=new Map(scores.filter(row=>row.round===1).map(row=>[row.player,row.points]));
  const second=room.round===2?new Map(scores.filter(row=>row.round===2).map(row=>[row.player,row.points])):null;
  const profiles=new Map(room.players.map(player=>[player.id,player.profile]));
  const rivals=room.order.slice(0,room.index).filter(id=>id!==active&&(first.has(id)||second?.has(id)))
    .map(id=>({bib:id,profile:profiles.get(id),name:profiles.get(id)?.name,country:profiles.get(id)?.country,points:tenth((first.get(id)??0)+(second?.get(id)??0))}));
  const earlier=second&&first.has(active)?[...first.values()].map(points=>({points})):[];
  return finalField(second?first.get(active)??0:0,earlier,rivals,room.order.length-room.index-1);
}
function finalLead(field) {
  const leader=field?.rivals[0];
  return leader?{leader:leader.points,previous:field.previous}:null;
}
function localRoundField(active=competition?.active.bib) {
  if(!competition||competition.stage==='trial') return null;
  const {stage,index,events,jumps,order,roster}=competition,event=events[index];
  if(event.team) {
    if(active!==competition.active.bib) return null;
    const teams=careerTeamScores(event);
    return finalField(teams.find(row=>row.human).points,[],teams.filter(row=>!row.human),0);
  }
  if(stage==='final') return contestFinalField(active);
  const earlier=stage==='third'?combinedRoundScores(event.second,[event.first]):stage==='second'?event.first:[];
  const totals=new Map(earlier.map(row=>[row.bib,row.points]));
  const rivals=[...jumps.values()].filter(row=>row.bib!==active)
    .map(row=>({...row,points:tenth(row.points+(totals.get(row.bib)??0))}));
  return finalField(totals.get(active)??0,earlier,rivals,Math.max(0,(order?.length??roster?.length??1)-jumps.size-1));
}
function leadTargetReference(active=competition?.active.bib) {
  if(!competition||competition.stage==='trial') return best?{record:best}:null;
  return finalLead(localRoundField(active));
}
function renderGateRows(id,rows,active) {
  const body=$(id);
  body.textContent='';
  for(const row of rows) {
    const line=document.createElement('tr');
    const isPlayer=active!==undefined&&row.bib===active;
    if(isPlayer) line.dataset.player='';
    const place=document.createElement('td'),name=document.createElement('th'),points=document.createElement('td');
    place.textContent=row.place;
    name.scope='row';
    if(Object.hasOwn(countries,row.country)) {
      const flag=document.createElement('span');
      flag.className='flag';
      flag.dataset.flag=row.country;
      flag.setAttribute('aria-label',countries[row.country]);
      name.append(flag);
    }
    name.append(row.name??'Zawodnik');
    if(isPlayer) {
      const marker=document.createElement('span');
      marker.className='result-standings-you';
      marker.textContent=' · Ty';
      name.append(marker);
    }
    points.textContent=num(row.points);
    line.append(place,name);
    if(active!==undefined) {
      name.title=row.name??'Zawodnik';
      for(const value of [row.distance,row.stylePoints,row.takeoffSpeed*3.6]) {
        const detail=document.createElement('td');
        detail.textContent=Number.isFinite(value)?num(value):'—';
        line.append(detail);
      }
    }
    line.append(points);
    body.append(line);
  }
}
function paintGateStandings(field,spectating=false) {
  $('gate-standings').hidden=!field;
  if(!field) return;
  const {rivals,previous,startPlace}=field,leader=rivals[0];
  $('gate-leader-points').textContent=leader?`Lider · ${num(leader.points)} pkt`:'Klasyfikacja przed skokiem';
  $('gate-leader-name').textContent=leader?.name??'';
  $('gate-standings-empty').hidden=!!leader;
  $('gate-standings-top').hidden=!leader;
  $('gate-own-place').textContent=startPlace===null?(spectating?'Punkty zawodnika':'Twoje punkty'):`${startPlace}. po poprzedniej serii`;
  $('gate-own-points').textContent=`${num(previous)} pkt`;
  const more=$('gate-standings-more');
  more.open=false;
  more.hidden=rivals.length<=3;
  renderGateRows('gate-standings-top-rows',rivals.slice(0,3));
  renderGateRows('gate-standings-all-rows',rivals);
}
function paintResultStandings(rows,active,round) {
  const own=rows.find(row=>row.bib===active);
  $('result-place-tile').hidden=!(own?.place>0);
  $('result-place').textContent=own?.place>0?`${own.place}.`:'';
  $('result-standings').hidden=!rows.length;
  $('phone-result-tabs').hidden=!rows.length;
  if(!rows.length) selectPhoneResultTab('judges');
  if(!rows.length) return;
  $('result-standings-round').textContent=round;
  const top=rows.slice(0,3);
  if(own&&!top.includes(own)) top.push(own);
  renderGateRows('result-standings-top-rows',top,active);
  renderGateRows('result-standings-all-rows',rows,active);
  $('result-standings-more').hidden=rows.length<=top.length;
}
function paintLocalResultStandings() {
  if(!competition||competition.stage==='trial') return;
  const {events,index,jumps,stage,active}=competition,event=events[index];
  if(event.team) {
    const teams=event.result??event.teamFirst;
    const standings=teams.map(team=>{
      if(stage==='final'&&team.advanced===false) return team;
      const {jumps}=team;
      const sum=field=>jumps.every(jump=>Number.isFinite(jump[field]))?
        jumps.reduce((total,jump)=>total+jump[field],0):undefined;
      return {...team,distance:sum('distance'),stylePoints:sum('stylePoints'),takeoffSpeed:sum('takeoffSpeed')/jumps.length};
    });
    paintResultStandings(standings,teams.find(row=>row.human).bib,`${eventRoundName()} · średnia prędkość`);
    return;
  }
  const rows=[...jumps.values()];
  const scores=stage==='qual'?event.qual??rankScores(rows):
    stage==='first'?event.first??rankScores(rows):
    stage==='second'?event.dayOne??combinedRoundScores(rows,[event.first]):
    stage==='third'?combinedRoundScores(event.third??rows,[event.first,event.second]):
    event.result??combinedFinalScores(event,rows);
  const standings=stage==='final'&&event.result?scores.map(row=>row.jumps?.length===(event.rounds??2)?row:
    {...row,distance:undefined,stylePoints:undefined,takeoffSpeed:undefined}):scores;
  paintResultStandings(standings,active.bib,eventRoundName());
}
function targetDistance(actor,hill=activeHill) {
  const target=actor.windTarget;
  if(!target) return null;
  if(target.record!==undefined) return target.record+.5;
  const flightTime=actor.flightLength??(actor.flightStart===undefined?0:actor.tick-actor.flightStart);
  const wind=flightTime>.03&&Number.isFinite(actor.flightWind)?actor.flightWind/flightTime:actor.wind;
  const windPoints=windCompensation(hill,wind)+(actor.gatePoints??0);
  const needed=target.leader-target.previous-referenceStylePoints-windPoints;
  const estimate=hill.k+(needed-distancePoints(hill,hill.k))/metreValue(hill.k);
  const distance=Math.max(.5,Math.ceil(estimate*2-1e-8)/2);
  return tenth(target.previous+distancePoints(hill,distance)+referenceStylePoints+windPoints)>target.leader?distance:distance+.5;
}
function updateWindTarget(actor) {
  const target=$('wind-target'),distance=targetDistance(actor);
  const onContestGate=actor.state==='waiting'&&(onlineJump?.round>0||competition&&competition.stage!=='trial');
  const startTarget=$('start-lead-target');
  if(startTarget.hidden!==!onContestGate) startTarget.hidden=!onContestGate;
  if(onContestGate) {
    const value=distance===null?'—':`≈ ${num(distance)} m`;
    if($('start-lead-distance').textContent!==value) $('start-lead-distance').textContent=value;
  }
  const hidden=distance===null||!!onContestGate;
  if(target.hidden!==hidden) target.hidden=hidden;
  if(distance===null) return;
  const record=actor.windTarget.record!==undefined;
  const label=record?'Do rekordu':'Do prowadzenia';
  const value=`${actor.finalField||onlineLive?'≈ ':''}${num(distance)} m`;
  if($('wind-target-label').textContent!==label) {
    $('wind-target-label').textContent=label;
    target.title=record?'Odległość potrzebna do pobicia rekordu skoczni':
      'Szacowany dystans przy 57 pkt za styl i aktualnej kompensacji wiatru';
  }
  if($('wind-target-value').textContent!==value) $('wind-target-value').textContent=value;
}
let metricsAnimation;
function expandMetrics() {
  metricsAnimation?.cancel();
  delete stage.dataset.metrics;
}
function compactMetrics() {
  const panel=$('jump-metrics');
  const height=panel.offsetHeight;
  stage.dataset.metrics='compact';
  if(panel.offsetHeight<height) {
    metricsAnimation=panel.animate?.({
      height:[`${height}px`,`${panel.offsetHeight}px`]
    },{duration:210,easing:'ease-out'});
  }
}
function broadcastMode(mode) {
  const beforeStart=mode==='start';
  $('game-header').hidden=!beforeStart;
  $('broadcast-start').hidden=!beforeStart;
  if(!beforeStart) {
    $('gate-standings').hidden=true;
    $('gate-standings-more').open=false;
  }
  if(!stage) return;
  if(mode||s.state==='ready'||replay) expandMetrics();
  if(mode) stage.dataset.broadcast=mode;
  else delete stage.dataset.broadcast;
}
function showAthlete(prefix,profile) {
  $(`${prefix}-flag`).dataset.flag=profile.country;
  $(`${prefix}-country`).textContent=profile.country;
  $(`${prefix}-country`).title=countries[profile.country];
  $(`${prefix}-athlete`).textContent=profile.name;
}
function init(wind,windSide=0,variableWind=wind===undefined,keepConditions=false) {
  endOpening();
  if(frameFrozen) setFrameFrozen(false);
  if(wind===undefined&&competition?.mode==='hotseat') {
    const sample=competitionRandom(0,competition.stage);
    [wind,windSide]=[(sample()-.5)*2.25,(sample()-.5)*1.8];
  }
  if(wind===undefined&&careerAttempt) {
    const sample=competition?competitionRandom(0,competition.stage):null;
    [wind,windSide]=careerAttempt.trainingWind??[(sample()-.5)*2.25,(sample()-.5)*1.8];
  }
  if(wind===undefined) {
    const heading=Math.random()*Math.PI*2;
    const maxWind=mix(1.35,2.05,smooth(82,145,activeHill.hs));
    const speed=.25+Math.random()*(maxWind-.25);
    wind=Math.cos(heading)*speed;windSide=Math.sin(heading)*speed;
  }
  if(careerAttempt?.fixedWeather||onlineJump) {
    Object.assign(conditions,{day:'day',weather:'clear',snowfall:1,trackSnow:0});
    updateConditions();
  } else if(keepConditions) updateConditions();
  else if(competition)setMeetWeather();
  else rerollConditions();
  const gate=selectedGate(wind,conditions),startX=startGateX(gate);
  s={state:'ready',gate,x:startX,y:ramp(startX),z:0,yaw:0,v:0,vx:0,vy:0,vz:0,wind,windSide,windUp:0,baseWind:wind,baseWindSide:windSide,variableWind,pitch:8,timing:0,tick:0,landingTime:null,flightError:0,
    landingStyle:'telemark',mousePitch:0,mouseRoll:0,takeoffPitchBias:0,transitionLock:0,transitionDive:0,transitionStall:0,lateralControl:0,maxAsym:0,
    inrunLean:0,inrunSway:0,inrunMouse:0,edgeLoss:0,edgeExposure:0,trimLoss:0,trimBias:0,trimDuration:0,maxClearance:0,skiAsym:0,asymError:0,camReset:true};
  recording=replay=null;
  afterJump=null;
  clearRecordNotice();
  if(ceremony)stopPodiumMusic();
  cpuShow=ceremony=null;
  for(const id of ['cpu-panel','podium-panel','show-podium']) $(id).hidden=true;
  broadcastMode(null);
  $('replay-panel').hidden=true;
  $('takeoff-analysis').hidden=true;
  if($('replay-show')) $('replay-show').hidden=true;
  if(stage){delete stage.dataset.replayFps;stage.style?.removeProperty?.('--fps-vignette');stage.style?.removeProperty?.('--fps-frost');}
  $('career-review-controls').hidden=true;
  $('online-replay-controls').hidden=true;
  updateWind();
  $('start-signal').hidden=true;
  $('takeoff-result').hidden=true;
  $('intro').hidden=false;
  refreshCareerSummary();
  updateModeMenu();
  $('result').hidden=true;
  $('result-place-tile').hidden=true;
  $('result-details').open=false;
  $('phone-result-more').open=false;
  $('phone-result-tabs').hidden=true;
  selectPhoneResultTab('judges');
  $('result-standings').hidden=true;
  $('result-standings-more').open=false;
  $('career-save-status').hidden=true;
  $('final-result').hidden=true;
  $('competition-note').hidden=true;
  $('score-breakdown').hidden=true;
  $('competition-table').hidden=true;
  $('reset').hidden=Boolean(careerAttempt||onlineJump);
  $('return-menu').textContent=careerAttempt?'Centrum kariery':'Menu główne';
  $('hud').hidden=true;
  hideFlightArc();
  $('touch').hidden=true;
  showSpeed(s);
  updateEventScreens();
  clearHeldControls();
}
function resetAttempt() {
  if(!$('intro').hidden||cpuShow||ceremony||careerAttempt||careerReview||onlineJump||onlineLive) return;
  if(competition&&s.state==='result') return;
  init(s.baseWind,s.baseWindSide,s.variableWind,true);
  $('intro').hidden=true;
  start();
}
// Real FIS hill geometry & microclimate parameters (table angle, inrun transition
// curvature, barometric altitude, knoll thermal exposure, and required entry aggression).
const hillPhysProfiles={
  zakopane:{tableDeg:11.0,radiusFactor:1.00,altitude:920,knollExposure:1.06,entryAggression:1.00},
  oberstdorf:{tableDeg:11.0,radiusFactor:1.04,altitude:815,knollExposure:.95,entryAggression:1.02},
  garmisch:{tableDeg:11.0,radiusFactor:1.06,altitude:740,knollExposure:1.00,entryAggression:1.05},
  innsbruck:{tableDeg:11.2,radiusFactor:1.18,altitude:746,knollExposure:1.28,entryAggression:1.12},
  bischofshofen:{tableDeg:10.5,radiusFactor:.86,altitude:620,knollExposure:.92,entryAggression:.92},
  lillehammer:{tableDeg:11.0,radiusFactor:.98,altitude:480,knollExposure:1.08,entryAggression:1.00},
  ruka:{tableDeg:11.0,radiusFactor:1.02,altitude:390,knollExposure:1.30,entryAggression:1.06},
  wisla:{tableDeg:11.2,radiusFactor:1.14,altitude:650,knollExposure:1.02,entryAggression:1.08},
  titisee:{tableDeg:11.0,radiusFactor:.96,altitude:910,knollExposure:1.12,entryAggression:.98},
  engelberg:{tableDeg:10.8,radiusFactor:1.05,altitude:1080,knollExposure:1.14,entryAggression:1.04},
  sapporo:{tableDeg:11.0,radiusFactor:1.04,altitude:307,knollExposure:1.25,entryAggression:1.03},
  willingen:{tableDeg:11.0,radiusFactor:.94,altitude:700,knollExposure:1.18,entryAggression:1.05},
  'lake-placid':{tableDeg:11.0,radiusFactor:1.06,altitude:560,knollExposure:1.10,entryAggression:1.02},
  lahti:{tableDeg:10.5,radiusFactor:1.10,altitude:120,knollExposure:.86,entryAggression:.96},
  'lahti-duza':{tableDeg:10.8,radiusFactor:1.06,altitude:120,knollExposure:1.16,entryAggression:1.02},
  vikersund:{tableDeg:10.5,radiusFactor:.88,altitude:190,knollExposure:1.16,entryAggression:1.24},
  oslo:{tableDeg:11.0,radiusFactor:1.02,altitude:375,knollExposure:1.26,entryAggression:1.04},
  planica:{tableDeg:11.0,radiusFactor:.90,altitude:940,knollExposure:1.32,entryAggression:1.22}
};
function hillPhysics(hill=activeHill) {
  const id=hill?.id;
  if(id&&hillPhysProfiles[id]) return hillPhysProfiles[id];
  const hs=hill?.hs??140;
  const tower=hill?.inrun==='tower';
  return {
    tableDeg:hs>=200?10.7:hs<=105?10.8:11.0,
    radiusFactor:clamp(1.14-(hs-90)/460,.88,1.18),
    altitude:tower?460:740,
    knollExposure:clamp(mix(.62,1.22,smooth(70,220,hs)),.62,1.24),
    entryAggression:clamp(.93+smooth(100,240,hs)*.29,.92,1.24)
  };
}
// Temperature, glazed ice-track speed/nervousness and landing slope hardness.
function snowPhysics(cond=conditions,hill=activeHill) {
  const hp=hillPhysics(hill);
  const dayBase=({night:-8.5,dawn:-6.0,sunset:-4.5,day:-2.0})[cond?.day??'day']??-2.0;
  const weatherShift=({clear:-2.2,overcast:1.4,snow:-.6,fog:2.6})[cond?.weather??'clear']??0;
  const tempC=Math.round((dayBase+weatherShift-.0045*(hp.altitude-600))*2)/2;
  const frozen=smooth(1.5,-10,tempC);
  const fresh=cond?.weather==='snow'?clamp((cond.snowfall??.5)*.6+(cond.trackSnow??0)*.4,0,1):0;
  const damp=cond?.weather==='fog'?.24:0;
  const hardness=clamp(.54+(frozen-.5)*.68-fresh*.42-damp,.08,1);
  // Glazed cold tracks run slightly faster but feel nervier; wet/fresh snow drags more.
  const trackDrag=mix(.042,-.030,hardness)+fresh*.075;
  const trackNerve=mix(.92,1.16,hardness);
  const impactMult=mix(.88,1.13,hardness);
  const driftMult=mix(.78,1.24,hardness);
  const pitchCatch=mix(1.22,.90,hardness);
  const runoutDrag=mix(.66,.26,hardness);
  const label=hardness>=.76?'zlodowaciały zeskok':hardness>=.45?'twardy śnieg':'miękki śnieg';
  const tempText=`${tempC>0?'+':''}${Math.round(tempC)}°C`;
  return {tempC,hardness,trackDrag,trackNerve,impactMult,driftMult,pitchCatch,runoutDrag,label,tempText};
}
function simWind(age) {
  if(careerAttempt?.fixedWeather) return;
  if(!s.variableWind) {
    if(s.state==='waiting') {
      s.wind=s.baseWind+.70*Math.sin(age*1.09)+.29*Math.sin(age*2.47);
      s.windUp=0;
    } else if(s.x>0) {
      const u=s.x/hillScale,heightAbove=Math.max(0,s.y-terrain(s.x));
      const hp=hillPhysics(activeHill);
      const knoll=smooth(14,46,u)*(1-smooth(68,108,u))*smooth(1.0,6.2,heightAbove);
      const bowl=smooth(85,128,u)*(1-smooth(0,5.2,heightAbove));
      const orographic=knoll*hp.knollExposure*.42*Math.max(0,s.wind)+(.32*knoll+.42*bowl)*hp.knollExposure*.36*Math.min(0,s.wind);
      s.windUp=clamp(orographic,-1.05,1.2);
    } else s.windUp=0;
    return;
  }
  Object.assign(s,zonedWind(s.baseWind,s.baseWindSide,age,s.x,s.y,s.z));
}
// Advection over the knoll and a sheltered runout. Sample in hill coordinates
// so normal and flying hills share the same zones. No frame-rate-dependent noise.
function windField(wind,side,age,x,y,z) {
  const local=variableWindAt(wind,side,age);
  if(x<=0)return local;
  const u=x/hillScale;
  const open=smooth(0,22,u)*(1-smooth(123,181,u));
  if(!open)return local;
  const height=smooth(0,6,y-terrain(x));
  const phase=u*.073-age*.62+z*.14;
  const shear=open*(.42+.58*height);
  const twist=shear*(.26*Math.sin(phase)+.095*Math.sin(phase*2.7+.42*age));
  const speed=1+shear*(.18*Math.cos(phase*1.41)+.075*Math.sin(.28*u-1.6*age))
    -.20*open*(1-height)*smooth(62,115,u);
  const c=Math.cos(twist)*speed,d=Math.sin(twist)*speed;
  return {wind:c*local.wind-d*local.windSide,windSide:d*local.wind+c*local.windSide};
}
// Keep windField available for stored room replays. The exposed middle
// carries stronger gusts than the lip and the sheltered landing slope.
// The impulse is already included in wind, including for judges and HUD.
function zonedWind(wind,side,age,x,y,z) {
  const local=windField(wind,side,age,x,y,z);
  const hp=hillPhysics(activeHill);
  const u=Math.max(0,x/hillScale);
  const heightAbove=Math.max(0,y-terrain(x));
  const lipZone=1-smooth(6,26,u);
  const middle=smooth(2,38,u)*(1-smooth(78,123,u));
  const knollThermal=smooth(16,48,u)*(1-smooth(66,104,u))*smooth(1.2,6.5,heightAbove);
  const landing=smooth(75,116,u)*(1-smooth(127,171,u));
  const bowlShelter=smooth(90,130,u)*(1-smooth(0,4.8,heightAbove));
  const pulse=.76*Math.sin(.093*u+age*1.04)+.31*Math.sin(.184*u+age*1.87);
  const gust=(.32+.68*middle+.16*landing)*pulse;
  const strength=Math.min(1,Math.hypot(wind,side)/1.05);
  local.gust=gust*strength;
  // Knoll updraft lifts headwinds/thermals; the lower bowl shelters headwind and slightly presses tailwinds.
  const thermalLift=knollThermal*hp.knollExposure*(.22*strength+.16*Math.max(0,local.wind))*(.65+.35*Math.sin(age*.78+u*.05));
  const bowlDamp=bowlShelter*(local.wind>0?-.28*local.wind:-.10*Math.abs(local.wind));
  const lipCalm=lipZone*-.12*local.wind;
  local.wind+=.72*local.gust+thermalLift+bowlDamp+lipCalm;
  local.windSide*=(1-.18*bowlShelter);
  // True 3D vertical wind component (m/s): knoll orographic/solar updraft vs tailwind/bowl downdraft.
  if(x>0) {
    const solar=conditions.day==='day'?1:conditions.day==='night'?.24:.58;
    const updraft=knollThermal*hp.knollExposure*(.48*Math.max(0,local.wind)+.20*solar*(.62+.38*Math.sin(age*.72+u*.06)));
    const downdraft=(.34*middle+.46*bowlShelter)*hp.knollExposure*.42*Math.min(0,local.wind);
    const gustVert=.18*local.gust*middle*hp.knollExposure;
    local.windUp=clamp(updraft+downdraft+gustVert,-1.15,1.35);
  } else local.windUp=0;
  return local;
}
function variableWindAt(wind,side,age) {
  const angle=Math.atan2(side,wind)+Math.sin(age*.89)*.87+Math.sin(age*1.97)*.31;
  const speed=Math.hypot(wind,side)*(1+.29*Math.sin(age*1.37)+.14*Math.sin(age*2.78));
  return {wind:Math.cos(angle)*speed,windSide:Math.sin(angle)*speed};
}
const showsTouchSteering=state=>state==='waiting'||state==='inrun'||state==='flight';
function setPhase(state) {
  if(state==='inrun') {
    $('venue-intro').hidden=true;
    if(s.state==='waiting'&&s.gateIntroShown&&s.waited<2.1) cameraReset=true;
  }
  const previous=s.state;
  s.state=state;
  broadcastMode(state==='waiting'?'start':null);
  $('hud').hidden=state==='inrun'||state==='outrun';
  $('hud').dataset.phase=state;
  delete $('hud').dataset.cue;
  $('start-signal').hidden=state!=='waiting';
  $('phase').textContent=({waiting:'Na belce',inrun:'Rozbieg',flight:'Lot'})[state]||'';
  $('touch').dataset.phase=state;
  const touchSteering=showsTouchSteering(state);
  $('touch-balance').hidden=state!=='inrun';
  $('touch-flight').hidden=!touchSteering||state==='inrun';
  if(state==='outrun') $('touch').hidden=true;
  if(state==='flight') {down.delete('left');down.delete('right');}
  if(!touchSteering||state==='inrun'||previous==='inrun') clearTouchButtons();
  updateTouchActions();
  if(state!=='inrun') hideFlightArc();
  $('instruction').textContent=({
    waiting:'Obserwuj wiatr. Kliknij scenę lub naciśnij spację, żeby ruszyć.',
    inrun:'Utrzymuj balans w torach i wybij się na końcu progu.',
    flight:'Koryguj pochylenie w locie. Przy zeskoku przygotuj telemark.'
  })[state]||'';
  if(state==='inrun') {
    if(stage&&window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) stage.dataset.metrics='compact';
    recording={frames:[],conditions:{...conditions},athlete:{...currentJumper()},recordBeforeJump:best};
    s.equipment=careerAttempt?.equipment;
    s.flightTechnique=recording.athlete.technique;
    recordFrame();
  }
}
const startWindow=10;
function start(stamp=null) {
  applyPendingHill();
  if(s.state==='result') {
    if(onlineJump) {returnToOnlineRoom();return;}
    if(careerAttempt?.retrySave) {careerAttempt.retrySave();return;}
    if(competition) {
      if(competition.mode==='hotseat'&&competition.next==='end')showCompetitionTable();
      else advanceCompetition(stamp);
      return;
    }
    if(careerAttempt) {returnToMenu();return;}
    // A mobile webview can postpone the context loss event while offscreen.
    if(gpu?.isContextLost?.())dropRenderer();
    init();
  }
  if(!onlineJump&&!competition&&!careerAttempt&&modeChoice!=='training') {
    menuHill=activeHill;
    competition=createCompetition(modeChoice,activeHill,trialChoice);
    if(modeChoice==='contest') {
      competition.gate=menuStartGate('contest',s.baseWind,conditions);
      const contestRec=startGates.contest==null?recommendedGateForConditions(activeHill,s.baseWind,conditions,'contest'):null;
      competition.gateReason=contestRec&&contestRec.shift!==0?contestRec.reason:null;
      competition.gateSpeedDelta=gateSpeedChange(activeHill,competition.gate);
    }
    useHill(competition.events[0].hill,false);
    preloadCompetitionVenue();
    if(competition.live&&competition.stage!=='trial') {
      setRoundOrder();
      continueOrderedRound(stamp);
      return;
    }
  }
  const {gate,gatePoints}=competition?roundGate(activeHill,competition.stage):{gate:selectedGate(),gatePoints:0};
  s.gate=gate;
  s.gatePoints=gatePoints;
  s.x=startGateX(gate);
  s.y=ramp(s.x);
  enableFlightAudio();
  const favorite=favoriteCamera();
  if(favorite) {
    if(cameraSettings.view!==favorite.view||cameraPresetFields.some(key=>cameraSettings[key]!==favorite[key])) {
      useCamera(favorite.view,favorite);
    }
  } else if(cameraSettings.view===6) useCamera(jumpingView);
  const fromMenu=!$('intro').hidden;
  const smoothStart=fromMenu&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches&&!onlineLive&&!replay&&!ceremony;
  $('intro').hidden=true;
  if(smoothStart) {
    // Smooth straight-line glide from the current menu panorama down to the jumper on the gate.
    s.camReset=false;
    cameraReset=false;
    cameraSettling=0;
    skySwap={
      phase:'descend',
      t:0,
      anchored:true,
      riseDuration:1.20,
      descendDuration:1.85,
      fromEye:eye.slice(),
      fromAim:aim.slice(),
      fromFocal:shownFocal||.74,
      skyEye:eye.slice(),
      skyAim:aim.slice(),
      skyFocal:shownFocal||.74
    };
  } else {
    cameraReset=true;
  }
  $('hud').hidden=false;
  $('touch').hidden=false;
  s.waited=0;
  s.gateCamera={...cameraSettings};
  s.gateIntroShown=smoothStart;
  s.waitStamp=stamp;
  const field=onlineJump?onlineJump.field:localRoundField();
  const final=onlineJump?.round===2||competition?.stage==='final'&&!competition.events[competition.index].team;
  s.finalField=final?field:null;
  s.windTarget=field?finalLead(field):leadTargetReference();
  setPhase('waiting');
  paintGateStandings(field);
  showAthlete('start',currentJumper());
  const form=$('start-form');
  let line=careerAttempt?.seasonLine||'';
  if(!line&&competition?.history?.length&&competition.events.length>1) {
    const row=competitionStandings().find(entry=>entry.bib===competition.active?.bib);
    if(row?.places.length)line=`${row.place}. w cyklu · ${num(row.points,competition.mode==='cup'?0:1)} pkt · Podia ${row.places.filter(p=>p<=3).length}`;
  }
  if(competition&&conditions.weather==='snow')line=[line,conditions.trackSnow>.5?'Tory zaśnieżone':'Śnieg na rozbiegu'].filter(Boolean).join(' · ');
  form.textContent=line;
  form.hidden=!line;
  const date=competition?.events[competition.index].date;
  $('start-hill').textContent=competition?
    `${date?date+' · ':''}${activeHill.name} · ${eventRoundName()}${competition.active.startNumber?' · Nr '+competition.active.startNumber:''}`:activeHill.name;
  if(onlineJump) $('start-hill').textContent+=onlineJump.round===0?' · Online · trening':` · Online · seria ${onlineJump.round}/2`;
  if(careerAttempt) $('start-hill').textContent+=' · '+(competition?'Kariera':'Trening kariery');
  const event=competition?.events[competition.index];
  if(event?.team) $('start-hill').textContent=eventRoundName()+' · '+careerTeamTarget(event);
  const autoRec=!competition&&!careerAttempt&&!onlineJump&&startGates[modeChoice]==null?
    recommendedGateForConditions(activeHill,s.baseWind,conditions,modeChoice):null;
  const juryReason=autoRec&&autoRec.shift!==0?autoRec.reason:(competition?.gateReason||null);
  $('start-hill').textContent+=gatePoints?
    ` · Jury: belka ${competition.gate??defaultGate} → ${gate} (${gatePoints>0?'+':''}${num(gatePoints)} pkt)`:
    juryReason?` · Belka ${gate} · Jury (${juryReason})`:' · Belka '+gate;
  openMeet();
  $('start-record').textContent=best?`${num(best)} m`:'—';
  updateWind();
  updateHUD();
}
const secondsToLip=actor=>-actor.x/Math.max(1,actor.v/Math.hypot(1,slope(ramp,actor.x)));
const perfectTakeoffWindow=.025;
const lateTakeoffWindow=.14;
const playerTakeoffImpulse=2.64;
function takeoffScore(lead) {
  const tolerance=careerAttempt?.timingTolerance??1;
  if(lead<0) {
    const late=-lead;
    return Math.exp(-late/(.082*tolerance))*(1-smooth(.09,lateTakeoffWindow,late));
  }
  const early=Math.max(0,lead-perfectTakeoffWindow)/tolerance;
  // A near miss retains useful extension. Farther up the inrun, the
  // impulse still decays rapidly before the skis leave the table.
  const width=mix(.17,.112,smooth(.085,.195,early));
  return Math.exp(-((early/width)**2));
}
const timingPercent=(jump=s)=>jump.timing===1?100:Math.min(99,Math.round(jump.timing*100));
const chordWindow=.085;
function showTakeoff() {
  const late=s.takeoffLead<0?' · spóźnione':'';
  const vec=Math.abs(s.takeoffPitchBias||0)>=.25?(s.takeoffPitchBias<0?' · płaskie':' · wysokie'):'';
  $('takeoff-result').textContent=`Wybicie · ${timingPercent()}%${late}${vec}`;
  $('takeoff-result').hidden=false;
}
function registerTakeoff(now,lead,power,leg,stamp) {
  s.extensionTime=s.takeoffTime=now;
  s.takeoffX=s.x;
  s.takeoffLead=lead;
  s.takeoffPower=power;
  s.takeoffSide=clamp(s.inrunLean*.66+leg*.50,-1,1);
  s.firstExtensionPower=s.timing=takeoffScore(lead)*power;
  if(power===.5) {
    s.firstButtonStamp=stamp;
    s.otherSide=clamp(s.inrunLean*.66-leg*.50,-1,1);
  }
  if(s.state==='flight') showTakeoff();
}
function completeTakeoff(now,stamp) {
  // A mouse chord is one timing decision. Measure its gap on the input clock
  // even when a slow frame has capped the simulation time.
  const gap=stamp!=null&&s.firstButtonStamp!=null?(stamp-s.firstButtonStamp)/1000:now-s.takeoffTime;
  if(gap<0||gap>chordWindow+1e-9) return false;
  s.secondButtonTime=now;
  s.takeoffPower=1;
  s.timing=2*s.firstExtensionPower;
  if(s.state==='flight') showTakeoff();
  return true;
}
function action(style='telemark',stamp=null,source='keyboard',leg=0) {
  if(frameFrozen||$('panel').open||replay||cpuShow||ceremony||onlineLive) return;
  if(s.state==='waiting') enableFlightAudio();
  if(s.state==='ready'||s.state==='result') start(stamp);
  else if(s.state==='waiting') setPhase('inrun');
  else if(s.state==='inrun'||s.state==='flight') {
    const fraction=stamp===null||!last?0:clamp((stamp-last)/1000+accumulator,0,.075);
    const now=s.tick+fraction;
    if(source==='mouse'&&style==='both'&&s.takeoffPower===.5&&completeTakeoff(now,stamp)) return;
    const lead=s.state==='inrun'?secondsToLip(s)-fraction:s.lipTime-now;
    const canTakeoff=s.takeoffX===undefined;
    const power=source==='mouse'&&style!=='both'?.5:1;
    if(s.state==='inrun'||(canTakeoff&&lead> -lateTakeoffWindow)) {
      if(canTakeoff&&lead> -lateTakeoffWindow&&lead<.68) registerTakeoff(now,lead,power,leg,stamp);
      return;
    }
    if(s.landingTime===null) {s.landingTime=now;s.landingStyle=style;s.landingLeg=leg||1;}
    else if(source==='mouse'&&style==='both'&&now-s.landingTime<=chordWindow) {s.landingStyle='both';s.landingLeg=0;}
  }
}
function runoutPlan() {
  const turn=Math.random()<.5?-1:1;
  return {turn,brakeSide:Math.random()<.5?-1:1,plow:Math.random()<.49,
    sweep:(.85+Math.random()*2.1)*hillWidth,destination:(Math.random()*6.2-3.1)*hillWidth,
    brakeRange:22+Math.random()*10};
}
function steerRunout(dt,age,remaining) {
  const plan=s.runout;
  const progress=clamp((s.x-s.touchdownX)/Math.max(1,runoutEnd-2.25-s.touchdownX),0,1);
  const entry=s.touchdownVZ*.52*(1-Math.exp(-age/.52));
  const drift=plan.turn*plan.sweep*Math.sin(Math.PI*smooth(.05,.97,progress));
  const destination=plan.destination*smooth(.24,.93,progress);
  s.z=s.touchdownZ+entry+drift+destination;
  const dx=Math.max(.001,s.x-s.previous.x);
  const travel=clamp(Math.atan2(s.z-s.previous.z,dx),-.28,.28);
  const slowing=1-smooth(3,plan.brakeRange,remaining);
  s.brake=slowing*smooth(0,6.5,s.v)*smooth(.45,1.35,age);
  const skid=plan.plow?0:plan.brakeSide*.91*slowing*smooth(.35,1.1,age);
  const facing=mix(travel,0,slowing)+skid;
  s.yaw=mix(s.yaw,facing,1-Math.exp(-dt*6.5));
}
const idealFlightPitch=8, openFlightPitch=26;
const takeoffExtensionTime=.25;
const telemarkEarly=.37,telemarkLate=.13;

const inrunFocusTime=.65;
function inrunBalanceHalf(actor,weather=conditions.weather) {
  const fast=smooth(4,27,actor.v);
  const hp=hillPhysics(activeHill),sp=snowPhysics(conditions,activeHill);
  const curveZone=smooth(-42*hillScale,-12*hillScale,actor.x??-80);
  const radiusTight=1-curveZone*clamp((hp.radiusFactor-1)*.52,-.08,.13);
  const iceTight=mix(1.03,.93,sp.hardness);
  return mix(.35,.25,fast)*(weather==='snow'?.73:1)*radiusTight*iceTight*(careerAttempt?.inrunStability??1);
}
// Wax is a friction adjustment, never a bonus added to the recorded result.
function waxResistance(equipment,weather) {
  const match=(equipment?.wax??0)*(weather==='snow'?1:-1);
  return match>0?-.017:match<0?.024:0;
}
function updateInrunBalance(dt) {
  const age=s.tick-inrunFocusTime;
  if(age<=0) return 0;
  const ready=smooth(0,.55,age);
  const snow=conditions.weather==='snow';
  const sp=snowPhysics(conditions,activeHill);
  // Pre-lip body posture vector control (W/S or Up/Down): flat forward drive (-1) vs tall upward pop (+1).
  const biasInput=Number(heldSteering('up'))-Number(heldSteering('down'));
  if(biasInput) s.takeoffPitchBias=clamp((s.takeoffPitchBias||0)+biasInput*2.4*dt,-1,1);
  else s.takeoffPitchBias=mix(s.takeoffPitchBias||0,0,-Math.expm1(-dt/.55));
  const steer=Number(heldSteering('right'))-Number(heldSteering('left'));
  const sideWind=clamp(s.baseWindSide,-2,2);
  const drift=(snow?.53:.40)*sp.trackNerve*Math.sin(age*(1.12*mix(.95,1.08,sp.hardness))+.55+sideWind*.28)+sideWind*.025;
  const mouse=steer?0:s.inrunMouse*-Math.expm1(-dt/.14);
  s.inrunMouse=steer?0:s.inrunMouse-mouse;
  s.inrunLean=clamp(s.inrunLean+((1.04*steer+drift)*dt+mouse)*ready-.85*s.inrunLean*dt,-1,1);
  // One fixed-step filter for the athlete, the marker and recorded motion.
  s.inrunSway=mix(s.inrunSway,s.inrunLean,-Math.expm1(-dt/.15));
  // Loading an edge against the groove adds friction as speed builds.
  const edgeLoad=smooth(inrunBalanceHalf(s),.78,Math.abs(s.inrunLean));
  const drag=((conditions.trackSnow||0)*.032+waxResistance(s.equipment,conditions.weather))*ready;
  const exposure=smooth(3,14,s.v),pressure=edgeLoad**.73;
  // Fraction of possible groove friction, excluding snow and wax drag.
  s.edgeLoss+=pressure*exposure*dt;
  s.edgeExposure+=exposure*dt;
  return (drag+(snow?.63:.49)*pressure*exposure)/Math.sqrt(hillScale);
}
function flightBalance(actor) {
  const age=Math.max(0,actor.tick-actor.flightStart)||0;
  const hp=hillPhysics(activeHill);
  const airspeed=Math.hypot((actor.vx??0)+(actor.wind??0),(actor.vy??0)-(actor.windUp??0),(actor.vz??0)-(actor.windSide??0));
  const settled=smooth(.16,.88,age),fast=smooth(20,32,airspeed);
  const entryTrim=-.85*clamp(hp.entryAggression-1,0,.26)*smooth(.14,.72,age);
  return {
    center:idealFlightPitch+mix(3.4,mix(1.0,-1.6,fast),settled)+.75*smooth(1.6,4.0,age)+entryTrim,
    half:mix(5.3,mix(3.9,2.8,fast),settled)
  };
}
function settledFlightPitch(timing,takeoffSpeed) {
  // The flying-hill profile rewards a slightly more compact entry pose.
  // After entry the player still controls pitch through the existing inputs.
  const flyingTuck=1.65*smooth(207,240,activeHill.hs);
  return mix(10.55,8.35,smooth(24,30,takeoffSpeed))+7.5*(1-timing)-flyingTuck;
}
function entryTargetPitch(age,timing,takeoffSpeed,bias=0) {
  const hp=hillPhysics(activeHill);
  const start=openFlightPitch+clamp(bias,-1,1)*2.2;
  const settled=settledFlightPitch(timing,takeoffSpeed);
  const duration=mix(.92,.66,timing)/clamp(hp.entryAggression,.90,1.24);
  return mix(start,settled,smooth(.10,duration,age));
}
function entryPitch(age,timing,takeoffSpeed,bias=0) {
  // Active DSJ4-style transition: natural inertia covers ~50-68% of the forward tuck;
  // covering the remaining angle smoothly in 0.10-0.65s locks onto the air cushion.
  const hp=hillPhysics(activeHill);
  const start=openFlightPitch+clamp(bias,-1,1)*2.2;
  const settled=settledFlightPitch(timing,takeoffSpeed);
  const duration=mix(1.08,.82,timing)/clamp(hp.entryAggression,.90,1.24);
  const autoCover=mix(.68,.50,clamp((hp.entryAggression-.90)/.35,0,1));
  const autoEnd=mix(start,settled,autoCover);
  return mix(start,autoEnd,smooth(.10,duration,age));
}
function glideError(pitch,{center,half}) {
  const outside=Math.max(0,Math.abs(pitch-center)-half);
  return outside*mix(.36,1.28,smooth(0,9,outside))/20;
}
function skiTrim(age) {
  return mix(18,31,smooth(.21,1.22,age))+3*smooth(1.55,3.4,age);
}
function skiPitchTarget(actor,path,age) {
  const mount=(actor.equipment?.mount??0)*1.45*smooth(.28,.92,age);
  const incidence=skiTrim(age)+.76*(actor.pitch-idealFlightPitch)+mount;
  const target=clamp(path+radians(incidence),-.54,.50);
  return mix(actor.takeoffAngle??path,target,smooth(.055,.44,age));
}
// Projected ski area grows with the V. Over-opening increases drag, especially
// at high incidence. Flex response and lift are bounded for small and flying hills.
function skiAerodynamics(incidence,trim,opening=1,flex=1,pressure=1) {
  const offset=clamp(incidence-trim,-22,22);
  const excess=Math.max(0,offset-6);
  const area=clamp(opening-1,-1,.45);
  const camber=(flex-1)*clamp(pressure,.25,1.5);
  const separation=excess*excess*(1+.35*area);
  return {
    lift:1+.008*offset-.0015*separation+.023*area-.045*area*area+.037*camber,
    drag:1+.013*offset+.0034*offset*offset+.060*area+.072*area*area+.096*camber
  };
}
function lateralAcceleration(side,speed,age) {
  const crosswind=side*(1+.12*Math.sin(age*3.1)+.07*Math.sin(age*6.4));
  return (crosswind*1.27-speed)*.58;
}
function airDensityFactor(cond=conditions,hill=activeHill) {
  const hp=hillPhysics(hill),sp=snowPhysics(cond,hill);
  const w=cond?.weather??'clear';
  const humidity=w==='fog'?.988:w==='snow'?.994:w==='overcast'?.996:1;
  const altitude=Math.exp(-(hp.altitude-600)/8434);
  const thermal=clamp(269.15/(273.15+sp.tempC),.965,1.035);
  return clamp(altitude*thermal*humidity,.925,1.065);
}
function trackSnowFriction(cond=conditions,hill=activeHill) {
  const sp=snowPhysics(cond,hill);
  return clamp(sp.trackDrag,-.035,.14);
}
function windPitchChange(actor,gust,age,dt) {
  const speed=Math.hypot(actor.wind,actor.windSide);
  const amplitude=smooth(.08,.45,speed)*mix(.55,4.35,smooth(.42,1.90,speed));
  const settled=smooth(.22,.68,age);
  const beforeLanding=smooth(.15,.65,actor.landCountdown??Infinity);
  const vertTorque=clamp((actor.windUp||0)*1.38,-1.55,1.55);
  const target=clamp(gust*amplitude+vertTorque,-3.4,3.4)*settled*beforeLanding*(careerAttempt?.gustScale??1);
  const previous=actor.windPitch??0;
  actor.windPitch=mix(previous,target,-Math.expm1(-dt/.14));
  // Apply only the change in the wind's offset so it cannot accumulate indefinitely.
  return actor.windPitch-previous;
}
function steerWithMouse(dy) {
  const pixels=clamp(dy*(controls.invert?1:-1)*controls.sensitivity/100,-240,240);
  if(!pixels) return;
  // Center the fine-control sinh curve on the aerodynamic sweet spot so active transition
  // and settled glide both respond with consistent precision.
  const neutral=flightBalance(s).center;
  const offset=s.pitch+s.mousePitch-neutral;
  const fineRange=5,degreesPerPixel=.038;
  const travel=Math.asinh(offset/fineRange)+pixels*degreesPerPixel/fineRange;
  s.mousePitch=clamp(neutral+fineRange*Math.sinh(travel),-14,34)-s.pitch;
}
function steerRollWithMouse(dx,dy=0) {
  const absX=Math.abs(dx),absY=Math.abs(dy);
  // Ignore incidental horizontal wobble while pitching vertically with the mouse.
  const dead=Math.max(1.2,absY*.55);
  if(absX<=dead) return;
  const effective=Math.sign(dx)*(absX-dead)*controls.sensitivity/100;
  s.mouseRoll=clamp((s.mouseRoll||0)+effective*.0042,-.45,.45);
}
function landingQuality(lead) {
  return smooth(.020,telemarkLate,lead)*(1-smooth(telemarkEarly,.94,lead));
}
function landingPreparation(actor) {
  return actor.landingTime==null?0:smooth(0,.32,actor.tick-actor.landingTime);
}
const minLandingReadiness=style=>style==='both'?.36:.43;
const landingSetupTime=style=>style==='both'?.065:0;
function normalLandingSpeed(actor) {
  return (actor.landingImpact??0)*Math.cos(actor.touchdownAngle??0);
}
function resolveLanding(lead,style,impact,pitchError,overHS=0,drift=0,snow=null) {
  if(lead===null||lead<=0)return {outcome:'Upadek',quality:0,reason:lead===null?'missing':'late'};
  const sp=snow??snowPhysics(conditions,activeHill);
  const effImpact=impact*sp.impactMult;
  const effDrift=Math.abs(drift)*sp.driftMult;
  const effPitch=pitchError*mix(1,sp.pitchCatch,.7);
  // A parallel landing needs less time to set the skis than a telemark.
  const parallel=style==='both',quality=landingQuality(lead+landingSetupTime(style));
  // overHS is a fraction of hill size. On the flatter runout there is
  // less room to finish the stride and arrest sideways motion.
  const load=smooth(0,.085,overHS)*(.32+.10*smooth(6,11,effImpact)+.10*smooth(.25,1.8,effDrift));
  const braced=quality>=minLandingReadiness(style)+load*(parallel?.42:1);
  const impactLimit=mix(12,parallel?17:16,quality);
  const fall=effImpact>impactLimit||effPitch>(parallel&&braced?22:20);
  const tilted=effPitch>(parallel?15:11);
  if(fall||!braced||effImpact>mix(10,parallel?15:14,quality)||tilted) {
    const reason=!braced?(lead+landingSetupTime(style)>telemarkEarly?'early':'late'):
      tilted?'pitch':'impact';
    return {outcome:fall?'Upadek':'Podparcie',quality:0,reason};
  }
  return {outcome:parallel?'Lądowanie obunóż':'Telemark',quality};
}
const fallProfiles={
  forward:{friction:8.1,slide:.72,turn:.24,spread:1.04,release:[.17,.32]},
  backward:{friction:7.3,slide:.78,turn:.35,spread:.83,release:[.25,.43]},
  sideways:{friction:6.7,slide:.75,turn:1.14,spread:1.58,release:[.12,.36]}
};
function classifyFall(pitch,drift,reason) {
  if(Math.abs(drift)>.72)return 'sideways';
  if(pitch>9)return 'backward';
  if(pitch< -8||reason==='missing')return 'forward';
  return Math.abs(drift)>.28?'sideways':'forward';
}
function fallSlide(actor,age) {
  const profile=fallProfiles[actor.fallKind]??fallProfiles.forward;
  const x0=actor.touchdownX??actor.x,z0=actor.touchdownZ??actor.z;
  const drift=actor.touchdownVZ??actor.vz??0,side=actor.fallSide??(Math.sign(drift)||1);
  const gradient=slope(terrain,x0);
  const downhill=Math.max(0,-9.81*gradient/(1+gradient*gradient));
  const decel=Math.max(3,profile.friction-downhill);
  const initial=Math.max(0,(actor.touchdownVx??actor.touchdownSpeed??actor.v??0)*profile.slide);
  const duration=Math.min(Math.max(0,age),initial/decel);
  const x=Math.min(runoutEnd-2.25,x0+initial*duration-.5*decel*duration**2);
  const z=clamp(z0+(drift*.36+side*profile.spread)*(1-Math.exp(-duration*1.6)),
    -landingWidth(x)+1,landingWidth(x)-1);
  return {x,z,y:terrain(x),v:x>=runoutEnd-2.25?0:Math.max(0,initial-decel*duration),
    yaw:(actor.touchdownYaw??0)+side*profile.turn*smooth(.05,1.05,age)};
}
function addTakeoffImpulse(delta) {
  const impulse=delta*Math.sqrt(hillScale)*flightSpeedScale;
  const bias=clamp(s.takeoffPitchBias||0,-1,1);
  const vecAngle=s.takeoffAngle+bias*radians(4.5);
  // The skis push away from the sloping table along its normal, shaped by pre-lip posture bias:
  // negative bias drives flatter & faster forward; positive bias drives higher over the knoll.
  s.vx+=-impulse*Math.sin(vecAngle)-bias*.075*impulse;
  s.vy+=impulse*Math.cos(vecAngle)*(1+bias*.068);
}
// Evaluate each leg at the fixed physics tick. A second press after the lip
// contributes gradually and cannot change the impulse already delivered.
function releasePower(press,time) {
  if(press<=s.lipTime) return s.firstExtensionPower;
  return s.firstExtensionPower * -Math.expm1(-Math.max(0,time-press)/.036);
}
function applyTakeoff(time) {
  const first=releasePower(s.takeoffTime,time);
  const second=s.secondButtonTime===undefined?0:releasePower(s.secondButtonTime,time);
  const extra=first+second-s.appliedTiming;
  const lateral=first*s.takeoffSide+second*(s.otherSide??0);
  addTakeoffImpulse(playerTakeoffImpulse*extra*(careerAttempt?.impulse??1));
  s.vz+=.88*(lateral-s.appliedLateral);
  s.appliedTiming=first+second;
  s.appliedLateral=lateral;
}
function simulate(stepSize) {
  let dt=stepSize;
  if(s.state==='ready'||s.state==='result') return;
  if(s.state==='waiting') {
    s.waited=Math.min(startWindow,s.waited+dt);
    simWind(s.waited);
    if(s.waited>=startWindow-1e-9) setPhase('inrun');
    return;
  }
  s.previous={x:s.x,y:s.y,z:s.z,yaw:s.yaw,tick:s.tick,pitch:s.pitch,skiPitch:s.skiPitch,armFold:s.armFold||0,
    vx:s.vx,vy:s.vy,wind:s.wind,windSide:s.windSide,windUp:s.windUp||0,skiAsym:s.skiAsym||0,inrunLean:s.inrunLean,inrunSway:s.inrunSway};
  s.tick+=dt;
  simWind(s.tick+(s.waited||0));
  if(s.state==='inrun') {
    const gradient=slope(ramp,s.x);
    const friction=updateInrunBalance(dt)+trackSnowFriction(conditions);
    s.v=Math.max(0,s.v+(inrunAcceleration(gradient,s.v*s.v,inrunDrive)-friction)*dt);
    const nextX=s.x+s.v/Math.hypot(1,gradient)*dt;
    s.x=Math.min(0,nextX);
    s.y=ramp(s.x);
    if(s.x>=0) {
      const hp=hillPhysics(activeHill);
      s.takeoffAngle=Math.atan(slope(ramp,0))+radians(11.0-hp.tableDeg);
      s.lipTime=s.previous.tick+dt*(-s.previous.x)/(nextX-s.previous.x);
      dt=s.tick-s.lipTime;
      s.appliedTiming=s.appliedLateral=0;
      s.takeoffSpeed=s.v;
      const speedAlongTable=s.v*.966;
      s.vx=speedAlongTable*Math.cos(s.takeoffAngle);
      s.vy=speedAlongTable*Math.sin(s.takeoffAngle);
      addTakeoffImpulse(1.25);
      if(s.takeoffTime!==undefined) applyTakeoff(s.lipTime);
      s.flightStart=s.lipTime;
      const startPitch=openFlightPitch+clamp(s.takeoffPitchBias||0,-1,1)*2.2;
      s.pitch=startPitch;
      s.flightEntryPitch=startPitch;
      s.skiPitch=s.takeoffAngle;
      s.pitchControl=0;
      s.pitchHeld=0;
      s.transitionLock=0;
      s.transitionDive=0;
      s.transitionStall=0;
      s.lateralControl=0;
      s.maxAsym=0;
      setPhase('flight');
      if(recording&&dt>1e-8) recordFrame(s.lipTime);
      if(s.takeoffX!==undefined&&s.takeoffLead>=0) showTakeoff();
    }
  }
  if(s.state==='flight'&&dt>1e-8) {
    if(s.timing-s.appliedTiming>1e-5&&s.tick>=s.takeoffTime) applyTakeoff(s.tick);
    else if(s.takeoffX===undefined&&s.tick-s.lipTime>=lateTakeoffWindow&&$('takeoff-result').hidden) showTakeoff();
    const up=heldSteering('right')||heldSteering('up'),lower=heldSteering('left')||heldSteering('down');
    const manual=up||lower;
    const control=manual?Number(up)-Number(lower):0;
    const age=s.tick-s.flightStart;
    const gust=s.gust??0;
    s.pitchHeld=control&&control===s.pitchControl?s.pitchHeld+dt:0;
    s.pitchControl=control;
    const balance=flightBalance(s);
    // Transfer the partial natural pitch-over so active forward cover locks onto the air cushion.
    const naturalPitch=entryPitch(age,s.appliedTiming,s.takeoffSpeed,s.takeoffPitchBias||0);
    const entryDelta=naturalPitch-s.flightEntryPitch;
    s.flightEntryPitch=naturalPitch;
    const precision=mix(.52,1,smooth(balance.half,12,Math.abs(s.pitch-balance.center)));
    const pitchRate=mix(13,60,smooth(.02,.24,s.pitchHeld))*precision;
    const tiltRate=manual?0:tiltSteering(dt);
    s.pitch=clamp(s.pitch+entryDelta+(control*pitchRate+tiltRate)*dt+s.mousePitch+windPitchChange(s,gust,age,dt),-14,34);
    const fold=1-smooth(idealFlightPitch,openFlightPitch,s.pitch);
    s.armFold=mix(s.armFold||0,fold,1-Math.exp(-dt/.075));
    s.mousePitch=0;
    // Active DSJ4-style transition scoring (0.10-0.72 s): penalizes premature nose-dive and passive stall,
    // rewards smoothly matching the ideal entry curve with clean air-cushion lock.
    const idealTrans=entryTargetPitch(age,s.appliedTiming,s.takeoffSpeed,s.takeoffPitchBias||0);
    const transWindow=smooth(.10,.24,age)*(1-smooth(.56,.78,age));
    const transErr=s.pitch-idealTrans;
    if(age>=.12&&age<=.72) {
      if(transErr<-4.2) s.transitionDive+=(-transErr-4.2)*dt;
      else if(transErr>4.2) s.transitionStall+=(transErr-4.2)*dt;
      else if(s.appliedTiming>=.55) {
        s.transitionLock=clamp((s.transitionLock||0)+dt*2.1*(1-Math.abs(transErr)/4.2),0,1);
      }
    }
    const divePenalty=smooth(3.8,11,-transErr)*transWindow;
    const stallPenalty=smooth(4.0,12,transErr)*smooth(.18,.34,age)*(1-smooth(.64,.95,age));
    const lockCarry=(s.transitionLock||0)*smooth(.38,.68,age)*(1-smooth(1.65,2.85,age));
    const transitionLift=(1-.17*divePenalty)*(1+.028*lockCarry);
    const transitionDrag=(1+.22*stallPenalty)*(1-.055*lockCarry);
    const error=glideError(s.pitch,balance);
    const postureWeight=smooth(takeoffExtensionTime,.64,age);
    s.flightError+=Math.abs(error)*postureWeight*dt;
    s.flightWind=(s.flightWind||0)+s.wind*dt;
    const postureLoss=error*error*postureWeight;
    const setting=Math.exp(-1.2*postureLoss);
    // True 3D relative airflow scaled by hill size so 1/hillScale never over-amplifies headwind on small hills.
    const hillAirScale=smooth(65,132,activeHill.hs);
    const effWind=s.wind>0?s.wind*mix(.56,1.0,hillAirScale):s.wind*mix(.85,1.0,hillAirScale);
    const effWindUp=(s.windUp||0)>0?(s.windUp||0)*mix(.50,1.0,hillAirScale):(s.windUp||0)*mix(.85,1.0,hillAirScale);
    const ax=s.vx+effWind, ay=s.vy-effWindUp;
    const airspeed=Math.hypot(ax,ay,s.vz-s.windSide),path=Math.atan2(ay,ax);
    const target=skiPitchTarget(s,path,age);
    const flex=s.equipment?.flex??1;
    s.skiPitch=mix(s.skiPitch??target,target,-Math.expm1(-dt/(.19*flex)));
    const trim=(clamp(path+radians(skiTrim(age)),-.54,.50)-path)*180/Math.PI;
    const incidence=(s.skiPitch-path)*180/Math.PI;
    const opening=skiOpening(s,age,fold,s.armFold,s.flightTechnique);
    const skis=skiAerodynamics(incidence,trim,opening/14.6,flex,(airspeed/28)**2);
    const skiWeight=smooth(.17,.68,age);
    const torso=(s.flightTechnique?.flightTorso??0)*.20*skiWeight;
    const lean=(s.pitch+torso-balance.center)/balance.half;
    // A compact tuck reduces frontal area. Opening against the relative wind
    // produces more lift in descent, until the extra drag dominates.
    const descent=smooth(.32,.50,-path);
    const trimLean=mix(-.58,.44,descent);
    const trimError=clamp(lean-trimLean,-1.55,1.55);
    const trimWeight=smooth(.52,.92,age);
    // Only judge settled flight, excluding the release and the landing setup.
    if(age>=.92&&s.landingTime===null&&s.landCountdown>.65) {
      // Allow several efficient postures around the phase-dependent trim.
      s.trimDuration+=dt;
      const trimPenalty=smooth(.20,1.55,Math.abs(trimError));
      const loss=(.35*trimPenalty+.65*smooth(1,2.4,Math.abs(lean)))*dt;
      s.trimLoss+=loss;
      s.trimBias+=Math.sign(trimError)*loss;
      if(lean>1.4) s.highTime=(s.highTime||0)+dt;
      if(lean< -1.4) s.lowTime=(s.lowTime||0)+dt;
      if(s.wind>.6&&Math.abs(trimError)<.55) s.windTime=(s.windTime||0)+dt;
    }
    // Keep the HUD stable near the transition between tuck and glide.
    s.lowFlight=s.pitch<idealFlightPitch-(s.lowFlight?.6:1);
    const suit=(s.equipment?.suit??0)*trimWeight;
    const postureLift=1+skiWeight*mix(-.059,.024-.058*trimError*trimError,trimWeight)+suit*mix(.004,.016,descent);
    const postureDrag=1+trimWeight*(.12*clamp(lean,-1,1)+.035*trimError*trimError)+suit*.058;
    const preparing=landingPreparation(s);
    // Active lateral counter-steering (Q/E or sideways mouse flick) against asymmetric ski deflection & drift.
    const rollKey=Number(heldSteering('rollRight'))-Number(heldSteering('rollLeft'));
    const rollCmd=clamp(rollKey*1.15+(s.mouseRoll||0)*6.5,-1.65,1.65);
    s.mouseRoll=0;
    const lateTakeoffKick=age<.28&&s.takeoffLead!==undefined&&s.takeoffLead<-.025?
      Math.sign(s.windSide||s.appliedLateral||1)*clamp((-s.takeoffLead-.025)*7,0,.45):0;
    const crossTorque=clamp(((s.windSide||0)-s.vz*.55)*(1+.45*Math.abs(gust))*.28+s.appliedLateral*.42+lateTakeoffKick,-1.1,1.1);
    const countering=rollCmd*(s.skiAsym||0)<-.02;
    const recoverRate=mix(1.35,2.85,1-smooth(.18,.95,Math.abs(error)))*(countering?2.8:1)*(1-preparing*.4);
    const asymTarget=clamp(crossTorque*.65*(countering?.25:1),-1,1)*(1-preparing*.75);
    let nextAsym=mix(s.skiAsym||0,asymTarget,-Math.expm1(-dt*recoverRate));
    if(Math.abs(rollCmd)>.03) {
      s.lateralControl=(s.lateralControl||0)+Math.abs(rollCmd)*dt;
      nextAsym+=rollCmd*(countering?2.2:1.65)*dt*(1-preparing*.65);
    }
    s.skiAsym=clamp(nextAsym,-1,1);
    s.maxAsym=Math.max(s.maxAsym||0,Math.abs(s.skiAsym));
    s.asymError=(s.asymError||0)+Math.abs(s.skiAsym)*postureWeight*(1-preparing)*dt;
    const asymLift=1-.046*s.skiAsym*s.skiAsym*skiWeight;
    // Air cushion near the steep slope fades on the flatter landing zone beyond HS;
    // opening the body cleanly right before touchdown brakes vertical closing speed.
    const airAbove=Math.max(0,s.y-terrain(s.x));
    const overHS=Math.max(0,distanceAtX(s.x)/activeHill.hs-.96);
    const cushionFade=1-smooth(0,.10,overHS);
    const overHSDamp=1-smooth(.01,.11,overHS)*mix(.19,.06,hillAirScale);
    const groundEffect=1+.026*smooth(.45,.95,age)*(1-preparing)*cushionFade*
      Math.exp(-airAbove/(1.55*Math.sqrt(hillScale)));
    const flare=preparing*smooth(.05,.38,(s.pitch-idealFlightPitch)/14)*smooth(.04,.52,s.landCountdown??Infinity);
    const density=airDensityFactor(conditions);
    const sideDrag=1+(.018*Math.min(2.5,Math.abs(s.windSide))+.028*Math.abs(s.skiAsym))*skiWeight;
    const liftCorrection=.44*9.81*(1-flightSpeedScale**2)*(s.vx*s.vx+s.vy*s.vy)/(inrunSpeed*.966)**2;
    const lift=((.00555+.0019*(1-Math.exp(-age*.53/Math.sqrt(hillScale))))/hillScale*airspeed**2+
      liftCorrection)*(.32+.68*setting)*mix(1,skis.lift,skiWeight)*postureLift*asymLift*transitionLift*overHSDamp*mix(1,.58+.22*flare,preparing)*groundEffect*density;
    const drag=.00125/hillScale*airspeed**2*(1+Math.min(2,postureLoss))*mix(1,skis.drag,skiWeight)*postureDrag*transitionDrag*mix(1,1.36+.26*flare,preparing)*density*sideDrag;
    s.vx+=(-drag*ax-lift*ay)/airspeed*dt;
    s.vy+=(-9.81+(lift*ax-drag*ay)/airspeed+flare*1.45*smooth(2,9,-s.vy))*dt;
    s.vz+=(lateralAcceleration(s.windSide,s.vz,age)+(s.skiAsym*.19+rollCmd*.52*(countering?1.2:.65))*skiWeight*(1-preparing*.7))*dt;
    const previousX=s.x,previousZ=s.z,previousGap=s.y-terrain(s.x);
    s.x+=s.vx*dt;
    s.y+=s.vy*dt;
    s.z+=s.vz*dt;
    s.yaw=Math.atan2(s.vz,s.vx)*.73+s.skiAsym*.055*skiWeight;
    s.v=Math.hypot(s.vx,s.vy,s.vz);
    const clearance=s.y-terrain(s.x);
    s.maxClearance=Math.max(s.maxClearance,clearance);
    const closing=-(s.vy-slope(terrain,s.x)*s.vx);
    const closingAcceleration=clamp((closing-(s.lastClosing??closing))/dt,-15,25);
    s.lastClosing=closing;
    const contactSpeedSquared=closing*closing+2*closingAcceleration*Math.max(0,clearance);
    s.landCountdown=closing>1&&contactSpeedSquared>=0
      ?2*Math.max(0,clearance)/(closing+Math.sqrt(contactSpeedSquared)):Infinity;
    if(clearance<=0) {
      if($('takeoff-result').hidden) showTakeoff();
      const contact=clamp(previousGap/(previousGap-clearance),0,1);
      s.x=mix(previousX,s.x,contact);
      s.z=mix(previousZ,s.z,contact);
      s.y=terrain(s.x);
      s.distance=Math.round(distanceAtX(s.x)*2)/2;
      const contactTime=s.tick-dt*(1-contact);
      const lead=s.landingTime===null?null:contactTime-s.landingTime;
      s.landingImpact=Math.max(0,closing);
      s.touchdownAngle=Math.atan(slope(terrain,s.x));
      s.contactPitchError=Math.abs(s.pitch-balance.center);
      const snow=snowPhysics(conditions,activeHill);
      const landing=resolveLanding(lead,s.landingStyle,normalLandingSpeed(s),s.contactPitchError,
        distanceAtX(s.x)/activeHill.hs-1,s.vz,snow);
      s.landingReason=landing.reason;
      s.landingLead=lead;
      s.landingQuality=landing.quality;
      s.landing=landing.outcome;
      const fall=s.landing==='Upadek';
      const isBest=isHillRecord(s);
      s.recordBroken=isBest;
      s.crowdRecord=isBest||isCareerHillRecord(s);
      if(isBest) {
        const entry=saveLocalHillRecord(activeHill,s.distance,recording?.athlete||currentJumper());
        best=entry.distance;
        $('best').textContent=`${num(best)} m`;
        $('menu-hill-record').textContent=`Rekord ${num(best)} m`;
        updateRecordLine();
        submitGlobalRecord(activeHill,entry);
      } else if(!fall&&!onlineJump&&!careerAttempt&&s.distance>0) {
        const currentGlobal=globalRecords[activeHill.id];
        if(currentGlobal&&s.distance>currentGlobal.distance) {
          submitGlobalRecord(activeHill,saveLocalHillRecord(activeHill,s.distance,recording?.athlete||currentJumper()));
        }
      }
      s.distancePoints=distancePoints(activeHill,s.distance);
      s.flightLength=age;
      s.touchdownPose=airPose({...s,tick:contactTime,landCountdown:0},recording?.athlete?.technique);
      s.touchdownX=s.x;
      s.touchdownZ=s.z;
      s.touchdownYaw=s.yaw;
      s.touchdownSpeed=s.v;
      if(Number.isFinite(s.windTarget?.leader)) s.audiencePoints=totalJumpPoints(s.distancePoints,
        judgeJump(s).points,windCompensation(activeHill,(s.flightWind||0)/Math.max(.01,age)),s.gatePoints);
      s.touchdownVZ=s.vz;
      if(fall){
        s.touchdownVx=s.vx;
        s.fallSide=Math.sign(s.vz)|| (Math.floor(s.distance)%2?1:-1);
        s.fallKind=classifyFall(s.pitch-balance.center,s.vz,s.landingReason);
      }
      if(!fall) s.runout=runoutPlan();
      s.outStart=s.tick;
      setPhase('outrun');
      s.hsCelebration=!fall&&(s.crowdRecord||s.distance>=activeHill.hs);
      if(s.crowdRecord) {
        s.nightCelebration=conditions.day==='night';
        showRecordNotice(s);
      }
    }
  } else if(s.state==='outrun') {
    const age=s.tick-s.outStart;
    const stop=runoutEnd-2.25,remaining=Math.max(0,stop-s.x);
    if(s.landing==='Upadek') {
      Object.assign(s,fallSlide(s,age));
    } else {
      const gradient=slope(terrain,s.x);
      const sp=snowPhysics(conditions,activeHill);
      const coast=-9.81*gradient/(1+gradient*gradient)-sp.runoutDrag-.0016*s.v*s.v;
      s.v=Math.min(Math.max(4,s.v+coast*dt),Math.sqrt(2*6.8*remaining));
      s.x=Math.min(stop,s.x+s.v*dt);
      s.y=terrain(s.x);
      if(s.x>=stop-.025) {s.x=stop;s.v=0;}
      if(s.runout) steerRunout(dt,age,remaining);
      else s.z+=s.touchdownVZ*Math.exp(-age*5)*dt;
    }
    if(age>.95&&s.v===0) finish();
  }
  if(recording) recordFrame();
}
function judgeJump(actor) {
  const stability=actor.flightError/Math.max(actor.flightLength,.01);
  const asymPenalty=clamp((actor.asymError||0)/Math.max(actor.flightLength,.01)*.95,0,1.25);
  const landingDeduction=actor.landing==='Upadek'?10.5:actor.landing==='Telemark'?
    mix(2.35,.55,actor.landingQuality??1):actor.landing==='Podparcie'?5.5:2.55;
  const base=20-landingDeduction-stability*2.9-asymPenalty-clamp((normalLandingSpeed(actor)-5)*.16,0,1.8);
  const offsets=[.35,.05,-.55,-.15,.65];
  const marks=judgePanel.map((code,i)=>({code,score:Math.round(2*clamp(base+offsets[i],0,20))/2,excluded:false}));
  return trimmedJudgeMarks(marks);
}
function trimmedJudgeMarks(marks) {
  const ranked=[...marks].sort((a,b)=>a.score-b.score);
  ranked[0].excluded=true;
  ranked.at(-1).excluded=true;
  const points=marks.reduce((sum,mark)=>sum+(mark.excluded?0:mark.score),0);
  return {marks,points};
}
function jumpScoreDescription(actor,official) {
  const distance=`Dystans ${num(actor.distancePoints)} pkt`;
  const style=`styl ${num(actor.stylePoints)} pkt`;
  const wind=official?`wiatr ${actor.windPoints>0?'+':''}${num(actor.windPoints)} pkt`:'trening bez kompensacji';
  const gate=official&&actor.gatePoints?`belka ${actor.gate} (${actor.gatePoints>0?'+':''}${num(actor.gatePoints)} pkt)`:'';
  return [distance,style,wind,gate].filter(Boolean).join(' · ');
}
function isHillRecord(actor) {
  return !onlineJump&&!careerAttempt&&actor.landing!=='Upadek'&&actor.distance>best;
}
function isCareerHillRecord(actor) {
  return actor.landing!=='Upadek'&&actor.distance>(careerAttempt?.hillBest?.()??Infinity);
}
function celebratesLanding(actor) {
  return actor.landing!=='Upadek'&&(actor.crowdRecord||actor.distance>=activeHill.hs);
}
const landingCelebrationEnd=2.32;
function showFinalResult(element,actor,officialRows=null) {
  const field=actor.finalField;
  element.hidden=!field||Boolean(careerAttempt&&!officialRows&&field.remaining);
  if(element.hidden) return;
  const {previous,startPlace}=field;
  const total=tenth(previous+actor.points);
  const rivals=officialRows?officialRows.filter(row=>row.jumps&&row.bib!==competition.active.bib):field.rivals;
  const remaining=officialRows?0:field.remaining;
  const leader=rivals[0],margin=leader?tenth(total-leader.points):null;
  const place=1+rivals.filter(row=>row.points>total).length;
  const rank=startPlace&&startPlace!==place?`Z ${startPlace}. na ${place}. miejsce`:`${place}. miejsce`;
  const result=margin===null?'Jesteś na prowadzeniu':margin>0?
    `${remaining?'Obejmujesz prowadzenie':'Wygrywasz'} o ${num(margin)} pkt`:
    margin===0?'Remis na prowadzeniu':`${num(-margin)} pkt do lidera`;
  const pending=remaining===1?'Został 1 skok':remaining>1?`Skoki do końca: ${remaining}`:'';
  element.textContent=[result,rank,pending].filter(Boolean).join(' · ');
}
function storeTracks(lines) {
  if(!lines.some(line=>line.length>1))return;
  snowRuns.push(lines);
  if(snowRuns.length>18)snowRuns.shift();
  return lines;
}
// Accumulate the permanent snow imprint during braking. Computing every pose
// when the score appears would put the entire runout on one animation frame.
function recordTrackSample(frame) {
  const lines=recording.pendingTracks??=[[],[]];
  const x=frame.x,prev=lines[0].at(-1)?.[0]??-Infinity;
  if(x-prev<.47)return;
  if(frame.landing==='Upadek') {
    lines[0].push([x,frame.z,.76]);
    const side=frame.fallSide??1;
    const detached=looseFallSki(frame,side);
    if(detached) {
      const ski=detached.point(binding[0],.020,0);
      lines[1].push([ski[0],ski[2],.12]);
    }
  } else {
    const bands=skiContactBands(frame,traceSkiPaths(frame),0,1);
    bands.forEach(([a,b],i)=>lines[i].push([x,frame.z+(a+b)*.5,b-a]));
  }
}
function archiveTracks(actor) {
  if(!recording?.pendingTracks||recording.tracks||actor.outStart===undefined)return;
  recording.tracks=storeTracks(recording.pendingTracks);
  delete recording.pendingTracks;
}
function archiveOpponent(row) {
  const x0=xAtDistance(row.distance);
  if(!x0||!Number.isFinite(row.takeoffSpeed))return;
  const offset=Math.sin(row.bib*7.1+row.distance)*.53*hillWidth;
  const length=Math.min(runoutEnd-x0-2,row.takeoffSpeed*(row.fall?.46:1/1.5));
  const lines=[[],[]];
  for(let i=0;i<=24;i++) {
    const t=i/24,x=x0+length*t,load=smooth(.57,1,t);
    if(row.fall) {
      const side=row.bib%2?1:-1;
      lines[0].push([x,0,.7]);
      if(t>=.18)lines[1].push([x,side*(.32+1.15*(t-.18)),.12]);
    } else for(const side of [-1,1]) lines[(side+1)/2].push([x,offset*t*t+side*(.14+.16*load),.10+.47*load]);
  }
  storeTracks(lines);
}
function jumpHint(jump) {
  const parallel=jump.landingStyle==='both';
  const sp=snowPhysics(conditions,activeHill);
  switch(jump.landingReason) {
    case 'missing': return 'Brak próby lądowania';
    case 'early': return parallel?'Ląduj później':'Za wczesny telemark';
    case 'late': return parallel?'Ląduj wcześniej':'Spóźniony telemark';
    case 'pitch': return sp.hardness<.4?'Miękki śnieg złapał dzioby nart — mniej pochylenia przy lądowaniu':'Za duże odchylenie tułowia';
    case 'impact': return sp.hardness>=.76?'Twarde lądowanie na zlodowaciałym zeskoku':'Twarde lądowanie';
  }
  if(jump.takeoffLead===undefined)return 'Brak wybicia';
  if(jump.takeoffPower===.5)return 'Wybij LPM + PPM';
  if(jump.takeoffLead<0)return 'Wybij wcześniej';
  if(jump.takeoffLead>perfectTakeoffWindow)return 'Wybij później';
  if((jump.transitionDive||0)>1.4)return 'Za szybkie nurkowanie za progiem';
  if((jump.transitionStall||0)>1.9)return 'Szybciej nakryj narty za progiem';
  if((jump.asymError||0)/Math.max(jump.flightLength||1,.1)>.26)return 'Skontruj uciekającą nartę (Q/E lub mysz w bok)';
  const high=jump.highTime||0,low=jump.lowTime||0;
  if(Math.max(high,low)>.55)return high>low?'Pochyl nieco tułów':'Unieś nieco tułów';
  if((jump.transitionLock||0)>=.78)return 'Świetne nakrycie nart za progiem';
  if(jump.windTime>.8)return 'Dobra pozycja pod wiatr';
  return 'Wybicie w punkt';
}
// Coach feedback only. Never feed these percentages into physics or scoring.
function jumpQuality(jump) {
  const percent=value=>Math.round(100*clamp(value,0,1));
  const grade=(loss,time)=>time>0?percent(1-loss/time):null;
  const parallel=jump.landingStyle==='both';
  const impact=smooth(7,parallel?15:14,normalLandingSpeed(jump));
  const tilt=smooth(3,parallel?15:11,jump.contactPitchError??0);
  return [
    grade(jump.edgeLoss,jump.edgeExposure),
    timingPercent(jump),
    grade(jump.trimLoss,jump.trimDuration),
    jump.landingQuality==null?null:percent(jump.landingQuality*(1-.25*impact-.2*tilt))
  ];
}
function renderJumpQuality(jump) {
  const scores=jumpQuality(jump);
  const tone=n=>n==null?'unknown':n>=90?'great':n>=75?'good':n>=50?'fair':'poor';
  $('jump-quality').innerHTML=['Najazd','Wybicie','Lot','Lądowanie'].map((name,i)=>{
    const score=scores[i];
    return `<div class="${tone(score)}">${name}<b>${score==null?'—':score+'%'}</b><i aria-hidden="true" style="--value:${score??0}%"></i></div>`;
  }).join('');
  let hint=jumpHint(jump),detail='',phase=1;
  if(jump.landingReason) phase=3;
  else if(jump.takeoffPower===1&&jump.takeoffLead!=null) {
    if(jump.takeoffLead<0||jump.takeoffLead>perfectTakeoffWindow) {
      const ms=Math.round(Math.abs(jump.takeoffLead)*1000);
      detail=ms?` · ${ms} ms ${jump.takeoffLead<0?'po krawędzi':'przed krawędzią'}`:'';
    } else if((jump.highTime||0)>.55||(jump.lowTime||0)>.55) phase=2;
    else if(scores[0]!=null&&scores[0]<90) {
      phase=0;hint='Utrzymaj znacznik w zielonej strefie na rozbiegu';
    } else if(scores[2]!=null&&scores[2]<75) {
      phase=2;
      hint=Math.abs(jump.trimBias)<jump.trimLoss*.5?'Koryguj pozycję w locie mniejszymi ruchami':
        jump.trimBias>0?'W locie pochyl nieco tułów':'W locie unieś nieco tułów';
    }
  }
  $('takeoff-hint').textContent=hint;
  $('quality-detail').textContent=detail;
  $('jump-advice').dataset.tone=tone(scores[phase]);
}
function finish() {
  archiveTracks(s);
  const training=onlineJump?onlineJump.round===0:competition?competition.stage==='trial':true;
  const canWalk=s.state==='outrun';
  s.state='result';
  broadcastMode('result');
  const {marks,points}=judgeJump(s);
  s.judgeMarks=marks;
  s.stylePoints=points;
  const official=onlineJump?onlineJump.round>0:competition&&competition.stage!=='trial';
  s.windPoints=official?windCompensation(activeHill,(s.flightWind||0)/Math.max(s.flightLength,.01)):0;
  if(!official||onlineJump)s.gatePoints=0;
  s.points=totalJumpPoints(s.distancePoints,points,s.windPoints,s.gatePoints);
  const isBest=Boolean(s.recordBroken)||isHillRecord(s);
  if(isHillRecord(s)) {
    best=s.distance;
    remember('podmuch-record-'+activeHill.id,best);
    $('best').textContent=`${num(best)} m`;
    $('menu-hill-record').textContent=`Rekord ${num(best)} m`;
    updateRecordLine();
  }
  $('landing').textContent=isBest||s.crowdRecord?`${s.landing} · rekord osobisty`:s.landing;
  $('distance').textContent=`${num(s.distance)} m`;
  $('points').textContent=num(s.points);
  $('result-speed').textContent=takeoffSpeedLabel(s.takeoffSpeed);
  renderJumpQuality(s);
  $('timing').textContent=`${timingPercent()}%`;
  showAthlete('result',recording?.athlete||currentJumper());
  $('style-points').textContent=`${num(s.stylePoints)} pkt`;
  $('score-breakdown').hidden=false;
  $('score-breakdown').textContent=jumpScoreDescription(s,official);
  $('judges').innerHTML=marks.map(({code,score,excluded})=>
    `<li class="tv-judge${excluded?' excluded':''}" aria-label="${countries[code]}, ${num(score)}${excluded?', odrzucona':''}">
      <span class="flag" data-flag="${code}" aria-hidden="true"></span><small>${code}</small><strong>${num(score)}</strong></li>`).join('');
  $('feedback').textContent=s.takeoffLead===undefined?'Brak wybicia. Kliknij na końcu progu.':
    (s.takeoffLead<0?`Wybicie ${Math.round(-s.takeoffLead*1000)} ms po krawędzi.`:
      s.takeoffLead>perfectTakeoffWindow?'Wybicie za wcześnie.':`${currentJumper().name} · wybicie w punkt.`)+
    (s.takeoffPower===.5?' Połowa siły. Wciśnij LPM i PPM razem.':'');
  if(s.landing==='Podparcie'||s.landing==='Upadek') {
    const reaction={missing:'Brak reakcji przed kontaktem. Naciśnij przycisk lądowania przed dotknięciem śniegu.',early:'Za wczesne lądowanie.',
      late:'Za późne lądowanie.',pitch:'Za duże odchylenie tułowia.',impact:'Zbyt mocny kontakt ze śniegiem.'};
    $('feedback').textContent+=' '+reaction[s.landingReason];
  }
  $('hud').hidden=true;
  $('takeoff-result').hidden=true;
  $('touch').hidden=true;
  $('watch-replay').hidden=!recording;
  $('watch-record-replay').hidden=!(isBest&&recording&&recordReplayClips(recording.frames));
  $('result').hidden=false;
  updateEventScreens(s);
  updateCompetitionResult(s);
  paintLocalResultStandings();
  showFinalResult($('final-result'),s,competition?.events[competition.index].result);
  if(careerAttempt) settleCareerAttempt();
  if(onlineJump) {
    $('again-label').textContent='Wróć do pokoju';
    $('return-menu').textContent='Pokój online';
    const actor=s,round=onlineJump.round;
    roomGame.finish({distance:s.distance,points:s.points,landing:s.landing,stylePoints:s.stylePoints,takeoffSpeed:s.takeoffSpeed},s,recording?.frames??[],
      (rows,active)=>{
        if(s===actor&&onlineJump){
          onlineJump.active=active;
          onlineJump.board=rows;
        }
        if(s===actor) paintResultStandings(rows,active,`${round}. seria`);
      });
  }
  if(canWalk) {
    const event=competition?.events[competition.index];
    const table=competition?.stage==='first'?event?.first:competition?.stage==='final'?event?.result:null;
    const leader=training||table?.some(row=>row.bib===competition.active.bib&&row.place===1);
    afterJump=exitSequence(s,Boolean(leader),training);
    afterJump.record=isBest;
  }
  if(phoneResultActive)setResultsFolded(false);
}
const walkCycleDistance=1.24,stepSeconds=60/110;
const releaseTimes=[.78,1.67],releaseDuration=.36,walkStart=2.94;
const turnDelta=(from,to)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));
const between=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
// A walk is a schedule of world-space foot contacts. Only the swinging boot can move.
function exitSequence(actor,leader,trainingPodium=false) {
  const venue=resultsVenue(),{x,y,z,prop}=venue;
  const path=[[actor.x,actor.y,actor.z]];
  const recovery=actor.landing==='Upadek'?1.36:0;
  if(recovery)for(let next=actor.x+3;next<x+.52*prop;next+=3)path.push([next,terrain(next),actor.z]);
  path.push([x+.48*prop,y,z-4.1*prop],[x,y,z-.98*prop],[x,y-.025,z+.98*prop],
    [x,y-.09,z+2.35*prop]);
  const stairs=[];
  if(leader){
    const podium=trainingPodium?leaderPodium(venue):{x:x+3.2*prop,y:y-.13,z:z+8.1*prop};
    const end=trainingPodium?-.87:-1.01;
    path.push([podium.x,podium.y,podium.z+(end-1.09)*prop]);
    if(trainingPodium)path.splice(-1,0,[x-2.6*prop,y-.11,z+2.83*prop]);
    stairs.push([podium.x,podium.y+.21*prop,podium.z+(trainingPodium?-1.57:-1.82)*prop],
      [podium.x,podium.y+(trainingPodium?.45:.52)*prop,podium.z+end*prop]);
  } else {
    const spot=pressPosition();
    path.push([spot.x,y-.09,z+3.68*prop],[spot.x,spot.y,spot.z]);
  }
  let length=0;
  const ends=path.slice(1).map((p,i)=>length+=Math.hypot(p[0]-path[i][0],p[2]-path[i][2]));
  const seq={time:0,path,ends,length,leader,trainingPodium,recovery,gate:resultsGate(venue),
    footprints:[],nextFootstep:1,steps:[]};
  const add=(point,heading,interval,stage='walk')=>{
    const i=seq.steps.length,previous=seq.steps.at(-1),side=i%2?-1:1;
    const spread=i===0?.139:stage==='turn'?.115:.126;
    const position=[point[0]-Math.sin(heading)*side*spread,point[1],point[2]+Math.cos(heading)*side*spread];
    seq.steps.push({point,heading,position,stage,side,time:(previous?.time??0)+interval});
  };
  add(path[0],actor.yaw,0);
  const initial=exitStepPosition(seq,0).heading;
  const swivel=turnDelta(actor.yaw,initial);
  const pivots=Math.ceil(Math.abs(swivel)/.76);
  for(let i=1;i<=pivots;i++)add(path[0],actor.yaw+swivel*i/pivots,.39,'turn');
  for(let d=0;d<length-.001;) {
    const {centre,heading}=exitStepPosition(seq,d);
    const bend=Math.abs(turnDelta(heading,exitStepPosition(seq,d+.65).heading));
    const narrow=Math.abs(centre[2]-seq.gate.z)<1.65;
    let stride=mix(.62,.365,Math.max(narrow?.84:0,smooth(.06,.68,bend),1-smooth(0,.64,d)));
    if(length-d>stride&&length-d<stride*1.65)stride=(length-d)*.5;
    d=Math.min(length,d+stride);
    const next=exitStepPosition(seq,d);
    // Ease into the faster cadence and slow down before the final turn.
    const pace=smooth(0,1.6,d)*(1-smooth(length-1.6,length,d));
    const rhythm=1+.035*Math.sin(d*1.65)+.016*Math.sin(d*3.1);
    const interval=stepSeconds*rhythm/(1+.10*pace)+.038*Math.min(1,bend);
    add(next.centre,next.heading,interval);
  }
  if(leader){
    const approach=seq.steps.at(-1);
    const swing=turnDelta(approach.heading,Math.PI/2);
    const count=Math.ceil(Math.abs(swing)/.72);
    for(let i=1;i<=count;i++)add(approach.point,approach.heading+swing*i/count,.37,'turn');
    add(approach.point,Math.PI/2,.32,'turn');
    for(const step of stairs){
      add(step,Math.PI/2,.60,'step');
      add(step,Math.PI/2,.45,'join');
    }
    for(let i=1;i<=5;i++)add(stairs[1],Math.PI/2-i*Math.PI/5,.34,'turn');
    add(stairs[1],-Math.PI/2,.32,'turn');
  } else {
    const stop=seq.steps.at(-1),swing=turnDelta(stop.heading,pressYaw);
    const turns=Math.ceil(Math.abs(swing)/.72);
    for(let i=1;i<=turns;i++)add(stop.point,stop.heading+swing*i/turns,.34,'turn');
    add(stop.point,pressYaw,.38,'join');
  }
  seq.duration=recovery+walkStart+seq.steps.at(-1).time+.63;
  matchExitMotion(seq.steps);
  return seq;
}
function exitPosition(seq,distance) {
  const at=clamp(distance,0,seq.length);
  const i=seq.ends.findIndex(end=>end>=at);
  const begin=seq.ends[i-1]||0;
  return between(seq.path[i],seq.path[i+1],(at-begin)/(seq.ends[i]-begin||1));
}
function exitStepPosition(seq,distance) {
  const centre=exitPosition(seq,distance);
  const trail=exitPosition(seq,distance-.49),ahead=exitPosition(seq,distance+.49);
  const corner=.77*smooth(.06,.65,distance)*(1-smooth(seq.length-.72,seq.length,distance));
  for(const i of [0,2])centre[i]=mix(centre[i],(trail[i]+ahead[i])*.5,corner);
  return {centre,heading:Math.atan2(ahead[2]-trail[2],ahead[0]-trail[0])};
}
// Periodic samples from Standard Walk, interpolated with continuous velocity at heel strike.
const walkBody=[
  [.002,-.018,.012,.09],[.020,-.002,.023,.05],[.019,.019,.024,-.03],[.017,-.004,.023,-.07],
  [-.005,-.017,.003,-.10],[-.019,-.001,-.008,-.05],[-.021,.017,-.011,.01],[-.016,-.004,-.002,.04]
];
function walkSample(phase,amount) {
  const at=(phase%1)*walkBody.length,i=Math.floor(at),u=at-i;
  return walkBody[i].map((b,j)=>{
    const a=walkBody[(i+7)%8][j],c=walkBody[(i+1)%8][j],d=walkBody[(i+2)%8][j];
    return amount*(b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a))));
  });
}
// Retarget the captured gait into a small bank of contact-aligned half steps.
// The contact schedule remains authoritative for both boot IK and footprints.
function stepMotion(clip,phase) {
  const [hip,bob,chest,twist]=walkSample(phase+clip.offset+1,1);
  const weight=Math.cos(phase*2*Math.PI);
  return [hip*clip.sway,bob*clip.bounce,chest*clip.sway+clip.turn*.025,
    twist*clip.swing+clip.turn*.14,weight*clip.swing,clip.lean];
}
const stepClips=[
  {stride:.62,turn:0,rise:0,sway:1,bounce:1,swing:1,lean:0},
  {stride:.39,turn:0,rise:0,sway:.88,bounce:.68,swing:.62,lean:.008},
  {stride:0,turn:0,rise:0,sway:.65,bounce:.34,swing:.23,lean:0},
  {stride:.55,turn:0,rise:.24,sway:1.26,bounce:.52,swing:.46,lean:.067},
  ...[-.63,.63].flatMap(turn=>[
    {stride:.02,turn,rise:0,sway:1.16,bounce:.39,swing:.33,lean:.007},
    {stride:.38,turn,rise:0,sway:1.11,bounce:.74,swing:.66,lean:.022}
  ])
].flatMap(clip=>[-.038,0,.038].map(offset=>({...clip,offset})));
function matchExitMotion(steps) {
  // Search once per foot contact. Compare the outgoing body pose and velocity
  // with the next clip, plus the next two world-space targets on the route.
  const poseScale=[.03,.026,.038,.16,1,.08];
  const motionAt=(clip,phase)=>{
    const pose=stepMotion(clip,phase);
    const past=stepMotion(clip,phase-.035);
    return {pose,velocity:subtract(pose,past)};
  };
  const candidates=[0,.5].map(phase=>stepClips.map(clip=>({clip,...motionAt(clip,phase)})));
  for(let i=0;i<steps.length;i++){
    const current=steps[i],next=steps[i+1]??current,future=steps[i+2]??next;
    const travel=subtract(next.point,current.point);
    const stride=Math.hypot(travel[0],travel[2]);
    const turn=turnDelta(current.heading,next.heading);
    const upcoming=turnDelta(next.heading,future.heading);
    const outgoing=i?motionAt(steps[i-1].motion,(i%2)*.5):null;
    let best=Infinity;
    for(const {clip,pose,velocity} of candidates[i%2]){
      let cost=((clip.stride-stride)/.23)**2+((clip.rise-travel[1])/.09)**2+
        ((clip.turn-turn)/.44)**2+.35*((clip.turn-upcoming)/.55)**2+18*clip.offset**2;
      if(outgoing)for(let k=0;k<pose.length;k++){
        cost+=.42*((pose[k]-outgoing.pose[k])/poseScale[k])**2+
          2*((velocity[k]-outgoing.velocity[k])/poseScale[k])**2;
      }
      if(cost<best){best=cost;current.motion=clip;}
    }
  }
}
function matchedWalk(actor,phase) {
  const index=Math.floor(phase*2),steps=actor.walkPath.steps;
  const current=steps[index].motion,previous=steps[index-1]?.motion??current;
  const blend=smooth(0,.52,phase*2-index);
  const pose=stepMotion(current,phase);
  const from=blend===1?pose:stepMotion(previous,phase);
  return between(from,pose,blend).map(v=>v*actor.gaitAmount);
}
function walkFoot(actor,side) {
  const {steps}=actor.walkPath;
  const half=actor.gait*2/walkCycleDistance;
  const n=Math.floor(half+1e-8),i=n-(steps[n].side===side?0:1);
  const first=steps[0];
  const from=i>=0?steps[i]:{position:subtract(first.point,subtract(first.position,first.point)),heading:first.heading};
  const to=steps[i+2]??from;
  const phase=(half-i)*.5;
  const swing=clamp((phase-.565)/.435,0,1);
  const rise=Math.max(0,to.position[1]-from.position[1]);
  const travel=smooth(rise>.10?.23:0,1,swing);
  const heading=from.heading+turnDelta(from.heading,to.heading)*travel;
  const [x,,z]=between(from.position,to.position,travel);
  const y=mix(from.position[1],to.position[1],smooth(0,rise>.10?.60:1,swing));
  const dx=x-actor.x,dz=z-actor.z,cy=Math.cos(actor.yaw),sy=Math.sin(actor.yaw);
  const lift=(.061+.059*smooth(.05,.2,rise))*Math.sin(Math.PI*swing)**2*(1+.28*Math.cos(Math.PI*swing));
  const yaw=heading-actor.yaw,cx=Math.cos(yaw),sz=Math.sin(yaw);
  const pitch=actor.gaitAmount*(.15*(1-smooth(0,.13,phase))-.34*smooth(.34,.59,phase)*(1-smooth(.59,.87,phase))+.15*smooth(.81,1,phase));
  const cp=Math.cos(pitch),sp=Math.sin(pitch),pivot=pitch<0?.195:-.065,sole=.118;
  const shift=pivot*(1-cp)-sole*sp;
  const ankle=[dx*cy+dz*sy+shift*cx,y-actor.y+sole*cp-pivot*sp+lift,-dx*sy+dz*cy+shift*sz];
  const release=releaseTimes[side<0?0:1];
  const stepOff=actor.fallKind?1:clamp((actor.releaseAge-release)/releaseDuration,0,1);
  ankle[1]+=.083*Math.sin(stepOff*Math.PI);
  const toe=[ankle[0]+.237*cp*cx,ankle[1]+.237*sp,ankle[2]+.237*cp*sz];
  return {ankle,toe,lift,loose:smooth(0,1,stepOff)};
}
function exitActor(actor,sequence,time=sequence.time) {
  const {steps,gate}=sequence,releaseAge=time-sequence.recovery;
  const walking=Math.max(0,releaseAge-walkStart);
  let i=0;
  while(i+1<steps.length&&walking>=steps[i+1].time)i++;
  const prev=steps[Math.max(0,i-1)],a=steps[i],b=steps[i+1]||a,next=steps[i+2]||b;
  const u=clamp((walking-a.time)/(b.time-a.time||1),0,1);
  const progress=Math.min(steps.length-1,i+u);
  const move=mix(u,smooth(0,1,u),a.stage==='walk'&&b.stage==='walk'?.018:.38);
  const centre=between(between(prev.point,a.point,.5),between(a.point,b.point,.5),move);
  // Weight stays on the lower leg until the first boot has settled on the step.
  if(b.stage==='step')centre[1]=a.point[1];
  if(a.stage==='step')centre[1]=mix(prev.point[1],a.point[1],smooth(0,.79,u));
  const yaw=a.heading+turnDelta(a.heading,b.heading)*move;
  const lookAhead=b.heading+turnDelta(b.heading,next.heading)*smooth(0,1,u);
  const lookTurn=clamp(turnDelta(yaw,lookAhead)*.56,-.52,.52);
  const gateNear=1-smooth(1.7,3.05,Math.abs(centre[2]-gate.z));
  const gaitAmount=smooth(0,.73,progress)*(1-smooth(steps.length-2,steps.length-1,progress));
  const atStage=sequence.leader?smooth(steps.length-14,steps.length-10,progress):0;
  return {...actor,x:centre[0],y:centre[1],z:centre[2],yaw,brake:0,tick:actor.tick+time,
    exitAge:time,releaseAge,gait:progress*walkCycleDistance*.5,gaitAmount,walkPath:sequence,lookTurn,
    gateNear,atStage,onPodium:sequence.leader&&progress>=steps.length-7,trainingPodium:sequence.trainingPodium,
    hidden:false,atPress:!sequence.leader&&time>=sequence.duration};
}
function updateFootprints(actor,sequence) {
  const step=actor.gait*2/walkCycleDistance;
  while(sequence.nextFootstep<=step){
    const {position:[x,y,z],heading,stage}=sequence.steps[sequence.nextFootstep++];
    if(stage!=='walk')continue;
    const cos=Math.cos(heading),sin=Math.sin(heading);
    const marker=(forward,lateral)=>[x+cos*forward-sin*lateral,y+.016,z+sin*forward+cos*lateral];
    face([marker(.15,.040),marker(.18,0),marker(.15,-.040),marker(-.13,-.044),
      marker(-.17,-.020),marker(-.17,.020),marker(-.13,.044)],'#a4baca',sequence.footprints);
  }
}
function bindingClick(index) {
  const context=flightAudio?.context;
  if(!controls.sound||document.hidden||context?.state!=='running')return;
  const now=context.currentTime;
  for(const [delay,hz,level] of [[0,2140,.055],[.021,690,.036]]){
    const click=context.createOscillator(),gain=context.createGain(),start=now+delay;
    click.type='triangle';
    click.frequency.setValueAtTime(hz*(index?.94:1),start);
    click.frequency.exponentialRampToValueAtTime(hz*.4,start+.036);
    gain.gain.setValueAtTime(level,start);
    gain.gain.exponentialRampToValueAtTime(.0001,start+.052);
    click.connect(gain);gain.connect(flightAudio.arena?.athlete??context.destination);
    click.start(start);click.stop(start+.056);
  }
}
const rivalNames=[
  ['AUT',['Markus Auer','Daniel Leitner','Lukas Moser','Florian Egger','Sebastian Pichler','David Koller','Martin Hofer']],
  ['NOR',['Erik Solheim','Magnus Hauge','Jon Bakken','Emil Strand','Oskar Nilsen','Sindre Berg','Tobias Vik']],
  ['SLO',['Jan Dolenc','Luka Zupan','Tilen Novak','Nejc Kranjc','Rok Vidmar','Anze Kos','Ziga Jelen']],
  ['GER',['Felix Hartmann','Lukas Bauer','Jonas Wolf','Tobias Keller','Emil Neumann','Paul Fischer','Max Weber']],
  ['SUI',['Noah Meier','Luca Schmid','David Keller','Simon Huber','Jan Wyss','Nico Gerber','Fabian Baumann']],
  ['FRA',['Louis Perrin','Hugo Faure','Jules Simon','Theo Robert','Leo Laurent','Maxime Blanc','Arthur Roy']],
  ['ITA',['Luca Riva','Marco Costa','Matteo Serra','Paolo Ricci','Davide Neri','Andrea Gallo','Fabio Greco']],
  ['POL',['Piotr Lis','Adam Leśniak','Jakub Zawada','Kacper Gajda','Oskar Mazur','Marek Sowa']]
];
const careerRivals={
  // FIS Cup, Einsiedeln, 13 September 2026 (FIS race 7761).
  fisCup:[
    ['USA','Henry Loher'],['GER','Yann Kullmann'],['SUI','Yanick Wasser'],['AUT','Johannes Pölz'],['AUT','Jakob Steinberger'],
    ['JPN','Ryōta Yamamoto'],['SUI','Marius Sieber'],['SLO','Gorazd Završnik'],['AUT','Hannes Landerer'],['CHN','Song Qiwu'],
    ['POL','Mateusz Mysza'],['AUT','Maximilian Steiner'],['AUT','Janni Reisenauer'],['AUT','Clemens Vinatzer'],['JPN','Atsushi Narita'],
    ['POL','Marcin Wróbel'],['FRA','Marco Heinis'],['JPN','Ryusei Ikeda'],['SUI','Noah Studer'],['POL','Jan Galica'],
    ['GER','Jannik Faisst'],['AUT','Fabian Höll'],['GER','Finn Braun'],['POL','Tymoteusz Amilkiewicz'],['SUI','Maurin Schneider']
  ],
  // Continental Cup, Stams, 19 September 2026 (FIS race 7911), omitting World Cup champion Domen Prevc.
  continentalCup:[
    ['AUT','Clemens Aigner'],['SUI','Gregor Deschwanden'],['AUT','Lukas Haagen'],['AUT','Raffael Zimmermann'],['GER','Luca Roth'],
    ['AUT','Markus Müller'],['AUT','Marco Wörgötter'],['NOR','Bendik Jakobsen Heggli'],['SUI','Sandro Hauswirth'],['FIN','Niko Kytösaho'],
    ['AUT','Johannes Pölz'],['POL','Łukasz Łukaszczyk'],['NOR','Robin Pedersen'],['GER','Ben Bayer'],['AUT','Julijan Smid'],
    ['GER','Max Unglaube'],['USA','Henry Loher'],['JPN','Ryōta Yamamoto'],['GER','Timon-Pascal Kahofer'],
    ['NOR','Jørgen Oliver Strøm'],['SLO','Žak Mogel'],['FRA','Ari Repellin'],['POL','Szymon Sarniak'],['AUT','Clemens Vinatzer'],
    ['SLO','Rok Masle'],['GER','Lasse Deimel'],['POL','Aleksander Zniszczoł'],['POL','Tymoteusz Amilkiewicz'],['POL','Jakub Wolny']
  ]
};
// FIS, Lillehammer, men's individual World Cup results, season 2026/27 (race 7797).
const worldCupRivals=[
  ['NOR','Kristoffer Eriksen Sundal'],['AUT','Raffael Zimmermann'],['NOR','Isak Andreas Langmo'],['NOR','Halvor Egner Granerud'],
  ['AUT','Stephan Embacher'],['AUT','Jan Hörl'],['SLO','Anže Lanišek'],['SLO','Domen Prevc'],['NOR','Marius Lindvik'],
  ['SUI','Sandro Hauswirth'],['AUT','Daniel Tschofenig'],['AUT','Clemens Aigner'],['JPN','Ryōyū Kobayashi'],
  ['SLO','Timi Zajc'],['JPN','Naoki Nakamura'],['AUT','Maximilian Ortner'],['FIN','Antti Aalto'],
  ['SUI','Gregor Deschwanden'],['JPN','Ren Nikaidō'],['GER','Philipp Raimund'],['SUI','Remo Imhof'],
  ['USA','Tate Frantz'],['EST','Artti Aigro'],['FRA','Valentin Foubert'],['USA','Jason Colby'],['USA','Henry Loher'],
  ['POL','Kacper Tomasiak'],['USA','Kevin Bickner'],['KAZ','Danil Vassilyev'],['BUL','Vladimir Zografski'],
  ['SLO','Rok Oblak'],['JPN','Yukiya Satō'],['SUI','Killian Peier'],['SUI','Juri Kesseli'],['GER','Pius Paschke'],
  ['GER','Ben Bayer'],['GER','Felix Hoffmann'],['AUT','Stefan Kraft'],['KAZ','Ilya Mizernykh'],
  ['POL','Klemens Joniak'],['GER','Andreas Wellinger'],['POL','Maciej Kot'],['FIN','Niko Kytösaho'],
  ['FIN','Kasperi Valto'],['FIN','Jarkko Määttä'],['CHN','Song Qiwu'],['ITA','Francesco Cecon'],
  ['EST','Kaimar Vagúl'],['UKR','Yevhen Marusiak'],['SVK','Hektor Kapustík']
];
function createCompetition(mode,hill,trial,profile=athlete) {
  const hotSeat=mode==='hotseat';
  const venues=hotSeat?hotSeatHills(hill):mode==='contest'?[hill]:tourHills;
  const schedule=mode==='cup'?cupCalendar:venues.map(hill=>({hill}));
  const cpu=hotSeat?[]:mode==='cup'?worldCupRivals:rivalNames.flatMap(([country,names])=>names.map(name=>[country,name]));
  const profiles=hotSeat?hotSeatProfiles():mode==='cup'?cupProfiles():[profile];
  const players=profiles.map((profile,i)=>({name:profile.name,country:profile.country,bib:i?-i:0,human:true,profile:{...profile}}));
  const rivals=cpu.slice(0,mode==='contest'?50:cpu.length).map(([country,name],i)=>({country,name,bib:i+1}));
  const roster=[...players,...rivals];
  return {mode,trial,roster,players,active:players[0],queue:players,jumps:new Map(),difficulty:cupDifficulty,live:!hotSeat&&mode!=='tour',
    seed:Math.floor(Math.random()*0x7fffffff),index:0,history:[],
    stage:trial?'trial':hotSeat?'first':'qual',next:null,
    events:schedule.map(item=>({...item,ko:!hotSeat&&mode!=='contest'&&tourHills.includes(item.hill),
      entry:hotSeat?players:null,bibNumbers:hotSeat?new Map(players.map((row,index)=>[row.bib,index+1])):undefined}))};
}
function competitionRandom(bib,stage) {
  let seed=competition.seed^Math.imul(competition.index+4,2654435761)^
    Math.imul(bib+7,1013904223)^Math.imul(['qual','first','final','second','third'].indexOf(stage)+8,1597334677);
  return ()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}
function simulatedJump(athlete,stage,hill,playerForm=null,previous) {
  const random=competitionRandom(athlete.bib,stage),form=competitionRandom(athlete.bib,'ability')();
  const cup=competition.mode==='cup',level=cup||careerAttempt||competition.careerDifficulty?cupDifficulties[competition.difficulty]:cupDifficulties.medium;
  const hardReach=competition.hardCareerReach;
  const rivalModifier=playerForm?0:careerRivalAdjustment[competition.careerDifficulty]??0;
  const ability=playerForm?clamp(playerForm.ability+(form-.5)*.24,.08,.92):
    cup?mix(form,1-(athlete.bib-1)/(worldCupRivals.length-1),.72):
    athlete.careerProfile?clamp(mix(form,.52,.45)+athlete.careerProfile.adjustment,.05,.97):form;
  const wind=(random()+random()-1)*1.9;
  const windPoints=windCompensation(hill,wind),metre=metreValue(hill.k);
  const hillMargin=hill.hs-hill.k;
  let reach=.93*ability-.48+level.reach+rivalModifier*.26;
  let spread=7+hill.hs*.04;
  let fallChance=level.fall*(1-rivalModifier*.32);
  let styleBase=47+level.style+rivalModifier*2;
  if(hardReach!==undefined) {
    // Scale around HS, with progressively stronger fields and tighter spreads than the default AI.
    reach=playerForm?-.35+1.70*ability:.50+.51*ability+hardReach;
    spread=hillMargin*.22+hill.hs*.018;
    fallChance=.009;
    styleBase=playerForm?47:50;
  }
  const sequence=competition.order?.findIndex(j=>j.bib===athlete.bib);
  const weather=meetWeather(stage,sequence>=0?sequence:competition.jumps.size);
  const snow=weather.trackSnow;
  const equipment=playerForm?.equipment;
  const serviceSpeed=-waxResistance(equipment,weather.weather)*3;
  const {gate,gatePoints}=roundGate(hill,stage,previous);
  const gateSpeedDelta=gateSpeedChange(hill,gate)-snow*.14+serviceSpeed;
  // HS140: roughly 1.35 m farther per 0.073 m/s at the lip in the
  // controlled flight trial. Gate points are a separate competition rule.
  const gateDistance=gateSpeedDelta*3.25*hill.hs/referenceInrunSpeed(hill);
  const equipmentMetres=equipment?(equipment.suit+equipment.mount*1.5+
    (equipment.flex-1)*6)*hill.hs/140:0;
  const distance=Math.round(2*(hill.k+hillMargin*reach+gateDistance+equipmentMetres
    +(random()+random()-1)*spread*(playerForm?.stability??1)-windPoints/metre))/2;
  const fall=random()<(playerForm?.fall??fallChance);
  const style=Math.round(Math.min(60,fall?27+random()*8:styleBase+8*ability+random()*4+(playerForm?.style??0))*2)/2;
  const takeoffSpeed=referenceInrunSpeed(hill)+gateSpeedDelta+(competitionRandom(athlete.bib,'speed')()-.5)*.36;
  return {...athlete,distance,fall,wind,windPoints,gate,gatePoints,takeoffSpeed,stylePoints:style,points:totalJumpPoints(distancePoints(hill,distance),style,windPoints,gatePoints)};
}
function rankScores(rows,offset=0) {
  return [...rows].sort((a,b)=>b.points-a.points||(b.startNumber??b.bib)-(a.startNumber??a.bib)).map((row,i,sorted)=>({
    ...row,place:offset+(i===0||row.points!==sorted[i-1].points?i+1:
      sorted.findIndex(item=>item.points===row.points)+1)
  }));
}
function usesLiveResults() {
  return competition.live||competition.stage==='final'&&(competition.mode==='tour'||competition.liveFinal);
}
function roundResults(entries,stage) {
  if(usesLiveResults()&&stage===competition.stage) {
    return rankScores(entries.map(row=>competition.jumps.get(row.bib)).filter(Boolean));
  }
  const hill=competition.events[competition.index].hill;
  const done=stage===competition.stage?competition.jumps:new Map();
  const previous=[...done.values()];
  const rows=[];
  for(const entry of entries) {
    const jump=done.get(entry.bib);
    if(jump)rows.push(jump);
    else if(!entry.human) {
      const row=simulatedJump(entry,stage,hill,null,previous);
      rows.push(row);
      previous.push(row);
    }
  }
  return rankScores(rows);
}
function cutForFinal(rows,event) {
  if(!event.ko) {
    const cut=rows[(event.finalLimit??30)-1]?.points??0;
    return includeLongFalls(rows.filter(row=>row.points>=cut),rows,event.hill);
  }
  const byBib=new Map(rows.map(row=>[row.bib,row]));
  const winners=[],losers=[];
  for(let i=0;i<25;i++) {
    const a=byBib.get(event.entry[i]?.bib),b=byBib.get(event.entry[49-i]?.bib);
    if(!a||!b) {if(a||b) winners.push(a||b);continue;}
    if(a.points>b.points||a.points===b.points&&a.startNumber<b.startNumber) {winners.push(a);losers.push(b);}
    else {winners.push(b);losers.push(a);}
  }
  const ranked=rankScores(losers),limit=Math.max(0,30-winners.length);
  const lucky=limit?ranked.filter(row=>row.place<=limit):[];
  return includeLongFalls([...winners,...lucky],rows,event.hill);
}
function includeLongFalls(advanced,rows,hill) {
  const corrected=row=>row.distance+(row.windPoints+(row.gatePoints??0))/metreValue(hill.k);
  const maximum=Math.max(0,...rows.map(corrected));
  const allowed=new Set(advanced.map(row=>row.bib));
  return [...advanced,...rows.filter(row=>!allowed.has(row.bib)&&row.fall&&corrected(row)>=maximum*.95)];
}
function combinedRoundScores(rows,previous) {
  const rounds=previous.map(items=>new Map(items.map(item=>[item.bib,item])));
  return rankScores(rows.map(row=>{
    const jumps=[...rounds.map(round=>round.get(row.bib)),row];
    return {...row,points:tenth(jumps.reduce((total,jump)=>total+jump.points,0)),jumps};
  }));
}
function combinedFinalScores(event,finals) {
  return combinedRoundScores(finals,event.rounds===4?[event.first,event.second,event.third]:[event.first]);
}
function finishContest(event,finals) {
  const finalsBib=new Set(finals.map(row=>row.bib));
  const top=combinedFinalScores(event,finals);
  const bottom=rankScores((event.dayOne??event.first).filter(row=>!finalsBib.has(row.bib)),top.length);
  event.result=[...top,...bottom];
  competition.history.push(event);
  competition.next=competition.index+1<competition.events.length?'event':'end';
}
function completeFlyingDayOne(event) {
  event.dayOne=combinedRoundScores(event.second,[event.first]);
  event.finalists=event.dayOne.slice(0,event.finalLimit);
}
function simulateFlyingFinish(event) {
  event.third=roundResults(event.finalists,'third');
  finishContest(event,roundResults(event.finalists,'final'));
}
function resolveCompetitionJump(actor) {
  const teamEvent=competition.events[competition.index];
  if(teamEvent.team) return settleCareerTeam(teamEvent,actor);
  const {stage}=competition;
  const {active,queue,jumps}=competition,bib=active.bib;
  jumps.set(bib,{...active,gate:actor.gate??selectedGate(),gatePoints:actor.gatePoints??0,distance:actor.distance,fall:actor.landing==='Upadek',windPoints:actor.windPoints,
    points:actor.points,stylePoints:actor.stylePoints,takeoffSpeed:actor.takeoffSpeed});
  if(usesLiveResults()&&stage!=='trial') {
    if(jumps.size===competition.order.length) return settleCompetitionRound();
    competition.next='round';
    if(careerAttempt&&stage==='final') return `${eventRoundName()} · Skoki do końca: ${competition.order.length-jumps.size}`;
    return `${roundNames[stage]} · ${jumps.size} / ${competition.order.length} skoków`;
  }
  const remaining=queue.find(player=>!jumps.has(player.bib));
  if(remaining) {
    competition.next='player';
    return `${stage==='trial'?'Skok treningowy':roundNames[stage]} · Następny skacze ${remaining.name}`;
  }
  if(stage==='trial') {
    competition.next=openingStage();
    return 'Skok treningowy · poza klasyfikacją';
  }
  return settleCompetitionRound();
}
function settleCompetitionRound() {
  const {stage,mode,roster}=competition,event=competition.events[competition.index],bib=competition.active?.bib;
  if(stage==='qual') {
    event.qual=roundResults(roster,'qual');
    event.bibNumbers=new Map(event.qual.map((row,i)=>[row.bib,i+1]));
    const limit=event.qualifyingLimit??(isFlyingHill(event.hill)?40:50);
    event.entry=event.ko?event.qual.slice(0,50):includeLongFalls(event.qual.filter(row=>row.place<=limit),event.qual,event.hill);
    if(event.rounds===4) event.entry=event.qual.slice(0,limit);
    else if(isFlyingHill(event.hill)) event.entry=addHostJumpers(event.entry,event.qual,event.hill);
    const rank=event.qual.find(row=>row.bib===bib)?.place;
    const advanced=event.entry.some(row=>row.bib===bib);
    if(competition.live||event.entry.some(row=>row.human)) {
      competition.next='first';
      return rank?`${eventRoundName()} · ${rank}. miejsce · ${advanced?'Awans':'Brak awansu'}`:`${eventRoundName()} zakończone`;
    }
    event.first=roundResults(event.entry,'first');
    if(event.rounds===4) {
      event.second=roundResults(event.first,'second');
      completeFlyingDayOne(event);
      simulateFlyingFinish(event);
    } else finishContest(event,roundResults(cutForFinal(event.first,event),'final'));
    return `Kwalifikacje · ${rank}. miejsce · Brak awansu`;
  }
  if(stage==='first') {
    event.first=roundResults(event.entry,'first');
    if(event.rounds===4) {
      competition.next='second';
      return `1. seria · ${event.first.find(row=>row.bib===bib).place}. miejsce`;
    }
    event.finalists=cutForFinal(event.first,event);
    const rival=event.ko?event.first.find(row=>row.bib===event.entry[49-event.entry.findIndex(row=>row.bib===bib)]?.bib):null;
    const rank=event.first.find(row=>row.bib===bib)?.place;
    const duel=rival?` · KO z ${rival.name} (${num(rival.points)} pkt)`:'';
    if(competition.live||event.finalists.some(row=>row.human)) {
      competition.next='final';
      return rank?`1. seria · ${rank}. miejsce${duel} · ${event.finalists.some(row=>row.bib===bib)?'Awans do finału':'Brak awansu do finału'}`:'1. seria zakończona';
    }
    finishContest(event,roundResults(event.finalists,'final'));
    return `1. seria · ${rank}. miejsce${duel} · Brak awansu do finału`;
  }
  if(stage==='second') {
    event.second=roundResults(event.first,'second');
    completeFlyingDayOne(event);
    const position=event.dayOne.find(row=>row.bib===bib).place;
    if(event.finalists.some(row=>row.human)) {
      competition.next='third';
      return `Po dwóch seriach · ${position}. miejsce · Awans do drugiego dnia`;
    }
    simulateFlyingFinish(event);
    return `Po dwóch seriach · ${position}. miejsce · Brak awansu do drugiego dnia`;
  }
  if(stage==='third') {
    event.third=roundResults(event.finalists,'third');
    competition.next='final';
    const totals=combinedRoundScores(event.third,[event.first,event.second]);
    return `Po trzech seriach · ${totals.find(row=>row.bib===bib).place}. miejsce`;
  }
  finishContest(event,roundResults(event.finalists,'final'));
  if(s.state==='result') showFinalResult($('final-result'),s,event.result);
  const result=event.result.find(row=>row.bib===bib);
  if(!competition.jumps.has(bib)||!result) return 'Konkurs zakończony';
  const bonus=mode==='cup'?` · ${cupPoints[result.place-1]||0} pkt PŚ`:'';
  return `Konkurs · ${result.place}. miejsce · ${num(result.points)} pkt za ${event.rounds===4?'cztery serie':'obie serie'}${bonus}`;
}
function competitionStandings(history=competition.history) {
  const totals=new Map(competition.roster.map(row=>[row.bib,{...row,points:0,places:[]}]));
  for(const event of history) for(const row of event.result) {
    const total=totals.get(row.bib);
    total.points=tenth(total.points+(competition.mode==='cup'?(cupPoints[row.place-1]||0):row.points));
    total.places.push(row.place);
  }
  const rows=[...totals.values()].filter(row=>row.places.length||row.human);
  if(competition.mode!=='cup') return rankScores(rows);
  const countback=(a,b)=>{
    const x=[...a.places].sort((p,q)=>p-q),y=[...b.places].sort((p,q)=>p-q);
    for(let i=0;i<Math.max(x.length,y.length);i++) {
      if(x[i]!==y[i]) return (x[i]??Infinity)-(y[i]??Infinity);
    }
    return 0;
  };
  rows.sort((a,b)=>b.points-a.points||countback(a,b)||b.bib-a.bib);
  return rows.map((row,i)=>{
    const first=rows.findIndex(other=>other.points===row.points&&countback(other,row)===0);
    return {...row,place:Math.min(first,i)+1};
  });
}
function updateCompetitionResult(actor) {
  $('again-label').textContent='Skocz ponownie';
  if(!competition) return;
  const label=resolveCompetitionJump(actor);
  let standing='';
  if(competition.history.length&&competition.mode!=='contest'&&competition.events.length>1) {
    const player=competitionStandings().find(row=>row.bib===competition.active.bib);
    if(player) standing=` · Generalka ${player.place}. · ${num(player.points,competition.mode==='cup'?0:1)} pkt`;
  }
  $('competition-note').hidden=false;
  $('competition-note').textContent=`${label}${standing}`;
  $('competition-table').hidden=competition.stage==='trial'&&competition.history.length===0;
  $('again-label').textContent=competition.mode==='hotseat'&&competition.next==='end'?'Klasyfikacja turnieju':nextRoundLabel();
}
function nextRoundLabel() {
  if(careerAttempt?.retrySave) return 'Ponów zapis wyniku';
  if(careerAttempt&&(careerAttempt.saveFailed||competition.next==='end')) return 'Podsumowanie';
  return ({round:'Do kolejnego skoku',player:'Następny gracz',qual:eventRoundName('qual')==='Prolog'?'Do prologu':'Do kwalifikacji',
    first:'Do 1. serii',second:'Do 2. serii',third:'Do 3. serii · drugi dzień',final:'Do finału',event:'Następny konkurs',end:'Menu główne'})[competition.next];
}
const isFlyingHill=hill=>hill.k>=185;
function eventRoundName(stage=competition.stage) {
  const event=competition.events[competition.index];
  if(event.team) return stage==='final'?'Drużynówka · finał':'Drużynówka · 1. seria';
  if(stage==='final'&&event.rounds===4) return '4. seria';
  return stage==='qual'&&competition.live&&!event.ko&&!isFlyingHill(event.hill)&&competition.roster.length<=50?
    'Prolog':roundNames[stage];
}
function addHostJumpers(entries,ranked,hill) {
  const host=({vikersund:'NOR',planica:'SLO'})[hill.id];
  if(!host) return entries;
  const selected=new Set(entries.map(row=>row.bib));
  const remaining=Math.max(0,4-entries.filter(row=>row.country===host).length);
  return [...entries,...ranked.filter(row=>row.country===host&&!selected.has(row.bib)).slice(0,remaining)];
}
function openingStage() {
  const event=competition.events[competition.index];
  if(competition.mode==='hotseat')return 'first';
  if(event.previousResults) {
    event.entry=competition.history.at(-1).result.slice(0,50);
    event.bibNumbers=new Map(event.entry.map((row,i)=>[row.bib,i+1]));
    return 'first';
  }
  if(event.seasonFinal) {
    const standings=competitionStandings().filter(row=>row.points>0);
    event.entry=addHostJumpers(standings.slice(0,30),competitionStandings(),event.hill);
    event.bibNumbers=new Map(event.entry.map((row,i)=>[row.bib,i+1]));
    return 'first';
  }
  return 'qual';
}
function seededStartList(event) {
  const overall=competition.history;
  const flying=overall.filter(previous=>isFlyingHill(previous.hill));
  const past=isFlyingHill(event.hill)&&flying.length&&!event.seasonFinal?flying:overall;
  const ranks=new Map(competitionStandings(past).filter(row=>row.points>0).map(row=>[row.bib,row.place]));
  const draw=new Map(competition.roster.map(row=>[row.bib,competitionRandom(row.bib,'start-order')()]));
  return [...competition.roster].sort((a,b)=>
    (ranks.get(b.bib)??Infinity)-(ranks.get(a.bib)??Infinity)||draw.get(a.bib)-draw.get(b.bib));
}
function roundEntries() {
  const {stage,index,events,players,roster}=competition,event=events[index];
  return stage==='first'?event.entry:stage==='second'?event.first:
    stage==='third'||stage==='final'?event.finalists:stage==='trial'?players:roster;
}
function finalStartScores(event) {
  return event.rounds===4?combinedRoundScores(event.third,[event.first,event.second]):event.first;
}
function setRoundOrder() {
  const entries=roundEntries();
  const event=competition.events[competition.index];
  if(competition.stage==='final') {
    const scores=new Map(finalStartScores(event).map(row=>[row.bib,row.points]));
    competition.order=[...entries].sort((a,b)=>scores.get(a.bib)-scores.get(b.bib)||b.startNumber-a.startNumber);
  } else if(competition.stage==='first'&&event.ko) {
    const middle=Math.ceil(entries.length/2);
    competition.order=[];
    for(let i=middle-1;i>=0;i--) {
      const weaker=entries[entries.length-i-1];
      if(weaker&&weaker!==entries[i]) competition.order.push(weaker);
      competition.order.push(entries[i]);
    }
  } else if(competition.stage==='first'&&event.previousResults) {
    competition.order=[...entries].reverse();
  } else {
    const allowed=new Set(entries.map(row=>row.bib));
    event.seededOrder??=seededStartList(event);
    competition.order=event.seededOrder.filter(row=>allowed.has(row.bib));
  }
  if(competition.stage!=='final') competition.order=competition.order.map((row,i)=>({...row,startNumber:i+1}));
}
function startOrderedRound(stamp=null) {
  const event=competition.events[competition.index];
  if(event.team) {
    const teams=careerTeamScores(event);
    const groups=Array.from({length:4},(_,group)=>teams.flatMap(team=>team.jumps.slice(group,group+1)));
    const opponents=groups.flat();
    competition.order=[...opponents,competition.queue[0]].map((row,i)=>({...row,startNumber:i+1}));
  } else setRoundOrder();
  continueOrderedRound(stamp);
}
function advanceCompetition(stamp) {
  if(careerAttempt?.retrySave) {careerAttempt.retrySave();return;}
  const next=competition.next;
  if(next==='end'||careerAttempt?.saveFailed) {returnToMenu();return;}
  if(next==='round') {continueOrderedRound(stamp);return;}
  if(next==='player') {
    competition.active=competition.queue.find(player=>!competition.jumps.has(player.bib));
    competition.next=null;
    init();start(stamp);return;
  }
  if(next==='event') {
    competition.index++;
    if(competition.mode==='cup') competition.events[competition.index].leaderBib=worldCupLeader();
    competition.stage=competition.trial?'trial':openingStage();
    useHill(competition.events[competition.index].hill,false);
    preloadCompetitionVenue();
  } else {
    competition.stage=next;
    announceHill(activeHill);
  }
  competition.queue=competition.mode==='hotseat'?competition.players:roundEntries().filter(row=>row.human);
  competition.jumps.clear();
  competition.next=null;
  if((usesLiveResults()||careerAttempt)&&competition.stage!=='trial') {
    startOrderedRound(stamp);
    return;
  }
  competition.active=competition.queue[0];
  if(next!=='event') init();
  start(stamp);
}
function returnToOnlineRoom() {
  const hill=onlineJump.previousHill;
  onlineJump=null;
  useHill(hill,false);
  roomGame.openRoom();
}
function returnToMenu(afterInterview=false) {
  if(onlineJump) {returnToOnlineRoom();return;}
  const hill=activeHill;
  const attempt=careerAttempt;
  if(afterInterview!==true&&gpu?.planFinish&&!reducedArcMotion?.matches&&!frameFrozen){
    const interview=attempt?.pressStory?.();
    if(interview){
      if($('panel').open)$('panel').close();
      $('meet-venue').textContent=interview.title;
      $('meet-sky').textContent=activeHill.name+' · Strefa wywiadów';
      $('meet-intro').hidden=false;
      openingFilm={start:performance.now(),time:0,interview};
      cameraReset=true;
      return;
    }
  }
  careerAttempt=null;
  competition=null;
  menuHill=null;
  useHill(hill,false,undefined,undefined,undefined,true);
  attempt?.onReturn();
}
const careerNationalTeams={
  POL:['Kacper Tomasiak','Klemens Joniak','Maciej Kot','Aleksander Zniszczoł'],
  AUT:['Jan Hörl','Daniel Tschofenig','Stefan Kraft','Stephan Embacher'],
  NOR:['Halvor Egner Granerud','Kristoffer Eriksen Sundal','Marius Lindvik','Isak Andreas Langmo'],
  SLO:['Anže Lanišek','Domen Prevc','Timi Zajc','Rok Oblak'],
  GER:['Philipp Raimund','Andreas Wellinger','Pius Paschke','Felix Hoffmann'],
  JPN:['Ryōyū Kobayashi','Ren Nikaidō','Naoki Nakamura','Yukiya Satō'],
  SUI:['Gregor Deschwanden','Sandro Hauswirth','Killian Peier','Remo Imhof'],
  USA:['Tate Frantz','Jason Colby','Kevin Bickner','Henry Loher'],
  FIN:['Antti Aalto','Niko Kytösaho','Kasperi Valto','Jarkko Määttä']
};
function careerTeamScores(event) {
  const final=competition.stage==='final';
  return Object.entries(careerNationalTeams).filter(([country])=>!final||event.teamFirst.some(row=>row.country===country&&row.advanced))
    .map(([country,members])=>{
      const bib=Object.keys(careerNationalTeams).indexOf(country)+1;
      const human=country==='POL';
      const starters=human?members.filter(name=>name!==competition.active.name).slice(0,3):members;
      const jumps=starters.map((name,index)=>simulatedJump({name,country,bib:bib*10+index},competition.stage,event.hill));
      const previous=final?event.teamFirst.find(row=>row.country===country).points:0;
      return {country,bib,human,name:countries[country],points:tenth(previous+jumps.reduce((sum,jump)=>sum+jump.points,0)),jumps};
    });
}
function careerTeamTarget(event) {
  const rows=careerTeamScores(event);
  const poland=rows.find(row=>row.human);
  const final=competition.stage==='final';
  const target=rankScores(rows.filter(row=>!row.human))[final?2:7]?.points??0;
  const required=tenth(Math.max(0,target-poland.points+.1));
  return `Polska po 3 skokach w serii · ${num(poland.points)} pkt łącznie · ${required?
    `${num(required)} pkt do ${final?'podium':'finału'}`:final?'Podium zapewnione':'Awans zapewniony'}`;
}
function settleCareerTeam(event,actor) {
  const rows=careerTeamScores(event);
  const poland=rows.find(row=>row.human);
  poland.points=tenth(poland.points+actor.points);
  poland.jumps.push({name:competition.active.name,points:actor.points,distance:actor.distance,
    stylePoints:actor.stylePoints,takeoffSpeed:actor.takeoffSpeed});
  const ranked=rankScores(rows);
  const result=ranked.find(row=>row.human);
  if(competition.stage==='first') {
    event.teamFirst=ranked.map(row=>({...row,advanced:row.place<=8}));
    if(result.place<=8) {
      event.finalists=event.entry;
      competition.next='final';
      return `Polska · ${result.place}. miejsce · awans do finału`;
    }
    event.result=event.teamFirst;
  } else {
    event.result=[...ranked,...event.teamFirst.filter(row=>!row.advanced)];
  }
  competition.history.push(event);
  competition.next='end';
  return `Polska · ${result.place}. miejsce · ${num(result.points)} pkt`;
}
function createCareerCompetition(attempt) {
  const {race,hill,format,club,level}=attempt;
  const contest=createCompetition('contest',hill,false,attempt.profile);
  contest.seed=attempt.seed;
  const roster=format.count;
  const local=contest.roster.filter(row=>row.human||row.country==='POL');
  const rivals=attempt.rivals==='worldCup'?worldCupRivals:careerRivals[attempt.rivals];
  if(rivals) {
    const {name:playerName,country:playerCountry}=contest.active;
    const entries=rivals.filter(([country,name])=>country!==playerCountry||name!==playerName).slice(0,roster-1);
    contest.roster=[contest.active,...entries.map(([country,name],index)=>({country,name,bib:index+1}))];
  } else if(format.rounds===4||race.medals==='olympic') {
    const quotas=new Map([[attempt.profile.country,1]]);
    contest.roster=[contest.active,...worldCupRivals.flatMap(([country,name],index)=>{
      const used=quotas.get(country)??0;
      if(used>=4) return [];
      quotas.set(country,used+1);
      return [{country,name,bib:index+1}];
    })].slice(0,roster);
  } else {
    contest.roster=(club?[...local,...contest.roster.filter(row=>!local.includes(row))]:contest.roster).slice(0,roster);
  }
  if(attempt.rivalFor){
    const seen=new Set(contest.roster.map(row=>row.country+'|'+row.name));
    contest.roster=contest.roster.map(row=>{
      if(row.human)return row;
      const update=attempt.rivalFor(row);
      const identity=update.country+'|'+update.name;
      if(update.name!==row.name&&seen.has(identity))return row;
      seen.add(identity);
      return {...row,...update};
    });
  }
  contest.difficulty=level;
  contest.careerDifficulty=attempt.difficulty??'medium';
  if(contest.careerDifficulty==='hard') contest.hardCareerReach=hardCareerReach[attempt.chapter??4];
  contest.live=false;
  const event=contest.events[0];
  event.date=attempt.date;
  event.team=Boolean(race.team);
  event.rounds=format.rounds;
  event.medals=race.medals;
  event.ko=!!race.ko;
  event.qualifyingLimit=format.qualify;
  event.finalLimit=format.final;
  if(!format.qualify) {
    event.entry=contest.roster;
    event.bibNumbers=new Map(event.entry.map((row,index)=>[row.bib,index+1]));
    contest.stage='first';
  }
  return contest;
}
function startCareerAttempt(attempt) {
  careerAttempt=attempt;
  menuHill=activeHill;
  if(!attempt.training) {
    const {race,checkpoint}=attempt;
    if(checkpoint) {
      competition={...checkpoint,jumps:new Map(checkpoint.jumps)};
      const event=competition.events[0];
      event.medals??=race.medals;
      if(event.bibNumbers) event.bibNumbers=new Map(event.bibNumbers);
    } else competition=createCareerCompetition(attempt);
    competition.liveFinal=true;
  }
  useHill(attempt.hill,false);
  if(attempt.checkpoint) advanceCompetition();
  else if(competition) startOrderedRound();
  else start();
}
function careerCompetitionResult() {
  const {result:rows,ko,team}=competition.events[0];
  const row=rows.find(entry=>entry.human);
  const result={place:row?.place??null,points:row?.points??0,unfinished:!row,
    tied:row?rows.filter(entry=>entry.place===row.place).length:1};
  if(ko) result.scores=rows.map(entry=>[entry.bib,entry.points]);
  if(team) result.team=rows.map(({country,place,points})=>({country,place,points}));
  else result.rivals=rows.filter(entry=>!entry.human).map(({country,name,place,careerProfile})=>[country,name,place,careerProfile]);
  return result;
}
function simulateCareerContest(attempt,form) {
  const previous=competition;
  try {
    competition=createCareerCompetition(attempt);
    const jumps=[];
    while(competition.next!=='end') {
      const {stage,active}=competition;
      const sample=simulatedJump(active,stage,attempt.hill,form);
      const landing=sample.fall?'Upadek':sample.distance<=attempt.hill.hs+3?'Telemark':'Lądowanie obunóż';
      resolveCompetitionJump({...sample,landing});
      jumps.push({stage,distance:sample.distance,landing,points:sample.points});
      if(competition.next==='end') break;
      competition.stage=competition.next;
      competition.next=null;
      competition.jumps.clear();
    }
    return {jump:jumps.at(-1),result:{...careerCompetitionResult(),simulated:true,jumps}};
  } finally {
    competition=previous;
  }
}
function careerJumpSummary() {
  return {distance:s.distance,timing:s.timing,lead:s.takeoffLead===undefined?null:Math.round(s.takeoffLead*1000),
    landing:s.landing,flight:s.flightError/Math.max(.01,s.flightLength),
    landingMs:s.landingLead==null?null:Math.max(0,Math.round(s.landingLead*1000)),crosswind:Math.abs(s.windSide)};
}
function settleCareerAttempt(jump=careerJumpSummary(),clip=captureCareerClip(jump)) {
  let result=null,checkpoint=null;
  if(competition?.next==='end') result=careerCompetitionResult();
  else if(competition) {
    if(competition.stage==='final'&&competition.next==='round') competition.finalJump=jump;
    checkpoint=JSON.parse(JSON.stringify(competition,(_,value)=>value instanceof Map?[...value]:value));
  }
  const attempt=careerAttempt;
  const save=()=>{
    const outcome=attempt.onResult(jump,result,checkpoint,clip);
    const status=$('career-save-status');
    attempt.saveFailed=outcome!=='saved';
    attempt.retrySave=outcome==='retry'?save:null;
    status.hidden=!attempt.saveFailed;
    status.textContent=outcome==='retry'
      ?'Nie zapisano wyniku. Ponów zapis przed opuszczeniem tego ekranu.'
      :outcome==='stale'?'Zapis zmienił się w innej karcie. Wróć do centrum kariery, aby wznowić aktualny stan.':'';
    $('again-label').textContent=outcome==='retry'?'Ponów zapis wyniku':
      outcome==='stale'?'Centrum kariery':competition?nextRoundLabel():'Podsumowanie';
  };
  save();
}
function competitionRoundComplete() {
  return competition&&competition.stage!=='trial'&&['first','second','third','final','event','end'].includes(competition.next);
}
function continueFromCompetitionTable(event) {
  if(careerAttempt?.retrySave) {
    careerAttempt.retrySave();
    showCompetitionTable();
    return;
  }
  $('panel').close();
  advanceCompetition(event?.timeStamp??null);
}
function showCompetitionTable() {
  if(!competition) return;
  const event=competition.events[competition.index];
  if(event.team) {showCareerTeamTable(event);return;}
  const {stage}=competition;
  const complete=competitionRoundComplete();
  const entries=stage==='qual'?competition.roster:stage==='first'?event.entry:stage==='second'?event.first:event.finalists;
  let round;
  if(careerAttempt&&cpuShow&&!complete) {
    round=rankScores([...competition.jumps.values()]);
    if(stage==='second') round=combinedRoundScores(round,[event.first]);
    if(stage==='third') round=combinedRoundScores(round,[event.first,event.second]);
    if(stage==='final') round=combinedFinalScores(event,round);
  } else if((usesLiveResults()&&!event.result||competition.next==='player')&&stage!=='trial') {
    round=roundResults(entries,stage);
    if(stage==='final') round=combinedFinalScores(event,round);
  } else {
    round=event.result||(stage==='qual'?event.qual:stage==='second'?event.dayOne:
      stage==='third'?combinedRoundScores(event.third,[event.first,event.second]):event.first)||[];
  }
  const hasTotals=competition.history.length>0&&competition.mode!=='contest'&&(competition.mode!=='hotseat'||competition.events.length>1);
  const tabs=hasTotals&&round.length>0;
  const provisional=careerAttempt&&stage==='final'&&!complete;
  const title=event.result?'Wyniki konkursu':provisional?'Klasyfikacja tymczasowa':eventRoundName();
  const canReplay=(!cpuShow||cpuShow.summary)&&s.state==='result'&&recording?.frames.length;
  showPanel(complete||provisional?title:modeNames[competition.mode],`
    <p id="competition-table-title" class="setting-note"></p>
    ${careerAttempt?.saveFailed?'<p id="round-career-save-status" class="setting-note" role="status"></p>':''}
    ${tabs?`<div class="settings-buttons"><button id="table-event">${title}</button><button id="table-general">Generalka</button></div>`:''}
    <div class="competition-scroll" id="competition-scroll" tabindex="0" role="region" aria-label="Tabela wyników"><table class="competition-table"><thead><tr>
      <th scope="col" aria-label="Miejsce">M.</th><th scope="col">Zawodnik</th>
      <th id="table-distance" scope="col" aria-label="Odległość w metrach"><span class="round-long">Odległość</span><span class="round-short">Odl.</span><small>m</small></th>
      <th id="table-speed" scope="col" aria-label="Prędkość na progu w kilometrach na godzinę"><span class="round-long">Prędkość</span><span class="round-short">Pręd.</span><small>km/h</small></th>
      <th id="table-notes" scope="col" aria-label="Punkty za noty sędziowskie">Noty<small>pkt</small></th>
      <th id="table-wind" scope="col" aria-label="Punkty za wiatr">Wiatr<small>pkt</small></th>
      <th id="table-gate" scope="col" aria-label="Punkty za belkę">Belka<small>pkt</small></th>
      <th scope="col" aria-label="Punkty łącznie"><span class="round-long">Punkty</span><span class="round-short">Pkt</span></th></tr></thead><tbody id="competition-rows"></tbody></table></div>
    ${complete?`<div class="round-results-actions">${competition.next==='end'?'':'<button id="round-menu">Menu główne</button>'}
      ${canReplay?'<button id="round-replay">Powtórka</button>':''}
      ${cpuShow?'':'<button id="round-details">Szczegóły skoku</button>'}
      ${event.result?'<button id="round-podium">Podium</button>':''}
      <button class="primary" id="round-continue">${nextRoundLabel()}</button></div>`:''}`,complete?'round-results':'round-preview');
  const paint=general=>{
    const rows=general?competitionStandings():round;
    $('competition-table-title').textContent=general?`Klasyfikacja generalna · ${competition.history.length}/${competition.events.length} konkursów`:
      `${activeHill.name}${complete?' · '+modeNames[competition.mode]+' · '+rows.length+' zawodników':' · '+title}`;
    $('competition-rows').textContent='';
    const showGate=!general&&rows.some(row=>(row.jumps||[row]).some(jump=>jump.gatePoints));
    $('table-gate').hidden=!showGate;
    for(const id of ['table-distance','table-speed','table-notes','table-wind']) $(id).hidden=general;
    for(const row of rows) {
      const tr=document.createElement('tr');
      tr.className=row.human?'player':'';
      const jumps=row.jumps||[row];
      const details=general?[]:[jumps.map(jump=>num(jump.distance)).join(' / '),
        jumps.map(jump=>Number.isFinite(jump.takeoffSpeed)?num(jump.takeoffSpeed*3.6):'—').join(' / '),
        jumps.map(jump=>Number.isFinite(jump.stylePoints)?num(jump.stylePoints):'—').join(' / '),
        jumps.map(jump=>`${jump.windPoints>0?'+':''}${num(jump.windPoints)}`).join(' / ')];
      if(showGate)details.push(jumps.map(jump=>jump.gatePoints?
        `${jump.gatePoints>0?'+':''}${num(jump.gatePoints)}`:'—').join(' / '));
      const hasCut=stage==='second'||(stage==='first'&&event.rounds!==4);
      const advanced=stage==='qual'?event.entry:hasCut?event.finalists:null;
      const status=!general&&!event.result&&advanced&&row.human?
        (advanced.some(entry=>entry.bib===row.bib)?' · Awans':' · Brak awansu'):'';
      const values=[`${row.place}.`,`${row.name} · ${row.country}${status}`,...details,num(row.points,general&&competition.mode==='cup'?0:1)];
      for(const [index,value] of values.entries()) {
        const cell=document.createElement(index===1?'th':'td');
        cell.textContent=value;
        if(index===1) {
          cell.scope='row';
          if(Object.hasOwn(countries,row.country)) {
            const flag=document.createElement('span');
            flag.className='flag';
            flag.dataset.flag=row.country;
            flag.setAttribute('aria-hidden','true');
            cell.prepend(flag);
          }
        }
        if(!general&&index===4) cell.className='round-notes';
        tr.append(cell);
      }
      $('competition-rows').append(tr);
    }
  };
  if(tabs) {
    $('table-event').addEventListener('click',()=>paint(false));
    $('table-general').addEventListener('click',()=>paint(true));
  }
  paint(hasTotals&&(round.length===0||competition.mode==='hotseat'&&competition.next==='end'));
  if(careerAttempt?.saveFailed) $('round-career-save-status').textContent=$('career-save-status').textContent;
  if(complete) {
    $('round-continue').addEventListener('click',continueFromCompetitionTable);
    $('round-menu')?.addEventListener('click',()=>{$('panel').close();returnToMenu();});
    if(!cpuShow) $('round-details').addEventListener('click',()=>$('panel').close());
    if(canReplay) $('round-replay').addEventListener('click',()=>{
      const cpuSummary=cpuShow;
      cpuShow=null;
      $('panel').close();
      if(openReplay(false,true)) replay.cpuSummary=cpuSummary;
    });
    if(event.result) $('round-podium').addEventListener('click',()=>{$('panel').close();openPodium();});
    $('competition-scroll').focus();
  }
}
function showCareerTeamTable(event) {
  const rows=event.result??event.teamFirst;
  const current=rows.find(row=>row.human);
  const title=event.result?'Wyniki konkursu drużynowego':'Konkurs drużynowy · po 1. serii';
  const teammates=current.jumps.map(jump=>`${jump.name} · ${num(jump.points)} pkt`).join(' / ');
  showPanel(title,`
    <p class="setting-note" id="team-round-summary"></p>
    <p class="setting-note" id="team-round-jumps"></p>
    ${careerAttempt.saveFailed?'<p class="setting-note" id="round-career-save-status" role="status"></p>':''}
    <div class="competition-scroll" id="competition-scroll" role="region" aria-label="Wyniki reprezentacji" tabindex="0">
    <table class="competition-table"><thead><tr><th>Miejsce</th><th>Reprezentacja</th><th>Punkty</th></tr></thead><tbody>
      ${rows.map(row=>`<tr${row.human?' class="player"':''}><td>${row.place}.</td><td>${row.name}
        ${!event.result&&row.advanced?' · awans':''}</td><td>${num(row.points)}</td></tr>`).join('')}
    </tbody></table></div>
    <div class="round-results-actions"><button id="round-details">Szczegóły skoku</button><button class="primary" id="round-continue">${nextRoundLabel()}</button></div>`,'round-results');
  $('team-round-summary').textContent=event.hill.name+' · '+$('competition-note').textContent;
  $('team-round-jumps').textContent='Skoki Polski w tej serii · '+teammates;
  if(careerAttempt.saveFailed) $('round-career-save-status').textContent=$('career-save-status').textContent;
  $('round-details').addEventListener('click',()=>$('panel').close());
  $('round-continue').addEventListener('click',continueFromCompetitionTable);
  $('competition-scroll').focus();
}
const cpuSuitColors=['#c63143','#146287','#24344f','#20826d','#9a4625','#514482'];
function worldCupLeader() {
  if(competition.mode!=='cup'||!competition.history.length) return null;
  const leader=competitionStandings()[0];
  return leader?.points>0?leader.bib:null;
}
// Cosmetic traits are stable across rounds and independent of the scoring RNG.
function rivalTechnique(row) {
  let key=2166136261;
  for(const c of row.country+'|'+row.name)key=Math.imul(key^c.charCodeAt(0),16777619);
  const trait=(shift,range)=>Math.round((((key>>>shift)&31)/15.5-1)*range);
  return {tuckHeight:trait(0,5),tuckTorso:trait(5,6),tuckHands:trait(10,4),
    flightTorso:trait(15,6),flightV:trait(20,8),flightArms:trait(25,4)};
}
function competitionAppearance(row,ceremonyLeader) {
  const event=competition.events[competition.index];
  const initialStage=competition.stage==='qual'||competition.stage==='trial';
  const bibNumber=initialStage&&ceremonyLeader===undefined?row.startNumber:
    event.bibNumbers?.get(row.bib)??row.startNumber;
  const yellowBib=row.bib===(ceremonyLeader===undefined?event.leaderBib:ceremonyLeader);
  const profile=row.human&&careerAttempt?.profile?careerAttempt.profile:row.profile||{...defaultAthlete,name:row.name,country:row.country,suit:cpuSuitColors[(row.bib-1)%cpuSuitColors.length]};
  const faceId=row.human?profile.faceId:[...(row.name??profile.name)].reduce((n,c)=>(n*31+c.codePointAt(0))%16,0);
  return {...profile,faceId,bibNumber,yellowBib,...(!row.human&&!profile.technique?{technique:rivalTechnique(row)}:{})};
}
function pendingJumper() {
  return competition.order[competition.jumps.size];
}
function orderedOpponentJump(entry) {
  return competition.events[competition.index].team?entry:simulatedJump(entry,competition.stage,activeHill);
}
function continueOrderedRound(stamp=null) {
  const entry=pendingJumper();
  if(!entry) {
    const label=settleCompetitionRound();
    if(careerAttempt&&competition.finalJump) {
      $('competition-note').textContent=label;
      settleCareerAttempt(competition.finalJump,null);
    }
    cpuShow.summary=true;
    cpuShow.time=cpuShow.duration;
    $('cpu-panel').hidden=true;
    showCompetitionTable();
    return;
  }
  if(entry.human) {
    competition.active=entry;
    competition.next=null;
    init();start(stamp);
    return;
  }
  const row=orderedOpponentJump(entry);
  const index=competition.jumps.size;
  broadcastMode('cpu');
  for(const id of ['intro','result','hud','touch']) $(id).hidden=true;
  $('cpu-panel').hidden=false;
  const end=xAtDistance(row.distance);
  const angle=Math.atan(slope(ramp,0));
  const {takeoffSpeed}=row;
  const horizontalSpeed=takeoffSpeed*Math.cos(angle);
  const flight=clamp(end/horizontalSpeed,1,9.3);
  const gate=row.gate??selectedGate(),startX=startGateX(gate);
  const approach=1.64*(-startX)/horizontalSpeed;
  cpuShow={row,index,time:0,end,approach,flight,takeoffSpeed,angle,startX,gate,duration:approach+flight+2.35,
    windTarget:leadTargetReference(row.bib),appearance:competitionAppearance(row)};
  cpuShow.drift=rivalWind(row,approach,flight,end);
  setMeetWeather();openMeet();
  $('cpu-name').textContent=`${eventRoundName()} · Nr ${row.startNumber} · ${row.name} · ${row.country}`+
    (row.gatePoints?` · Belka ${gate} (${row.gatePoints>0?'+':''}${num(row.gatePoints)} pkt)`:'');
  $('cpu-score').textContent=`${index+1} / ${competition.order.length}`;
  $('cpu-tv').hidden=!!reducedArcMotion?.matches;
  $('cpu-tv').setAttribute('aria-pressed',String(broadcastCPU));
  $('cpu-skip').textContent='Pomiń skok';
  $('cpu-close').hidden=false;
  $('cpu-close').textContent=competition.order.slice(index+1).some(row=>row.human)?'Do mojego skoku':'Do końca serii';
  $('cpu-table').hidden=Boolean(competition.events[competition.index].team);
  clearHeldControls();cameraReset=true;
}
function scoreCpuJump() {
  const {row}=cpuShow;
  if(!competition.jumps.has(row.bib)) archiveOpponent(row);
  competition.jumps.set(row.bib,row);
}
function skipCpuJump(toPlayer=false) {
  if(!cpuShow||ceremony) return;
  if(cpuShow.summary) {advanceCompetition();return;}
  scoreCpuJump();
  if(toPlayer) {
    let entry=pendingJumper();
    while(entry&&!entry.human) {
      const row=orderedOpponentJump(entry);
      archiveOpponent(row);
      competition.jumps.set(entry.bib,row);
      entry=pendingJumper();
    }
  }
  continueOrderedRound();
}
// Rivals already have an official mean headwind. Reconstruct the course profile
// around that mean, then integrate drift once for both the camera and the HUD.
function rivalWind(row,approach,flight,end) {
  const count=48,dt=flight/count,field=[];
  const baseSide=1.05*Math.sin((row.bib??1)*17.51+row.wind*2.7);
  let z=0,vz=0,sum=0;
  for(let i=0;i<=count;i++) {
    const u=i/count,x=end*u,y=terrain(x)+(6.6+end*.018)*Math.sin(Math.PI*u)**1.18;
    const {wind,windSide}=zonedWind(row.wind,baseSide,approach+dt*i,x,y,z);
    if(i) {
      const prev=field[i-1];
      const cross=(windSide+prev.windSide)*.5;
      const next=mix(vz,cross*1.27,-Math.expm1(-.58*dt));
      z+=(vz+next)*dt*.5;
      vz=next;
      sum+=(prev.wind+wind)*.5;
    }
    field.push({wind,windSide,z,vz});
  }
  let integral=0;
  field.forEach((v,i)=>{
    v.wind=row.wind+.52*(v.wind-sum/count);
    if(i)integral+=(v.wind+field[i-1].wind)*.5*dt;
    v.flightWind=integral;
  });
  return time=>{
    const f=clamp((time-approach)/dt,0,count),i=Math.min(count-1,Math.floor(f)),t=f-i;
    const a=field[i],b=field[i+1],wind=mix(a.wind,b.wind,t);
    const age=Math.max(0,time-approach-flight);
    const vz=mix(a.vz,b.vz,t)*Math.exp(-2.2*age);
    return {wind,windSide:mix(a.windSide,b.windSide,t),flightWind:a.flightWind+(wind+a.wind)*.5*t*dt,
      vz,z:mix(a.z,b.z,t)+(b.vz-vz)*(age>0?1/2.2:0),yaw:.73*Math.atan2(vz,end/flight),
      touchdownZ:field[count].z,touchdownVZ:field[count].vz};
  };
}
function cpuActor(time=cpuShow.time) {
  const {row,end,approach,flight,appearance,takeoffSpeed,angle,startX,gate}=cpuShow;
  const npcTiming=clamp(row.timing??mix(0.74,0.95,clamp((row.distance-activeHill.k*0.72)/Math.max(10,activeHill.hs-activeHill.k*0.72),0,1)),0.62,0.99);
  const flightQ=clamp(row.flightQuality??mix(0.55,0.95,clamp((row.distance-activeHill.k*0.70)/Math.max(10,activeHill.hs-activeHill.k*0.70),0,1)),0.45,1.0);
  const pitchBias=row.flightPitchBias??0;
  const launchSpeed=end/flight;
  const uFlight=time<approach?0:clamp((time-approach)/flight,0,1);
  // Subtle organic flight pitch: settles from lip into glide angle, with visible wobble on lower flightQuality.
  const wobble=(1-flightQ)*2.4*Math.sin(uFlight*Math.PI*2.4+(row.bib??1)*1.7);
  const dynPitch=time<approach?8:idealFlightPitch+pitchBias*smooth(.08,.45,uFlight)+wobble*smooth(.12,.82,uFlight);
  const base={gate,gatePoints:row.gatePoints,tick:time,...cpuShow.drift(time),pitch:dynPitch,
    appearance,landingTime:null,windTarget:cpuShow.windTarget,
    timing:npcTiming,takeoffTime:approach-.02,takeoffAngle:angle,lipTime:approach,flightStart:approach};
  if(time<approach) {
    const u=clamp(time/approach,0,1),x=mix(startX,0,u**1.64);
    const vx=(-startX/approach)*1.64*u**.64;
    return {...base,state:'inrun',x,y:ramp(x),vx,vy:slope(ramp,x)*vx,v:vx*Math.hypot(1,slope(ramp,x))};
  }
  if(time<approach+flight) {
    const u=(time-approach)/flight,x=end*u;
    // Lower, realistic takeoff loft scaled by actual npcTiming, while high flightQ carries forward smoothly.
    const loft=(3.6+end*.015)*(0.66+0.34*npcTiming)*(0.86+0.18*flightQ);
    const exp=mix(1.06,1.30,flightQ);
    const fly=t=>terrain(end*t)+(ramp(0)-terrain(0))*(1-t)**3+
      loft*Math.sin(Math.PI*t)**exp;
    const vy=(fly(Math.min(1,u+.001))-fly(Math.max(0,u-.001)))/(.002*flight);
    return {...base,state:'flight',x,y:fly(u),vx:launchSpeed,vy,v:launchSpeed,
      takeoffSpeed,
      landingTime:time>=approach+flight-.32?approach+flight-.32:null,landCountdown:(1-u)*flight};
  }
  const age=time-approach-flight,brake=1-Math.exp(-age*1.5);
  const x=Math.min(runoutEnd-2.3,end+launchSpeed*brake/1.5);
  const landing=row.fall?'Upadek':'Telemark',outStart=approach+flight;
  const touchdownPose=preparedLandingPose({...base,tick:outStart,landingTime:outStart-.32});
  return {...base,state:'outrun',x,y:terrain(x),vx:launchSpeed*(1-brake),vy:0,v:launchSpeed*(1-brake),
    takeoffSpeed,outStart,flightLength:flight,touchdownX:end,touchdownSpeed:launchSpeed,touchdownPose,
    touchdownAngle:Math.atan(slope(terrain,end)),landingImpact:row.fall?14:6,landingQuality:row.fall?0:1,
    distance:row.distance,audiencePoints:row.points,landing,brake:row.fall?0:brake*smooth(.58,1.20,age)};
}
function openPodium() {
  const event=competition?.events[competition.index];
  if(event?.team||!event?.result?.length||replay||(cpuShow&&!cpuShow.summary)) return;
  const medallists=event.result.slice(0,3).map(row=>{
    const careerReward=careerAttempt?(row.human&&careerAttempt.saveFailed?null:
      careerAttempt.payout?.(row.place,event.result.filter(entry=>entry.place===row.place).length)??null):null;
    const cheque=careerReward!==null?(careerReward?prizeLabel(careerReward,'zł'):null):
      competition.mode==='cup'?prizeLabel(podiumPrize(event.result,row.place)):null;
    return {...row,cheque,medal:event.medals?['Złoto','Srebro','Brąz'][row.place-1]:null};
  });
  showPodiumCeremony(event.hill,medallists,worldCupLeader());
}
function openOnlinePodium(hill,rows) {
  const previousHill=activeHill;
  const medallists=rows.map(({profile,points,place})=>({
    ...profile,points,place,appearance:normalizeAthlete(profile),medal:['Złoto','Srebro','Brąz'][place-1]
  }));
  useHill(hill,false);
  Object.assign(conditions,{day:'day',weather:'clear',snowfall:1,trackSnow:0});
  updateConditions();
  $('intro').hidden=true;
  showPodiumCeremony(hill,medallists,null,()=>{
    useHill(previousHill,false);
    roomGame.openRoom();
  });
}
// Short instrumental phrases, transcribed as pitch/duration pairs. No sampled performances.
const awardTunes={
  POL:[116,67,3,69,1,70,4,70,4,70,3,67,1,72,2,70,2,69,2,67,2,65,3,65,1,70,6,69,2,69,4,67,6],
  AUT:[90,72,6,70,2,69,4,69,2,70,2,72,8,70,4,70,2,69,2,69,4,69,4,67,8,67,4,65,8],
  GER:[92,67,6,68,2,70,4,68,4,72,4,70,4,68,2,65,2,67,4,68,2,70,2,72,4,72,4,74,2,75,2,75,4,74,2,72,2,70,8],
  SLO:[120,65,4,70,3,70,1,69,2,69,2,67,4,69,2,69,2,65,3,65,1,67,2,67,2,62,4,64,4,65,12],
  NOR:[97,67,4,67,3,65,1,64,4,62,4,60,4,60,4,62,4,60,4,62,6,62,2,60,4,60,4,57,8],
  FIN:[88,64,2,59,2,62,2,64,6,69,2,71,6,64,2,73,8,69,4,66,6,71,2,69,4,68,4,69,8],
  JPN:[66,62,4,60,4,62,4,64,4,67,4,64,4,62,8,64,4,67,4,69,4,67,2,69,2,74,8],
  SUI:[84,65,3,65,1,65,4,69,4,69,3,67,1,67,8,65,3,65,1,65,4,70,4,70,3,69,1,69,8],
  FRA:[118,62,2,62,3,62,1,67,4,67,4,69,4,69,4,74,6,71,2,67,2,0,1,67,1,71,3,67,1,64,4,72,8],
  ITA:[111,65,3,65,1,65,4,74,4,74,3,75,1,74,4,72,4,70,4,70,3,72,1,70,4,69,4,67,8],
  USA:[86,67,3,64,1,60,4,64,4,67,4,72,8,76,3,74,1,72,4,64,4,66,4,67,8],
  UKR:[80,69,6,69,2,69,2,67,2,69,2,71,2,71,6,69,2,67,4,66,4,64,4,69,4,66,4,67,6],
  SVK:[112,67,2,69,2,70,4,70,4,70,2,70,2,69,2,70,2,72,2,70,2,69,4,67,4,70,2,72,2,74,4,74,4,74,2,74,2],
  BUL:[84,74,4,74,4,72,3,74,1,76,4,73,2,74,2,69,8,70,4,69,8],
  CHN:[96,62,2,67,6,67,2,67,3,67,1,62,2,64,1,66,1,67,4,67,4,0,2,71,2,67,2,69,1,71,1,74,4,74,4,71,3,71,1,67,3,71,1,74,3,71,1,69,4,69,8],
  KAZ:[99,71,3,71,1,74,4,71,3,69,1,67,4,69,4/3,67,4/3,69,4/3,71,4,67,3,66,1,64,4,67,3,67,1,67,4,66,3,67,1,69,4,71,3,74,1,72,4,71,4],
  fanfare:[108,55,3,55,1,60,4,64,4,67,6,64,2,67,4,72,8,71,2,69,2,67,4,72,12]
};
let podiumMusic=null;
function stopPodiumMusic(){
  if(!podiumMusic)return;
  const {bus,sources}=podiumMusic,now=bus.context.currentTime;
  bus.gain.cancelScheduledValues(now);
  bus.gain.setTargetAtTime(0,now,.035);
  for(const source of sources)source.stop(now+.16);
  podiumMusic=null;
}
function playAwardTune(country) {
  stopPodiumMusic();
  if(!controls.sound)return;
  enableFlightAudio();
  if(!flightAudio)return;
  const {context}=flightAudio;
  const [tempo,...notes]=awardTunes[country==='EST'?'FIN':country]??awardTunes.fanfare;
  const bus=context.createGain(),sources=[];
  bus.gain.value=.092;
  bus.connect(flightAudio.arena?.stadium??context.destination);
  podiumMusic={bus,sources};
  const tone=context.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.42,.29,.16,.085,.043]));
  let when=context.currentTime+.27;
  for(let i=0;i<notes.length;i+=2){
    const duration=notes[i+1]*15/tempo;
    if(notes[i])for(const [octave,level] of [[1,1],[.5,.38],[1.003,.24]]){
      const voice=context.createOscillator(),amp=context.createGain();
      voice.setPeriodicWave(tone);
      voice.frequency.value=440*octave*2**((notes[i]-69)/12);
      amp.gain.setValueAtTime(0,when);
      amp.gain.linearRampToValueAtTime(level,when+Math.min(.046,duration*.38));
      amp.gain.linearRampToValueAtTime(level*.68,when+duration*.88);
      amp.gain.exponentialRampToValueAtTime(.0001,when+duration+.25);
      voice.connect(amp);amp.connect(bus);
      voice.start(when);voice.stop(when+duration+.26);sources.push(voice);
    }
    when+=duration;
  }
}
function medal(draw,rank,tick) {
  const rim=['#edb243','#c9dee7','#c67a49'][Math.min(3,rank)-1]||'#edb243';
  const z=.012*Math.sin(5*tick)*Math.exp(-tick*.38);
  for(const side of [-1,1]){
    const edge=(x,y,w)=>[x,y,side*w+(y<1.4?z:0)];
    draw([edge(-.03,1.505,.094),edge(-.03,1.505,.064),edge(.071,1.245,.001),edge(.071,1.245,.036)],'#165b8b');
  }
  for(const [x,r,color] of [[.077,.059,rim],[.079,.047,'#77513b'],[.081,.043,rim]]) {
    const ring=i=>[x,1.22+r*Math.cos(i*Math.PI/8),z+r*Math.sin(i*Math.PI/8)];
    for(let i=0;i<16;i++)draw([[x,1.22,z],ring(i),ring(i+1)],color);
  }
}
function awardConfetti(into) {
  if(ceremony.still||ceremony.time>7.5)return;
  const {x,y,z,prop}=resultsVenue(),t=ceremony.time;
  const colors=['#ffc54d','#f9f8df','#4be4d9','#ed6756','#ffdb71'];
  for(let i=0;i<([84,155,250,320][cameraSettings.quality]??250);i++){
    const a=t-.42-(i%11)*.043-(i%3)*1.28;
    if(a<=0||a>4.1)continue;
    const sign=i%2?1:-1,spin=i*5.7+a*8;
    const dx=sign*(2.45-(1-Math.exp(-a*1.82))*(2.4+2.35*Math.sin(i*12.7)));
    const h=.62+(3.7+.85*Math.cos(i*2.7))*(1-Math.exp(-a*3))-a*1.28;
    if(h<=0)continue;
    const px=x+(3.2+dx+.14*Math.sin(spin*.58))*prop,py=y+h,pz=z+(6.6+.58*Math.sin(i*22.1+a))*prop;
    const point=(u,v)=>[px+u*Math.cos(spin)-v*Math.sin(spin),py+u*Math.sin(spin)+v*Math.cos(spin),pz+v*Math.sin(a*7)];
    face([point(-.012,-.031),point(.012,-.031),point(.012,.031),point(-.012,.031)],colors[i%5],into);
  }
}
function showPodiumCeremony(hill,medallists,leaderBib,onClose=null) {
  const list=$('podium-results');
  list.textContent='';
  for(const row of medallists) {
    const item=document.createElement('li'),title=document.createElement('b'),score=document.createElement('span'),prize=document.createElement('span');
    const flag=document.createElement('span');
    flag.className='flag';flag.dataset.flag=row.country;
    title.textContent=` ${row.place}. ${row.name}`;title.prepend(flag);
    score.textContent=`${row.country} · ${num(row.points)} pkt`;
    prize.className='podium-prize';
    prize.textContent=[row.medal,row.cheque].filter(Boolean).join(' · ');
    item.append(title,score);
    if(prize.textContent) item.append(prize);
    list.append(item);
  }
  $('podium-title').textContent=`Podium · ${hill.name}`;
  $('result').hidden=true;
  $('show-podium').hidden=Boolean(onClose);
  $('podium-panel').hidden=false;
  $('podium-close').textContent=onClose?'Wróć do pokoju':'Wyniki';
  $('cpu-panel').hidden=true;
  const still=!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  ceremony={medallists,leaderBib,time:still?1.95:0,still,onClose};
  const player=medallists.find(row=>row.human);
  if(player&&careerAttempt?.savePodium&&!careerAttempt.saveFailed){
    ceremony.capture=careerAttempt.savePodium;
    ceremony.playerPlace=player.place;
  }
  stopRecordMusic();
  playAwardTune(medallists[0]?.country);
  broadcastMode('podium');cameraReset=true;
}
// Individual prize money in section 5.1 of the FIS World Cup rules for 2026/27.
const cupPrizes=[15000,11500,9000,7000,6000,5000,4400,4000,3600,3200,3000,2800,2600,2400,2250,
  2100,1950,1800,1650,1500,1400,1300,1200,1100,1000,900,800,700,600,500];
function podiumPrize(results,place) {
  const tied=results.filter(row=>row.place===place).length||1;
  return cupPrizes.slice(place-1,place-1+tied).reduce((sum,amount)=>sum+amount,0)/tied;
}
function prizeLabel(amount,currency='EUR') {
  const value=new Intl.NumberFormat('pl-PL',{maximumFractionDigits:2,useGrouping:'always'}).format(amount);
  return `${value.replace(/\u00a0/g,' ')} ${currency}`;
}
function closePodium() {
  if(!ceremony) return;
  stopPodiumMusic();
  const {onClose}=ceremony;
  ceremony=null;
  $('podium-panel').hidden=true;
  if(onClose) {onClose();return;}
  $('result').hidden=!!cpuShow;
  $('cpu-panel').hidden=!cpuShow||cpuShow.summary;
  broadcastMode(cpuShow?'cpu':'result');cameraReset=true;
  showCompetitionTable();
}
function podiumActor(row,index) {
  const {x,y,z,prop}=resultsVenue();
  return {state:'ready',ceremony:true,podiumDetail:!ceremony?.still,x:x+(3.2+[0,1.12,-1.12][index])*prop,y:y-.13+[.52,.41,.31][index]*prop,
    z:z+7.12*prop,yaw:-Math.PI*.5,tick:ceremony?.time??0,podiumSpot:index,v:0,wind:0,windSide:0,skiHand:index===2?-1:1,rank:row.place,cheque:row.cheque,
    appearance:row.appearance??competitionAppearance(row,ceremony?.leaderBib)};
}
function recordFrame(tick=s.tick) {
  const last=recording.frames.at(-1);
  const precise=s.state==='flight'||s.state==='inrun'&&s.x>=-8||
    s.state==='outrun'&&tick-s.outStart<(s.landing==='Upadek'?.48:.12);
  if(last?.state===s.state&&!precise&&tick-last.tick<2*step-1e-8) return;
  const {previous,...frame}=s;
  frame.tick=tick;
  if(last?.tick===tick) recording.frames[recording.frames.length-1]=frame;
  else recording.frames.push(frame);
  if(frame.state==='outrun')recordTrackSample(frame);
}
function captureCareerClip(jump) {
  const frames=recording?.frames;
  if(!frames?.length||!(s.flightStart<s.outStart)) return null;
  const compact=[];
  for(const [i,item] of frames.entries()) {
    const before=compact.at(-1);
    if(!before||i===frames.length-1||before.state!==item.state||item.tick-before.tick>=.042) compact.push(item);
  }
  const {previous,...summary}=s;
  return {jump,summary,recording:{athlete:recording.athlete,conditions:recording.conditions,recordBeforeJump:recording.recordBeforeJump,frames:compact}};
}
const replayFields=['x','y','z','yaw','v','vx','vy','vz','pitch','skiPitch','armFold','wind','windSide','windUp','skiAsym','gust','brake','landCountdown','inrunLean','inrunSway'];
function replayFrame(time,frames=recording.frames,smoothFlight=false) {
  let low=0,high=frames.length-1;
  while(high-low>1) {
    const middle=(low+high)>>1;
    if(frames[middle].tick<=time) low=middle;
    else high=middle;
  }
  const a=frames[low],b=frames[high];
  if(time>=b.tick) return b;
  const t=clamp((time-a.tick)/(b.tick-a.tick),0,1),actor={...a,tick:time};
  for(const key of replayFields) {
    if(Number.isFinite(a[key])&&Number.isFinite(b[key])) actor[key]=mix(a[key],b[key],t);
  }
  if(smoothFlight&&a.state==='flight'&&b.state==='flight'&&b.tick-a.tick<=.28) {
    const interval=b.tick-a.tick,weight=t*t*(3-2*t);
    for(const axis of ['x','y','z']) {
      const along=t*(1-t)*interval;
      actor[axis]=mix(a[axis],b[axis],weight)+along*((1-t)*a['v'+axis]-t*b['v'+axis]);
    }
  }
  return actor;
}
// Drive the LED wall from source time. This never seeks the game or changes the TV replay.
function boardReplay(actor) {
  if(ceremony||actor.outfitPreview||!['outrun','result'].includes(actor.state))return null;
  const source=onlineLive||cpuShow||recording;
  const frames=onlineLive?.flightFrames??recording?.frames;
  const start=actor.flightStart,end=actor.outStart;
  if(!(end>start)||!source||(!cpuShow&&!frames?.length))return null;
  const length=end-start,age=Math.max(0,actor.tick-end);
  const takeoffLength=Math.min(.63,length*.34);
  const landingLength=Math.min(.81,length*.34);
  const takeoffTime=takeoffLength/.72,landingTime=landingLength/.68;
  const flightFollowTime=length-takeoffLength-landingLength;
  const playTime=takeoffTime+flightFollowTime+landingTime;
  function sample(elapsed,aspect=16/9) {
    const offset=Math.max(0,elapsed)%(playTime+.55);
    let time,shot,nextCut;
    if(offset<takeoffTime) {
      time=start+offset*.72;
      shot='Próg';
      nextCut=takeoffTime+flightFollowTime;
    } else if(offset<takeoffTime+flightFollowTime) {
      time=start+takeoffLength+offset-takeoffTime;
      shot='Próg';
      nextCut=takeoffTime+flightFollowTime;
    } else {
      time=offset>=playTime?end:end-landingLength+(offset-takeoffTime-flightFollowTime)*.68;
      shot='Lądowanie';
      nextCut=offset<playTime?playTime:playTime+.55;
    }
    let subject=cpuShow?cpuActor(time):replayFrame(time,frames,!!onlineLive);
    // When contact falls between packets, use the first grounded pose.
    if(time>=end&&subject.state==='flight') {
      const contact=frames?.find(frame=>frame.state==='outrun'&&frame.tick>=end);
      if(contact)subject={...contact,tick:end};
    }
    return {subject,shot,view:tvCamera(subject,shot,aspect),contactHold:offset>=playTime,nextCut:elapsed-offset+nextCut};
  }
  return {source,age,sample};
}
const screenSkis=[];
function boardSkier(frame,appearance){
  const rig={};
  const faces=skier({...frame,appearance},rig,null,screenSkis);
  return {rig,faces};
}
function recordReplayClips(frames) {
  const first=frames[0].tick,last=frames.at(-1).tick,takeoff=s.flightStart,landing=s.outStart;
  if(!(first<takeoff&&takeoff<landing&&landing<last&&Number.isFinite(s.takeoffSpeed))) return null;
  const cut=(takeoff+landing)/2;
  const start=Math.max(first,takeoff-.46),end=Math.min(cut,takeoff+.48);
  const landingStart=Math.max(cut,landing-.60),landingEnd=Math.min(last,landing+(celebratesLanding(s)?landingCelebrationEnd:.86));
  return {
    start,takeoffLength:end-start,takeoffAt:takeoff-start,
    landingStart,landingLength:landingEnd-landingStart,landingAt:landing-landingStart
  };
}
// Source time remains the seek bar's timebase, including during TV slow motion.
let broadcastCPU=true;
function directedShot(t,lip,out,end) {
  // All cuts use source time. A seek or replay speed change always lands on the same view.
  if(t<lip-.72) {
    if(t<1.38&&lip>4)return 'Trener';
    if(t>lip*.61&&t<lip*.61+1.25&&lip>5.6)return 'Wieża';
    return 'Najazd';
  }
  if(t<out-.81)return 'Próg';
  if(t<out+1.12)return 'Lądowanie';
  if(t>out+2.18&&end-out>3.64&&t<out+3.54)return 'Reakcja';
  return 'Wybieg';
}
function tvShot(time) {
  if(replay?.fps) return 'FPS';
  if(!replay?.directed) return '';
  if(replay.focus?.shot==='Lądowanie'&&time>=replay.focus.at-.40&&time<s.outStart)return 'Lądowanie';
  return directedShot(time,s.flightStart,s.outStart,replay.duration);
}
// Source time drives the shot, zoom and playback speed, including after a seek.
function tvFocusWeight(time) {
  const focus=replay?.focus;
  if(!replay?.directed||!focus||tvShot(time)!==focus.shot)return 0;
  return 1-smooth(.065,.39,Math.abs(time-focus.at));
}
function tvRate(time) {
  const lip=time-s.flightStart,land=time-s.outStart;
  const takeoff=smooth(-.45,-.17,lip)*(1-smooth(.25,.55,lip));
  const landing=smooth(-.51,-.24,land)*(1-smooth(.32,.89,land));
  const standard=1-Math.max(.65*takeoff,.62*landing);
  if(tvShot(time)==='Próg'&&lip<.63)return standard;
  return Math.min(standard,1-.76*tvFocusWeight(time));
}
const takeoffTimelinePosition=offset=>100*clamp(.5+offset/.32,0,1);
function updateTakeoffAnalysis(shot) {
  const analysis=$('takeoff-analysis'),time=replay.time,lip=time-s.flightStart;
  analysis.hidden=shot!=='Próg'||lip<-.30||lip>=.63;
  if(analysis.hidden)return;
  const hasInput=Number.isFinite(s.takeoffLead)&&Number.isFinite(s.takeoffTime);
  const pressed=hasInput&&time>=s.takeoffTime;
  const missed=!hasInput&&lip>=lateTakeoffWindow&&s.timing===0;
  const offsetMs=Math.round(-s.takeoffLead*1000);
  const canScore=pressed&&time>=(s.secondButtonTime??s.takeoffTime)&&Number.isFinite(s.timing);
  const readings={
    'analysis-speed':lip<0?'—':takeoffSpeedLabel(s.takeoffSpeed),
    'analysis-timing':pressed?(offsetMs===0?'Na krawędzi':`${Math.abs(offsetMs)} ms ${offsetMs>0?'po krawędzi':'przed krawędzią'}`):missed?'Brak wybicia':'—',
    'analysis-score':canScore?`${timingPercent()}%`:missed?'0%':'—'
  };
  for(const [id,value] of Object.entries(readings)){
    const reading=$(id);
    if(reading.textContent!==value)reading.textContent=value;
  }
  const windowStart=takeoffTimelinePosition(-perfectTakeoffWindow);
  $('analysis-window').style.left=`${windowStart}%`;
  $('analysis-window').style.width=`${50-windowStart}%`;
  const marker=$('analysis-press');
  marker.hidden=!pressed;
  if(pressed)marker.style.left=`${takeoffTimelinePosition(-s.takeoffLead)}%`;
}
function syncReplayRate(rate=replay?.rate??1) {
  const btn=$('replay-rate');
  if(!btn) return;
  btn.value=String(rate);
  btn.textContent=rate<=.26?'¼×':rate<=.55?'½×':'1×';
}
function updateReplay() {
  const shot=tvShot(replay.time);
  if(replay.shot!==shot) cameraReset=true;
  replay.shot=shot;
  updateTakeoffAnalysis(shot);
  const tv=$('tv-cut');
  tv.hidden=!replay.tvAvailable;
  tv.setAttribute('aria-pressed',String(!!replay.directed&&!replay.fps));
  const slow=replay.directed&&!replay.fps&&!replay.manualRate&&tvRate(replay.time)<.92;
  const tvTip=replay.directed&&!replay.fps?'TV · '+shot+(slow?' · Zwolnienie':''):'Realizacja TV';
  if(tv.textContent!=='TV') tv.textContent='TV';
  if(tv.title!==tvTip) tv.title=tvTip;
  const fpsBtn=$('replay-fps');
  if(fpsBtn) {
    fpsBtn.hidden=!!replay.clips;
    fpsBtn.setAttribute('aria-pressed',String(!!replay.fps));
  }
  if(stage) {
    if(replay.fps) stage.dataset.replayFps='';
    else {delete stage.dataset.replayFps;stage.style?.removeProperty?.('--fps-vignette');stage.style?.removeProperty?.('--fps-frost');}
  }
  const clock=`${num(replay.time,2)} s`;
  $('replay-time').textContent=clock;
  $('replay-time').title=`${num(replay.time,2)} / ${num(replay.duration,2)} s`;
  $('replay-seek').value=String(replay.time);
  const toggleBtn=$('replay-toggle');
  const toggleIcon=replay.playing?'❚❚':replay.time>=replay.duration?'↻':'▶';
  const toggleLabel=replay.playing?'Pauza':replay.time>=replay.duration?'Odtwórz ponownie':'Odtwórz';
  if(toggleBtn.textContent!==toggleIcon) toggleBtn.textContent=toggleIcon;
  toggleBtn.title=toggleLabel;
  toggleBtn.setAttribute('aria-label',toggleLabel);
  if(replay.clips) {
    const {start,takeoffLength,landingStart}=replay.clips;
    const landingShot=replay.time>=takeoffLength;
    if(replay.landingShot!==landingShot) cameraReset=true;
    replay.landingShot=landingShot;
    replay.actor=replayFrame(landingShot?landingStart+(replay.time-takeoffLength):start+replay.time);
    const caption=landingShot?
      `${replay.actor.tick>=s.outStart?s.landing:'Lądowanie'} · ${num(s.distance)} m`:
      `Wybicie · ${takeoffSpeedLabel(s.takeoffSpeed)}`;
    if($('replay-phase').textContent!==caption) $('replay-phase').textContent=caption;
    return;
  }
  replay.actor=replayFrame(replay.time);
  const phase=({inrun:'Rozbieg',flight:Math.abs(replay.time-s.flightStart)<.45?'Próg':'Lot',outrun:s.landing,result:s.landing})[replay.actor.state]||'';
  const takeoff=s.takeoffTime??s.flightStart;
  const leadMs=Math.round(s.takeoffLead*1000);
  const score=replay.time>=takeoff?(s.takeoffLead===undefined?'Brak wybicia':
    `Wybicie ${timingPercent()}% · ${s.takeoffLead<0?`${Math.abs(leadMs)} ms po krawędzi`:
      s.takeoffLead>perfectTakeoffWindow?`${leadMs} ms przed krawędzią`:'trafiony próg'}`):'';
  const landingScore=replay.time>=s.outStart&&s.landingLead!==null&&s.landingLead!==undefined?
    `${Math.max(0,Math.round(s.landingLead*1000))} ms przed kontaktem`:'';
  const detail=tvFocusWeight(replay.time)>.18?replay.focus.label:'';
  const phaseEl=$('replay-phase');
  if(phaseEl.textContent!==phase) phaseEl.textContent=phase;
  phaseEl.title=(detail?[phase,detail,landingScore]:[phase,landingScore,score]).filter(Boolean).join(' · ');
  showSpeed(replay.actor);
}
// One video track in WebM. Cluster positions are relative to the Segment payload.
// Keep each encoded frame as a separate block until the final Blob is assembled.
function replayWebM(config,chunks) {
  const bytes=(...values)=>Uint8Array.of(...values);
  function uint(value){
    const digits=[value&255];
    while(value>=256){value=Math.floor(value/256);digits.unshift(value&255);}
    return Uint8Array.from(digits);
  }
  function tag(id,...contents){
    const size=contents.reduce((total,item)=>total+(item.size??item.byteLength),0);
    // Four-byte EBML variable length size, reserved all-ones value excluded.
    if(size>=0x0fffffff)throw new Error('Film przekracza limit rozmiaru.');
    const length=bytes(0x10|(size>>>24),size>>>16,size>>>8,size);
    return new Blob([uint(id),length,...contents]);
  }
  const text=value=>new TextEncoder().encode(value);
  const number=(id,n)=>tag(id,uint(n));
  const header=tag(0x1a45dfa3,number(0x4286,1),number(0x42f7,1),number(0x42f2,4),
    number(0x42f3,8),tag(0x4282,text('webm')),number(0x4287,4),number(0x4285,2));
  const duration=new DataView(new ArrayBuffer(8));
  duration.setFloat64(0,chunks.length*1000/config.framerate);
  const app=text('SKOKI 2027');
  const info=tag(0x1549a966,number(0x2ad7b1,1000000),tag(0x4489,duration),tag(0x4d80,app),tag(0x5741,app));
  const tracks=tag(0x1654ae6b,tag(0xae,number(0xd7,1),number(0x73c5,1),number(0x83,1),
    number(0x23e383,Math.round(1e9/config.framerate)),
    tag(0x86,text(config.codec==='vp8'?'V_VP8':'V_VP9')),
    tag(0xe0,number(0xb0,config.width),number(0xba,config.height))));
  const clusters=[],cues=[];
  let position=info.size+tracks.size,start=0,blocks=[];
  function finishCluster(){
    if(!blocks.length)return;
    const cluster=tag(0x1f43b675,number(0xe7,start),...blocks);
    clusters.push(cluster);
    cues.push(tag(0xbb,number(0xb3,start),tag(0xb7,number(0xf7,1),number(0xf1,position))));
    position+=cluster.size;
    blocks=[];
  }
  for(const {timestamp,key,data} of chunks){
    const ms=Math.round(timestamp/1000);
    if(key){finishCluster();start=ms;}
    const relative=ms-start;
    if(relative>32767||relative<0)throw new Error('Nieprawidłowy czas klatki.');
    blocks.push(tag(0xa3,bytes(0x81,relative>>>8,relative,key?0x80:0),data));
  }
  finishCluster();
  const segment=tag(0x18538067,info,tracks,...clusters,tag(0x1c53bb6b,...cues));
  return new Blob([header,segment],{type:'video/webm'});
}

let videoJob=null;
async function replayCodec(){
  if(!window.VideoEncoder?.isConfigSupported||!window.VideoFrame)return null;
  const source=gpu?.layer||canvas;
  const scale=Math.min(1,1920/Math.max(source.width,source.height),
    Math.sqrt(1920*1080/(source.width*source.height)));
  const width=2*Math.floor(source.width*scale/2),height=2*Math.floor(source.height*scale/2);
  if(!width||!height)return null;
  for(const codec of ['vp09.00.40.08','vp8']){
    const config={codec,width,height,framerate:30,latencyMode:'realtime',
      bitrate:Math.round(clamp(5*width*height,1200000,11000000))};
    try {
      if((await VideoEncoder.isConfigSupported(config)).supported)return config;
    } catch { /* The other codec may still be available. */ }
  }
  return null;
}
function offerReplayVideo(){
  const target=replay,button=$('replay-video');
  button.hidden=true;
  if(target.clips||onlineReview||onlineJump)return;
  replayCodec().then(config=>{
    if(config&&replay===target)button.hidden=false;
  });
}
async function encodeReplay(job,config){
  const surface=document.createElement('canvas');
  surface.width=config.width;surface.height=config.height;
  const pen=surface.getContext('2d',{alpha:false});
  const chunks=[];
  let failure=null;
  const encoder=new VideoEncoder({
    output(chunk){
      const data=new Uint8Array(chunk.byteLength);
      chunk.copyTo(data);
      chunks.push({data,timestamp:chunk.timestamp,key:chunk.type==='key'});
    },
    error(error){failure=error;}
  });
  const fps=config.framerate;
  try {
    encoder.configure(config);
    let time=0,index=0;
    cameraReset=true;
    // Drive the replay clock from the output frame number, independent of screen refresh.
    while(time<job.source.duration){
      if(job.cancelled||replay!==job.copy)return null;
      if(failure)throw failure;
      if(encoder.encodeQueueSize<5){
        replay.time=time;
        updateReplay();
        render(1/fps,1,time);
        const source=gpu?.layer||canvas;
        const scale=Math.min(surface.width/source.width,surface.height/source.height);
        const w=source.width*scale,h=source.height*scale;
        pen.clearRect(0,0,surface.width,surface.height);
        pen.drawImage(source,(surface.width-w)/2,(surface.height-h)/2,w,h);
        const timestamp=Math.round(index*1e6/fps);
        const frame=new VideoFrame(surface,{timestamp,duration:Math.round((index+1)*1e6/fps)-timestamp});
        try {encoder.encode(frame,{keyFrame:index%(fps*2)===0});}
        finally {frame.close();}
        const speed=replay.directed&&!replay.manualRate?tvRate(time):replay.rate;
        time+=speed/fps;
        index++;
        $('video-progress').value=Math.min(1,time/replay.duration);
      }
      await new Promise(resolve=>requestAnimationFrame(resolve));
    }
    await encoder.flush();
    if(job.cancelled)return null;
    if(failure||chunks.length!==index||!chunks[0]?.key)throw failure||new Error('Niepełny zapis filmu.');
    return replayWebM(config,chunks);
  } finally {
    if(encoder.state!=='closed')encoder.close();
  }
}
function finishVideoJob(job){
  if(videoJob!==job)return;
  videoJob=null;
  job.cancelled=true;
  if(replay===job.copy){
    replay=job.source;
    updateReplay();
    cameraReset=true;
    last=0;
  }
  if(job.url)URL.revokeObjectURL(job.url);
  $('video-download').removeAttribute('href');
}
async function exportReplayVideo(){
  if(!replay||replay.clips||onlineReview||onlineJump||videoJob||frameFrozen)return;
  const dialog=$('video-dialog'),progress=$('video-progress'),status=$('video-status');
  const download=$('video-download');
  const job={source:replay,copy:{...replay,playing:false}};
  videoJob=job;
  replay=job.copy;
  progress.hidden=false;
  progress.value=0;
  download.hidden=true;
  status.textContent='Przygotowywanie powtórki · WebM · 30 kl./s · bez dźwięku';
  $('video-close').textContent='Anuluj';
  dialog.showModal();
  updateFlightAudio(s,false);
  try {
    const config=await replayCodec();
    if(job.cancelled)return;
    if(!config)throw new Error('Kodek wideo jest niedostępny.');
    const video=await encodeReplay(job,config);
    if(job.cancelled)return;
    if(!video)throw new Error('Przerwano powtórkę.');
    job.url=URL.createObjectURL(video);
    download.href=job.url;
    download.download='Skoki-2027-'+activeHill.id+'-'+Math.round(s.distance*10)+'dm.webm';
    download.hidden=false;
    const size=video.size<1000000?Math.ceil(video.size/1000)+' kB':num(video.size/1e6,1)+' MB';
    status.textContent='Film gotowy · '+config.width+' × '+config.height+' · '+size+' · bez dźwięku';
    download.focus();
  } catch(error) {
    if(!job.cancelled){
      status.textContent='Nie udało się zapisać filmu. Spróbuj ponownie w mniejszym oknie.';
      console.warn('Eksport powtórki',error);
    }
  } finally {
    if(!job.cancelled){
      progress.hidden=true;
      $('video-close').textContent='Wróć do powtórki';
    }
  }
}
$('video-dialog').addEventListener('close',()=>{if(videoJob)finishVideoJob(videoJob);});
$('replay-video').addEventListener('click',exportReplayVideo);

function setReplayPanelHidden(hidden) {
  if(replay) replay.panelHidden=!!hidden;
  $('replay-panel').hidden=!!hidden;
  if($('replay-show')) $('replay-show').hidden=!hidden;
}
const replayOrbit={yaw:0,pitch:0,zoom:1};
function resetReplayOrbit() {replayOrbit.yaw=0;replayOrbit.pitch=0;replayOrbit.zoom=1;}
function openReplay(record=false,returnToTable=false) {
  if(s.state!=='result'||!recording?.frames.length) return false;
  const clips=record?recordReplayClips(recording.frames):null;
  if(record&&!clips) return false;
  resetReplayOrbit();
  const duration=clips?clips.takeoffLength+clips.landingLength:recording.frames.at(-1).tick;
  replay={time:0,duration,rate:record ? .5 : 1,playing:true,clips,returnToTable,fps:false,panelHidden:false};
  offerReplayVideo();
  replay.tvAvailable=!record&&!careerReview&&s.outStart>s.flightStart;
  replay.directed=replay.tvAvailable&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  $('result').hidden=true;
  broadcastMode(record?'record-replay':null);
  setReplayPanelHidden(false);
  updateReplayMarkers();
  if(record) $('replay-panel').dataset.record='';
  else delete $('replay-panel').dataset.record;
  $('replay-title').textContent=record?'Powtórka rekordu':'Powtórka';
  $('replay-title').hidden=!record;
  $('replay-close').textContent=record?'Pomiń':returnToTable?'Wyniki':'Wynik';
  syncReplayRate(replay.rate);
  $('replay-seek').max=String(replay.duration);
  cameraReset=true;
  updateConditions();
  updateReplay();
  $(record?'replay-close':'replay-toggle').focus?.();
  return true;
}
function startOnlineLive(room,profile,sameHill) {
  const previousHill=onlineLive?.previousHill??activeHill;
  enableFlightAudio();
  if(!sameHill) useHill(room.hill,false,room.wind,room.sideWind);
  const appearance=normalizeAthlete(profile),field=onlineRoundField(room,room.current),windTarget=finalLead(field);
  onlineLive={previousHill,appearance,field,windTarget,flightFrames:[],frames:[],time:null,rate:1,buffering:true,bufferTarget:1.15,actor:{
    ...s,state:'ready',x:initialX,y:ramp(initialX),z:0,wind:room.wind,windSide:room.sideWind??0,appearance,windTarget
  }};
  $('intro').hidden=true;
  broadcastMode('live');
  paintGateStandings(field,true);
  updateWind(onlineLive.actor);
  showSpeed(onlineLive.actor);
  $('online-live-name').textContent='Na żywo · '+appearance.name;
  $('online-live-phase').textContent='Czekamy na start zawodnika…';
  $('online-live-panel').hidden=false;
  cameraReset=true;
}
function addOnlineLiveFrames(frames,arrived=performance.now()) {
  if(!onlineLive) return;
  const live=onlineLive,{appearance,windTarget,frames:buffer}=live;
  const last=buffer.at(-1)?.tick??-1;
  for(const frame of frames) {
    if(frame.tick<=last) continue;
    const actor={...frame,appearance,windTarget,windSide:frame.windSide??0,wind:frame.wind??0,landingTime:frame.landingTime??null};
    if(actor.state==='outrun') {
      actor.touchdownPose=preparedLandingPose({...actor,tick:actor.outStart,landingTime:actor.outStart-.3});
      if(actor.landing==='Upadek'){
        const first=live.flightFrames.findLast(item=>item.state==='outrun')??actor;
        const previous=live.flightFrames.findLast(item=>item.state==='flight')??actor;
        actor.touchdownX=first.touchdownX??first.x;actor.touchdownZ=first.touchdownZ??first.z;
        actor.touchdownYaw=first.touchdownYaw??first.yaw;actor.touchdownSpeed=first.touchdownSpeed??first.v;
        actor.touchdownVx=previous.vx;actor.touchdownVZ=previous.vz;
        actor.fallSide=Math.sign(previous.vz)||(Math.floor(actor.distance)%2?1:-1);
        actor.fallKind=classifyFall(previous.pitch-flightBalance(previous).center,previous.vz,
          previous.landingTime==null?'missing':'impact');
      }
    }
    // Keep the lip and contact even after the rolling network buffer drops older packets.
    if(actor.state==='flight'||(actor.state==='outrun'&&live.flightFrames.at(-1)?.state==='flight')){
      live.flightFrames.push(actor);
    }
    buffer.push(actor);
  }
  if(buffer.at(-1)?.tick>last) {
    if(live.lastArrival!==undefined) {
      const gap=(arrived-live.lastArrival)/1000;
      const target=clamp(.65+gap,1.15,2.1);
      live.bufferTarget=mix(live.bufferTarget,target,target>live.bufferTarget?.52:.10);
    } else {
      $('online-live-phase').textContent='Przygotowanie obrazu…';
    }
    live.lastArrival=arrived;
  }
  if(buffer.length>90) buffer.splice(0,buffer.length-90);
}
function advanceOnlineLive(elapsed) {
  const live=onlineLive,{frames}=live;
  if(!frames.length) return;
  const first=frames[0].tick,end=frames.at(-1).tick;
  if(live.buffering) {
    const start=Math.max(first,live.time??first);
    if(!live.draining&&end-start<live.bufferTarget) return;
    if(live.time===null||live.time<first) cameraReset=true;
    live.time=live.time===null?Math.max(first,end-live.bufferTarget):start;
    live.buffering=false;
  }
  const reserve=end-live.time;
  if(reserve<=0) {
    if(live.draining) live.onDrained?.();
    else {
      live.buffering=true;
      $('online-live-phase').textContent='Wznawianie transmisji…';
    }
    return;
  }
  // The viewer eases toward the target buffer as packets arrive in batches.
  const rate=live.draining?1.08:clamp(1+.26*(reserve-live.bufferTarget+.18),.78,1.17);
  live.rate=mix(live.rate,rate,-Math.expm1(-elapsed/.36));
  live.time=clamp(live.time+elapsed*live.rate,first,end);
  const actor=replayFrame(live.time,frames,true);
  live.actor=actor;
  const label={inrun:'Rozbieg',flight:'Lot',outrun:actor.landing??'Odjazd'}[actor.state];
  const phase=`${label} · ${actor.distance?num(actor.distance)+' m':Math.round(actor.v*3.6)+' km/h'}`;
  if($('online-live-phase').textContent!==phase) $('online-live-phase').textContent=phase;
}
function finishOnlineLive() {
  const live=onlineLive;
  if(frameFrozen&&live) return new Promise(resolve=>{
    live.finishAfterFreeze=()=>finishOnlineLive().then(resolve);
  });
  if(!live?.frames.length) return Promise.resolve();
  live.draining=true;
  const remaining=live.frames.at(-1).tick-(live.time??live.frames[0].tick);
  return new Promise(resolve=>{
    const timer=setTimeout(()=>{
      if(frameFrozen) live.finishAfterFreeze=()=>live.onDrained?.();
      else live.onDrained?.();
    },clamp((remaining+.4)*1000,350,2700));
    live.onDrained=()=>{
      clearTimeout(timer);
      live.onDrained=null;
      resolve();
    };
  });
}
function endOnlineLive() {
  const {previousHill}=onlineLive;
  onlineLive.onDrained?.();
  onlineLive=null;
  $('online-live-panel').hidden=true;
  useHill(previousHill,false);
}
// Some room servers store only the original v1 keys. Compare the lateral
// impulse implied by each field with the recorded change of lateral speed.
// A tie or an insufficient sample keeps the original playback model.
function replayWindModel(room,summary,frames) {
  if(summary.zonedWind)return zonedWind;
  if(summary.spatialWind)return windField;
  let previous,original=0,spatial=0;
  for(const sample of frames) {
    if(sample.state!=='flight')continue;
    if(previous) {
      const dt=sample.tick-previous.tick;
      const mid=key=>(sample[key]+previous[key])*.5;
      const t=mid('tick'),age=t-summary.flightStart;
      const residual=field=>{
        const local=field(room.wind,room.sideWind??0,t+summary.waited,mid('x'),mid('y'),mid('z'));
        return (sample.vz-previous.vz-lateralAcceleration(local.windSide,mid('vz'),age)*dt)**2;
      };
      original+=residual(variableWindAt);
      spatial+=residual(windField);
    }
    previous=sample;
  }
  return spatial<original*.92?windField:variableWindAt;
}
function startOnlineReplay(room,profile,result,{summary,frames}) {
  onlineReview={hill:activeHill};
  useHill(room.hill,false,room.wind,room.sideWind);
  if(Number.isFinite(summary.waited)) {
    const field=replayWindModel(room,summary,frames);
    const source=field===zonedWind?{variableWind:true,baseWind:room.wind,baseWindSide:room.sideWind??0,waited:summary.waited}:{};
    frames=frames.map(frame=>({...source,...frame,...field(room.wind,room.sideWind??0,
      frame.tick+summary.waited,frame.x,frame.y,frame.z)}));
  }
  const lastFlight=frames.findLast(frame=>frame.state==='flight');
  const contact=frames.find(frame=>frame.state==='outrun');
  const skiState={flightStart:summary.flightStart,outStart:summary.outStart,wind:room.wind,windSide:room.sideWind??0,
    lipTime:summary.flightStart,takeoffAngle:summary.takeoffAngle,landing:result.landing,distance:result.distance,
    landingImpact:summary.landingImpact,landingQuality:summary.landingQuality,touchdownAngle:summary.touchdownAngle,
    touchdownX:contact.x,touchdownZ:contact.z,touchdownYaw:contact.yaw,touchdownSpeed:contact.v,touchdownVZ:lastFlight.vz,
    runout:summary.runout,...(result.landing==='Upadek'?{
      touchdownVx:lastFlight.vx,fallSide:Math.sign(lastFlight.vz)||(Math.floor(result.distance)%2?1:-1),
      fallKind:classifyFall(lastFlight.pitch-flightBalance(lastFlight).center,lastFlight.vz,
        lastFlight.landingTime==null?'missing':'impact')
    }:{})};
  const touchdownPose=airPose({...skiState,...lastFlight,...contact,tick:summary.outStart,landCountdown:0,takeoffSpeed:summary.takeoffSpeed});
  s={...s,...summary,...skiState,state:'result',takeoffSpeed:summary.takeoffSpeed};
  recording={athlete:normalizeAthlete(profile),conditions:{day:'day',weather:'clear'},
    frames:frames.map(frame=>({...skiState,...frame,touchdownPose,
      takeoffSpeed:frame.state==='inrun'?undefined:summary.takeoffSpeed}))};
  $('intro').hidden=true;
  openReplay();
  $('replay-title').textContent=`Powtórka · ${profile.name}`;
  $('replay-title').hidden=false;
  $('replay-close').textContent='Pokój';
  $('online-replay-controls').hidden=false;
}
function endOnlineReplay() {
  const {hill}=onlineReview;
  onlineReview=null;
  useHill(hill,false);
}
function startCareerReview(clips,hill,onReturn,selection='last') {
  const hasOtherJump=clips.best&&clips.best!==clips.last;
  const choice=selection==='best'&&hasOtherJump?'best':'last';
  careerReview={clips,onReturn,hill:activeHill,choice};
  useHill(hill,false);
  const clip=clips[choice];
  s={...clip.summary};
  recording=clip.recording;
  $('intro').hidden=true;
  openReplay();
  $('career-review-controls').hidden=!hasOtherJump;
  updateCareerReviewControls();
}
function updateCareerReviewControls() {
  const best=careerReview.choice==='best';
  $('replay-title').textContent=(best?'Najdłuższy skok':'Ostatni skok')+' · '+num(s.distance)+' m';
  $('replay-title').hidden=false;
  $('replay-close').textContent='Powrót';
  $('career-replay-last').setAttribute('aria-pressed',String(!best));
  $('career-replay-best').setAttribute('aria-pressed',String(best));
}
function chooseCareerReplay(choice) {
  if(!careerReview||careerReview.choice===choice||!careerReview.clips[choice]) return;
  const clip=careerReview.clips[choice];
  const time=window.PodmuchCareer.alignedTime(replay.time,careerReview.clips[careerReview.choice],clip);
  careerReview.choice=choice;
  s={...clip.summary};
  recording=clip.recording;
  replay.duration=recording.frames.at(-1).tick;
  updateReplayMarkers();
  $('replay-seek').max=String(replay.duration);
  replay.time=clamp(time,0,replay.duration);
  cameraReset=true;
  updateReplay();
  updateConditions();
  updateCareerReviewControls();
}
function closeReplay() {
  if(!replay) return;
  if(onlineReview) {
    endOnlineReplay();
    roomGame.openRoom();
    return;
  }
  if(careerReview) {
    const review=careerReview;
    careerReview=null;
    useHill(review.hill,false);
    review.onReturn();
    return;
  }
  const record=!!replay.clips,returnToTable=replay.returnToTable;
  cpuShow=replay.cpuSummary??cpuShow;
  replay=null;
  $('replay-panel').hidden=true;
  $('takeoff-analysis').hidden=true;
  if($('replay-show')) $('replay-show').hidden=true;
  if(stage){delete stage.dataset.replayFps;stage.style?.removeProperty?.('--fps-vignette');stage.style?.removeProperty?.('--fps-frost');}
  $('result').hidden=!!cpuShow;
  broadcastMode(cpuShow?'cpu':'result');
  showSpeed(s);
  cameraReset=true;
  updateConditions();
  if(returnToTable&&competitionRoundComplete()) showCompetitionTable();
  else $(record?'watch-record-replay':'watch-replay').focus?.();
}
function seekReplay(time) {
  if(!replay) return;
  replay.time=clamp(time,0,replay.duration);
  replay.playing=false;
  cameraReset=true;
  updateReplay();
}
function toggleReplay() {
  if(!replay) return;
  if(replay.time>=replay.duration) seekReplay(0);
  replay.playing=!replay.playing;
  updateReplay();
}
function replayHighlight(jump,worstAt,worstError) {
  const lip=jump.flightStart,contact=jump.outStart;
  const landing={shot:'Lądowanie',at:contact+.07,label:jump.landing==='Telemark'?'Wykrok i amortyzacja':'Amortyzacja'};
  if(jump.landing==='Podparcie'||jump.landing==='Upadek') {
    // When the preparation started too early, show the actual opening of the stride.
    const early=jump.landingReason==='early'&&Number.isFinite(jump.landingTime);
    if(early&&jump.landingTime<contact-.97&&jump.landingTime>lip+.68)
      return {shot:'Próg',at:jump.landingTime+.12,label:jumpHint(jump)};
    return {...landing,at:early?Math.max(contact-.85,jump.landingTime+.12):contact,
      label:jump.landingReason?jumpHint(jump):'Kontakt ze śniegiem'};
  }
  if(jump.takeoffPower===.5||jump.takeoffLead<0||jump.takeoffLead>perfectTakeoffWindow||jump.timing===0) {
    return {shot:'Próg',at:clamp(jump.takeoffTime??lip,lip-.30,lip+.14),
      label:jump.takeoffPower===.5?'Odbicie z jednej nogi':jump.takeoffLead<0?'Spóźnione odbicie':
        jump.takeoffLead>perfectTakeoffWindow?'Za wczesne odbicie':'Brak wybicia'};
  }
  if(worstAt!=null&&worstError>=1.5)return {shot:'Próg',at:worstAt,label:'Utrata balansu'};
  return landing;
}
function updateReplayMarkers() {
  let worst=null,worstError=0,flightAt=null,flightError=0;
  if(!replay.clips) for(const frame of recording.frames) {
    // Skip automatic extension and the deliberate landing movement.
    if(frame.state!=='flight'||frame.tick<s.flightStart+.94||frame.tick>s.outStart-.40||frame.landingTime!=null)continue;
    const {center,half}=flightBalance(frame);
    const error=Math.max(0,Math.abs(frame.pitch-center)-half);
    if(error>worstError) {worst=frame.tick;worstError=error;}
    // The automatic close-up needs enough room before the landing cut.
    if(frame.tick<s.outStart-.91&&error>flightError) {
      flightAt=frame.tick;flightError=error;
    }
  }
  replay.focus=replay.tvAvailable?replayHighlight(s,flightAt,flightError):null;
  replay.errorAt=worst;
  const dur=Math.max(.001,replay.duration||1);
  const tMark=$('replay-mark-takeoff'),lMark=$('replay-mark-landing');
  const tPos=replay.clips?replay.clips.takeoffAt:(careerReview?s.flightStart:s.takeoffTime??s.flightStart);
  const lPos=replay.clips?replay.clips.takeoffLength+replay.clips.landingAt:s.outStart;
  if(tMark) {
    const show=Number.isFinite(tPos)&&tPos>0&&tPos<dur;
    tMark.hidden=!show;
    if(show) tMark.style.left=`${clamp(tPos/dur*100,2,98).toFixed(2)}%`;
  }
  if(lMark) {
    const show=Number.isFinite(lPos)&&lPos>0&&lPos<dur;
    lMark.hidden=!show;
    if(show) lMark.style.left=`${clamp(lPos/dur*100,2,98).toFixed(2)}%`;
  }
}
function seekReplayMoment(landing) {
  const clips=replay?.clips;
  seekReplay(clips?(landing?clips.takeoffLength+clips.landingAt:clips.takeoffAt):
    (landing?s.outStart:careerReview?s.flightStart:s.takeoffTime??s.flightStart));
}
const takeoffSpeedLabel=speed=>Number.isFinite(speed)?`${num(speed*3.6)} km/h`:'—';
function showSpeed(actor) {
  const locked=Number.isFinite(actor.takeoffSpeed);
  const speed=locked?takeoffSpeedLabel(actor.takeoffSpeed):`${Math.round(actor.v*3.6)} km/h`;
  const label=locked?'Prędkość na progu':'Prędkość';
  if($('speed').textContent!==speed) $('speed').textContent=speed;
  if($('speed-label').textContent!==label) {
    $('speed-label').textContent=label;
    if(locked) $('speed-cell').dataset.locked='';
    else delete $('speed-cell').dataset.locked;
  }
}
function updateTouchActions() {
  const flight=s.state==='flight';
  const canJump=s.state==='inrun'||(flight&&s.takeoffX===undefined&&s.tick-s.lipTime<lateTakeoffWindow);
  const canLand=flight&&!canJump&&s.landingTime===null;
  const label=s.state==='waiting'?'Start':canJump?'Wybij':'Telemark';
  if($('action').textContent!==label) $('action').textContent=label;
  const primary=$('action'),both=$('land-both');
  const disabled=!(s.state==='waiting'||canJump||canLand);
  if(primary.disabled!==disabled) primary.disabled=disabled;
  if(both.hidden!==!flight) both.hidden=!flight;
  if(both.disabled!==!canLand) both.disabled=!canLand;
}
function updateHUD() {
  if(s.tick>=.30&&stage&&!stage.dataset.broadcast&&!stage.dataset.metrics) compactMetrics();
  showSpeed(s);
  updateTouchActions();
  if(s.state==='waiting') {
    const text=`${Math.ceil(startWindow-s.waited)} s`;
    if($('start-seconds').textContent!==text) $('start-seconds').textContent=text;
  } else if(s.state==='flight') {
    const age=s.tick-s.flightStart;
    const {center,half}=flightBalance(s);
    const error=s.pitch-center;
    const touch=stage?.dataset.touchControls!==undefined;
    const asym=s.skiAsym||0;
    const cue=age>=takeoffExtensionTime&&Math.abs(error)<=half?'glide':'';
    if($('hud').dataset.cue!==cue) $('hud').dataset.cue=cue;
    const hint=s.landingTime!==null?(s.landingStyle==='both'?'Przygotowanie obunóż':'Przygotowanie telemarku'):
      age<takeoffExtensionTime?'Wybicie':
      age<.60?(error>half*.75?`Nakryj narty ${touch?'↓':'←'}`:'Wejście w lot'):
      error>half?`Złóż sylwetkę ${touch?'↓':'←'}`:
      error< -half?`Unieś sylwetkę ${touch?'↑':'→'}`:
      !touch&&Math.abs(asym)>=.34?(asym>0?'Skontruj ◀ (Q)':'Skontruj ▶ (E)'):
      s.lowFlight?'Pozycja niska':'Pozycja nośna';
    if($('phase').textContent!==hint) $('phase').textContent=hint;
  }
}
function inrunMotion(actor) {
  return (reducedArcMotion?.matches?actor.inrunLean:actor.inrunSway??actor.inrunLean)??0;
}
function inrunArcReading(actor) {
  const half=inrunBalanceHalf(actor)*.5;
  return {marker:.5+inrunMotion(actor)*.5,left:.5-half,right:.5+half};
}
const flightArcX=t=>7+146*t;
const flightArcY=t=>6+56*t*(1-t);
let flightArcVisual=null;
const reducedArcMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function hideFlightArc() {
  if(!flightArcVisual) return;
  flightArcVisual=null;
  delete $('flight-arc').dataset.side;
  delete $('flight-arc').dataset.phase;
  delete $('flight-arc').dataset.cam;
}
function renderArcGauge(actor,elapsed,reading,phase) {
  const classic=cameraSettings.view===classic2002Camera;
  const span=clamp(width*(classic?.16:.18),classic?86:92,classic?132:144)*1.5;
  const arc=$('flight-arc');
  const visual=flightArcVisual??{...reading};
  const weight=time=>reducedArcMotion?.matches?1:-Math.expm1(-elapsed/time);
  visual.marker=reading.marker;
  for(const edge of ['left','right']) visual[edge]=mix(visual[edge],reading[edge],weight(.064));
  flightArcVisual=visual;

  const start=visual.left,end=visual.right;
  // Keep the full precision filter, but don't repaint the SVG for sub-pixel noise.
  const snap=n=>Math.round(n*100)/100;
  const left=snap(flightArcX(start)),right=snap(flightArcX(end));
  if(visual.zoneLeft!==left||visual.zoneRight!==right) {
    const controlY=flightArcY(start)+28*(1-2*start)*(end-start);
    $('flight-arc-zone').setAttribute('d',`M${left} ${snap(flightArcY(start))} Q${snap((left+right)*.5)} ${snap(controlY)} ${right} ${snap(flightArcY(end))}`);
    visual.zoneLeft=left;visual.zoneRight=right;
  }
  const cx=snap(flightArcX(visual.marker)),cy=snap(flightArcY(visual.marker));
  const marker=$('flight-arc-marker');
  if(visual.cx!==cx){marker.setAttribute('cx',cx);visual.cx=cx;}
  if(visual.cy!==cy){marker.setAttribute('cy',cy);visual.cy=cy;}
  if(arc.dataset.phase!==phase)arc.dataset.phase=phase;
  const camTag=classic?'classic2002':'';
  if((arc.dataset.cam||'')!==camTag){if(camTag)arc.dataset.cam=camTag;else delete arc.dataset.cam;}
  if(visual.span!==span){arc.style.width=`${span}px`;visual.span=span;}
  const side=visual.marker<start?'left':visual.marker>end?'right':'center';
  if(arc.dataset.side!==side) arc.dataset.side=side;
}
function renderInrunArc(actor,elapsed) {
  renderArcGauge(actor,elapsed,inrunArcReading(actor),actor.state);
}
function renderFlightArc(actor,elapsed) {
  const balance=flightBalance(actor);
  const range=Math.max(9,balance.half*2.25);
  const marker=clamp(.5+((actor.pitch-balance.center)/range)*.5,0,1);
  const sweetHalf=clamp((balance.half/range)*.5,.08,.32);
  renderArcGauge(actor,elapsed,{marker,left:.5-sweetHalf,right:.5+sweetHalf},'flight');
}
const hostNations={
  'career-small':'POL','career-medium':'POL','career-iron':'POL','career-fis-szczyrk':'POL',
  'career-stams':'AUT','career-villach':'AUT','career-falun':'SWE','career-falun-large':'SWE',
  'career-predazzo-lh':'ITA','career-predazzo-nh':'ITA','career-frenstat':'CZE','career-einsiedeln':'SUI',
  'career-kranj':'SLO','career-hinterzarten':'GER','career-rasnov':'ROU','career-kandersteg':'SUI',
  'career-notodden':'NOR','career-klingenthal-large':'GER','career-zhangjiakou':'CHN',
  'career-brotterode':'GER','career-iron-mountain':'USA',zakopane:'POL',wisla:'POL',szczyrk:'POL',srednia:'POL',oberstdorf:'GER',garmisch:'GER',
  titisee:'GER',willingen:'GER',innsbruck:'AUT',bischofshofen:'AUT',planica:'SLO',vikersund:'NOR',
  oslo:'NOR',lillehammer:'NOR',lahti:'FIN','lahti-duza':'FIN',ruka:'FIN',engelberg:'SUI',sapporo:'JPN','lake-placid':'USA'};
function crowdReaction(actor) {
  if(actor.ceremony)return .37+.48*(1-smooth(1.7,5,actor.tick));
  const country=actor.appearance?.country??recording?.athlete?.country;
  const home=country&&country===hostNations[activeHill.id];
  const target=actor.windTarget;
  const chasing=Number.isFinite(target?.leader);
  if(actor.state==='flight') {
    const dist=distanceAtX(actor.x);
    const progress=dist/activeHill.k;
    const hsSwell=smooth(activeHill.k*.94,activeHill.hs*1.02,dist)*.22;
    const close=chasing?smooth(.78,1,dist/Math.max(1,targetDistance(actor))):0;
    return Math.min(1.05,smooth(.05,.70,actor.tick-actor.flightStart)*(mix(.10,.56,smooth(.38,.98,progress))+
      hsSwell+(home?.14:0)+close*(home?.26:.14)));
  }
  if(actor.state==='waiting'||actor.state==='ready') return .035;
  if(actor.outStart===undefined||(actor.state!=='outrun'&&actor.exitAge===undefined)) return 0;
  const age=actor.tick-actor.outStart;
  const distance=(actor.distance??0)/activeHill.k;
  const hsBonus=(actor.distance??0)>=activeHill.hs?.16:0;
  const strength=actor.landing==='Upadek'?.08:actor.crowdRecord?1:
    Math.min(1.08,mix(.19,actor.landing==='Telemark'?.98:actor.landing==='Podparcie'?.38:.75,smooth(.84,1.04,distance))+hsBonus);
  if(actor.landing==='Upadek') return strength*(1-smooth(.22,1.3,age));
  const leads=chasing&&actor.audiencePoints+target.previous>target.leader;
  const surge=leads?smooth(.38,.96,age)*(1-smooth(3.1,6.6,age))*(home?.45:.31):0;
  return Math.min(1.25,strength*(home?1.24:.94)*smooth(0,.20,age)*(1-smooth(home?3:2,5.5,age))+surge);
}
function landingShock(actor) {
  const speed=normalLandingSpeed(actor);
  const control=actor.landing==='Telemark'?mix(1,.70,actor.landingQuality??1):1;
  return smooth(2,13,speed)*control;
}
function takeoffContact(actor) {
  const age=actor.tick-(actor.flightStart??Infinity);
  const power=clamp(actor.timing??0,0,1);
  return {age,power};
}
function landingApproach(actor) {
  if(actor.state!=='flight'||actor.x<0||actor.vy>=0) return 0;
  const gap=Math.max(0,actor.y-terrain(actor.x));
  return smooth(.33,.86,actor.tick-(actor.flightStart??actor.tick))*
    (1-smooth(.25,6.1*hillHeight,gap));
}
function skiContact(actor) {
  const age=actor.tick-(actor.outStart??Infinity);
  const touching=actor.state==='outrun'&&age>=0;
  const fall=actor.landing==='Upadek',shock=landingShock(actor);
  // A fall also throws up snow as the athlete and equipment slide across it.
  const impact=touching&&age<(fall?1.18:.65)?
    (fall?mix(1.36,1.78,shock):mix(.55,1.42,shock)*(actor.landing==='Telemark'?.78:1)):0;
  const skid=touching&&!fall?
    smooth(.05,.85,actor.brake??0)*smooth(1.5,15,actor.v):0;
  return {age,impact,skid,fall,release:takeoffContact(actor).power};
}
let flightAudio=null,recordNoticeTimer=null,recordMusic=null;
const recordNoticeSeconds=4,recordClipSeconds=20,recordFadeStart=16,recordMusicEnabled=false;
function stopRecordMusic() {
  if(recordMusic) {
    recordMusic.stop();
    recordMusic=null;
  }
}
function clearRecordNotice() {
  if(recordNoticeTimer!==null) clearTimeout(recordNoticeTimer);
  recordNoticeTimer=null;
  $('record-notice').hidden=true;
  stopRecordMusic();
}
function showRecordNotice(actor) {
  clearRecordNotice();
  $('record-notice-title').textContent=careerAttempt?'Nowy rekord kariery na skoczni!':'Nowy rekord skoczni!';
  $('record-notice-distance').textContent=`${num(actor.distance)} m · ${activeHill.name}`;
  $('record-notice').hidden=false;
  recordNoticeTimer=setTimeout(()=>{
    recordNoticeTimer=null;
    if(!frameFrozen) $('record-notice').hidden=true;
  },recordNoticeSeconds*1000);
  if(!recordMusicEnabled||!controls.sound||!flightAudio?.recordBuffer) return;
  const {context,recordBuffer}=flightAudio;
  recordBuffer.then(buffer=>{
    if(!buffer||s!==actor||recordNoticeTimer===null||frameFrozen||!controls.sound||document.hidden||context.state!=='running') return;
    const source=context.createBufferSource(),gain=context.createGain();
    const now=context.currentTime;
    const offset=Math.random()*Math.max(0,buffer.duration-recordClipSeconds);
    source.buffer=buffer;
    gain.gain.setValueAtTime(0,now);
    gain.gain.linearRampToValueAtTime(.48,now+.05);
    gain.gain.setValueAtTime(.48,now+recordFadeStart);
    gain.gain.linearRampToValueAtTime(0,now+recordClipSeconds);
    const arena=context.createBiquadFilter();
    arena.type='lowpass';
    arena.frequency.value=2400;
    arena.Q.value=.55;
    const reflections=[[.075,.15],[.147,.085],[.235,.035]].map(([seconds,level])=>{
      const delay=context.createDelay(.3),reflection=context.createGain();
      delay.delayTime.value=seconds;
      reflection.gain.value=level;
      source.connect(delay);
      delay.connect(reflection);
      reflection.connect(arena);
      return [delay,reflection];
    });
    source.connect(gain);
    arena.connect(gain);
    gain.connect(flightAudio.arena?.stadium??context.destination);
    source.onended=()=>{
      source.disconnect();gain.disconnect();arena.disconnect();
      for(const [delay,reflection] of reflections) {
        delay.disconnect();reflection.disconnect();
      }
      if(recordMusic===source) recordMusic=null;
    };
    recordMusic=source;
    source.start(now,offset,recordClipSeconds);
  }).catch(()=>{});
}
// Position sources in camera space. The native listener stays at the origin,
// facing -Z, so a replay camera cut moves all emitters on the same audio clock.
function arenaAudio(context){
  if(!context.createPanner)return null;
  try {
    function emitter(reference,rolloff){
      const pan=context.createPanner();
      if(!pan.positionX)throw new Error('AudioParam');
      pan.panningModel='equalpower';
      pan.distanceModel='inverse';
      pan.refDistance=reference;
      pan.rolloffFactor=rolloff;
      pan.connect(context.destination);
      return pan;
    }
    const athlete=emitter(9,.085),stadium=emitter(43,.22);
    const stands=context.createGain();
    const left=emitter(29,.21),right=emitter(29,.21);
    // Two sections of the crowd arriving at slightly different times.
    const diffuse=context.createDelay(.05);
    diffuse.delayTime.value=.019;
    stands.gain.value=.60;
    stands.connect(left);
    stands.connect(diffuse);
    diffuse.connect(right);
    let next=0;
    function update(actor,view){
      const now=context.currentTime;
      if(now<next)return;
      next=now+1/45;
      const {eye,right:horizontal,up,forward}=view;
      function place(node,x,y,z){
        const relative=[x-eye[0],y-eye[1],z-eye[2]];
        node.positionX.setTargetAtTime(dot(relative,horizontal),now,.042);
        node.positionY.setTargetAtTime(dot(relative,up),now,.042);
        node.positionZ.setTargetAtTime(-dot(relative,forward),now,.042);
      }
      place(athlete,actor.x,actor.y+.65,actor.z??0);
      const base=terrain(176*hillScale),edge=landingWidth(190*hillScale)+7*hillWidth;
      place(left,clamp(actor.x,163*hillScale,222*hillScale),base+3,-edge);
      place(right,clamp(actor.x,163*hillScale,205*hillScale),base+3,edge);
      place(stadium,runoutEnd,base+8,0);
    }
    return {athlete,stands,stadium,update};
  }catch{return null;}
}
function enableFlightAudio() {
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!controls.sound||!Audio) return;
  try {
    if(!flightAudio) {
      const context=new Audio();
      const arena=arenaAudio(context);
      const buffer=context.createBuffer(1,context.sampleRate*2,context.sampleRate);
      const samples=buffer.getChannelData(0);
      for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
      const noise=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain();
      noise.buffer=buffer;noise.loop=true;
      filter.type='lowpass';filter.frequency.value=750;
      gain.gain.value=0;
      noise.connect(filter);filter.connect(gain);gain.connect(arena?.athlete??context.destination);
      noise.start();
      // Leave the main airflow attached to the athlete. A separate narrow
      // band reaches the listener from the upwind side of the current view.
      const rush=context.createBiquadFilter(),rushGain=context.createGain();
      const pan=context.createStereoPanner?.();
      rush.type='bandpass';rush.Q.value=.72;
      rushGain.gain.value=0;
      noise.connect(rush);rush.connect(rushGain);
      if(pan) {rushGain.connect(pan);pan.connect(context.destination);}
      else rushGain.connect(arena?.athlete??context.destination);
      const murmur=context.createBiquadFilter(),crowd=context.createGain();
      murmur.type='bandpass';murmur.frequency.value=370;murmur.Q.value=.57;
      crowd.gain.value=0;
      noise.connect(murmur);murmur.connect(crowd);crowd.connect(arena?.stands??context.destination);

      const skiFilter=context.createBiquadFilter(),skiGain=context.createGain();
      skiFilter.type='bandpass';skiFilter.frequency.value=790;skiFilter.Q.value=.58;
      skiGain.gain.value=0;
      noise.connect(skiFilter);skiFilter.connect(skiGain);skiGain.connect(arena?.athlete??context.destination);

      const clapBuffer=context.createBuffer(1,Math.round(context.sampleRate*2.4),context.sampleRate);
      const clapSamples=clapBuffer.getChannelData(0);
      let seed=72187;
      const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
      for(let i=0;i<92;i++) {
        const offset=Math.floor(random()*clapSamples.length);
        const length=Math.round(context.sampleRate*(.024+random()*.038));
        const decay=Math.exp(-5/length);
        for(let j=0,amp=.20+random()*.24;j<length;j++,amp*=decay) {
          clapSamples[(offset+j)%clapSamples.length]+=(random()*2-1)*amp;
        }
      }
      const claps=context.createBufferSource(),clapFilter=context.createBiquadFilter(),applause=context.createGain();
      claps.buffer=clapBuffer;claps.loop=true;
      clapFilter.type='bandpass';clapFilter.frequency.value=1240;clapFilter.Q.value=.55;
      applause.gain.value=0;
      claps.connect(clapFilter);clapFilter.connect(applause);applause.connect(arena?.stands??context.destination);
      claps.start();
      flightAudio={context,arena,filter,gain,rush,rushGain,pan,crowd,applause,skiFilter,skiGain,skiLevel:0,skiPitch:790,
        crowdLevel:0,clapLevel:0,active:false,sound:null};
      if(window.SkokiBoot) {
        flightAudio.recordBuffer=window.SkokiBoot.soundtrack()
          .then(data=>data?context.decodeAudioData(data.slice(0)):null).catch(()=>null);
      } else if(window.PodmuchRecordMusic) {
        const bytes=Uint8Array.from(atob(window.PodmuchRecordMusic),char=>char.charCodeAt(0));
        flightAudio.recordBuffer=context.decodeAudioData(bytes.buffer).catch(()=>null);
      }
    }
    if(flightAudio.context.state==='suspended') flightAudio.context.resume().catch(()=>{});
  } catch {}
}
// Short two-note stadium horn, routed through the existing crowd bus so
// pause, mute and leaving the stadium silence the tail as well.
function stadiumHorn(audio) {
  const {context,crowd}=audio;
  const now=context.currentTime;
  const body=context.createBiquadFilter();
  body.type='lowpass';body.frequency.value=1050;body.connect(crowd);
  for(const [pitch,delay] of [[233,.02],[349,.11]]) {
    const source=context.createOscillator(),gain=context.createGain();
    const t=now+delay;
    source.type='sawtooth';
    source.frequency.setValueAtTime(pitch*.96,t);
    source.frequency.linearRampToValueAtTime(pitch,t+.07);
    source.frequency.linearRampToValueAtTime(pitch*.987,t+.57);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.043,t+.065);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.72);
    source.connect(gain);gain.connect(body);
    source.start(t);source.stop(t+.75);
  }
}
function flightSound(actor,view=windView) {
  const balance=flightBalance(actor);
  const turbulence=smooth(balance.half,16,Math.abs(actor.pitch-balance.center));
  const open=smooth(4,17,actor.pitch);
  const wind=actor.wind||0,side=actor.windSide||0;
  const speed=smooth(16,35,Math.hypot((actor.vx||0)+wind,actor.vy||0,(actor.vz||0)-side));
  const onset=smooth(0,.27,actor.tick-(actor.flightStart??0));
  const approach=landingApproach(actor);
  const across=(wind*view.z+side*view.x)/Math.max(.1,Math.hypot(view.x,view.z));
  const gust=smooth(.05,1,Math.abs(actor.gust??0));
  return {
    pan:Math.round(-82*clamp(across/2,-1,1))/100,
    level:Math.round(1000*(.037+.025*speed+.013*open+.023*turbulence)*(.32+.68*onset)*(1-.20*approach))/1000,
    tone:25*Math.round((480+320*speed+380*open+510*turbulence)/25),
    rush:Math.round(1000*(.026*smooth(.08,1.8,Math.abs(across))+.019*gust)*(.68+.32*speed))/1000
  };
}
function snowContactSound(actor) {
  if(actor.state==='inrun') {
    const speed=smooth(.3,Math.max(14,inrunSpeed*.93),actor.v??0);
    return {level:.049*speed,pitch:mix(530,1980,speed)};
  }
  if(actor.state==='flight') {
    const {age,power}=takeoffContact(actor);
    const release=smooth(-.004,.012,age)*(1-smooth(.024,.135,age));
    return {level:release*mix(.026,.092,power),pitch:mix(780,1680,power)};
  }
  if(actor.state==='outrun') {
    const {age,impact,skid}=skiContact(actor);
    const telemark=actor.landing==='Telemark';
    const strike=smooth(0,.012,age)*(1-smooth(.041,telemark?.24:.36,age))*impact;
    return {level:strike*(telemark?.107:.149)+skid*.094,
      pitch:mix(1380,570,clamp((impact-.50)*1.37,0,1))*(1-smooth(0,.20,age))+
        mix(770,1640,skid)*smooth(0,.20,age)};
  }
  return null;
}
function updateFlightAudio(actor,playing) {
  if(!flightAudio) return;
  const {context,filter,gain,crowd,applause,skiFilter,skiGain}=flightAudio;
  const response=playing&&controls.sound?crowdReaction(actor)*(actor.ceremony?.48:1):0;
  if(actor.state!=='outrun')flightAudio.horn=false;
  else if(!flightAudio.horn&&response>.62&&actor.tick-actor.outStart>.31&&actor.tick-actor.outStart<1.2&&
    actor.landing==='Telemark'&&actor.distance>=activeHill.k&&!replay) {
    flightAudio.horn=true;
    stadiumHorn(flightAudio);
  }
  const surge=playing&&controls.sound&&actor.state==='flight'?
    landingApproach(actor)*mix(.09,.34,smooth(activeHill.k*.65,activeHill.hs,distanceAtX(actor.x))):0;
  const crowdLevel=Math.round((response+surge)*100)/100;
  const clapLevel=actor.outStart!==undefined||actor.ceremony?Math.max(0,crowdLevel-.22):0;
  if(crowdLevel!==flightAudio.crowdLevel||clapLevel!==flightAudio.clapLevel) {
    crowd.gain.setTargetAtTime(crowdLevel*.31,context.currentTime,.10);
    applause.gain.setTargetAtTime(clapLevel*.48,context.currentTime,.10);
    flightAudio.crowdLevel=crowdLevel;flightAudio.clapLevel=clapLevel;
  }
  const surface=playing&&controls.sound?snowContactSound(actor):null;
  const inrun=actor.state==='inrun';
  let skiLevel=surface?.level??0,skiPitch=surface?.pitch??flightAudio.skiPitch;
  skiLevel=Math.round(skiLevel*1000)/1000;
  skiPitch=Math.round(skiPitch/25)*25;
  if(skiLevel!==flightAudio.skiLevel) {
    skiGain.gain.setTargetAtTime(skiLevel,context.currentTime,inrun?.035:skiLevel?.018:.025);
    flightAudio.skiLevel=skiLevel;
  }
  if(skiLevel&&skiPitch!==flightAudio.skiPitch) {
    skiFilter.frequency.setTargetAtTime(skiPitch,context.currentTime,.045);
    flightAudio.skiPitch=skiPitch;
  }
  const active=controls.sound&&playing&&actor.state==='flight'&&actor.tick-actor.flightStart>=0;
  if(!active&&!flightAudio.active) return;
  const sound=active?flightSound(actor):{pan:0,level:0,tone:750,rush:0};
  const old=flightAudio.sound;
  const now=context.currentTime;
  if(old?.tone!==sound.tone) {
    filter.frequency.setTargetAtTime(sound.tone,now,.075);
    flightAudio.rush.frequency.setTargetAtTime(930+sound.tone*.85,now,.065);
  }
  if(old?.level!==sound.level)gain.gain.setTargetAtTime(sound.level,now,active?.075:.032);
  if(old?.rush!==sound.rush)flightAudio.rushGain.gain.setTargetAtTime(sound.rush,now,.046);
  if(old?.pan!==sound.pan)flightAudio.pan?.pan.setTargetAtTime(sound.pan,now,.064);
  flightAudio.active=active;flightAudio.sound=sound;
}
document.addEventListener?.('visibilitychange',()=>{
  if(document.hidden) {
    stopRecordMusic();stopPodiumMusic();
    updateFlightAudio(s,false);
  }
});

const canvas=$('scene'), ctx=canvas.getContext('2d',{alpha:false});
const stage=document.querySelector('.game');
const touchLayout=window.matchMedia?.('(any-pointer: coarse), (max-width: 650px)');
const phoneResultLayout=window.matchMedia?.(
  '(pointer: coarse) and (hover: none) and (orientation: portrait) and (max-width: 540px), '+
  '(pointer: coarse) and (hover: none) and (orientation: landscape) and (max-height: 540px)');
function selectPhoneResultTab(tab) {
  if(!phoneResultActive) return;
  $('result').dataset.resultTab=tab;
  $('phone-result-judges').setAttribute('aria-pressed',String(tab==='judges'));
  $('phone-result-standings').setAttribute('aria-pressed',String(tab==='standings'));
  $('phone-result-details').setAttribute('aria-pressed',String(tab==='details'));
  $('result-details').open=tab==='details';
  $('phone-result-content').scrollTop=0;
}
let phoneResultActive=false;
function setResultsFolded(folded){
  if(afterJump)afterJump.folded=folded;
  const result=$('result'),button=$('result-handle');
  result.parentElement.toggleAttribute('data-folded',folded);
  result.inert=folded;
  button.textContent=folded?'Wyniki ︿':'⌄';
  button.setAttribute('aria-expanded',String(!folded));
  button.setAttribute('aria-label',folded?'Pokaż wyniki':'Zwiń wyniki');
  if(folded)$('phone-result-more').open=false;
}
$('result-handle').addEventListener('click',()=>{
  if(!phoneResultActive)return;
  if(afterJump)afterJump.manualResults=true;
  setResultsFolded(!$('result').inert);
});
$('result').addEventListener('pointerdown',()=>{
  if(afterJump&&phoneResultActive)afterJump.manualResults=true;
});
function foldAfterRelease(sequence){
  if(phoneResultActive&&!sequence.manualResults&&!sequence.folded&&
     sequence.time>=sequence.recovery+releaseTimes[1]+releaseDuration+2)setResultsFolded(true);
}
function updatePhoneResultLayout() {
  const active=Boolean(phoneResultLayout?.matches);
  if(active===phoneResultActive) return;
  phoneResultActive=active;
  const result=$('result'),group=result.parentElement,content=$('phone-result-content');
  const standings=$('result-standings'),judges=$('result-judges'),details=$('result-details');
  const actions=$('result-actions'),more=$('phone-result-more');
  const actionIds=['again','competition-table','show-podium','watch-replay','watch-record-replay','show-venue','return-menu'];
  group.toggleAttribute('data-phone-result',active);
  setResultsFolded(false);
  if(afterJump)foldAfterRelease(afterJump);
  if(active) {
    content.append(judges,details,standings);
    $('phone-result-menu').append(...actionIds.filter(id=>id!=='again'&&id!=='watch-replay').map($));
    selectPhoneResultTab('judges');
  } else {
    details.open=false;
    $('final-result').before(judges);
    $('phone-result-tabs').before(details);
    result.after(standings);
    more.before(...actionIds.map($));
  }
}
phoneResultLayout?.addEventListener?.('change',updatePhoneResultLayout);
$('phone-result-judges').addEventListener('click',()=>selectPhoneResultTab('judges'));
$('phone-result-details').addEventListener('click',()=>selectPhoneResultTab('details'));
$('phone-result-standings').addEventListener('click',()=>selectPhoneResultTab('standings'));
$('phone-result-menu').addEventListener('click',event=>{
  if(event.target.closest('button')) $('phone-result-more').open=false;
});
updatePhoneResultLayout();
let touchDetected=(window.navigator?.maxTouchPoints??0)>0;
function updateTouchLayout() {
  if(!stage) return;
  if(touchDetected||touchLayout?.matches) stage.dataset.touchControls='';
  else delete stage.dataset.touchControls;
}
touchLayout?.addEventListener?.('change',updateTouchLayout);
stage?.addEventListener('pointerdown',event=>{
  if(touchDetected||event.pointerType!=='touch') return;
  touchDetected=true;
  updateTouchLayout();
});
updateTouchLayout();
const snowCanvas=$('snow-screen'),snowContext=snowCanvas.getContext('2d');
const wideCamera=7;
const orbitCamera=8;
const classic2002Camera=9;
const cameraNames=['Za skoczkiem','Transmisja','Panorama','Z boku','Od przodu','Z góry','Strefa wyników','Szerokie ujęcie','Orbita 360°','Klasyczna 2002'];
const fixedView=view=>view===2||view===6;
const minZoom=28,maxZoom=155;
const dayNames={dawn:'Świt',day:'Dzień',sunset:'Zachód słońca',night:'Noc · reflektory'};
const weatherNames={clear:'Bezchmurnie',overcast:'Pochmurno',snow:'Opady śniegu',fog:'Mgła'};
const conditionOptions={day:dayNames,weather:weatherNames};
const savedConditions=stored('podmuch-conditions',{});
const conditionMode=Object.fromEntries(Object.entries(conditionOptions).map(([key,names])=>
  [key,Object.hasOwn(names,savedConditions[key])?savedConditions[key]:'mixed']));
const conditions={};
function pickCondition(key) {
  const choice=conditionMode[key];
  if(choice!=='mixed') {conditions[key]=choice;return;}
  const pool=Object.keys(conditionOptions[key]).filter(value=>value!==conditions[key]);
  conditions[key]=pool[Math.floor(Math.random()*pool.length)];
}
// A seeded front crosses the hill over a competition. Groom the tracks between rounds.
function meetWeather(stage=competition.stage,index=competition.jumps.size){
  if(careerAttempt?.fixedWeather)return {day:'day',weather:'clear',snowfall:1,trackSnow:0};
  const random=competitionRandom(-104,'forecast');
  const daylight=Object.keys(dayNames)[Math.floor(random()*4)];
  const day=conditionMode.day==='mixed'?daylight:conditionMode.day;
  const progress=clamp(index/Math.max(1,(competition.order?.length||competition.roster.length)-1),0,1);
  const phase=({trial:0,qual:.08,first:.32,second:.5,third:.67,final:.76})[stage]??0;
  const front=phase+.24*progress;
  let weather=conditionMode.weather,arrival=0;
  if(weather==='mixed'){
    const pattern=Math.floor(random()*4);
    arrival=pattern===2?.18:.52;
    weather=pattern===0?(front<.45?'clear':'overcast'):pattern===1?(front<.35?'fog':'overcast'):
      front<arrival?'overcast':'snow';
  }
  const snow=weather==='snow',snowfall=snow?.33+.67*smooth(arrival,1,front):1;
  const exposure=clamp((front-Math.max(phase,arrival))/.24,0,1);
  return {day,weather,snowfall,trackSnow:snow?exposure*snowfall:0};
}
function setMeetWeather(){
  Object.assign(conditions,meetWeather());
  updateConditions();
}
function rerollConditions() {
  Object.assign(conditions,{trackSnow:0,snowfall:1});
  for(const key of Object.keys(conditionOptions)) pickCondition(key);
  updateConditions();
}
function updateConditions() {
  const active=replay?recording.conditions:conditions;
  const sp=snowPhysics(active,activeHill),hp=hillPhysics(activeHill);
  const snowInfo=`${sp.tempText} · ${sp.label} · ${hp.altitude} m n.p.m.`;
  $('conditions').title=`${dayNames[active.day]} · ${weatherNames[active.weather]} · ${snowInfo}`;
  const full=Object.keys(conditionMode).every(key=>conditionMode[key]==='mixed')?
    'Losowa pogoda i pora':`${weatherNames[conditionMode.weather]||'Losowa pogoda'} · ${dayNames[conditionMode.day]||'Losowa pora'}`;
  $('menu-weather').title=`Pogoda i pora dnia: ${full} (${snowInfo})`;
  $('menu-conditions').textContent=Object.keys(conditionMode).every(key=>conditionMode[key]==='mixed')?sp.tempText:
    conditionMode.weather!=='mixed'&&conditionMode.day!=='mixed'?`${weatherNames[conditionMode.weather]} · ${sp.tempText}`:
    `${weatherNames[conditionMode.weather]??dayNames[conditionMode.day]??'Losowa'} · ${sp.tempText}`;
  $('snow-screen').hidden=active.weather!=='snow'||Boolean(gpu?.usesRig);
  if(stage) {
    stage.dataset.day=active.day;
    stage.dataset.weather=active.weather;
    stage.dataset.renderer=gpu?.usesRig?'full':'fallback';
  }
}
const frameLimit=25;
const cameraPoseLimits=[['zoom',minZoom,maxZoom],['height',-6,12],['angle',-180,180]];
const cameraFrameLimits=[['frameX',-frameLimit,frameLimit],['frameY',-frameLimit,frameLimit]];
const cameraPresetLimits=[...cameraPoseLimits,...cameraFrameLimits];
const cameraPresetFields=cameraPresetLimits.map(([key])=>key);
const cameraDefaults={view:3,zoom:111.42,height:9.41,angle:12.94,frameX:-22.39,frameY:0,quality:isDesktopApp?3:1,adaptive:!isDesktopApp};
const neutralCameraPreset={zoom:100,height:0,angle:0,frameX:0,frameY:0};
let cameraSettings={...cameraDefaults};
try {
  const saved=stored('podmuch-camera',null);
  if(saved) for(const [key,min,max] of [['view',0,cameraNames.length-1],...cameraPresetLimits,['quality',0,3]]) {
    if(Number.isFinite(saved[key])) {
      const value=clamp(saved[key],min,max);
      cameraSettings[key]=key==='view'||key==='quality'?Math.round(value):value;
    }
  }
  cameraSettings.adaptive=cameraSettings.quality===1;
  if(saved?.webgpu===true&&window.navigator?.gpu)cameraSettings.webgpu=true;
} catch {}
const favoriteCameraKey='podmuch-camera-favorite';
function cameraPreset(value) {
  if(!value||!cameraPoseLimits.every(([key])=>Number.isFinite(value[key]))) return null;
  return Object.fromEntries(cameraPresetLimits.map(([key,min,max])=>
    [key,Number.isFinite(value[key])?clamp(value[key],min,max):cameraDefaults[key]]));
}
function favoriteCamera() {
  const saved=stored(favoriteCameraKey,null);
  if(!Number.isInteger(saved?.view)||saved.view<0||saved.view>=cameraNames.length||saved.view===6) return null;
  const preset=cameraPreset(saved);
  return preset?{view:saved.view,...preset}:null;
}
Object.assign(cameraSettings,favoriteCamera());
const savedPresets=stored('podmuch-camera-views',{});
const cameraPresets={};
for(let i=0;i<cameraNames.length;i++) {
  const preset=cameraPreset(savedPresets?.[i]);
  if(preset) cameraPresets[i]=preset;
}
let jumpingView=cameraSettings.view===6?3:cameraSettings.view;
function saveCamera() {
  cameraPresets[cameraSettings.view]=Object.fromEntries(cameraPresetFields.map(key=>[key,cameraSettings[key]]));
  remember('podmuch-camera-views',cameraPresets);
  remember('podmuch-camera',cameraSettings);
}
const wrapAngle=angle=>((angle+180)%360+360)%360-180;
function rotateCamera(delta) {
  cameraSettings.angle=wrapAngle(cameraSettings.angle+delta);
}
function useCamera(index,preset=null) {
  if(index!==6) jumpingView=index;
  if(index!==cameraSettings.view||preset) {
    cameraPresets[cameraSettings.view]=Object.fromEntries(cameraPresetFields.map(key=>[key,cameraSettings[key]]));
    const framing=preset??cameraPresets[index]??(index===3?cameraDefaults:neutralCameraPreset);
    for(const key of cameraPresetFields) cameraSettings[key]=framing[key];
  }
  cameraSettings.view=index;
  $('menu-camera-name').textContent=cameraNames[index];
  saveCamera();
}
let width=0,height=0,ratio=1;
const normalize=v=>{const l=Math.hypot(...v)||1;return v.map(n=>n/l);};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const subtract=(a,b)=>a.map((n,i)=>n-b[i]);
const mesh=[];
const hillsideInrun=[],towerInrun=[];
const point=(x,y,z)=>[x,y,z];
const finishes={concrete:1,wood:2,steel:3,glass:4,fir:5,bark:6,fabric:7,quilt:8,oak:9,
  coated:10,rubber:11,cast:12,cover:13,insert:14,sello:15,skoki:16,direction:17};
const paletteFinish=new Map();
const face=(list,color,into=mesh,material=0,normals=null,finish=0,texcoords=null)=>
  into.push({list,color,material,normals,finish,texcoords});
function box(x,y,z,dx,dy,dz,colors,into=mesh,finish=paletteFinish.get(colors)??0) {
  const a=point(x,y,z), b=point(x+dx,y,z), c=point(x+dx,y,z+dz), d=point(x,y,z+dz);
  const e=point(x,y+dy,z), f=point(x+dx,y+dy,z), g=point(x+dx,y+dy,z+dz), h=point(x,y+dy,z+dz);
  const panel=(points,tone)=>{
    // Local dimensions keep formwork and runoff aligned with the top of each pour.
    const wall=finish===finishes.cast&&tone!==0;
    const span=tone===1?dx:dz;
    face(points,colors[tone],into,0,null,finish,wall?[[0,dy],[span,dy],[span,0],[0,0]]:null);
  };
  panel([e,f,g,h],0);panel([a,b,f,e],1);panel([b,c,g,f],2);panel([c,d,h,g],1);panel([d,a,e,h],2);
}
function strip(a,b,z0,z1,f,color,material=0,finish=0) {
  const normal=x=>[slope(f,x),-1,0];
  face([point(a,f(a),z0),point(b,f(b),z0),point(b,f(b),z1),point(a,f(a),z1)],color,mesh,material,z0<z1?[normal(a),normal(b),normal(b),normal(a)]:null,finish);
}
let seed=71431;
function random() {seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
const hallColors=['#dbe3e8','#697783','#526674'];
const steel=['#9aabb5','#677982','#455665'];
const red=['#c94634','#a8312e','#84272d'];
paletteFinish.set(hallColors,finishes.concrete);
paletteFinish.set(steel,finishes.steel);
const baseLandingWidth=x=>7+Math.min(Math.max(x,0),146)*.108-5.8*smooth(206,baseRunoutEnd,x);
const scaledWidth=(z,width)=>Math.sign(z)*(Math.min(3,Math.abs(z))+Math.max(0,Math.abs(z)-3)*width);
const crossWidth=z=>scaledWidth(z,hillWidth);
const landingWidth=x=>crossWidth(baseLandingWidth(x/hillScale));
function towerDrop(x,z) {
  return 28*smooth(-132,-106,x)*(1-smooth(-88,-14,x))*(1-smooth(10,55,Math.abs(z)));
}
function baseSnowfield(x,z,tower=false) {
  const t0=clamp((x+5)/9,0,1);
  const approach=baseRamp(Math.min(x,0))-mix(3.6,6.8,clamp((x+90)/95,0,1));
  const center=mix(approach,baseTerrain(Math.max(0,x))-.5,t0*t0*(3-2*t0));
  const side=Math.abs(z), edge=x<0?3.2:baseLandingWidth(x);
  const t=clamp((side-edge)/34,0,1);
  const bank=(x<100?-1:1)*3+Math.sin(x*.044+z*.08)*6+Math.cos(x*.037-z*.065)*3;
  return center+t*t*bank-(tower?towerDrop(x,z):0);
}
const snowfield=(x,z)=>baseSnowfield(x/hillScale,Math.sign(z)*(Math.min(3,Math.abs(z))+Math.max(0,Math.abs(z)-3)/hillWidth),activeHill.inrun==='tower')*hillHeight;
function fieldNormal(x,z,tower=false) {
  return normalize([(baseSnowfield(x+.2,z,tower)-baseSnowfield(x-.2,z,tower))/.4,-1,(baseSnowfield(x,z+.2,tower)-baseSnowfield(x,z-.2,tower))/.4]);
}
for(let x=-132;x<308;x+=4) {
  for(let z=-132;z<132;z+=6) {
    const corners=[[x,z],[x+4,z],[x+4,z+6],[x,z+6]];
    const ground=(into,tower)=>face(corners.map(([a,b])=>point(a,baseSnowfield(a,b,tower),b)),'#e5e9ed',into,1,corners.map(([a,b])=>fieldNormal(a,b,tower)));
    if(corners.some(([a,b])=>towerDrop(a,b)>0)) {
      ground(hillsideInrun,false);
      ground(towerInrun,true);
    } else ground(mesh,false);
  }
}
const graphite=['#516979','#33495b','#1c3244'];
const brushed=['#e1e9ed','#9eb1bf','#7b8f9e'];
const boardCovers=[
  ['#eff6fa',finishes.insert],['#123958',finishes.skoki],
  ['#edf4f7',finishes.sello],['#b8273c',finishes.direction]
];
const boardSequence=[1,0,0,3,2,1,1,2,0,3,1,0];

// Sweep a closed profile between two stations, following the slope and the changing width.
function paddedBoard(start,end,at,index,reverse,height) {
  const [ink,print]=boardCovers[boardSequence[index%boardSequence.length]];
  const gap=Math.min(.012,(end-start)*.04);
  const a=start+gap,b=end-gap;
  const section=u=>[
    at(u,-.055,-.075),at(u,.077,-.075),at(u,.098,.035),
    at(u,.098,height-.065),at(u,.077,height-.012),at(u,.035,height),
    at(u,-.035,height),at(u,-.077,height-.012),at(u,-.098,height-.065),at(u,-.098,.035)
  ];
  const left=section(a),right=section(b);
  for(let i=1;i<left.length;i++) {
    const next=(i+1)%left.length;
    const quad=[left[i],right[i],right[next],left[next]];
    if((i===2||i===8)&&end-start>1.3) {
      const u=(i===8)===reverse?1:0,v=i===8?0:1;
      face(quad,ink,mesh,0,null,print,[[u,v],[1-u,v],[1-u,1-v],[u,1-v]]);
    } else {
      face(quad,i===1||i===9?'#273d50':ink,mesh,0,null,finishes.cover);
    }
  }
  for(const cap of [left,right]) face(cap,'#33465a',mesh,0,null,finishes.cover);
  const snow=(u,side)=>at(u,side*(.074+.014*Math.sin(u*2.9+side)),
    height+.036+.017*Math.sin(u*5.2)+.007*Math.cos(u*8.3+side));
  const l=snow(start,-1),r=snow(start,1),p=snow(end,-1),q=snow(end,1);
  face([l,r,q,p],'#edf5ff',mesh,1);
  face([left[7],right[7],p,l],'#d6e5f1',mesh,1);
  face([left[4],right[4],q,r],'#d6e5f1',mesh,1);
}
function landingBoard(a,b,side) {
  const at=(x,depth,h)=>[x,terrain(x)+h,side*(landingWidth(x)+depth)];
  paddedBoard(a,b,at,Math.round(a/2),side>0,.64);
  // Rubber spline closes the vertical joint. Steel uprights sit outside the skier's path.
  const [x,y,z]=at(a,0,0);
  box(x,y-.05,z-.085,.027,.65,.17,graphite,mesh,finishes.rubber);
  if(a%4===0) {
    const back=z+side*.16;
    box(x,y-.16,back-.045,.086,.79,.09,brushed,mesh,finishes.coated);
    box(x-.022,y+.46,back-.065,.13,.11,.13,graphite,mesh,finishes.coated);
  }
}
const beamPaint=['#6387a0','#285271','#203c58'];
function inrunBeam(x,end,z,low,high,half,colors,finish=finishes.coated,into=mesh) {
  const profile=u=>{
    const y=ramp(u);
    return [[u,y+low,z-half],[u,y+low,z+half],[u,y+high,z+half],[u,y+high,z-half]];
  };
  const a=profile(x),b=profile(end);
  for(let i=0;i<4;i++) {
    const j=(i+1)%4;
    face([a[i],b[i],b[j],a[j]],colors[i===2?0:i===0?2:1],into,0,null,finish);
  }
  if(end===-takeoffClearance||end===0) face(b,colors[2],into,0,null,finish);
}
function deckEdge(x,side) {
  const end=x+1,z=side*2.27;
  inrunBeam(x,end,z,-.69,.035,.065,beamPaint);
  inrunBeam(x,end,z,-.73,-.635,.123,graphite);
  inrunBeam(x,end,z,-.075,.066,.108,brushed);
  // Raised rim and a continuous brushed-aluminium divider along the two walkways.
  inrunBeam(x,end,side*1.042,.016,.047,.045,brushed);
  if(x%2===0) {
    const y=ramp(x);
    box(x,y-.63,z+side*.08-.013,.054,.54,.026,brushed,mesh,finishes.coated);
    for(const h of [-.54,-.17]) {
      box(x+.005,y+h,z+side*.105-.012,.045,.045,.024,graphite,mesh,finishes.coated);
    }
  }
  if(x>=-takeoffClearance) return;
  if(end===-takeoffClearance) box(end-.092,ramp(end),z-.048,.092,.89,.096,brushed,mesh,finishes.coated);
  inrunBeam(x,end,z,.185,.27,.046,beamPaint);
  inrunBeam(x,end,z,.83,.92,.058,graphite);
  inrunBeam(x,end,z,.916,.947,.05,brushed);
  if(x%2===0) {
    const y=ramp(x);
    box(x,y,z-.048,.092,.89,.096,brushed,mesh,finishes.coated);
    box(x-.03,y+.061,z-.094,.16,.11,.188,graphite,mesh,finishes.coated);
    box(x-.012,y+.74,z-.06,.118,.10,.12,beamPaint,mesh,finishes.coated);
  }
}
const inrunTrackTop=.030,takeoffStripeTop=.042;
for(let x=-108;x<0;x++) {
  const b=x+1;
  strip(x,b,-2.3,2.3,ramp,'#d4e4ee',1);
  strip(x,b,-1.06,1.06,q=>ramp(q)+.012,'#edf3f6',5);
  for(const side of [-1,1]) {
    const a=side*1.02,border=side*2.24;
    strip(x,b,Math.min(a,border),Math.max(a,border),q=>ramp(q)+.015,'#324f64',0,finishes.rubber);
    if(x%2===0) strip(x,x+.016,Math.min(a,border),Math.max(a,border),q=>ramp(q)+.017,'#1b303f');
    strip(x,b,side*1.16-.024,side*1.16+.024,q=>ramp(q)+.021,'#f1b643');
  }
  for(const z of [-.34,.20]) {
    strip(x,b,z-.035,z+.165,q=>ramp(q)+.020,'#6f9aac');
    strip(x,b,z,z+.13,q=>ramp(q)+.024,'#c2dce6');
    strip(x,b,z+.017,z+.113,q=>ramp(q)+.027,'#d0e3ed',6);
    strip(x,b,z+.004,z+.015,q=>ramp(q)+.029,'#8baebd');
    strip(x,b,z+.114,z+.127,q=>ramp(q)+inrunTrackTop,'#e6f2f7',6);
  }
  for(const sign of [-1,1]) {
    const z=sign*2.27;
    deckEdge(x,sign);
    if(x%8===0) {
      const bottom=snowfield(x,z), y=ramp(x)-.52;
      box(x,bottom,z-.31,.48,y-bottom,.62,steel,hillsideInrun,finishes.coated);
      box(x-.28,bottom-.05,z-.52,1.03,.36,1.04,hallColors,hillsideInrun,finishes.cast);
      if(sign<0) box(x-.11,y-.47,-2.6,.38,.38,5.2,steel,hillsideInrun,finishes.coated);
      const braceZ=z+sign*.12;
      beam([x+.24,bottom+.40,braceZ],[x+5.6,ramp(x+5.6)-.64,braceZ],.09,brushed,hillsideInrun,finishes.coated);
      beam([x+.24,bottom+.40,braceZ],[x-2.9,ramp(x-2.9)-.64,braceZ],.09,brushed,hillsideInrun,finishes.coated);
      box(x-.056,bottom+.29,z-.38,.59,.19,.76,graphite,hillsideInrun,finishes.coated);
    }
  }
}
strip(-.2,0,-2.28,2.28,q=>ramp(q)+.037,'#bd4939');
strip(-.065,0,-2.28,2.28,q=>ramp(q)+takeoffStripeTop,'#fff1bc');
{
  const faceX=-.062,half=2.29,foot=terrain(0)-.17,top=ramp(faceX);
  const concrete=['#c4c9ca','#a9afb2','#979da1'];
  box(faceX-.49,foot,-half,.49,top-foot,2*half,concrete,mesh,finishes.cast);
  // Individual formwork bays with recessed joints, anchor holes and edge columns.
  for(let i=0;i<4;i++) {
    const z=-2.20+i*1.10;
    box(faceX-.006,foot,z,.024,top-foot-.54,1.083,concrete,mesh,finishes.cast);
    for(const h of [-.85,-1.99]) for(const u of [.16,.93]) {
      const hole=[];
      for(let j=0;j<8;j++) {
        const angle=j*Math.PI/4;
        hole.push([faceX+.021,top+h+.029*Math.cos(angle),z+u+.029*Math.sin(angle)]);
      }
      face(hole,'#5b6876',mesh,0,null,finishes.cast);
    }
  }
  for(const sign of [-1,1]) {
    const z=sign*2.23;
    box(-.60,foot,z-.111,.59,top-foot-.41,.222,graphite,mesh,finishes.coated);
    box(-.038,top-1.13,z-.085,.034,.65,.17,red,mesh,finishes.coated);
    beam([-2.99,ramp(-2.99)-.68,z],[-.50,top-2.25,z],.095,brushed,mesh,finishes.coated);
  }
  box(-.43,top-.56,-2.36,.41,.53,4.72,beamPaint,mesh,finishes.coated);
  box(-.34,top-.56,-2.39,.33,.079,4.78,brushed,mesh,finishes.coated);
  box(-.23,top-.124,-2.38,.22,.11,4.76,red,mesh,finishes.coated);
  for(const z of [-1.94,-1.45,-.98,0,.98,1.45,1.94]) {
    box(-.027,top-.35,z-.032,.02,.064,.064,brushed,mesh,finishes.coated);
  }
  box(-.104,top-1.77,-1.42,.076,.75,2.84,graphite,mesh,finishes.coated);
  face([[-.023,top-1.73,1.38],[-.023,top-1.73,-1.38],[-.023,top-1.06,-1.38],[-.023,top-1.06,1.38]],
    '#163956',mesh,0,null,finishes.skoki,[[0,1],[1,1],[1,0],[0,0]]);
}
for(let x=-103;x<-78;x++) {
  const y=ramp(x);
  box(x,y-.05,-3.65,.98,.24,1.27,steel,mesh,finishes.coated);
  box(x,y+.19,-3.58,.91,.036,1.15,graphite,mesh,finishes.rubber);
  box(x+.91,y+.19,-3.58,.07,.036,1.15,brushed,mesh,finishes.coated);
  if(x%2===0) box(x,y+.18,-3.67,.07,.87,.09,steel);
  strip(x,x+1,-3.69,-3.58,q=>ramp(q)+.94,'#778b98');
}
const towerConcrete=['#c4cbd0','#a5aeb6','#85919e'];
paletteFinish.set(towerConcrete,finishes.cast);
function startHouse(into,tower) {
  const x=-109.3,front=-100.2,length=front-x,near=-2.72,far=tower?-8.28:-7.30;
  const depth=near-far,y=ramp(front)-.52,roof=ramp(x)+1.55;
  const wall=tower?['#b5c3ce','#657885','#3f586b']:['#706158','#665247','#594d47'];
  const glass=['#c4dce7','#66889e','#496b84'];
  const wallFinish=tower?finishes.coated:finishes.oak;
  const base=Math.min(baseSnowfield(x,far,tower),baseSnowfield(front,near,tower))-.48;
  box(x+.25,base,far+.20,length-.5,y-base,depth-.4,towerConcrete,into);
  box(x,y-.05,far,length,.42,depth,wall,into,wallFinish);
  box(x,y+.37,far,length,roof-y-.37,.21,wall,into,wallFinish);
  box(x,y+.37,far,.25,roof-y-.37,depth,wall,into,wallFinish);
  box(front-.20,y+.37,far,.20,roof-y-.37,depth,wall,into,wallFinish);
  for(let col=0;col<5;col++) {
    const u=x+.19+col*1.77,z=near-.165;
    box(u,y+.37,z,1.58,1.02,.16,wall,into,wallFinish);
    box(u,y+1.39,z,1.58,roof-y-1.64,.16,glass,into,finishes.glass);
    box(u+1.57,y+.37,z-.02,.21,roof-y-.36,.22,steel,into,finishes.coated);
  }
  for(let z=far+.34;z+.82<near;z+=1.02) {
    box(front+.017,y+1.38,z,.075,roof-y-1.67,.82,glass,into,finishes.glass);
    box(front+.092,y+2.42,z,.026,.067,.82,steel,into,finishes.coated);
  }
  box(x-.41,roof,far-.42,length+.87,.31,depth+.56,['#e4eaf0','#aebecb','#718293'],into);
  box(front-.22,roof-.55,far-.25,.35,.37,depth+.32,['#63819a','#2f526e','#2e4961'],into);
  letters('START',[front+.143,roof-.21,far+depth/2],[0,-1],.047,'#e9f3fa',into);
  const edge=-4.76;
  for(let q=front-.26;q<-94.4;q+=.8) {
    const h=ramp(q)-.04;
    box(q,h-.22,edge,.82,.21,1.94,steel,into);
    box(q,h,edge,.075,.88,.083,steel,into);
    box(q,h+.83,edge-.012,.89,.058,.104,steel,into);
  }
}
for(let x=-103;x<-13;x+=1.5) {
  const end=x+1.5;
  for(const z of [-1.82,1.82]) {
    const p=(q,depth)=>[q,ramp(q)-depth,z];
    face([p(x,.57),p(end,.57),p(end,2.45),p(x,2.45)],'#667f96',towerInrun,0,null,finishes.coated);
    inrunBeam(x,end,z,-2.48,-2.31,.085,graphite,finishes.coated,towerInrun);
    const outer=z+Math.sign(z)*.072;
    const rib=(u,h)=>[u,ramp(u)-h,outer];
    beam(rib(x,.69),rib(x,2.33),.047,brushed,towerInrun,finishes.coated);
    beam(rib(x,.69),rib(end,2.33),.056,beamPaint,towerInrun,finishes.coated);
    if(z>0) face([p(x,2.45),p(end,2.45),[end,ramp(end)-2.45,-z],[x,ramp(x)-2.45,-z]],'#6e7e8c',towerInrun,0,null,finishes.coated);
  }
}
for(const [x,width] of [[-95,3.6],[-73,2.6],[-49,2.35],[-25,2.2]]) {
  const y=baseSnowfield(x,0,true)-.30,top=ramp(x+width*.6)-2.30;
  box(x-width/2,y,-1.42,width,top-y,2.84,towerConcrete,towerInrun);
  box(x-width*.64,top-.23,-2.27,width*1.28,.64,4.54,steel,towerInrun);
}
for(let x=0;x<runoutEnd;x+=2) {
  const b=x+2,w=landingWidth(x),nextW=landingWidth(b);
  const aNormal=[slope(terrain,x),-1,0],bNormal=[slope(terrain,b),-1,0];
  for(let i=-1;i<1;i++) {
    face([point(x,terrain(x),w*i),point(b,terrain(b),nextW*i),point(b,terrain(b),nextW*(i+1)),point(x,terrain(x),w*(i+1))],'#edf2f6',mesh,2,[aNormal,bNormal,bNormal,aNormal]);
  }
  if(x<takeoffClearance) continue;
  for(const sign of [-1,1]) {
    const sections=sign<0?[[x,b]]:[[x,Math.min(b,baseExitX-exitOpeningBefore)],[Math.max(x,baseExitX+exitOpeningAfter),b]];
    for(const [a,end] of sections) {
      if(a>=end) continue;
      landingBoard(a,end,sign);
    }
  }
}
const runoutHalfWidth=landingWidth(runoutEnd);
const endPanels=Math.round(runoutHalfWidth*2/2.6);
for(let i=0;i<endPanels;i++) {
  const edge=n=>mix(-runoutHalfWidth,runoutHalfWidth,n/endPanels);
  const at=(z,depth,h)=>[runoutEnd+depth,terrain(runoutEnd)+h,z];
  paddedBoard(edge(i),edge(i+1),at,i,false,1.00);
  box(runoutEnd+.10,terrain(runoutEnd)-.1,edge(i)-.065,.16,1.02,.13,graphite,mesh,finishes.coated);
}
for(let z=-16;z<16;z+=2.65) {
  strip(runoutEnd-10,runoutEnd-9.68,z,z+1.64,q=>terrain(q)+.019,'#769cae');
}
const digits=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
function signNumber(x,y,z,value,into) {
  const text=String(value), size=.11;
  box(x+.008,y-.038,z-.865,.132,.926,1.73,graphite,into,finishes.coated);
  box(x,y,z-.83,.023,.85,1.66,['#e7edf2','#e7edf2','#f1f5f8'],into,finishes.coated);
  for(let i=0;i<text.length;i++) for(let j=0;j<15;j++) if(digits[Number(text[i])][j]==='1') {
    const a=z+(i*4+j%3-(text.length*4-1)/2)*size,b=y+(.70-Math.floor(j/3)*size);
    face([point(x-.01,b,a),point(x-.01,b,a+size),point(x-.01,b-size,a+size),point(x-.01,b-size,a)],'#292f41',into);
  }
}
function tree(x,z,scale) {
  const y=snowfield(x,z)-.25;
  const palettes=[['#315647','#27493c','#426356'],['#4a6957','#365343','#587569'],['#376053','#314e46','#47675c']];
  const colors=palettes[Math.floor(random()*palettes.length)];
  box(x-.06,y,z-.07,.12,scale*.48,.14,['#635648','#645548','#4e4641'],mesh,finishes.bark);
  const phase=random()*Math.PI,sparse=random()<.32,spread=.77+random()*.30;
  const close=Math.abs(z)<34,tiers=Math.abs(z)<52?5:3;
  const lean=.025*scale*Math.sin(x*.69+z*.31);
  for(let tier=0;tier<tiers;tier++) {
    const bottom=y+(tier*(.67/tiers)+.17+(random()-.5)*.052)*scale;
    const tip=bottom+scale*(.34-tier*.033),radius=scale*(.215-tier*(.168/tiers))*spread;
    const base=Array.from({length:10},(_,i)=>{
      const angle=i*Math.PI*2/10+phase+tier*.7,r=radius*(i%2?.53+random()*.32:.86+random()*.27)*(close?.78:1);
      return point(x+r*Math.cos(angle),bottom+(random()-.5)*scale*.095,z+r*Math.sin(angle));
    });
    const tipPoint=point(x+lean*(tier+1)/5,tip,z-lean*(tier+1)/8);
    for(let i=0;i<base.length;i++) {
      const a=base[i],b=base[(i+1)%base.length];
      face([a,b,tipPoint],colors[i%3],mesh,0,null,finishes.fir);
      if((!sparse&&i%4!==0)||i%3===0) {
        const snowEdge=(p,t)=>p.map((n,j)=>mix(n,tipPoint[j],t)+(j===1?.049:0));
        face([snowEdge(a,.16+random()*.37),snowEdge(b,.18+random()*.38),point(tipPoint[0],tip+.04,tipPoint[2])],tier%2?'#bccbd2':'#d8e2e8',mesh,1);
      }
    }
    if(!close||tier===4) continue;
    const branchStart=mesh.length;
    for(let b=0;b<7;b++) {
      const heading=phase+tier*.81+b*(2*Math.PI/7)+(random()-.5)*.42;
      const dx=Math.cos(heading),dz=Math.sin(heading),reach=radius*(.88+random()*.34);
      const tipY=bottom+scale*(random()-.56)*.058;
      const branch=(along,side,yy)=>[x+dx*reach*along-dz*reach*side,yy,z+dz*reach*along+dx*reach*side];
      const root=branch(.13,0,bottom+scale*.118);
      const ridge=branch(.58,0,tipY+scale*.089);
      const tip=branch(1.05,0,tipY);
      const outer=branch(.72,.26,tipY+scale*.009),inner=branch(.68,-.24,tipY+scale*.021);
      const needles=(points,shade)=>face(points,colors[shade%3],mesh,0,null,finishes.fir);
      needles([root,outer,ridge],b);needles([root,ridge,inner],b+1);
      needles([ridge,outer,tip],b+1);needles([ridge,tip,inner],b+2);
      const fork=(b+tier)%2?1:-1;
      needles([ridge,branch(.80,fork*.28,tipY+.045*scale),branch(1.13,fork*.18,tipY-.023*scale)],b+2);
      if(!sparse||b%3===0) {
        const a=branch(.33,0,bottom+scale*.098);
        const s1=branch(.69,.112,tipY+scale*.054),s2=branch(.72,-.126,tipY+scale*.051);
        const load=branch(.58,0,tipY+scale*.101);
        face([a,s1,load,s2],tier%2?'#cedee5':'#e2ecf1',mesh,1);
        face([load,s1,branch(.90,0,tipY+scale*.040),s2],'#dbe6ed',mesh,1);
      }
    }
    for(let i=branchStart;i<mesh.length;i++) mesh[i].detail=96;
  }
}
const liftZ=-57;
const venueBuildings=[
  [96,-73,11,7,1],[111,68,12,8,2],[126,-84,11,7,2],[143,-68,15,9,2],[145,76,9,6,2],
  [167,65,17,9,2],[177,-77,13,8,2],[196,-68,12,7,2],[202,59,13,7,1],
  [218,67,16,8,2],[235,-68,15,8,2],[246,62,12,8,2],[265,-49,12,8,2],
  [277,11,16,11,3],[277,-20,12,9,2],[291,34,15,8,2],[290,-44,16,9,2]
];
for(let i=0;i<420;i++) {
  const x=-119+random()*416,sign=random()<.5?-1:1;
  const outside=x<0?17:x<64?landingWidth(x)+9:landingWidth(x)+24;
  let z=sign*(outside+random()*82);
  if(i%7===0 && x<45) z=sign*(outside+2+random()*6);
  const scale=3.8+random()*7.5;
  if(x>-106&&x<72&&Math.abs(z-liftZ)<7) continue;
  if(Math.abs(x-220)<6&&Math.abs(z+43)<5) continue;
  if(venueBuildings.some(([bx,bz,length,depth])=>x>bx-2&&x<bx+length+2&&z>bz-2&&z<bz+depth+2)) continue;
  const drop=towerDrop(x,z),first=mesh.length;
  tree(x,z,scale);
  if(x>79&&x<99&&z>19&&z<36) {mesh.length=first;continue;}
  mesh[first+1].spruce=true;
  for(let j=first+5;j<mesh.length;j++)mesh[j].legacyTree=true;
  if(drop>0) {
    const trees=mesh.splice(first);
    hillsideInrun.push(...trees);
    for(const face of trees) towerInrun.push({...face,list:face.list.map(([x,y,z])=>[x,y-drop,z])});
  }
}
function beam(p,q,r,colors,into=mesh,finish=paletteFinish.get(colors)??0) {
  const axis=normalize(subtract(q,p)), across=normalize(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])), up=cross(across,axis);
  const corners=center=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([u,v])=>center.map((n,i)=>n+r*(u*across[i]+v*up[i])));
  const a=corners(p),b=corners(q);
  for(let i=0;i<4;i++) face([a[i],b[i],b[(i+1)%4],a[(i+1)%4]],colors[i%3],into,0,null,finish);
}
const lampPositions=[];
for(const [x,z,aimX=x+7,aimY=x<0?ramp(x):terrain(x)] of [[-92,4.2],[-60,-4.5],[-32,5],[-23,-6,0,ramp(0)],[75,-24],[124,28],[168,-33],[195,34],[224,-31]]) {
  const y=snowfield(x,z);
  const drop=towerDrop(x,z);
  if(drop>0) box(x,y-drop,z,.20,drop+.02,.21,steel,towerInrun);
  lampPositions.push({source:[x,y+8.18,z-Math.sign(z)*1.30],target:[aimX,aimY-.7,0]});
  const side=Math.sign(z),front=z-side*1.29;
  for(const dx of [-.21,.21])box(x+dx-.042,y,z-.05,.084,8.38,.10,steel);
  for(let j=0;j<10;j++) {
    const h=y+j*.81,dx=j%2?.21:-.21;
    beam([x+dx,h,z],[x-dx,h+.81,z],.035,steel);
  }
  for(const dx of [-.21,.21]) {
    beam([x+dx,y+7.13,z],[x+dx,y+8.16,front],.065,steel);
    beam([x+dx,y+8.16,z],[x+dx,y+8.16,front],.062,steel);
  }
  for(let col=0;col<4;col++)for(let row=0;row<2;row++) {
    const u=x-.94+col*.48,h=y+7.79+row*.43;
    box(u,h,front-.16,.455,.39,.32,graphite,mesh,finishes.coated);
    const led=(a,b)=>[u+a,h+b,front-side*(.17+.28*b)];
    face([led(.024,.022),led(.431,.022),led(.431,.36),led(.024,.36)],'#f9f5e1',mesh,4);
    box(u+.204,h,front-side*.23-.018,.023,.39,.036,steel);
  }
}
const darkTrim=['#526171','#35414d','#24303b'];
const liftGlass=['#99bac9','#38617a','#254358'];
const liftRoute=[];
const cabins=[];
function snowRoof(into,x,w,mid,edge,eave,ridge) {
  const count=Math.ceil(w/1.35);
  let previous;
  for(let i=0;i<=count;i++) {
    const along=x-.64+(w+1.28)*i/count;
    const load=.19+.07*Math.sin(along*1.83+edge)+.036*Math.sin(along*3.1);
    const lip=edge+Math.sign(edge-mid)*load*.65;
    const section=[
      [along,eave-.5,edge],[along,eave-.32,edge],
      [along,eave-.32+load,lip],[along,ridge+.21+.045*Math.sin(along*1.3),mid],
      [along,ridge-.18,mid]
    ];
    if(previous) {
      for(let j=0;j<3;j++) {
        const panel=[previous[j],section[j],section[j+1],previous[j+1]];
        if(j===0) face(panel,'#50392d',into,0,null,finishes.oak);
        else face(panel,j===1?'#cddde9':'#eff6fa',into,1);
      }
    }
    if(i===0||i===count) {
      face([section[0],section[1],section[4]],'#50392d',into);
      face(section.slice(1),'#dde9f1',into,1);
    }
    previous=section;
  }
}

// Wrap each foundation in a continuous drift. Adjacent walls share the corner profile.
function lodgeBank(into,x,y,z,w,d) {
  function profile(px,pz,door) {
    const ground=baseSnowfield(px,pz);
    const drop=Math.max(0,y-ground);
    const radius=Math.min(6.6,1.9+.85*drop)+.21*Math.sin(px*1.8+pz);
    const dx=clamp((px-x-w*.5)*2/w,-1,1);
    const dz=clamp((pz-z-d*.5)*2/d,-1,1);
    const height=door?-.04:.34+.14*Math.cos(px*1.7+pz)-Math.min(1.37,drop*.27);
    const footX=px+dx*radius,footZ=pz+dz*radius;
    const floor=baseSnowfield(footX,footZ);
    return [
      [px,y+height,pz],
      [mix(px,footX,.28),mix(y+height,floor,.18),mix(pz,footZ,.28)],
      [mix(px,footX,.74),mix(y+height,floor,.84),mix(pz,footZ,.74)],
      [footX,floor-.31,footZ]
    ];
  }
  return (a,b,lit=false,door=false)=>{
    const middle=profile(mix(a[0],b[0],.5),mix(a[1],b[1],.5),door);
    for(const edge of [a,b]) {
      const outer=profile(...edge,false);
      const light=lit?[.65,.24,.018,0]:[0,0,0,0];
      const ambient=[.13,.052,.006,0];
      for(let j=0;j<middle.length-1;j++) {
        const spill=[[light[j],0],[ambient[j],0],[ambient[j+1],0],[light[j+1],0]];
        face([middle[j],outer[j],outer[j+1],middle[j+1]],'#e5eff6',into,1,null,0,spill);
      }
    }
  };
}
function buildResort(hill,into) {
  const nordic=/^(oslo|lillehammer|vikersund|ruka|lahti|falun)/.test(hill.id);
  const polish=/^(zakopane|wisla|szczyrk|srednia)/.test(hill.id);
  const timber=['#bd8a5d','#965e3b','#71432e'];
  const pine=['#976f58','#6c4638','#52322b'];
  const painted=['#ba5849','#973c34','#742d2a'];
  const plaster=['#fbf2da','#e4d7bf','#bcb1a2'];
  const palette=nordic?[painted,pine,painted,timber]:polish?[timber,pine,timber,plaster]:[plaster,timber,pine,plaster];
  for(const [index,[x,z,w,d,floors]] of venueBuildings.entries()) {
    const ground=[baseSnowfield(x,z),baseSnowfield(x+w,z),baseSnowfield(x,z+d),baseSnowfield(x+w,z+d)];
    const y=Math.max(...ground)+.1,base=Math.min(...ground)-.7;
    const wall=palette[index%4],eave=y+floors*2.7,mid=z+d/2;
    const ridge=eave+d*(polish?.58:nordic?.31:index%2?.42:.34);
    const bank=lodgeBank(into,x,y,z,w,d);
    box(x,base,z,w,y-base,d,terrace,into);
    box(x,y,z,w,eave-y,d,wall,into,wall===plaster?finishes.concrete:finishes.oak);
    for(const end of [x,x+w]) {
      bank([end,z],[end,z+d]);
      face([[end,eave,z],[end,ridge,mid],[end,eave,z+d]],pine[1],into,0,null,finishes.oak);
      box(end-.055,eave+.24,mid-.53,.11,.88,1.06,liftGlass,into);
    }
    for(const sign of [-1,1]) {
      const edge=mid+sign*(d/2+.83);
      snowRoof(into,x,w,mid,edge,eave,ridge);
      const front=mid+sign*d/2;
      box(x,eave-.48,front-.09,w,.36,.18,pine,into,finishes.oak);
      for(const post of [0,w]) {
        box(x+post-.085,y,front-.12,.17,eave-y,.24,pine,into,finishes.oak);
      }
      for(let floor=0;floor<floors;floor++) {
        const h=y+floor*2.7,cols=Math.floor(w/2.5);
        for(let col=0;col<cols;col++) {
          const left=x+w*(col+.5)/cols-.66;
          const door=floor===0&&col===Math.floor(cols/2);
          const pane=(a,b,c,t,offset,color,material=0)=>{
            const q=front+sign*offset;
            face([[a,b,q],[c,b,q],[c,t,q],[a,t,q]],color,into,material);
          };
          pane(left-.12,h+(door?0:.68),left+1.44,h+2.17,.03,door?pine[2]:'#ebe3cf');
          const lit=(index+col+floor)%3!==0;
          if(floor===0) bank([x+w*col/cols,front],[x+w*(col+1)/cols,front],lit,door);
          const trimStart=into.length;
          if(!door) box(left-.17,h+.59,front-.16,1.66,.10,.32,pine,into,finishes.oak);
          for(let k=trimStart;k<into.length;k++)into[k].detail=118;
          pane(left,h+(door?1.12:.8),left+1.32,h+2.05,.06,lit?'#d5b78a':'#395d71',lit?4:0);
          pane(left+.62,h+.79,left+.70,h+2.06,.09,pine[2]);
          into.at(-1).detail=118;
        }
        if(floor>0&&!nordic&&sign===-Math.sign(z)) {
          box(x+.4,h,front+Math.min(0,sign),w-.8,.17,1,pine,into);
          box(x+.4,h+.88,front+sign*.94-.06,w-.8,.12,.12,timber,into);
          const railStart=into.length;
          for(let j=.5;j<w-.4;j+=.55) box(x+j,h,front+sign*.94-.05,.14,.92,.1,pine,into);
          for(let k=railStart;k<into.length;k++)into[k].detail=130;
        }
      }
    }
    box(x+1.6,eave,mid-.98,.78,ridge-eave+1,.78,hallColors,into);
    box(x+1.5,ridge+1,mid-1.08,.98,.18,.98,darkTrim,into);
  }
  liftRoute.length=0;
  for(let i=0;i<=6;i++) {
    const x=-98+i*27,base=baseSnowfield(x,liftZ),top=base+12;
    const node=[x,top,liftZ];
    if(i===0||i===6) {
      box(x-4,base-6,liftZ-4,8,15,8,hallColors,into);
      box(x-4.3,top-3,liftZ-4.3,8.6,3.1,8.6,liftGlass,into,finishes.glass);
      box(x-4.6,top+.1,liftZ-4.6,9.2,.65,9.2,red,into);
      box(x-4.7,top+.75,liftZ-4.7,9.4,.36,9.4,terrace,into);
    } else {
      box(x-.4,base-1,liftZ-.4,.8,12.5,.8,steel,into);
      box(x-.32,top-.58,liftZ-3,.64,.5,6,steel,into);
    }
    for(const side of [-2,2]) {
      if(i) beam([liftRoute[i-1][0],liftRoute[i-1][1],liftZ+side],[x,top,liftZ+side],.047,darkTrim,into);
    }
    liftRoute.push(node);
  }
  buildSnowcat(into);
}
function buildSnowcat(into) {
  const start=into.length,x=148,z=-29.2,y=baseSnowfield(x,z);
  for(const side of [-1,1]) {
    box(x-2.4,y-.34,z+side*1.35-.57,4.8,1.1,1.14,darkTrim,into);
    for(let i=0;i<10;i++) box(x-2.4+i*.49,y-.23,z+side*1.35-.6,.12,1.04,1.2,steel,into);
  }
  box(x-2.5,y+.66,z-1.42,5,.64,2.84,red,into);
  const cab=(h,side)=>[x+2.32-.35*h,y+1.30+1.33*h,z+side*1.30];
  box(x-.14,y+1.3,z-1.29,.21,1.33,2.58,graphite,into);
  for(const [a,b] of [[-1,-.38],[-.38,.38],[.38,1]]){
    face([cab(0,a),cab(1,a),cab(1,b),cab(0,b)],'#38576a',into,0,null,finishes.glass);
    beam(cab(0,a),cab(1,a),.031,graphite,into);
    beam(cab(.08,a+.02),cab(.78,b-.08),.018,graphite,into);
  }
  for(const s of [-1,1]){
    face([cab(0,s),cab(1,s),[x-.13,y+2.63,z+s*1.3],[x-.13,y+1.3,z+s*1.3]],'#47758a',into,0,null,finishes.glass);
    box(x+1.96,y+1.06,z+s*.91-.25,.57,.236,.51,graphite,into);
    const headlight=(h,d)=>[x+2.54,y+1.08+h,z+s*.91+d];
    face([headlight(0,-.22),headlight(.18,-.22),headlight(.18,.22),headlight(0,.22)],'#fff0d3',into,4);
  }
  box(x-.28,y+2.63,z-1.42,2.66,.22,2.84,red,into);
  box(x+2.24,y+.28,z-.8,1.1,.24,1.6,steel,into);
  const blade=(i,side)=>[x+3.32+.27*((i-3)/3)**2,y-.12+i*.17,z+side*2.39];
  for(let i=0;i<6;i++) {
    face([blade(i,-1),blade(i,1),blade(i+1,1),blade(i+1,-1)],i?red[i<4?1:0]:steel[1],into,0,null,finishes.coated);
    for(const side of [-1,1])beam(blade(i,side),blade(i+1,side),.042,steel,into);
  }
  beam(blade(6,-1),blade(6,1),.061,brushed,into);
  // Hydraulic lift arms, curved blade with wings, tiller and a glazed safety cab.
  for(const sign of [-1,1]) {
    const at=(dx,dy,dz)=>[x+dx,y+dy,z+sign*dz];
    beam(at(1.44,.96,.78),at(3.21,.51,1.65),.102,steel,into);
    beam(at(1.78,.44,.84),at(3.2,.26,1.87),.086,graphite,into);
    beam(at(3.38,.06,2.36),at(3.77,.06,3.19),.115,red,into);
    beam(at(3.38,.74,2.36),at(3.77,.74,3.19),.093,steel,into);
    face([at(3.38,.06,2.36),at(3.77,.06,3.19),at(3.77,.74,3.19),at(3.38,.74,2.36)],'#b42627',into,0,null,finishes.coated);
    beam(cab(0,sign),cab(1,sign),.067,red,into);
    beam(at(.55,1.29,1.3),at(.55,2.64,1.3),.05,graphite,into);
    beam(at(2.08,2.21,1.29),at(2.15,2.28,1.71),.038,steel,into);
    box(...at(2.03,2.07,1.71),.24,.39,.09,darkTrim,into);
    box(...at(.1,2.85,.94),.24,.22,.21,['#ffe7a7','#f99f20','#b56b18'],into);
    beam(at(-1.32,1.16,.94),at(-3.06,.54,1.68),.113,steel,into);
    for(let i=0;i<7;i++){
      const left=at(.24+i*.264,2.68,1.46);
      box(...left,.193,.085,.064,brushed,into);
    }
    for(const dx of [-1.84,-1.03,-.22,.59,1.4]){
      const hub=at(dx,.29,1.98);
      for(let k=0;k<12;k++){
        const edge=n=>[hub[0]+.31*Math.cos(n*Math.PI/6),hub[1]+.31*Math.sin(n*Math.PI/6),hub[2]];
        face([hub,edge(k),edge(k+1)],'#495661',into);
      }
      box(hub[0]-.097,hub[1]-.097,hub[2]-.041,.194,.194,.082,brushed,into);
    }
    const p=(u,v)=>at(2.4,2.91+v,.78+u);
    face([p(0,0),p(.21,0),p(.21,.17),p(0,.17)],'#ffedbc',into,4);
  }
  box(x-3.61,y-.11,z-2.76,.81,.62,5.52,red,into,finishes.coated);
  for(let i=0;i<28;i++)box(x-3.84,y-.17,z-2.7+i*.195,.46,.34,.087,graphite,into);
  for(let i=0;i<8;i++)box(x-2.2+i*.213,y+1.29,z-.94,.118,.053,1.88,darkTrim,into);
  box(x+1.97,y+2.85,z-1.1,.42,.29,2.2,graphite,into);
  const grade=(baseSnowfield(x+3,z)-baseSnowfield(x-3,z))/6;
  const adjusted=new Set();
  for(let i=start;i<into.length;i++) {
    for(const p of into[i].list) if(!adjusted.has(p)){
      p[1]+=(p[0]-x)*grade;adjusted.add(p);
    }
  }
}
function movingCabin(side) {
  const faces=[];
  box(-.07,-1.25,-.07,.14,1.25,.14,steel,faces);
  box(-1.22,-1.33,-1.04,2.44,.23,2.08,darkTrim,faces);
  box(-1.12,-2.62,-.98,2.24,1.29,1.96,liftGlass,faces);
  box(-1.14,-3.32,-1,2.28,.7,2,red,faces);
  box(-.056,-2.62,-1,.112,1.29,2,darkTrim,faces);
  return {side,faces,points:faces.flatMap(f=>f.list.map(p=>({p,local:[...p]})))};
}
for(const side of [-1,1]) for(let i=0;i<3;i++) cabins.push(movingCabin(side));
// Shared by both renderers. Reuse the poles and ribbon vertices until the hill changes.
let streamers;
function drawWindStreamers(actor,into) {
  if(actor.outfitPreview||actor.state==='result')return;
  if(streamers?.hill!==activeHill) {
    const faces=[],poles=[];
    for(const ref of [3,56,112])for(const side of [-1,1]) {
      const x=ref*hillScale,z=side*(landingWidth(x)+.24),y=terrain(x)+3.6;
      box(x-.036,y-4,z-.036,.072,4,.072,steel,faces);
      const edges=Array.from({length:6},()=>[[0,0,0],[0,0,0]]);
      for(let i=1;i<edges.length;i++) {
        const [a,b]=edges[i-1],[c,d]=edges[i];
        face([a,b,d,c],i===2?'#fff9ec':'#ff5028',faces);
      }
      poles.push({x,y,z,edges});
    }
    streamers={hill:activeHill,faces,poles};
  }
  const time=(actor.tick??0)+(actor.waited??0);
  for(const {x,y,z,edges} of streamers.poles) {
    const wind=actor.variableWind&&!careerAttempt?.fixedWeather?
      zonedWind(actor.baseWind,actor.baseWindSide,time,x,y,z):actor;
    const dx=-(wind.wind??0),dz=wind.windSide??0;
    const speed=Math.hypot(dx,dz),length=1.65/Math.hypot(speed,.55);
    for(let i=0;i<edges.length;i++) {
      const u=i/(edges.length-1),[a,b]=edges[i];
      const wave=u*Math.sin(u*7-time*9+x)*Math.min(1,speed);
      a[0]=b[0]=x+length*(dx*u-.045*dz*wave);
      a[2]=b[2]=z+length*(dz*u+.045*dx*wave);
      a[1]=y-length*.55*u+.08*wave;
      b[1]=a[1]-.23*(1-.6*u);
      // A hanging ribbon still has width in calm air.
      b[0]+=.16*(1-.6*u)*(.55*length/1.65);
    }
  }
  into.push(...streamers.faces);
}
function drawLift(time,into) {
  for(const [i,cabin] of cabins.entries()) {
    const position=(time*.12+(i%3)*2)%6;
    const t=cabin.side>0?position:6-position;
    const segment=Math.min(5,Math.floor(t)),a=liftRoute[segment],b=liftRoute[segment+1];
    const x=mix(a[0],b[0],t-segment),y=mix(a[1],b[1],t-segment);
    for(const {p,local} of cabin.points) {
      p[0]=(x+local[0])*hillScale;
      p[1]=(y+local[1])*hillHeight;
      p[2]=crossWidth(liftZ+2*cabin.side+local[2]);
    }
    into.push(...cabin.faces);
  }
}
const arenaSeed=seed;
const coats=['#a7393b','#e6e8ec','#315c7e','#333d4b','#48696b','#722d53','#b67f39','#55647e','#266168'];
function markMotion(start,motion) {
  for(let i=start;i<mesh.length;i++) mesh[i].motion=motion;
}
function flagAt(pole,span,direction,phase,poleHeight,width,height,fan=null,colors=['#e9f0f4','#ba263d']) {
  const start=mesh.length;
  const [x,y,z]=pole;
  const high=y+poleHeight;
  const v=(u,h)=>[x+span[0]*u*width,high-h*height-u*.085,z+span[1]*u*width];
  for(let i=0;i<7;i++) {
    const a=i/7,b=(i+1)/7;
    face([v(a,0),v(b,0),v(b,.5),v(a,.5)],colors[0],mesh,0,null,finishes.fabric);
    face([v(a,.5),v(b,.5),v(b,1),v(a,1)],colors[1],mesh,0,null,finishes.fabric);
  }
  markMotion(start,{phase,direction,fan,flag:{pole,span,width}});
}
const spectatorSkin=['#e0b491','#bc8b69','#93644d','#d4a589','#815644','#e6bc9c'];
const spectatorTints=new Map();
function spectatorTint(color,shade) {
  const key=color+shade;
  if(!spectatorTints.has(key)) {
    const base=Number.parseInt(color.slice(1),16);
    const channel=shift=>Math.min(255,Math.round((base>>shift&255)*shade)).toString(16).padStart(2,'0');
    spectatorTints.set(key,'#'+channel(16)+channel(8)+channel(0));
  }
  return spectatorTints.get(key);
}
function spectatorShape(at,facing,rings,sides,finish=finishes.fabric) {
  const [dx,dz]=facing;
  const outline=rings.map(([y,width,depth],i)=>{
    const below=rings[Math.max(0,i-1)],above=rings[Math.min(i+1,rings.length-1)];
    const slope=(below[1]-above[1])/(above[0]-below[0]);
    return Array.from({length:sides},(_,side)=>{
      const angle=(side+.5)*2*Math.PI/sides;
      const across=Math.cos(angle),forward=Math.sin(angle);
      return {point:at(across*width,y,forward*depth),
        normal:normalize([dz*across+dx*forward*width/depth,slope,-dx*across+dz*forward*width/depth])};
    });
  });
  for(let i=1;i<outline.length;i++) {
    const lower=outline[i-1],upper=outline[i],color=rings[i][3],surface=rings[i][4]??finish;
    for(let side=0;side<sides;side++) {
      const next=(side+1)%sides;
      const corners=[lower[side],upper[side],upper[next],lower[next]];
      const light=Math.sin((side+1)*2*Math.PI/sides);
      const tint=spectatorTint(color,light>.4?1.07:light<-.4?.89:.98);
      face(corners.map(corner=>corner.point),tint,mesh,0,corners.map(corner=>corner.normal),surface);
    }
  }
  const top=outline.at(-1);
  face(top.map(corner=>corner.point).reverse(),rings.at(-1)[3],mesh,0,top.map(corner=>corner.normal).reverse(),rings.at(-1)[4]??finish);
}
function spectatorSleeve(at,points,color,glove) {
  const centres=points.map(([x,y,z])=>at(x,y,z));
  const sides=5;
  const loops=centres.map((centre,i)=>{
    const from=centres[Math.max(0,i-1)],to=centres[Math.min(centres.length-1,i+1)];
    const tangent=normalize(subtract(to,from));
    const across=normalize(cross(tangent,[0,0,1]));
    const out=normalize(cross(tangent,across));
    return Array.from({length:sides},(_,j)=>{
      const angle=(j+.5)*2*Math.PI/sides;
      const normal=across.map((v,k)=>v*Math.cos(angle)+out[k]*Math.sin(angle));
      return {point:centre.map((v,k)=>v+normal[k]*points[i][3]),normal};
    });
  });
  for(let i=1;i<loops.length;i++) {
    const cuff=i===loops.length-1;
    for(let j=0;j<sides;j++) {
      const k=(j+1)%sides,corners=[loops[i-1][j],loops[i-1][k],loops[i][k],loops[i][j]];
      face(corners.map(v=>v.point),cuff?glove:color,mesh,0,corners.map(v=>v.normal),finishes.fabric);
    }
  }
  face(loops.at(-1).map(v=>v.point),glove,mesh,0,null,finishes.fabric);
}
function spectator(x,y,z,facing,role='fan',near=false) {
  const bodyStart=mesh.length;
  const coach=role!=='fan',signals=role==='signal';
  const staffIndex=coach?clamp(Math.round((x-baseStart/2+2.93)/1.14),0,5):0;
  const height=coach?[1.77,1.72,1.84,1.79,1.74,1.81][staffIndex]:mix(1.43,1.82,random()),coat=coach?['#23425c','#ac262f','#184458','#26688c','#25324d','#c13d2e'][staffIndex]:coats[Math.floor(random()*coats.length)];
  const hat=random()<.33?'#dfe7ed':random()<.48?'#a6333a':'#243646';
  const dir=facing[0],side=facing[1];
  const shoulders=.196+random()*.048;
  const variant=coach?[1,0,2,1,4,0][staffIndex]:Math.floor(Math.abs(Math.sin(x*37.2+z*59.8))*spectatorSkin.length);
  const skin=spectatorSkin[variant];
  const parka=variant%3!==1,hood=variant===1||variant===4;
  const yaw=coach?[-.24,.32,.21,-.19,.06,-.29][staffIndex]:(variant-2.5)*.045,cy=Math.cos(yaw),sy=Math.sin(yaw);
  const front=[dir*cy-side*sy,side*cy+dir*sy];
  const at=(across,up,forward)=>[x+front[1]*across+front[0]*forward,y+up*height,z-front[0]*across+front[1]*forward];
  const detailed=near||coach,sides=coach?12:detailed?8:6;
  const pants=['#344352','#3e4853','#2c3849'][variant%3],boots='#24282e',glove=spectatorTint(coat,.51);
  const hem=coach?.425:parka?.344:.411;
  if(detailed) {
    for(const leg of [-1,1]) {
      const lead=(variant%2?.028:-.028)*leg;
      const legAt=(across,up,forward)=>at(across+leg*mix(.080,.071,up/.45),up,forward+lead*(1-up));
      if(coach) {
        const bootAt=(u,v,w)=>legAt(u,v,w+.043*(1-smooth(.026,.082,v)));
        spectatorShape(bootAt,front,[[0,.072,.149,'#121d27'],[.015,.075,.15,'#596673'],
          [.05,.071,.135,boots],[.078,.068,.084,boots],[.088,.078,.093,pants],
          [.22,.072,.074,pants],[.26,.084,.085,pants],[.277,.081,.082,'#233243'],
          [.39,.09,.098,pants],[.479,.091,.092,pants]],10);
      } else spectatorShape(legAt,front,[[0,.054,.096,boots],[.072,.057,.073,boots],
        [.26,.061,.059,pants],[.46,.067,.064,pants]],6);
    }
  } else {
    spectatorShape(at,front,[[0,.113,.093,pants],[.45,.118,.074,pants]],6);
  }
  const upper=mesh.length;
  const collar=spectatorTint(coat,.75),lining=spectatorTint(coat,.89);
  const longSleeves=parka?finishes.fabric:finishes.quilt;
  const jacket=[
    [hem,shoulders*(parka?.85:.78),parka?.113:.102,coat],[.50,shoulders*.73,.110,coat],[.644,shoulders,.122,coat],
    ...(detailed?[[.697,shoulders*.85,.102,coat]]:[]),
    [.756,hood?.100:.073,hood?.085:.070,lining,finishes.fabric],
    ...(detailed?[[.785,.067,.067,collar,finishes.fabric]]:[])
  ];
  if(coach) {
    const stripe=signals?'#ffcd57':'#e5f1f5';
    spectatorShape(at,front,[[hem,.194,.13,collar],[.449,.204,.137,collar],[.468,.21,.145,coat],
      [.537,.199,.14,coat],[.548,.205,.135,lining],[.614,.213,.146,coat],[.679,.232,.149,coat],
      [.695,.232,.148,stripe],[.734,.217,.138,lining],[.774,.14,.118,coat],
      [.778,.147,.122,lining],[.816,.135,.11,collar],[.833,.118,.098,collar]],sides,finishes.quilt);
    const patch=(u,v,w,h,d,c)=>face([at(u,v,d),at(u+w,v,d),at(u+w,v+h,d),at(u,v+h,d)],c,mesh);
    patch(-.006,.447,.012,.324,.151,'#0e2031');
    patch(.062,.641,.077,.022,.149,'#f3f8fa');
    patch(.066,.644,.058,.004,.151,coat);
    for(const dir of [-1,1])face([at(dir*.101,.76,.119),at(dir*.081,.76,.119),
      at(.039+dir*.009,.545,.156),at(.039+dir*.022,.545,.156)],'#101c2c',mesh);
    patch(-.008,.484,.099,.085,.161,'#153f63');
    patch(.001,.49,.082,.058,.164,'#d7eff7');
    patch(.002,.534,.081,.011,.166,stripe);
    patch(.009,.504,.031,.023,.166,'#4e707d');
  } else spectatorShape(at,front,jacket,sides,longSleeves);
  const head=(across,up,forward)=>at(across+(variant-2.5)*.006,up,forward+.014);
  const bare=variant===3||variant===5,cap=bare?(variant===3?'#3b2d26':'#5f493e'):hood?collar:hat;
  if(coach) {
    const capColor=signals?'#152f44':staffIndex%2?'#e7edf4':coat;
    spectatorShape(head,front,[[.808,.067,.078,skin],[.835,.088,.096,skin],[.874,.099,.104,skin],
      [.918,.095,.104,skin],[.92,.109,.116,capColor],[.942,.113,.119,capColor],
      [.955,.112,.12,signals?'#ffca4c':coat],[.976,.105,.106,capColor],
      [.995,.071,.08,capColor],[1,.041,.045,capColor]],14);
    // Cold-weather neck gaiter, wraparound glasses, temples and a radio headset.
    spectatorShape(head,front,[[.805,.092,.102,collar],[.845,.102,.107,lining],[.859,.103,.109,collar]],12);
    for(const sign of [-1,1]) {
      const pt=(u,v)=>head(sign*u,v,.129-.048*(u/.107)**2);
      face([pt(0,.866),pt(.084,.868),pt(.108,.898),pt(.07,.907),pt(0,.904)],'#111c29',mesh);
      face([pt(.008,.871),pt(.078,.873),pt(.096,.894),pt(.008,.898)],signals?'#1285a0':'#355680',mesh);
      face([pt(.009,.893),pt(.081,.89),pt(.091,.894),pt(.009,.898)],'#95d7ee',mesh);
      const ear=(u,v,w)=>head(sign*.106+u,v,w);
      spectatorShape(ear,front,[[.849,.014,.028,boots],[.864,.022,.047,boots],[.897,.022,.044,collar],[.907,.015,.022,boots]],8);
    }
    beam(head(-.106,.868,.01),head(-.066,.845,.132),.009,graphite);
  } else spectatorShape(head,front,[
    [.756,.052,.054,skin],...(detailed?[[.792,.074,.073,skin,0]]:[]),[.846,.093,.083,skin,0],
    [bare?.906:.880,.095,.086,cap,bare?0:finishes.fabric],
    [bare?.954:variant===2?.989:.961,.051,.056,cap,bare?0:finishes.fabric]
  ],sides);
  const cheers=signals||(!coach&&random()<.23);
  if(!coach&&!cheers) {
    // The compatibility renderer uses these faces. WebGL shares one winter crowd model.
    mesh[bodyStart].supporter={origin:[x,y,z],direction:front,height,coat};
    for(let i=bodyStart;i<mesh.length;i++) mesh[i].fallbackFan=true;
    return;
  }
  if(detailed) {
    const noseTint=spectatorTint(skin,.94);
    const nose=head(0,.847,.105),bridge=head(0,.877,.077),chin=head(0,.832,.079);
    for(const sign of [-1,1]) face([bridge,nose,chin,head(sign*.021,.841,.075)],noseTint,mesh);
    for(const sign of [-1,1]) {
      const centre=sign*.033,ink=spectatorTint(skin,.59);
      face([head(centre-.010,.853,.083),head(centre+.010,.853,.083),
        head(centre+.010,.858,.083),head(centre-.010,.858,.083)],ink,mesh);
    }
    if(parka&&!coach) {
      const seam=spectatorTint(coat,.70);
      const zip=(y,z)=>[at(-.009,y,z),at(.009,y,z)];
      const zipper=[[hem+.009,.106],[.50,.104],[.644,.116],[.696,.098],[.756,.079]];
      for(let i=1;i<zipper.length;i++) face([...zip(...zipper[i-1]),...zip(...zipper[i]).reverse()],seam,mesh,0,null,finishes.fabric);
      for(const arm of [-1,1]) face([at(arm*.060,.480,.104),at(arm*.119,.517,.089),
        at(arm*.118,.529,.089),at(arm*.057,.493,.104)],seam,mesh,0,null,finishes.fabric);
    }
    for(const arm of [-1,1]) {
      if(cheers&&arm===1) continue;
      if(coach) {
        const reach=staffIndex%2===1;
        spectatorSleeve(at,[[arm*.178,.721,.006,.071],[arm*.227,.686,.017,.087],
          [arm*.262,.561,.044,.077],[arm*.258,.539,.081,.079],
          [arm*.18,reach?.641:.50,.165,.068],[arm*.134,reach?.665:.496,.177,.056],
          [arm*.082,reach?.672:.485,.184,.047]],coat,glove);
        continue;
      }
      const pocket=parka&&(variant%2===0||arm<0);
      spectatorSleeve(at,[[arm*shoulders*.77,.677,.006,.071],
        [arm*shoulders*1.03,.514,.020,.058],
        [arm*(pocket?.136:shoulders*.99),pocket?.48:.40,pocket?.123:.063,.043],
        [arm*(pocket?.102:shoulders*.96),pocket?.497:.373,pocket?.126:.069,.035]],coat,pocket?collar:glove);
    }
  }
  if(cheers) {
    const phase=x*1.86+z*3.31,fan={signal:signals,y:y+height*(signals?.66:.43),strength:signals?1:.65+.30*Math.sin(x*7.3+z)};
    const motion={phase,direction:facing,fan};
    const moving=signals?mesh.length:upper;
    const raised=signals?[.375,.929,.293]:[shoulders+.114,.951+(variant%3)*.016,.199];
    const lifted=at(...raised);
    if(signals) {
      spectatorSleeve(at,[[.166,.717,.007,.072],[.221,.699,.038,.085],[.30,.782,.141,.082],
        [.346,.813,.165,.076],[.376,.881,.249,.064],[.376,.906,.269,.051],[...raised,.057]],coat,glove);
    } else if(detailed) {
      spectatorSleeve(at,[[shoulders*.76,.659,0,.066],[shoulders+.071,.761,.079,.050],
        [raised[0],raised[1]-.033,raised[2],.040],[...raised,.034]],coat,glove);
    } else {
      beam(at(shoulders*.76,.659,0),lifted,.055,[coat,coat,coat],mesh,finishes.fabric);
    }
    if(signals||random()<.36) {
      const [hx,hy,hz]=lifted;
      const poleW=coach?.018:.026,poleH=coach?.45:.76;
      box(hx-poleW*.5,hy-.065,hz-poleW*.5,poleW,poleH,poleW,steel);
      markMotion(moving,motion);
      flagAt(lifted,[side,-dir],facing,phase,coach?.40:.68,coach?.312:.74,coach?.176:.46,fan,
        coach?['#178a5b','#12704a']:undefined,coach?'START':null);
    } else {
      markMotion(moving,motion);
    }
  }
}

{
  const length=7.3,depth=3.6,center=baseStart/2;
  const x=center-length/2,z=-5.65-depth,y=baseRamp(center)+.92;
  box(x,y-.36,z,length,.36,depth,towerConcrete);
  box(x+.07,y,z+depth-1.89,length-.14,.015,1.66,graphite,mesh,finishes.rubber);
  box(x+.07,y+.015,z+depth-.35,length-.14,.003,.042,['#f8cb59','#cc9f3d','#af8c39']);
  for(const side of [z+.075,z+depth-.075]) {
    for(let step=0;step<=5;step++) box(x+.16+step*1.40,y,side-.031,.062,.98,.062,steel);
    for(const h of [.35,.92]) box(x+.1,y+h,side-.035,length-.2,.061,.070,steel);
  }
  box(x+.1,y+.30,z+.03,length-.2,.57,.10,['#b6cbd9','#78a2bb','#6c90a9']);
  for(let i=0;i<6;i++) {
    const u=x+.72+i*1.14,v=z+depth-1.04-(i%2)*.18;
    for(const [radius,shade,h] of [[.28,'#344e5f',.017],[.215,'#233a48',.019]]) {
      face(Array.from({length:12},(_,k)=>[u+radius*Math.cos(k*Math.PI/6),y+h,v-.04+radius*.79*Math.sin(k*Math.PI/6)]),shade,mesh,0,null,finishes.rubber);
    }
    spectator(u,y+.019,v,[0,1],i===2?'signal':'coach');
  }

  for(const [tower,into] of [[false,hillsideInrun],[true,towerInrun]]) {
    const front=x+.34,back=x+length-.34;
    for(const side of [z+.32,z+depth-.26]) {
      const footA=baseSnowfield(front,side,tower)-.40,footB=baseSnowfield(back,side,tower)-.40;
      box(front-.145,footA,side-.145,.29,y-footA,.29,steel,into);
      box(back-.145,footB,side-.145,.29,y-footB,.29,steel,into);
      beam([front,footA+.78,side],[back,y-.32,side],.07,steel,into);
      beam([front,y-.32,side],[back,footB+.78,side],.07,steel,into);
    }

    // The uphill stairs meet the actual hillside below each type of inrun.
    const stairX=x+.11,stairZ=z+.13,going=.34,rise=.23;
    let step=0,h=y;
    do {
      const a=stairX-(step+1)*going;
      h=y-(step+1)*rise;
      const foot=baseSnowfield(a+going/2,stairZ+.47,tower)-.06;
      if(h<=foot) break;
      box(a,h-.115,stairZ,going+.023,.115,.94,steel,into);
      if(step%4===0) {
        for(const side of [.034,.90]) box(a+.16,h,stairZ+side,.052,.86,.052,steel,into);
        box(a+.11,foot,stairZ+.38,.17,h-foot,.17,steel,into);
      }
      step++;
    } while(stairX-step*going>baseStart);
    for(const side of [.032,.93]) for(const rail of [-.16,.80]) {
      beam([stairX,y+rail,stairZ+side],[stairX-step*going,h+rise+rail,stairZ+side],.038,steel,into);
    }
  }
}
seed=arenaSeed;
const terrace=['#aab4bf','#6c7b89','#57697a'];
paletteFinish.set(terrace,finishes.concrete);
const seating=[['#bf4651','#923d4a','#813744'],['#4f7a9d','#395f80','#3b586e'],['#d9dfe6','#c6cfd8','#a8b8c6']];
const standsStart=mesh.length;
for(const sign of [-1,1]) {
  const start=157,end=sign>0?211:230,edge=landingWidth(190)+2.9,base=terrain(176)-1.35;
  for(let row=0;row<10;row++) {
    const z=sign*(edge+row*1.23),top=base+1.22+row*.53;
    box(start,base,z-.60,end-start,top-base,1.19,terrace);
    for(let column=0;column<end-start;column+=.80) {
      const x=start+.5+column;
      if(x>end-.38||[173.8,192.6,211.4].some(step=>x>step-.36&&x<step+2.01)) continue;
      const palette=seating[Math.floor(column/19)%3];
      box(x-.27,top+.20,z-.24,.53,.105,.49,palette,mesh,finishes.cover);
      box(x-.235,top+.28,z+sign*.24-.035,.47,.39,.073,palette,mesh,finishes.cover);
      box(x-.17,top,z-.095,.34,.20,.19,graphite,mesh,finishes.coated);
      const back=z+sign*.24;
      for(const dx of [-.26,.26]) {
        face([[x+dx,top+.21,z-.12*sign],[x+dx,top+.31,z-.12*sign],
          [x+dx*.89,top+.63,back],[x+dx*.89,top+.25,back]],palette[1],mesh,0,null,finishes.cover);
      }
      if(random()>.035) spectator(x+(random()-.5)*.15,top,z-sign*.25,[0,-sign],'fan',row===0);
    }
    for(const x of [173.8,192.6,211.4]) {
      if(x+1.65>end) continue;
      box(x,top,z-.57,1.65,.095,1.13,hallColors);
      for(const dir of [-1,1]) {
        const front=z+(dir===sign?.22:-.38)*sign;
        const h=top+(dir===sign?.26:.03);
        box(x+.14,h,front-.3,1.48,.105,.60,terrace);
        box(x+.14,h+.105,front-.275*sign-.022,1.48,.014,.044,['#f9c856','#cca94c','#cca94c']);
      }
      box(x+.06,top,z-.035,.064,.93,.073,steel);
      if(row<9) beam([x+.094,top+.88,z],[x+.094,top+1.41,z+sign*1.23],.037,steel);
    }
  }
  const roofZ=sign*(edge+11.20),roofY=base+9.0;
  for(const x of [...[160,178,196,214].filter(x=>x<end-2),end-1]) {
    box(x,base,roofZ-.085,.17,roofY-base,.17,steel);
    beam([x,roofY-.13,roofZ],[x,roofY+.12,sign*(edge+2.64)],.13,steel);
    beam([x,roofY-1.36,roofZ],[x,roofY+.10,sign*(edge+6.4)],.076,steel);
  }
  const eave=sign*(edge+2.45),back=sign*(edge+11.90);
  for(let x=start;x<end;x+=2.6){
    const b=Math.min(x+2.6,end);
    const brace=(u,h)=>[u,roofY+h,eave+sign*.12];
    beam(brace(x,.28),brace((x+b)/2,-.37),.048,brushed);
    beam(brace((x+b)/2,-.37),brace(b,.28),.048,brushed);
    beam([x,roofY+.59,eave],[x,roofY+.03,back],.055,steel);
    if(b-x>1)face([brace(x+.17,-.37),brace(b-.17,-.37),brace(b-.17,-.47),brace(x+.17,-.47)],'#bddded',mesh,4);
  }
  box(start,roofY-.42,eave-.07,end-start,.09,.14,graphite);
  box(start,roofY-.04,back-.08,end-start,.39,.16,beamPaint);
  // Solid rear windbreak wall (concrete parapet + glazed panels) and stepped end cheeks.
  const backRowTop=base+1.22+9*.53;
  box(start,base,back-.11,end-start,backRowTop+1.15-base,.22,terrace);
  for(let x=start;x<end;x+=2.6) {
    const w=Math.min(2.6,end-x);
    if(w>.8) box(x+.08,backRowTop+1.18,back-.05,w-.16,Math.max(.35,roofY-backRowTop-1.24),.09,['#a5c5d8','#6f95ae','#587b92'],mesh,finishes.glass);
    box(x,backRowTop+1.12,back-.08,Math.min(.10,w),Math.max(.4,roofY-backRowTop-1.16),.16,steel);
    if(x%13===0&&x+1.2<end) {
      box(x+.95,roofY-.68,eave+sign*.04-.12,.68,.24,.24,graphite,mesh,finishes.coated);
      face([[x+1.0,roofY-.685,eave+sign*.04-.08],[x+1.58,roofY-.685,eave+sign*.04-.08],
        [x+1.58,roofY-.685,eave+sign*.04+.08],[x+1.0,roofY-.685,eave+sign*.04+.08]],'#dff2ff',mesh,4);
    }
  }
  for(const x of [start,end-.1]){
    const endWall=x===start?x:x-.12;
    box(endWall,base,sign*(edge-.60),0.22,1.22,.02,terrace);
    for(let i=0;i<9;i++){
      const z0=sign*(edge+i*1.23-.58),z1=z0+sign*1.23;
      const top0=base+1.22+i*.53,top1=top0+.53;
      const a=[endWall,base,z0],b=[endWall,base,z1],c=[endWall,top1,z1],d=[endWall,top0,z0];
      face([a,b,c,d],terrace[1],mesh,0,null,finishes.concrete);
      beam([x,top0+.87,z0],[x,top1+.87,z1],.038,steel);
      box(x-.035,top0-.04,z0-.035,.07,.91,.07,steel);
    }
  }
  face([[start,roofY+.56,eave],[end,roofY+.56,eave],[end,roofY,back],[start,roofY,back]],'#d4dfe8');
  face([[start,roofY+.26,eave],[end,roofY+.26,eave],[end,roofY+.56,eave],[start,roofY+.56,eave]],'#42647e');
  // Front plinth fascia trim + tempered glass balustrade infill between steel posts.
  const railZ=sign*(edge-.67);
  box(start,base+.52,railZ-.065,end-start,.38,.13,beamPaint,mesh,finishes.coated);
  box(start,base+.90,railZ-.075,end-start,.06,.15,['#d6e6f0','#9eb8c9','#7c97a8'],mesh,finishes.coated);
  for(let x=start;x<end;x+=2.6) {
    box(x,base+1.21,railZ-.053,.079,1.05,.105,steel);
    const w=Math.min(2.6,end-x)-.10;
    if(w>.3) box(x+.09,base+1.30,railZ-.025,w,.84,.05,['#aac9dc','#7fa3ba','#65879e'],mesh,finishes.glass);
  }
  for(const h of [.46,1.0]) box(start,base+1.21+h,railZ-.048,end-start,.056,.101,steel);
}
for(let row=0;row<8;row++) {
  const x=runoutEnd+5.0+row*1.25,base=terrain(runoutEnd)-1.44,top=base+1.38+row*.50;
  box(x,base,-29,1.24,top-base,58,terrace);
  for(let column=0;column<72;column++) {
    const z=-28.55+column*.80;
    if(column%24<2) {
      box(x+.03,top+.025,z-.36,1.19,.094,.93,hallColors);
      if(column%24===1) {
        box(x+.06,top,z-.035,.06,.92,.06,steel);
        if(row<7) beam([x+.09,top+.88,z],[x+1.34,top+1.38,z],.034,steel);
      }
      continue;
    }
    const palette=seating[Math.floor(column/24)%3];
    box(x+.66,top+.17,z-.26,.43,.14,.52,palette,mesh,finishes.cover);
    box(x+1.02,top+.29,z-.23,.074,.39,.46,palette,mesh,finishes.cover);
    box(x+.74,top,z-.12,.21,.17,.24,graphite);
    if(random()>.035) spectator(x+.48,top,z,[-1,0],'fan',row===0);
  }
}
{
  const endFront=runoutEnd+4.92,endBack=runoutEnd+5.0+8*1.25,endBase=terrain(runoutEnd)-1.44,endTop=endBase+1.38+7*.50;
  // Front plinth ribbon band + double steel balustrade on end grandstand.
  box(endFront-.08,endBase+.62,-29,.14,.42,58,beamPaint,mesh,finishes.coated);
  box(endFront-.09,endBase+1.04,-29,.16,.06,58,['#e3f1f8','#a8c3d4','#7e99ab'],mesh,finishes.coated);
  for(let z=-29;z<=29;z+=2.9) {
    box(endFront-.04,endBase+1.38,z-.04,.08,1.02,.08,steel);
    if(z<28) box(endFront-.02,endBase+1.47,z+.07,.04,.82,2.76,['#aac9dc','#7fa3ba','#65879e'],mesh,finishes.glass);
  }
  for(const h of [.45,.98]) box(endFront-.045,endBase+1.38+h,-29,.09,.055,58,steel);
  // Rear concrete windbreak parapet + side end rails + two corner animated stadium flagpoles.
  box(endBack-.12,endBase,-29,.24,endTop+1.18-endBase,58,terrace);
  box(endBack-.14,endTop+1.18,-29.06,.28,.08,58.12,graphite,mesh,finishes.coated);
  for(const side of [-1,1]) {
    const z=side*28.95;
    for(let row=0;row<8;row++) {
      const rx=runoutEnd+5.0+row*1.25,rt=endBase+1.38+row*.50;
      box(rx,rt,z-.035,.07,.92,.07,steel);
      if(row<7) beam([rx+.035,rt+.88,z],[rx+1.285,rt+1.38,z],.036,steel);
    }
    const px=endBack+.18,pz=side*29.3,py=endTop+1.1;
    beam([px,endBase,pz],[px,py+5.8,pz],.075,steel);
    box(px-.09,py+5.76,pz-.09,.18,.12,.18,graphite,mesh,finishes.coated);
    const fs=mesh.length;
    flagAt([px,py+1.2,pz],[0,-side],[1,0],side*1.7,4.5,1.85,1.12,null,['#f4f6f8','#dc143c']);
    for(let k=fs;k<mesh.length;k++) mesh[k].hostFlag=(k-fs)%2;
  }
}
const standsEnd=mesh.length;
seed=arenaSeed;
const boardX=runoutEnd+.66,boardY=terrain(runoutEnd)+2.7;
box(boardX,boardY-2.6,-5.2,.28,2.6,.17,steel);
box(boardX,boardY-2.6,4.98,.28,2.6,.17,steel);
for(const z of [-5.11,5.06]) {
  beam([boardX+.24,boardY+.35,z],[boardX+1.85,boardY-2.55,z],.075,steel);
  box(boardX+1.65,boardY-2.65,z-.22,.44,.22,.44,terrace);
}
box(boardX,boardY,-6.2,.35,2.48,12.4,['#486a82','#294159','#24374b'],mesh,finishes.coated);
for(const h of [-.09,2.48]) box(boardX-.06,boardY+h,-6.32,.48,.09,12.64,graphite,mesh,finishes.coated);
for(const z of [-6.31,6.20]) box(boardX-.05,boardY,z,.45,2.48,.11,brushed,mesh,finishes.coated);
box(boardX-.04,boardY+2.57,-6.28,.45,.06,12.56,['#fafcff','#d8e6ed','#c2d2e0']);
for(const z of [-3.6,0,3.6]) {
  box(boardX-.46,boardY+2.54,z-.38,.48,.11,.76,graphite,mesh,finishes.coated);
  face([[boardX-.40,boardY+2.535,z-.30],[boardX-.10,boardY+2.535,z-.30],
    [boardX-.10,boardY+2.535,z+.30],[boardX-.40,boardY+2.535,z+.30]],'#e6f4ff',mesh,4);
}
const letterMasks={
  A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],
  D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],
  G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],
  J:[7,2,2,2,18,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],
  M:[17,27,21,21,17,17,17],N:[17,25,21,19,17,17,17],O:[14,17,17,17,17,17,14],
  P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],
  S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],
  V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],
  Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
  ',':[0,0,0,0,4,4,8],'.':[0,0,0,0,0,0,4],'–':[0,0,0,31,0,0,0],'-':[0,0,0,14,0,0,0],
  '0':[14,17,19,21,25,17,14],'1':[4,12,4,4,4,4,14],'2':[14,17,1,6,8,16,31],
  '3':[14,17,1,6,1,17,14],'4':[2,6,10,18,31,2,2],'5':[31,16,30,1,1,17,14],
  '6':[6,8,16,30,17,17,14],'7':[31,1,2,4,8,8,8],'8':[14,17,17,14,17,17,14],
  '9':[14,17,17,15,1,2,12]
};
function letters(label,origin,horizontal,size,color,into=mesh,lean=0) {
  const word=label.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/Ł/g,'L');
  const p=(column,row)=>[origin[0]+horizontal[0]*column*size,origin[1]-row*size+lean*column*size,origin[2]+horizontal[1]*column*size];
  for(const [i,letter] of [...word].entries()) {
    const rows=letterMasks[letter]??(digits[Number(letter)]&&letter!==' '?[...Array(7)].map((_,r)=>r<5?
      [...digits[Number(letter)].slice(r*3,r*3+3)].reduce((n,b)=>n*2+Number(b),0)*2:0):null);
    if(!rows) continue;
    for(const [row,mask] of rows.entries()) for(let bit=0;bit<5;bit++) {
      if(!(mask&(16>>bit))) continue;
      const col=i*6+bit-(word.length*6-1)*.5;
      face([p(col,row),p(col+1,row),p(col+1,row+1),p(col,row+1)],color,into);
    }
  }
}
function eventInflatable(x,z,scale,palette,label,shape) {
  const ground=snowfield(x,z)-.16;
  const outline=shape==='can'?[[0,.85],[.15,1],[.42,1.06],[4.45,1.06],[4.7,.94],[4.82,.86],[4.82,0]]:
    [[0,.65],[.16,.85],[.64,1.03],[3.63,1.07],[4.31,.91],[4.82,.54],[5.24,.38],[5.99,.39],[6.14,.34],[6.14,0]];
  const ring=([height,radius],step)=>[x+radius*scale*Math.cos(step),ground+height*scale,z+radius*scale*Math.sin(step)];
  for(let i=1;i<outline.length;i++) for(let j=0;j<16;j++) {
    const a=j*Math.PI/8,b=a+Math.PI/8;
    const color=palette[i===1||i>=outline.length-2?2:j%4===0?1:0];
    face([ring(outline[i-1],a),ring(outline[i-1],b),ring(outline[i],b),ring(outline[i],a)],color);
  }
  const panel=x-1.08*scale;
  box(panel,ground+1.85*scale,z-.70*scale,.17*scale,1.42*scale,1.4*scale,[palette[1],palette[0],palette[0]]);
  letters(label,[panel-.014,ground+2.86*scale,z],[0,1],.039*scale,'#f3f1e4');
  const side=Math.sign(-z),edge=z+side*1.085*scale;
  box(x-.71*scale,ground+1.85*scale,edge-Math.max(0,side)*.17*scale,1.42*scale,1.42*scale,.17*scale,[palette[1],palette[0],palette[0]]);
  letters(label,[x,ground+2.86*scale,edge+side*.018],[-side,0],.042*scale,'#f3f1e4');
}
for(const [x,z,scale,palette,label,shape] of [
  [174,36,1.60,['#274f86','#4674a6','#c1dae9'],'NORD','can'],
  [226,-26,1.70,['#bd2542','#de4d5e','#eec16e'],'POD','bottle'],
  [197,39,1.35,['#d49a32','#e3b347','#f6efcf'],'FALA','can']
]) eventInflatable(x,z,scale,palette,label,shape);
function eventArch(x,z) {
  const y=snowfield(x,z),span=4.35,tube=1.02;
  const ring=(a,b)=>[x+tube*Math.sin(b),y+.20+(span+tube*Math.cos(b))*Math.sin(a),z+(span+tube*Math.cos(b))*Math.cos(a)];
  for(let j=0;j<18;j++) for(let k=0;k<10;k++) {
    const a=j*Math.PI/18,b=k*Math.PI/5;
    face([ring(a,b),ring(a+Math.PI/18,b),ring(a+Math.PI/18,b+Math.PI/5),ring(a,b+Math.PI/5)],
      j<3||j>14?'#c74443':k<3?'#3a668c':'#294b70');
  }
  box(x-1.03,y+3.16,z-2.6,.15,1.12,5.2,['#42739c','#284968','#315774']);
  letters('SKOKI 2027',[x-1.045,y+4.02,z],[0,1],.078,'#eff4f6');
}
// Keep the spectator entrance across the outrun from the ceremony camera.
eventArch(235,-26);
for(const side of [-1,1]) {
  const fx=234.5,fz=-26+side*5.4,fy=snowfield(fx,fz);
  beam([fx,fy-.1,fz],[fx,fy+6.4,fz],.065,steel);
  const fs=mesh.length;
  flagAt([fx,fy+2.2,fz],[0,side],[1,0],side*.9+2.1,4.1,1.65,.98,null,['#f4f6f8','#dc143c']);
  for(let k=fs;k<mesh.length;k++) mesh[k].hostFlag=(k-fs)%2;
}
for(const [x,z,ink] of [[208,-32,'#b13943'],[215,-34,'#426886'],[232,34,'#b13943'],[241,35,'#365c82'],[192,30,'#426886']]) {
  const y=snowfield(x+2,z+2),frontSide=z<0?1:-1,fz=frontSide>0?z+4.2:z;
  box(x,y-1.1,z,4.2,3.4,4.2,['#dce3e7','#c8d3dc','#aab8c6'],mesh,finishes.wood);
  // Dark base plinth and corner trims.
  box(x-.04,y-.12,z-.04,4.28,.42,4.28,graphite,mesh,finishes.concrete);
  for(const cx of [x-.03,x+4.13]) for(const cz of [z-.03,z+4.13]) {
    box(cx,y-.1,cz,.10,2.42,.10,brushed,mesh,finishes.coated);
  }
  // Recessed service counter facing the outrun + warm interior glow strip + wooden ledge + awning.
  const winZ=frontSide>0?fz-.02:fz-.08;
  box(x+.55,y+.96,winZ,3.1,1.02,.10,graphite,mesh,finishes.coated);
  face([[x+.70,y+1.12,fz+frontSide*.015],[x+3.50,y+1.12,fz+frontSide*.015],
    [x+3.50,y+1.84,fz+frontSide*.015],[x+.70,y+1.84,fz+frontSide*.015]],'#ffe4b0',mesh,4);
  box(x+.42,y+.88,frontSide>0?fz-.08:fz-.32,3.36,.10,.40,['#b98657','#8f633c','#6d492b'],mesh,finishes.oak);
  const aw0=fz+frontSide*.05,aw1=fz+frontSide*.92;
  face([[x+.30,y+2.20,aw0],[x+3.90,y+2.20,aw0],[x+3.90,y+1.84,aw1],[x+.30,y+1.84,aw1]],ink);
  // Pyramid roof with light snow-capped ridge trim and chimney anchor.
  const roof=[[x-.25,y+2.3,z-.25],[x+4.45,y+2.3,z-.25],[x+4.45,y+2.3,z+4.45],[x-.25,y+2.3,z+4.45]];
  for(let j=0;j<4;j++) {
    face([roof[j],roof[(j+1)%4],[x+2.1,y+4.08,z+2.1]],ink);
    if(j===0) mesh[mesh.length-1].chimney=true;
  }
  const cap=[[x-.29,y+2.26,z-.29],[x+4.49,y+2.26,z-.29],[x+4.49,y+2.26,z+4.49],[x-.29,y+2.26,z+4.49]];
  box(cap[0][0],y+2.25,cap[0][2],4.78,.09,.12,['#eef5fa','#d1dfe9','#b7c8d6']);
  box(cap[0][0],y+2.25,cap[2][2]-.12,4.78,.09,.12,['#eef5fa','#d1dfe9','#b7c8d6']);
}
// Alpine torch braziers framing the spectator entrance and side walkways for dusk/night warmth.
for(const [tx,tz] of [[233.6,-21.2],[233.6,-30.8],[196,-26.4],[216,-26.8],[242,-32.2],[196,26.4],[216,26.8],[242,32.2]]) {
  const ty=snowfield(tx,tz);
  box(tx-.12,ty-.10,tz-.12,.24,1.36,.24,graphite,mesh,finishes.coated);
  box(tx-.28,ty+1.22,tz-.28,.56,.26,.56,brushed,mesh,finishes.coated);
  face([[tx-.22,ty+1.49,tz-.22],[tx+.22,ty+1.49,tz-.22],[tx+.22,ty+1.49,tz+.22],[tx-.22,ty+1.49,tz+.22]],'#ff9436',mesh,4);
  mesh[mesh.length-1].torch=true;
}
for(const side of [-1,1]) for(let x=180;x<275;x+=2) {
  const z=side*(26+10*smooth(222,263,x)),edge=z+side*3.1;
  const p=(x,z)=>[x,snowfield(x,z)+.068,z];
  face([p(x,z),p(x+2,z),p(x+2,edge),p(x,edge)],x%6===0?'#c1cbd0':'#c5cfd4');
  // Low alpine safety fence along the outer spectator walkway.
  if((x-180)%6===0) {
    const py=snowfield(x,edge);
    box(x-.045,py-.12,edge-.045,.09,1.02,.09,steel);
  }
  const py0=snowfield(x,edge),py1=snowfield(x+2,edge);
  beam([x,py0+.82,edge],[x+2,py1+.82,edge],.032,brushed);
}
const hillsideHouseStart=hillsideInrun.length,towerHouseStart=towerInrun.length;
startHouse(hillsideInrun,false);
startHouse(towerInrun,true);

const summits=[[-560,535,145,180,260],[-451,-655,220,230,210],[-61,800,240,190,240],[133,-830,226,280,158],[458,460,181,165,155],[718,342,220,183,166],[946,110,223,155,183],[515,-414,165,163,163],[841,-523,254,217,157],[1004,530,188,170,245],[1040,-790,238,193,185],[-825,139,201,220,170]];
const alpineSummits=[[-480,379,265,184,222],[-216,509,322,139,192],[35,633,294,141,175],[281,495,335,172,179],
  [583,389,249,188,209],[817,502,275,175,204],[-368,-520,191,170,186],[130,-648,241,220,196],[627,-491,212,184,190]];
const uplandSummits=[[-480,330,92,275,170],[-195,383,132,235,240],[225,460,104,269,195],[528,416,117,320,192],
  [-210,-383,109,273,246],[144,-312,93,286,181],[583,-399,129,335,215],[855,80,105,315,290]];
const nordicSummits=[[-340,370,183,315,202],[84,490,210,323,220],[422,471,138,410,212],
  [-347,-367,153,321,180],[74,-473,133,323,229],[541,-489,123,357,244],[967,110,74,374,290]];
const venueSummits={alpine:alpineSummits,upland:uplandSummits,nordic:nordicSummits};
const mountainRelief=window.PodmuchMountainRelief?atob(window.PodmuchMountainRelief):null;
const mountainSamples=97;
const mountainProfiles={
  default:{centre:74,north:75,angle:0,span:1660,height:263,tone:'#cbd7df'},
  alpine:{centre:92,north:110,angle:-.18,span:1740,height:335,tone:'#d6e0e7'},
  upland:{centre:55,north:60,angle:.39,span:1710,height:160,tone:'#b4c6c7'},
  nordic:{centre:108,north:55,angle:-.48,span:1850,height:250,tone:'#bfced6'}
};
function mountainUV(x,z,profile) {
  const dx=x-profile.centre,dz=z-profile.north,cos=Math.cos(profile.angle),sin=Math.sin(profile.angle);
  return [.5+(dx*cos+dz*sin)/profile.span,.5-(dz*cos-dx*sin)/profile.span];
}
function sampleMountain(u,v) {
  const x=clamp(u,0,1)*(mountainSamples-1),y=clamp(v,0,1)*(mountainSamples-1);
  const a=Math.min(mountainSamples-2,Math.floor(x)),b=Math.min(mountainSamples-2,Math.floor(y));
  const top=b*mountainSamples+a,bottom=top+mountainSamples;
  return mix(mix(mountainRelief.charCodeAt(top),mountainRelief.charCodeAt(top+1),x-a),
    mix(mountainRelief.charCodeAt(bottom),mountainRelief.charCodeAt(bottom+1),x-a),y-b)/255;
}
function backgroundTerrain(x,z,setting='default') {
  const edgeX=clamp(x,-132,308),edgeZ=clamp(z,-132,132);
  const outer=Math.hypot(x-edgeX,z-edgeZ);
  const base=baseSnowfield(edgeX,edgeZ)-1.4;
  const t=clamp(outer/195,0,1),soft=t*t*(3-2*t);
  if(mountainRelief) {
    const profile=mountainProfiles[setting];
    const [u,v]=mountainUV(x,z,profile);
    const relief=sampleMountain(u,v);
    const feather=smooth(0,.14,Math.min(u,v,1-u,1-v));
    return mix(base,-88+profile.height*Math.max(0,(relief-.20)/.80)*feather,soft);
  }
  let summit=0;
  for(const [cx,cz,elevation,spreadX,spreadZ] of (venueSummits[setting]??summits)) {
    const radius=Math.hypot((x-cx)/spreadX,(z-cz)/spreadZ);
    summit=Math.max(summit,elevation*Math.exp(-1.2*radius**(setting==='alpine'?1.12:1.42)));
  }
  const contours=Math.sin(x*.026+z*.013)*5+Math.sin(z*.034-x*.009)*6+Math.cos(x*.074+z*.055)*3.8;
  return mix(base,-91+summit+contours*(setting==='upland'?.58:1),soft);
}
function buildMountains(into,setting='default') {
  const vertices=new Map();
  const ground=(x,z)=>backgroundTerrain(x,z,setting);
  const profile=mountainProfiles[setting];
  const vertex=(x,z)=>{
    const key=`${x},${z}`;
    if(!vertices.has(key)) {
      const normal=normalize([(ground(x+5,z)-ground(x-5,z))*.1,-1,(ground(x,z+5)-ground(x,z-5))*.1]);
      vertices.set(key,{position:[x,ground(x,z),z],normal});
    }
    return vertices.get(key);
  };
  for(let x=-1250;x<1330;x+=34) for(let z=-1250;z<1250;z+=34) {
    if(x>=-132&&x+34<=308&&z>=-132&&z+34<=132) continue;
    const patch=[vertex(x,z),vertex(x+34,z),vertex(x+34,z+34),vertex(x,z+34)];
    const elevation=patch.reduce((sum,v)=>sum+v.position[1],0)/4;
    const tone=mountainRelief?profile.tone:setting==='alpine'?(elevation>112?'#e1e9ef':elevation>2?'#98aab8':'#b3c5cf'):
      setting==='upland'?(elevation>10?'#869c98':'#9eafb0'):
      setting==='nordic'?(elevation>49?'#d5e1e8':elevation>-22?'#91a8b1':'#abc3cf'):
      elevation>16?'#c0cbd3':elevation>-43?'#aebfc9':'#c0cdd5';
    const uv=mountainRelief?patch.map(({position:[px,,pz]})=>mountainUV(px,pz,profile)):null;
    face(patch.map(v=>v.position),tone,into,3,patch.map(v=>v.normal),0,uv);
  }
}
const mountainsStart=mesh.length;
buildMountains(mesh);
const mountainsEnd=mesh.length;
{
  const beforeTown=seed;
  seed=72931;
  const stone=[['#d0d1c9','#a7b0ac','#87989c'],['#decbbb','#b9a39b','#9f8b86'],
    ['#d5d1c5','#b6ac98','#a39880'],['#c9d5dc','#9faeb9','#8398a6']];
  const roofTones=['#516578','#6b5a5a','#526475','#505d70'];
  const base=(x,z)=>x<=306&&Math.abs(z)<=130?snowfield(x,z):backgroundTerrain(x,z);
  const road=(x,z)=>[x,base(x,z)+.24,z];
  const streets=[306,337,371,405,442,476,513];
  for(const x of streets) for(let z=-179;z<180;z+=9) {
    face([road(x-2.55,z),road(x+2.55,z),road(x+2.55,z+9),road(x-2.55,z+9)],'#8194a0');
  }
  for(const z of [-124,-64,-7,49,106,159]) for(let x=304;x<537;x+=8) {
    face([road(x,z-2.6),road(x+8,z-2.6),road(x+8,z+2.6),road(x,z+2.6)],'#8799a5');
  }
  for(const [row,street] of streets.entries()) for(let slot=-10;slot<=10;slot++) {
    const x=street+6+random()*2.9,z=slot*17.8+random()*4.4;
    const w=8+random()*8,d=8+random()*5;
    if([-124,-64,-7,49,106,159].some(roadZ=>z<roadZ+4&&z+d>roadZ-4)||random()<.09) continue;
    const ground=[base(x,z),base(x+w,z),base(x+w,z+d),base(x,z+d)];
    const y=Math.max(...ground)+.13,bottom=Math.min(...ground)-.6;
    const floors=1+Math.floor(random()*(row<3?4:3)),h=floors*2.48;
    const tones=stone[Math.floor(random()*stone.length)],roofColor=roofTones[(slot+12+row)%4];
    box(x,bottom,z,w,y-bottom,d,['#9da7ae','#929da3','#85929a']);
    box(x,y,z,w,h,d,tones,mesh,finishes.concrete);
    if(random()<.78) {
      const e=y+h+.02,r=e+(1.6+random()*1.5),a=x-.32,b=x+w+.32,z1=z-.33,z2=z+d+.33,centre=z+d/2;
      face([[a,e,z1],[b,e,z1],[b,r,centre],[a,r,centre]],roofColor);
      face([[a,r,centre],[b,r,centre],[b,e,z2],[a,e,z2]],'#d6dfe6',mesh,1);
      face([[a,e,z1],[a,r,centre],[a,e,z2]],tones[1]);
      face([[b,e,z1],[b,r,centre],[b,e,z2]],tones[2]);
      box(x+w*.64,e+.85,z+d*.55,.78,1.56,.67,['#8f9ca5','#8c817b','#786a65']);
    } else box(x-.24,y+h,z-.23,w+.48,.29,d+.46,['#dce4ea','#778c99','#8395a0']);
    for(let level=0;level<floors;level++) for(let pane=1;pane<d-1;pane+=2.15) {
      const lit=random()<.29,yy=y+level*2.48+.88,pz=z+pane;
      const tint=lit?'#e5c88f':'#567281';
      for(const wall of [x-.031,x+w+.031]) {
        face([[wall,yy,pz],[wall,yy+.94,pz],[wall,yy+.94,pz+1.12],[wall,yy,pz+1.12]],tint,mesh,lit?4:0,null,finishes.glass);
      }
      if(row<4) {
        const detail=mesh.length;
        box(x-.11,yy-.085,pz-.08,.16,.083,1.28,tones);
        box(x-.052,yy,pz+.53,.055,.94,.055,tones);
        for(let i=detail;i<mesh.length;i++) mesh[i].detail=145;
      }
    }
  }
  const x=352,z=-57,y=base(x,z)-.51,h=15.8;
  box(x,y,z,6.5,h,6.5,['#d5c8b3','#b3a48e','#a39382']);
  box(x-.18,y+h-2.75,z-.14,6.87,2.18,6.78,['#c9c2b4','#a19788','#908677']);
  box(x-.23,y+h-1.87,z+2.51,.075,1.36,1.4,['#ede7d6','#ede7d6','#ede7d6']);
  const roof=[[x-.48,y+h,z-.48],[x+6.98,y+h,z-.48],[x+6.98,y+h,z+6.98],[x-.48,y+h,z+6.98]];
  for(let i=0;i<4;i++) face([roof[i],roof[(i+1)%4],[x+3.25,y+h+7.6,z+3.25]],'#516979');
  seed=beforeTown;
}
for(let i=0;i<520;i++) {
  const x=124+random()*544,z=(random()-.5)*590;
  if(x<306&&Math.abs(z)<128) continue;
  if(x>=305&&x<472&&Math.abs(z)<169) continue;
  const cluster=Math.sin(x*.034+z*.018)*Math.cos(z*.027-x*.013);
  if(cluster<-.26) continue;
  const y=backgroundTerrain(x,z)-.40, h=3.4+random()*6.6;
  for(let tier=0;tier<2;tier++) {
    const b=y+h*(.19+tier*.29),r=h*(.19-tier*.058);
    const top=point(x,b+h*.53,z),base=[point(x-r,b,z),point(x,b,z-r),point(x+r,b,z),point(x,b,z+r)];
    for(let side=0;side<4;side++) face([base[side],base[(side+1)%4],top],tier?'#708b86':'#627c79');
  }
}
const townEnd=mesh.length;
for(const side of [-1,1]) {
  const z=side*24.6,x=184;
  for(let i=0;i<4;i++) {
    const post=x+1.6*i,y=snowfield(post,z),top=y+6.4;
    box(post,y,z-.023,.051,6.4,.052,steel);
    flagAt([post,top-.66,z],[1,0],[0,side],i*1.15+side,.66,1.35,.68);
  }
}

const clouds=Array.from({length:19},()=>[random(),random()*.23+.04,random()*.13+.035,random()*.014+.003]);
const peaks=Array.from({length:51},(_,i)=>.3+Math.sin(i*.59)*.045+random()*.1+(i%8===3?.074:0));
let worldFaces=[],worldLamps=[];
const recordFaces=[];
let previousRecordLine=null;
const leadFaces=[];
let leadDistance=null,leadDash=null;
function drawHillLine(x,color,into,dash=null,material=0,halfWidth=.23,lift=.091) {
  const w=landingWidth(x),a=Math.max(0,x-halfWidth),b=x+halfWidth;
  const yA=terrain(a)+lift,yB=terrain(b)+lift;
  for(let i=dash??0;i<26;i+=dash===null?1:2) {
    const left=mix(-w,w,i/26),right=mix(-w,w,(i+1)/26);
    face([[a,yA,left],[b,yB,left],[b,yB,right],[a,yA,right]],color,into,material);
  }
}
const laserPulseState={x:0,y:0,strength:0,record:false};
function drawLaserCrossing(actor,into,recordDistance=best) {
  laserPulseState.strength=0;
  if(actor.outfitPreview||(actor.state!=='flight'&&actor.state!=='outrun')) return;
  const maxDist=distanceAt.at(-1),span=16.95*hillScale;
  let bestStrength=0,bestX=0,bestRecord=false;
  const check=(dist,isRecord)=>{
    if(!Number.isFinite(dist)||dist<=0||dist>maxDist) return;
    const lx=xAtDistance(dist),dx=actor.x-lx;
    if(dx<-.45||dx>16.5*hillScale) return;
    const t=clamp((dx+.45)/span,0,1);
    const s=Math.sin(Math.min(1,t*4.5)*Math.PI*.5)*Math.pow(1-t,1.5);
    if(s>bestStrength||(isRecord&&s>.04&&s>=bestStrength*.85)) {
      bestStrength=s;bestX=lx;bestRecord=isRecord;
    }
  };
  if(actor.windTarget?.leader!==undefined) check(targetDistance(actor),false);
  check(recordDistance,true);
  if(bestStrength<=.03) return;
  const w=landingWidth(bestX),y=terrain(bestX);
  laserPulseState.x=bestX;laserPulseState.y=y;laserPulseState.strength=bestStrength;laserPulseState.record=bestRecord;
  const glowColor=bestRecord?'#9effca':'#aceeff';
  const halfW=.10+.44*(1-bestStrength)*bestStrength*2.2;
  drawHillLine(bestX,glowColor,into,null,4,halfW,.105);
  const beaconH=.88+.55*bestStrength;
  for(const side of [-1,1]) {
    const z=side*(w+.18);
    face([[bestX-.14,y+.08,z],[bestX+.14,y+.08,z],[bestX+.08,y+beaconH,z],[bestX-.08,y+beaconH,z]],glowColor,into,4);
  }
}
function drawLeadLine(actor,into,recordDistance=best) {
  drawLaserCrossing(actor,into,recordDistance);
  if(actor.windTarget?.leader===undefined) return;
  const distance=targetDistance(actor);
  if(!Number.isFinite(distance)||distance>distanceAt.at(-1)) return;
  const dash=Math.abs(distance-recordDistance)<.5?1:null;
  if(distance!==leadDistance||dash!==leadDash) {
    leadDistance=distance;
    leadDash=dash;
    leadFaces.length=0;
    const x=xAtDistance(distance),w=landingWidth(x),y=terrain(x);
    drawHillLine(x,'#1184e9',leadFaces,dash,0,.23,.091);
    drawHillLine(x,'#68dcff',leadFaces,dash,4,.075,.099);
    for(const side of [-1,1]) {
      const z=side*(w+.16);
      face([[x-.09,y+.08,z],[x+.09,y+.08,z],[x+.06,y+.88,z],[x-.06,y+.88,z]],'#68dcff',leadFaces,4);
    }
  }
  into.push(...leadFaces);
}
function updateRecordLine() {
  leadDistance=null;
  previousRecordLine=null;
  recordFaces.length=0;
  buildRecordLine(best,recordFaces);
}
function displayRecordDistance() {
  // The result and both replay formats compare with the mark at the start.
  return (replay||(!cpuShow&&!ceremony&&!onlineLive&&s.state==='result'))
    ?recording?.recordBeforeJump??best:best;
}
function displayRecordFaces(distance) {
  if(distance===best)return recordFaces;
  if(previousRecordLine?.distance!==distance) {
    const faces=[];
    buildRecordLine(distance,faces);
    previousRecordLine={distance,faces};
  }
  return previousRecordLine.faces;
}
function buildRecordLine(distance,into) {
  if(distance<=0||distance>distanceAt.at(-1)) return;
  const x=xAtDistance(distance),w=landingWidth(x);
  drawHillLine(x,'#13a85b',into,0);
  drawHillLine(x,'#54ff9f',into,0,4,.076,.099);
  const sign=['#4ba674','#17724a','#125c40'];
  for(const side of [-1,1]) {
    const z=side*(w+.44),y=terrain(x);
    box(x-.06,y,z-.062,.12,1.31,.124,sign,into);
    box(x-.07,y+1.03,z-.34,.14,.54,.68,sign,into);
    letters('R',[x-.086,y+1.47,z],[0,1],.050,'#ffffff',into);
    letters('R',[x+.086,y+1.47,z],[0,-1],.050,'#ffffff',into);
  }
}
function spruceGlyph(letter) {
  if(letter==='Ł') return [0,0,16,16,18,20,24,16,31,0];
  const [base,accent]=letter.normalize('NFD');
  const glyph=letterMasks[base]||digitMask(base);
  if(!glyph) return null;
  const top=accent==='\u0307'?[4,0]:accent==='\u0301'?[2,4]:[0,0];
  return [...top,...glyph,accent==='\u0328'?6:0];
}
function spruceLettering(name) {
  const label=name.normalize('NFC').toUpperCase();
  const words=label.split(/\s+/);
  const lines=[];
  for(const word of words) {
    const end=lines.length-1;
    if(end>=0&&(lines[end]+' '+word).length<=13) lines[end]+=' '+word;
    else lines.push(word);
  }
  const rows=lines.length>3?[lines.slice(0,2).join(' '),lines.slice(2).join(' ')]:lines;
  const top=16*hillScale,width=landingWidth(top)*1.62;
  const size=Math.min(1.04*hillScale,width/(Math.max(...rows.map(row=>row.length))*6-.5));
  const needles=['#345939','#396341','#50724a','#294b35','#416b43'];
  for(const [line,word] of rows.entries()) for(const [i,letter] of [...word].entries()) {
    const glyph=spruceGlyph(letter);
    if(!glyph) continue;
    for(const [row,mask] of glyph.entries()) for(let bit=0;bit<5;bit++) {
      if(!(mask&(16>>bit))) continue;
      const x=top+(line*11.1+row)*size;
      const z=((word.length*6-2)*.5-i*6-bit)*size;
      const p=(dx,dz,h=0)=>[x+dx*size,terrain(x+dx*size)+(.042+h)*hillHeight,z+dz*size];
      face([p(-.62,-.38),p(-.44,.54),p(.56,.49),p(.65,-.51)],needles[(i+row+bit)%needles.length],worldFaces);
      for(let j=0;j<4;j++) {
        const a=j*.27-.49,side=(j+i)%2===0?1:-1;
        face([p(a,-.36*side),p(a+.25,.04*side,.032),p(a-.17,.69*side,.014)],
          needles[(i+2*row+bit+j+1)%needles.length],worldFaces);
      }
    }
  }
  const below=top+(rows.length*11.1-.74)*size;
  for(const side of [-1,1]) for(let i=0;i<3;i++) {
    const x=below+i*size*.58,z=side*(2.7-i*.72)*size;
    const p=(dx,dz)=>[x+dx*size,terrain(x+dx*size)+.07*hillHeight,z+side*dz*size];
    face([p(-.48,.93),p(-.13,.53),p(.60,-.77),p(-.5,-.2)],needles[i],worldFaces);
  }
}
function digitMask(letter) {
  if(!/^\d$/.test(letter)) return null;
  return [...Array(7)].map((_,row)=>Number.parseInt(digits[Number(letter)].slice(Math.min(4,Math.floor(row*5/7))*3).slice(0,3),2)*2);
}
const eventBoards=[];
const bandInk='#153653',eventWhite='#f5f8f7',eventBlue='#008bd2';
const sponsorArt=window.PodmuchSponsorLogo,insertArt=window.PodmuchInsertLogo;
function eventPanel(origin,axis,width,height,color,into=worldFaces,lean=0) {
  const [x,y,z]=origin,[dx,dz]=axis;
  const p=(u,v)=>[x+dx*u,y+v+lean*u,z+dz*u];
  face([p(-width/2,-height/2),p(width/2,-height/2),p(width/2,height/2),p(-width/2,height/2)],color,into);
}
function sponsorLogo(origin,axis,width,lean=0,into=worldFaces) {
  if(!sponsorArt) {
    letters('SELLO NX',[origin[0],origin[1]+width*.073,origin[2]],axis,width/49,eventBlue,into,lean);
    return;
  }
  const [x,y,z]=origin,[dx,dz]=axis,unit=width/sponsorArt.width;
  const p=(a,b)=>{
    const u=(a-sponsorArt.width/2)*unit;
    return [x+dx*u,y+(sponsorArt.height/2-b)*unit+lean*u,z+dz*u];
  };
  for(const [a,b,c,d] of sponsorArt.rectangles) face([p(a,b),p(c,b),p(c,d),p(a,d)],sponsorArt.color,into);
}
function insertLogo(origin,axis,width,maxHeight,lean=0,into=worldFaces) {
  if(!insertArt) {
    letters('InsERT',origin,axis,width/43,'#0171b7',into,lean);
    return;
  }
  const [x,y,z]=origin,[dx,dz]=axis;
  const scale=Math.min(width/insertArt.width,maxHeight/insertArt.height);
  const points=insertArt.points.map(([a,b])=>{
    const u=(a-insertArt.width/2)*scale;
    return [x+dx*u,y+(insertArt.height/2-b)*scale+lean*u,z+dz*u];
  });
  for(const triangle of insertArt.triangles) face(triangle.map(i=>points[i]),insertArt.color,into);
}
function resultsVenue() {
  const x=baseExitX*hillScale,y=terrain(x),z=landingWidth(x);
  return {x,y,z,gap:exitHalfGap*hillScale,prop:clamp(hillWidth,.79,1.24)};
}
function resultsGate({x,y,z,gap,prop}) {
  const halfWidth=Math.max(.95,gap),height=3.10*Math.max(.95,prop);
  return {x,y,z:z+.26,halfWidth,height,post:Math.min(.20*prop,halfWidth*.24),beam:.36*prop};
}
function leaderPodium({x,y,z,prop}) {
  return {x:x-4.7*prop,y:y-.13,z:z+5.2*prop};
}
function compactLabel(label,x,y,z,axis,width,size,color,into=worldFaces) {
  const text=label.slice(0,24);
  letters(text,[x,y,z],axis,Math.min(size,width/Math.max(1,text.length*6)),color,into);
}
const timberStartHills=new Set(['innsbruck','bischofshofen']);
const gateWarmups=['watch','goggles','watch','watch','goggles'];
const trainingQueue=[
  {country:'AUT',suit:'#c92c34',legs:'#b02229',helmet:'#f4f2ee',skis:'#e9d236',faceId:9},
  {country:'SLO',suit:'#346a47',legs:'#2a573a',helmet:'#d94a38',skis:'#e9d236',faceId:6},
  {country:'NOR',suit:'#1f324d',legs:'#18273d',helmet:'#233042',skis:'#8bd450',faceId:3},
  {country:'GER',suit:'#233d63',legs:'#1b3152',helmet:'#f0f3f7',skis:'#e9d236',faceId:1},
  {country:'POL',suit:'#e6c636',legs:'#d4b228',helmet:'#222a36',skis:'#2c68b4',faceId:5}
].map(profile=>({...defaultAthlete,...profile}));
let startBackdrop=[],startBench=[],startSeat=[],startDeck=[],startDecals=[],startTitle=[],startBenchHill=null,startBenchGate=null;
let podiumStageStart=0,podiumStageEnd=0;
function startDeckHeight(x) {
  return ramp(x)+.12;
}
function buildStartBench(gate) {
  if(startBenchHill===activeHill&&startBenchGate===gate) return;
  startBenchHill=activeHill;
  startBenchGate=gate;
  startBackdrop=[];
  startBench=[];
  startSeat=[];
  startDeck=[];
  startDecals=[];
  startTitle=[];
  const x=startGateX(gate),backAxis=[0,-1],lx=x-1.46,ly=ramp(lx)+1.18;
  const gateX=x-.22,y=ramp(gateX);
  const galv=['#9daab4','#83919c','#667480'];
  const darkMetal=['#3a4652','#2c3640','#1f2830'];

  // 1) Clean white cylindrical FIS starting bar + galvanized steel side brackets.
  const barY=y+.58,barX=gateX-.06,barR=.066,barHalf=1.60;
  for(let i=0;i<8;i++) {
    const a0=i*Math.PI/4,a1=(i+1)*Math.PI/4;
    const x0=barX+barR*Math.cos(a0),y0=barY+barR*Math.sin(a0);
    const x1=barX+barR*Math.cos(a1),y1=barY+barR*Math.sin(a1);
    const shade=i<2||i>=6?'#eef3f7':i<4?'#dbe3ea':'#bfc9d2';
    face([[x0,y0,-barHalf],[x0,y0,barHalf],[x1,y1,barHalf],[x1,y1,-barHalf]],shade,startSeat,0,null,finishes.coated);
  }
  for(const side of [-1,1]) {
    const z=side*1.58;
    box(barX-.18,barY-.12,z-.06,.34,.22,.12,galv,startBench,finishes.coated);
    box(barX-.12,y-.04,z-.08,.22,.56,.16,galv,startBench,finishes.coated);
    // Horizontal mounting rail extending toward the stepped stairs
    box(barX-.16,barY-.06,side*1.64-(side<0?.58:0),.12,.11,.58,galv,startBench,finishes.coated);
  }

  // 2) Numbered gate step plaques (1..10) along BOTH edges of the inrun stairs.
  for(const g of gateNumbers) {
    const gx=startGateX(g),gy=ramp(gx);
    for(const side of [-1,1]) {
      const pz=side*1.54;
      box(gx-.14,gy+.02,pz-.13,.24,.28,.26,galv,startBench,finishes.coated);
      face([[gx+.105,gy+.05,pz-.10],[gx+.105,gy+.05,pz+.10],[gx+.105,gy+.26,pz+.10],[gx+.105,gy+.26,pz-.10]],
        g===gate?'#e8f7f0':'#e2e8ee',startBench,0,null,finishes.coated);
      compactLabel(String(g),gx+.116,gy+.225,pz,backAxis,.18,.026,g===gate?'#0b4c54':'#1c242e',startDecals);
    }
  }

  // 3) Wide white FIS World Cup sponsor wall with deep navy-blue header ("FIS SKI JUMPING").
  const wallHalf=1.68,wallBot=ly-.82,wallTop=ly+1.06,headerBot=wallTop-.36;
  box(lx-.09,wallBot,-wallHalf-.04,.11,wallTop-wallBot,wallHalf*2+.08,galv,startBackdrop,finishes.coated);
  // Crisp white sponsor board face
  face([[lx+.026,wallBot,-wallHalf],[lx+.026,wallBot,wallHalf],[lx+.026,headerBot,wallHalf],[lx+.026,headerBot,-wallHalf]],
    '#f2f5f8',startBackdrop,0,null,finishes.cover);
  // Deep navy-blue FIS header band
  face([[lx+.028,headerBot,-wallHalf],[lx+.028,headerBot,wallHalf],[lx+.028,wallTop,wallHalf],[lx+.028,wallTop,-wallHalf]],
    '#153e6f',startBackdrop,0,null,finishes.cover);
  // Corner FIS white badges on the navy header
  for(const z of [-1.42,1.42]) {
    face([[lx+.034,headerBot+.055,z-.18],[lx+.034,headerBot+.055,z+.18],[lx+.034,wallTop-.055,z+.18],[lx+.034,wallTop-.055,z-.18]],
      '#eef4fa',startBackdrop,0,null,finishes.cover);
    compactLabel('FIS',lx+.041,wallTop-.11,z,backAxis,.30,.026,'#153e6f',startTitle);
  }
  compactLabel('FIS SKI JUMPING',lx+.038,wallTop-.115,0,backAxis,2.15,.034,'#f4f8fc',startTitle);
  // 4x5 checkerboard of clean sponsor tiles on the white backdrop
  const tilePalette=['#c42828','#1e4e8c','#5f4b8b','#27323f'];
  for(let row=0;row<4;row++) for(let col=0;col<5;col++) {
    const cz=mix(1.32,-1.32,col/4),cy=mix(headerBot-.20,wallBot+.18,row/3);
    const tileCol=tilePalette[(row*2+col)%tilePalette.length];
    const hw=.22,hh=.095,px=lx+.033;
    face([[px,cy-hh,cz+hw],[px,cy-hh,cz-hw],[px,cy+hh,cz-hw],[px,cy+hh,cz+hw]],tileCol,startBackdrop,0,null,finishes.cover);
    // Thin white inner accent stripe for logo-like detail
    face([[px+.004,cy-.025,cz+hw*.72],[px+.004,cy-.025,cz-hw*.72],[px+.004,cy+.025,cz-hw*.72],[px+.004,cy+.025,cz+hw*.72]],
      '#f4f7fa',startBackdrop,0,null,finishes.cover);
  }
  for(const z of [-1.45,1.45]) {
    box(lx-.15,wallBot-.42,z-.05,.10,wallTop-wallBot+.42,.10,galv,startBackdrop,finishes.coated);
  }

  // 4) Authentic 3-lamp FIS start traffic light (Red / Amber / Glowing Green) on a steel pole.
  const poleX=gateX+.44,poleZ=-2.02,poleBaseY=ramp(poleX)-.08;
  box(poleX-.035,poleBaseY,poleZ-.035,.07,1.98,.07,galv,startBench,finishes.coated);
  box(poleX-.11,poleBaseY+1.34,poleZ-.125,.22,.64,.25,darkMetal,startBench,finishes.coated);
  const drawLens=(lyPos,rimCol,glowCol,mat)=>{
    const ring=[];
    for(let i=0;i<14;i++) {
      const a=i*Math.PI*2/14;
      ring.push([poleX+.116,lyPos+.068*Math.cos(a),poleZ+.068*Math.sin(a)]);
    }
    face(ring,rimCol,startBench,0,null,finishes.rubber);
    face(ring.map(([px,py,pz])=>[px+.006,mix(lyPos,py,.72),mix(poleZ,pz,.72)]),glowCol,startDecals,mat);
  };
  drawLens(poleBaseY+1.84,'#1a1e24','#7a2424',0);
  drawLens(poleBaseY+1.66,'#1a1e24','#8c6e1f',0);
  drawLens(poleBaseY+1.48,'#1a1e24','#39f28d',4);
  // Timing junction box mounted below the traffic light
  box(poleX-.09,poleBaseY+.42,poleZ-.16,.18,.34,.22,['#cfd6dc','#b8c2ca','#9aa6b0'],startBench,finishes.coated);

  // 5) Stepped galvanized steel grating waiting terraces + railings + wooden bench (like the photo).
  const stepCount=5;
  for(let sIdx=0;sIdx<stepCount;sIdx++) {
    const sx0=gateX-.35+sIdx*.96,sx1=sx0+1.04;
    const sy=ramp(sx0)+.10;
    const zNear=1.96+sIdx*.32,zFar=zNear+2.55;
    // Galvanized grating tread + riser frame
    box(sx0,sy-.12,-zFar,sx1-sx0,.12,zFar-zNear,galv,startDeck,finishes.coated);
    box(sx0+.03,sy-.015,-zFar+.04,sx1-sx0-.06,.02,zFar-zNear-.08,['#6d7a84','#5b6770','#4b565e'],startDeck,finishes.coated);
    // Support legs down to snow
    for(const zLeg of [zNear+.12,zFar-.12]) {
      const foot=Math.min(sy-.25,snowfield(sx0,-zLeg));
      box(sx0+.04,foot,-zLeg-.045,.09,sy-foot,.09,galv,startDeck,finishes.coated);
    }
    // Outer & front galvanized steel safety railings with posts
    box(sx0+.06,sy,-zFar+.06,.055,.94,.055,galv,startDeck,finishes.coated);
    for(const rh of [.46,.90]) {
      box(sx0+.04,sy+rh,-zFar+.055,sx1-sx0+.06,.042,.042,galv,startDeck,finishes.coated);
    }
    if(sIdx===stepCount-1) {
      for(let rz=zNear+.08;rz<=zFar-.04;rz+=.46) {
        box(sx1-.08,sy,-rz-.025,.05,.94,.05,galv,startDeck,finishes.coated);
      }
      for(const rh of [.46,.90]) {
        box(sx1-.085,sy+rh,-zFar+.05,.045,.045,zFar-zNear-.06,galv,startDeck,finishes.coated);
      }
    }
  }
  // Upper dark wooden waiting bench right beside the traffic light
  const benchY=ramp(gateX-.20)+.10;
  box(gateX-.25,benchY+.38,-4.10,1.45,.07,.44,['#594637','#47372b','#382b22'],startDeck,finishes.oak);
  for(const bx of [gateX-.15,gateX+1.05]) {
    box(bx,benchY,-4.02,.08,.38,.30,darkMetal,startDeck,finishes.coated);
  }
}
function gateQueueProfiles(limit) {
  if(onlineJump)return (onlineJump.queue??[]).slice(0,limit);
  if(!competition)return trainingQueue.slice(0,limit);
  const order=competition.order??competition.queue;
  const current=order.findIndex(row=>row.bib===competition.active?.bib);
  return current<0?[]:order.slice(current+1,current+1+limit).map(row=>competitionAppearance(row));
}
function addGateQueue(actor,model,podium,full,gateX) {
  const size=width<650||cameraSettings.quality===0?3:5;
  const arrivals=gateQueueProfiles(size);
  // 5 waiting jumpers standing on the stepped galvanized metal terraces holding upright skis.
  const spots=[[.32,2.85],[1.26,3.20],[2.22,3.55],[3.18,3.92],[4.14,4.28]];
  const time=(actor.waited??0)+actor.tick;
  const still=!!reducedArcMotion?.matches;
  for(const [index,appearance] of arrivals.entries()) {
    const [offset,z]=spots[index],mode=gateWarmups[index%gateWarmups.length];
    const sx=gateX+offset,sy=ramp(gateX-.35+index*.96)+.10;
    const queued={x:sx,y:sy,z:-z,yaw:.42+.06*(index%3),
      appearance,gateWarmup:mode,uprightSkis:true};
    const extra=finishSkier(queued,mode,time,index+2,still);
    model.push(...extra.faces);
    if(full)podium.push({rig:extra.rig,appearance});
    else model.push(...skier({...queued,stageDeck:true,partner:true,tick:still?0:time+index,
      state:'ready',v:0,vx:0,vy:0,wind:0,windSide:0}));
  }
}
function awardPodium(cx,y,cz,prop,height,width,depth,place) {
  const finishesByPlace=[['#ffdf89','#deab42','#9c682a'],['#e1eff8','#b9cedd','#7495a9'],['#efb184','#c8764d','#8b4933']];
  const medal=finishesByPlace[place-1];
  const w=width/2,d=depth/2;
  const outline=[[-w+.09,-d],[w-.09,-d],[w,-d+.09],[w,d-.09],[w-.09,d],[-w+.09,d],[-w,d-.09],[-w,-d+.09]];
  const ring=(h,scale)=>outline.map(([u,v])=>[cx+u*scale*prop,y+h*prop,cz+v*scale*prop]);
  let last=ring(0,.92);
  for(const [h,scale,palette] of [[.056,1,medal],[height-.084,.974,graphite],[height-.038,1,medal],[height,1,beamPaint]]){
    const row=ring(h,scale);
    for(let i=0;i<row.length;i++){
      const j=(i+1)%row.length;
      face([last[i],last[j],row[j],row[i]],palette[i===0?1:2],worldFaces,0,null,finishes.coated);
    }
    last=row;
  }
  face(last,'#27465a',worldFaces,0,null,finishes.rubber);
  const size=Math.min(.042,(height-.15)/7)*prop;
  compactLabel(String(place),cx,y+height*.5*prop+3.45*size,cz-d*prop-.012,[-1,0],.54*prop,size,medal[0]);
}
function awardFrame(x,y,z,w,h,accent) {
  const post=.037*h;
  for(const sign of [-1,1]) {
    const u=x+sign*(w/2+post*.34);
    box(u-post*.5,y,z-.19,post,h+.06,.33,graphite,worldFaces,finishes.coated);
    box(u-post*.48,y+.11,z-.207,post*.96,h*.82,.023,accent,worldFaces,finishes.coated);
    const glow=u+sign*post*.26;
    face([[glow-.014,y+.12,z-.211],[glow+.014,y+.12,z-.211],
      [glow+.014,y+h*.94,z-.211],[glow-.014,y+h*.94,z-.211]],'#ffe6b7',worldFaces,4);
  }
  box(x-w/2-post,y+h,z-.26,w+post*2,.092,.52,accent,worldFaces,finishes.coated);
  box(x-w/2-post,y+h+.092,z-.25,w+post*2,.05,.49,terrace,worldFaces);
  box(x-w*.48,y+h*.79,z-.042,w*.96,h*.011,.026,accent,worldFaces,finishes.coated);
}
function buildEventVenue(hill) {
  const axis=[-1,0],venueName=hill.id==='zakopane'?'ZAKOPANE':hill.name;
  for(const [ref,side,width,brand] of [[-82,-1,2,'SKOKI 2027'],[-28,-1,1.5,'SELLO'],[-36,-1,1.5,'InsERT']]) {
    const x=ref*hillScale,y=ramp(x)+.52,z=side*2.22,dir=[-side,0],lean=slope(ramp,x)*dir[0];
    eventPanel([x,y,z],dir,width,.50,bandInk,worldFaces,lean);
    eventPanel([x,y,z-side*.018],dir,width-.10,.40,brand==='SKOKI 2027'?'#204969':eventWhite,worldFaces,lean);
    if(brand==='SELLO') sponsorLogo([x,y,z-side*.029],dir,1.10,lean);
    else if(brand==='InsERT') insertLogo([x,y,z-side*.031],dir,1.20,.335,lean);
    else letters(brand,[x,y+.113,z-side*.031],dir,.031,'#eaf3f8',worldFaces,lean);
  }
  const venue=resultsVenue(),{x,y,z,gap,prop}=venue;
  const {z:gateZ,halfWidth,height,post,beam}=resultsGate(venue);
  face([[x-8.2*prop,y-.09,z+.27],[x+7.3*prop,y-.09,z+.27],
    [x+7.3*prop,y-.09,z+10.7*prop],[x-8.2*prop,y-.09,z+10.7*prop]],'#d6e1e8',worldFaces);
  for(const sign of [-1,1]) {
    const edge=x+sign*(halfWidth-post/2);
    box(edge-post/2,y-.13,gateZ-.04,post,height+.13,.42*prop,steel,worldFaces);
    box(edge-post*.61,y+.27,gateZ-.101,post*1.22,1.23*prop,.21*prop,['#3b82ae','#276c9d','#1d567e'],worldFaces);
  }
  box(x-halfWidth,y+height-beam,gateZ-.04,halfWidth*2,beam,.41*prop,['#5c819c','#295373','#254963'],worldFaces);
  const sign=[x,y+height-beam/2,gateZ-.055];
  eventPanel(sign,axis,halfWidth*2-.12,beam*.86,eventWhite);
  sponsorLogo([sign[0],sign[1],sign[2]-.009],axis,Math.min(.94*prop,halfWidth*1.38));
  face([[x-gap,y+.039,z-.46],[x+gap,y+.039,z-.46],[x+gap,y-.06,z+6.18*prop],[x-gap,y-.06,z+6.18*prop]],'#bbcdd9',worldFaces);
  for(const [i,sign] of [-1,1].entries()) {
    const bx=x+sign*(gap+1.40*prop),bz=z+.82,by=y+1.46*prop;
    box(bx-.064,y-.25,bz,.128,1.45*prop+.25,.18,steel,worldFaces);
    box(bx-1.13*prop,by-.57*prop,bz,2.26*prop,1.20*prop,.16,steel,worldFaces);
    eventPanel([bx,by,bz-.024],axis,2.16*prop,1.08*prop,'#142b3d');
    eventPanel([bx,by+.416*prop,bz-.035],axis,2.10*prop,.23*prop,'#285877');
    compactLabel(i?'REKORD SKOCZNI':'WYNIK SKOKU',bx,by+.484*prop,bz-.045,axis,1.98*prop,.021*prop,'#e3f5ff');
    eventBoards.push({x:bx,y:by,z:bz-.052,scale:prop});
  }

  podiumStageStart=worldFaces.length;
  const stageX=x+3.2*prop,stageZ=z+8.1*prop,stageY=terrain(x)-.13;
  box(stageX-2.7*prop,stageY-.32,stageZ-1.50*prop,5.4*prop,.32,2.90*prop,steel,worldFaces);
  box(stageX-.43*prop,stageY-.13,stageZ-1.99*prop,.86*prop,.34*prop,.54*prop,steel,worldFaces);
  const gold=['#ffe9a8','#dda84e','#aa7536'];
  const teal=['#69ded7','#12888d','#115567'];
  box(stageX-2.68*prop,stageY-.015,stageZ-1.54*prop,5.36*prop,.023,1.56*prop,graphite,worldFaces,finishes.rubber);
  box(stageX-2.7*prop,stageY-.11,stageZ-1.56*prop,5.4*prop,.068,.07,teal,worldFaces,finishes.coated);
  sponsorWall(stageX,stageY,stageZ,5.00*prop,3.20*prop,venueName,6,4);
  awardFrame(stageX,stageY,stageZ,5*prop,3.20*prop,teal);
  for(const [i,h] of [.41,.52,.31].entries()) {
    const cx=stageX+(1-i)*1.12*prop;
    awardPodium(cx,stageY,stageZ-1.01*prop,prop,h,1.08,.84,[2,1,3][i]);
  }
  podiumStageEnd=worldFaces.length;
  const {x:leadX,z:leadZ}=leaderPodium({x,y,z,prop});
  const width=2.64*prop,wallHeight=2.80*prop;
  sponsorWall(leadX,stageY,leadZ,width,wallHeight,'LIDER',3,4);
  awardFrame(leadX,stageY,leadZ,width,wallHeight,gold);
  box(leadX-1.4*prop,stageY-.21,leadZ-1.67*prop,2.8*prop,.21,1.87*prop,graphite,worldFaces,finishes.rubber);
  awardPodium(leadX,stageY,leadZ-.87*prop,prop,.45,1.20,.94,1);
  box(leadX-.43*prop,stageY,leadZ-1.65*prop,.86*prop,.21*prop,.31*prop,teal,worldFaces,finishes.coated);
}
function sponsorWall(x,y,z,width,height,title,cols,rows) {
  const axis=[-1,0];
  box(x-width/2,y-.09,z,width,height+.09,.15,steel,worldFaces);
  eventPanel([x,y+height*.51,z-.018],axis,width*.96,height*.95,bandInk);
  compactLabel(title,x,y+height*.925,z-.038,axis,width*.86,height*.023,'#e9f7ff');
  const cellW=width*.88/cols,cellH=height*.62/rows;
  for(let row=0;row<rows;row++) for(let col=0;col<cols;col++) {
    const xx=x+(col-(cols-1)/2)*cellW,yy=y+height*.69-row*cellH;
    eventPanel([xx,yy,z-.027],axis,cellW*.94,cellH*.87,eventWhite);
    if((row+col)%3===0) sponsorLogo([xx,yy,z-.041],axis,cellW*.72);
    else if((row+col)%3===2) insertLogo([xx,yy,z-.041],axis,cellW*.79,cellH*.72);
    else compactLabel('SKOKI 2027',xx,yy+cellH*.13,z-.039,axis,cellW*.78,cellH*.030,bandInk);
  }
}
const eventScreenFaces=[];
function updateEventScreens(result=null) {
  eventScreenFaces.length=0;
  const axis=[-1,0],record=best?`${num(best)} M`:'–';
  for(const [i,{x,y,z,scale}] of eventBoards.entries()) {
    const content=i?[activeHill.id==='zakopane'?'ZAKOPANE':activeHill.name,record]:
      result?[currentJumper().name,`${num(result.distance)} M`,`${num(result.points)} PKT`]:['SKOKI 2027','–',''];
    for(const [line,label] of content.entries()) {
      compactLabel(label,x,y+([.212,.008,-.276][line])*scale,z,axis,1.87*scale,
        (line===1?.036:.021)*scale,line===1?'#9be4ff':'#e1f1f8',eventScreenFaces);
    }
  }
}
const venueSeats={
  zakopane:[['#d34952','#a42f3d','#792730'],['#edf1f4','#d4dfe6','#b5c1cb'],['#c73746','#9e2836','#852e38']],
  planica:[['#7ba544','#588338','#456a33'],['#408d8f','#216f78','#195868'],['#9bbd64','#78944e','#547839']],
  innsbruck:[['#e02642','#ad2036','#871b2a'],['#edf2f7','#c4d1dc','#aeb9c7'],['#df3b4d','#a21e33','#801b2c']],
  willingen:[['#d6a548','#ac7c2e','#906c2c'],['#24638e','#224e74','#1b3558'],['#e5d2a5','#c4ac7a','#a38c60']],
  vikersund:[['#b73848','#872334','#611b2a'],['#264b73','#1b385b','#182a47'],['#dae7f0','#adbfcf','#90a1b2']]
};
const landscapeStyle={planica:'alpine',innsbruck:'alpine',willingen:'upland',vikersund:'nordic'};
const venueLandscapes=new Map();
function venueLandscape(setting) {
  if(venueLandscapes.has(setting)) return venueLandscapes.get(setting);
  const landscape=[];
  buildMountains(landscape,setting);
  if(setting!=='alpine') {
    let seed=43491;
    const sample=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<350;i++) {
      const x=-163+sample()*795,z=(174+sample()*315)*(i%2?-1:1);
      const y=backgroundTerrain(x,z,setting)-.48,h=4+sample()*6;
      for(const [offset,rise,width,color] of [[.12,.70,.16,'#607e78'],[.39,.67,.122,'#708d86']]) {
        const radius=h*width,base=y+h*offset,tip=[x+.21,base+h*rise,z];
        const b=[[x-radius,base,z],[x,base,z-radius],[x+radius,base,z],[x,base,z+radius]];
        for(let j=0;j<4;j++) face([b[j],b[(j+1)%4],tip],color,landscape);
      }
    }
  }
  venueLandscapes.set(setting,landscape);
  return landscape;
}
const hostFlagColors={
  zakopane:['#f4f6f8','#dc143c'],wisla:['#f4f6f8','#dc143c'],sosnowa:['#f4f6f8','#dc143c'],graniowa:['#f4f6f8','#dc143c'],srebrna:['#f4f6f8','#dc143c'],
  'career-small':['#f4f6f8','#dc143c'],'career-medium':['#f4f6f8','#dc143c'],'career-iron':['#f4f6f8','#dc143c'],'career-fis-szczyrk':['#f4f6f8','#dc143c'],
  innsbruck:['#ed2939','#f4f6f8'],bischofshofen:['#ed2939','#f4f6f8'],'career-stams':['#ed2939','#f4f6f8'],'career-villach':['#ed2939','#f4f6f8'],
  planica:['#f4f6f8','#005da4'],'career-kranj':['#f4f6f8','#005da4'],
  willingen:['#181818','#dd0000'],oberstdorf:['#181818','#dd0000'],garmisch:['#181818','#dd0000'],titisee:['#181818','#dd0000'],
  'career-hinterzarten':['#181818','#dd0000'],'career-klingenthal-large':['#181818','#dd0000'],'career-brotterode':['#181818','#dd0000'],
  vikersund:['#ba0c2f','#00205b'],lillehammer:['#ba0c2f','#00205b'],oslo:['#ba0c2f','#00205b'],'career-notodden':['#ba0c2f','#00205b'],
  ruka:['#f4f6f8','#003580'],lahti:['#f4f6f8','#003580'],'lahti-duza':['#f4f6f8','#003580'],
  engelberg:['#da291c','#f4f6f8'],'career-einsiedeln':['#da291c','#f4f6f8'],'career-kandersteg':['#da291c','#f4f6f8'],
  sapporo:['#f4f6f8','#bc002d'],
  'lake-placid':['#b22234','#3c3b6e'],'career-iron-mountain':['#b22234','#3c3b6e'],
  'career-falun':['#006aa7','#fecc00'],'career-falun-large':['#006aa7','#fecc00'],
  'career-frenstat':['#f4f6f8','#d7141a'],
  'career-rasnov':['#002b7f','#fcd116'],
  'career-zhangjiakou':['#de2910','#ffde00'],
  'career-predazzo-nh':['#009246','#ce2b37'],'career-predazzo-lh':['#009246','#ce2b37']
};
function venueFaces(hill,inrun) {
  const flagPair=hostFlagColors[hill.id]??['#f4f6f8','#dc143c'];
  const tintFlag=f=>f.hostFlag!==undefined?{...f,color:flagPair[f.hostFlag]}:f;
  const seats=venueSeats[hill.id];
  if(!seats) return [...mesh.map(tintFlag),...inrun];
  const stands=mesh.slice(standsStart,standsEnd);
  const colors=new Map(seating.flatMap((row,i)=>row.map((old,j)=>[old,seats[i][j]])));
  for(let i=0;i<stands.length;i++) {
    if(stands[i].hostFlag!==undefined) stands[i]={...stands[i],color:flagPair[stands[i].hostFlag]};
    else {
      const color=colors.get(stands[i].color);
      if(color) stands[i]={...stands[i],color};
    }
  }
  const style=landscapeStyle[hill.id];
  const backdrop=style?venueLandscape(style):mesh.slice(mountainsStart,townEnd);
  const afterStands=mesh.slice(standsEnd,mountainsStart).map(tintFlag);
  return [...mesh.slice(0,standsStart),...stands,...afterStands,...backdrop,
    ...(hill.id==='innsbruck'?mesh.slice(mountainsEnd,townEnd):[]),...mesh.slice(townEnd),...inrun];
}

function venueLoft(x,y,z,outline,sections,finish) {
  const rings=sections.map(([height,scale,paint])=>({
    points:outline.map(([u,v])=>[x+u*scale,y+height,z+v*scale]),paint
  }));
  for(let j=1;j<rings.length;j++) {
    const a=rings[j-1].points,b=rings[j].points,{paint}=rings[j];
    for(let i=0;i<a.length;i++) {
      const next=(i+1)%a.length;
      face([a[i],a[next],b[next],b[i]],paint[i%paint.length],worldFaces,0,null,finish[j-1]);
    }
  }
  face(rings.at(-1).points,'#e3edf1',worldFaces,1);
}

function viewingCanopy(start,span,side,accent) {
  const z=side*(landingWidth(start)+6.5),width=4.8*hillWidth;
  const posts=Math.round(span/5.5);
  const roof=x=>terrain(x)+6.5;
  for(let i=0;i<posts;i++) {
    const x=start+span*i/posts,b=start+span*(i+1)/posts;
    const p=(q,edge,h=0)=>[q,roof(q)+(edge===0?.72:0)+h,z+side*edge];
    const foot=Math.min(terrain(x),snowfield(x,z+side*width))-.30;
    box(x-.10,foot,z+side*width-.1,.20,roof(x)-foot,.20,steel,worldFaces);
    beam(p(x,width,-.22),p(x,0,-.28),.105,steel,worldFaces);
    face([p(x,0),p(b,0),p(b,width),p(x,width)],'#d9e4e9',worldFaces,1);
    face([p(x,0,-.36),p(b,0,-.36),p(b,0),p(x,0)],accent,worldFaces);
  }
}

function bergiselLandmarks() {
  // The cantilever, concrete core and glazed crown establish the Bergisel silhouette.
  const x=initialX-11.2,y=ramp(x),z=-9.15;
  const ground=snowfield(x,z)-.6;
  box(x-2.35,ground,z-1.42,3.9,y-ground+7.4,3.8,towerConcrete,worldFaces);
  const outline=[[-10,0],[-8.5,-2.45],[-5,-3.4],[5.7,-3.3],[10,-2.05],[12,-.1],
    [11,1.8],[7.8,3.05],[-4.8,3.4],[-8.3,2.2]];
  const white=['#e5ecf0','#bbcbd3','#cbd9e0'];
  const glass=['#6d95b0','#97bcce','#56758e','#7c9fb2'];
  venueLoft(x,y,z,outline,[[3.8,.66,white],[5.1,1,white],[7.8,1,glass],[8.38,.97,white],[8.82,.86,white]],
    [finishes.steel,finishes.glass,finishes.steel,finishes.steel]);
  for(const [a,b] of [[[-5,-3.4],[5.7,-3.3]],[[-4.8,3.4],[7.8,3.05]]]) {
    for(let i=1;i<10;i++) {
      const u=mix(a[0],b[0],i/10),v=mix(a[1],b[1],i/10);
      box(x+u-.032,y+5.16,z+v-.044,.064,2.62,.09,steel,worldFaces);
    }
  }
  const consoleEnd=x+23;
  for(let q=x+7;q<consoleEnd;q+=2.4) {
    const end=Math.min(consoleEnd,q+2.4);
    const p=(a,s,h)=>[a,ramp(a)+h,-5.34-s];
    face([p(q,0,1.11),p(end,0,1.11),p(end,1.66,1.47),p(q,1.66,1.47)],'#dce6eb',worldFaces,0,null,finishes.steel);
    beam(p(q,1.65,.28),p(q,1.65,1.42),.051,steel,worldFaces);
  }
  compactLabel('BERGISEL',x+2.25,y+5.02,z+3.46,[1,0],7.2,.081,'#bb253b');
  viewingCanopy(124*hillScale,22*hillScale,-1,'#b52c41');
}

function willingenLandmarks() {
  const x=-49*hillScale,y=ramp(x)+8.1,span=56*hillWidth;
  const deck=(t,edge=0)=>[x+edge,y+4.8*t*t,span*t];
  const rope=(t,edge)=>[x+edge,y+2.0+10.1*t*t,span*t];
  for(let i=0;i<36;i++) {
    const a=-1+i/18,b=a+1/18;
    face([deck(a,-.90),deck(b,-.90),deck(b,.90),deck(a,.90)],'#bac7cb',worldFaces,0,null,finishes.steel);
    for(const side of [-1,1]) {
      const p=t=>deck(t,side*.90).map((n,j)=>j===1?n+1.14:n);
      beam(deck(a,side*.90),deck(b,side*.90),.091,steel,worldFaces);
      beam(p(a),p(b),.042,steel,worldFaces);
      beam(rope(a,side*.98),rope(b,side*.98),.074,steel,worldFaces);
      beam(deck(a,side*.90),rope(a,side*.98),.028,steel,worldFaces);
    }
  }
  const anchor=['#d7ddda','#84918c','#67736d'];
  for(const side of [-1,1]) {
    const z=side*span,base=snowfield(x,z)-.51;
    box(x-2.4,base,z-1.21,4.8,Math.max(2,y-base+4.8),2.42,anchor,worldFaces,finishes.concrete);
    for(const edge of [-1,1]) box(x+edge*1.14-.14,y+4.8,z-.15,.28,8.1,.30,steel,worldFaces);
    beam([x-1.35,y+12.7,z],[x+1.35,y+12.7,z],.14,steel,worldFaces);
  }
  const hutX=initialX-4.4,z=-11.2,h=ramp(hutX)+.20;
  for(const xx of [hutX-3.66,hutX+3.5]) for(const zz of [z+.73,z+4.77]) {
    const foot=snowfield(xx,zz)-.26;
    box(xx-.18,foot,zz-.18,.36,h-1.4-foot,.36,steel,worldFaces);
  }
  beam([hutX-3.66,h-1.48,z+4.77],[hutX+3.50,snowfield(hutX+3.50,z+4.77)+.55,z+4.77],.102,steel,worldFaces);
  box(hutX-4.7,h-1.45,z,9.0,1.48,5.7,towerConcrete,worldFaces);
  const shelter=[[-4.8,0],[-4,-2.03],[-1.9,-2.8],[3.45,-2.8],[5.2,-1.36],[5.2,1.36],[3.7,2.8],[-3.4,2.8]];
  const bronze=['#bea170','#8c785d','#a28e73'];
  venueLoft(hutX,h,z+2.85,shelter,[[0,.93,bronze],[.55,1,bronze],[2.6,1,['#81a2b8','#a8c0c9','#64869b']],
    [3.31,.92,bronze],[4.05,.65,bronze]],[finishes.wood,finishes.glass,finishes.steel,finishes.steel]);
  compactLabel('ADLERHORST',hutX-.4,h+.47,z+5.731,[1,0],6.4,.069,'#f5e5c6');
  for(let u=-80;u<-25;u+=5) {
    const a=u*hillScale,b=(u+5)*hillScale;
    for(const edge of [-6.23,-5.56]) beam([a,ramp(a)-.35,edge],[b,ramp(b)-.35,edge],.046,steel,worldFaces);
    box(a-.11,snowfield(a,-5.9)-.31,-6.02,.22,Math.max(.25,ramp(a)-snowfield(a,-5.9)),.23,steel,worldFaces);
  }
  const car=-64*hillScale,carY=ramp(car)-.18;
  box(car-.85,carY,-6.42,1.7,1.27,1.01,['#d4b064','#835639','#704024'],worldFaces,finishes.steel);
  box(car-.72,carY+.49,-6.48,1.44,.60,1.14,['#b4d8e7','#6493ae','#52768d'],worldFaces,finishes.glass);
  viewingCanopy(135*hillScale,24*hillScale,1,'#c1984d');
}

function vikersundLandmarks() {
  const gateX=initialX-4.1,y=ramp(gateX),z=-10.55;
  const nordicRed=['#a84947','#853332','#632528'];
  const pale=['#e4e9eb','#c1cfd7','#92a5b5'];
  const foot=Math.min(snowfield(gateX-4.2,z),snowfield(gateX+4.6,z+4.7))-.42;
  box(gateX-4.2,foot,z,8.8,y+.24-foot,4.7,towerConcrete,worldFaces);
  box(gateX-4.2,y+.24,z,8.8,2.75,4.7,nordicRed,worldFaces,finishes.wood);
  const roof=[[gateX-4.75,y+3.05,z-.4],[gateX+5.11,y+3.05,z-.4],[gateX+5.11,y+4.76,z+2.35],[gateX-4.75,y+4.76,z+2.35]];
  face(roof,'#dce7ec',worldFaces,1);
  face([roof[3],roof[2],[gateX+5.11,y+3.32,z+5.1],[gateX-4.75,y+3.32,z+5.1]],'#e3ebee',worldFaces,1);
  for(let row=0;row<5;row++) {
    const x=gateX-3.72+row*1.55;
    box(x,y+1.03,z+4.63,1.17,1.29,.115,['#bed7e3','#79a2bc','#57829d'],worldFaces,finishes.glass);
    box(x-.10,y+.83,z+4.61,.071,1.68,.14,pale,worldFaces,finishes.wood);
    if(row%2===0) face([[x+.10,y+1.07,z+4.753],[x+1.07,y+1.07,z+4.753],
      [x+1.07,y+1.31,z+4.753],[x+.10,y+1.31,z+4.753]],'#ad9877',worldFaces,4);
  }
  compactLabel('VIKERSUNDBAKKEN',gateX+.34,y+2.87,z+4.735,[1,0],7.25,.064,'#f9f1eb');
  for(let u=46;u<119;u+=6) {
    const x=u*hillScale,b=(u+6)*hillScale,edge=q=>landingWidth(q)+4.8*hillWidth;
    const p=(q,h)=>[q,terrain(q)+h,edge(q)];
    const top=3.85+1.17*Math.sin((u-46)*.060);
    beam(p(x,-.39),p(x,top),.094,steel,worldFaces);
    for(const h of [.42,1.52,2.40]) beam(p(x,h),p(b,h),.051,steel,worldFaces);
    for(let j=1;j<5;j++) {
      const q=mix(x,b,j/5);
      beam(p(q,.48),p(q,2.37),.022,steel,worldFaces);
    }
  }
  const x=117*hillScale,lateral=-landingWidth(x)-11.2,h=terrain(x)-.60;
  const hall=[[-12,-4.05],[8.9,-4.05],[11.9,-1.3],[11.9,1.3],[8.9,4.05],[-12,4.05]];
  venueLoft(x,h,lateral,hall,[[0,1,pale],[1.38,1,nordicRed],[4.24,1,['#5c7f9a','#7095aa','#91b2c3']],
    [4.79,1.08,pale],[5.6,1.02,pale]],[finishes.wood,finishes.glass,finishes.steel,finishes.steel]);
  for(let j=-5;j<=4;j++) box(x+j*1.92,h+1.36,lateral+4.025,.09,2.94,.10,steel,worldFaces);
  const hallFoot=Math.min(h-.51,snowfield(x-12.2,lateral-3.7)-.32,snowfield(x+12.2,lateral+3.7)-.32);
  box(x-12.6,hallFoot,lateral-4.28,25.7,h+.06-hallFoot,8.57,towerConcrete,worldFaces);
  compactLabel('SKIFLYGING',x-.72,h+4.77,lateral+4.36,[1,0],11.9,.113,'#edf6fa');
  viewingCanopy(129*hillScale,25*hillScale,-1,'#932c3d');
}

// Design studies of local stadium silhouettes, not surveyed hill profiles.
// Roof, finish, canopy rise, span, location along the landing slope, observation decks.
const architecture={
  zakopane:['gable','#86432a',2.30,11.0,87,1],wisla:['gable','#b73940',1.45,10.6,84,2],
  planica:['wing','#4c8a47',1.75,14.4,87,2],vikersund:['sail','#ab273d',1.28,12,95,2],
  innsbruck:['wing','#a7bac7',.88,12.4,90,1],oberstdorf:['arch','#247793',1.38,11.3,96,2],
  garmisch:['sail','#5785a1',2.3,13.8,84,1],bischofshofen:['gable','#874f34',1.28,12.8,97,1],
  lillehammer:['gable','#9a372e',1.91,12.9,88,2],oslo:['sail','#9eb6c4',2.76,14.7,85,2],
  ruka:['sail','#317699',1.25,10,89,1],titisee:['gable','#74402f',2.9,11.8,90,1],
  engelberg:['gable','#bb3830',2.2,12.3,83,2],sapporo:['wing','#244465',1.17,10.1,102,2],
  willingen:['arch','#2b607b',1.09,12.3,88,2],'lake-placid':['arch','#236794',1.8,13.6,93,2],
  lahti:['wing','#326498',1.31,10,84,1],'lahti-duza':['wing','#326498',1.31,12,92,2],
  sosnowa:['gable','#36735e',1.5,10,85,1],graniowa:['arch','#3c5a77',1.65,11,90,1],
  srebrna:['sail','#94baca',1.42,13.4,94,2],
  'career-small':['gable','#925735',1.56,9.7,79,1],'career-medium':['gable','#954d36',1.93,10.6,85,1],
  'career-iron':['gable','#a34937',1.25,10,88,1],'career-fis-szczyrk':['gable','#a34937',1.5,11.3,89,1],
  'career-stams':['gable','#845437',1.71,10.8,94,1],'career-falun':['arch','#a03930',.83,10.9,82,1],
  'career-falun-large':['arch','#a03930',1.14,12.1,85,2],'career-villach':['gable','#914735',1.28,10,81,1],
  'career-frenstat':['arch','#3c5a79',.8,10.2,90,1],'career-einsiedeln':['sail','#ad353b',.93,11.2,85,1],
  'career-kranj':['wing','#4c8a47',1.28,10.8,93,1],'career-hinterzarten':['gable','#664b3b',2.45,11.2,88,1],
  'career-rasnov':['arch','#3f6b9b',1.24,10.46,92,1],'career-kandersteg':['gable','#7a4331',2.18,11.43,91,1],
  'career-notodden':['gable','#834033',1.29,10.9,85,1],'career-klingenthal-large':['sail','#166683',2,14,92,2],
  'career-zhangjiakou':['wing','#b64343',1.83,15.2,96,2],'career-brotterode':['gable','#674739',1.75,10,89,1],
  'career-iron-mountain':['arch','#464e68',1.65,11.3,96,2],
  'career-predazzo-nh':['sail','#6d963e',1.25,11.6,87,1],'career-predazzo-lh':['sail','#6d963e',1.55,13.5,89,2]
};
function stadiumRoof(hill,x,y,z) {
  const [kind,paint,rise,span,,tiers]=architecture[hill.id]??['arch','#34596a',.78,10.1,89,1];
  const wood=kind==='gable',trim=wood?['#b78967','#815439','#623c28']:brushed;
  const finish=wood?finishes.oak:finishes.coated;
  const profile=t=>kind==='gable'?1-Math.abs(t):kind==='wing'?t*t:
    kind==='arch'?1-t*t:.5+.5*Math.sin(t*1.72);
  const at=(t,d,h)=>[x+span*t/2,y+3.07+rise*profile(t)+h,z+d];
  for(let i=0;i<16;i++){
    const a=i/8-1,b=a+.125;
    face([at(a,-2.61,.14),at(b,-2.61,.14),at(b,2.52,.14),at(a,2.52,.14)],'#e4f3fc',worldFaces,1);
    face([at(a,-2.61,0),at(b,-2.61,0),at(b,2.52,0),at(a,2.52,0)],trim[1],worldFaces,0,null,finish);
    for(const d of [-2.61,2.52]){
      face([at(a,d,-.13),at(b,d,-.13),at(b,d,.14),at(a,d,.14)],paint,worldFaces,0,null,finish);
      if(i%2===0&&rise*profile(a)>.14)beam([x+a*span/2,y+3,z+d*.78],at(a,d*.78,0),.059,trim,worldFaces,finish);
      const low=t=>[x+t*span/2,y+2.99,z+d*.78];
      face([low(a),low(b),at(b,d*.78,0),at(a,d*.78,0)],wood?'#74452f':'#386178',worldFaces,0,null,wood?finishes.oak:finishes.glass);
    }
    if(i%2===0)beam(at(a,-2.68,-.08),at(a,2.57,-.08),.068,trim,worldFaces,finish);
  }
  for(const side of [-1,1]){
    face([at(side,-2.61,0),at(side,2.52,0),at(side,2.52,.14),at(side,-2.61,.14)],paint,worldFaces);
    if(profile(side)>.05)face([at(side,-2.04,0),at(side,1.98,0),[x+side*span/2,y+3,z+1.98],
      [x+side*span/2,y+3,z-2.04]],trim[1],worldFaces,0,null,finish);
    beam([x+side*4,y+.2,z-1.6],[x+side*4,y+3,z-1.95],.106,trim,worldFaces,finish);
  }
  if(tiers===2) {
    box(x-3.48,y-2.64,z-1.77,6.96,.28,3.54,graphite,worldFaces,finishes.coated);
    box(x-3.2,y-2.36,z-1.58,6.4,2.04,3.16,liftGlass,worldFaces,finishes.glass);
    for(let i=-3;i<=3;i++)box(x+i-.053,y-2.36,z-1.66,.106,2.08,.12,trim,worldFaces,finish);
  }
  const front=z-1.98;
  face([[x-4.3,y+.08,front],[x+4.3,y+.08,front],[x+4.3,y+.21,front],[x-4.3,y+.21,front]],paint,worldFaces);
  // Individual timing and communications mast above the main console.
  const mast=at(.62,1.28,.1);
  beam(mast,[mast[0],mast[1]+3.12,mast[2]],.036,steel,worldFaces);
  for(const h of [1.32,1.76,2.2])box(mast[0]-.36,mast[1]+h,mast[2]-.03,.72,.041,.06,steel,worldFaces);
  box(mast[0]-.06,mast[1]+3.06,mast[2]-.06,.12,.17,.12,red,worldFaces);
}
function regionalInrun(hill){
  const id=hill.id;
  const design=architecture[id];if(!design)return;
  // Inclined steel ribs wrap the jump in Oslo and taper off at the lip in Garmisch.
  if(id==='oslo'||id==='garmisch'){
    if(id==='oslo'){
      const z=-12;
      const ring=Array.from({length:24},(_,i)=>[Math.cos(i*Math.PI/12)*7.5,Math.sin(i*Math.PI/12)*6.12]);
      const top=ramp(-109.3*hillScale)+3.6*hillHeight;
      venueLoft(-104*hillScale,top,z,ring,[[.25,.84,brushed],[.71,1,brushed],[2.36,1,liftGlass],[2.62,1.04,brushed]],
        [finishes.steel,finishes.glass,finishes.steel]);
      for(const [u,v] of ring)box(-104*hillScale+u-.047,top+.71,z+v-.047,.094,1.65,.094,steel,worldFaces);
    }
    const oslo=id==='oslo';
    for(const side of [-1,1]) {
      const rail=(i,bottom)=>{
        const t=i/28,x=(-109+95*t)*hillScale;
        const h=(oslo?7:4)*(1-t)**2+.75,depth=(oslo?9:5)*Math.sin(t*Math.PI)+2;
        return [x,ramp(x)+(bottom?-depth:side<0?h:-.18)*hillHeight,side*(3.28+(oslo?3.14:1.88)*(1-t)**2)*hillWidth];
      };
      for(let i=0;i<28;i++){
        const a=rail(i,false),b=rail(i+1,false),c=rail(i+1,true),d=rail(i,true);
        beam(a,b,.12,brushed,worldFaces);beam(c,d,.17,brushed,worldFaces);
        beam(i%2?a:b,i%2?c:d,.107,brushed,worldFaces);
        if(oslo&&side<0)face([a,b,c,d],'#98b5c9',worldFaces,8);
        if(i%4===0)beam(d,[d[0],snowfield(d[0],d[2])-.27,d[2]],.18,steel,worldFaces);
      }
    }
  }
  if(['lillehammer','lake-placid','sapporo','ruka','lahti','lahti-duza','oberstdorf'].includes(id)){
    const h=hillHeight,cross=hillWidth;
    const size=id==='lahti'?1.09:id==='lahti-duza'?.8:id==='ruka'?.57:.73;
    const offsets=id.startsWith('lahti')||id==='oberstdorf'?[size,.46]:[size];
    offsets.forEach((f,i)=>{
      const z=-(51+i*25)*cross;
      const profile=(q,side)=>{
        const x=(q*f-10*i)*hillScale;
        const level=snowfield(x,z)+.24+Math.max(0,1-q/100)**2*.54*h;
        return [x,q<0?Math.max(level,(baseRamp(q)*f+3)*h):level,z+side*(q<0?2.36:2.36+q*.079)*cross];
      };
      for(let q=-96;q<132;q+=4){
        face([profile(q,-1),profile(q,1),profile(q+4,1),profile(q+4,-1)],'#dfedf8',worldFaces,1);
        for(const side of [-1,1]){
          const a=profile(q,side),b=profile(q+4,side);
          face([a,b,[b[0],b[1]+.5,b[2]],[a[0],a[1]+.5,a[2]]],design[1],worldFaces);
          if(q<0&&q%12===0)beam(a,[a[0],snowfield(a[0],a[2])-.42,a[2]],.31,steel,worldFaces);
        }
      }
      const [x,y]=profile(-96,0);
      box(x-3,snowfield(x,z)-1,z-1.7,3.55,y-snowfield(x,z)+2,3.4,towerConcrete,worldFaces);
      box(x-4.1,y,z-3.23,5.55,3.41,6.46,liftGlass,worldFaces,finishes.glass);
      box(x-4.5,y+3.41,z-3.65,6.43,.57,7.3,brushed,worldFaces);
    });
  }
}
// Local silhouettes beyond the spectator banks. Anchor foundations to the scaled terrain.
function eventDistrict({id}) {
  const block=(...args)=>box(...args,worldFaces);
  const wood=['#b58a65','#8a6146','#543f38'],snow=['#fcfdff','#dfeaf1','#bccddd'];
  const pine=['#418577','#246359','#184249'];
  const roof=(x,y,z,w,d,h)=>{
    for(const a of [x,x+w]) face([[a,y,z],[a,y+h,z+d/2],[a,y,z+d]],wood[1],worldFaces,0,null,finishes.wood);
    for(const a of [z-.65,z+d+.65]) face([[x-.55,y-.2,a],[x+w+.55,y-.2,a],
      [x+w+.55,y+h,z+d/2],[x-.55,y+h,z+d/2]],snow[1],worldFaces,1);
  };
  if(id==='wisla'||id==='zakopane'){
    const tatra=id==='zakopane';
    for(let i=0;i<5;i++){
      const x=(tatra?155:118)*hillScale+i*13,z=(tatra?53:47)*hillWidth+Math.abs(i-2)*3;
      const y=snowfield(x,z)+3,levels=tatra?1+i%2:3-Math.floor(Math.abs(i-2)*.7);
      box(x,y-10,z,11,10+levels*3,8,wood,worldFaces,finishes.wood);
      for(let j=0;j<levels;j++){
        block(x-.4,y+j*3,z-.8,11.8,.22,9,brushed);
        block(x+.6,y+j*3+.74,z-.08,9.8,1.77,.12,liftGlass);
        for(let l=0;l<=5;l++)block(x+l*2.15,y+j*3,z-.52,.18,3,.18,wood);
      }
      roof(x,y+3*levels,z,11,8,tatra?6:3.3);
      if(tatra)roof(x+3,y+3*levels+2,z-.38,5,4,3);
      block(x+8,y+3*levels,z+2,.84,tatra?5:3.2,.9,terrace);
    }
  } else if(id==='innsbruck'){
    const walls=['#e7c198','#d9a995','#e7ddc9','#adbec1','#dbbf82'];
    for(let i=0;i<18;i++){
      const x=(95+9.7*i)*hillScale,z=(64+(i%3)*3)*hillWidth,h=8+(7*i%9);
      const y=snowfield(x,z)+h,c=walls[i%5];
      block(x,y-h-7,z,9.25,h+7,9,[c,c,c]);
      roof(x,y,z,9.25,9,2.25);
      for(let j=1;j<=Math.floor(h/3);j++)for(let k=0;k<4;k++)
        face([[x+1+2*k,y-j*3,z-.04],[x+2+2*k,y-j*3,z-.04],[x+2+2*k,y-j*3+1.6,z-.04],[x+1+2*k,y-j*3+1.6,z-.04]],'#476273',worldFaces);
      if(i===5||i===13){
        block(x+2,y,z+1,5,10,5,[c,c,c]);
        block(x+1.7,y+9.6,z+.7,5.6,.6,5.6,brushed);
        const ring=[[2,1],[7,1],[7,6],[2,6]];
        ring.forEach(([a,b],j)=>{const [u,v]=ring[(j+1)%4];
          face([[x+a,y+10,z+b],[x+u,y+10,z+v],[x+4.5,y+22,z+3.5]],pine[j%3],worldFaces);});
      }
    }
  } else if(id==='planica'){
    const x=185*hillScale,z=47*hillWidth,y=snowfield(x,z)+6;
    for(let j=0;j<3;j++){
      block(x+j*3,y+j*3.3-15,z,44-6*j,15,10,terrace);
      block(x+j*3,y+j*3.3-2.85,z-.19,44-6*j,2.65,.23,liftGlass);
      block(x+j*3-.8,y+j*3.3,z-1.6,45.6-6*j,.4,13,snow);
      for(let k=j;k<=14-j;k++)beam([x+k*3,y+j*3.3-3,z-1],[x+k*3+1.2,y+j*3.3,z-1],.12,pine,worldFaces);
    }
  } else if(id==='oberstdorf'){
    const x=182*hillScale,z=47*hillWidth,y=snowfield(x,z)+23;
    block(x-1.5,y-30,z-1.5,3,31,3,towerConcrete);
    for(let j=0;j<12;j++){
      const point=(k,r,d)=>[x+r*Math.cos(k*Math.PI/6),y+d,z+r*Math.sin(k*Math.PI/6)];
      for(const [a,b,r,c] of [[-2,-1.6,5,'#184463'],[-1.6,1,4.6,j%2?'#447588':'#6295a8'],[1,1.6,5.2,'#eff8ff']]){
        face([point(j,r,a),point(j+1,r,a),point(j+1,r,b),point(j,r,b)],c,worldFaces);
      }
      face([point(j,5.2,1.6),point(j+1,5.2,1.6),[x,y+2.7,z]],snow[1],worldFaces,1);
      beam(point(j,1.55,-8),point(j,4.8,-2),.12,steel,worldFaces);
    }
    block(x-.09,y+1,z-.09,.18,8,.18,steel);
  }
}
function deckOrigin(){
  const x=initialX+2,z=-8*hillWidth-4;
  return [x,Math.max(ramp(x)+1.2,snowfield(x-4,z-3)+.36),z];
}
function warmUpDeck(hill){
  const [x,y,z]=deckOrigin(),accent=architecture[hill.id]?.[1]||'#266781';
  const trim=[accent,accent,'#1b3544'],wood=['#c1946d','#885a3e','#583930'];
  const add=(a,b,c,w,h,d,p,finish)=>box(x+a,y+b,z+c,w,h,d,p,worldFaces,finish);
  add(-4,-.23,-2.5,8,.23,5,graphite,finishes.rubber);
  for(const a of [-3.88,3.7])for(const c of [-2.4,2.25]){
    const bottom=Math.min(-.3,snowfield(x+a,z+c)-.34);
    add(a,bottom,c,.18,2.7-bottom,.18,steel);
  }
  add(-4,0,-2.45,8,2.7,.13,wood,finishes.wood);
  add(-4,.85,-2.31,8,1.6,.08,liftGlass,finishes.glass);
  for(let i=-4;i<=4;i++)add(i-.035,0,-2.21,.07,2.7,.08,wood,finishes.wood);
  add(-4.3,2.7,-2.7,8.6,.21,5.45,trim);
  add(-4.32,2.91,-2.72,8.64,.09,5.49,brushed);
  for(const h of [.46,1]) add(-4,h,2.39,8,.04,.05,steel);
  add(-3.55,.8,-.4,2.94,.09,.63,wood,finishes.wood);
  for(const a of [-3.25,-1.04])add(a,0,-.24,.18,.8,.36,brushed);
  for(const c of [-.29,-.06]){
    add(-3.41,.89,c,2.58,.04,.116,trim);
    beam([x-3.41,y+.91,z+c+.058],[x-3.55,y+1,z+c+.058],.042,trim,worldFaces);
  }
  worldFaces.at(-1).crew={origin:[x-2,y,z-.69],yaw:0,role:'staff',wax:true};
  add(2.4,0,-1.7,1,.48,.56,graphite);
  worldFaces.at(-1).crew={origin:[x+2.39,y,z-.28],yaw:-1.1,role:'staff'};
  for(let i=0;i<6;i++)add(-.78+i*.2,.04,-1.91,.12,2.47,.05,i%2?trim:brushed);
}
function broadcastCrew() {
  for(const [role,ref,side] of [['tv',64,1],['press',108,-1],['tv',131,1],['staff',151,-1],
    ['press',167,1],['tv',187,-1],['press',199,-1],['staff',200,1],['staff',206,1],['press',228,-1]]){
    const x=ref*hillScale,z=side*(landingWidth(x)+1.16*hillWidth);
    const y=terrain(x)+(role==='tv'?.46:role==='press'?.14:0),floor=snowfield(x,z)-.29;
    const depth=Math.min(1.46,1.69*hillWidth);
    box(x-.71,floor,z-depth/2,1.42,y-floor,depth,graphite,worldFaces);
    box(x-.74,y-.055,z-depth/2,1.48,.055,depth,brushed,worldFaces,finishes.rubber);
    worldFaces.at(-1).crew={origin:[x,y,z],yaw:(side===1?-Math.PI:0)-(side===1?-.30:.30),role};
  }
}
function judgePavilion(hill) {
  const x=(architecture[hill.id]?.[4]??89)*hillScale,z=landingWidth(x)+10*hillWidth;
  const y=terrain(x)+7.2*hillWidth,base=snowfield(x,z)-.45;
  const accent=hill.id==='vikersund'?red:beamPaint;
  const block=(dx,h,dz,w,H,d,palette,finish=finishes.coated)=>
    box(x+dx,y+h,z+dz,w,H,d,palette,worldFaces,finish);
  box(x-1.42,base,z-1.1,2.84,y-base,2.2,towerConcrete,worldFaces);
  for(const sign of [-1,1]) {
    beam([x+sign*1.1,y-2.95,z],[x+sign*3.6,y-.19,z],.18,steel,worldFaces);
    block(sign*1.39-.08,base-y,-1.16,.16,y-base,.18,accent);
  }
  block(-4.43,-.29,-1.97,8.86,.34,4.07,graphite);
  block(-4.32,.05,1.65,8.64,2.85,.21,accent);
  block(-4.33,.05,-1.78,8.66,.68,.18,accent);
  for(let i=0;i<5;i++){
    const a=-4.25+i*1.7;
    // Five independent judging stations behind the angled glass.
    block(a+.04,.07,-1.46,1.6,.68,.64,graphite);
    block(a,.75,-1.5,1.69,.09,.75,brushed);
    block(a+.68,.83,-1.12,.3,.22,.11,steel);
    block(a+.44,1.01,-1.13,.77,.44,.066,graphite);
    block(a+.58,.14,-.07,.52,.45,.54,graphite);
    block(a+.58,.54,.35,.52,.8,.10,accent);
    const panel=(u,h,dz)=>[x+a+u,y+h,z+dz];
    face([panel(0,.71,-1.66),panel(1.7,.71,-1.66),panel(1.7,2.74,-1.87),panel(0,2.74,-1.87)],'#84b8cf',worldFaces,8);
    face([panel(.21,2.25,1.63),panel(1.49,2.25,1.63),panel(1.49,2.39,1.63),panel(.21,2.39,1.63)],'#e5d3b5',worldFaces,4);
    compactLabel('ABCDE'[i],x+a+.85,y+.54,z-1.79,[-1,0],.57,.052,eventWhite);
  }
  for(let i=0;i<=5;i++){
    const u=-4.25+i*1.7;
    beam([x+u,y+.69,z-1.69],[x+u,y+2.81,z-1.9],.056,brushed,worldFaces);
    block(u-.035,.05,-1.62,.07,2.75,3.32,graphite);
  }
  block(-4.61,2.72,-2.14,9.22,.31,4.39,accent);
  stadiumRoof(hill,x,y,z);
  for(let row=0;row<8;row++)block(-1.41,-.8-row*.3,-1.16,2.82,.044,.08,graphite);
}
function stadiumDisplay() {
  const x=boardX*hillScale,y=(boardY+2.72)*hillHeight,w=11.6*hillWidth,h=w*9/16;
  const base=y+3.26*hillWidth-h/2;
  box(x-.06,base-.17,-w/2-.17,.55,h+.34,w+.34,graphite,worldFaces,finishes.coated);
  for(const side of [-1,1]) {
    const z=side*(w/2+.11);
    box(x-.11,base-.12,z-.05,.51,h+.24,.10,brushed,worldFaces,finishes.coated);
    box(x+.47,terrain(x)-.54,z-.16,.44,base+h-terrain(x)+.65,.32,graphite,worldFaces,finishes.coated);
    for(let i=0;i<5;i++){
      const a=base+h*i/5,b=base+h*(i+1)/5;
      beam([x+.5,a,z],[x+.5,b,z*.65],.066,brushed,worldFaces);
    }
  }
  box(x-.14,base+h+.14,-w/2-.21,.93,.12,w+.42,terrace,worldFaces);
}
function slopeDetails(hill) {
  const galv=['#9daab4','#83919c','#667480'];
  const dark=['#35404b','#28313a','#1e262e'];
  const wood=['#8e6f4f','#765b40','#5c4631'];
  const rock=['#555c63','#444a50','#363b40'];
  const whiteBox=['#e5ebf0','#cdd6de','#b4c0ca'];
  const orangeNet=['#e46224','#cf5118','#b84412'];
  const judgeRef=(architecture[hill.id]?.[4]??89)*hillScale;
  const maxSlopeX=154*hillScale;
  const startSlopeX=Math.max(18*hillScale,takeoffClearance*hillScale+6*hillScale);
  const wAt=x=>landingWidth(x);

  // 1) Continuous galvanized steel maintenance stairs with double handrails along both sides of the slope.
  const stairStep=2.15*hillScale,stairW=.92*hillWidth;
  for(const side of [-1,1]) {
    const zIn=x=>side*(wAt(x)+2.05*hillWidth);
    const zOut=x=>zIn(x)+side*stairW;
    const zMid=x=>(zIn(x)+zOut(x))*.5;
    for(let x=startSlopeX;x<maxSlopeX;x+=stairStep) {
      const b=Math.min(maxSlopeX,x+stairStep);
      const y0=terrain(x)+.12,y1=terrain(b)+.12;
      const zm=zMid(x),z0=Math.min(zIn(x),zOut(x));
      // Galvanized grating tread + darker stringer frame
      box(x,y0-.08,z0,b-x,.09,stairW,galv,worldFaces,finishes.coated);
      if(Math.floor((x-startSlopeX)/stairStep)%3===0) {
        const floor=Math.min(y0-.18,snowfield(x,zm));
        box(x+.04,floor,zm-.06,.11,y0-floor,.12,dark,worldFaces,finishes.coated);
      }
      // Outer handrail & posts
      const r0=zOut(x),r1=zOut(b);
      beam([x,y0+.46,r0],[b,y1+.46,r1],.022,galv,worldFaces,finishes.coated);
      beam([x,y0+.88,r0],[b,y1+.88,r1],.026,galv,worldFaces,finishes.coated);
      if(Math.floor((x-startSlopeX)/stairStep)%2===0) {
        box(x-.025,y0,r0-.025,.05,.90,.05,galv,worldFaces,finishes.coated);
      }
    }
  }

  // 2) 6 pairs of slender wind measurement anemometer masts with electronics boxes and spinning-style cups.
  for(const frac of [.34,.52,.68,.84,1.0,1.14]) {
    const d=hill.k*frac,x=xAtDistance(d);
    if(x<startSlopeX+2||x>maxSlopeX-3) continue;
    for(const side of [-1,1]) {
      const z=side*(wAt(x)+3.35*hillWidth);
      const base=snowfield(x,z)-.18,poleH=5.4*Math.min(1.15,Math.max(.82,hillHeight));
      box(x-.14,base-.08,z-.14,.28,.24,.28,towerConcrete,worldFaces);
      box(x-.045,base,z-.045,.09,poleH,.09,galv,worldFaces,finishes.coated);
      // White telemetry electronics box
      box(x-.12,base+poleH*.42,z-.12,.24,.34,.24,whiteBox,worldFaces,finishes.coated);
      // Top crossarm + cup anemometer heads
      const top=base+poleH;
      box(x-.03,top-.04,z-.38,.06,.06,.76,dark,worldFaces,finishes.coated);
      for(const dz of [-.34,.34]) {
        box(x-.05,top+.02,z+dz-.05,.10,.12,.10,dark,worldFaces,finishes.coated);
        box(x-.08,top+.14,z+dz-.08,.16,.05,.16,whiteBox,worldFaces,finishes.coated);
      }
    }
  }

  // 3) Translucent-looking orange ski safety B-netting sections with blue/red poles on the steeper embankments.
  const netSegments=[[hill.k*.38,hill.k*.66],[hill.k*.76,hill.k*1.02],[hill.k*1.08,hill.hs*1.06]];
  for(const [d0,d1] of netSegments) {
    const x0=Math.max(startSlopeX+1,xAtDistance(d0)),x1=Math.min(maxSlopeX-4,xAtDistance(d1));
    if(x1<=x0+3) continue;
    const steps=Math.max(2,Math.round((x1-x0)/(3.2*hillScale)));
    for(const side of [-1,1]) {
      for(let i=0;i<steps;i++) {
        const a=mix(x0,x1,i/steps),b=mix(x0,x1,(i+1)/steps);
        const midX=(a+b)*.5;
        // Skip right across the judge pavilion supports on +z.
        if(side>0&&Math.abs(midX-judgeRef)<8*hillScale) continue;
        const za=side*(wAt(a)+5.85*hillWidth),zb=side*(wAt(b)+5.85*hillWidth);
        const ya=snowfield(a,za),yb=snowfield(b,zb),nh=1.18;
        // Pole color alternates blue / red like real World Cup safety fences
        box(a-.03,ya-.12,za-.03,.06,nh+.24,.06,i%2?red:['#2c68b4','#1f5291','#183f70'],worldFaces,finishes.coated);
        // Horizontal netting bands create a crisp airy mesh silhouette without alpha sorting cost.
        for(const h of [.16,.44,.72,1.00]) {
          face([[a,ya+h,za],[b,yb+h,zb],[b,yb+h+.12,zb],[a,ya+h+.12,za]],orangeNet[(i+Math.round(h*10))%3],worldFaces,0,null,finishes.fabric);
        }
        if(i===steps-1) box(b-.03,yb-.12,zb-.03,.06,nh+.24,.06,red,worldFaces,finishes.coated);
      }
    }
  }

  // 4) Small wooden distance-measurer platforms with railings every 10 m around K-15..HS+5 on -z side.
  const firstJudge=Math.ceil((hill.k-15)/10)*10,lastJudge=Math.min(hill.hs+5,hill.k+35);
  for(let d=firstJudge;d<=lastJudge;d+=10) {
    const x=xAtDistance(d);
    if(x<startSlopeX+2||x>maxSlopeX-3) continue;
    const z=-(wAt(x)+3.65*hillWidth),y=terrain(x)+.35,base=snowfield(x,z)-.28;
    box(x-.72,base,z-.62,1.44,y-base,1.24,wood,worldFaces,finishes.oak);
    box(x-.78,y-.08,z-.68,1.56,.09,1.36,wood,worldFaces,finishes.oak);
    // Low timber safety railing around the observer platform
    for(const px of [x-.68,x+.64]) for(const pz of [z-.58,z+.54]) {
      box(px,y,pz,.06,.88,.06,wood,worldFaces,finishes.oak);
    }
    box(x-.70,y+.82,z-.60,1.40,.06,.06,wood,worldFaces,finishes.oak);
    box(x-.70,y+.82,z+.54,1.40,.06,.06,wood,worldFaces,finishes.oak);
    box(x-.70,y+.82,z-.60,.06,.06,1.20,wood,worldFaces,finishes.oak);
  }

  // 5) New Blender 5.3.1 Steel TV Tower with access ladder, safety railing, camera & TV sign.
  const camX=xAtDistance(Math.max(hill.k*.65,hill.k-8));
  if(camX>startSlopeX+4&&camX<maxSlopeX-6) {
    const camZ=-(wAt(camX)+7.6*hillWidth),camBase=snowfield(camX,camZ)-.22;
    worldFaces.push({scenery:{kind:'tv_tower',pos:[camX,camBase,camZ],rotY:0,scale:1.05}});
  }

  // 5b) New Blender 5.3.1 RACE SERVICE canopy tent with paired skis near the finish exit gate.
  const tentX=(baseExitX-10)*hillScale;
  if(tentX>runoutEnd-28*hillScale) {
    const tentZ=wAt(tentX)+4.4*hillWidth,tentY=snowfield(tentX,tentZ)-.10;
    worldFaces.push({scenery:{kind:'service_tent',pos:[tentX,tentY,tentZ],rotY:Math.PI,scale:1.05}});
    worldFaces.push({scenery:{kind:'alpine_bench',pos:[tentX-3.4,snowfield(tentX-3.4,tentZ-1.2)-.05,tentZ-1.2],rotY:Math.PI,scale:1.0}});
  }

  // 5c) New Blender 5.3.1 FIS TIMING booth near the outrun side embankment.
  const boothX=(baseExitX-24)*hillScale;
  if(boothX>startSlopeX+6) {
    const boothZ=-(wAt(boothX)+4.8*hillWidth),boothY=snowfield(boothX,boothZ)-.18;
    worldFaces.push({scenery:{kind:'fis_booth',pos:[boothX,boothY,boothZ],rotY:0,scale:1.08}});
  }

  // 5d) New Blender 5.3.1 Alpine Timber Chalet with warm-lit mullioned windows overlooking the outrun.
  const chaletX=Math.min(maxSlopeX-4,(baseExitX-4)*hillScale);
  const chaletZ=-(wAt(chaletX)+16.5*hillWidth),chaletY=snowfield(chaletX,chaletZ)-.25;
  worldFaces.push({scenery:{kind:'alpine_chalet',pos:[chaletX,chaletY,chaletZ],rotY:-0.28,scale:1.15}});
  worldFaces.push({scenery:{kind:'alpine_bench',pos:[chaletX+2.4,snowfield(chaletX+2.4,chaletZ+4.4)-.06,chaletZ+4.4],rotY:-0.28,scale:1.0}});

  // 6) New Blender 5.3.1 Snow-dusted sculpted granite boulders along both embankments (replacing boxy rocks).
  for(let i=0;i<18;i++) {
    const side=i%2?-1:1;
    const x=mix(startSlopeX+2,maxSlopeX-5,(i+.5)/18);
    if(side>0&&Math.abs(x-judgeRef)<9*hillScale) continue;
    const z=side*(wAt(x)+(4.6+(i*3.7%5.8))*hillWidth);
    const y=snowfield(x,z)-.18;
    const s=.72+(i*0.37%0.85);
    worldFaces.push({scenery:{
      kind:'alpine_boulder',
      pos:[x,y,z],
      rotY:(i*2.17)%(Math.PI*2),
      scaleX:s*(.90+(i*0.19%0.28)),
      scaleY:s*(.78+(i*0.23%0.32)),
      scaleZ:s*(.88+(i*0.13%0.26))
    }});
  }

  // 7) Row of 6 tall slender flagpoles with waving national flags along the -z embankment ridge.
  const flagPalettes=[
    ['#f2f5f8','#d1263c'], // POL
    ['#d92638','#f2f5f8'], // AUT
    ['#1e3d73','#d1263c'], // NOR
    ['#202329','#f5c636'], // GER
    ['#2458b3','#d92638'], // SLO
    ['#d92638','#f2f5f8']  // SUI
  ];
  for(let i=0;i<flagPalettes.length;i++) {
    const d=mix(hill.k-6,hill.hs+10,i/(flagPalettes.length-1));
    const fx=xAtDistance(d);
    if(fx<startSlopeX+3||fx>maxSlopeX-3) continue;
    const fz=-(wAt(fx)+8.8*hillWidth),fy=snowfield(fx,fz)-.20,fh=7.8;
    box(fx-.055,fy,fz-.055,.11,fh+.2,.11,galv,worldFaces,finishes.coated);
    // Waving banner attached to the shared wind motion shader
    const fStart=worldFaces.length,fw=2.2,fht=1.28,span=[1,0];
    const fv=(u,h)=>[fx+span[0]*u*fw,fy+fh-h*fht-u*.08,fz+span[1]*u*fw];
    for(let s=0;s<6;s++) {
      const a=s/6,b=(s+1)/6;
      face([fv(a,0),fv(b,0),fv(b,.5),fv(a,.5)],flagPalettes[i][0],worldFaces,0,null,finishes.fabric);
      face([fv(a,.5),fv(b,.5),fv(b,1),fv(a,1)],flagPalettes[i][1],worldFaces,0,null,finishes.fabric);
    }
    const motion={phase:i*1.37,direction:[0,1],fan:null,flag:{pole:[fx,fy,fz],span,width:fw}};
    for(let k=fStart;k<worldFaces.length;k++) worldFaces[k].motion=motion;
  }
}
function buildVenueLandmarks(id) {
  if(id==='innsbruck') {bergiselLandmarks();return;}
  if(id==='willingen') {willingenLandmarks();return;}
  if(id==='vikersund') {vikersundLandmarks();return;}
  if(id==='zakopane') {
    const x=129,z=36,w=24,d=10;
    const base=Math.min(snowfield(x,z),snowfield(x+w,z+d))-.45;
    const y=Math.max(snowfield(x,z),snowfield(x+w,z+d))+.26;
    const eave=y+4.1,roof=y+10.4;
    box(x,base,z,w,y-base,d,terrace,worldFaces);
    box(x,y,z,w,eave-y,d,['#8e644a','#694936','#513b33'],worldFaces,finishes.wood);
    for(const side of [z-.62,z+d+.62]) face([
      [x-.65,eave,side],[x+w+.65,eave,side],[x+w+.65,roof,z+d*.5],[x-.65,roof,z+d*.5]
    ],'#e4ebef',worldFaces,1);
    for(const edge of [x-.015,x+w+.015]) face([[edge,eave,z],[edge,roof,z+d*.5],[edge,eave,z+d]],'#a57a53',worldFaces,0,null,finishes.wood);
    const timber=['#b18158','#8e634b','#684637'];
    for(const side of [z-.12,z+d]) {
      box(x-.2,eave-.29,side,w+.4,.22,.22,timber,worldFaces,finishes.wood);
      for(let span=0;span<=w;span+=3) box(x+span-.08,y,side,.16,eave-y-.26,.19,timber,worldFaces,finishes.wood);
    }
    for(let span=2;span<w-1;span+=3.1) {
      box(x+span,y+1.22,z-.055,1.65,1.87,.11,['#b4d0dc','#7599aa','#45687a'],worldFaces,finishes.glass);
      box(x+span+.71,y+1.16,z-.081,.12,2,.15,['#cd9b6c','#99704f','#6b4a37'],worldFaces,finishes.wood);
    }
    return;
  }
  if(id!=='planica') return;
  const rails=['#9cbb63','#568345','#426340'];
  for(const [offset,lateral,size] of [[-15,59,.65],[-9,90,.48]]) {
    const z=lateral*hillWidth,half=5.5*hillWidth*size;
    const profile=(ref,side)=>{
      const x=(offset+ref*size)*hillScale;
      const rise=ref<=0?mix(21,6,smooth(-105,0,ref)):mix(3.4,.22,smooth(0,139,ref));
      return [x,snowfield(x,z)+rise*size*hillHeight,z+side];
    };
    for(let ref=-105;ref<139;ref+=4) {
      const end=Math.min(139,ref+4);
      face([profile(ref,-half),profile(end,-half),profile(end,half),profile(ref,half)],
        ref<0?'#d1e0e5':'#edf4f5',worldFaces,1);
      for(const side of [-1,1]) {
        const a=profile(ref,side*half),b=profile(end,side*half);
        if(ref<0) {
          face([a,b,[b[0],b[1]+.39,b[2]],[a[0],a[1]+.39,a[2]]],rails[1],worldFaces);
          if(ref%12===-9) {
            const foot=snowfield(a[0],a[2])-.35;
            box(a[0]-.33,foot,a[2]-.39,.66,a[1]-foot,.78,terrace,worldFaces);
          }
        } else if(ref%16===3) {
          face([a,profile(ref+.5,side*half),profile(ref+.5,0),profile(ref,0)].map(([x,y,z])=>[x,y+.045,z]),'#80a9ad',worldFaces);
        }
      }
    }
    const [x,y]=profile(-105,0);
    box(x-3.9,y-.65,z-half-.53,6.0,3.3,2*half+1.06,rails,worldFaces,finishes.steel);
    for(const side of [z-half-.56,z+half+.51]) {
      box(x-3.62,y+.86,side,5.48,.95,.075,['#c8dce4','#739baf','#537589'],worldFaces,finishes.glass);
      for(let section=1;section<5;section++) box(x-3.62+section*1.07,y+.80,side-.022,.081,1.08,.115,steel,worldFaces);
    }
    box(x-4.2,y+2.61,z-half-.85,6.55,.34,2*half+1.70,hallColors,worldFaces);
  }
}
// Keep at most one previous venue for returning from a competition or review.
const preparedHills=new Map();
const hillCacheSize=(window.navigator?.deviceMemory??4)<4?1:2;
const hillGeometryKey=hill=>JSON.stringify([hill.id,hill.name,hill.k,hill.hs,hill.inrun]);
function venueScale(hill){
  const length=hill.hs/140;
  return {length,height:length*(1+clamp((hill.k/hill.hs-125/140)*.16,-.025,.025)),width:Math.sqrt(length)};
}
function venueInrun(hill){
  if(hill.id==='innsbruck')return towerInrun.slice(0,towerHouseStart);
  if(hill.id==='willingen'||hill.id==='vikersund')return hillsideInrun.slice(0,hillsideHouseStart);
  return hill.inrun==='tower'?towerInrun:hillsideInrun;
}
// Build only terrain and vertex transforms off-thread. The animated objects and
// their materials continue sharing references with the original stadium mesh.
function venueWorkerMain(){
  let scale,landscape,offset=0;
  self.onmessage=({data})=>{
    if(data.scale){
      scale=data.scale;
      landscape=data.setting?venueLandscape(data.setting):[];
    }
    if(!data.vertices){
      const batch=landscape.slice(offset,offset+384);
      offset+=batch.length;
      self.postMessage({batch,done:offset===landscape.length});
      if(offset===landscape.length)venueLandscapes.clear();
      return;
    }
    const {vertices,normals}=data;
    for(let i=0;i<vertices.length;i+=3){
      vertices[i]*=scale.length;
      vertices[i+1]*=scale.height;
      vertices[i+2]=scaledWidth(vertices[i+2],scale.width);
    }
    for(let i=0;i<normals.length;i+=3){
      const x=normals[i]/scale.length,y=normals[i+1]/scale.height,z=normals[i+2]/scale.width;
      const length=Math.hypot(x,y,z)||1;
      normals[i]=x/length;
      normals[i+1]=y/length;
      normals[i+2]=z/length;
    }
    self.postMessage(data,[vertices.buffer,normals.buffer]);
  };
}
function createVenueWorker(){
  // Share the same terrain equations in Pages and the standalone HTML. Only
  // built-in constants are embedded here. Hill parameters travel as messages.
  const helpers={clamp,mix,smooth,normalize,face,baseTerrain,baseRamp,baseSnowfield,baseLandingWidth,
    mountainUV,sampleMountain,backgroundTerrain,buildMountains,venueLandscape,scaledWidth};
  const constants={profile,baseRunoutEnd,mountainProfiles,mountainSamples,mountainRelief,summits,venueSummits};
  const source=['"use strict"; const venueLandscapes=new Map();'];
  for(const [name,value] of Object.entries(constants))source.push('const '+name+'='+JSON.stringify(value)+';');
  for(const [name,fn] of Object.entries(helpers))source.push('const '+name+'='+fn.toString()+';');
  source.push('('+venueWorkerMain.toString()+')();');
  const url=URL.createObjectURL(new Blob(source,{type:'text/javascript'}));
  try{return new Worker(url,{name:'Skoki • geometria skoczni'});}
  finally{URL.revokeObjectURL(url);}
}
let nextVenue=null;
function cancelVenue(){
  nextVenue?.worker?.terminate();
  nextVenue=null;
}
function preloadVenue(hill){
  if(!hill||hillCacheSize<2||!window.Worker||!window.requestIdleCallback||!gpu?.usesRig)return;
  const key=hillGeometryKey(hill);
  if(preparedHills.has(key)||nextVenue?.key===key)return;
  cancelVenue();
  const job=nextVenue={key,faces:null,processed:0};
  const scale=venueScale(hill),style=landscapeStyle[hill.id];
  const setting=venueLandscapes.has(style)?null:style;
  let worker,backdrop=[];
  const fail=()=>{if(nextVenue===job)cancelVenue();};
  function idle(task){
    window.requestIdleCallback(deadline=>{
      if(nextVenue!==job)return;
      if(['inrun','flight','outrun'].includes(s.state)){
        window.setTimeout(()=>{if(nextVenue===job)idle(task);},300);
        return;
      }
      if(!deadline.didTimeout&&deadline.timeRemaining()<3){idle(task);return;}
      try{task();}catch{fail();}
    },{timeout:350});
  }
  function finish(){
    worker.terminate();
    job.worker=null;
    job.ready=true;
  }
  function sendBatch(){
    const first=job.processed,end=Math.min(first+1024,job.faces.length);
    let points=0,directions=0;
    for(let i=first;i<end;i++){
      points+=job.faces[i].list.length;
      directions+=job.faces[i].normals?.length??0;
    }
    const vertices=new Float64Array(3*points),normals=new Float64Array(3*directions);
    let v=0,n=0;
    for(let i=first;i<end;i++){
      const face=job.faces[i];
      for(const point of face.list){vertices.set(point,v);v+=3;}
      if(face.normals)for(const normal of face.normals){normals.set(normal,n);n+=3;}
    }
    worker.postMessage({end,vertices,normals},[vertices.buffer,normals.buffer]);
  }
  function receive({data}){
    if(nextVenue!==job)return;
    idle(()=>{
      if(data.batch){
        backdrop.push(...data.batch);
        if(!data.done){worker.postMessage({});return;}
        if(setting)venueLandscapes.set(setting,backdrop);
        backdrop=null;
        job.faces=venueFaces(hill,venueInrun(hill));
        if(scale.length===1&&scale.height===1){finish();return;}
      }else{
        const {vertices,normals,end}=data;
        let v=0,n=0;
        for(let i=job.processed;i<end;i++){
          const face=job.faces[i];
          job.faces[i]={...face,list:face.list.map(()=>[vertices[v++],vertices[v++],vertices[v++]]),
            normals:face.normals?.map(()=>[normals[n++],normals[n++],normals[n++]])};
        }
        job.processed=end;
        if(end===job.faces.length){finish();return;}
      }
      sendBatch();
    });
  }
  idle(()=>{
    // The speculative venue occupies the previous venue's slot, never a third one.
    for(const [id,entry] of preparedHills)if(entry.faces!==worldFaces)preparedHills.delete(id);
    job.worker=worker=createVenueWorker();
    worker.onerror=worker.onmessageerror=fail;
    worker.onmessage=receive;
    worker.postMessage({scale,setting});
  });
}
function preloadCompetitionVenue(){
  const next=competition.events.slice(competition.index+1).find(event=>event.hill.id!==activeHill.id);
  if(next)preloadVenue(next.hill);
}
function prepareHill(hill) {
  snowRuns.length=0;
  activeHill=hill;
  const scale=venueScale(hill);
  hillScale=scale.length;
  hillHeight=scale.height;
  hillWidth=scale.width;
  initialX=baseStart*hillScale;
  gateDx=gateProfile(hill).step/Math.hypot(1,slope(ramp,initialX));
  gateSpeedCache.clear();
  inrunSpeed=referenceInrunSpeed(hill);
  inrunDrive=calibrateInrun(inrunSpeed);
  runoutEnd=baseRunoutEnd*hillScale;
  buildDistances();
  const key=hillGeometryKey(hill);
  const staged=nextVenue?.key===key?nextVenue:null;
  cancelVenue();
  const cached=preparedHills.get(key);
  if(cached) {
    preparedHills.delete(key);
    preparedHills.set(key,cached);
    worldFaces=cached.faces;
    worldLamps=cached.lamps;
    podiumStageStart=cached.start;
    podiumStageEnd=cached.end;
    eventBoards.splice(0,eventBoards.length,...cached.boards);
  } else {
    if(preparedHills.size>=hillCacheSize)preparedHills.delete(preparedHills.keys().next().value);
    buildHillGeometry(hill,staged);
    preparedHills.set(key,{faces:worldFaces,lamps:worldLamps,start:podiumStageStart,end:podiumStageEnd,boards:eventBoards.slice()});
  }
  refreshMenu();
  updateRecordLine();
  updateEventScreens();
}
function buildHillGeometry(hill,staged) {
  const warp=([x,y,z])=>[x*hillScale,y*hillHeight,crossWidth(z)];
  const transformMotion=motion=>{
    if(!motion) return undefined;
    const {fan,flag,direction,phase}=motion;
    const out={phase,direction,fan:fan?{...fan,y:fan.y*hillHeight}:null};
    if(flag) {
      const pole=warp(flag.pole);
      const end=warp([flag.pole[0]+flag.span[0]*flag.width,flag.pole[1],flag.pole[2]+flag.span[1]*flag.width]);
      const x=end[0]-pole[0],z=end[2]-pole[2],width=Math.hypot(x,z);
      out.flag={pole,span:[x/width,z/width],width};
    }
    return out;
  };
  const baseFaces=staged?.faces??venueFaces(hill,venueInrun(hill));
  buildResort(hill,baseFaces);
  if(hillScale!==1||hillHeight!==1){
    const prepared=staged?.processed??0,skipLegacy=Boolean(window.Podmuch3D);
    for(let i=0;i<baseFaces.length;i++){
      const f=baseFaces[i];
      if((i<prepared&&!f.motion&&!f.supporter)||(skipLegacy&&(f.legacyTree||f.fallbackFan)))continue;
      const points=i<prepared?f:{...f,list:f.list.map(warp),
        normals:f.normals?.map(n=>normalize([n[0]/hillScale,n[1]/hillHeight,n[2]/hillWidth]))};
      if(f.motion)points.motion=transformMotion(f.motion);
      if(f.supporter)points.supporter={...f.supporter,origin:warp(f.supporter.origin),height:f.supporter.height*Math.min(hillScale,hillWidth)};
      baseFaces[i]=points;
    }
  }
  worldFaces=baseFaces;
  worldLamps=lampPositions.map(l=>({source:warp(l.source),target:warp(l.target)}));
  buildVenueLandmarks(hill.id);
  eventDistrict(hill);
  warmUpDeck(hill);
  regionalInrun(hill);
  judgePavilion(hill);
  broadcastCrew();
  stadiumDisplay();
  slopeDetails(hill);
  const twigs=['#162e1d','#1e3b25','#264a2e','#2f5838','#1a3420'];
  // Realistic low-profile FIS spruce sprigs pressed into the snow along the distance lines
  // (subtle dark-emerald horizontal dashes matching the attached real Zakopane slope photo).
  const twig=(x,z,len=.52,w=.095,i=0)=>{
    const y=terrain(x)+.042;
    const c=twigs[Math.abs(i)%twigs.length];
    const c2=twigs[(Math.abs(i)+2)%twigs.length];
    const seed=Math.sin(x*13.7+z*29.3);
    const hl=len*.5,hw=w*.5;
    // Soft dark contact groove under the sprig so the line reads crisply on bright snow.
    face([[x-hw*1.05,y-.012,z-hl*.96],[x+hw*1.05,y-.012,z-hl*.96],[x+hw*1.05,y-.012,z+hl*.96],[x-hw*1.05,y-.012,z+hl*.96]],'#97a6b3',worldFaces);
    // Low flattened fanned needle body along the cross-slope axis (z) + gentle angled side tufts.
    const yTip=y+.058+.028*Math.abs(seed);
    const skew=seed*.038;
    face([[x-hw*.75,y+.005,z-hl],[x+hw*.75,y+.005,z-hl*.88],[x+hw+skew,yTip,z+hl*.15],[x-hw+skew,yTip*.999,z+hl*.15]],c,worldFaces,0,null,finishes.fir);
    face([[x-hw*.95,y+.008,z-hl*.12],[x+hw*.95,y+.008,z-hl*.12],[x+hw*.72-skew,yTip+.018,z+hl],[x-hw*.72-skew,yTip+.018,z+hl*.92]],c2,worldFaces,0,null,finishes.fir);
    // Fine low crest needle ridge (gives subtle 3D catch-light from side TV & behind-skier views).
    face([[x,y+.012,z-hl*.68],[x+hw*.28,yTip+.052,z-hl*.12],[x-hw*.22,yTip+.058,z+hl*.18],[x,y+.012,z+hl*.68]],twigs[(Math.abs(i)+1)%twigs.length],worldFaces,0,null,finishes.fir);
  };
  // Painted FIS snow edge bands (blue approaching K-point -> red K..HS+6) matching the photo.
  const pStart=Math.max(hill.k*.68,hill.k-30),hsEnd=Math.min(distanceAt.at(-1)-2,hill.hs+8);
  const kApproach=Math.max(pStart,hill.k-5);
  const bandSegments=[[pStart,kApproach,'#1e5299'],[kApproach,hill.k,'#c82a30'],[hill.k,hsEnd,'#c82a30']];
  for(const [d0,d1,color] of bandSegments) {
    if(d1<=d0) continue;
    const steps=Math.max(1,Math.ceil((d1-d0)/4));
    for(let i=0;i<steps;i++) {
      const a=xAtDistance(mix(d0,d1,i/steps)),b=xAtDistance(mix(d0,d1,(i+1)/steps));
      const ya=terrain(a)+.058,yb=terrain(b)+.058;
      const wa=landingWidth(a),wb=landingWidth(b),bw=.76*hillWidth;
      for(const sign of [-1,1]) {
        face([[a,ya,sign*wa],[b,yb,sign*wb],[b,yb,sign*(wb-bw)],[a,ya,sign*(wa-bw)]],color,worldFaces);
      }
    }
  }
  // Red painted transverse K-line across the snow + segmented red HS-line (edges + center bar).
  const snowCrossLine=(dist,halfW,color,z0Frac=-1,z1Frac=1)=>{
    const x=xAtDistance(dist),a=x-halfW,b=x+halfW,ya=terrain(a)+.060,yb=terrain(b)+.060;
    const wa=landingWidth(a)-.35*hillWidth,wb=landingWidth(b)-.35*hillWidth;
    face([[a,ya,wa*z0Frac],[b,yb,wb*z0Frac],[b,yb,wb*z1Frac],[a,ya,wa*z1Frac]],color,worldFaces);
  };
  snowCrossLine(hill.k,.20,'#d02c32',-1,1);
  snowCrossLine(hill.hs,.18,'#d02c32',-1,-.62);
  snowCrossLine(hill.hs,.18,'#d02c32',-.20,.20);
  snowCrossLine(hill.hs,.18,'#d02c32',.62,1);

  // Authentic dashed FIS spruce-sprig layout: full dashed row at K/10 m marks, short side/center dashes at 5 m marks.
  const step5=5,firstMark=Math.ceil(hill.k*.52/step5)*step5,lastMark=Math.min(distanceAt.at(-1)-4,hill.hs+15);
  const marks=new Set([hill.k,hill.hs]);
  for(let d=firstMark;d<=lastMark;d+=step5) {
    if(Math.abs(d-hill.k)>1&&Math.abs(d-hill.hs)>1) marks.add(d);
  }
  for(const d of marks) {
    const x=xAtDistance(d),w=landingWidth(x),major=d===hill.k||d===hill.hs,ten=d%10===0;
    const span=w-.88*hillWidth;
    if(major||ten) {
      const spacing=major?.92:1.18;
      const count=Math.max(8,Math.round(span*2/spacing));
      for(let i=0;i<=count;i++) {
        const z=mix(-span,span,i/count);
        twig(x,z,major?.62:.48,major?.11:.09,i+Math.round(d)*3);
      }
    } else {
      const inner=w*.62;
      for(const sign of [-1,1]) {
        const count=Math.max(2,Math.round((span-inner)/.92));
        for(let i=0;i<=count;i++) {
          twig(x,sign*mix(inner,span,i/count),.46,.085,i+Math.round(d)*3+sign);
        }
      }
      // Subtle center dash at 5 m marks just like the reference slope.
      for(let i=-2;i<=2;i++) {
        twig(x,i*.86,.44,.082,i+Math.round(d)*5);
      }
    }
  }

  // Board-mounted FIS markings (fit cleanly inside the 0.64 m padded landing boards, slightly enlarged for readability):
  // 1) Top colored FIS zone strips (green -> red K-point -> blue -> yellow HS) + K-xxx / HS-xxx labels.
  const woodEndX=161*hillScale;
  const boardZ=(x,side,inset=.106)=>side*(landingWidth(x)-inset*hillWidth);
  const boardQuad=(x0,x1,h0,h1,side,color,inset=.106)=>{
    const y00=terrain(x0)+h0*hillHeight,y01=terrain(x0)+h1*hillHeight;
    const y10=terrain(x1)+h0*hillHeight,y11=terrain(x1)+h1*hillHeight;
    const z0=boardZ(x0,side,inset),z1=boardZ(x1,side,inset);
    face([[x0,y00,z0],[x1,y10,z1],[x1,y11,z1],[x0,y01,z0]],color,worldFaces);
  };
  const zoneStrips=[
    [Math.max(firstMark,hill.k-15),hill.k-5,'#267d3d'],
    [hill.k-5,hill.k+5,'#c92929'],
    [hill.k+5,hill.hs-5,'#1f62ad'],
    [hill.hs-5,hill.hs+1,'#e8c42a']
  ];
  for(const [d0,d1,color] of zoneStrips) {
    if(d1<=d0) continue;
    const steps=Math.max(1,Math.ceil((d1-d0)/2));
    for(let i=0;i<steps;i++) {
      const xa=xAtDistance(mix(d0,d1,i/steps)),xb=xAtDistance(mix(d0,d1,(i+1)/steps));
      if(xb>woodEndX) continue;
      for(const sign of [-1,1]) boardQuad(xa,xb,.50,.64,sign,color,.106);
    }
  }
  for(const [dist,label,ink] of [[hill.k,`K-${Math.round(hill.k)}`,'#f6fafc'],[hill.hs,`HS-${Math.round(hill.hs)}`,'#b41d1d']]) {
    const x=xAtDistance(dist);
    if(x>woodEndX-1.5) continue;
    const lean=slope(terrain,x),wSlope=landingWidth(x+.5)-landingWidth(x-.5);
    for(const sign of [-1,1]) {
      const dir=sign<0?1:-1;
      letters(label,[x,terrain(x)+.625*hillHeight,boardZ(x,sign,.122)],[dir,sign*wSlope*dir],.024*hillHeight,ink,worldFaces,lean*dir);
    }
  }
  // 2) Crisp 1-meter white vertical ticks along the board.
  const firstTick=Math.max(firstMark-5,Math.ceil(hill.k*.45));
  for(let d=firstTick;d<=lastMark;d++) {
    if(marks.has(d)) continue;
    const x=xAtDistance(d);
    if(x<takeoffClearance*hillScale+1||x>woodEndX-.5) continue;
    const hw=.048*hillScale;
    for(const sign of [-1,1]) boardQuad(x-hw,x+hw,.12,.48,sign,'#eef4f8',.108);
  }
  // 3) Slightly larger 5-meter white plates ("100", "105", ...) fitting cleanly inside the board.
  for(const d of marks) {
    const x=xAtDistance(d);
    if(x<takeoffClearance*hillScale+1||x>woodEndX-1) continue;
    const stripeCol=d===hill.k?'#d63333':d===hill.hs?'#256bc4':'#eef4f8';
    const sw=.080*hillScale,pw=.74*hillScale;
    const lean=slope(terrain,x),wSlope=landingWidth(x+.5)-landingWidth(x-.5),label=`${Math.round(d)}`;
    for(const sign of [-1,1]) {
      boardQuad(x-sw,x+sw,.03,.53,sign,stripeCol,.108);
      boardQuad(x-pw,x+pw,.10,.50,sign,'#f4f7fb',.116);
      const dir=sign<0?1:-1;
      letters(label,[x,terrain(x)+.435*hillHeight,boardZ(x,sign,.130)],[dir,sign*wSlope*dir],.042*hillHeight,'#111820',worldFaces,lean*dir);
    }
  }
  const name=hill.id==='zakopane'?'ZAKOPANE':hill.name.slice(0,22);
  spruceLettering(hill.name);
  const boardSize=Math.min(.205*hillHeight,10.5*hillWidth/(name.length*6));
  letters(name,[boardX*hillScale-.015,boardY*hillHeight+1.27*hillHeight+boardSize*3.5,0],[0,1],boardSize,'#e6eef2',worldFaces);
  eventBoards.length=0;
  buildEventVenue(hill);
}
prepareHill([...starterHills,...savedHills].find(h=>h.id===storedHill)||zakopane);
const eye=[0,0,0], aim=[0,0,0];
function path(list,color) {
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...list[0]);
  for(let i=1;i<list.length;i++) ctx.lineTo(...list[i]);
  ctx.closePath();ctx.fill();
}
function sky() {
  const g=ctx.createLinearGradient(0,0,0,height*.94);
  g.addColorStop(0,'#427e95');g.addColorStop(.46,'#9fd0d4');g.addColorStop(1,'#e1eee9');
  ctx.fillStyle=g;ctx.fillRect(0,0,width,height);
  const sun=ctx.createRadialGradient(width*.76,height*.26,4,width*.76,height*.26,width*.18);
  sun.addColorStop(0,'#fff5c9a6');sun.addColorStop(1,'#fff5cb00');ctx.fillStyle=sun;ctx.fillRect(0,0,width,height*.68);
  for(const [x,y,w,h] of clouds){ctx.beginPath();ctx.ellipse(x*width,y*height,w*width,h*height,0,0,Math.PI*2);ctx.fillStyle='#e0f2ed39';ctx.fill();}
  for(let layer=0;layer<3;layer++) {
    const pts=[];
    for(let i=0;i<18;i++) pts.push([i*width/17,(peaks[i+layer*15]+layer*.077)*height]);
    path([...pts,[width,height],[0,height]],['#9bbbc4','#7fa8b4','#608c9f'][layer]);
    for(let i=1;i<pts.length-1;i++) {
      const a=pts[i-1],b=pts[i],c=pts[i+1];
      if(b[1]<a[1]&&b[1]<c[1]) path([b,[mix(b[0],a[0],.8),mix(b[1],a[1],.8)],[b[0]+width*.025,b[1]+height*.058],[mix(b[0],c[0],.53),mix(b[1],c[1],.53)]],['#d1e2e4','#bfd7dc','#9bbbc6'][layer]);
    }
  }
}
function createRenderer() {
  const layer=document.createElement('canvas');
  layer.setAttribute('aria-hidden','true');
  const gl=layer.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
  if(!gl) return null;

  function program(vertex,fragment) {
    const id=gl.createProgram();
    for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
      const shader=gl.createShader(type);
      gl.shaderSource(shader,`#version 300 es\n${source}`);
      gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(id,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(id);
    if(!gl.getProgramParameter(id,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(id));
    const uniforms=new Map();
    return {id,u(name){if(!uniforms.has(name)) uniforms.set(name,gl.getUniformLocation(id,name));return uniforms.get(name);}};
  }
  const noiseGLSL=`
    float hash(vec2 p) {
      vec3 a=fract(vec3(p.xyx)*.1031); a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p) {
      vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
    }`;
  const worldVertex=`
    precision highp float;
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec3 color;
    layout(location=3) in float material;
    uniform vec3 eye,right,up,forward;
    uniform vec2 scale,offset;
    uniform mat4 lightMatrix;
    out vec3 world,n,c;
    out vec4 lightClip;
    flat out float m;
    void main() {
      vec3 d=position-eye;
      float z=dot(d,forward);
      gl_Position=vec4(dot(d,right)*scale.x+z*offset.x,dot(d,up)*scale.y+z*offset.y,1.00021*z-.44,z);
      world=position; n=normal; c=color; m=material; lightClip=lightMatrix*vec4(position,1.0);
    }`;
  const worldFragment=`
    precision highp float;
    in vec3 world,n,c;
    in vec4 lightClip;
    flat in float m;
    uniform vec3 eye,sun,jumper;
    uniform vec4 jumperShadow;
    uniform sampler2D shadowMap;
    uniform float shadowTexel;
    out vec4 outColor;
    ${noiseGLSL}
    float shade(float ndl) {
      if(shadowTexel<=0.0) return 1.0;
      vec3 q=lightClip.xyz*.5+.5;
      if(any(lessThan(q,vec3(.006)))||any(greaterThan(q,vec3(.994)))) return 1.0;
      float v=0.0, bias=mix(.0028,.00102,max(ndl,0.0));
      for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) {
        v+=step(q.z-bias,texture(shadowMap,q.xy+vec2(i,j)*shadowTexel*1.2).r);
      }
      return mix(1.0,v/9.0,1.0-smoothstep(.40,.495,max(abs(q.x-.5),abs(q.y-.5))));
    }
    void main() {
      vec3 normal=normalize(n)*(gl_FrontFacing?1.0:-1.0);
      float d=distance(eye,world),ndl=max(0.0,dot(normal,sun));
      float visibility=shade(ndl);
      vec3 surface=c;
      bool packed=m>4.5&&m<5.5;
      if((m>.5 && m<2.5)||packed) {
        float grain=(noise(world.xz*18.0)+noise(world.xz*4.4)-1.0)*.087;
        float drift=(noise(world.xz*.29)-.5)*.055;
        float ridgePhase=world.z*66.0+.56*sin(world.x*.92);
        float resolved=1.0-smoothstep(.38,2.1,fwidth(ridgePhase));
        float grooming=m>1.5 ? sin(ridgePhase)*.017*resolved : 0.0;
        float nearFade=1.0-smoothstep(11.0,64.0,d);
        surface*=1.0+drift+(packed?grain*.25:grain-grooming)*nearFade;
      }
      if(m>2.5 && m<3.5) {
        float rockAt=clamp(.19+noise(world.xz*.041)*.65-max(normal.y,0.0)*.63,0.0,1.0);
        surface=mix(surface*1.065,vec3(.39,.43,.46),rockAt*.65);
      }
      vec3 ambient=mix(vec3(.53,.62,.72),vec3(.70,.77,.84),clamp(normal.y*.52+.48,0.0,1.0));
      vec3 lighting=ambient+vec3(.37,.32,.26)*ndl*visibility;
      if(m>3.5) {
        vec3 toEye=normalize(eye-world);
        float halfAngle=max(0.0,dot(normal,normalize(toEye+sun)));
        float specular=pow(halfAngle,m<4.5?42.0:packed?17.0:m<6.5?31.0:52.0);
        float strength=m<4.5?.57:packed?.11:m<6.5?.23:.31;
        surface+=vec3(.78,.88,1.0)*specular*strength*visibility;
      }
      vec2 footprint=(world.xz-jumper.xz)/vec2(1.34,.57);
      float contact=exp(-dot(footprint,footprint)*1.2)*(1.0-smoothstep(.27,2.0,abs(world.y-jumper.y)));
      if(m>.5&&m<2.5) lighting*=1.0-.26*contact;
      if(m>1.5&&m<2.5&&jumperShadow.w>0.0) {
        vec2 print=(world.xz-jumperShadow.xy)/(vec2(1.75,.69)*jumperShadow.z);
        lighting*=1.0-jumperShadow.w*exp(-1.6*dot(print,print));
      }
      float fog=1.0-exp(-pow(d*.00138,1.22));
      outColor=vec4(mix(surface*lighting,vec3(.705,.802,.868),fog*.91),1.0);
    }`;
  const shadowVertex=`layout(location=0) in vec3 position; uniform mat4 lightMatrix; void main(){ gl_Position=lightMatrix*vec4(position,1.0); }`;
  const simpleFragment=`precision mediump float; void main(){}`;
  const skyVertex=`out vec2 uv; void main(){vec2 point=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); uv=point*2.0-1.0; gl_Position=vec4(uv,1.0,1.0);}`;
  const skyFragment=`
    precision highp float;
    in vec2 uv;
    uniform vec3 right,up,forward,sun;
    uniform vec2 scale,offset;
    out vec4 outColor;
    ${noiseGLSL}
    void main() {
      vec2 view=(uv-offset)/scale;
      vec3 ray=normalize(forward+right*view.x+up*view.y);
      float horizon=pow(max(0.0,ray.y),.64);
      vec3 blue=mix(vec3(.778,.859,.922),vec3(.20,.46,.70),min(1.0,horizon*1.11));
      vec2 p=ray.xz/max(ray.y+.40,.06)*3.45;
      float body=noise(p)*.53+noise(p*2.05+1.7)*.27+noise(p*4.13)*.14+noise(p*8.2)*.06;
      float cloud=smoothstep(.55,.74,body)*smoothstep(.015,.204,ray.y)*.75;
      float glow=pow(max(0.0,dot(ray,sun)),27.0);
      outColor=vec4(mix(blue,vec3(.957,.977,.985),cloud)+vec3(.15,.10,.035)*glow,1.0);
    }`;
  const landscape=program(worldVertex,worldFragment), skyProgram=program(skyVertex,skyFragment), depth=program(shadowVertex,simpleFragment);
  const colors=new Map();
  function bake(faces) {
    const data=[];
    for(const {list,color,material,normals} of faces) {
      if(!colors.has(color)) colors.set(color,[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255));
      const rgb=colors.get(color);
      for(let i=1;i<list.length-1;i++) {
        const unit=normalize(cross(subtract(list[i],list[0]),subtract(list[i+1],list[0])));
        for(const j of [0,i,i+1]) data.push(...list[j],...(normals?.[j]||unit),...rgb,material===10?2:material);
      }
    }
    return new Float32Array(data);
  }
  function geometry(data,mode) {
    const vao=gl.createVertexArray(),buffer=gl.createBuffer();
    gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data,mode);
    for(let i=0;i<4;i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,i===3?1:3,gl.FLOAT,false,40,i*12);
    }
    gl.bindVertexArray(null);
    return {vao,buffer,count:data.length/10};
  }
  const scene=geometry(bake(worldFaces),gl.STATIC_DRAW), athlete=geometry(new Float32Array(),gl.DYNAMIC_DRAW), skyVAO=gl.createVertexArray();
  const map=gl.createTexture(), fbo=gl.createFramebuffer();
  let mapSize=0;
  const sun=normalize([-.48,.82,-.33]), forward=sun.map(n=>-n);
  const lightRight=normalize(cross(forward,[0,1,0])), lightUp=cross(lightRight,forward);
  function texture(size) {
    if(size===mapSize) return;
    gl.bindTexture(gl.TEXTURE_2D,map);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,size,size,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
    for(const wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,wrap,gl.CLAMP_TO_EDGE);
    for(const filter of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,filter,gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,map,0);
    gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw new Error('Bufor cieni WebGL jest niedostępny.');
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);mapSize=size;
  }
  texture(1024);
  function lightMatrix(actor) {
    const extent=cameraSettings.view===2?157:57;
    const target=cameraSettings.view===2?[35,-25,0]:[actor.x+11,actor.y-6,0];
    const eyeLight=target.map((v,i)=>v+sun[i]*166);
    const a=lightRight.map(n=>n/extent),b=lightUp.map(n=>n/extent),c=forward.map(n=>n/190);
    const snap=value=>Math.round(value*mapSize*.5)*2/mapSize;
    return new Float32Array([a[0],b[0],c[0],0,a[1],b[1],c[1],0,a[2],b[2],c[2],0,-snap(dot(eyeLight,a)),-snap(dot(eyeLight,b)),-dot(eyeLight,c)-1,1]);
  }
  function draw(g) {gl.bindVertexArray(g.vao);gl.drawArrays(gl.TRIANGLES,0,g.count);}
  function uniforms(p,camera) {
    const {right,up,forward,focal,centerX,centerY}=camera;
    gl.uniform3fv(p.u('right'),right);gl.uniform3fv(p.u('up'),up);gl.uniform3fv(p.u('forward'),forward);
    gl.uniform2f(p.u('scale'),2*focal/width,2*focal/height);
    gl.uniform2f(p.u('offset'),2*centerX/width-1,1-2*centerY/height);
  }
  function frame(camera,model,actor,_rig,_settings,_weather,_time,{shadow}) {
    const data=bake(model);
    gl.bindBuffer(gl.ARRAY_BUFFER,athlete.buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
    athlete.count=data.length/10;
    const quality=cameraSettings.quality;
    if(quality>0) texture(quality>=2?2048:1024);
    const matrix=lightMatrix(actor);
    if(quality>0) {
      gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,mapSize,mapSize);
      gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.35,4);
      gl.useProgram(depth.id);gl.uniformMatrix4fv(depth.u('lightMatrix'),false,matrix);
      draw(scene);draw(athlete);
      gl.disable(gl.POLYGON_OFFSET_FILL);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,layer.width,layer.height);
    gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);
    gl.useProgram(skyProgram.id);uniforms(skyProgram,camera);gl.uniform3fv(skyProgram.u('sun'),sun);
    gl.bindVertexArray(skyVAO);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(landscape.id);uniforms(landscape,camera);
    gl.uniform3fv(landscape.u('eye'),eye);gl.uniform3fv(landscape.u('sun'),sun);gl.uniform3f(landscape.u('jumper'),actor.x,actor.y,0);
    gl.uniform4f(landscape.u('jumperShadow'),shadow?.x??0,shadow?.z??0,shadow?.spread??1,shadow?.opacity??0);
    gl.uniformMatrix4fv(landscape.u('lightMatrix'),false,matrix);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,map);
    gl.uniform1i(landscape.u('shadowMap'),0);gl.uniform1f(landscape.u('shadowTexel'),quality>0?1/mapSize:0);
    draw(scene);draw(athlete);
  }
  canvas.after(layer);
  return {layer,frame,isContextLost:()=>gl.isContextLost()};
}

// Joint positions in metres, relative to the centre of the ski bindings.
const poses={
  seat:{hip:[-.48,.59,0],shoulder:[-.32,1.12,0],head:[-.19,1.34,0],knee:[.10,.54,.27],elbow:[-.42,.85,.38],hand:[-.51,.64,.49],spread:0,stride:0,roll:0},
  push:{hip:[-.33,.74,0],shoulder:[.15,1.07,0],head:[.36,1.25,0],knee:[.20,.50,.27],elbow:[-.19,.89,.35],hand:[-.54,.74,.40],spread:0,stride:0,roll:0},
  tuck:{hip:[-.34,.59,0],shoulder:[.218,.709,0],head:[.441,.773,0],knee:[.20,.41,.27],elbow:[-.068,.736,.235],hand:[-.323,.765,.28],spread:0,stride:0,roll:0},
  release:{hip:[-.075,.945,0],shoulder:[.476,1.082,0],head:[.695,1.158,0],knee:[-.080,.552,.208],elbow:[.186,1.062,.24],hand:[-.072,1.048,.28],spread:0,stride:0,roll:0},
  extend:{hip:[.172,.895,0],shoulder:[.695,1.117,0],head:[.905,1.215,0],knee:[.043,.526,.208],elbow:[.408,1.052,.24],hand:[.151,1.030,.29],spread:0,stride:0,roll:0},
  open:{hip:[.294,.835,0],shoulder:[.852,.918,0],head:[1.076,.962,0],knee:[.118,.514,.23],elbow:[.566,.860,.24],hand:[.317,.816,.29],spread:0,stride:0,roll:0},
  approach:{hip:[-.22,.76,0],shoulder:[.17,1.24,0],head:[.32,1.44,0],knee:[.15,.49,.27],elbow:[.08,1,.46],hand:[.29,.91,.72],spread:0,stride:0,roll:0},
  absorb:{hip:[-.30,.54,0],shoulder:[.23,.95,0],head:[.43,1.13,0],knee:[.22,.36,.28],elbow:[.16,.80,.46],hand:[.30,.79,.69],spread:0,stride:0,roll:0},
  support:{hip:[-.26,.43,0],shoulder:[.24,.60,0],head:[.45,.77,0],knee:[.27,.28,.31],elbow:[.32,.32,.44],hand:[.48,.027,.49],spread:.06,stride:0,roll:0},
  telemark:{hip:[-.14,.62,0],shoulder:[.18,1.14,0],head:[.33,1.36,0],knee:[.16,.42,.29],elbow:[.12,1,.51],hand:[.27,.96,.79],spread:0,stride:.31,roll:0},
  upright:{hip:[-.09,.94,0],shoulder:[.02,1.51,0],head:[.061,1.715,0],knee:[.09,.54,.27],elbow:[.04,1.23,.30],hand:[.12,.95,.42],spread:0,stride:0,roll:0},
  unclip:{hip:[-.36,.443,0],shoulder:[.155,.60,0],head:[.353,.734,0],knee:[.15,.40,.27],elbow:[.30,.44,.31],hand:[.12,.16,.29],spread:0,stride:0,roll:0},
  carry:{hip:[-.06,.91,0],shoulder:[.04,1.45,0],head:[.087,1.664,0],knee:[.12,.49,.21],elbow:[.02,1.20,.25],hand:[.12,.96,.35],spread:0,stride:0,roll:0},
  fall:{hip:[-.22,.31,0],shoulder:[.37,.36,0],head:[.59,.50,0],knee:[.20,.24,.34],elbow:[.35,.29,.42],hand:[.57,.21,.55],spread:.13,stride:.12,roll:-.54}
};
function blendPose(from,to,amount) {
  const pose={};
  for(const key of Object.keys(poses.tuck)) {
    const value=from[key];
    const progress=typeof amount==='function'?amount(key):amount;
    pose[key]=Array.isArray(value)?value.map((n,i)=>mix(n,to[key][i],progress)):mix(value,to[key],progress);
  }
  return pose;
}
const fallPoses={
  forward:{hip:[-.32,.26,0],shoulder:[.24,.23,0],head:[.47,.34,0],knee:[-.56,.26,.26],
    elbow:[.47,.18,.31],hand:[.65,.10,.41],spread:.07,stride:.13,roll:0},
  backward:{hip:[.06,.22,0],shoulder:[-.44,.32,0],head:[-.66,.49,0],knee:[.33,.44,.28],
    elbow:[-.13,.27,.39],hand:[.11,.16,.50],spread:.13,stride:.14,roll:0},
  sideways:{hip:[-.26,.24,0],shoulder:[.28,.30,0],head:[.49,.45,0],knee:[-.47,.35,.32],
    elbow:[.38,.29,.26],hand:[.58,.22,.35],spread:.17,stride:.17,roll:0}
};
const extensionDelay={knee:0,hip:.012,shoulder:.030,head:.034,elbow:.043,hand:.054};
function takeoffPose(actor,base,lipAge) {
  // Unweight the skis on the last metres of the table. The player's impulse
  // then drives the hips forward from already extended legs.
  const release=blendPose(base,poses.release,smooth(-.185,-.029,lipAge));
  const sincePress=Math.min(lipAge+.14,actor.tick-(actor.extensionTime??actor.takeoffTime??Infinity));
  const first=actor.firstExtensionPower??actor.timing??0;
  const strength=first+((actor.timing||0)-first)*smooth(0,.085,actor.tick-(actor.secondButtonTime??actor.takeoffTime??Infinity));
  const extensionTime=mix(.155,.112,clamp(strength,0,1));
  return blendPose(release,poses.extend,key=>{
    const signature=(actor.appearance?.technique?.tuckTorso??0)/8;
    const lag=(extensionDelay[key]||0)*(1+.36*signature);
    return strength*smooth(lag,lag+extensionTime,sincePress);
  });
}
const binding=[-.105,.172];
const skiLength=2.56,skiToe=binding[0]+.237,skiNose=skiToe+skiLength*.57,skiTail=skiNose-skiLength;
// Stations from the LOT / 255 model: length, full width, base rocker and thickness in metres.
const skiSections=[
  [0,.097,.012,.008],[.025,.102,.008,.009],[.14,.104,.001,.012],
  [.38,.104,0,.014],[.70,.105,.008,.016],[1.05,.106,.017,.019],
  [1.36,.108,.015,.017],[1.69,.110,.008,.014],[1.96,.112,.002,.012],
  [2.12,.114,.006,.010],[2.24,.115,.019,.009],[2.34,.113,.035,.008],
  [2.41,.107,.051,.007],[2.47,.091,.068,.006],[2.51,.068,.082,.005],
  [2.536,.040,.093,.0048],[2.55,.006,.098,.0045]
];
const skiProfiles={
  club:{stretch:1,width:1,tip:1},
  stable:{stretch:.91,width:1.035,tip:.81},
  impulse:{stretch:.95,width:.99,tip:1.16},
  balanced:{stretch:1.052,width:.985,tip:1.24}
};
const skiGeometry=Object.fromEntries(Object.entries(skiProfiles).map(([model,profile])=>[model,
  skiSections.map(([length,width,rocker,thickness])=>{
    const u=length/2.55;
    const x=binding[0]+(skiTail+u*skiLength-binding[0])*profile.stretch;
    const half=width*.5*profile.width,bevel=.0008;
    const lift=(Math.max(0,rocker-.017)+.006*(1-smooth(0,.14,length)))*profile.tip;
    const bottom=.020+lift;
    // Keep the shoe plate flush with the existing binding plane.
    const mount=smooth(.52,.70,length)*(1-smooth(1.38,1.66,length));
    const top=bottom+mix(thickness,.025,mount);
    const section=[[-half+bevel,bottom],[half-bevel,bottom],[half,bottom+.001],[half,top-.001],
      [half-bevel,top],[-half+bevel,top],[-half,top-.001],[-half,bottom+.001]];
    return {x,u,section:section.map(([z,y])=>[x,y,z]),uv:section.map(([z])=>[u,.5+z/(2*half)])};
  })
]));
function equipmentSections(model) {
  return Object.hasOwn(skiGeometry,model)?skiGeometry[model]:skiGeometry.club;
}
function drawSkiBody(sections,transform,draw,color,textured,sponsor,accent) {
  let back=sections[0].section.map(point=>transform(...point));
  draw(back.slice().reverse(),'#26343f',5);
  for(let i=1;i<sections.length;i++) {
    const a=sections[i-1],b=sections[i];
    const front=b.section.map(point=>transform(...point));
    const u=(a.u+b.u)*.5;
    const fallbackInk=!textured&&(u<.19||a.u>.88);
    const accentBand=u<.16||(u>.63&&u<.73)||u>.90;
    const topsheet=accent?(accentBand?accent:color):fallbackInk?'#142329':color;
    for(let edge=0;edge<8;edge++) {
      const next=(edge+1)%8;
      const paint=edge===4,steel=edge===1||edge===7;
      const ink=paint?topsheet:steel?'#c6d6df':edge===0?'#142027':'#26343f';
      draw([back[edge],back[next],front[next],front[edge]],ink,paint?(accent?9:7):steel?8:edge===0?0:5,
        paint?[a.uv[edge],a.uv[next],b.uv[next],b.uv[edge]]:null);
    }
    back=front;
  }
  draw(back,'#26343f',5);
  if(sponsor) skiSponsorDecal(sections,transform,draw,sponsor);
}
function skiSponsorDecal(sections,transform,draw,{mark,color}) {
  const start=sections.find(section=>section.u>=.62);
  const finish=sections.find(section=>section.u>=.83);
  const yAt=x=>{
    const index=sections.findIndex(section=>section.x>=x);
    const a=sections[index-1],b=sections[index];
    return mix(a.section[4][1],b.section[4][1],(x-a.x)/(b.x-a.x));
  };
  const patch=(x0,x1,z0,z1,lift,ink)=>{
    const y0=yAt(x0)+lift,y1=yAt(x1)+lift;
    draw([transform(x0,y0,z1),transform(x0,y0,z0),transform(x1,y1,z0),transform(x1,y1,z1)],ink);
  };
  const strip=sections.filter(section=>section.u>=start.u&&section.u<=finish.u);
  for(let i=1;i<strip.length;i++) patch(strip[i-1].x,strip[i].x,-.043,.043,.0018,color);
  const letterStep=(finish.x-start.x-.05)/(mark.length*6-1);
  for(const [i,letter] of [...mark].entries()) {
    const glyph=letterMasks[letter];
    if(!glyph) continue;
    for(let row=0;row<7;row++) for(let bit=0;bit<5;bit++) {
      if(!(glyph[row]&(16>>bit))) continue;
      const x=start.x+.025+(6*i+bit)*letterStep,z=(row-3.5)*.009;
      patch(x,x+letterStep,z,z+.009,.0032,'#f1f8fb');
    }
  }
}
function skiDeflection(actor) {
  const flex=actor.equipment?.flex??1;
  if(actor.state==='inrun'||actor.state==='flight') {
    const releaseAt=actor.lipTime??actor.tick+secondsToLip(actor);
    const lipAge=actor.tick-releaseAt;
    const press=actor.extensionTime??actor.takeoffTime??Infinity;
    const effort=(actor.firstExtensionPower??actor.timing??0)*smooth(0,.032,releaseAt-press+.027);
    const preload=smooth(-.19,0,lipAge);
    const load=flex*(.057+.058*effort*smooth(0,.028,actor.tick-press))*preload;
    if(actor.state==='inrun'||lipAge<=0) return [load,load*.54];
    // Let the nose spring back first. The tail releases after it clears the table.
    const tailDelay=-skiTail/Math.max(10,actor.takeoffSpeed??actor.vx);
    const rebound=time=>Math.exp(-6.8*time)*(Math.cos(31*time)+6.8/31*Math.sin(31*time));
    const settled=1-smooth(.22,.40,lipAge);
    // Air pressure keeps a small bend after the release vibration has settled.
    const airLoad=flex*smooth(.08,.38,lipAge)*clamp((actor.v??actor.takeoffSpeed??0)/26,0,1.3)**2;
    const clearance=actor.y-terrain(actor.x);
    const approach=Number.isFinite(clearance)?1-smooth(1.5,7.5,clearance):0;
    const flutterAmt=clamp(Math.abs(actor.windSide??0)*.62,0,1)+.28+.48*approach;
    const flutter=Math.sin(lipAge*(19+approach*9))*.0038*flutterAmt;
    return [load*rebound(lipAge)*settled+airLoad*(.016+flutter),
      load*.54*rebound(Math.max(0,lipAge-tailDelay))*settled+airLoad*(.008-flutter*.55)];
  }
  if(actor.state==='outrun'&&actor.landing!=='Upadek') {
    const age=actor.tick-actor.outStart;
    const shock=landingShock(actor);
    const pulse=t=>smooth(0,.055,t)*Math.exp(-10*Math.max(0,t-.055));
    const ring=Math.sin(age*42)*Math.exp(-7.5*age)*smooth(0,.03,age);
    // The tips flex first, followed by a smaller rebound and damped chatter as the knees absorb the load.
    const compression=flex*(.008+.038*shock)*(pulse(age)+.26*pulse(age-.14));
    const chatter=flex*(.003+.009*shock)*ring;
    return [compression+chatter,compression*.59-chatter*.45];
  }
  return [0,0];
}
function glidePose(pitch,age,gust) {
  const lean=radians(pitch-idealFlightPitch);
  const segment=([x,y],length,angle,z=0)=>[x+length*Math.cos(angle),y+length*Math.sin(angle),z];
  // Opening the hips carries the whole torso forward of the bindings. The
  // knees retain a slight bend, and the arms trail along the sides of the suit.
  const knee=segment(binding,.34,radians(7)+lean*.30,.255);
  const hip=segment(knee,.37,radians(15)+lean*.43);
  const settle=smooth(.22,.65,age);
  const breath=settle*(.38*Math.sin(age*2.25)+.15*Math.sin(age*3.17+.7));
  const torso=radians(14+breath+gust*.35)+lean*.57;
  const shoulder=segment(hip,.555,torso);
  const head=segment(shoulder,.224,torso-radians(7+breath*.55),.005*settle*Math.sin(age*2.7));
  const elbow=segment(shoulder,-.288,torso+radians(4.5),.236);
  const hand=segment(elbow,-.255,torso+radians(3.5+gust*.35+breath*.8),.276+.005*settle*Math.sin(age*3.3));
  return {hip,shoulder,head,knee,elbow,hand,spread:0,stride:0,roll:radians(.60*settle*Math.sin(age*2.65)+gust*.23)};
}
function adjustTorso(pose,angle) {
  if(!angle) return;
  const [hipX,hipY]=pose.hip,turn=radians(angle),cos=Math.cos(turn),sin=Math.sin(turn);
  for(const joint of ['shoulder','head','elbow','hand']) {
    const [x,y,z]=pose[joint],dx=x-hipX,dy=y-hipY;
    pose[joint]=[hipX+dx*cos-dy*sin,hipY+dx*sin+dy*cos,z];
  }
}
function inrunTuck(technique) {
  if(!technique?.tuckHeight&&!technique?.tuckTorso&&!technique?.tuckHands) return poses.tuck;
  const depth=(technique.tuckHeight??0)/100;
  const pose=blendPose(poses.tuck,poses.tuck,0);
  // Keep the skis and boots on the same reference plane. IK below solves the knees.
  for(const joint of ['hip','shoulder','head','elbow','hand']) pose[joint][1]+=depth;
  pose.knee[1]+=depth*.4;
  adjustTorso(pose,technique.tuckTorso??0);
  const spacing=(technique.tuckHands??0)/100;
  pose.hand[2]+=spacing;
  pose.elbow[2]+=spacing*.65;
  return pose;
}
function preparedLandingPose(actor) {
  if(actor.landingStyle==='both'||actor.landingTime==null)return {...poses.approach,stride:0};
  const time=actor.tick-actor.landingTime;
  const stride=(.11*smooth(0,.17,time)+.165*smooth(.095,.315,time))*(actor.landingLeg||1);
  return {...poses.approach,stride};
}
// The same half-angle drives the rendered skis and the aerodynamic model.
function skiOpening(actor,age,fold,arms,technique) {
  const tailClear=-skiTail/Math.max(10,actor.takeoffSpeed??actor.vx);
  const opening=age-tailClear-.105*(1-(actor.timing??0))*.72;
  return 7.9*smooth(0,.36,opening)+7.1*mix(fold,arms,.65)*smooth(.17,.68,opening)
    +(technique?.flightV??0)*.5*smooth(.19,.85,opening);
}
function airPose(actor,technique) {
  const age=Math.max(0,actor.tick-actor.flightStart);
  const gust=actor.gust??0;
  const extension=takeoffPose(actor,inrunTuck(technique),age);
  const fold=1-smooth(idealFlightPitch,openFlightPitch,actor.pitch);
  const arms=actor.armFold??fold;
  const timing=actor.timing??0;
  // The legs finish the push as the upper body moves forward over the skis.
  const delay=.105*(1-timing);
  const openAge=age-delay;
  const open=blendPose(extension,poses.open,key=>{
    if(key==='head'||key==='shoulder')return smooth(.078,.39,openAge);
    if(key==='elbow'||key==='hand')return smooth(.125,.48,openAge);
    return smooth(.10,.42,openAge);
  });
  const air=blendPose(open,glidePose(actor.pitch,age,gust),key=>
    key==='elbow'||key==='hand'?arms*smooth(.23,.68,openAge):fold*smooth(.16,.65,openAge));
  // The bindings leave the table first. Keep the tips together until the tails clear.
  const tailClear=-skiTail/Math.max(10,actor.takeoffSpeed??actor.vx);
  const opening=age-tailClear-delay*.72;
  const styleWeight=smooth(.19,.85,opening);
  const armsWidth=(technique?.flightArms??0)*.01*styleWeight;
  adjustTorso(air,(technique?.flightTorso??0)*styleWeight);
  air.elbow[2]+=armsWidth*.8;
  air.hand[2]+=armsWidth;
  air.spread=radians(skiOpening(actor,age,fold,arms,technique));
  const approach=1-smooth(.015,.70,actor.landCountdown??Infinity);
  const prepare=mix(landingPreparation(actor),1,approach);
  const slopeAngle=Math.atan(slope(terrain,actor.x));
  // Angle of attack uses the direction of motion relative to the air.
  const relativePath=Math.atan2(actor.vy-(actor.windUp||0),actor.vx+actor.wind);
  const incidence=radians(skiTrim(age)+(actor.pitch-idealFlightPitch)*.20);
  // Archived clips and broadcast jumps without simulated skis still have a visual pose.
  const skiAngle=actor.skiPitch??mix(actor.takeoffAngle??Math.atan(slope(ramp,0)),
    clamp(relativePath+incidence,-.54,.36),smooth(.055,.44,age));
  const motion=smooth(.055,.44,age)*(1-prepare);
  const balance=flightBalance(actor);
  const wobble=mix(.32,1,smooth(balance.half,13,Math.abs(actor.pitch-balance.center)));
  const landingPose=preparedLandingPose(actor);
  const pose=blendPose(air,landingPose,prepare);
  // Counter the airflow relative to the moving athlete, not the wind on the ground.
  // A small lag between the torso and trailing arms follows the existing arm filter.
  const active=motion*smooth(.42,.94,age);
  const cross=active*clamp(((actor.windSide||0)-(actor.vz||0)*.62)/1.8,-1,1);
  const trim=active*clamp((actor.pitch-balance.center)/balance.half,-1,1);
  const correction=active*clamp((arms-fold)*7,-1,1);
  const calm=smooth(balance.half*.85,.8,Math.abs(actor.pitch-balance.center))*(1-smooth(.4,1.5,Math.abs(actor.windSide||0)+Math.abs(gust)));
  const entryWork=smooth(.18,.38,age)*(1-smooth(.65,1.05,age));
  const armFlutter=motion*clamp((1-calm)*.85+entryWork*.55+Math.abs(correction)*.6,0,1.2);
  const asym=actor.skiAsym||0;
  pose.hip[2]-=.027*cross;
  pose.hip[1]+=.011*trim;
  pose.shoulder[2]+=.012*cross+.010*asym*motion;
  pose.head[2]+=.006*cross;
  pose.hand[1]+=.018*trim-.023*correction;
  pose.elbow[1]+=.011*trim-.013*correction;
  pose.armCounter=cross;
  pose.armFlutter=armFlutter;
  pose.torsoTurn=(cross*.09+asym*.11)*motion;
  return {...pose,stride:landingPose.stride,roll:pose.roll+radians((actor.windSide||0)*.65+asym*2.4)*motion,
    angle:mix(skiAngle,slopeAngle,approach),motion,gust,age,wobble:mix(wobble*.35,wobble,1-calm*.7),skiAsym:asym};
}
function jumperPose(actor,technique=actor.appearance?.technique) {
  if(actor.stageDeck)return {...blendPose(poses.upright,poses.absorb,.077+.036*Math.sin(actor.tick*2.7)),
    angle:0,headTurn:.25*Math.sin(actor.tick*1.7),breath:.5+.5*Math.sin(actor.tick*2.7),
    gloves:actor.partner?0:1,checkGoggles:actor.partner?smooth(3.55,4.52,actor.tick)*(1-smooth(5.2,6,actor.tick)):0};
  if(actor.outfitPreview) {
    if(actor.previewPhase==='inrun') return {...inrunTuck(technique),angle:Math.atan(slope(ramp,actor.x))};
    if(actor.previewPhase==='flight') return airPose({...actor,tick:1.75,flightStart:0,pitch:idealFlightPitch,
      wind:0,windSide:0,vx:25,vy:-3,timing:1,skiPitch:.085,takeoffSpeed:25},technique);
    return {...poses.upright,angle:0};
  }
  if(actor.ceremony) {
    const spot=actor.podiumSpot??0,age=actor.tick-[0,.46,.74][spot];
    const raise=smooth(.16,.95,age)*(1-smooth(2.24,3.06,age));
    const salute=smooth(3.16,3.85,age)*(1-smooth(4.52,5.27,age));
    const photo=smooth(6.02,6.99,actor.tick);
    const lift=raise*[.73,.51,.47][spot]+salute*[.48,.41,.43][spot]+photo*[.60,.38,.42][spot];
    const swing=Math.sin(age*7.2)*(.042*raise+.026*salute);
    return {hip:[-.105,.96,0],shoulder:[-.087,1.49,0],head:[-.045-.06*raise,1.70+.025*raise,0],
      knee:[-.082,.52,.146],elbow:[.04,1.14,.233],hand:[.16,.96,.34],angle:0,roll:0,spread:0,stride:0,
      cupLift:lift,cupSwing:swing,headTurn:-actor.skiHand*(.23*raise+.36*salute)};
  }
  if(actor.state==='flight') return airPose(actor,technique);
  if(actor.exitAge!==undefined)return exitPose(actor);
  if(actor.state==='outrun'||actor.state==='result') {
    const age=actor.tick-actor.outStart;
    const fall=actor.landing==='Upadek',telemark=actor.landing==='Telemark';
    const shock=landingShock(actor);
    const support=actor.landing==='Podparcie';
    const telemarkTarget=(actor.landingLeg||1)<0?{...poses.telemark,stride:-poses.telemark.stride}:poses.telemark;
    const target=fall?(fallPoses[actor.fallKind]??poses.fall):support?poses.support:telemark?telemarkTarget:poses.absorb;
    const absorbTime=telemark?mix(.34,.26,shock):fall?.31:mix(.19,.10,shock);
    const contact=blendPose(actor.touchdownPose,target,smooth(0,absorbTime,age));
    if(fall&&actor.fallKind) {
      const tumble=smooth(.03,.50,age);
      const side=actor.fallSide??1;
      const tilt=actor.fallKind==='sideways'?.90:actor.fallKind==='backward'?.18:.23;
      const roll=side*(tilt*tumble+.16*Math.sin(age*12)*smooth(.04,.15,age)*(1-smooth(.22,.80,age)));
      // Keep the body close to the slope and settle after the initial impact.
      return {...contact,roll,angle:mix(actor.touchdownPose?.angle??actor.touchdownAngle??0,
        Math.atan(slope(terrain,actor.x)),smooth(0,.3,age))};
    }
    const standing=fall?contact:blendPose(contact,poses.upright,smooth(telemark?.65:support?.29:.22,telemark?1.62:support?1.03:.86,age));
    const settle=actor.runout&&age>1.1?smooth(1.1,1.7,age):0;
    const drift=settle*smooth(1,7,actor.v)*Math.sin(age*2.4+(actor.runout?.turn||0));
    const brake=actor.brake||0,plow=actor.runout?.plow;
    const posture=blendPose(standing,poses.absorb,brake*.64);
    const load=telemark?smooth(0,.18,age)*(1-smooth(.23,.56,age))*mix(.27,.82,shock):
      smooth(0,.10,age)*(1-smooth(.11,fall?.28:.44,age))*mix(.30,1.13,shock);
    posture.hip[1]-=.129*load;
    posture.knee[0]+=.103*load;
    posture.knee[1]-=.061*load;
    posture.shoulder[1]-=.104*load;
    posture.head[1]-=.092*load;
    posture.hip[0]+=Math.abs(posture.stride)*(telemark?.24*smooth(0,.30,age)+.32*load:.23*load);
    if(actor.state==='outrun'&&age<landingCelebrationEnd+.5) {
      if(celebratesLanding(actor)) {
        const start=support?.92:.70;
        const raise=smooth(start,start+.46,age)*(1-smooth(1.85,landingCelebrationEnd+.25,age));
        const pump=raise*Math.sin(Math.max(0,age-start)*9.5)*.045;
        posture.smile=raise;
        posture.headTurn=.22*raise*Math.sin(Math.max(0,age-start)*3.1);
        const [x,y]=posture.shoulder;
        const raisedElbow=[x-.08,y+.21+pump,.43],raisedHand=[x+.08,y+.48+pump*1.4,.48];
        posture.elbow=posture.elbow.map((value,i)=>mix(value,raisedElbow[i],raise));
        posture.hand=posture.hand.map((value,i)=>mix(value,raisedHand[i],raise));
      } else if(!fall&&!support&&telemark&&Number.isFinite(actor.distance)&&actor.distance>=activeHill.k) {
        const fist=smooth(.78,1.18,age)*(1-smooth(1.80,2.45,age));
        posture.smile=fist*.65;
        posture.fistPump=fist;
      } else if(!fall&&(support||(Number.isFinite(actor.distance)&&actor.distance<activeHill.k*.86))) {
        const frust=smooth(.82,1.22,age)*(1-smooth(2.10,2.85,age));
        posture.headTurn=.30*frust*Math.sin((age-.82)*8.4);
        posture.frustration=frust;
      }
    }
    // A lateral save follows the direction of drift and fades before braking.
    const side=actor.touchdownVZ??actor.vz??0;
    const catchWeight=support?1:fall?0:clamp(.65-(actor.landingQuality??1),0,.55)
      +.40*smooth(7,12,normalLandingSpeed(actor));
    posture.recovery=catchWeight*(side<0?-1:1)*smooth(.02,.23,age)*(1-smooth(.34,.93,age));
    posture.shoulder[2]+=.055*posture.recovery;
    posture.head[2]+=.064*posture.recovery;
    const roll=posture.roll-.087*posture.recovery+radians(drift*1.4+(plow?0:brake*(actor.runout?.brakeSide||0)*-12));
    const sway=drift*.025;
    return {...posture,roll,torsoTurn:plow?0:-(actor.yaw||0)*brake*.48,spread:posture.spread-(plow?.235:0)*brake,stanceGain:brake*(plow?.16:.035),
      edge:radians(brake*(plow?15:21)),balanceSide:plow?0:(actor.runout?.brakeSide||0),
      hip:[posture.hip[0],posture.hip[1],posture.hip[2]+sway],
      shoulder:[posture.shoulder[0],posture.shoulder[1],posture.shoulder[2]+sway*1.5],
      angle:Math.atan(slope(terrain,actor.x))*Math.cos(actor.yaw||0)};
  }
  const age=actor.state==='ready'?0:actor.tick;
  const gate=blendPose(poses.seat,poses.push,smooth(0,.27,age));
  const tuck=blendPose(gate,inrunTuck(technique),smooth(.18,.64,age));
  const lipAge=-secondsToLip(actor);
  const pose=takeoffPose(actor,tuck,lipAge);
  // Load in the inrun curve scales with speed squared and curvature: knees & hips absorb
  // centrifugal G-load while the neck stabilizes gaze straight onto the takeoff lip.
  if(actor.state==='inrun'&&lipAge<-.08&&actor.v>3) {
    const hp=hillPhysics(activeHill);
    const turn=Math.atan(slope(ramp,actor.x+1.8))-Math.atan(slope(ramp,actor.x-1.8));
    const bend=clamp(actor.v**2*turn/25*hp.radiusFactor,0,1.65)*(1-smooth(-.46,-.08,lipAge));
    const preCoil=smooth(-.55,-.20,lipAge)*(1-smooth(-.20,-.08,lipAge))*.32;
    const loadG=bend+preCoil;
    const bias=clamp(actor.takeoffPitchBias||0,-1,1)*smooth(.4,1.2,age);
    pose.hip[1]-=loadG*.042-bias*.022;
    pose.hip[0]-=loadG*.014+bias*.026;
    pose.knee[0]+=.036*loadG;
    pose.knee[1]-=.022*loadG;
    for(const key of ['shoulder','elbow','hand']) {
      pose[key][1]-=loadG*.034-bias*.032;
      pose[key][0]-=bias*.030;
    }
    // Neck counter-lifts slightly to keep eyes locked onto the approaching takeoff table.
    const distToLip=Math.max(1.5,-actor.x);
    const gazeLift=clamp(Math.atan2(ramp(0)-actor.y,distToLip)-Math.atan(slope(ramp,actor.x)),0,.34);
    pose.head[1]-=loadG*.014-bias*.026;
    pose.head[1]+=gazeLift*.085+smooth(-.85,-.15,lipAge)*.024;
    pose.head[0]+=gazeLift*.045-bias*.024;
  }
  if(actor.state==='waiting'||actor.state==='inrun'&&age<.28) {
    const t=actor.waited||0;
    pose.checkGoggles=reducedArcMotion?.matches?0:smooth(.14,.72,t)*(1-smooth(1.06,1.7,t))*(1-smooth(0,.24,age));
    const hold=reducedArcMotion?.matches?0:1-smooth(0,.27,age);
    const sit=hold*smooth(0,.19,t)*(1-smooth(.2,.72,t));
    const breathe=hold*(.5+.5*Math.sin(t*2.7));
    pose.hip[1]+=.124*sit;
    pose.hip[0]+=.16*sit;
    for(const joint of [pose.shoulder,pose.head]) {
      joint[0]+=.19*sit+.013*breathe;
      joint[1]+=.067*sit+.013*breathe;
    }
    pose.checkGoggles*=smooth(.45,.91,t);
    pose.gloves=hold*smooth(1.83,2.38,t)*(1-smooth(2.95,3.54,t));
    pose.breath=breathe;
    pose.headTurn=-.11*pose.checkGoggles+.14*hold*Math.sin(t*1.35);
    pose.head[0]+=.042*pose.gloves;
    pose.head[1]-=.028*pose.gloves;
  }
  if(actor.state==='inrun') {
    // Transfer pressure through the hips; keep the gaze steadier than the shoulders.
    // Amplify small corrections in the groove without increasing peak reach.
    const sway=inrunMotion(actor);
    const gain=reducedArcMotion?.matches?1:2.4/(1+1.4*Math.abs(sway));
    const lean=sway*gain*(1-smooth(-.30,-.10,lipAge));
    const load=Math.abs(lean);
    pose.hip[2]+=.066*lean;
    pose.hip[1]-=.014*load;
    pose.shoulder[2]+=.123*lean;
    pose.shoulder[1]-=.023*load;
    pose.head[2]+=.102*lean;
    pose.head[1]-=.016*load;
    pose.bank=lean;
  }
  return {...pose,angle:Math.atan(slope(ramp,actor.x))};
}
function podiumEquipment(actor,grip,draw,geometry,world,textured) {
  medal(draw,actor.rank,actor.tick);
  const sections=equipmentSections(actor.appearance.skiModel);
  const tail=sections[0].x;
  for(const offset of [-.062,.062]) {
    const side=actor.skiHand*.35+offset;
    drawSkiBody(sections,(x,y,z)=>[.17+y-.045,.025+(x-tail)*.89,side-z],
      draw,actor.appearance.skis||skiLime,textured,actor.appearance.sponsor,actor.appearance.skiAccent);
  }
  const shade=actor.rank===1?['#ab6d1e','#e5b54c','#ffe596']:actor.rank===2?
    ['#647c90','#afc1cc','#edf5fc']:['#804726','#bc7748','#efb481'];
  const rings=[[-.075,.070],[-.042,.070],[-.027,.044],[.049,.024],[.079,.038],[.105,.070],[.155,.101],[.210,.110],[.219,.110],[.219,.089],[.154,.059]];
  const [cupX,cupY,cupZ]=grip;
  const ring=([y,r],angle)=>[cupX+r*Math.cos(angle),cupY+y,cupZ+r*Math.sin(angle)];
  for(let i=1;i<rings.length;i++) for(let j=0;j<12;j++) {
    const a=j*Math.PI/6,b=(j+1)*Math.PI/6;
    draw([ring(rings[i-1],a),ring(rings[i-1],b),ring(rings[i],b),ring(rings[i],a)],shade[j%6<2?0:j%6<4?1:2]);
  }
  for(const hand of [-1,1]) for(let i=0;i<8;i++) {
    const edge=(j,w)=>{
      const t=j*Math.PI/8;
      return [cupX,cupY+.141+Math.cos(t)*(.054+w),cupZ+hand*(.082+Math.sin(t)*(.066+w))];
    };
    draw([edge(i,-.007),edge(i+1,-.007),edge(i+1,.007),edge(i,.007)],shade[1]);
  }
  if(!actor.cheque) return;
  const height=actor.podiumSpot===0?.94:.35;
  const [x,y,z]=world([.386,height,0]),axis=[-1,0],width=Math.min(.98,1.03*resultsVenue().prop);
  for(const offset of [-.27,.27]) box(x+offset*width-.014,y-height,z+.014,.028,height-.11,.03,'#667f91',geometry);
  eventPanel([x,y,z],axis,width,.30,'#182d4a',geometry);
  eventPanel([x,y,z-.009],axis,width-.035,.27,'#f0f7f7',geometry);
  eventPanel([x,y+.106,z-.014],axis,width-.035,.058,'#2b6a85',geometry);
  compactLabel('NAGRODA',x,y+.121,z-.02,axis,width-.09,.007,'#f0f7f7',geometry);
  compactLabel(actor.cheque,x,y+.023,z-.023,axis,width-.09,.017,'#123f54',geometry);
}
function poseRotation({angle,roll},yaw) {
  const ca=Math.cos(angle),sa=Math.sin(angle),cr=Math.cos(roll),sr=Math.sin(roll);
  const ch=Math.cos(yaw),sh=Math.sin(yaw);
  return ([x,y,z],out=[0,0,0])=>{
    const up=y*cr-z*sr;
    const ahead=x*ca-up*sa,side=y*sr+z*cr;
    out[0]=ahead*ch-side*sh;out[1]=x*sa+up*ca;out[2]=ahead*sh+side*ch;
    return out;
  };
}
const skiStance=pose=>.27+Math.abs(pose.spread)*.40+(pose.stanceGain||0);
// Segment lengths in metres, from the GLB's rest joints in build-athlete.py.
const athleteSegments={thigh:.383674,shin:.387344,arm:.302830,forearm:.264133};
const legReach=athleteSegments.thigh+athleteSegments.shin-.002;
const hipJoint=(pelvis,side)=>[pelvis[0],pelvis[1],pelvis[2]+side*.143];
function reachablePelvis(pose,legs) {
  const pelvis=pose.hip.slice();
  if(pose.motion>0) {
    // In the air the pelvis travels around the bindings as the athlete leans forward.
    // A straight blend between the launch and glide targets would fold both knees midway.
    const [left,right]=legs;
    const dx=pelvis[0]-(left.ankle[0]+right.ankle[0])*.5;
    const dy=pelvis[1]-(left.ankle[1]+right.ankle[1])*.5;
    const radius=Math.max(.01,Math.hypot(dx,dy));
    const extension=Math.max(0,.758/radius-1)*smooth(.04,.34,pose.motion);
    pelvis[0]+=dx*extension;
    pelvis[1]+=dy*extension;
  }
  // Both bindings constrain one pelvis. Revisit each constraint after the other ski moves it.
  for(let pass=0;pass<3;pass++) for(const {side,ankle} of legs) {
    const delta=subtract(ankle,hipJoint(pelvis,side));
    const reach=Math.hypot(...delta);
    if(reach<=legReach) continue;
    const correction=1-legReach/reach;
    for(let i=0;i<3;i++) pelvis[i]+=delta[i]*correction;
  }
  return pelvis;
}
function bendJoint(root,end,upper,lower,pole) {
  const delta=subtract(end,root),reach=Math.hypot(...delta);
  const axis=reach>1e-6?delta.map(n=>n/reach):[0,-1,0];
  const distance=clamp(reach,Math.abs(upper-lower)+.001,upper+lower-.001);
  const along=(upper**2-lower**2+distance**2)/(2*distance);
  const radius=Math.sqrt(Math.max(0,upper**2-along**2));
  const projection=dot(pole,axis);
  let bend=pole.map((n,i)=>n-axis[i]*projection);
  if(Math.hypot(...bend)<1e-5) bend=cross(axis,Math.abs(axis[2])<.8?[0,0,1]:[0,1,0]);
  bend=normalize(bend);
  return root.map((n,i)=>n+axis[i]*along+bend[i]*radius);
}
function athleteKnee(hip,ankle,guide) {
  const axis=normalize(subtract(ankle,hip));
  // Keep the knee bending forward relative to the leg, including when the body pitches over the skis.
  const forward=normalize([-axis[1],axis[0],0]);
  const lateral=cross(axis,forward);
  const splay=clamp(dot(subtract(guide,hip),lateral)*3.6,-.42,.42);
  return bendJoint(hip,ankle,athleteSegments.thigh,athleteSegments.shin,
    forward.map((n,i)=>n+lateral[i]*splay));
}
function exitPose(actor) {
  const age=actor.releaseAge,phase=actor.gait/walkCycleDistance,amount=actor.gaitAmount;
  if(age<0) {
    const down=fallPoses[actor.fallKind]??poses.fall;
    const brace=blendPose(down,poses.support,smooth(-1.36,-.65,age));
    const stand=smooth(-.79,0,age);
    const roll=actor.fallKind==='sideways'?.90:actor.fallKind==='backward'?.18:.23;
    return {...blendPose(brace,poses.upright,stand),angle:actor.fallKind?
      Math.atan(slope(terrain,actor.x))*(1-stand):0,
      roll:actor.fallKind?(actor.fallSide??1)*roll*(1-smooth(-1.36,-.60,age)):0};
  }
  const [hipSway,oldBob,chestSway,twist,walkCycle,lean]=matchedWalk(actor,phase);
  const p=phase*Math.PI*2;
  const stride=amount*smooth(0,.22,phase)*(1-actor.atStage);
  const bob=mix(oldBob,-.014*Math.cos(2*p-.48),stride);
  const rollWeight=.032*Math.sin(p+.08)*stride;
  const reach=actor.fallKind?0:smooth(.19,.74,age)*(1-smooth(2.07,2.69,age));
  const weight=actor.fallKind?0:smooth(.18,.67,age)*(1-smooth(1.11,1.51,age))-smooth(1.13,1.61,age)*(1-smooth(1.96,2.35,age));
  const pose=blendPose(blendPose(poses.upright,poses.unclip,reach),poses.carry,actor.fallKind?0:smooth(2.47,2.93,age));
  const tired=actor.distance<activeHill.k?smooth(2.66,3.54,age)*(1-smooth(5.1,6.6,age)):0;
  const breath=.009*Math.sin(age*3.1)*(1-reach)-.029*Math.sin(Math.PI*clamp(age/.48,0,1));
  pose.hip[1]+=bob;
  pose.hip[1]=mix(pose.hip[1],.849+bob,stride);
  pose.hip[0]=mix(pose.hip[0],.007+.009*Math.sin(p*2-.45),stride);
  pose.hip[2]=mix(hipSway,rollWeight,stride)+.093*weight;
  pose.shoulder[1]+=bob+breath-.024*tired;
  pose.shoulder[0]+=lean;
  pose.head[0]+=.074*tired+lean;
  pose.head[1]+=bob+breath-.068*tired;
  pose.shoulder[2]=chestSway-.023*actor.gaitAmount+.026*weight;
  pose.head[2]=pose.shoulder[2]-.052*weight;
  pose.shoulder[0]=mix(pose.shoulder[0],.096+.012*Math.sin(2*p-.8)+.018*Math.sin(age*1.13),stride);
  pose.head[0]=mix(pose.head[0],.138+.009*Math.sin(2*p-1.18)+.017*Math.sin(age*1.13-.19),stride);
  pose.shoulder[1]=mix(pose.shoulder[1],1.406+.82*bob+.006*Math.sin(age*2.35),stride);
  pose.head[1]=mix(pose.head[1],1.62+.58*bob+.006*Math.sin(age*2.35-.3),stride);
  pose.shoulder[2]+=stride*(.017*Math.sin(p-.36)-.011);
  pose.head[2]+=stride*.012*Math.sin(p-.63);
  return {...pose,angle:0,walkCycle,
    headTurn:stride*(.095*Math.sin(age*1.22)+.04*Math.sin(p-.65))+mix(actor.lookTurn*amount-.34*weight+.14*actor.gateNear,-.64,actor.finishGreeting||0),
    smile:actor.finishGreeting||0,
    torsoTurn:mix(twist,.143*Math.cos(p-.34),stride)+.34*actor.lookTurn*amount-.18*weight};
}
// Sample the known footstep path on both sides of heel strike. Only filter
// the body: planted boots stay in world space, even at a low render rate.
function smoothWalkBody(actor,pose,feet) {
  const weight=actor.gaitAmount*(1-actor.atStage)*smooth(walkStart,walkStart+.65,actor.releaseAge);
  if(!weight)return;
  const hip=pose.hip.slice(),shoulder=pose.shoulder.slice(),head=pose.head.slice();
  for(const dt of [-.10,-.05,.05,.10]) {
    const sample=exitActor(actor,actor.walkPath,actor.exitAge+dt);
    const body=exitPose(sample);
    const legs=[-1,1].map(side=>({side,ankle:walkFoot(sample,side).ankle}));
    const root=reachablePelvis(body,legs);
    const outer=Math.abs(dt)>.075;
    for(let i=0;i<3;i++){
      const delta=root[i]-body.hip[i];
      hip[i]+=(root[i]-pose.hip[i])*(outer?.10:.235);
      shoulder[i]+=(body.shoulder[i]+delta-pose.shoulder[i])*(outer?.012:.215);
      head[i]+=(body.head[i]+delta-pose.head[i])*(outer?.064:.24);
    }
  }
  // Soften the reach limit before either leg reaches full extension.
  for(const {side,ankle} of feet) {
    const root=hipJoint(hip,side);
    const cap=ankle[1]+Math.sqrt(Math.max(.01,(legReach-.004)**2-(root[0]-ankle[0])**2-(root[2]-ankle[2])**2));
    hip[1]-=Math.log1p(Math.exp(65*(hip[1]-cap)))/65;
  }
  pose.hip=between(pose.hip,hip,weight);
  pose.shoulder=between(pose.shoulder,shoulder,weight);
  pose.head=between(pose.head,head,weight);
}
function exitArm(actor,pose,side) {
  const age=actor.releaseAge,turn=pose.torsoTurn||0,shoulder=pose.shoulder;
  const upper=[shoulder[0]-side*.192*Math.sin(turn),shoulder[1]-.025,shoulder[2]+side*.192*Math.cos(turn)];
  const left=side<0;
  const reach=left?smooth(.27,.75,age):smooth(1.12,1.63,age);
  const free=[.12, .95,side*.42];
  let target=between(free,[.28,.45,side*.42],smooth(.23,.71,age));
  target=between(target,[-.11,.118,side*.314],reach);
  target=between(target,[.35,1.15,side*.305],smooth(2.05,2.62,age));
  target=between(target,[.36,1.14,left?.055:.165],smooth(2.58,2.88,age));
  const phase=actor.gait/walkCycleDistance*Math.PI*2;
  const w=actor.gaitAmount*(1-actor.atStage);
  const swing=Math.cos(phase-.39);
  const carry=left?[.068+.212*pose.walkCycle,.973+.04*pose.walkCycle**2,-.304]:
    [.113-.036*pose.walkCycle,1.012+.019*pose.walkCycle,.364-.045*actor.gateNear];
  const relaxed=left?[.077+(.242+.026*Math.sin(age*1.32))*swing, .907+.052*swing*swing+.027*swing,-.256-.021*Math.cos(phase-.72)]:
    [.135-.06*Math.cos(phase-.6),.982+.016*Math.sin(2*phase-.84),.349-.045*actor.gateNear+.013*Math.sin(phase-.62)];
  target=between(target,between(carry,relaxed,w),smooth(2.81,3.55,age));
  const wave=left&&actor.crowdRecord&&actor.landing!=='Upadek'?smooth(3.43,4.14,age)*(1-smooth(5.65,6.42,age)):0;
  if(wave)target=between(target,[.16,1.87,-.47+.112*Math.sin(8*age)],wave);
  if(age<0)target=[pose.hand[0],pose.hand[1],side*pose.hand[2]];
  if(left&&actor.finishGreeting)target=between(target,[.144,1.56,-.625],actor.finishGreeting);
  const delta=subtract(target,upper),reachLength=Math.hypot(...delta);
  const length=clamp(reachLength,.11,athleteSegments.arm+athleteSegments.forearm-.003);
  const wrist=upper.map((v,i)=>v+delta[i]*length/Math.max(1e-6,reachLength));
  const elbow=bendJoint(upper,wrist,athleteSegments.arm,athleteSegments.forearm,[-.25,-.11,side*(.21+.32*wave)]);
  return [upper,elbow,wrist];
}
// Keep each ski rigid as it rolls about its long axis and transfers into the right glove.
function carriedSki(actor,arms,side) {
  const age=actor.releaseAge;
  if(age<=2.05)return null;
  const grips=arms.map(([,elbow,wrist])=>{
    const axis=normalize(subtract(wrist,elbow));
    return wrist.map((v,i)=>v+.047*axis[i]);
  });
  const lift=smooth(2.05,2.3,age),pair=smooth(2.63,2.94,age);
  const grip=side<0?between(grips[0],grips[1],pair):grips[1];
  const anchor=binding[0]+.04;
  const centre=between([anchor,.03,side*.27],grip,lift);
  centre[2]+=side*.031*pair;
  const rock=(.053*Math.sin(2*Math.PI*actor.gait/walkCycleDistance-.96)+.018*Math.sin(age*1.28))*actor.gaitAmount;
  const carry=mix(1.37,.57+rock,smooth(3.19,3.94,age));
  const pitch=Math.min(mix(mix(carry,.13,actor.gateNear),1.46,actor.atStage),
    Math.asin(clamp((centre[1]-.063)/.943,0,1)));
  const yaw=turnDelta(actor.yaw,Math.PI/2)*actor.gateNear*lift;
  const roll=side*Math.PI*.5*smooth(2.33,2.69,age);
  const cr=Math.cos(roll),sr=Math.sin(roll),cp=Math.cos(pitch),sp=Math.sin(pitch),cy=Math.cos(yaw),sy=Math.sin(yaw);
  return (x,y,z)=>{
    const up=(y-.03)*cr-z*sr,across=(y-.03)*sr+z*cr;
    const run=(x-anchor)*cp-up*sp;
    return [centre[0]+run*cy-across*sy,centre[1]+(x-anchor)*sp+up*cp,centre[2]+run*sy+across*cy];
  };
}
// The same GLB and IK as the racing jumper. A flat paddock needs neither terrain
// queries nor ski contact, binding simulation or a new walking path per frame.
function finishSkier(actor,action,time,seed=0,still=false) {
  const outfit=actor.appearance,phase=seed*2.39996,yaw=actor.yaw??0;
  const t=(still?0:time)+phase;
  const walk=action==='walk'&&!still?clamp(actor.walkWeight??1,0,1):0;
  const stride=1.04,cycle=walk?(((actor.walkDistance??time*1.15)/stride+seed*.5)%1+1)%1:0;
  const [hipShift,bob,chestShift,twist]=walkSample(cycle,walk);
  const breath=Math.sin(t*(2.27+.11*(seed%4)));
  const weight=.031*Math.sin(t*.92)*(1-walk);
  const nervous=action==='nervous',interview=action==='interview';
  const sidelong=Math.sin(t*.83+.41*Math.sin(t*1.43));
  const glance=interview?-.54+.082*sidelong:nervous?.57*Math.tanh(2*sidelong):action==='watch'?.21*sidelong:.34*sidelong;
  const lean=interview?.024+.013*Math.sin(t*4.7):nervous?.049+.014*Math.sin(t*3.1):.02*walk;
  const age=still?1:actor.actionAge??t;
  const gesture=smooth(0,.42,age);
  const smile=action==='cheer'||action==='greet'?gesture:interview?.35:0;
  const turn=twist+.22*glance;
  const feet=[-1,1].map(side=>{
    // During support foot speed exactly cancels the centre's translation.
    const u=(cycle+(side>0?.5:0)+1)%1;
    const free=clamp((u-.56)/.44,0,1);
    const lift=.085*Math.sin(Math.PI*free)**2*walk;
    const x=(.28-u+smooth(0,1,free))*stride*walk;
    return {side,ankle:[x+side*.055*(1-walk),.118+lift,side*(.164-.05*walk)]};
  });
  const warmup=actor.gateWarmup;
  const squat=warmup==='squat'?smooth(.12,.87,.5+.5*Math.sin(t*1.52))*.19:0;
  const hip=[-.025*(1-walk)-.42*squat,.875+bob-.042*walk-squat,hipShift+weight];
  // Lower the pelvis before a long heel strike to avoid locking a knee.
  for(const {side,ankle} of feet) {
    const [dx,,dz]=subtract(hipJoint(hip,side),ankle);
    hip[1]=Math.min(hip[1],ankle[1]+Math.sqrt(legReach**2-dx*dx-dz*dz)-.012*walk);
  }
  const shoulder=[hip[0]+.025+lean+squat*.84,hip[1]+.555+breath*.007,chestShift+weight*.69];
  const nod=interview?.015*Math.sin(t*6.2):nervous?.03*(1-sidelong):0;
  const head=[shoulder[0]+.04+nod,shoulder[1]+.205-.38*nod,shoulder[2]];
  const base=[shoulder[0]+.025,shoulder[1],shoulder[2]];
  const joints={torso:[hip,shoulder],head:[base,head],neck:[shoulder,between(base,head,.64)]};
  const adjust=action==='gear';
  // Slide goggles up, lift the shell clear of the head, carry it at the hip,
  // then retrace the same reach. Clocks are staggered between competitors.
  const gear=adjust?(still?4:6.5-Math.abs(6.5-((age%13+13)%13))):0;
  const hold=smooth(.3,1,gear),visor=interview?1:smooth(1,1.43,gear);
  const lift=smooth(1.62,2.13,gear),away=smooth(2,2.7,gear),lower=smooth(2.62,3.54,gear);
  const rig={origin:[actor.x,actor.y,actor.z],yaw,roll:0,angle:0,joints,
    headTurn:glance*(1-hold),torsoTurn:turn,breath:.5+.5*breath,smile,
    fabricPhase:t,fabricLoad:0,visorLift:visor,shellCarry:lift,skiContacts:[]};
  const carry=action==='walk'&&!actor.uprightSkis;
  const skiSide=warmup?-1:1;
  for(const {side,ankle} of feet) {
    const tag=side<0?'L':'R',root=hipJoint(hip,side);
    const knee=athleteKnee(root,ankle,[.10,.5,side*.15]);
    joints['thigh'+tag]=[root,knee];
    joints['shin'+tag]=[knee,ankle];
    joints['boot'+tag]=[ankle,[ankle[0]+.237,ankle[1],ankle[2]]];
    const arm=[shoulder[0]-side*.196*Math.sin(turn),shoulder[1]-.025,shoulder[2]+side*.196*Math.cos(turn)];
    const wave=Math.sin(t*6.4);
    let goal=[.062-.19*walk*Math.cos(cycle*2*Math.PI),.889+.035*walk,-.29];
    let pole=[-.18,-.22,-.28];
    if(side===skiSide) {
      goal=carry?[.29,shoulder[1]+.022,.226]:[.22,1.036+.012*breath,side*.34];
      pole=[-.04,-.26,side*.24];
    } else if(warmup) {
      goal=[.062,.889,side*.29];
      pole=[-.18,-.22,side*.28];
    }
    if(warmup==='squat') {
      goal=[.17+.55*squat,.85-.78*squat,side*.33];
    } else if(warmup==='stretch') {
      const loosen=smooth(.2,.8,.5+.5*Math.sin(t*1.4+side*.7));
      goal=between([.067,.89,side*.29],[.19,1.37,side*.60],loosen);
    } else if(warmup==='goggles') {
      const check=smooth(.48,.91,.5+.5*Math.sin(t*.92));
      goal=between(goal,[head[0]+.09,head[1]-.051,side*.17],check);
      pole=[.09,-.18,side*.32];
    } else if(side<0&&adjust) {
      const touch=[head[0]+.06+.137*away,head[1]-.032+.046*visor+.216*lift,-.164-.345*away];
      goal=between(goal,between(touch,[.16,.94,-.49],lower),hold);
      goal[0]+=.16*Math.sin(hold*Math.PI);
      pole=[.09,-.18,-.32];
    } else if(side<0&&(action==='cheer'||action==='greet')) {
      goal=between(goal,action==='cheer'?[.106,1.863+.071*wave,-.388]:
        [.46,1.525+.042*wave,-.241],gesture);
      pole=[-.11,-.17,-.37];
    } else if(side<0&&(nervous||interview)) {
      const move=interview?.5+.5*Math.sin(t*3):smooth(.18,.83,sidelong);
      goal=between(goal,interview?[.38,1.16+.065*wave,-.19]:[.192,1.527,-.109],move);
      goal[0]+=.11*Math.sin(move*Math.PI);
    }
    const delta=subtract(goal,arm),distance=Math.hypot(...delta);
    const wrist=between(arm,goal,clamp(distance,.11,athleteSegments.arm+athleteSegments.forearm-.003)/distance);
    const elbow=bendJoint(arm,wrist,athleteSegments.arm,athleteSegments.forearm,pole);
    const grip=wrist.map((v,i)=>v+.085*(v-elbow[i])/athleteSegments.forearm);
    joints['arm'+tag]=[arm,elbow];
    joints['forearm'+tag]=[elbow,wrist];
    joints['hand'+tag]=[wrist,grip];
  }
  // Draw only the paired laminates and sidewalls. Preserve each athlete's
  // ski profile, tip curvature, topsheet graphics and accent colour.
  const faces=[],sections=equipmentSections(outfit.skiModel);
  const rack=warmup&&warmup!=='watch'&&!actor.uprightSkis;
  const grip=rack?[.03,1.03,skiSide*.22]:between(...joints[skiSide<0?'handL':'handR'],.52);
  const anchor=carry?.53:sections[0].x+grip[1]-.015;
  const pitch=rack?1.49:carry?-.085+.023*Math.sin(cycle*2*Math.PI):1.51+.024*breath;
  const cs=Math.cos(pitch),sn=Math.sin(pitch),cy=Math.cos(yaw),sy=Math.sin(yaw);
  for(const side of [-1,1]) {
    let last,previous;
    for(const i of [0,2,4,7,9,11,13,15,16]) {
      const section=sections[i];
      const ring=[0,1,4,5].map(k=>{
        const [x,y,z]=section.section[k],run=x-anchor,up=-side*z;
        const ahead=grip[0]+run*cs-up*sn;
        const across=grip[2]+side*(y-.009)+(rack?skiSide*(.32+run*.17):0);
        return [actor.x+ahead*cy-across*sy,actor.y+grip[1]+run*sn+up*cs,actor.z+ahead*sy+across*cy];
      });
      if(last) {
        const accent=outfit.skiAccent;
        const top=accent&&(i<=2||i>=13||i===9)?accent:outfit.skis||skiLime;
        face([last[2],ring[2],ring[3],last[3]],top,faces,accent?9:7,null,0,
          [previous.uv[4],section.uv[4],section.uv[5],previous.uv[5]]);
        for(const k of [1,3]) {
          const n=(k+1)%4;
          face([last[k],ring[k],ring[n],last[n]],'#293644',faces,5);
        }
      }
      last=ring;
      previous=section;
    }
  }
  return {rig,faces};
}
// Render passes own separate scratch meshes. A replay on the video board must
// never move the main skiers' vertices. Snapshot and podium callers stay independent.
const sceneSkis=[];
function skiMesh(cache,index,sections,paint,accent,sponsor) {
  const mesh=cache[index];
  if(mesh&&mesh.sections===sections&&mesh.paint===paint&&mesh.accent===accent&&
    mesh.mark===sponsor?.mark&&mesh.color===sponsor?.color)return mesh;
  const vertices=[],faces=[];
  drawSkiBody(sections,(x,y,z)=>{
    const point=[0,0,0];
    vertices.push({x,y,z,point});
    return point;
  },(list,color,material=0,uv=null)=>face(list,color,faces,material,null,0,uv),paint,true,sponsor,accent);
  return cache[index]={sections,paint,accent,mark:sponsor?.mark,color:sponsor?.color,vertices,faces};
}
function looseFallSki(actor,side) {
  const profile=fallProfiles[actor.fallKind];
  if(!profile||actor.landing!=='Upadek')return null;
  const age=actor.tick-actor.outStart,direction=actor.fallSide??1;
  const release=profile.release[side===direction?0:1];
  if(age<release)return null;
  const source=fallSlide(actor,release);
  const speed=(actor.touchdownVx??actor.touchdownSpeed??0)*.64;
  const friction=8.9+(side===direction?0:1.75);
  const time=age-release,elapsed=Math.min(time,speed/friction);
  const x=Math.min(runoutEnd-1.6,source.x+.03+speed*elapsed-.5*friction*elapsed**2);
  const z=clamp(source.z+side*(.29+profile.spread*(1-Math.exp(-elapsed*2.35))),
    -landingWidth(x)+.65,landingWidth(x)-.65);
  const lift=.30*Math.sin(Math.PI*clamp(time/.34,0,1));
  const yaw=source.yaw+side*(.22+.73*smooth(0,.84,time));
  const spin=side*.80*Math.sin(Math.PI*clamp(time/.53,0,1));
  const cos=Math.cos(yaw),sin=Math.sin(yaw),up=Math.cos(spin),edge=Math.sin(spin);
  const blend=smooth(release,release+.19,age);
  return {blend,point:(u,v,w)=>{
    const across=w*up-v*edge;
    const px=x+(u-binding[0])*cos-across*sin;
    return [px,terrain(px)+lift+v*up+w*edge+.022,z+(u-binding[0])*sin+across*cos];
  }};
}
function skier(actor=s,rig=null,skiTips=null,cache=null,firstPerson=false) {
  const geometry=[];
  const outfit=actor.appearance||(replay?recording.athlete:draftOutfit||currentJumper());
  const pose={...jumperPose(actor,outfit.technique)};
  // Change torso proportions without scaling skis, boots, or the limbs solved by IK.
  const build=outfit.faceId??0;
  const length=[0,.036,-.034,.018][build%4],breadth=.192+[0,.008,-.009,.013][Math.floor(build/4)];
  if(length&&!actor.ceremony&&actor.exitAge===undefined){
    const shift=pose.shoulder.map((v,i)=>(v-pose.hip[i])*length);
    for(const key of ['shoulder','head','hand','elbow'])pose[key]=pose[key].map((v,i)=>v+shift[i]);
  }
  const team=outfit.livery===teamAthlete.livery;
  const sections=equipmentSections(outfit.skiModel);
  const paint=outfit.skis||skiLime;
  const yaw=actor.yaw||0,sidePosition=actor.z||0,modelY=actor.y+(actor.brake||0)*.055;
  if(rig) {
    Object.assign(rig,{origin:[actor.x,modelY,sidePosition],roll:pose.roll,angle:pose.angle,yaw,
      breath:pose.breath??0,smile:actor.ceremony?1:(pose.smile??0),
      fabricPhase:actor.tick||0,fabricLoad:actor.state==='flight'?(pose.motion||0)*clamp(Math.hypot((actor.vx||0)+(actor.wind||0),actor.vy||0)/30,0,1.25):
        actor.state==='inrun'?clamp((actor.v||0)/36,0,.62):
        actor.state==='outrun'?clamp((actor.v||0)/42,0,.48)*(1-smooth(2.2,4.5,(actor.tick||0)-(actor.outStart??0))):
        actor.state==='waiting'?clamp(Math.hypot(actor.wind||0,actor.windSide||0)/10,0,.28):0,
      headTurn:pose.headTurn??pose.torsoTurn??0,torsoTurn:pose.torsoTurn||0,joints:{},skiContacts:[]});
  }
  const rotate=poseRotation(pose,yaw),verticalScale=Math.cos(pose.angle)*Math.cos(pose.roll);
  const world=p=>{const [x,y,z]=rotate(p);return [actor.x+x,modelY+y,sidePosition+z];};
  let hideEquipment=false;
  function localFace(pts,c,material=0,texcoords=null) {
    if(!hideEquipment) face(pts.map(world),c,geometry,material,null,0,texcoords);
  }
  function armPoint(point,side) {
    if(actor.ceremony) {
      if(side===actor.skiHand) return [point[0],point[1],point[2]*side];
      return point===pose.hand?[.25-.11*pose.cupLift,1.12+pose.cupLift,side*(.35+pose.cupSwing)]:
        [.06,1.17+.54*pose.cupLift,side*.37];
    }
    if(pose.gloves) {
      if(actor.stageDeck){
        const pull=.024*Math.sin(actor.tick*9);
        return point===pose.hand?[.31+side*.025,1.17+side*pull,side*.046]:[.042,1.035,side*.3];
      }
      const target=point===pose.hand?[.015+.028*side,.89+.015*Math.sin((actor.waited||0)*16)*side,.048*side]:[-.215,.875,.285*side];
      return [mix(point[0],target[0],pose.gloves),mix(point[1],target[1],pose.gloves),mix(point[2]*side,target[2],pose.gloves)];
    }
    if(side<0&&pose.checkGoggles) {
      const t=pose.checkGoggles,hand=point===pose.hand;
      const goal=hand?[pose.head[0]+.10,pose.head[1]-.062,-.164]:[pose.shoulder[0]+.18,pose.shoulder[1]-.125,-.40];
      return [mix(point[0],goal[0],t)+.19*Math.sin(Math.PI*t),mix(point[1],goal[1],t),mix(-point[2],goal[2],t)];
    }
    const twist=point[2]*side*Math.sin(pose.torsoTurn||0);
    if(pose.bank) {
      const sway=pose.bank;
      return [point[0]-twist,point[1]-side*.031*sway,point[2]*side+sway*(point===pose.hand?.045:.085)];
    }
    if(pose.armCounter||pose.armFlutter) {
      const isHand=point===pose.hand;
      const amount=(pose.armCounter||0)*(isHand?1:.52);
      const fl=pose.armFlutter||0,t=pose.age||0;
      const catchY=fl*(isHand?.028:.011)*Math.sin(t*7.6+side*1.35);
      const catchZ=fl*(isHand?.022:.008)*Math.cos(t*6.1-side*.9);
      return [point[0]-twist+.018*side*amount,point[1]+.052*side*amount+catchY,point[2]*side-.042*amount+side*catchZ];
    }
    if(side>0&&pose.fistPump) {
      const f=pose.fistPump,hand=point===pose.hand;
      const [sx,sy]=pose.shoulder;
      const goal=hand?[sx+.26,sy+.04+.035*Math.sin((actor.tick||0)*11),.28]:[sx+.08,sy-.14,.33];
      return [mix(point[0]-twist,goal[0],f),mix(point[1],goal[1],f),mix(point[2]*side,goal[2],f)];
    }
    if(side>0&&pose.frustration) {
      const f=pose.frustration,hand=point===pose.hand;
      const swing=Math.sin(((actor.tick||0)-(actor.outStart||0)-.82)*9.2);
      return [point[0]-twist+f*(hand?.12:.05)*swing,point[1]+f*(hand?.06:.02),point[2]*side+f*(hand?.11:.04)];
    }
    if(pose.recovery) {
      const reach=pose.recovery*side;
      return [point[0]-twist+.095*reach,point[1]+(point===pose.hand?.23:.12)*reach,side*point[2]];
    }
    return [point[0]-twist,point[1],point[2]*side];
  }
  function limb(p,q,r,c,d,widthScale=1,sides=8,material=5) {
    const axis=normalize(subtract(q,p)), side=normalize(cross(axis,[0,0,1])), fwd=normalize(cross(side,axis));
    const rings=[[-.17,.12],[.02,.83],[.29,1],[.69,.8],[1,.64],[1.10,.09]].map(([t,scale])=>{
      return Array.from({length:sides},(_,i)=>{
        const angle=i*Math.PI*2/sides;
        const radial=side.map((v,k)=>v*Math.cos(angle)+fwd[k]*Math.sin(angle)*widthScale);
        const normal=normalize(side.map((v,k)=>v*Math.cos(angle)+fwd[k]*Math.sin(angle)/widthScale+axis[k]*(t<.02?-.78:t>=1?.69:0)));
        return {p:world(p.map((v,k)=>mix(v,q[k],t)+r*scale*radial[k])),n:rotate(normal)};
      });
    });
    for(let row=0;row<rings.length-1;row++) for(let i=0;i<sides;i++) {
      const j=(i+1)%sides, v=[rings[row][i],rings[row][j],rings[row+1][j],rings[row+1][i]];
      const outward=dot(cross(subtract(v[1].p,v[0].p),subtract(v[2].p,v[0].p)),v[0].n)>0;
      face(v.map(x=>x.p),i===2||i===3?d:c,geometry,material,v.map(x=>outward?x.n:x.n.map(k=>-k)));
    }
  }
  const [noseBend,tailBend]=skiDeflection(actor);
  const frontLoad=actor.state==='outrun'&&actor.landing==='Telemark'?.26*smooth(0,.24,Math.abs(pose.stride))*Math.sign(pose.stride||1):0;
  const legs=[];
  let walkingFeet,exitArms;
  if(actor.exitAge!==undefined){
    walkingFeet=[-1,1].map(side=>{
      const foot=walkFoot(actor,side),fixed=[binding[0]+side*pose.stride,binding[1],side*skiStance(pose)];
      return {...foot,side,ankle:between(fixed,foot.ankle,foot.loose)};
    });
    const pelvis=reachablePelvis(pose,walkingFeet),delta=subtract(pelvis,pose.hip);
    pose.hip=pelvis;
    for(const joint of [pose.shoulder,pose.head])for(let i=0;i<3;i++)joint[i]+=delta[i];
    smoothWalkBody(actor,pose,walkingFeet);
    if(!actor.fallKind)exitArms=[-1,1].map(side=>exitArm(actor,pose,side));
  }
  const onInrun=(!actor.outfitPreview||actor.previewPhase==='inrun')&&!actor.ceremony&&!actor.stageDeck&&
    (actor.outfitPreview||actor.state==='ready'||actor.state==='waiting'||actor.state==='inrun');
  const leavingInrun=actor.state==='flight'&&!actor.outfitPreview
    ?1-smooth(0,.15,actor.tick-(actor.flightStart??actor.lipTime??-Infinity)):0;
  const inrunContact=onInrun?1:leavingInrun;
  const rampHere=inrunContact?ramp(actor.x):0;
  for(const side of [-1,1]) {
    hideEquipment=!!actor.ceremony||actor.stageDeck;
    const offset=side*pose.stride, stance=actor.ceremony?.142:skiStance(pose);
    const {motion=0,gust=0,age=0,wobble=1,skiAsym=0}=pose;
    const correction=(.64*Math.sin(age*3.8+side*.8)+.25*Math.sin(age*5.2-side*.46))*wobble;
    const balance=Math.sin(age*2.95-side*1.09)*wobble;
    const crosswind=actor.windSide||0;
    const exposed=Math.max(0,side*crosswind);
    const asymLead=Math.max(0,side*skiAsym);
    const yaw=side*pose.spread+radians(motion*(correction*.78+side*gust*.52+crosswind*.28+skiAsym*(2.4+2.6*asymLead)));
    const pitch=radians(motion*(balance*.62+gust*.38+exposed*.37*Math.sin(age*3.2+side*.8)+side*skiAsym*2.5));
    const edge=radians(motion*(side*5.6+correction*.93+skiAsym*3.2))+(pose.edge||0)*(pose.balanceSide||side);
    const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),ce=Math.cos(edge),se=Math.sin(edge);
    const detached=looseFallSki(actor,side);
    const carried=!detached&&exitArms&&carriedSki(actor,exitArms,side);
    const ground=[0,0,0];
    const conform=actor.outfitPreview&&actor.previewPhase==='standing'||
      (actor.exitAge===undefined&&(actor.state==='outrun'||actor.state==='result')&&actor.landing!=='Upadek');
    const contactWeight=conform?(actor.outfitPreview?1:smooth(0,.07,actor.tick-actor.outStart)):0;
    const pressure=1+side*frontLoad+motion*side*clamp((crosswind-(actor.vz||0))*.15,-.26,.26);
    function skiPoint(x,y,z,position=[0,0,0]) {
      if(carried)return carried(x,y,z);
      const length=x-binding[0], up=(y-.045)*ce-z*se;
      const width=(y-.045)*se+z*ce;
      const run=length*cp-up*sp;
      const tip=length>=0;
      const along=Math.abs(length)/Math.abs((tip?skiNose:skiTail)-binding[0]);
      const bend=(tip?noseBend:tailBend)*pressure*along*along*(3-along)*.5;
      position[0]=binding[0]+offset+run*cy-width*sy;
      position[1]=.045+length*sp+up*cp+bend;
      position[2]=side*stance+run*sy+width*cy;
      if(inrunContact) {
        // Follow the curved track under each ski section. Use the unflexed sole
        // as a reference so rocker and the flex at takeoff are preserved.
        ground[0]=position[0];ground[1]=.020;ground[2]=position[2];
        rotate(ground,ground);
        const x=actor.x+ground[0];
        const stripe=smooth(-.32,-.065,x/hillScale);
        const track=(mix(inrunTrackTop,takeoffStripeTop,stripe)+.002)*hillHeight;
        const height=ramp(x)-rampHere+track;
        // A displacement along the ski's local up axis also moves it along
        // the slope. Convert from vertical clearance to local displacement.
        const normalFactor=Math.max(.6,verticalScale+Math.sin(pose.angle)*Math.cos(pose.roll)*Math.cos(actor.yaw||0)*slope(ramp,x));
        position[1]+=(height-ground[1])/normalFactor*inrunContact;
      }
      if(contactWeight) {
        ground[0]=position[0];ground[1]=0;ground[2]=position[2];
        rotate(ground,ground);
        const correction=(terrain(actor.x+ground[0])-modelY-ground[1])/Math.max(.6,verticalScale);
        position[1]+=correction*contactWeight;
      }
      return position;
    }
    if(rig) {
      const [x,y,z]=world(skiPoint(binding[0]+.13,.020,0));
      const [tipX,,tipZ]=world(skiPoint(binding[0]+.53,.020,0));
      rig.skiContacts.push({x,y,z,angle:Math.atan2(tipZ-z,tipX-x)});
    }
    const skiWorld=(x,y,z)=>detached?between(world(skiPoint(x,y,z)),detached.point(x,y,z),detached.blend):
      world(skiPoint(x,y,z));
    if(skiTips) {
      skiTips.push(skiWorld(sections[0].x,.020,0),skiWorld(sections.at(-1).x,.020,0));
    }
    if(!hideEquipment&&cache&&rig) {
      // Share section corners across adjacent faces, preserving all bevels, UVs and decals.
      const body=skiMesh(cache,side<0?0:1,sections,paint,outfit.skiAccent,outfit.sponsor);
      for(const {x,y,z,point} of body.vertices) {
        if(detached) {
          const position=skiWorld(x,y,z);
          point[0]=position[0];point[1]=position[1];point[2]=position[2];
        } else {
          rotate(skiPoint(x,y,z,point),point);
          point[0]+=actor.x;point[1]+=modelY;point[2]+=sidePosition;
        }
      }
      geometry.push(...body.faces);
    } else if(!hideEquipment) {
      if(detached)drawSkiBody(sections,skiWorld,(pts,c,m,uv)=>face(pts,c,geometry,m,null,0,uv),
        paint,Boolean(rig),outfit.sponsor,outfit.skiAccent);
      else drawSkiBody(sections,skiPoint,localFace,paint,Boolean(rig),outfit.sponsor,outfit.skiAccent);
    }
    if(detached)hideEquipment=true;
    const heelLift=motion*(.060+.014*Math.sin(age*4.2+side*.7));
    const heelAngle=Math.atan2(heelLift,skiToe-binding[0]+.066);
    const heelCos=Math.cos(heelAngle),heelSin=Math.sin(heelAngle);
    const frontPin=skiToe-.014,pinHeight=.058;
    function bootPoint(x,y,z) {
      // The forefoot stays on the ski while the sole flexes around its front support.
      return skiPoint(frontPin+(x-frontPin)*heelCos+(y-pinHeight)*heelSin,
        pinHeight-(x-frontPin)*heelSin+(y-pinHeight)*heelCos,z);
    }
    const walking=walkingFeet?.[(side+1)/2],loose=walking?.loose??0;
    const ankle=walking?.ankle??bootPoint(binding[0],binding[1],0);
    const fixedToe=walking?[skiToe+offset,binding[1],side*stance]:bootPoint(skiToe,binding[1],0);
    const toePoint=walking?between(fixedToe,walking.toe,loose):fixedToe;
    function plate(from,to,half,top,color) {
      const corners=[[from,-half],[to,-half],[to,half],[from,half]];
      const cap=corners.map(([x,z])=>skiPoint(x,top,z));
      localFace(cap,color,6);
      for(const [i,[x,z]] of corners.entries()) {
        const j=(i+1)%4;
        localFace([cap[i],cap[j],skiPoint(corners[j][0],.046,corners[j][1]),skiPoint(x,.046,z)],color,6);
      }
    }
    plate(frontPin-.037,frontPin+.046,.047,.058,outfit.bindingAccent??outfit.bindings??defaultAthlete.bindings);
    plate(binding[0]-.151,binding[0]-.078,.035,.054,outfit.bindings??defaultAthlete.bindings);
    // Hinged toe axle and retaining jaws rotate with the individual ski.
    if(!actor.ceremony) {
      const rim=(i,w)=>skiPoint(frontPin+.011*Math.sin(i*Math.PI/4),.072+.011*Math.cos(i*Math.PI/4),w);
      for(let i=0;i<8;i++)localFace([rim(i,-.049),rim(i+1,-.049),rim(i+1,.049),rim(i,.049)],i<3?'#dce9ec':'#5e7883',8);
      for(const sign of [-1,1]) {
        const jaw=(x,h)=>skiPoint(frontPin+x,h,sign*.044);
        localFace([jaw(-.028,.06),jaw(-.017,.087),jaw(.006,.09),jaw(.026,.06)],outfit.bindingAccent??'#243846',6);
      }
    }
    for(const z of [-.038,.038]) {
      const pin=(x,y)=>skiPoint(frontPin+x,y,z);
      localFace([pin(-.023,.059),pin(.023,.059),pin(.014,.078),pin(-.014,.078)],'#b7c9d4',8);
      const screw=(x,dz)=>skiPoint(frontPin+x,.059,z+dz);
      localFace([screw(.024,-.006),screw(.036,-.006),screw(.036,.006),screw(.024,.006)],'#3e505e',8);
    }
    const skiAnchor=skiPoint(binding[0]-.133,.058,side*.028);
    const shoeAnchor=bootPoint(binding[0]-.088,.080,side*.032);
    const parked=skiPoint(binding[0]-.067,.056,side*.028);
    const heelAnchor=shoeAnchor.map((value,i)=>mix(value,parked[i],loose));
    function cordSegment(from,to) {
      const width=.007;
      const along=normalize(subtract(to,from));
      const edge=normalize(cross(along,[0,0,1])).map(v=>v*width*.5);
      const across=normalize(cross(along,edge)).map(v=>v*width*.33);
      for(const axis of [edge,across]) {
        const shift=(point,sign)=>point.map((v,i)=>v+axis[i]*sign);
        localFace([shift(from,-1),shift(to,-1),shift(to,1),shift(from,1)],'#27363c',6);
      }
    }
    const cordMid=skiAnchor.map((value,i)=>mix(value,heelAnchor[i],.52));
    cordMid[1]-=.012*(1-smooth(.025,.061,heelLift))*(1-loose);
    cordSegment(skiAnchor,cordMid);
    cordSegment(cordMid,heelAnchor);
    hideEquipment=false;
    if(actor.ceremony||actor.stageDeck) {ankle[1]-=.041;toePoint[1]-=.041;}
    const guide=[pose.knee[0]+offset*.74,pose.knee[1]+Math.min(0,offset)*.23+motion*balance*.009+(walking?.lift||0)*.47,(pose.knee[2]+pose.spread*.17)*side];
    legs.push({side,ankle,toePoint,guide});
  }
  const hip=reachablePelvis(pose,legs);
  for(const {side,ankle,toePoint,guide} of legs) {
    const joint=hipJoint(hip,side);
    const knee=athleteKnee(joint,ankle,guide);
    if(rig) {
      const tag=side<0?'L':'R';
      rig.joints['thigh'+tag]=[joint,knee];
      rig.joints['shin'+tag]=[knee,ankle];
      rig.joints['boot'+tag]=[ankle,toePoint];
      continue;
    }
    const bootBase=[ankle[0]-.073,ankle[1]-.062,ankle[2]],bootFront=[toePoint[0]-.034,toePoint[1]-.065,toePoint[2]];
    const bootColor=outfit.boots&&outfit.boots!==defaultAthlete.boots?outfit.boots:null;
    limb(bootBase,bootFront,.050,bootColor??(team?'#e5e7e3':'#252e3a'),bootColor??(team?'#778692':'#526272'),1,8,6);
    limb(ankle,knee,.092,outfit.legs,team?outfit.suit:outfit.legs);limb(knee,joint,.116,outfit.legs,team?outfit.suit:outfit.legs);
  }
  const holdingEquipment=actor.ceremony||actor.exitAge!==undefined;
  const shift=holdingEquipment?[0,0,0]:subtract(hip,pose.hip);
  const move=point=>point.map((n,i)=>n+shift[i]);
  const shoulder=move(pose.shoulder),head=move(pose.head);
  function athleteArm(side) {
    const turn=pose.torsoTurn||0;
    const upper=[shoulder[0]-side*breadth*Math.sin(turn),shoulder[1]-.025-side*.026*(pose.bank||0),shoulder[2]+side*breadth*Math.cos(turn)];
    const guide=move(armPoint(pose.elbow,side)),target=move(armPoint(pose.hand,side));
    if(actor.ceremony&&side===actor.skiHand) return [upper,guide,target];
    const delta=subtract(target,upper),reach=Math.hypot(...delta);
    const distance=clamp(reach,.11,athleteSegments.arm+athleteSegments.forearm-.003);
    const wrist=upper.map((n,i)=>n+delta[i]*distance/Math.max(1e-6,reach));
    const elbow=bendJoint(upper,wrist,athleteSegments.arm,athleteSegments.forearm,subtract(guide,upper));
    return [upper,elbow,wrist];
  }
  const pitch=clamp((head[0]-shoulder[0])*1.42,-.15,.48);
  const headBase=[head[0]-.205*Math.sin(pitch),head[1]-.205*Math.cos(pitch),head[2]];
  const neckTop=headBase.map((coordinate,i)=>mix(coordinate,head[i],.635));
  const arms=exitArms??[athleteArm(-1),athleteArm(1)];
  if(actor.ceremony) {
    const [,elbow,wrist]=arms[actor.skiHand===1?0:1];
    const reach=normalize(subtract(wrist,elbow));
    const grip=wrist.map((value,i)=>value+.047*reach[i]);
    podiumEquipment(actor,grip,localFace,geometry,world,Boolean(rig));
  }
  if(rig) {
    rig.joints.torso=[hip,shoulder];
    rig.joints.head=[headBase,head];
    rig.joints.neck=[shoulder,neckTop];
    for(const side of [-1,1]) {
      const tag=side<0?'L':'R';
      const [upper,elbow,wrist]=arms[(side+1)/2];
      // Trail the glove outside the thigh when the skis open into a V.
      const direction=normalize(subtract(wrist,elbow));
      const trail=(pose.motion||0)*smooth(.13,.25,pose.spread);
      direction[2]=mix(direction[2],side*.19,trail);
      const grip=subtract(wrist,normalize(direction).map(n=>-n*.085));
      rig.joints['arm'+tag]=[upper,elbow];
      rig.joints['forearm'+tag]=[elbow,wrist];
      rig.joints['hand'+tag]=[wrist,grip];
    }
    return geometry;
  }
  limb(hip,shoulder,.167,team?outfit.legs:outfit.suit,outfit.suit,1.25,12);
  const chest=hip.map((v,i)=>mix(v,shoulder[i],.63));
  const tx=shoulder[0]-hip[0],ty=shoulder[1]-hip[1],len=Math.hypot(tx,ty);
  const bibNormal=actor.ceremony?[ty/len,-tx/len,0]:[-ty/len,tx/len,0];
  const badge=(p,z,depth=.169)=>[chest[0]+tx*p+bibNormal[0]*depth,chest[1]+ty*p+bibNormal[1]*depth,z];
  localFace([badge(-.25,-.12),badge(.29,-.12),badge(.29,.12),badge(-.25,.12)],outfit.yellowBib?'#f4ce34':'#f2eee4');
  const bib=String(outfit.bibNumber??(team?27:1)),pixel=.022;
  for(const [i,digit] of [...bib].entries()) {
    const glyph=digitMask(digit);
    for(let row=0;row<glyph.length;row++) for(let col=0;col<3;col++) {
      if(!(glyph[row]&(8>>col))) continue;
      const z=(i*4+col-(bib.length*4-1)/2)*pixel;
      const h=.182-.052*row;
      localFace([badge(h,z,.172),badge(h,z+pixel,.172),badge(h-.052,z+pixel,.172),badge(h-.052,z,.172)],'#313e47');
    }
  }
  for(const side of [-1,1]) {
    const [sh,elbow,end]=arms[(side+1)/2];
    limb(sh,elbow,.073,team?outfit.legs:outfit.suit,outfit.suit);limb(elbow,end,.052,team?outfit.legs:outfit.suit,team?outfit.legs:outfit.suit);
    limb(end,subtract(end,normalize(subtract(elbow,end)).map(v=>v*.095)),.042,outfit.gloves??'#283745',outfit.gloves??'#4c6372');
  }
  if(firstPerson)return geometry;
  const collar=shoulder.map((coordinate,i)=>mix(coordinate,neckTop[i],.19));
  limb(shoulder,collar,.077,'#31444c','#4b626c');
  limb(collar,neckTop,.061,'#cfaa91','#ae7f65');
  const nod=radians(-13)*(pose.motion??0),hn=Math.sin(nod),hc=Math.cos(nod);
  const helmet=(x,y)=>[head[0]+x*hc-y*hn,head[1]+x*hn+y*hc,head[2]];
  limb(helmet(-.119,.03),helmet(.159,.025),.133,outfit.helmet,outfit.helmet,1,12,4);
  const lensColor=outfit.goggles&&outfit.goggles!==defaultAthlete.goggles?outfit.goggles:null;
  limb(helmet(.029,-.008),helmet(.167,-.012),.074,team?'#194582':'#23445c',lensColor??(team?'#458bd8':'#5a879e'),1.68,12,4);
  return geometry;
}
const spraySamples=Array.from({length:32},(_,i)=>({
  delay:(i%8)*.014,back:1.8+3.2*((i*37)%23)/23,
  side:(i%2?1:-1)*(.6+1.9*((i*13)%19)/19),
  lift:1.35+2.3*((i*7)%29)/29,size:.025+.039*((i*19)%17)/17
}));
function snowSpray(actor,geometry,{age,impact,skid,fall}) {
  const braking=skid>.055;
  if(!impact&&!braking) return;
  if(impact&&!fall&&!braking) {
    for(const {x,y,z,size,opacity} of landingPowder(actor,age,impact,0)) {
      const radius=size*Math.sqrt(opacity)*.50;
      face([[x-radius,y,z-radius],[x+radius,y,z-radius],[x,y+radius,z]],'#edf5f9',geometry);
      face([[x+radius,y,z-radius],[x,y,z+radius],[x,y+radius,z]],'#d6e2ea',geometry);
    }
    return;
  }
  const strength=braking?skid:impact;
  const spread=braking?1+strength*.60:fall?2.35:actor.landing==='Telemark'?.56:1.22;
  const bladeYaw=braking?actor.yaw||0:actor.touchdownYaw||0;
  const cos=Math.cos(bladeYaw),sin=Math.sin(bladeYaw);
  for(const sample of spraySamples) {
    const life=(fall?.62:braking?.30:.28)+sample.size*5,t=braking?(actor.tick*.81+sample.delay*9.3)%life:age-sample.delay*(fall?1.9:1);
    if(t<=0||t>=life) continue;
    const fade=smooth(0,.065,t)*(1-smooth(life*.44,life,t));
    const size=sample.size*fade*strength*1.24;
    const edge=Math.sign(sample.side);
    const tail=-.39+(braking?0:edge*(actor.touchdownPose?.stride??0));
    const speed=actor.touchdownSpeed??actor.v;
    const x=(braking?actor.x:actor.touchdownX)+tail*cos-edge*.27*sin+
      (braking?-t*(actor.v*.47+sample.back):sample.delay*speed+t*(speed*.33-sample.back));
    const fan=braking?(actor.runout?.plow?edge:-Math.sign(bladeYaw)||edge)*strength*4.5:0;
    const z=(braking?actor.z:actor.touchdownZ)+tail*sin+edge*.27*cos+t*(sample.side*spread+fan);
    const y=terrain(x)+.045+Math.max(0,t*sample.lift*strength*(fall?.69:1)-4.8*t*t);
    const top=[x,y+size*1.9,z],left=[x-size,y,z-size],right=[x+size,y,z-size],back=[x,y,z+size];
    face([left,right,top],'#edf5f9',geometry);
    face([right,back,top],'#d6e2ea',geometry);
    face([back,left,top],'#e4eef5',geometry);
  }
}
let cameraReset=true,lastCameraActor=null,cameraSettling=0,shownFocal=0,shownCenterX=.5,shownCenterY=.46,panoramaRemaining=0,skySwap=null;
function setSkySwapVeil(value) {
  if(!stage?.style) return;
  if(value>.002) stage.style.setProperty?.('--sky-swap-veil',value.toFixed(3));
  else stage.style.removeProperty?.('--sky-swap-veil');
}
function aerialVantage(goalEye=eye,goalAim=aim,subject=[s.x,s.y+1.0,s.z||0]) {
  // Always extend along the ray from the jumper through the camera so the descent
  // moves in a dead-straight line onto the jumper without crossing sides or spinning 180°.
  const dx=goalEye[0]-subject[0],dz=goalEye[2]-subject[2];
  const dist=Math.hypot(dx,dz);
  const ux=dist>.5?dx/dist:-1,uz=dist>.5?dz/dist:0;
  const pull=95*hillScale,lift=62*hillHeight;
  return {
    eye:[goalEye[0]+ux*pull,goalEye[1]+lift,goalEye[2]+uz*pull],
    aim:[mix(subject[0],goalAim[0],.35),mix(subject[1],goalAim[1],.35),mix(subject[2],goalAim[2],.35)],
    focal:.54
  };
}
const framing={...cameraSettings};
function cameraPanelOpen() {
  const panel=$('panel');
  return panel.open&&panel.dataset.kind==='camera';
}
function menuPanorama() {
  return !$('intro').hidden&&!draftOutfit&&!cameraPanelOpen();
}
function cameraPreviewArea() {
  const panel=$('panel').getBoundingClientRect();
  const portrait=height>=width;
  const left=portrait?14:panel.right+14,top=14;
  const freeWidth=Math.max(1,width-left-14),freeHeight=Math.max(1,(portrait?panel.top:height)-top-14);
  return {left,top,freeWidth,freeHeight};
}
function previewCameraFrame(actor,view,eye,forward,right,up,focal) {
  const {left,top,freeWidth,freeHeight}=cameraPreviewArea();
  const x=left+freeWidth*(.5+framing.frameX/100),y=top+freeHeight*(.5+framing.frameY/100);
  if(fixedView(view)||actor.ceremony) return {x,y,focal:focal*Math.min(freeWidth/width,freeHeight/height)};
  // Fit the skier and skis inside the part of the viewport left by the dialog.
  const bounds=[Infinity,Infinity,-Infinity,-Infinity];
  for(const dx of [-1.45,1.45]) for(const dy of [-.12,1.88]) for(const dz of [-.38,.38]) {
    const relative=subtract([actor.x+dx,actor.y+dy,(actor.z||0)+dz],eye);
    const depth=dot(relative,forward);
    if(depth<=.35) continue;
    const sx=dot(relative,right)/depth,sy=-dot(relative,up)/depth;
    bounds[0]=Math.min(bounds[0],sx);bounds[1]=Math.min(bounds[1],sy);
    bounds[2]=Math.max(bounds[2],sx);bounds[3]=Math.max(bounds[3],sy);
  }
  if(!Number.isFinite(bounds[0])) return {x,y,focal};
  const [minX,minY,maxX,maxY]=bounds;
  const zoom=framing.zoom/100;
  const fit=zoom*Math.min(focal/zoom,.88*freeWidth/Math.max(.01,maxX-minX),.88*freeHeight/Math.max(.01,maxY-minY));
  return {x:x-(minX+maxX)*fit/2,y:y-(minY+maxY)*fit/2,focal:fit};
}
function cameraInMotion() {
  if(menuPanorama()) return panoramaRemaining>0||cameraSettling>0||framing.view!==2;
  return cameraSettling>0||framing.view!==cameraSettings.view||
    Math.abs(wrapAngle(cameraSettings.angle-framing.angle))>.015||
    Math.abs(cameraSettings.height-framing.height)>.007||Math.abs(cameraSettings.zoom-framing.zoom)>.035||
    Math.abs(cameraSettings.frameX-framing.frameX)>.01||Math.abs(cameraSettings.frameY-framing.frameY)>.01;
}
function gateCameraBlend(actor) {
  return 1-smooth(0,1.22,actor.tick);
}
function tvCamera(actor,shot,aspect=width/height) {
  if(shot==='FPS') {
    const pose=jumperPose(actor);
    const yaw=actor.yaw||0,side=actor.z||0,modelY=actor.y+(actor.brake||0)*.055;
    const rotate=poseRotation(pose,yaw);
    const [hx,hy,hz]=rotate(pose.head);
    const inAir=actor.state==='flight',inrun=actor.state==='inrun';
    const t=actor.tick||0;
    const speed=actor.v??Math.hypot(actor.vx||0,actor.vy||0);
    const speedLoad=smooth(6,29,speed);
    const lipTime=actor.flightStart??s.flightStart;
    const outTime=actor.outStart??s.outStart;
    const takeoffDt=Number.isFinite(lipTime)?t-lipTime:99;
    const landDt=Number.isFinite(outTime)?t-outTime:-99;
    // Subtle pulse on takeoff push-off and stronger impact pulse on landing touchdown.
    const takeoffPulse=takeoffDt>-.07&&takeoffDt<.36?
      Math.exp(-Math.pow((takeoffDt-.02)/.095,2)):0;
    const landIntensity=clamp((actor.landingImpact??s.landingImpact??8)/11,.75,1.55)*(s.landing==='Upadek'?1.35:1);
    const landPulse=landDt>=0&&landDt<.78?
      Math.exp(-landDt*5.2)*landIntensity:0;
    if(stage?.style?.setProperty) {
      const vig=clamp(speedLoad*.82+landPulse*.28,0,1);
      const cond=replay?recording?.conditions:conditions;
      const cold=cond?.weather==='snow'?.48+(cond.snowfall??.5)*.45:
        cond?.day==='night'?.28:cond?.day==='dawn'||cond?.day==='sunset'?.18:.08;
      const frost=clamp(cold*(1-.38*speedLoad)+landPulse*.12,0,1);
      stage.style.setProperty('--fps-vignette',vig.toFixed(3));
      stage.style.setProperty('--fps-frost',frost.toFixed(3));
    }
    const reduced=!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let shakeY=0,shakeSide=0,pitchShake=0,yawShake=0;
    if(!reduced) {
      // Deterministic waves keep scrubbing, slow-motion, and pause completely stable.
      const w1=Math.sin(t*31.3)+.55*Math.sin(t*57.7+1.1);
      const w2=Math.sin(t*23.9+.7)+.5*Math.cos(t*43.1+2.3);
      if(inrun) {
        const trackVib=speedLoad*speedLoad;
        shakeY+=w1*.009*trackVib;
        shakeSide+=w2*.007*trackVib;
        pitchShake+=w1*.007*trackVib;
        yawShake+=w2*.005*trackVib;
      } else if(inAir) {
        const gust=clamp(Math.hypot(actor.wind||0,actor.windSide||0)/5,.18,1);
        const airVib=.42+.58*gust;
        shakeY+=(Math.sin(t*14.7)+.4*Math.sin(t*27.3+.8))*.008*airVib*speedLoad;
        shakeSide+=(Math.sin(t*11.9+.5)+.35*Math.cos(t*21.7))*.008*airVib*speedLoad;
        pitchShake+=Math.sin(t*16.3+.3)*.006*airVib;
        yawShake+=Math.cos(t*13.1+.9)*.005*airVib;
      } else if(landDt>=0) {
        // Outrun ski chatter fading naturally as the jumper slows down.
        const outVib=speedLoad*(1-smooth(0,3.2,landDt)*.55);
        shakeY+=w1*.011*outVib;
        shakeSide+=w2*.008*outVib;
        pitchShake+=w1*.008*outVib;
      }
      // Takeoff leg drive + brief transition to weightlessness at the lip.
      if(takeoffPulse>0) {
        const kick=takeoffPulse*Math.sin(clamp((takeoffDt+.07)/.22,0,Math.PI));
        shakeY+=kick*.032+takeoffPulse*Math.sin(takeoffDt*46)*.011;
        pitchShake+=kick*.038;
        yawShake+=takeoffPulse*Math.sin(takeoffDt*37+.8)*.010;
      }
      // Heavy landing compression drop and damped helmet recoil.
      if(landPulse>0) {
        const drop=-landPulse*(.055+.025*Math.cos(landDt*22));
        shakeY+=drop;
        shakeSide+=landPulse*Math.sin(landDt*29+.4)*.022;
        pitchShake+=-landPulse*(.052+.022*Math.sin(landDt*25));
        yawShake+=landPulse*Math.sin(landDt*31+1.2)*.018;
      }
    }
    // Smoothly blend into a wider helmet-cam angle after takeoff so the real 3D V-style skis
    // frame the lower-left and lower-right edges of the view while keeping the slope clear.
    const airBlend=inAir?smooth(0,.35,Math.max(0,takeoffDt)):0;
    const basePitch=inAir?mix(-.46,-.54,airBlend):inrun?clamp(Math.atan(slope(ramp,actor.x))-.11,-.95,-.05):
      clamp(Math.atan(slope(terrain,actor.x))-.08,-.75,.05);
    const lookPitch=clamp(basePitch+pitchShake,-1.15,.22);
    const lookYaw=yaw+yawShake;
    const dirX=Math.cos(lookYaw)*Math.cos(lookPitch),dirY=Math.sin(lookPitch),dirZ=Math.sin(lookYaw)*Math.cos(lookPitch);
    const sideX=-Math.sin(yaw),sideZ=Math.cos(yaw);
    // Lift slightly above the helmet in flight so the camera clears the shell and sees both V-style skis.
    const fwdOff=mix(.28,.22,airBlend);
    const upOff=mix(.03,.32,airBlend);
    const plannedEye=[actor.x+hx+dirX*fwdOff+sideX*shakeSide,modelY+hy+dirY*fwdOff+upOff+shakeY,side+hz+dirZ*fwdOff+sideZ*shakeSide];
    const plannedAim=[plannedEye[0]+dirX*18,plannedEye[1]+dirY*18,plannedEye[2]+dirZ*18];
    // Slight wide-angle shift at top speed and during flight for authentic peripheral ski visibility.
    const speedFov=1-speedLoad*.06;
    const baseFov=mix(.58,.44,airBlend);
    return {plannedEye,plannedAim,focal:clamp(aspect*baseFov*speedFov,.30,.66)};
  }
  if(shot==='Próg')return takeoffReplayView(actor,actor.flightStart??s.flightStart,aspect);
  if(shot==='Lądowanie')return recordReplayView(actor,true,aspect);
  const {x,y,z}=actor;
  const towerX=baseStart*.5*hillScale;
  if(shot==='Trener'||shot==='Reakcja') {
    const floor=(baseRamp(baseStart*.5)+.92)*hillHeight;
    const shift=shot==='Trener'?smooth(0,1.4,actor.tick):1-smooth(2,3.54,actor.tick-actor.outStart);
    const center=towerX-1.42*hillScale;
    const coachZ=crossWidth(-6.69);
    return {plannedEye:[center+(1.22-.50*shift)*hillScale,floor+2.16*hillHeight,coachZ+4.85*hillWidth],
      plannedAim:[center,floor+1.27*hillHeight,coachZ],focal:Math.min(1.13,.91*width/height)*hillWidth/hillHeight};
  }
  if(shot==='Wieża') {
    // The operator stands on the track side of the coaches' railing.
    return {plannedEye:[towerX,ramp(towerX)+2.68*hillHeight,crossWidth(-5.15)],
      plannedAim:[x,y+.68,z],focal:Math.min(1.12,.73*width/height)};
  }
  const side=shot==='Profil',start=shot==='Najazd';
  const zoom=side?1.18:.91;
  const eyeX=x+(start?7.4:side?1.8:Math.min(7.7,runoutEnd-x-1.6));
  const eyeZ=z+(start?-1.38:side?-Math.min(13,landingWidth(x)*.78):-5.6);
  const eyeY=start?Math.max(ramp(eyeX)+1.23,y-.98):Math.max(terrain(eyeX)+1.38,y+(side?1.2:1.75));
  return {plannedEye:[eyeX,eyeY,eyeZ],plannedAim:[x+(side?.62:.08),y+(start?.63:side?.23:.89),z],
    focal:Math.min(zoom,Math.max(.43,aspect*(side?1.12:.9)))};
}
function recordReplayView(actor,landing,aspect=width/height) {
  const {x,y,z}=actor;
  const plannedEye=landing?[x+5.35,y+2.35,z-6.2]:[x+.65,y+2.2,z-8.4];
  const plannedAim=landing?[x-.55,y+.58,z]:[x+.46,y+.56,z];
  plannedEye[1]=Math.max(plannedEye[1],snowfield(plannedEye[0],plannedEye[2])+1.2);
  return {plannedEye,plannedAim,focal:clamp(aspect*(landing?.89:.80),.35,landing?1.0:.93)};
}
function takeoffReplayView(actor,lipTime,aspect=width/height) {
  const {x,y,z}=actor;
  const lipY=ramp(0);
  // Start rock-steady on the broadcast lip tripod during takeoff analysis, then smoothly
  // glide along the side broadcast rail following the jumper down the hill with no harsh cut.
  const follow=smooth(8*hillScale,42*hillScale,x);
  const deep=smooth(24*hillScale,95*hillScale,x);
  const baseEyeX=.2;
  const baseSide=9.2;
  const followEyeX=Math.max(baseEyeX,x-15.5*hillScale);
  const followSide=clamp(11.6+Math.max(0,x/hillScale)*.052,11.6,18.5)*hillWidth;
  const eyeX=mix(baseEyeX,followEyeX,follow);
  const eyeZ=mix(-baseSide,z-followSide,follow);
  const baseEyeY=Math.max(lipY+2.05,snowfield(baseEyeX,-baseSide)+1.2);
  const followEyeY=Math.max(y+4.4,terrain(Math.max(0,eyeX))+4.0,snowfield(eyeX,eyeZ)+1.8);
  const eyeY=Math.max(mix(baseEyeY,followEyeY,follow),snowfield(eyeX,eyeZ)+1.35);
  const baseAimX=x*.78;
  const baseAimY=mix(lipY+.62,y+.68,.62);
  const aimX=mix(baseAimX,x+2.2*hillScale,follow);
  const aimY=mix(baseAimY,y+.35,follow);
  const aimZ=mix(z*.5,z,follow);
  const focal=clamp(aspect*mix(1.08,1.18,deep),.52,1.14);
  return {plannedEye:[eyeX,eyeY,eyeZ],plannedAim:[aimX,aimY,aimZ],focal};
}
function gateOpeningShot(actor,goal) {
  const t=smooth(.78,2.05,actor.waited??0);
  const {x,y,z}=actor,px=goal.plannedEye[0]-x,pz=goal.plannedEye[2]-z;
  const azimuth=.40;
  const target=Math.atan2(pz,px);
  const delta=Math.atan2(Math.sin(target-azimuth),Math.cos(target-azimuth));
  const angle=azimuth+delta*t;
  const radius=mix(width<650?5.4:5.1,Math.hypot(px,pz),t);
  const focus=width<650?1.68:1.59;
  return {plannedEye:[x+Math.cos(angle)*radius,mix(y+2.18,goal.plannedEye[1],t)+Math.sin(Math.PI*t)*1.25,
      z+Math.sin(angle)*radius],
    plannedAim:[mix(x-.48,goal.plannedAim[0],t),mix(y+(width<650?1.70:1.82),goal.plannedAim[1],t),mix(z-focus,goal.plannedAim[2],t)],
    focal:mix(width<650?.54:.91,goal.focal,t)};
}
function viewGoal(actor=s,settings=cameraSettings) {
  if(actor.outfitPreview) {
    const {x,y,z}=actor;
    const azimuth=radians(athletePreview.angle),zoom=athletePreview.zoom/100;
    const pitch=athletePreview.pitch??14;
    const groundAt=(gx,gz)=>actor.previewPhase==='inrun'?Math.max(snowfield(gx,gz),gx<=0&&Math.abs(gz)<4?ramp(gx):-Infinity):snowfield(gx,gz);
    if(actor.facePreview) {
      const elev=radians(clamp(pitch,-12,34));
      const r=.85,horiz=r*Math.cos(elev),vert=r*Math.sin(elev);
      const ex=x+.13+horiz*Math.cos(azimuth),ez=z-horiz*Math.sin(azimuth);
      const ey=Math.max(y+1.65+vert,groundAt(ex,ez)+.28);
      return {plannedEye:[ex,ey,ez],plannedAim:[x+.12,y+1.648,z],
        focal:Math.min(1.12,1.02*width/height)*zoom};
    }
    const standing=actor.previewPhase==='standing';
    const aimY=y+(standing?.89:.57),aimX=x+(standing?.07:.32);
    const elev=radians(clamp(pitch,-6,62));
    const r=3.8,horiz=r*Math.cos(elev),vert=r*Math.sin(elev);
    const ex=aimX+horiz*Math.cos(azimuth),ez=z-horiz*Math.sin(azimuth);
    const ey=Math.max(aimY+vert,groundAt(ex,ez)+.40);
    return {plannedEye:[ex,ey,ez],
      plannedAim:[aimX,aimY,z],focal:Math.min(1.02,.96*width/height)*zoom};
  }
  if(actor.ceremony) {
    const {x,y,z,prop}=resultsVenue();
    const center=x+3.2*prop;
    const hoist=actor.podiumDetail?smooth(4.44,5.91,actor.tick)*(1-smooth(5.94,7.23,actor.tick)):0;
    const detail=actor.podiumDetail?smooth(2.25,3.04,actor.tick)*(1-smooth(4.25,5.28,actor.tick)):0;
    return {plannedEye:[center-.13*prop*detail,y+mix(1.76,1.95,detail)+.68*hoist,z+(4.05-.46*hoist)*prop],
      plannedAim:[center-.13*prop*detail,y+mix(1.37,1.59,detail)+1.02*hoist*prop,z+7.12*prop],
      focal:mix(Math.min(.64,.78*width/height),Math.min(.98,1.50*width/height),detail)*(1-.24*hoist)};
  }
  const {height:offset,angle,view,zoom}=settings;
  const subject=[actor.x,actor.y+.88,actor.z||0];
  const gate=gateCameraBlend(actor);
  let plannedEye,plannedAim,focal;
  if(view===orbitCamera) {
    const elevation=radians(18+3.5*offset);
    const distance=7.6;
    plannedEye=[subject[0]-distance*Math.cos(elevation),subject[1]+distance*Math.sin(elevation),0];
    plannedAim=[subject[0],subject[1],0];
    focal=1.02;
  } else if(view===classic2002Camera) {
    const portrait=width<height;
    const launch=actor.flightStart===undefined?0:smooth(0,.35,actor.tick-actor.flightStart);
    const landed=actor.outStart===undefined?0:smooth(0,.55,actor.tick-actor.outStart);
    const inrun=actor.state==='inrun'?smooth(0,.45,actor.tick):launch>0?1:0;
    const run=inrun*(1-launch),air=launch*(1-landed);
    const back=mix(mix(2.5,3.6,run),mix(2.8,4.4,landed),launch);
    const lift=mix(mix(2.05,1.85,run),mix(2.35,2.20,landed),launch);
    const ahead=mix(mix(7.5,9.0,run),mix(5.2,6.5,landed),launch);
    const aimDrop=mix(mix(-1.2,-1.1,run),mix(-1.8,.3,landed),launch);
    const z=actor.z||0;
    plannedEye=[actor.x-back,actor.y+lift,z];
    plannedAim=[actor.x+ahead,actor.y+aimDrop,z];
    focal=portrait?mix(mix(.56,.54,run),mix(.56,.58,landed),launch):mix(mix(.68,.66,run),mix(.70,.74,landed),launch);
  } else if(actor.onPodium&&actor.trainingPodium&&(view===0||view===6)) {
    const z=fixedView(view)?actor.z:0;
    plannedEye=[actor.x-1.75,actor.y+1.84,z-1.82];
    plannedAim=[actor.x+.27,actor.y+.85,z+.12];
    focal=.59;
  } else if(actor.onPodium&&(view===0||view===6)) {
    const z=view===6?actor.z:0;
    plannedEye=[actor.x-1.95,actor.y+2.31,z-5.45];
    plannedAim=[actor.x,actor.y+1.18,z];
    focal=.93;
  } else if(view===2) {
    const stretch=clamp(height/width*1.45,1,2.6);
    const alpine=activeHill.id==='planica';
    // Positive Z puts the inrun tower (-X) on the LEFT of the screen, matching the jump direction.
    plannedEye=[((alpine?23:61)-36*stretch)*hillScale,(alpine?14+30*stretch:29+63*stretch)*hillHeight,156*stretch*hillScale];
    plannedAim=[53*hillScale,(alpine?-18:-23)*hillHeight,alpine?-22*hillWidth:0];
    focal=alpine?.62:.744;
  } else if(view===6) {
    const {x,y,z,prop}=resultsVenue();
    const stretch=clamp(height/width*1.17,1,2.4);
    plannedEye=[x-4.5*prop,y+5.1*prop,z-11.8*prop*stretch];
    plannedAim=[x-.18*prop,y+1.55*prop,z+2.1*prop];
    focal=.92;
  } else if(view===1) {
    const phase=smooth(-50,70,actor.x/hillScale);
    const finish=smooth(105,173,actor.x/hillScale);
    const exit=actor.exitAge===undefined?0:smooth(.25,2.1,actor.exitAge);
    const advance=mix(mix(8.2,16,phase),7.8,finish);
    const side=mix(mix(16,25,phase),11.5,finish);
    const lift=mix(4.2,7.1,phase);
    plannedEye=[actor.x+mix(mix(advance,6.0,exit),7.0,gate),actor.y+mix(mix(lift,2.9,exit),2.2,gate),-mix(mix(side,7.0,exit),1.5,gate)];
    plannedAim=[actor.x+mix(mix(2.2,.55,Math.max(finish,exit)),-.40,gate),actor.y+mix(mix(.72,1.12,exit),1.17,gate),0];
    focal=mix(mix(mix(2.05,1.64,finish),1.39,exit),1.53,gate);
  } else if(view===3) {
    plannedEye=[actor.x+1,actor.y+2.8,19];
    plannedAim=[actor.x+1,actor.y+.78,0];
    focal=1.25;
  } else if(view===4) {
    plannedEye=[actor.x+11,actor.y+1.8,2.9];
    plannedAim=[actor.x-.8,actor.y+.85,0];
    focal=1.03;
  } else if(view===5) {
    plannedEye=[actor.x-9,actor.y+31,9];
    plannedAim=[actor.x+2,actor.y+.2,0];
    focal=1.22;
  } else if(view===wideCamera) {
    plannedEye=[actor.x-mix(13.8,7.5,gate),actor.y+mix(7.1,4.25,gate),-mix(8.0,5.6,gate)];
    plannedAim=[actor.x+mix(7.9,6.5,gate),actor.y+mix(.15,.55,gate),0];
    focal=mix(.75,.84,gate);
  } else if(actor.exitAge!==undefined) {
    const follow=smooth(0,1.24,actor.exitAge);
    plannedEye=[actor.x-mix(6,3.8,follow),actor.y+mix(2.65,2.25,follow),-mix(2.1,6.6,follow)];
    plannedAim=[actor.x+mix(9,.3,follow),actor.y+mix(-.3,1.02,follow),.45*follow];
    focal=mix(.94,1.02,follow);
  } else {
    const portrait=width<height;
    const launch=actor.flightStart===undefined?0:smooth(0,.54,actor.tick-actor.flightStart);
    const exit=actor.outStart===undefined?0:smooth(0,.68,actor.tick-actor.outStart);
    const flight=launch*(1-exit);
    // Keep tracking the bindings exactly. Only the offset trails the skier,
    // with limited travel even after a dropped frame or a replay seek.
    const follow=reducedArcMotion?.matches?0:flight*(1-smooth(15,70,Math.abs(angle)));
    // Carry the low-flight framing briefly into the runout to avoid
    // snapping the view exactly when the skis touch.
    const approach=follow*(actor.state==='outrun'?smooth(.33,.86,actor.flightLength??2):landingApproach(actor));
    const motion=Number(!reducedArcMotion?.matches);
    const release=takeoffContact(actor);
    const liftoff=actor.state==='flight'?motion*release.power*
      smooth(0,.11,release.age)*(1-smooth(.14,.46,release.age)):0;
    const runoutAge=actor.tick-(actor.outStart??Infinity);
    const compression=actor.state==='outrun'?motion*landingShock(actor)*
      smooth(0,.095,runoutAge)*(1-smooth(.13,.41,runoutAge)):0;
    const drift=clamp(actor.touchdownVZ??actor.vz??0,-2,2);
    // Keep the track and its rails close in the frame as the skier gains speed.
    // Fade back into the regular flight camera over the release.
    const inrun=actor.state==='inrun'||actor.state==='flight';
    const proximity=inrun&&!reducedArcMotion?.matches?
      smooth(4,23,actor.takeoffSpeed??actor.v)*(1-launch):0;
    // A wider lens brings the near edges of the track into the frame.
    // Reach full width before the table so the takeoff reference stays steady.
    const runSpeed=motion*smooth(2,Math.max(14,inrunSpeed*.81),actor.takeoffSpeed??actor.v??0)*(1-launch)*
      Number(inrun);
    plannedEye=[
      actor.x-(mix(6.25,5.15,gate)+flight*2.25)-.32*follow+1.25*proximity-.43*liftoff,
      actor.y+mix(2.95,2.67,gate)-flight*.20+.19*follow+.67*approach-.78*proximity-.10*compression,
      mix(-1.42,portrait?-1.22:-2.12,gate)-flight*1.09-.12*drift*follow-(portrait?.33:.92)*approach-.30*proximity
    ];
    plannedAim=[actor.x+mix(16,13,launch),actor.y+mix(-2.4,-.66,gate)-flight*.35-.60*follow-2.05*approach-.36*proximity+.21*liftoff,
      -.65+.12*drift*follow];
    // Leave room under the desktop header for the skyline until push-off.
    const gateWide=width>650&&view===0?gate*(1-smooth(580,940,height)):0;
    focal=.94-.071*approach-.045*proximity-.075*runSpeed-.018*liftoff-.18*gateWide;
  }
  if(!fixedView(view)) {plannedEye[2]+=subject[2];plannedAim[2]+=subject[2];}
  const origin=fixedView(view)?plannedAim:subject, rad=radians(angle), c=Math.cos(rad), z=Math.sin(rad);
  const dx=plannedEye[0]-origin[0],dz=plannedEye[2]-origin[2];
  plannedEye[0]=origin[0]+dx*c-dz*z;
  plannedEye[2]=origin[2]+dx*z+dz*c;
  if(!fixedView(view)) {
    const ahead=plannedAim[0]-origin[0], side=plannedAim[2]-origin[2];
    const focus=smooth(12,88,Math.abs(angle))*.93;
    plannedAim=[
      origin[0]+(ahead*c-side*z)*(1-focus),
      mix(plannedAim[1],subject[1],focus),
      origin[2]+(ahead*z+side*c)*(1-focus)
    ];
  }
  if(view!==orbitCamera) plannedEye[1]+=offset*(view===0?.22:view===2?2.1:.62);
  const distanceScale=Math.sqrt(Math.max(1,75/zoom));
  plannedEye=plannedEye.map((value,i)=>mix(origin[i],value,distanceScale));
  if(!fixedView(view)) {
    const [x,,side]=plannedEye;
    const field=snowfield(x,side);
    const inrun=mix(ramp(Math.min(x,0)),field,smooth(2.2,4.3,Math.abs(side)));
    const floor=mix(inrun,Math.max(field,terrain(Math.max(x,0))),smooth(0,2,x));
    plannedEye[1]=Math.max(plannedEye[1],floor+1.16);
  }
  const phoneFraming=fixedView(view)?1:clamp(width/height/1.1,.55,1);
  return {plannedEye,plannedAim,focal:focal*phoneFraming*zoom*distanceScale/100};
}
let gpu=null,lastSceneCheck=null;
function useRenderer(renderer) {
  if(!renderer) return;
  gpu=renderer;
  lastSceneCheck=null;
  canvas.hidden=true;
  const faceButton=$('athlete-face-preview');
  if(faceButton) faceButton.hidden=!renderer.usesRig;
  gpu.layer.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    if(gpu!==renderer) return;
    dropRenderer();
  });
  resize();cameraReset=true;
  if(conditions.day) updateConditions();
}
function dropRenderer() {
  const renderer=gpu;
  if(!renderer)return;
  gpu=null;
  canvas.hidden=false;
  cameraReset=true;
  facePreview=false;
  const faceButton=$('athlete-face-preview');
  if(faceButton) {
    faceButton.hidden=true;
    faceButton.setAttribute('aria-pressed','false');
  }
  renderer.layer.remove();
  try {
    renderer.dispose?.();
  } catch(error) {
    console.warn('Zwalnianie renderera 3D:',error);
  }
  resize();
  updateConditions();
}
function legacyRenderer(error) {
  if(error) console.warn('Tryb zgodności grafiki:',error);
  try {useRenderer(createRenderer());}
  catch(fallbackError) {console.warn('Tryb zgodności 2D:',fallbackError);}
}
let loadingScene=Boolean(window.SkokiBoot),texturesChanged=false;
function scenePrepared() {
  if(!loadingScene)return;
  window.SkokiBoot.progress('Światła i cienie',96);
  loadingScene=false;
  cameraReset=true;
}
function prepareRenderer() {
  if(!window.PodmuchGraphics||!window.PodmuchAthlete||!window.PodmuchSurfaceTiles) {
    legacyRenderer();
    scenePrepared();
    return;
  }
  const creatingWorld=worldFaces;
  return window.PodmuchGraphics.create({asset:window.PodmuchAthlete,v27Asset:window.PodmuchV27,v28Asset:window.PodmuchV28,v29Asset:window.PodmuchV29,v29GeminiAsset:window.PodmuchV29Gemini,bootAsset:window.PodmuchBoot,
    gogglesAsset:window.PodmuchGoggles,faceAsset:window.PodmuchFace,helmetAsset:window.PodmuchHelmet,
    skyMaps:window.PodmuchSkies,surfaceAsset:window.PodmuchSurfaceTiles,venueAsset:window.PodmuchVenueTiles,insertArt,sponsorArt,
    skiMap:window.PodmuchSkiMap,mountainDiffuse:window.PodmuchMountainDiffuse,faces:worldFaces,reference:canvas,lamps:worldLamps,terrain,quality:cameraSettings.quality,refresh:()=>{texturesChanged=true;}})
    .then(renderer=>{useRenderer(renderer);if(creatingWorld!==worldFaces) renderer.setWorld(worldFaces,worldLamps);},legacyRenderer).then(scenePrepared);
}
if(window.SkokiBoot)window.SkokiBoot.resources.then(prepareRenderer).catch(window.SkokiBoot.fail);
else prepareRenderer();
const recordedSkiPaths=new WeakMap();
function skiPaths(frame) {
  const pose=jumperPose(frame),rotate=poseRotation(pose,frame.yaw||0),stance=skiStance(pose);
  return [-1,1].map(side=>{
    const turn=side*pose.spread;
    const [x,,z]=rotate([binding[0]+.13*Math.cos(turn)+side*pose.stride,.02,side*stance+.13*Math.sin(turn)]);
    const [dx,,dz]=rotate([Math.cos(turn),0,Math.sin(turn)]);
    const inverse=1/Math.max(.01,Math.hypot(dx,dz));
    return {x:frame.x+x,z:frame.z+z,dx:dx*inverse,dz:dz*inverse};
  });
}
const landingPowderSamples=Array.from({length:64},(_,i)=>{
  const sample=offset=>{
    const value=Math.sin((i*7+offset)*78.233)*43758.5453;
    return value-Math.floor(value);
  };
  return {delay:sample(1),speed:sample(2),side:sample(3),lift:sample(4),size:sample(5),life:sample(6)};
});
function landingPaths(actor){
  return skiPaths({...actor,x:actor.touchdownX??actor.x,z:actor.touchdownZ??actor.z,
    tick:actor.outStart,yaw:actor.touchdownYaw??actor.yaw,brake:0});
}
function landingPowder(actor,age,impact,quality) {
  const blades=landingPaths(actor);
  const speed=actor.touchdownSpeed??actor.v,lateral=actor.touchdownVZ??0;
  const telemark=actor.landing==='Telemark',strength=clamp(impact,.35,1.3);
  const budget=quality===3?96:quality===2?64:quality===1?46:28;
  const powder=[];
  for(let i=0;i<budget;i++) {
    const sample=landingPowderSamples[i],blade=i%2,side=blade*2-1;
    // The leading ski takes the first load as the skier sinks into telemark.
    const leadBlade=(actor.landingLeg||1)<0?0:1;
    const load=telemark?(blade===leadBlade?1.12:.64):1;
    const delay=.014+sample.delay*.083+(telemark&&blade!==leadBlade?.032:0);
    const t=age-delay,life=.16+.18*sample.life;
    if(t<=0||t>=life) continue;
    const ski=blades[blade],tail=-.16-.62*sample.speed;
    const eject=side*mix(.18,1.45,sample.side)*(.68+.32*strength)*load;
    const x=ski.x+tail*ski.dx-side*.047*ski.dz+speed*(delay+t*mix(.61,.86,sample.speed))-t*eject*ski.dz;
    const z=ski.z+tail*ski.dz+side*.047*ski.dx+lateral*(delay+t*.7)+t*eject*ski.dx;
    const rise=Math.max(0,t*mix(.65,2.1,sample.lift)*Math.sqrt(strength)*load-4.9*t*t);
    const size=mix(.038,.108,sample.size)*(1+t*2);
    const opacity=smooth(0,.026,t)*(1-smooth(life*.22,life,t))*(.21+.26*strength)*load;
    powder.push({x,y:terrain(x)+.034+rise,z,size,opacity});
  }
  return powder;
}
function skiContactBands(frame,paths,nx,nz) {
  const brake=frame.brake??0;
  const intervals=paths.map(ski=>{
    const across=ski.dx*nx+ski.dz*nz;
    // At an angle to its travel, the weighted part of the blade sweeps across the snow.
    const edge=(frame.landing==='Telemark'?.044:.062)+.045*brake;
    const weight=smooth(.03,.46,brake);
    const rear=-.77*across*weight,front=1.03*across*weight;
    const offset=(ski.x-frame.x)*nx+(ski.z-frame.z)*nz;
    return [offset+Math.min(rear,front)-edge,offset+Math.max(rear,front)+edge];
  }).sort((a,b)=>a[0]-b[0]);
  const [left,right]=intervals;
  if(left[1]<right[0]) return intervals;
  const outer=Math.max(left[1],right[1]);
  const seam=(left[0]+outer)*.5;
  return [[left[0],seam],[seam,outer]];
}
function traceSkiPaths(frame) {
  let paths=recordedSkiPaths.get(frame);
  if(!paths){
    paths=skiPaths(frame);
    recordedSkiPaths.set(frame,paths);
  }
  return paths;
}
function drawTraceSegment(last,sample,fell,into,stableStart,softness) {
  const at=(path,edge,lift=0)=>{
    const x=path.x-path.dz*edge,z=path.z+path.dx*edge;
    return [x,terrain(x)+.022+lift,z];
  };
  if(fell) {
    const scar=frame=>({x:frame.x,z:frame.z,dx:.28+.14*smooth(0,13,frame.v),dz:0});
    const a=scar(last),b=scar(sample);
    face([at(a,-1),at(b,-1),at(b,1),at(a,1)],'#b3c0cc',into);
    face([at(a,-.42,.009),at(b,-.42,.009),at(b,.4,.009),at(a,.4,.009)],'#879eae',into);
    return;
  }
  const dx=last.x-sample.x,dz=last.z-sample.z,span=Math.hypot(dx,dz);
  const nx=-dz/span,nz=dx/span;
  const next=traceSkiPaths(sample),paths=stableStart?traceSkiPaths(last):skiPaths(last);
  const a=skiContactBands(last,paths,nx,nz),b=skiContactBands(sample,next,nx,nz);
  const point=(frame,offset,lift=0)=>{
    const x=frame.x+nx*offset;
    return [x,terrain(x)+.022+lift,frame.z+nz*offset];
  };
  const pressed=a[0][1]===a[1][0]&&b[0][1]===b[1][0];
  const groove=pressed?'#b3c5d1':(sample.brake??0)>.2?'#aabfcd':'#afc5d3';
  const stamps=pressed?[[a[0][0],a[1][1],b[0][0],b[1][1]]]:
    a.map(([lo,hi],i)=>[lo,hi,...b[i]]);
  for(const [a0,a1,b0,b1] of stamps) {
    face([point(last,a0),point(sample,b0),point(sample,b1),point(last,a1)],groove,into,10);
  }
  // Each end uses its own braking force so successive strips meet at the crest.
  for(const side of [-1,1]) {
    const edge=side<0?0:1;
    const bank=(frame,offset)=>{
      const load=smooth(.08,.84,frame.brake??0);
      const width=.021+softness*.023+load*(.057+softness*.036+.014*Math.sin(frame.x*7+side));
      const crest=.003+softness*.011+load*(.016+softness*.023);
      return [point(frame,offset),point(frame,offset+side*width*.42,crest),
        point(frame,offset+side*width,-.008)];
    };
    const from=bank(last,a[edge][edge]),to=bank(sample,b[edge][edge]);
    face([from[0],to[0],to[1],from[1]],'#c8dce8',into,10);
    face([from[1],to[1],to[2],from[2]],'#f6fbff',into,10);
  }
}
const recordedTraceSegments=new WeakMap();
function drawSkiTraces(actor,into) {
  if(actor.outStart===undefined||!recording) return;
  const frames=recording.frames;
  const fell=actor.landing==='Upadek';
  const weather=recording.conditions;
  const softness=weather?.weather==='clear'?.18:weather?.weather==='snow'?
    .56+.44*(weather.snowfall??1):.56;
  let last=actor;
  for(let i=frames.length-1;i>=0;i--) {
    const sample=frames[i];
    if(sample.tick>actor.tick) continue;
    if(sample.tick<actor.outStart||actor.x-sample.x>68) break;
    if(last.x<=sample.x||(last.x-sample.x<.38&&sample.tick>actor.outStart+step)) continue;
    if(last===actor) {
      // Only the leading segment follows the live (or interpolated replay) pose.
      drawTraceSegment(last,sample,fell,into,false,softness);
    } else {
      let segment=recordedTraceSegments.get(last);
      if(segment?.sample!==sample||segment.fell!==fell){
        const faces=[];
        drawTraceSegment(last,sample,fell,faces,true,softness);
        segment={sample,fell,faces};
        recordedTraceSegments.set(last,segment);
      }
      into.push(...segment.faces);
    }
    last=sample;
  }
}
const visibleLeadFaces=[];
const emptyOverlay=[];
function jumperShadow(actor) {
  if(actor.hidden||actor.x<0||actor.exitAge!==undefined) return null;
  if(actor.state==='outrun') {
    const fade=1-smooth(0,.27,actor.tick-actor.outStart);
    return fade>0?{x:actor.x,z:actor.z,spread:1,opacity:.54*fade}:null;
  }
  if(actor.state!=='flight') return null;
  const height=Math.max(0,actor.y-terrain(actor.x));
  const soft=smooth(.12,7,height);
  const opacity=mix(.62,.15,soft)*smooth(0,3.8,actor.x);
  return opacity>0?{x:actor.x+Math.min(1.2,height*.13),z:actor.z+Math.min(.85,height*.16),
    spread:mix(1,2.1,soft),opacity}:null;
}
function canvasShadow(shadow,view) {
  const {x,z,spread,opacity}=shadow;
  function groundPoint(x,z) {
    const offset=subtract([x,terrain(x),z],view.eye),depth=dot(offset,view.forward);
    if(depth<.35) return null;
    return [view.centerX+view.focal*dot(offset,view.right)/depth,view.centerY-view.focal*dot(offset,view.up)/depth];
  }
  const center=groundPoint(x,z),along=groundPoint(x+1.75*spread,z),across=groundPoint(x,z+.69*spread);
  if(!center||!along||!across) return null;
  return screen=>{
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(...screen[0]);
    for(let i=1;i<screen.length;i++) ctx.lineTo(...screen[i]);
    ctx.closePath();
    ctx.clip();
    ctx.transform(along[0]-center[0],along[1]-center[1],across[0]-center[0],across[1]-center[1],...center);
    const gradient=ctx.createRadialGradient(0,0,0,0,0,1.65);
    for(const [stop,amount] of [[0,1],[.35,.76],[.65,.32],[.87,.08],[1,0]]) {
      gradient.addColorStop(stop,`rgba(35,51,70,${opacity*amount})`);
    }
    ctx.fillStyle=gradient;
    ctx.fillRect(-1.65,-1.65,3.3,3.3);
    ctx.restore();
  };
}
// Take one snapshot per round/entrant. Only completed jumps may reach the physical scoreboard.
let finishCache=null,finishShotName=null;
function finishField(actor,interview) {
  const entrant=interview||ceremony||cpuShow||onlineLive||onlineJump||s;
  const count=competition?.jumps.size;
  if(finishCache?.entrant===entrant&&finishCache.count===count&&finishCache.walk===afterJump&&
    finishCache.online===onlineJump?.board&&finishCache.hill===activeHill)return finishCache.scene;
  const event=competition?.events[competition.index];
  const context=interview?.finishContext||careerAttempt?.finishContext;
  const training=!ceremony&&!interview&&(onlineJump?onlineJump.round===0:onlineLive?!onlineLive.field:
    !competition||competition.stage==='trial');
  const level=training?0:context?.level??3;
  const active=cpuShow?.row.bib??competition?.active?.bib;
  const local=competition&&!training&&!ceremony&&!event.team;
  const field=onlineJump?.field??onlineLive?.field??(local?localRoundField(active):null);
  const completed=competition?.jumps.get(active);
  const before=field?.rivals??[];
  const previous=field?.previous??0;
  let rows=before;
  if(ceremony) rows=ceremony.medallists;
  else if(!training&&event?.team) rows=event.result??event.teamFirst??[];
  else if(onlineJump?.board) rows=onlineJump.board;
  else if(completed&&local) {
    const official=({qual:event.qual,first:event.first,second:event.dayOne,final:event.result})[competition.stage];
    rows=official??rankScores([...before,{...completed,points:tenth(previous+completed.points)}]);
  }
  const roster=before.length?before:rows.filter(r=>r.bib!==active);
  const rivals=training||ceremony||interview||event?.team?[]:roster.slice(0,4).map(row=>
    competition?competitionAppearance(row):row.profile||normalizeAthlete(row));
  const self=onlineJump?onlineJump.active:active;
  const leads=rows?.some(row=>row.bib===self&&row.place===1);
  const scene={rows,rivals,level,coach:context?.coach,staff:context?.staff,
    country:actor.appearance?.country??currentJumper().country,reporter:interview?.name,k:activeHill.k,
    takesLead:!!leads&&rows[0]?.points>before[0]?.points,
    won:!!leads&&competition?.stage==='final'&&!!event?.result,
    record:!cpuShow&&!!afterJump?.record,ceremony:!!ceremony,interview:!!interview,cpu:!!cpuShow};
  finishCache={entrant,count,walk:afterJump,online:onlineJump?.board,hill:activeHill,scene};
  return scene;
}
function finishPlan(actor,time,view,tvCPU) {
  if(!gpu?.planFinish||actor.outfitPreview||replay||openingFilm&&!openingFilm.interview)return null;
  const v=resultsVenue(),interview=openingFilm?.interview;
  if(!ceremony&&!interview&&view!==6&&actor.x<v.x-88*hillScale&&actor.exitAge===undefined)return null;
  const still=!!reducedArcMotion?.matches;
  const directed=!onlineLive&&!still&&!cameraPanelOpen()&&(ceremony?!ceremony.photo&&!ceremony.still:
    tvCPU||!cpuShow&&view===0&&broadcastCPU&&!framing.angle&&!framing.height);
  const quality=actor.x<v.x-39*hillScale&&actor.exitAge===undefined?0:cameraSettings.quality;
  const scale=cameraSettings.adaptive?renderScale.factor:1;
  return gpu.planFinish(v,actor,{...finishField(actor,interview),directed,still,aspect:width/height,
    pressSpot:actor.exitAge!==undefined&&!afterJump?.leader?pressPosition():null,
    manualView:view!==0||cameraPanelOpen(),
    time:still?0:interview?openingFilm.time:ceremony?ceremony.time:(actor.tick??time)+(actor.exitAge===undefined?0:afterJump?.idle??0),
    quality:scale<.74?0:width<670||scale<.9?Math.min(1,quality):quality});
}
const pressYaw=-2.25;
function pressPosition(){
  const {x,y,z,prop}=resultsVenue();
  return {x:x+3.79*prop,y:y-.09,z:z+5.68*prop};
}
function interviewActor() {
  return {...pressPosition(),yaw:pressYaw,appearance:openingFilm.interview.profile,
    state:'result',tick:openingFilm.time,v:0,wind:0,windSide:0};
}
function render(elapsed,blend=1,visualTime=0) {
  if(width<1||height<1) return;
  const outfitPreview=draftOutfit&&s.state==='ready';
  const camPreviewFlight=cameraPanelOpen()&&!replay&&!ceremony&&!cpuShow&&!onlineLive&&!outfitPreview&&(s.state==='ready'||s.state==='waiting');
  const camPreviewX=activeHill.k*.58*hillScale;
  const previewX=athletePreview.phase==='inrun'?-8.5*hillScale:athletePreview.phase==='flight'?activeHill.k*.54*hillScale:runoutEnd-21*hillScale;
  const previewY=athletePreview.phase==='inrun'?ramp(previewX):athletePreview.phase==='flight'?terrain(previewX)+6.5:terrain(previewX);
  const actor=openingFilm?.interview?interviewActor():openingFilm?.time>=1.6?waitingAthlete(false):outfitPreview?{...s,outfitPreview:true,previewPhase:athletePreview.phase,facePreview:facePreview&&gpu?.usesRig,
    appearance:athletePreview.stockSkis&&!draftOutfit.customSkiPaint?{...draftOutfit,skis:athletePreview.stockSkis}:draftOutfit,
    x:previewX,y:previewY,z:0,yaw:0}:
    camPreviewFlight?{...s,state:'flight',tick:1.75,flightStart:0,pitch:idealFlightPitch,
      wind:0,windSide:0,vx:25,vy:-3,v:25.2,timing:1,skiPitch:.085,takeoffSpeed:25,
      x:camPreviewX,y:terrain(camPreviewX)+3.6,z:0,yaw:0,inrunSway:0,inrunLean:0,armFold:0,hidden:false}:
    ceremony?podiumActor(ceremony.medallists[0],0):onlineLive?.actor??(cpuShow?cpuActor():replay?.actor||(afterJump?exitActor(s,afterJump):s.previous&&blend<1?{
    ...s,x:mix(s.previous.x,s.x,blend),y:mix(s.previous.y,s.y,blend),z:mix(s.previous.z,s.z,blend),
    yaw:mix(s.previous.yaw,s.yaw,blend),tick:mix(s.previous.tick,s.tick,blend),
    vx:mix(s.previous.vx,s.vx,blend),vy:mix(s.previous.vy,s.vy,blend),
    wind:mix(s.previous.wind,s.wind,blend),windSide:mix(s.previous.windSide,s.windSide,blend),
    inrunSway:mix(s.previous.inrunSway??0,s.inrunSway??0,blend),
    pitch:mix(s.previous.pitch,s.pitch,blend),inrunLean:mix(s.previous.inrunLean??0,s.inrunLean??0,blend),
    skiPitch:s.skiPitch===undefined?undefined:mix(s.previous.skiPitch??s.takeoffAngle,s.skiPitch,blend),armFold:mix(s.previous.armFold||0,s.armFold||0,blend)
  }:s));
  const panorama=menuPanorama();
  const tvCPU=!openingFilm&&cpuShow&&!cpuShow.summary&&!ceremony&&!replay&&broadcastCPU&&!reducedArcMotion?.matches;
  const shot=tvCPU?directedShot(cpuShow.time,cpuShow.approach,cpuShow.approach+cpuShow.flight,cpuShow.duration):replay?.shot;
  const firstPerson=shot==='FPS'&&!!replay?.fps;
  if(tvCPU&&cpuShow.shot!==shot) {
    cpuShow.shot=shot;
    cameraReset=true;
    $('cpu-tv').textContent='TV · '+shot;
  }
  const recordReplay=!!(tvCPU||replay?.clips||replay?.directed||replay?.fps);
  const view=panorama?2:cameraSettings.view;
  const finishZone=finishPlan(actor,visualTime,view,tvCPU);
  const cut=finishZone?.shot;
  const reset=s.camReset||cameraReset||!lastCameraActor||finishShotName!==(cut?.name??null);
  if(finishShotName!==(cut?.name??null)){
    const caption=$('finish-caption');
    const coach=cut?.name==='coach'&&finishZone.label;
    const leader=!cpuShow&&cut?.name==='leader'&&finishZone.skiers[0]?.appearance?.name;
    caption.hidden=!(coach||leader);
    caption.textContent=coach?'Trener · '+coach:leader?'Lider · '+leader:'';
  }
  finishShotName=cut?.name??null;
  if(finishZone?.greeting)actor.finishGreeting=finishZone.greeting;
  if(framing.view!==view) cameraSettling=.85;
  cameraSettling=reset?0:Math.max(0,cameraSettling-elapsed);
  framing.view=view;
  const animation=reset?1:1-Math.exp(-elapsed*12);
  framing.zoom=mix(framing.zoom,cameraSettings.zoom,animation);
  framing.height=mix(framing.height,cameraSettings.height,animation);
  framing.angle=wrapAngle(framing.angle+wrapAngle(cameraSettings.angle-framing.angle)*animation);
  framing.frameX=mix(framing.frameX,cameraSettings.frameX,animation);
  framing.frameY=mix(framing.frameY,cameraSettings.frameY,animation);
  const preview=panorama?{view,zoom:100,height:0,angle:-22*smooth(.2,1.15,panoramaRemaining)}:null;
  panoramaRemaining=panorama?Math.max(0,panoramaRemaining-elapsed):0;
  const publicStart=!outfitPreview&&!panorama&&!openingFilm&&!ceremony&&!replay&&!cpuShow&&!onlineLive;
  const currentGateCamera=s.gateCamera?.view===cameraSettings.view&&
    cameraPresetFields.every(key=>s.gateCamera?.[key]===cameraSettings[key]);
  const gateShot=publicStart&&gpu?.usesRig&&!onlineJump&&actor.state==='waiting'&&actor.waited<2.05&&
    currentGateCamera&&!$('panel').open&&!reducedArcMotion?.matches;
  if(gateShot)s.gateIntroShown=true;
  const takeoffShot=(replay?.directed||tvCPU)&&shot==='Próg';
  const cameraGoal=cut?cut:openingFilm?introView():takeoffShot?takeoffReplayView(actor,s.flightStart):
    tvCPU||replay?.directed||replay?.fps?tvCamera(actor,shot):recordReplay?recordReplayView(actor,replay.landingShot):
    viewGoal(actor,preview||(cpuShow&&fixedView(view)?{...framing,view:1}:framing));
  let {plannedEye,plannedAim,focal:scale}=gateShot?gateOpeningShot(actor,cameraGoal):cameraGoal;
  if(replay&&!replay.fps&&(Math.abs(replayOrbit.yaw)>1e-4||Math.abs(replayOrbit.pitch)>1e-4||Math.abs(replayOrbit.zoom-1)>1e-4)) {
    const ox=plannedEye[0]-plannedAim[0],oy=plannedEye[1]-plannedAim[1],oz=plannedEye[2]-plannedAim[2];
    const dist=Math.max(1.2,Math.hypot(ox,oy,oz))*replayOrbit.zoom;
    const baseAz=Math.atan2(oz,ox);
    const baseEl=Math.asin(clamp(oy/Math.max(.001,Math.hypot(ox,oy,oz)),-.96,.96));
    const az=baseAz+replayOrbit.yaw;
    const el=clamp(baseEl+replayOrbit.pitch,-.35,1.22);
    const horiz=dist*Math.cos(el);
    plannedEye=[plannedAim[0]+horiz*Math.cos(az),plannedAim[1]+dist*Math.sin(el),plannedAim[2]+horiz*Math.sin(az)];
  }
  let swapActive=false;
  if(skySwap&&!cut&&!openingFilm&&!replay&&!cpuShow&&!ceremony&&!onlineLive&&!cameraReset&&!s.camReset) {
    swapActive=true;
    skySwap.t+=elapsed;
    if(skySwap.phase==='rise') {
      const u=clamp(skySwap.t/skySwap.riseDuration,0,1);
      const ease=u*u*u*(u*(u*6-15)+10);
      plannedEye=[0,1,2].map(i=>mix(skySwap.fromEye[i],skySwap.skyEye[i],ease));
      plannedAim=[0,1,2].map(i=>mix(skySwap.fromAim[i],skySwap.skyAim[i],ease));
      scale=mix(skySwap.fromFocal,skySwap.skyFocal,ease);
      setSkySwapVeil(ease*.22);
      if(u>=1){skySwap.phase='hold';skySwap.t=0;}
    } else if(skySwap.phase==='hold') {
      const drift=Math.sin(skySwap.t*.65)*3.2*hillScale;
      plannedEye=[skySwap.skyEye[0]+drift,skySwap.skyEye[1]+Math.sin(skySwap.t*.85)*1.2*hillHeight,skySwap.skyEye[2]];
      plannedAim=skySwap.skyAim.slice();
      scale=skySwap.skyFocal;
      setSkySwapVeil(.22);
    } else if(skySwap.phase==='descend') {
      // Anchor the high start straight back and up along the target camera's own ray (zero 180° swing).
      if(!skySwap.anchored) {
        const start=aerialVantage(plannedEye,plannedAim,[actor.x,actor.y+1.0,actor.z||0]);
        skySwap.skyEye=start.eye;
        skySwap.skyAim=start.aim;
        skySwap.skyFocal=start.focal;
        skySwap.anchored=true;
        cameraSettling=0;
      }
      const u=clamp(skySwap.t/skySwap.descendDuration,0,1);
      // Quintic smoothstep eliminates the sudden drop at the start so the glide is calm on the eyes.
      const ease=u*u*u*(u*(u*6-15)+10);
      plannedEye=[0,1,2].map(i=>mix(skySwap.skyEye[i],plannedEye[i],ease));
      plannedAim=[0,1,2].map(i=>mix(skySwap.skyAim[i],plannedAim[i],ease));
      scale=mix(skySwap.skyFocal,scale,ease);
      // Keep the camera safely above terrain during the mid-air sweep, relaxing cleanly at the end.
      const clearance=snowfield(plannedEye[0],plannedEye[2])+2.6;
      const guard=(1-u)*(1-u);
      if(plannedEye[1]<clearance) plannedEye[1]=mix(plannedEye[1],clearance,guard);
      setSkySwapVeil((1-ease)*.22);
      if(u>=1){skySwap=null;cameraSettling=0;setSkySwapVeil(0);}
    }
  } else if(skySwap) {
    skySwap=null;
    setSkySwapVeil(0);
  }
  const detail=replay?.directed&&!takeoffShot?tvFocusWeight(replay.time):0;
  const fireworks=actor.nightCelebration&&!replay&&!ceremony&&!panorama&&!cpuShow&&!onlineLive&&
    conditions.day==='night'?actor.tick-actor.outStart:-1;
  if(!cut&&fireworks>=0&&fireworks<6.7&&(view===0||view===3)&&!cameraPanelOpen()) {
    const lift=smooth(.15,1.02,fireworks)*(1-smooth(5.25,6.65,fireworks));
    plannedEye[1]=mix(plannedEye[1],Math.max(actor.y+1.6,terrain(plannedEye[0])+1.25),lift);
    const reach=Math.hypot(plannedAim[0]-plannedEye[0],plannedAim[2]-plannedEye[2]);
    plannedAim[1]=mix(plannedAim[1],plannedEye[1]+reach*.106,lift);
  }
  // Follow the interpolated skier directly. Ease only changes of framing, so
  // the camera cannot trail several metres behind at the end of the inrun.
  if(!reset&&!swapActive&&!takeoffShot&&(recordReplay||!fixedView(framing.view))) {
    const dx=actor.x-lastCameraActor.x,dy=actor.y-lastCameraActor.y,dz=actor.z-lastCameraActor.z;
    eye[0]+=dx;eye[1]+=dy;aim[0]+=dx;aim[1]+=dy;
    eye[2]+=dz;aim[2]+=dz;
  }
  lastCameraActor??={};
  lastCameraActor.x=actor.x;lastCameraActor.y=actor.y;lastCameraActor.z=actor.z;
  const k=reset||swapActive||takeoffShot||recordReplay&&['Wieża','Trener','Reakcja','FPS'].includes(shot)?1:1-Math.exp(-elapsed*(cameraSettling>0?8.6:framing.view===1?8.2:11.4));
  s.camReset=false;cameraReset=false;
  if(!cut&&!swapActive&&cameraSettling>0) {
    const a=[eye[0]-actor.x,eye[2]-actor.z],b=[plannedEye[0]-actor.x,plannedEye[2]-actor.z];
    const from=Math.atan2(a[1],a[0]),to=Math.atan2(b[1],b[0]);
    const angle=from+Math.atan2(Math.sin(to-from),Math.cos(to-from))*k;
    const distance=mix(Math.hypot(...a),Math.hypot(...b),k);
    eye[0]=actor.x+Math.cos(angle)*distance;
    eye[2]=actor.z+Math.sin(angle)*distance;
  } else {
    eye[0]=mix(eye[0],plannedEye[0],k);
    eye[2]=mix(eye[2],plannedEye[2],k);
  }
  eye[1]=mix(eye[1],plannedEye[1],k);
  if(!cut&&!ceremony&&shot!=='FPS') {
    const ex=eye[0],ez=eye[2];
    let floor=snowfield(ex,ez);
    if(ex>=0&&Math.abs(ez)<=landingWidth(ex)+2.5) floor=Math.max(floor,terrain(ex));
    if(ex<=1&&ex>=initialX-6&&Math.abs(ez)<4.8) floor=Math.max(floor,ramp(ex));
    const minEyeY=floor+(outfitPreview?.36:.48);
    if(eye[1]<minEyeY) eye[1]=minEyeY;
  }
  for(let i=0;i<3;i++) aim[i]=mix(aim[i],plannedAim[i],k);
  const forward=normalize(subtract(aim,eye));
  const right=normalize(cross(forward,[0,1,0]));
  const up=cross(right,forward);
  if(Math.hypot(forward[0],forward[2])>.012) {
    windView.x=forward[0];windView.z=forward[2];
  }
  const cameraPreview=cameraPanelOpen()?previewCameraFrame(actor,view,eye,forward,right,up,height*scale):null;
  const outfitArea=outfitPreview&&$('panel').getBoundingClientRect?cameraPreviewArea():null;
  const closeUp=detail*(shot==='Profil'?.58:.32)*clamp(width/height,.52,1);
  const outfitFocal=outfitArea?Math.min(scale,outfitArea.freeWidth*1.24/height,outfitArea.freeHeight*1.58/height):scale*(1+closeUp);
  shownFocal=mix(shownFocal,cameraPreview?cameraPreview.focal/height:outfitFocal,k);
  const sidePreview=width>=height;
  const classicCam=view===classic2002Camera;
  const centerGoalX=cut||openingFilm?.5:cameraPreview?cameraPreview.x/width:outfitArea?(outfitArea.left+outfitArea.freeWidth*.5)/width:
    outfitPreview?(sidePreview?.70:.50):recordReplay?.50:panorama&&width>900?.62:
    classicCam?.50:
    actor.state==='waiting'&&width<650&&width<height&&!$('gate-standings').hidden?.28:
    .50+(width>650&&!fixedView(view)?(view===0?.01+.06*smooth(580,940,height):.07)*gateCameraBlend(actor):0);
  const fullPressFrame=cut?.name==='press'&&phoneResultActive&&afterJump?.folded;
  const centerGoalY=(openingFilm||fullPressFrame) ? .45 : cut?(ceremony||tvCPU||cut.name==='waiting'?.40:height<540?.235:.31):cameraPreview?cameraPreview.y/height:outfitArea?(outfitArea.top+outfitArea.freeHeight*.5)/height:
    outfitPreview?(sidePreview?.47:.245):actor.ceremony?(ceremony.photo?.48:height<500&&width>height?.34:.38):
    replay?.directed&&height<=540&&width>height?.26:recordReplay?.37:panorama?.39:
    classicCam?(actor.state==='flight'?.36:.42):view===0?.43:.46;
  const playerFraming=!cut&&!openingFilm&&!cameraPreview&&!outfitPreview&&!recordReplay&&!panorama&&!actor.ceremony;
  shownCenterX=mix(shownCenterX,centerGoalX+(playerFraming?framing.frameX/100:0),k);
  shownCenterY=mix(shownCenterY,centerGoalY+(playerFraming?framing.frameY/100:0),k);
  const focal=height*shownFocal,centerX=width*shownCenterX,centerY=height*shownCenterY;
  const interviewModel=(openingFilm?.interview||actor.atPress)&&gpu?.usesRig?
    finishSkier({...actor,appearance:actor.appearance||currentJumper()},'interview',finishZone.time,0,!!reducedArcMotion?.matches):null;
  const rig=interviewModel?.rig??(gpu?.usesRig?{}:null);
  const balanceActive=!replay&&!cpuShow&&!ceremony&&!onlineLive&&!$('panel').open;
  const model=interviewModel?.faces??(actor.hidden?[]:skier(actor,rig,null,sceneSkis,firstPerson));
  const viewFrame={eye,aim,right,up,forward,focal,centerX,centerY};
  if(controls.sound)flightAudio?.arena?.update(actor,viewFrame);
  if(balanceActive&&actor.state==='inrun') renderInrunArc(actor,elapsed);
  else if(balanceActive&&classicCam&&actor.state==='flight') renderFlightArc(actor,elapsed);
  else hideFlightArc();
  if(finishZone)gpu.clearView(finishZone,eye,aim,actor);
  const podium=[];
  if(actor.stageDeck){
    const other=waitingAthlete(true),otherRig=rig?{}:null;
    model.push(...skier(other,otherRig));
    if(otherRig)podium.push({rig:otherRig,appearance:other.appearance});
  }else if(ceremony) ceremony.medallists.slice(1).forEach((row,index)=>{
    const other=podiumActor(row,index+1),otherRig=rig?{}:null;
    model.push(...skier(other,otherRig));
    if(otherRig) podium.push({rig:otherRig,appearance:other.appearance});
  });
  else if(!cpuShow) {
    // The completed run has fixed tracks. Replays still follow the moving skier.
    if(afterJump&&!replay) {
      if(!afterJump.traces) {
        afterJump.traces=[];
        drawSkiTraces(s,afterJump.traces);
      }
      model.push(...afterJump.traces);
    } else drawSkiTraces(actor,model);
  }
  if(finishZone){
    for(const [index,other] of finishZone.skiers.entries()){
      const extra=finishSkier(other,other.action,finishZone.time,index+1,!!reducedArcMotion?.matches);
      model.push(...extra.faces);
      podium.push({rig:extra.rig,appearance:other.appearance});
    }
  }
  if(ceremony)awardConfetti(model);
  drawLift(visualTime,model);
  if(!ceremony&&!openingFilm)drawWindStreamers(actor,model);
  visibleLeadFaces.length=0;
  laserPulseState.strength=0;
  if(afterJump&&!openingFilm&&!replay&&!ceremony&&!cpuShow) updateFootprints(actor,afterJump);
  const recordDistance=displayRecordDistance();
  if(!ceremony) drawLeadLine(actor,visibleLeadFaces,recordDistance);
  const awardFlags=ceremony?{...resultsVenue(),time:ceremony.still?0:ceremony.time,
    codes:ceremony.medallists.slice(0,3).map(row=>row.country)}:null;
  const gate=actor.gate??defaultGate,benchX=startGateX(gate);
  buildStartBench(gate);
  const startNearby=!ceremony&&(Math.abs(actor.x-benchX)<85||eye[0]<benchX+45);
  const showBackdrop=startNearby;
  if(publicStart&&Math.abs(actor.x-benchX)<22&&['ready','waiting','inrun'].includes(actor.state)) addGateQueue(actor,model,podium,!!rig,benchX);
  const startParts=startNearby?[startBench,startDeck,startBackdrop,startSeat]:[];
  const overlays=[displayRecordFaces(recordDistance),visibleLeadFaces,startNearby?startDecals:emptyOverlay,showBackdrop?startTitle:emptyOverlay,
    !replay||actor.state==='result'?eventScreenFaces:emptyOverlay,!replay?afterJump?.footprints||emptyOverlay:emptyOverlay];
  if(!rig) for(const faces of [...overlays,...startParts]) model.push(...faces);
  const contact=skiContact(actor),shadow=jumperShadow(actor);
  if(!rig) snowSpray(actor,model,contact);
  else if(contact.impact&&!contact.fall&&contact.skid<=.035)contact.landingPaths=landingPaths(actor);
  if(gpu) {
    const appearance=actor.appearance||(replay?recording.athlete:draftOutfit||currentJumper());
    const weather=replay?recording.conditions:conditions;
    const screen=gpuFrameScreen;
    screen.clip=boardReplay(actor);screen.build=boardSkier;screen.x=boardX*hillScale-.15;
    screen.y=(boardY+2.72)*hillHeight+3.26*hillWidth;screen.width=11.6*hillWidth;
    screen.name=appearance.name||activeHill.name;
    screen.result=actor.state==='result'&&Number.isFinite(actor.points)?
      num(actor.distance)+' m   '+num(actor.points)+' pkt':actor.state==='outrun'?
      num(actor.distance)+' m':activeHill.name;
    const sceneCheck=actor.state+'/'+activeHill.id+'/'+width+'/'+height+'/'+conditions.day+'/'+conditions.weather+'/'+cameraSettings.quality;
    const checkScene=lastSceneCheck!==sceneCheck;
    Object.assign(gpuFrameSettings,cameraSettings);
    gpuFrameSettings.still=!!reducedArcMotion?.matches;
    gpuFrameSettings.renderScale=cameraSettings.adaptive?renderScale.factor:1;
    const hillFrame=gpuFrameHill;
    hillFrame.hillId=activeHill.id;hillFrame.view=view;hillFrame.screen=screen;hillFrame.awardFlags=awardFlags;
    hillFrame.finishZone=finishZone;hillFrame.fireworks=fireworks;hillFrame.checkScene=checkScene;hillFrame.snowRuns=snowRuns;
    hillFrame.excludeRun=replay?recording?.tracks:null;hillFrame.scale=hillScale;hillFrame.height=hillHeight;
    hillFrame.athlete=appearance;hillFrame.podium=podium;hillFrame.overlays=overlays;hillFrame.startParts=startParts;
    hillFrame.cheer=crowdReaction(actor);hillFrame.contact=contact;hillFrame.shadow=shadow;
    hillFrame.laserPulse=laserPulseState;hillFrame.replayDirected=Boolean((replay?.directed&&!replay?.fps)||tvCPU);
    hillFrame.firstPerson=firstPerson;
    try {
      if(gpu.isContextLost?.())throw Error('Utracony kontekst WebGL');
      gpu.frame(viewFrame,model,actor,rig,gpuFrameSettings,weather,visualTime,hillFrame);
      lastSceneCheck=sceneCheck;
      return;
    } catch(error) {
      console.warn('Tryb zgodności grafiki:',error);
      dropRenderer();
      if(rig) {render(elapsed,blend,visualTime);return;}
    }
  }
  const polygons=[];
  const paintShadow=shadow&&canvasShadow(shadow,viewFrame);
  for(const [index,{list,color,material}] of [...worldFaces,...model].entries()) {
    if(!list)continue; // Model placement descriptors are consumed only by WebGL.
    const projected=list.map(p=>{const v=p.map((n,i)=>n-eye[i]);return [dot(v,right),dot(v,up),dot(v,forward)];});
    const near=.35;
    if(projected.every(p=>p[2]<near)) continue;
    const clip=[];
    for(let i=0;i<projected.length;i++) {
      const a=projected[i], b=projected[(i+1)%projected.length];
      if(a[2]>=near) clip.push(a);
      if((a[2]>=near)!==(b[2]>=near)){const t=(near-a[2])/(b[2]-a[2]);clip.push([mix(a[0],b[0],t),mix(a[1],b[1],t),near]);}
    }
    const screen=clip.map(([x,y,z])=>[centerX+focal*x/z,centerY-focal*y/z]);
    if(screen.every(p=>p[0]<0)||screen.every(p=>p[0]>width)||screen.every(p=>p[1]<0)||screen.every(p=>p[1]>height)) continue;
    const depth=clip.reduce((sum,p)=>sum+p[2],0)/clip.length;
    // The canvas painter sorts whole faces, including snow tiles larger than the stage.
    const foreground=actor.ceremony&&(index>=worldFaces.length||index>=podiumStageStart&&index<podiumStageEnd);
    const receivesShadow=paintShadow&&material===2&&list.some(([x])=>
      Math.abs(x-shadow.x)<3*shadow.spread+3);
    polygons.push({screen,color,depth,foreground:Number(foreground),receivesShadow});
  }
  sky();
  polygons.sort((a,b)=>a.foreground-b.foreground||b.depth-a.depth);
  for(const poly of polygons) {
    path(poly.screen,poly.color);
    if(poly.receivesShadow) paintShadow(poly.screen);
  }
}
const flakes=Array.from({length:348},(_,i)=>{
  const hash=k=>{const value=Math.sin((i+31)*(k+9)*78.233)*43758.5453;return value-Math.floor(value);};
  return {x:hash(0),y:hash(1),size:hash(2),phase:hash(3)*Math.PI*2};
});
let snowClock=null,snowDrift=0;
function drawSnow(time,actor=s,weather=conditions) {
  if(!snowContext||!width||!height||gpu?.usesRig) return;
  const elapsed=snowClock===null?0:clamp(time-snowClock,0,.05);
  snowClock=time;
  const across=(actor.wind*windView.z+actor.windSide*windView.x)/Math.max(.1,Math.hypot(windView.x,windView.z));
  snowDrift+=(8+across*31)*elapsed;
  snowContext.clearRect(0,0,width,height);
  const density=cameraSettings.adaptive?renderScale.factor:1;
  const count=Math.round((weather.snowfall??1)*density*Math.min(flakes.length,Math.max(120,Math.round(width*height/3900))));
  const wrap=(value,span)=>((value%span)+span)%span;
  const night=weather.day==='night';
  for(let layer=0;layer<3;layer++) {
    const depth=layer/2;
    snowContext.beginPath();
    for(let i=layer;i<count;i+=3) {
      const f=flakes[i],speed=32+depth*89+f.size*25;
      const x=wrap(f.x*(width+20)+snowDrift*(.45+depth*.85)+Math.sin(time*1.6+f.phase)*9,width+20)-10;
      const y=wrap(f.y*(height+20)+time*speed,height+20)-10;
      snowContext.moveTo(x,y);
      snowContext.lineTo(x+(.5+depth*2.5),y+(.8+f.size*1.7+depth*5.1));
    }
    snowContext.lineCap='round';
    snowContext.lineWidth=1.8+depth*2.6;
    snowContext.strokeStyle=night?'#25405a66':'#405c7138';
    snowContext.stroke();
    snowContext.lineWidth=.75+depth*1.75;
    snowContext.strokeStyle=['#eff8fd9c','#f6fbffbf','#ffffffeb'][layer];
    snowContext.stroke();
  }
}
const renderScaleSteps=[1,.87,.75,.65,.56];
function adaptiveRenderScale() {
  let level=0,quiet=0,samples=0,slow=0,time=0,fast=0,stalls=0;
  function clearWindow() {samples=slow=time=stalls=0;}
  function pause() {clearWindow();fast=0;}
  return {
    get factor(){return renderScaleSteps[level];},
    reset(){level=quiet=0;pause();},
    pause,
    observe(interval) {
      if(interval<=0) return false;
      const duration=Math.min(interval,120);
      quiet=Math.max(0,quiet-duration);
      time+=duration;samples++;slow+=Number(interval>=20);
      if(interval>=65)stalls++;
      // A single missed frame can be a shader upload. Sustained stalls need a faster response.
      if(stalls>=5&&!quiet&&level<renderScaleSteps.length-1) {
        level++;quiet=1100;pause();return true;
      }
      if(samples<12||time<740) return false;
      const pressured=slow/samples>=.35&&time/samples>=19.5;
      const steady=slow/samples<=.10&&time/samples<=18;
      fast=steady?fast+time:0;
      clearWindow();
      if(pressured&&!quiet&&level<renderScaleSteps.length-1) {
        level++;quiet=950;return true;
      }
      if(fast>=2700&&!quiet&&level>0) {
        level--;fast=0;quiet=850;return true;
      }
      return false;
    }
  };
}
const gpuFrameSettings={},gpuFrameHill={},gpuFrameScreen={};
const renderScale=adaptiveRenderScale();
const isCoarsePointer=()=>Boolean(window.matchMedia?.('(pointer: coarse)').matches);
function resizeScene() {
  const high=cameraSettings.quality>=2,low=cameraSettings.quality===0,coarse=isCoarsePointer();
  const pixelCap=cameraSettings.quality===3?8294400:high?(coarse?2400000:4608000):(coarse?1350000:2073600);
  const budgetRatio=Math.sqrt(pixelCap/Math.max(1,width*height));
  const maxDpr=coarse?(high?1.65:1.25):(high?2:1.35);
  const normalRatio=low?Math.min(.76,budgetRatio):Math.min(devicePixelRatio||1,maxDpr,budgetRatio);
  ratio=cameraSettings.adaptive&&gpu?.usesRig?clamp(normalRatio*renderScale.factor,Math.min(.58,normalRatio),normalRatio):normalRatio;
  if(gpu) {
    if(gpu.resize) gpu.resize(width,height,ratio);
    else {gpu.layer.width=Math.round(width*ratio);gpu.layer.height=Math.round(height*ratio);}
    return;
  }
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);
}
function resize() {
  if(frameFrozen) return;
  const viewport=stage??canvas;
  const nextWidth=viewport.clientWidth,nextHeight=viewport.clientHeight;
  if(!nextWidth||!nextHeight) return;
  if(width&&stage?.dataset.touchControls!==undefined&&(width>height)!==(nextWidth>nextHeight)) clearHeldControls();
  width=nextWidth;height=nextHeight;
  const snowRatio=Math.min(devicePixelRatio||1,1.5);
  snowCanvas.width=Math.round(width*snowRatio);
  snowCanvas.height=Math.round(height*snowRatio);
  snowContext?.setTransform(snowRatio,0,0,snowRatio,0,0);
  renderScale.pause();
  resizeScene();
  cameraReset=true;
}
function resizeViewport() {
  const viewport=stage??canvas;
  if(width!==viewport.clientWidth||height!==viewport.clientHeight) resize();
}

const controlKeys={KeyW:'up',KeyS:'down',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyQ:'rollLeft',KeyE:'rollRight'};
const touchSteeringButtons=[['lower','down'],['raise','up'],['balance-left','left'],['balance-right','right']];
const heldSteering=key=>down.has(key)||touchHeld.has(key);
const tilt={enabled:false,pending:false,status:'off',screenAngle:null,neutral:null,sample:null,stamp:-Infinity,rate:0};
const screenAngle=()=>((window.screen?.orientation?.angle??window.orientation??0)%360+360)%360;
const angleDelta=(from,to)=>((to-from+540)%360)-180;
function receiveTilt(event) {
  if(document.hidden||!Number.isFinite(event.beta)||!Number.isFinite(event.gamma)) return;
  const angle=screenAngle(),heading=radians(angle),beta=radians(event.beta),gamma=radians(event.gamma);
  // Project gravity onto the screen's vertical axis so landscape works in both directions.
  const vertical=Math.sin(beta)*Math.cos(heading)-Math.cos(beta)*Math.sin(gamma)*Math.sin(heading);
  const normal=Math.cos(beta)*Math.cos(gamma);
  if(Math.hypot(vertical,normal)<.08) return;
  const now=performance.now();
  const stale=now-tilt.stamp>500;
  tilt.sample=Math.atan2(vertical,normal)*180/Math.PI;
  if(stale||tilt.neutral===null||angle!==tilt.screenAngle) {
    tilt.neutral=tilt.sample;
    tilt.rate=0;
  }
  tilt.screenAngle=angle;
  tilt.stamp=now;
  if(stale||tilt.status!=='active') {
    tilt.status='active';
    updateTiltPanel();
  }
}
function tiltSteering(dt) {
  if(!tilt.enabled) return 0;
  if(tilt.screenAngle!==screenAngle()||tilt.neutral===null||performance.now()-tilt.stamp>500) {
    tilt.rate=0;
    return 0;
  }
  const delta=angleDelta(tilt.neutral,tilt.sample);
  const strength=clamp((Math.abs(delta)-3)/19,0,1);
  const direction=controls.tiltInvert?-1:1;
  const target=Math.sign(delta)*strength*45*direction;
  tilt.rate=mix(tilt.rate,target,-Math.expm1(-dt/.075));
  return tilt.rate;
}
function updateTiltPanel() {
  if($('panel').dataset.kind!=='controls') return;
  const toggle=$('tilt-toggle'),calibrate=$('tilt-calibrate'),status=$('tilt-status');
  if(!toggle||!calibrate||!status) return;
  toggle.textContent=tilt.enabled?'Wyłącz przechył':'Włącz przechył';
  toggle.disabled=tilt.pending;
  calibrate.disabled=!tilt.enabled||tilt.status!=='active'||performance.now()-tilt.stamp>500;
  status.textContent=({
    off:'Przyciski ekranowe są zawsze dostępne.',
    waiting:'Trzymaj telefon w wygodnej pozycji i lekko nim porusz.',
    active:'Przechył aktywny. Przytrzymaj telefon nieruchomo i wybierz „Wycentruj”, aby ustawić pozycję neutralną.',
    unavailable:'Przeglądarka nie udostępniła czujnika ruchu. Użyj przycisków ekranowych.',
    denied:'Przeglądarka odmówiła dostępu do czujnika ruchu. Użyj przycisków ekranowych.'
  })[tilt.status];
}
let tiltTimeout;
async function toggleTilt() {
  if(tilt.pending) return;
  if(tilt.enabled) {
    window.removeEventListener('deviceorientation',receiveTilt);
    clearTimeout(tiltTimeout);
    Object.assign(tilt,{enabled:false,status:'off',neutral:null,stamp:-Infinity,rate:0});
    updateTiltPanel();
    return;
  }
  const sensor=window.DeviceOrientationEvent;
  if(window.isSecureContext===false||!sensor) {
    tilt.status='unavailable';updateTiltPanel();return;
  }
  tilt.pending=true;
  updateTiltPanel();
  try {
    if(typeof sensor.requestPermission==='function'&&await sensor.requestPermission()!=='granted') {
      tilt.status='denied';
      return;
    }
    tilt.enabled=true;
    tilt.status='waiting';
    window.addEventListener('deviceorientation',receiveTilt);
    tiltTimeout=setTimeout(()=>{
      if(tilt.status==='waiting') {tilt.status='unavailable';updateTiltPanel();}
    },2500);
  } catch {
    tilt.enabled=false;
    tilt.status='denied';
  } finally {
    tilt.pending=false;
    updateTiltPanel();
  }
}
function clearTouchButtons() {
  for(const [id,key] of touchSteeringButtons) {
    const button=$(id),pointer=touchHeld.get(key);
    if(pointer!==undefined&&button.hasPointerCapture?.(pointer)) button.releasePointerCapture(pointer);
    delete button.dataset.held;
  }
  touchHeld.clear();
}
function clearHeldControls() {
  down.clear();
  clearTouchButtons();
  tilt.rate=0;
  if(s) {s.inrunMouse=0;s.mouseRoll=0;}
}
$('meet-intro').addEventListener('click',endOpening);
window.addEventListener('keydown',e=>{
  if(videoJob)return;
  if(e.altKey&&e.code==='Enter'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&fullscreenSupported()) {
    e.preventDefault();
    toggleFullscreen();
    return;
  }
  if(openingFilm){
    e.preventDefault();
    if(!e.repeat&&['Space','Escape','Enter'].includes(e.code))endOpening();
    return;
  }
  if($('panel').open||e.altKey||e.ctrlKey||e.metaKey) return;
  if(e.code==='KeyZ'&&$('intro').hidden&&!e.target?.matches?.('input:not([type="range"]),select,textarea,[contenteditable]')) {
    e.preventDefault();
    if(!e.repeat) setFrameFrozen(!frameFrozen);
    return;
  }
  if(replay&&e.code==='Escape') {closeReplay();return;}
  if(ceremony&&e.code==='Escape') {closePodium();return;}
  if(e.code==='Escape'&&!e.repeat&&$('intro').hidden&&!onlineLive) {
    e.preventDefault();
    returnToMenu();
    return;
  }
  if(frameFrozen) {
    if(e.target!==$('footer-controls')&&(controlKeys[e.code]||e.code==='Space'||e.code==='Enter')) e.preventDefault();
    return;
  }
  if(e.target?.matches?.('input,select,textarea,[contenteditable]')||
    e.target?.closest?.('#gate-standings,#result-standings,#result-details,#phone-result-tabs,#phone-result-more')) return;
  if(controlKeys[e.code]){e.preventDefault();down.add(controlKeys[e.code]);}
  if(e.code==='Space'&&!(e.target instanceof HTMLButtonElement)){
    e.preventDefault();
    if(!e.repeat) {
      if(replay) toggleReplay();
      else if(!$('intro').hidden&&activeMenuTab==='career') {
        const button=$('menu-career');
        if(!button.hidden&&!button.disabled) button.click();
      } else if(!$('intro').hidden&&activeMenuTab==='online') {
        const button=$('menu-online');
        if(!button.hidden&&!button.disabled) button.click();
      } else action('telemark',e.timeStamp);
    }
  }
  if(e.code==='KeyR'&&!e.repeat) resetAttempt();
  if(e.repeat) return;
  if(/^Digit[1-9]$/.test(e.code)) {
    const index=Number(e.code.at(-1))-1;
    if(index<cameraNames.length) useCamera(index);
  }
  if(e.code==='KeyC') useCamera((cameraSettings.view+1)%cameraNames.length);
  if(e.code==='KeyA'||e.code==='KeyD') {
    rotateCamera(e.code==='KeyA'?-15:15);
    saveCamera();
  }
});
window.addEventListener('keyup',e=>down.delete(controlKeys[e.code]));
window.addEventListener('blur',()=>{clearHeldControls();endCameraDrag();});
document.addEventListener?.('visibilitychange',()=>{
  if(document.hidden) {
    clearHeldControls();
    endCameraDrag();
    tilt.stamp=-Infinity;
  }
});
let cameraDrag=null,cameraLockTarget=null;
function beginCameraDrag(e,fromPreview=false) {
  const middle=e.button===1;
  if(middle) e.preventDefault();
  e.target.setPointerCapture(e.pointerId);
  const inReplay=Boolean(replay&&!replay.fps&&!fromPreview);
  cameraDrag={id:e.pointerId,x:e.clientX,y:e.clientY,surface:e.target,fromPreview,inReplay,
    pan:fromPreview&&e.button===0,middle,locked:false};
  if(fromPreview) $('panel').dataset.cameraDrag='';
  if(!middle)return;
  if(cameraSettings.view!==orbitCamera&&!replay&&!openingFilm&&!ceremony&&!draftOutfit) {
    useCamera(orbitCamera);
    cameraReset=true;
    if(fromPreview) {$('view').value=String(orbitCamera);syncCameraSliders();}
  }
  // Pointer capture remains the fallback if the browser blocks Pointer Lock.
  if(!cameraLockTarget&&e.target.requestPointerLock) {
    cameraLockTarget=e.target;
    try {
      e.target.requestPointerLock()?.catch(()=>{cameraLockTarget=null;});
    } catch {cameraLockTarget=null;}
  }
}
function moveCameraDrag(e) {
  if(cameraDrag?.id!==e.pointerId) return false;
  const dx=cameraDrag.locked?(e.movementX||0):e.clientX-cameraDrag.x;
  const dy=cameraDrag.locked?(e.movementY||0):e.clientY-cameraDrag.y;
  if(cameraDrag.inReplay) {
    replayOrbit.yaw-=dx*.0082;
    replayOrbit.pitch=clamp(replayOrbit.pitch+dy*.0056,-.55,.95);
    cameraReset=true;
  } else if(cameraDrag.pan) {
    const {freeWidth,freeHeight}=cameraPreviewArea();
    cameraSettings.frameX=clamp(cameraSettings.frameX+100*dx/freeWidth,-frameLimit,frameLimit);
    cameraSettings.frameY=clamp(cameraSettings.frameY+100*dy/freeHeight,-frameLimit,frameLimit);
  } else {
    rotateCamera(-dx*.48);
    cameraSettings.height=clamp(cameraSettings.height+dy*.055,-6,12);
  }
  cameraDrag.x=e.clientX;
  cameraDrag.y=e.clientY;
  if(cameraDrag.fromPreview) syncCameraSliders();
  return true;
}
function endCameraDrag(e) {
  if(!cameraDrag||(e&&cameraDrag.id!==e.pointerId)) return;
  if(e?.type==='lostpointercapture'&&cameraDrag.locked)return;
  const {id,surface,fromPreview,locked,inReplay}=cameraDrag;
  cameraDrag=null;
  if(locked&&document.pointerLockElement===surface)document.exitPointerLock();
  if(surface.hasPointerCapture?.(id)) surface.releasePointerCapture(id);
  if(fromPreview) delete $('panel').dataset.cameraDrag;
  if(!inReplay) saveCamera();
}
document.addEventListener?.('pointerlockchange',()=>{
  if(document.pointerLockElement&&document.pointerLockElement===cameraLockTarget) {
    if(cameraDrag?.surface===cameraLockTarget&&cameraDrag.middle)cameraDrag.locked=true;
    else document.exitPointerLock();
  } else if(!document.pointerLockElement) {
    cameraLockTarget=null;
    if(cameraDrag?.locked)endCameraDrag();
  }
});
document.addEventListener?.('pointerlockerror',()=>{cameraLockTarget=null;});
window.addEventListener('mouseup',e=>{if(e.button===1&&cameraDrag?.middle)endCameraDrag();});
const gameSurface=element=>element===canvas||element===gpu?.layer;
stage?.addEventListener('mousedown',e=>{
  if(!gameSurface(e.target)||e.altKey||$('panel').open) return;
  if(e.button===1){e.preventDefault();return;}
  if(s.state==='waiting'&&e.button===0) {action('telemark',e.timeStamp);return;}
  if(!controls.mouse||(e.button!==0&&e.button!==2)) return;
  const both=(e.buttons&3)===3;
  if(s.state==='inrun'||s.state==='flight') action(both?'both':'telemark',e.timeStamp,'mouse',both?0:e.button===0?-1:1);
});
function zoomCameraWithWheel(e,fromPreview=false) {
  if(e.ctrlKey||e.metaKey||!e.deltaY) return;
  e.preventDefault();
  const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height:1);
  if(replay&&!replay.fps&&!fromPreview) {
    replayOrbit.zoom=clamp(replayOrbit.zoom*Math.exp(clamp(pixels,-180,180)*.0019),.40,3.0);
    cameraReset=true;
    return;
  }
  const next=clamp(cameraSettings.zoom*Math.exp(-clamp(pixels,-180,180)*.0018),minZoom,maxZoom);
  cameraSettings.zoom=Math.round(next*10)/10;
  if(fromPreview) syncCameraSliders();
  saveCamera();
}
stage?.addEventListener('dblclick',e=>{
  if(replay&&!replay.fps&&gameSurface(e.target)&&!$('panel').open) resetReplayOrbit();
});
stage?.addEventListener('wheel',e=>{
  if(gameSurface(e.target)&&!$('panel').open) zoomCameraWithWheel(e);
},{passive:false});
stage?.addEventListener('contextmenu',e=>{
  if(controls.mouse&&gameSurface(e.target)&&(s.state==='inrun'||s.state==='flight')) e.preventDefault();
});
stage?.addEventListener('pointerdown',e=>{
  if(!gameSurface(e.target)||frameFrozen) return;
  if((e.button!==0&&e.button!==1)||cameraDrag) return;
  if(s.state==='waiting'&&e.button===0&&!e.altKey) return;
  if(controls.mouse&&e.pointerType==='mouse'&&(s.state==='flight'||s.state==='inrun')&&e.button===0&&!e.altKey) return;
  beginCameraDrag(e);
});
stage?.addEventListener('pointermove',e=>{
  if(frameFrozen) return;
  if(moveCameraDrag(e)) return;
  if(controls.mouse&&e.pointerType==='mouse'&&!e.altKey&&gameSurface(e.target)&&!$('panel').open) {
    if(s.state==='inrun') {
      if(s.tick>=inrunFocusTime) {
        const correction=(e.movementY||0)*(controls.invert?1:-1)*.009*controls.sensitivity/100;
        s.inrunMouse=clamp(s.inrunMouse+correction,-.22,.22);
      }
    } else if(s.state==='flight') {
      steerWithMouse(e.movementY||0);
      steerRollWithMouse(e.movementX||0,e.movementY||0);
    }
  }
});
// An open modal makes the scene inert. Its backdrop re-targets pointer input to the dialog.
function isOutsidePanelDialog(e) {
  if(e.target!==$('panel')) return false;
  const bounds=$('panel').getBoundingClientRect();
  return e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom;
}
function isCameraPreviewEvent(e) {
  return cameraPanelOpen()&&isOutsidePanelDialog(e);
}
function isAthletePreviewEvent(e) {
  return Boolean(draftOutfit&&s.state==='ready')&&isOutsidePanelDialog(e);
}
function syncAthletePreviewSliders() {
  const angle=Math.round(((athletePreview.angle%360)+360)%360);
  athletePreview.angle=angle;
  const orbit=$('athlete-orbit'),zoom=$('athlete-zoom');
  if(orbit){orbit.value=String(angle);$('athlete-orbit-value').textContent=formatRange(angle,'°');}
  if(zoom){const z=Math.round(athletePreview.zoom);zoom.value=String(z);$('athlete-zoom-value').textContent=formatRange(z,'%');}
}
let athleteDrag=null;
const previewTouches=new Map();
let previewPinch=null;
function pinchStats() {
  const pts=[...previewTouches.values()];
  if(pts.length<2) return null;
  const dx=pts[1].x-pts[0].x,dy=pts[1].y-pts[0].y;
  return {dist:Math.hypot(dx,dy),cx:(pts[0].x+pts[1].x)/2,cy:(pts[0].y+pts[1].y)/2};
}
$('panel').addEventListener('wheel',e=>{
  if(isCameraPreviewEvent(e)) {
    zoomCameraWithWheel(e,true);
    followUntil=performance.now()+250;
  } else if(isAthletePreviewEvent(e)&&e.deltaY&&!e.ctrlKey&&!e.metaKey) {
    e.preventDefault();
    const pixels=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?height:1);
    athletePreview.zoom=clamp(athletePreview.zoom*Math.exp(-clamp(pixels,-180,180)*.002),70,130);
    athletePreview.dirty=true;
    syncAthletePreviewSliders();
  }
},{passive:false});
$('panel').addEventListener('mousedown',e=>{
  if(e.button===1&&(isCameraPreviewEvent(e)||isAthletePreviewEvent(e))) e.preventDefault();
});
$('panel').addEventListener('pointerdown',e=>{
  if(frameFrozen) return;
  if(e.pointerType==='touch') {
    const camMode=isCameraPreviewEvent(e),athMode=isAthletePreviewEvent(e);
    if(!camMode&&!athMode) return;
    e.preventDefault();
    previewTouches.set(e.pointerId,{x:e.clientX,y:e.clientY,mode:camMode?'camera':'athlete'});
    try{$('panel').setPointerCapture?.(e.pointerId);}catch{}
    if(previewTouches.size>=2) previewPinch=pinchStats();
    $('panel').dataset.cameraDrag='';
    return;
  }
  if(cameraDrag||athleteDrag||(e.button!==0&&e.button!==1)) return;
  if(isCameraPreviewEvent(e)) {
    e.preventDefault();
    if(e.button===0&&e.shiftKey) {
      cameraDrag={id:e.pointerId,x:e.clientX,y:e.clientY,surface:e.target,fromPreview:true,pan:false,middle:false,locked:false};
      $('panel').dataset.cameraDrag='';
      try{e.target.setPointerCapture?.(e.pointerId);}catch{}
    } else beginCameraDrag(e,true);
    followUntil=performance.now()+250;
  } else if(isAthletePreviewEvent(e)) {
    e.preventDefault();
    athleteDrag={id:e.pointerId,x:e.clientX,y:e.clientY,surface:e.target};
    $('panel').dataset.cameraDrag='';
    try{e.target.setPointerCapture?.(e.pointerId);}catch{}
  }
});
$('panel').addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'&&previewTouches.has(e.pointerId)) {
    const prev=previewTouches.get(e.pointerId);
    const dx=e.clientX-prev.x,dy=e.clientY-prev.y;
    prev.x=e.clientX;prev.y=e.clientY;
    if(previewTouches.size>=2) {
      const next=pinchStats();
      if(previewPinch&&next&&previewPinch.dist>10) {
        const scale=next.dist/previewPinch.dist;
        if(prev.mode==='camera') {
          cameraSettings.zoom=Math.round(clamp(cameraSettings.zoom*scale,minZoom,maxZoom)*10)/10;
          const {freeWidth,freeHeight}=cameraPreviewArea();
          cameraSettings.frameX=clamp(cameraSettings.frameX+100*(next.cx-previewPinch.cx)/freeWidth,-frameLimit,frameLimit);
          cameraSettings.frameY=clamp(cameraSettings.frameY+100*(next.cy-previewPinch.cy)/freeHeight,-frameLimit,frameLimit);
          syncCameraSliders();
          followUntil=performance.now()+250;
        } else {
          athletePreview.zoom=clamp(athletePreview.zoom*scale,70,130);
          athletePreview.dirty=true;
          syncAthletePreviewSliders();
        }
      }
      previewPinch=next;
    } else if(prev.mode==='camera') {
      rotateCamera(-dx*.48);
      cameraSettings.height=clamp(cameraSettings.height+dy*.055,-6,12);
      syncCameraSliders();
      followUntil=performance.now()+250;
    } else {
      athletePreview.angle=athletePreview.angle-dx*.65;
      athletePreview.pitch=clamp((athletePreview.pitch??14)+dy*.45,-6,62);
      athletePreview.dirty=true;
      syncAthletePreviewSliders();
    }
    return;
  }
  if(cameraDrag?.fromPreview) {
    moveCameraDrag(e);
    followUntil=performance.now()+250;
  } else if(athleteDrag?.id===e.pointerId) {
    const dx=e.clientX-athleteDrag.x,dy=e.clientY-athleteDrag.y;
    athleteDrag.x=e.clientX;
    athleteDrag.y=e.clientY;
    athletePreview.angle=athletePreview.angle-dx*.65;
    athletePreview.pitch=clamp((athletePreview.pitch??14)+dy*.45,-6,62);
    athletePreview.dirty=true;
    syncAthletePreviewSliders();
  }
});
function endPreviewInput(e) {
  if(e?.pointerType==='touch'&&previewTouches.has(e.pointerId)) {
    const mode=previewTouches.get(e.pointerId).mode;
    previewTouches.delete(e.pointerId);
    if(previewTouches.size<2) previewPinch=null;
    if(!previewTouches.size) {
      delete $('panel').dataset.cameraDrag;
      if(mode==='camera') saveCamera();
    }
    return;
  }
  if(athleteDrag&&(!e||athleteDrag.id===e.pointerId)) {
    const {id,surface}=athleteDrag;
    athleteDrag=null;
    if(surface.hasPointerCapture?.(id)) surface.releasePointerCapture(id);
    delete $('panel').dataset.cameraDrag;
  }
  endCameraDrag(e);
}
for(const event of ['pointerup','pointercancel','lostpointercapture']) {
  stage?.addEventListener(event,endCameraDrag);
  $('panel').addEventListener(event,endPreviewInput);
}
for(const [id,key] of touchSteeringButtons) {
  const button=$(id);
  button.addEventListener('pointerdown',e=>{
    const lateral=key==='left'||key==='right';
    if(e.button!==0||touchHeld.has(key)||(lateral?s.state!=='inrun':s.state!=='flight')) return;
    e.preventDefault();
    button.setPointerCapture(e.pointerId);
    touchHeld.set(key,e.pointerId);
    button.dataset.held='';
  });
  for(const ev of ['pointerup','pointercancel','lostpointercapture']) button.addEventListener(ev,e=>{
    if(touchHeld.get(key)!==e.pointerId) return;
    touchHeld.delete(key);
    delete button.dataset.held;
  });
  button.addEventListener('keydown',e=>{
    if(e.code!=='Space'&&e.code!=='Enter') return;
    e.preventDefault();
    down.add(key);
  });
  button.addEventListener('keyup',e=>{
    if(e.code==='Space'||e.code==='Enter') down.delete(key);
  });
}
for(const [id,style] of [['action','telemark'],['land-both','both']]) {
  const button=$(id);
  button.addEventListener('pointerdown',e=>{
    if(e.button!==0||button.disabled) return;
    e.preventDefault();
    action(style,e.timeStamp);
  });
  button.addEventListener('click',e=>{
    // Clicks without a pointer support keyboard and assistive technology.
    if(e.detail===0&&!button.disabled) action(style,e.timeStamp);
  });
}
for(const id of ['start','again']) $(id).addEventListener('click',e=>{
  document.activeElement?.blur();action('telemark',e?.timeStamp??null);
});
$('watch-replay').addEventListener('click',()=>openReplay());
$('watch-record-replay').addEventListener('click',()=>openReplay(true));
$('cpu-skip').addEventListener('click',()=>skipCpuJump());
$('cpu-tv').addEventListener('click',()=>{
  if(!cpuShow)return;
  broadcastCPU=!broadcastCPU;
  cpuShow.shot=null;
  $('cpu-tv').setAttribute('aria-pressed',String(broadcastCPU));
  $('cpu-tv').textContent='Realizacja TV';
  cameraReset=true;
});
$('cpu-close').addEventListener('click',()=>skipCpuJump(true));
$('cpu-table').addEventListener('click',showCompetitionTable);
$('show-podium').addEventListener('click',openPodium);
// Render once at the group pose while the WebGL framebuffer is still valid.
// The DOM scoreboard stays outside the photo. The live ceremony resumes at its own time.
$('podium-snapshot').addEventListener('click',()=>{
  if(!ceremony||frameFrozen)return;
  const previous=ceremony;
  const name='Skoki-2027-'+activeHill.id+'-podium.png';
  try {
    ceremony={...previous,time:7.6,photo:true,still:false};
    cameraReset=true;
    render(0,1,7.6);
    const source=gpu?.layer||canvas;
    const photo=document.createElement('canvas');
    photo.width=source.width;photo.height=source.height;
    const pen=photo.getContext('2d');
    pen.drawImage(source,0,0);
    const em=Math.max(9,Math.min(photo.height*.034,photo.width*.029));
    pen.fillStyle='#07343bee';pen.fillRect(0,photo.height-em*2.35,photo.width,em*2.35);
    pen.fillStyle='#97f6df';pen.font='900 italic '+em+'px system-ui';
    pen.fillText('SKOKI 2027',em,photo.height-em*.8);
    pen.fillStyle='#f0fffa';pen.font='700 '+em+'px system-ui';pen.textAlign='right';
    pen.fillText(activeHill.name+' · HS '+activeHill.hs,photo.width-em,photo.height-em*.8,photo.width-10*em);
    photo.toBlob(blob=>{
      if(!blob)return;
      const link=document.createElement('a');
      link.href=URL.createObjectURL(blob);link.download=name;link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    });
  } finally {ceremony=previous;cameraReset=true;}
});
$('podium-close').addEventListener('click',closePodium);
$('competition-table').addEventListener('click',showCompetitionTable);
$('show-venue').addEventListener('click',()=>useCamera(6));
$('replay-close').addEventListener('click',closeReplay);
$('replay-toggle').addEventListener('click',toggleReplay);
$('replay-seek').addEventListener('input',e=>seekReplay(Number(e.target.value)));
$('tv-cut').addEventListener('click',()=>{
  if(!replay?.tvAvailable)return;
  if(replay.fps) {
    replay.fps=false;
    replay.directed=true;
  } else {
    replay.directed=!replay.directed;
  }
  replay.manualRate=false;
  replay.rate=1;
  syncReplayRate(1);
  cameraReset=true;
  updateReplay();
});
$('replay-fps').addEventListener('click',()=>{
  if(!replay||replay.clips)return;
  replay.fps=!replay.fps;
  if(replay.fps) replay.directed=false;
  cameraReset=true;
  updateReplay();
});
$('replay-hide').addEventListener('click',()=>{
  if(!replay)return;
  setReplayPanelHidden(true);
  $('replay-show').focus?.();
});
$('replay-show').addEventListener('click',()=>{
  if(!replay)return;
  setReplayPanelHidden(false);
  $('replay-hide').focus?.();
});
$('replay-rate').addEventListener('click',()=>{
  if(!replay)return;
  const order=[1,.5,.25];
  const idx=order.findIndex(r=>Math.abs(r-replay.rate)<.05);
  replay.rate=order[(idx+1)%order.length];
  replay.manualRate=true;
  syncReplayRate(replay.rate);
});
$('replay-takeoff').addEventListener('click',()=>seekReplayMoment(false));
$('replay-landing').addEventListener('click',()=>seekReplayMoment(true));
$('career-replay-last').addEventListener('click',()=>chooseCareerReplay('last'));
$('career-replay-best').addEventListener('click',()=>chooseCareerReplay('best'));
$('reset').addEventListener('click',resetAttempt);
$('return-menu').addEventListener('click',returnToMenu);
function updateModeMenu() {
  $('start-gate-choice').hidden=!Object.hasOwn(startGates,modeChoice);
  const gateSelect=$('start-gate');
  const rec=recommendedGateForConditions(activeHill,s?.baseWind??0,conditions,modeChoice);
  gateSelect.innerHTML=`<option value="auto">Auto (Jury · ${rec.gate}${rec.shift!==0?' · '+rec.reason:''})</option>`+
    gateNumbers.map(gate=>`<option value="${gate}">${gate}</option>`).join('');
  gateSelect.value=startGates[modeChoice]==null?'auto':String(startGates[modeChoice]);
  $('cup-settings').hidden=modeChoice!=='cup';
  $('hot-seat-settings').hidden=modeChoice!=='hotseat';
  $('hot-seat-course').value=hotSeatCourse;
  $('hot-seat-hills').hidden=hotSeatCourse!=='custom';
  $('hot-seat-players').textContent=`Gracze (${hotSeatProfiles().length})`;
  $('cup-difficulty').value=cupDifficulty;
  $('cup-players').textContent=`Gracze lokalni (${cupProfiles().length})`;
  $('trial-choice').hidden=modeChoice==='training';
  $('mode-details').hidden=modeChoice==='training';
  $('mode-details').textContent=({
    contest:'Dwie serie na wybranej skoczni.',
    hotseat:'2–8 osób, po dwa skoki na każdej skoczni. Po skoku przekaż sterowanie kolejnej osobie.',
    cup:`Sezon 2026/27 · 50 rywali CPU · ${cupCalendar.length} konkursów indywidualnych.`,
    tour:'4 skocznie · kwalifikacje, pojedynki KO i suma punktów za skoki.'
  })[modeChoice]||'';
  const localHills=modeChoice==='hotseat'?hotSeatHills():null;
  const opener=modeChoice==='cup'?cupCalendar[0]:modeChoice==='tour'?{hill:tourHills[0]}:
    localHills&&hotSeatCourse!=='single'?{hill:localHills[0]}:null;
  const hill=opener?.hill??activeHill,record=hillRecord(hill);
  $('menu-hill-name').textContent=(opener?'Pierwszy start · ':'')+hill.name;
  $('menu-hill-size').textContent=`K${hill.k} / HS${hill.hs}${opener?.date?' · '+opener.date:''}`;
  $('menu-hill-record').textContent=record?`Rekord ${num(record)} m`:'Brak rekordu';
  $('menu-hill-pill').textContent=`${hill.name} · HS${hill.hs}`;
  $('menu-hill').hidden=!!opener;
  $('menu-location').hidden=modeChoice!=='cup'&&modeChoice!=='tour'&&modeChoice!=='hotseat';
  $('menu-location').textContent=modeChoice==='cup'?`${cupCalendar.length} konkursów`:
    localHills?localHills.length===1?'Jedna skocznia':`Skocznie · ${localHills.length}`:'4 skocznie';
  $('start-label').textContent=modeChoice==='training'?`Rozpocznij trening · ${activeHill.name}`:
    modeChoice==='contest'?`Start konkursu · ${activeHill.name} (HS${activeHill.hs})`:
    modeChoice==='cup'?'Rozpocznij Puchar Świata':
    modeChoice==='tour'?'Start Turnieju 4 Skoczni':
    `Start Hot Seat · ${hotSeatProfiles().length} graczy`;
  updateSeriesSummary();
}
$('start-gate').addEventListener('change',e=>{
  const gate=e.target.value==='auto'?null:Number(e.target.value);
  if(!Object.hasOwn(startGates,modeChoice)||(gate!==null&&!gateNumbers.includes(gate))||s.state!=='ready') return;
  startGates[modeChoice]=gate;
  remember(startGateKey,startGates);
  s.gate=selectedGate();
  s.x=startGateX(s.gate);
  s.y=ramp(s.x);
  cameraReset=true;
  updateSeriesSummary();
});
$('game-mode').addEventListener('change',e=>{
  if(Object.hasOwn(modeNames,e.target.value)) modeChoice=e.target.value;
  if(s.state==='ready') {
    s.gate=selectedGate();
    s.x=startGateX(s.gate);
    s.y=ramp(s.x);
    cameraReset=true;
  }
  updateModeMenu();
});
$('trial-jump').addEventListener('change',e=>{trialChoice=e.target.checked;updateSeriesSummary();});
$('menu-series-toggle').addEventListener('click',()=>{
  const drawer=$('menu-series-drawer');
  const open=drawer.hidden;
  drawer.hidden=!open;
  $('menu-series-toggle').setAttribute('aria-expanded',String(open));
  $('menu-series-toggle').textContent=open?'Ukryj':'Zmień';
});
for(const tab of menuTabs) {
  const button=$('menu-tab-'+tab);
  button.addEventListener('click',()=>selectMenuTab(tab));
  button.addEventListener('keydown',event=>{
    if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight') return;
    event.preventDefault();
    const next=menuTabs[(menuTabs.indexOf(tab)+(event.key==='ArrowRight'?1:-1)+menuTabs.length)%menuTabs.length];
    selectMenuTab(next);
    $('menu-tab-'+next).focus();
  });
}
$('menu-online-edit').addEventListener('click',()=>athletePanel());
$('cup-calendar').addEventListener('click',()=>{
  showPanel('Puchar Świata 2026/27','<ol id="cup-calendar-list"></ol>');
  for(const {hill,date} of cupCalendar) {
    const item=document.createElement('li');
    item.textContent=`${date} · ${hill.name} · K${hill.k} / HS${hill.hs}`;
    $('cup-calendar-list').append(item);
  }
});
$('cup-difficulty').addEventListener('change',e=>{
  if(!Object.hasOwn(cupDifficulties,e.target.value)) return;
  cupDifficulty=e.target.value;
  try {localStorage.setItem('podmuch-cup-difficulty',JSON.stringify(cupDifficulty));} catch {}
});
$('hot-seat-course').addEventListener('change',event=>{
  if(!['single','tour','custom'].includes(event.target.value))return;
  hotSeatCourse=event.target.value;
  saveHotSeat();
  updateModeMenu();
});
$('hot-seat-hills').addEventListener('click',()=>{
  showPanel('Skocznie turnieju',`<div class="settings-row">
    <label for="hot-seat-hill-choice">Skocznia</label><select id="hot-seat-hill-choice"></select>
    <button id="hot-seat-hill-add" type="button">Dodaj</button></div>
    <ol id="hot-seat-route" class="hot-seat-route"></ol>
    <button id="hot-seat-hills-done" class="primary" type="button">Gotowe</button>`,'hotseat');
  const available=[...starterHills,...savedHills];
  const known=new Set(available.map(hill=>hill.id));
  const selected=hotSeatHillIds.filter(id=>known.has(id));
  if(!selected.length)selected.push(activeHill.id);
  const choice=$('hot-seat-hill-choice');
  function paint() {
    const list=$('hot-seat-route');
    list.textContent='';
    choice.textContent='';
    for(const hill of available.filter(hill=>!selected.includes(hill.id))) {
      const option=document.createElement('option');
      option.value=hill.id;
      option.textContent=`${hill.name} · HS${hill.hs}`;
      choice.append(option);
    }
    $('hot-seat-hill-add').disabled=selected.length===available.length;
    selected.forEach((id,index)=>{
      const hill=available.find(hill=>hill.id===id);
      const item=document.createElement('li'),actions=document.createElement('div');
      item.textContent=`${hill.name} · HS${hill.hs}`;
      actions.className='settings-buttons';
      for(const [text,offset] of [['W górę',-1],['W dół',1],['Usuń',0]]) {
        const button=document.createElement('button');
        const target=index+offset;
        button.type='button';
        button.textContent=text;
        button.setAttribute('aria-label',`${text} · ${hill.name}`);
        button.disabled=offset?target<0||target>=selected.length:selected.length===1;
        button.addEventListener('click',()=>{
          if(offset)[selected[index],selected[target]]=[selected[target],selected[index]];
          else selected.splice(index,1);
          paint();
          $('hot-seat-route').children[offset?target:Math.min(index,selected.length-1)]
            ?.querySelector('button:not(:disabled)')?.focus();
        });
        actions.append(button);
      }
      item.append(actions);
      list.append(item);
    });
  }
  $('hot-seat-hill-add').addEventListener('click',()=>{
    if(known.has(choice.value)&&!selected.includes(choice.value)) {
      selected.push(choice.value);
      paint();
    }
  });
  $('hot-seat-hills-done').addEventListener('click',()=>{
    hotSeatHillIds.splice(0,hotSeatHillIds.length,...selected);
    saveHotSeat();
    updateModeMenu();
    $('panel').close();
  });
  paint();
});
function showHotSeatPlayers(){

  showPanel('Gracze hot seat',`
    <div id="hot-seat-list" class="cup-players"></div>
    <div class="settings-buttons"><button id="hot-seat-add" type="button">Dodaj gracza</button>
    <button id="hot-seat-done" class="primary" type="button">Gotowe</button></div>`,'hotseat');
  function paint() {
    const list=$('hot-seat-list');
    const profiles=hotSeatProfiles();
    list.textContent='';
    profiles.forEach((profile,index)=>{
      const row=document.createElement('div'),label=document.createElement('label'),input=document.createElement('input');
      row.className='hot-seat-player';
      label.textContent=`Gracz ${index+1}`;
      input.type='text';
      input.maxLength=28;
      input.value=profile.name;
      input.addEventListener('input',()=>{
        hotSeatNames[index]=input.value.trim();
        saveHotSeat();
      });
      label.append(input);
      row.append(label);
      const actions=document.createElement('div'),edit=document.createElement('button');
      actions.className='hot-seat-player-actions';
      edit.type='button';
      edit.textContent='Konfiguruj';
      edit.setAttribute('aria-label',`Konfiguruj gracza ${index+1}`);
      edit.addEventListener('click',()=>athletePanel({
        profile:hotSeatProfiles()[index],local:true,onClose:showHotSeatPlayers,
        onSave(next) {
          hotSeatNames[index]=next.name;
          hotSeatOutfits[index]=next;
          return saveHotSeat();
        }
      }));
      actions.append(edit);
      if(profiles.length>2) {
        const remove=document.createElement('button');
        remove.type='button';
        remove.textContent='Usuń';
        remove.setAttribute('aria-label',`Usuń gracza ${index+1}`);
        remove.addEventListener('click',()=>{
          hotSeatNames.splice(0,hotSeatNames.length,...hotSeatProfiles().filter((_,slot)=>slot!==index).map(player=>player.name));
          hotSeatOutfits.splice(index,1);
          saveHotSeat();
          updateModeMenu();
          paint();
        });
        actions.append(remove);
      }
      row.append(actions);
      list.append(row);
    });
    $('hot-seat-add').disabled=profiles.length>=8;
  }
  $('hot-seat-add').addEventListener('click',()=>{
    const index=hotSeatProfiles().length;
    if(index>=8)return;
    const existing=new Set(hotSeatProfiles().map(profile=>profile.name));
    let number=index+1;
    while(existing.has(`Gracz ${number}`))number++;
    hotSeatNames[index]=`Gracz ${number}`;
    saveHotSeat();
    updateModeMenu();
    paint();
    $('hot-seat-list').lastElementChild?.querySelector('input')?.focus();
  });
  $('hot-seat-done').addEventListener('click',()=>$('panel').close());
  paint();
}
$('hot-seat-players').addEventListener('click',showHotSeatPlayers);
$('cup-players').addEventListener('click',()=>{
  showPanel('Gracze lokalni','<p>Wybierz zapisane profile. Każdy skacze po kolei na tym urządzeniu.</p><div id="cup-player-list" class="cup-players"></div><button id="cup-create-player" type="button">Otwórz kreator skoczków</button>');
  const list=$('cup-player-list');
  const add=(profile,slot,isActive)=>{
    const label=document.createElement('label'),input=document.createElement('input'),name=document.createElement('span');
    input.type='checkbox';input.checked=isActive||cupGuestSlots.has(slot);input.disabled=isActive;
    name.textContent=`${profile.name} · ${profile.country}`;
    input.addEventListener('change',()=>{
      if(input.checked) cupGuestSlots.add(slot);
      else cupGuestSlots.delete(slot);
      updateModeMenu();
    });
    label.append(input,name);list.append(label);
  };
  add(athlete,athleteSlot,true);
  athleteRoster.forEach((profile,slot)=>{if(slot!==athleteSlot) add(profile,slot,false);});
  $('cup-create-player').addEventListener('click',()=>{$('panel').close();athletePanel();});
});
let panelOpener=null;
function showPanel(title,body,kind='info') {
  const wasOpen=$('panel').open;
  if(!wasOpen) panelOpener=document.activeElement;
  $('panel').dataset.kind=kind;
  $('panel-dismiss').hidden=kind==='round-results'||kind==='career-story';
  $('panel-close').textContent=kind==='camera'&&s.state==='waiting'?'Wróć na belkę':'Zamknij';
  $('panel-title').textContent=title;
  $('panel-body').innerHTML=body;
  clearHeldControls();
  if(!wasOpen) $('panel').showModal();
  else $('panel').scrollTop=0;
}
function controlsPanel() {
  showPanel('Sterowanie',`
    <div class="mobile-guide">
      <h3>Sterowanie przechyłem</h3>
      <p class="setting-note">Odchyl górną krawędź telefonu od siebie, aby pochylić skoczka. Wróć do pozycji neutralnej, by utrzymać sylwetkę. W trakcie korekty przyciski mają pierwszeństwo.</p>
      <div class="settings-buttons"><button id="tilt-toggle" type="button">Włącz przechył</button><button id="tilt-calibrate" type="button" disabled>Wycentruj</button></div>
      <div class="settings-row"><label><input id="tilt-invert" type="checkbox" ${controls.tiltInvert?'checked':''}> Odwróć kierunek przechyłu</label></div>
      <p id="tilt-status" class="setting-note" role="status"></p>
    </div>
    <div class="controls-guide-grid desktop-guide">
      <section class="controls-guide-group"><h3>Klawiatura</h3><dl>
        <div><dt><kbd>Spacja</kbd> Start, wybicie i telemark</dt><dd>Na belce rusza skoczka, na końcu progu daje pełne wybicie, a tuż nad zeskokiem przygotowuje telemark.</dd></div>
        <div><dt><kbd>←</kbd> <kbd>→</kbd> Rozbieg i pochylenie w locie</dt><dd>Na rozbiegu korygują balans. Za progiem aktywnie nakryj narty (<kbd>←</kbd>/<kbd>S</kbd>), by złapać poduszkę.</dd></div>
        <div><dt><kbd>W</kbd>/<kbd>S</kbd> lub <kbd>↑</kbd>/<kbd>↓</kbd> Wektor wybicia i lot</dt><dd>Przed progiem: <kbd>S</kbd>/<kbd>↓</kbd> wybicie płaskie (mamuty/wiatr w plecy), <kbd>W</kbd>/<kbd>↑</kbd> wyższe. W locie regulują pochylenie.</dd></div>
        <div><dt><kbd>Q</kbd> <kbd>E</kbd> Kontra boczna w locie</dt><dd>Stabilizują uciekającą nartę i boczny znos przy silnym wietrze bocznym.</dd></div>
        <div><dt><kbd>Z</kbd> Pauza klatki · <kbd>R</kbd> Restart · <kbd>Esc</kbd> Menu</dt></div>
      </dl></section>
      <section class="controls-guide-group"><h3>Mysz</h3><dl>
        <div><dt>Lewy przycisk · Start</dt><dd>Kliknij scenę, gdy skoczek siedzi na belce.</dd></div>
        <div><dt>Góra / dół · Balans, wyjście i lot</dt><dd>Za progiem płynnie nakryj narty ruchem w dół, potem koryguj poduszkę i prądy pionowe.</dd></div>
        <div><dt>Lewo / prawo w locie · Kontra boczna</dt><dd>Wyraźny ruch myszy w bok kontruje asymetrię nart przy podmuchach bocznych.</dd></div>
        <div><dt>Oba przyciski · Pełne wybicie / obunóż</dt><dd>Na progu daje 100% siły wybicia (jeden = 50%), a nad zeskokiem lądowanie obunóż.</dd></div>
        <div><dt>Jeden przycisk · Telemark</dt><dd>Lewy wysuwa lewą nogę, prawy wysuwa prawą nogę do przodu.</dd></div>
      </dl><div class="settings-row"><label><input id="mouse-enabled" type="checkbox" ${controls.mouse?'checked':''}> Steruj myszą</label>
      <label for="mouse-sensitivity">Czułość <output id="mouse-value">${controls.sensitivity}%</output></label>
      <input id="mouse-sensitivity" type="range" min="40" max="200" value="${controls.sensitivity}">
      <label><input id="mouse-invert" type="checkbox" ${controls.invert?'checked':''}> Odwróć oś pionową</label></div></section>
    </div>
    <div class="mobile-guide">
      <h3>Przyciski na ekranie</h3>
      <ol><li>Dotknij „Start”. Na rozbiegu przytrzymuj „Lewo” lub „Prawo”, by utrzymać znacznik w zielonej strefie. Na końcu progu dotknij „Wybij”.</li>
      <li>W locie koryguj sylwetkę krótkimi dotknięciami „Pochyl” lub „Unieś”.</li>
      <li>Tuż przed kontaktem ze śniegiem dotknij „Telemark” lub „Obunóż”.</li></ol>
    </div>
    <div class="controls-footer-bar">
      <label><input id="flight-sound" type="checkbox" ${controls.sound?'checked':''}> Dźwięk gry</label>
      <span class="setting-note desktop-guide">Kamery: 1–${cameraNames.length} / C · rolka przybliża · A/D lub Alt+mysz obraca · po 10 s na belce skoczek rusza sam.</span>
    </div>
    <details class="control-guide"><summary>Autorzy modeli 3D i animacji</summary>
      <p class="setting-note">Kibice na trybunach · <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CesiumMan" target="_blank" rel="noopener">Cesium Man</a> © 2017 Cesium · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>
      <p class="setting-note">But Janne Ahonena · TAHTO (urheilumuseo) · <a href="https://sketchfab.com/3d-models/janne-ahonens-smart-ski-jumping-shoe-b06b2537958941019d5abc3a9e766d3a" target="_blank" rel="noopener">Oryginał</a> (CC BY-NC 4.0).</p>
      <p class="setting-note">Twarz „Face” · 2on · <a href="https://sketchfab.com/3d-models/face-ffde29cb64584cf1a939ac2b58d0a931" target="_blank" rel="noopener">Oryginał</a> (CC BY 4.0). Chód: Adobe Mixamo. Panoramy: „Great Mountain” · Gesy (CC BY 4.0).</p>
    </details>`,'controls');
  for(const [id,key] of [['mouse-enabled','mouse'],['mouse-invert','invert'],['flight-sound','sound'],['tilt-invert','tiltInvert']]) $(id).addEventListener('change',e=>{
    controls[key]=e.target.checked;remember('podmuch-controls-v1',controls);
    if(key==='sound') {
      if(controls.sound) enableFlightAudio();
      else {stopRecordMusic();stopPodiumMusic();}
    }
    refreshMenu();
  });
  $('mouse-sensitivity').addEventListener('input',e=>{
    controls.sensitivity=Number(e.target.value);
    $('mouse-value').textContent=`${controls.sensitivity}%`;
    remember('podmuch-controls-v1',controls);
  });
  $('tilt-toggle').addEventListener('click',toggleTilt);
  $('tilt-calibrate').addEventListener('click',()=>{
    if(performance.now()-tilt.stamp<=500) {
      tilt.neutral=tilt.sample;
      tilt.rate=0;
    }
  });
  updateTiltPanel();
}
$('guide').addEventListener('click',controlsPanel);
$('menu-controls').addEventListener('click',controlsPanel);
$('footer-controls').addEventListener('click',()=>{
  const button=$('footer-controls');
  const expanded=button.getAttribute('aria-expanded')!=='true';
  button.setAttribute('aria-expanded',String(expanded));
  $('footer-controls-panel').setAttribute('aria-hidden',String(!expanded));
});
function recordsPanel() {
  showPanel('Rekordy skoczni',`<p id="record-detail"></p><dl class="record-list" id="record-hills"></dl>
    <div class="records-actions"><p>${cloudSettings?'Zapisy synchronizują się z kontem online.':'Eksport pozwala przenieść lokalne zapisy.'}</p>
    <button id="export-saves" type="button">Eksportuj zapisy</button>
    ${cloudSettings?'<label for="import-saves">Importuj zapisy</label> <input id="import-saves" type="file" accept=".json,application/json"><p id="import-status" role="status"></p>':''}</div>`,'records');
  $('record-detail').textContent=best?`${activeHill.name} · ${num(best)} m`:'Ukończ skok z udanym lądowaniem, aby zapisać pierwszy rekord.';
  for(const hill of [activeHill,...[...starterHills,...savedHills].filter(item=>item.id!==activeHill.id)]) {
    const row=document.createElement('div'),name=document.createElement('dt'),distance=document.createElement('dd');
    if(hill.id===activeHill.id) row.dataset.current='';
    const record=hillRecord(hill);
    name.textContent=hill.name;
    distance.textContent=record?`${num(record)} m`:'—';
    row.append(name,distance);
    $('record-hills').append(row);
  }
  const preferences=['podmuch-active-hill','podmuch-hills-v1','podmuch-athlete-v1','podmuch-controls-v1','podmuch-conditions','podmuch-camera',favoriteCameraKey];
  $('export-saves').addEventListener('click',()=>{
    const values={};
    for(const key of preferences) {
      const value=stored(key,null);
      if(value!==null) values[key]=value;
    }
    for(const hill of [...starterHills,...savedHills]) {
      const key='podmuch-record-'+hill.id;
      const value=stored(key,hill.id==='zakopane'?stored('podmuch-v1-best',0):0);
      if(value>0) values[key]=value;
    }
    const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,values})],{type:'application/json'}));
    const link=document.createElement('a');
    link.href=url;link.download='skoki-2027-zapisy.json';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  if(cloudSettings) $('import-saves').addEventListener('change',async event=>{
    const file=event.target.files[0];
    if(!file) return;
    try {
      if(file.size>200000) throw new Error();
      const {version,values}=JSON.parse(await file.text());
      if(version!==1||!values||typeof values!=='object'||Array.isArray(values)) throw new Error();
      for(const key of preferences) {
        const value=values[key];
        if(key==='podmuch-hills-v1'&&Array.isArray(value)) {
          const merged=new Map(savedHills.map(hill=>[hill.id,hill]));
          for(const hill of value.filter(validHill)) merged.set(hill.id,hill);
          remember(key,[...merged.values()]);
        } else if(key==='podmuch-active-hill'&&typeof value==='string'&&/^[a-z0-9-]{1,100}$/.test(value)) remember(key,value);
        else if(key!=='podmuch-hills-v1'&&key!=='podmuch-active-hill'&&value&&typeof value==='object'&&!Array.isArray(value)) remember(key,value);
      }
      for(const [key,value] of Object.entries(values)) {
        if(/^podmuch-record-[a-z0-9-]{1,100}$/.test(key)&&Number.isFinite(value)&&value>0&&value<=500) {
          remember(key,Math.max(value,Number(stored(key,0))||0));
        }
      }
      $('import-status').textContent='Zapisy zaimportowane. Odśwież grę, aby je wczytać.';
    } catch {
      $('import-status').textContent='Wybierz prawidłowy plik eksportu SKOKI 2027.';
    }
  });
}
$('records')?.addEventListener('click',recordsPanel);
$('menu-records')?.addEventListener('click',()=>selectMenuTab('records'));
$('records-scope-global')?.addEventListener('click',()=>{recordsScope='global';loadGlobalRecords();});
$('records-scope-local')?.addEventListener('click',()=>{recordsScope='local';renderRecordsTab();});
$('records-refresh')?.addEventListener('click',()=>{recordsScope='global';loadGlobalRecords(true);});
$('records-open-saves')?.addEventListener('click',recordsPanel);
let venueSerial=0,pendingHill=null,hillSwapTimer=null;
function applyPendingHill() {
  if(!pendingHill)return;
  const hill=pendingHill;
  pendingHill=null;
  useHill(hill);
}
function announceHill(hill) {
  if(!window.setTimeout||onlineLive||replay||ceremony)return;
  const card=$('venue-intro'),serial=++venueSerial;
  const mode=onlineJump?'Multiplayer':careerAttempt?'Kariera':modeNames[competition?.mode||modeChoice];
  const series=competition?eventRoundName():onlineJump?(onlineJump.round?'Seria '+onlineJump.round:'Trening'):'';
  $('venue-series').textContent=[mode,series].filter(Boolean).join(' · ');
  $('venue-title').textContent=hill.name;
  $('venue-hs').textContent='HS '+hill.hs;
  card.classList.toggle('preview',!competition&&!onlineJump&&!careerAttempt);
  card.classList.toggle('leaving',false);
  card.hidden=false;
  return serial;
}
function finishHillBanner(serial) {
  if(!window.setTimeout||serial==null||serial!==venueSerial)return;
  const card=$('venue-intro');
  requestAnimationFrame(()=>requestAnimationFrame(()=>window.setTimeout(()=>{
    if(serial!==venueSerial)return;
    card.classList.toggle('leaving',true);
    window.setTimeout(()=>{if(serial===venueSerial)card.hidden=true;},260);
  },1200)));
}
function useHill(hill,savePreference=true,wind,sideWind,variableWind,keepConditions=false) {
  const changed=['id','name','k','hs','inrun','windFactor','tailwindFactor'].some(key=>hill[key]!==activeHill[key]);
  let bannerSerial=null;
  if(changed) {
    skySwap=null;
    setSkySwapVeil(0);
    bannerSerial=announceHill(hill);
    const prevFrozen=frameFrozen;
    frameFrozen=true;
    try {
      prepareHill(hill);
      if(gpu?.setWorld) gpu.setWorld(worldFaces,worldLamps);
      else if(gpu) {dropRenderer();legacyRenderer();}
    } finally {
      frameFrozen=prevFrozen;
      last=0;
      accumulator=0;
      cameraReset=true;
    }
    finishHillBanner(bannerSerial);
  }
  const saved=!savePreference||remember('podmuch-active-hill',hill.id);
  init(wind,sideWind,variableWind,keepConditions);
  if(changed&&!competition&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) panoramaRemaining=1.15;
  return saved;
}
let hillSwitchToken=0,hillSwitchFrozen=null;
// Menu hill switch: the old frame stays on screen and the page stays responsive while the
// new venue is built in small slices; the swap becomes visible at once when it is ready.
function useHillAsync(hill) {
  const token=++hillSwitchToken;
  if(!gpu?.setWorldAsync||!window.requestAnimationFrame||onlineLive||replay||ceremony) {useHill(hill);return;}
  const reduced=!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const serial=announceHill(hill);
  pendingHill=null;
  const current=()=>token===hillSwitchToken;
  const key=hillGeometryKey(hill);
  // Start preparing uncached venue geometry right away while the camera ascends.
  if(!preparedHills.has(key)) preloadVenue(hill);
  if(!reduced) {
    const start=aerialVantage();
    skySwap={
      phase:'rise',
      t:0,
      riseDuration:1.20,
      descendDuration:2.45,
      fromEye:eye.slice(),
      fromAim:aim.slice(),
      fromFocal:shownFocal||.74,
      skyEye:start.eye,
      skyAim:start.aim,
      skyFocal:start.focal
    };
  } else {
    skySwap=null;
    setSkySwapVeil(0);
  }
  const prevFrozen=hillSwitchFrozen??frameFrozen;
  hillSwitchFrozen=prevFrozen;
  requestAnimationFrame(()=>window.setTimeout(async()=>{
    if(!current())return;
    // Wait for the camera to reach high altitude (max ~1.7 s) and the worker geometry to finish.
    if(!reduced) {
      const riseLimit=performance.now()+1700;
      while(current()&&skySwap&&skySwap.phase==='rise'&&performance.now()<riseLimit)
        await new Promise(resolve=>window.setTimeout(resolve,24));
      if(!current())return;
    }
    let ok=false;
    frameFrozen=true;
    try {
      if(!preparedHills.has(key)) {
        preloadVenue(hill);
        const until=performance.now()+4000;
        while(current()&&nextVenue?.key===key&&!nextVenue.ready&&performance.now()<until)
          await new Promise(resolve=>window.setTimeout(resolve,40));
        if(!current())return;
      }
      prepareHill(hill);
      ok=await gpu.setWorldAsync(worldFaces,worldLamps,current);
    } catch {
      if(current()) {try{dropRenderer();legacyRenderer();}catch{}ok=true;}
    }
    if(!ok)return;
    hillSwitchFrozen=null;
    frameFrozen=prevFrozen;
    last=0;accumulator=0;
    remember('podmuch-active-hill',hill.id);
    init();
    finishHillBanner(serial);
    if(!reduced) {
      cameraReset=false;
      // Start the descent straight along the target camera's own ray (anchored on first frame).
      skySwap={
        phase:'descend',
        t:0,
        anchored:false,
        riseDuration:1.20,
        descendDuration:2.45,
        fromEye:eye.slice(),
        fromAim:aim.slice(),
        fromFocal:.54,
        skyEye:eye.slice(),
        skyAim:aim.slice(),
        skyFocal:.54
      };
      if(!competition) panoramaRemaining=0;
    } else {
      cameraReset=true;
      skySwap=null;
      setSkySwapVeil(0);
      if(!competition) panoramaRemaining=1.15;
    }
  },20));
}
function hillPanel() {
  const categories=[['all','Wszystkie'],['normal','Normalne'],['large','Duże'],['flying','Mamucie'],['custom','Własne']];
  let category='all';
  showPanel('Wybierz skocznię',`<div class="hills-toolbar">
    <div class="hills-tabs" role="group" aria-label="Typ skoczni">${categories.map(([key,label],i)=>
      `<button type="button" data-hill-cat="${key}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
    <button id="create-hill" type="button">+ Utwórz skocznię</button></div>
    <div id="hill-list" class="hill-list" aria-label="Lista skoczni"></div>`,'hills');
  function paint() {
    const list=$('hill-list');
    list.textContent='';
    const matching=category==='custom'?savedHills:[...starterHills,...savedHills].filter(hill=>
      category==='all'||category===(isFlyingHill(hill)?'flying':hill.hs<110?'normal':'large'));
    for(const hill of matching) {
      const option=document.createElement('button');
      option.type='button';
      option.textContent=`${hill.name} · K${hill.k} / HS${hill.hs}`;
      if(hill.id===activeHill.id) option.setAttribute('aria-current','true');
      option.addEventListener('click',()=>{
        $('panel').close();
        if(hill.id===activeHill.id||!window.requestAnimationFrame) {useHill(hill);return;}
        useHillAsync(hill);
      });
      // Pre-warm the venue geometry while the pointer hovers, so the pick feels instant.
      const warm=()=>{if(hill.id!==activeHill.id)preloadVenue(hill);};
      option.addEventListener('pointerenter',warm);
      option.addEventListener('focus',warm);
      option.addEventListener('touchstart',warm,{passive:true});
      list.append(option);
    }
    if(!matching.length) list.textContent='Brak skoczni w tej kategorii.';
  }
  const catButtons=[...document.querySelectorAll('#panel [data-hill-cat]')];
  for(const btn of catButtons) btn.addEventListener('click',()=>{
    category=btn.dataset.hillCat;
    for(const b of catButtons) b.setAttribute('aria-pressed',String(b===btn));
    paint();
  });
  $('create-hill').addEventListener('click',()=>{hillEditor();$('new-hill-name').focus();});
  paint();
}
function hillEditor() {
  showPanel('Utwórz skocznię',`<form id="new-hill">
      <div class="settings-row"><label for="new-hill-name">Nazwa własnej skoczni</label><input id="new-hill-name" maxlength="36" required placeholder="np. Zimowa Dolina"></div>
      <div class="editor-row">
        <div class="settings-row"><label for="new-k">Punkt K (m)</label><input id="new-k" type="number" min="25" max="230" step="1" value="90" required></div>
        <div class="settings-row"><label for="new-hs">HS (m)</label><input id="new-hs" type="number" min="45" max="250" step="1" value="105" required></div>
      </div>
      <div class="settings-row"><label for="new-inrun">Konstrukcja najazdu</label><select id="new-inrun">
        <option value="slope">Na stoku</option><option value="tower">Wieża betonowa</option></select></div>
      <button type="submit" class="primary">Wygeneruj i zapisz</button><p class="editor-error" id="hill-error" role="status"></p>
    </form><button id="hill-catalog" type="button">Wróć do katalogu</button>`,'hills');
  $('hill-catalog').addEventListener('click',()=>{hillPanel();document.querySelector('#panel [data-hill-cat]')?.focus();});
  $('new-hill').addEventListener('submit',event=>{
    event.preventDefault();
    const hill={id:'custom-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7),
      name:$('new-hill-name').value.trim(),k:Number($('new-k').value),hs:Number($('new-hs').value),inrun:$('new-inrun').value||'slope'};
    if(!validHill(hill)) {
      $('hill-error').textContent='Podaj nazwę i wartości z podanego zakresu. HS musi być większe od K.';
      return;
    }
    const list=[...savedHills,hill];
    if(!remember('podmuch-hills-v1',list)) {
      $('hill-error').textContent='Przeglądarka nie pozwoliła zapisać skoczni.';
      return;
    }
    savedHills=list;useHill(hill);$('panel').close();
  });
}
function athletePanel({profile,local=false,stockSkis,onSave,onClose}={}) {
  const careerProfile=local?null:profile;
  facePreview=false;
  athletePreview={phase:'standing',angle:55,pitch:14,zoom:100,stockSkis};
  returnFromAthleteEditor=onClose??null;
  const isPreview=s.state==='ready';
  const sections=[['profile','Profil'],['equipment','Sprzęt'],['inrun','Najazd'],['flight','Lot']];
  const roster=athleteRoster.length?athleteRoster:[athlete];
  let selected=athleteSlot<0?0:athleteSlot;
  let section='profile';
  const formatRange=(value,unit,signed=true)=>`${signed&&value>0?'+':''}${value}${unit==='cm'?' ':''}${unit}`;
  function range(id,label,min,max,unit) {
    return `<label class="athlete-range" for="${id}"><span>${label}</span><output id="${id}-value" for="${id}"></output>
      <input id="${id}" type="range" min="${min}" max="${max}" step="1"></label>`;
  }
  showPanel('Kreator skoczka',`
    <nav class="athlete-nav" aria-label="Sekcje kreatora">${sections.map(([key,label],i)=>
      `<button id="athlete-tab-${key}" type="button" aria-controls="athlete-view-${key}" aria-pressed="${i===0}">${label}</button>`).join('')}</nav>
    <form id="athlete-form" novalidate>
    <section id="athlete-view-profile">
      <div class="panel-grid-2">
        ${profile?'':`<div class="settings-row"><label for="athlete-roster">Zapisany profil</label><select id="athlete-roster"></select></div>`}
        <div class="settings-row${profile?' span-2':''}"><label for="athlete-name">Nazwa zawodnika</label><input id="athlete-name" maxlength="28" required></div>
        <div class="settings-row"><label for="athlete-model">Model 3D</label><select id="athlete-model">
          <option value="classic">Klasyczny</option><option value="v27">V27</option><option value="v28">V28</option><option value="v29">29gpt</option><option value="v29gemini">29gemini</option></select></div>
        <div class="settings-row"><label for="athlete-country">Kraj zawodnika</label><select id="athlete-country" ${careerProfile?'disabled':''}>
          ${Object.entries(countries).map(([code,country])=>`<option value="${code}">${country}</option>`).join('')}</select></div>
        <div class="settings-row"><label for="face-id">Rysy twarzy</label><select id="face-id">${Array.from({length:16},(_,i)=>`<option value="${i}">Profil ${String(i+1).padStart(2,'0')}</option>`).join('')}</select></div>
        <div class="settings-row"><label for="beard">Zarost</label><select id="beard"><option value="">Według profilu</option><option value="0">Bez zarostu</option><option value=".5">Lekki</option><option value="1">Krótki</option><option value="1.4">Gęsty</option></select></div>
      </div>
    </section>
    <section id="athlete-view-equipment" hidden>
      <div class="settings-row" id="athlete-v29-palette-row" hidden>
        <label for="athlete-v29-palette">Strój 29gpt</label><select id="athlete-v29-palette">
          <option value="steel">Stalowy błękit</option><option value="chestnut">Kasztan</option>
        </select>
      </div>
      <div class="athlete-palette">${athleteColors.map(([id,label])=>`<label for="color-${id}">${label}<input id="color-${id}" type="color"></label>`).join('')}</div>
      ${careerProfile?`<label class="athlete-paint-choice"><input id="athlete-own-skis" type="checkbox">Używaj własnego koloru nart w karierze</label>`:''}
      <div class="athlete-palette-actions">
        <button type="button" id="outfit-randomize">Losuj kolory</button>
        <button type="button" id="outfit-reset">Domyślne kolory</button>
      </div>
    </section>
    ${['inrun','flight'].map(phase=>`<section id="athlete-view-${phase}" hidden>
      <div class="athlete-presets" aria-label="Gotowe ustawienia">${athletePosePresets[phase].map(([label],i)=>
        `<button id="athlete-preset-${phase}-${i}" type="button" aria-pressed="false">${label}</button>`).join('')}</div>
      <div class="athlete-ranges-grid">${athletePoseControls[phase].map(([id,label,min,max,unit])=>range('athlete-pose-'+id,label,min,max,unit)).join('')}</div>
      <p class="setting-note">Ustawienia zmieniają wygląd sylwetki. Wynik skoku zależy od sterowania i warunków.</p>
    </section>`).join('')}
    ${isPreview?`<div class="athlete-preview-bar" id="athlete-preview-tools">
      ${range('athlete-orbit','Obrót',0,359,'°')}${range('athlete-zoom','Zbliżenie',70,130,'%')}
      <button type="button" id="athlete-face-preview" aria-pressed="false" ${gpu?.usesRig?'':'hidden'}>Twarz</button>
    </div>`:''}
    <p id="outfit-error" class="editor-error" role="status"></p></form>`,'athlete');
  $('athlete-save').textContent=local?'Zapisz skoczka':careerProfile?'Zapisz w karierze':'Zapisz i wybierz';
  function selectSection(key) {
    section=key;
    athletePreview.phase=key==='inrun'||key==='flight'?key:'standing';
    if(athletePreview.phase!=='standing'&&facePreview) {
      facePreview=false;
      $('athlete-face-preview')?.setAttribute('aria-pressed','false');
    }
    for(const [id] of sections) {
      $('athlete-view-'+id).hidden=id!==key;
      $('athlete-tab-'+id).setAttribute('aria-pressed',String(id===key));
    }
    cameraReset=true;
  }
  function showTechnique(phase) {
    const values=athletePoseControls[phase].map(([id,,,,unit])=>{
      const value=draftOutfit.technique[id]??0,key='athlete-pose-'+id;
      $(key).value=String(value);
      $(key+'-value').textContent=formatRange(value,unit);
      return value;
    });
    athletePosePresets[phase].forEach(([,preset],i)=>$('athlete-preset-'+phase+'-'+i)
      .setAttribute('aria-pressed',String(preset.every((value,index)=>value===values[index]))));
  }
  function showV29Palette() {
    $('athlete-v29-palette-row').hidden=draftOutfit.model!=='v29';
    $('athlete-v29-palette').value=draftOutfit.v29Palette??'steel';
  }
  function applyV29Palette(palette) {
    const colors=v29Colors(palette);
    if(colors.v29Palette)draftOutfit.v29Palette=colors.v29Palette;
    else delete draftOutfit.v29Palette;
    for(const [id] of athleteColors) {
      if(id==='skis'&&careerProfile&&!draftOutfit.customSkiPaint)continue;
      $('color-'+id).value=draftOutfit[id]=colors[id];
    }
    showV29Palette();
    athletePreview.dirty=true;
  }
  function showDraft(profile) {
    const normalized=normalizeAthlete(profile);
    draftOutfit={...normalized,technique:{...normalized.technique}};
    $('athlete-name').value=profile.name;
    $('athlete-country').value=normalized.country;
    $('athlete-model').value=normalized.model;
    showV29Palette();
    $('face-id').value=String(normalized.faceId??0);
    $('beard').value=normalized.beard===.5?'.5':String(normalized.beard??'');
    $('outfit-error').textContent='';
    for(const [id] of athleteColors) $('color-'+id).value=normalized[id];
    if(careerProfile) $('athlete-own-skis').checked=Boolean(normalized.customSkiPaint);
    for(const phase of ['inrun','flight']) showTechnique(phase);
    cameraReset=true;
  }
  $('athlete-model').addEventListener('change',event=>{
    draftOutfit.model=event.target.value;
    if(draftOutfit.model==='v29')applyV29Palette('steel');
    else {
      delete draftOutfit.v29Palette;
      showV29Palette();
    }
    athletePreview.dirty=true;
    cameraReset=true;
  });
  $('athlete-v29-palette').addEventListener('change',event=>applyV29Palette(event.target.value));
  for(const id of ['face-id','beard']) $(id).addEventListener('change',()=>{
    draftOutfit.faceId=Number($('face-id').value);
    draftOutfit.beard=$('beard').value===''?undefined:Number($('beard').value);
    if(isPreview&&gpu?.usesRig) {
      facePreview=true;
      $('athlete-face-preview').setAttribute('aria-pressed','true');
    }
    cameraReset=true;
  });
  for(const [key] of sections) $('athlete-tab-'+key).addEventListener('click',()=>selectSection(key));
  for(const [phase,sliders] of Object.entries(athletePoseControls)) {
    for(const [id] of sliders) $('athlete-pose-'+id).addEventListener('input',event=>{
      draftOutfit.technique[id]=Number(event.target.value);
      showTechnique(phase);
      athletePreview.dirty=true;
    });
    athletePosePresets[phase].forEach(([,values],i)=>$('athlete-preset-'+phase+'-'+i).addEventListener('click',()=>{
      sliders.forEach(([id],index)=>{draftOutfit.technique[id]=values[index];});
      showTechnique(phase);
      athletePreview.dirty=true;
    }));
  }
  if(isPreview) {
    for(const [field,id,unit] of [['angle','athlete-orbit','°'],['zoom','athlete-zoom','%']]) {
      const fieldInput=$(id);
      const update=()=>{
        athletePreview[field]=Number(fieldInput.value);
        $(id+'-value').textContent=formatRange(athletePreview[field],unit,false);
        cameraReset=true;
      };
      fieldInput.value=String(athletePreview[field]);
      update();
      fieldInput.addEventListener('input',update);
    }
    $('athlete-face-preview').addEventListener('click',event=>{
      if(!facePreview&&athletePreview.phase!=='standing') selectSection('profile');
      facePreview=!facePreview;
      event.currentTarget.setAttribute('aria-pressed',String(facePreview));
      cameraReset=true;
    });
  }
  if(!profile) {
    const picker=$('athlete-roster');
    for(const [index,profile] of roster.entries()) {
      const option=document.createElement('option');
      option.value=String(index);
      option.textContent=`${profile.name} · ${profile.country}`;
      picker.append(option);
    }
    for(const [value,name] of [['team27','Skoczek 27 · Carbon Pro'],['v27','V27 · Polska'],['v28','V28 · Polska'],['v29','29gpt · Stalowy błękit'],['v29gemini','29gemini · Czerwono-granatowy'],['falcon','Sokół · proponowany strój'],['new','Nowy profil']]) {
      const option=document.createElement('option');
      option.value=value;option.textContent=name;
      picker.append(option);
    }
    picker.value=String(selected);
    picker.addEventListener('change',()=>{
      selected=Number(picker.value);
      if(picker.value==='team27') showDraft(teamAthlete);
      else if(Object.hasOwn(athleteModelPresets,picker.value)) showDraft(athleteModelPresets[picker.value]);
      else if(picker.value==='falcon') showDraft(falconAthlete);
      else if(picker.value==='new') showDraft({...defaultAthlete,name:''});
      else if(roster[selected]) showDraft(roster[selected]);
    });
  }
  showDraft(profile??athlete);
  if(careerProfile) $('athlete-own-skis').addEventListener('change',event=>{
    draftOutfit.customSkiPaint=event.target.checked;
    athletePreview.dirty=true;
  });
  for(const [id] of athleteColors) $('color-'+id).addEventListener('input',event=>{
    draftOutfit[id]=event.target.value;
    if(id==='skis'&&careerProfile) $('athlete-own-skis').checked=true;
    if(id==='skis') draftOutfit.customSkiPaint=true;
    athletePreview.dirty=true;
  });
  $('outfit-randomize').addEventListener('click',()=>{
    const choices=athletePalettes.filter(([suit])=>suit!==draftOutfit.suit.toLowerCase());
    const [suit,legs,helmet,accent,goggles]=choices[Math.floor(Math.random()*choices.length)];
    const colors={suit,legs,helmet,goggles,skis:accent,boots:legs,bindings:accent,gloves:legs};
    for(const [id] of athleteColors) $('color-'+id).value=draftOutfit[id]=colors[id];
    if(careerProfile) $('athlete-own-skis').checked=true;
    draftOutfit.customSkiPaint=true;
    athletePreview.dirty=true;
  });
  $('outfit-reset').addEventListener('click',()=>{
    const palette=draftOutfit.model==='v29'?v29Colors(draftOutfit.v29Palette):athleteModelPresets[draftOutfit.model]??defaultAthlete;
    for(const [id] of athleteColors) {
      const color=id==='suit'?careerProfile?.suit:id==='skis'?stockSkis:null;
      $('color-'+id).value=draftOutfit[id]=color??palette[id];
    }
    if(careerProfile) $('athlete-own-skis').checked=false;
    draftOutfit.customSkiPaint=false;
    athletePreview.dirty=true;
  });
  $('athlete-form').addEventListener('submit',event=>{
    event.preventDefault();
    const name=$('athlete-name').value.trim();
    if(!name) {
      if(section!=='profile') selectSection('profile');
      $('outfit-error').textContent='Podaj nazwę zawodnika.';
      $('athlete-name').focus?.();
      return;
    }
    const country=$('athlete-country').value;
    const customSkiPaint=careerProfile?$('athlete-own-skis').checked:draftOutfit.customSkiPaint;
    const next=normalizeAthlete({...draftOutfit,name,country,customSkiPaint});
    if(onSave) {
      if(onSave(next)) $('panel').close();
      else $('outfit-error').textContent='Nie udało się zapisać profilu. Spróbuj ponownie.';
      return;
    }
    const profiles=[...roster];
    const slot=Number.isInteger(selected)?selected:profiles.length;
    if(slot>=8) {
      $('outfit-error').textContent='Masz już 8 profili. Wybierz jeden, aby zmienić jego strój lub nazwę.';
      return;
    }
    profiles[slot]=next;
    if(!remember('podmuch-athlete-v1',{...next,roster:profiles,slot})) {
      $('outfit-error').textContent='Przeglądarka nie pozwoliła zapisać zawodnika.';
      return;
    }
    athleteRoster=profiles;athleteSlot=slot;athlete=next;refreshMenu();updateModeMenu();$('panel').close();
  });
}
$('menu-hill').addEventListener('click',hillPanel);
$('menu-athlete').addEventListener('click',athletePanel);
const cameraSliderLabels={zoom:['Zbliżenie','%'],height:['Wysokość',''],angle:['Obrót kamery','°'],
  frameX:['Kadr w poziomie','%'],frameY:['Kadr w pionie','%']};
const cameraSliders=cameraPresetLimits.map(([id,min,max])=>{
  const [label,unit]=cameraSliderLabels[id];
  return [id,label,min,max,unit];
});
function cameraSliderValue(id,unit) {
  return `${Number(cameraSettings[id].toFixed(2))}${unit}`;
}
function syncCameraSliders() {
  for(const [id,,,,unit] of cameraSliders) {
    $(id).value=String(cameraSettings[id]);
    $(id+'-value').value=cameraSliderValue(id,unit);
  }
}
function settingsPanel(refresh=false) {
  const selector=(id,label,list,selected=cameraSettings[id])=>`<div class="settings-row"><label for="${id}">${label}</label><select id="${id}">${list.map((name,i)=>`<option value="${i}" ${i===selected?'selected':''}>${name}</option>`).join('')}</select></div>`;
  const qualities=['Wydajność','Automatyczny','Ultra','Ultra (PC)'];
  const body=(s.state==='waiting'?'<p class="setting-note">Odliczanie wróci po zamknięciu ustawień.</p>':'')+
    '<div class="settings-buttons camera-sections"><button id="camera-view-tab" type="button" aria-pressed="true" aria-controls="camera-view-options">Ujęcie</button><button id="camera-graphics-tab" type="button" aria-pressed="false" aria-controls="camera-graphics-options">Grafika</button></div><section id="camera-view-options">'+
    selector('view','Ujęcie',cameraNames)+
    '<div class="camera-sliders-grid">'+cameraSliders.map(([id,label,min,max,unit])=>`<div class="settings-row"><label for="${id}"><span>${label}</span><output id="${id}-value" for="${id}">${cameraSliderValue(id,unit)}</output></label><input id="${id}" type="range" min="${min}" max="${max}" step="any" value="${cameraSettings[id]}"></div>`).join('')+
    '<p class="setting-note" style="margin:0;align-self:center"><strong>Podgląd:</strong> mysz przesuwa/przybliża, Shift obraca · dotyk 1–2 palce.</p></div>'+
    `<div class="camera-actions"><button type="button" id="camera-favorite-save">Zapisz ulubioną</button>
    <button type="button" id="camera-favorite-clear" hidden>Usuń ulubioną</button>
    <button type="button" id="camera-preset-defaults">Wyzeruj ujęcie</button></div>
    <p class="setting-note" id="camera-favorite-status" role="status"></p></section><section id="camera-graphics-options" hidden>`+
    `<div class="choice-section"><span class="choice-label">Jakość obrazu</span><div class="choice-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))" role="group" aria-label="Jakość obrazu">${qualities.map((name,i)=>
      `<button type="button" data-quality="${i}" aria-pressed="${i===cameraSettings.quality}">${name}</button>`).join('')}</div></div>`+
    (gpu?.metrics&&window.navigator?.gpu?selector('webgpu','Rekonstrukcja obrazu',['Standardowa','WebGPU (eksperymentalna)'],Number(!!cameraSettings.webgpu))+
      '<p class="setting-note" id="gpu-status" role="status"></p>':'')+
    `<p class="setting-note">Automatyczny dopasowuje skalę do FPS. Ultra (PC): cienie 4096×4096, anizotropia 16×, podwójna kaskada CSM i gęstszy las.</p>
    <div class="camera-actions">${fullscreenSupported()?`<button type="button" id="camera-fullscreen" aria-pressed="${fullscreenActive()}">Pełny ekran</button>`:''}<button type="button" id="camera-defaults">Przywróć domyślne</button>
    ${gpu?'<button type="button" id="scene-compatibility">Tryb zgodności</button>':''}</div></section>`;
  if(refresh) $('panel-body').innerHTML=body;
  else {showPanel('Kamera i grafika',body,'camera');cameraReset=true;}
  $('camera-fullscreen')?.addEventListener('click',()=>{
    toggleFullscreen();
  });
  $('scene-compatibility')?.addEventListener('click',()=>{
    dropRenderer();
    $('panel').close();
  });
  for(const section of ['view','graphics']) $('camera-'+section+'-tab').addEventListener('click',()=>{
    for(const page of ['view','graphics']) {
      $('camera-'+page+'-options').hidden=page!==section;
      $('camera-'+page+'-tab').setAttribute('aria-pressed',String(page===section));
    }
    $('panel-body').scrollTop=0;
  });
  function updateFavoriteControls(message='') {
    const favorite=favoriteCamera();
    const resultsView=cameraSettings.view===6;
    $('camera-favorite-save').disabled=resultsView;
    $('camera-favorite-clear').hidden=!favorite;
    $('camera-favorite-status').textContent=message||(resultsView?'Wybierz kamerę skoku, aby zapisać ją jako ulubioną.':
      favorite?`Ulubiona kamera · ${cameraNames[favorite.view]}`:'Ulubiona kamera włączy się przy następnym skoku.');
  }
  updateFavoriteControls();
  $('camera-favorite-save').addEventListener('click',()=>{
    const {view}=cameraSettings;
    if(view===6) return;
    const saved=remember(favoriteCameraKey,{view,...cameraPreset(cameraSettings)});
    updateFavoriteControls(saved?`Zapisano ulubioną kamerę · ${cameraNames[view]}`:'Przeglądarka nie pozwoliła zapisać kamery.');
  });
  $('camera-favorite-clear').addEventListener('click',()=>{
    const cleared=remember(favoriteCameraKey,{});
    updateFavoriteControls(cleared?'Usunięto ulubioną kamerę.':'Przeglądarka nie pozwoliła usunąć zapisu.');
    if(cleared&&!$('camera-favorite-save').disabled) $('camera-favorite-save').focus();
    else if(cleared) $('view').focus();
  });
  $('view').addEventListener('change',e=>{
    useCamera(Number(e.target.value));
    updateFavoriteControls();
    syncCameraSliders();
  });
  function applyGraphics() {
    renderScale.reset();resizeScene();cameraReset=true;saveCamera();
  }
  if(gpu?.metrics&&window.navigator?.gpu){
    $('gpu-status').textContent=gpu.backend;
    $('webgpu').addEventListener('change',event=>{
      if(event.target.value==='1')cameraSettings.webgpu=true;
      else delete cameraSettings.webgpu;
      applyGraphics();
    });
  }
  const qualityButtons=[...document.querySelectorAll('#panel [data-quality]')];
  for(const btn of qualityButtons) btn.addEventListener('click',()=>{
    const profile=Number(btn.dataset.quality);
    cameraSettings.adaptive=profile===1;
    cameraSettings.quality=profile;
    for(const b of qualityButtons) b.setAttribute('aria-pressed',String(b===btn));
    applyGraphics();
  });
  for(const [id,,,,unit] of cameraSliders) $(id).addEventListener('input',e=>{
    cameraSettings[id]=Number(e.target.value);
    $(`${id}-value`).value=cameraSliderValue(id,unit);
    saveCamera();
  });
  $('camera-defaults').addEventListener('click',()=>{
    if(favoriteCamera()) remember(favoriteCameraKey,{});
    for(const key of Object.keys(cameraPresets)) delete cameraPresets[key];
    cameraSettings={...cameraDefaults};
    useCamera(cameraDefaults.view);
    applyGraphics();
    settingsPanel(true);$('view').focus();
  });
  $('camera-preset-defaults').addEventListener('click',()=>{
    const base=cameraSettings.view===3?cameraDefaults:neutralCameraPreset;
    for(const key of cameraPresetFields) cameraSettings[key]=base[key];
    saveCamera();
    settingsPanel(true);$('view').focus();
  });
}
let cameraOpener=null;
for(const id of ['camera','menu-camera']) $(id).addEventListener('click',()=>{
  cameraOpener=$(id);
  settingsPanel();
});
function conditionsPanel(){
  const choices=(key,label,names)=>`<div class="choice-section"><span class="choice-label">${label}</span><div class="choice-grid" role="group" aria-label="${label}">${Object.entries(names).map(([id,text])=>
    `<button type="button" data-cond-key="${key}" data-cond-val="${id}" aria-pressed="${conditionMode[key]===id}">${text}</button>`).join('')}</div></div>`;
  showPanel('Pogoda i pora dnia',
    choices('day','Pora dnia',{mixed:'Mieszana',...dayNames})+
    choices('weather','Pogoda',{mixed:'Mieszana',...weatherNames})+
    '<p class="setting-note">W zawodach pogoda mieszana zmienia się między seriami. Śnieg stopniowo spowalnia tory.</p>','conditions');
  for(const btn of document.querySelectorAll('#panel [data-cond-key]')) btn.addEventListener('click',()=>{
    const key=btn.dataset.condKey,val=btn.dataset.condVal;
    conditionMode[key]=val;
    for(const b of document.querySelectorAll(`#panel [data-cond-key="${key}"]`)) b.setAttribute('aria-pressed',String(b===btn));
    if(competition)setMeetWeather();else pickCondition(key);
    remember('podmuch-conditions',conditionMode);
    updateConditions();
    if(s.state==='ready'&&!competition&&!careerAttempt&&!onlineJump&&startGates[modeChoice]==null) {
      s.gate=selectedGate(s.baseWind,conditions);
      s.x=startGateX(s.gate);
      s.y=ramp(s.x);
      updateModeMenu();
    }
    cameraReset=true;
  });
}
$('conditions').addEventListener('click',conditionsPanel);
$('menu-weather').addEventListener('click',conditionsPanel);
$('panel').addEventListener('cancel',event=>{
  if($('panel').dataset.kind==='round-results') event.preventDefault();
});
$('panel').addEventListener('close',()=>{
  if($('panel').open) return;
  const opener=panelOpener;
  panelOpener=null;
  refreshCareerSummary();
  if(draftOutfit) {draftOutfit=null;facePreview=false;cameraReset=true;}
  if(returnFromAthleteEditor) {
    const returnToSetup=returnFromAthleteEditor;
    returnFromAthleteEditor=null;
    returnToSetup();
    return;
  }
  if($('panel').dataset.kind==='career') return;
  if($('panel').dataset.kind==='camera') {
    endCameraDrag();
    cameraReset=true;
    if(s.state==='waiting') last=0;
    cameraOpener?.focus({preventScroll:true});
    cameraOpener=null;
    return;
  }
  if($('panel').dataset.kind!=='round-results') opener?.focus?.({preventScroll:true});
});
window.addEventListener('resize',resize);
if(typeof document==='object')for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener?.(ev,()=>{const b=document.getElementById?.('camera-fullscreen');if(b)b.setAttribute('aria-pressed',String(fullscreenActive()));});
window.visualViewport?.addEventListener('resize',resizeViewport);
if(stage&&window.ResizeObserver) new window.ResizeObserver(resizeViewport).observe(stage);
if(stage&&window.ResizeObserver) new window.ResizeObserver(()=>{
  const height=$('game-footer').offsetHeight;
  stage.style.setProperty('--game-footer-height',`${height}px`);
  stage.style.setProperty('--desktop-footer-extra',`${Math.max(0,height-42)}px`);
}).observe($('game-footer'));
let last=0,accumulator=0,lastDraw=0,followUntil=0;
function setFrameFrozen(frozen) {
  frameFrozen=frozen;
  if(stage) {
    if(frozen) stage.dataset.photoFrozen='';
    else delete stage.dataset.photoFrozen;
  }
  $('photo-pause').hidden=!frozen;
  clearHeldControls();
  endCameraDrag();
  if(frozen) {
    updateFlightAudio(s,false);
    stopRecordMusic();stopPodiumMusic();
    return;
  }
  last=0;
  accumulator=0;
  lastDraw=0;
  snowClock=null;
  followUntil=0;
  renderScale.pause();
  resizeViewport();
  if(recordNoticeTimer===null) $('record-notice').hidden=true;
  const finish=onlineLive?.finishAfterFreeze;
  if(finish) {
    delete onlineLive.finishAfterFreeze;
    finish();
  }
}
document.addEventListener?.('visibilitychange',()=>{
  last=0;
  accumulator=0;
  snowClock=null;
  followUntil=0;
  renderScale.pause();
  if(!document.hidden) {
    lastSceneCheck=null;
    cameraReset=true;
  }
});
const frameSamples=window.location&&new URLSearchParams(window.location.search).get('perf')==='1'?[]:null;
if(frameSamples) window.skokiPerf={
  reset(){frameSamples.length=0;},
  report(){
    const summarize=values=>{
      const sorted=values.sort((a,b)=>a-b);
      return sorted.length?{median:sorted[Math.floor((sorted.length-1)*.5)],p95:sorted[Math.floor((sorted.length-1)*.95)]}:null;
    };
    const hitches=frameSamples.filter(sample=>sample.active&&sample.interval>=50);
    const byPhase={};
    for(const frame of hitches)byPhase[frame.phase]=(byPhase[frame.phase]||0)+1;
    return {frames:frameSamples.length,hitches:hitches.length,hitchesByPhase:byPhase,
      worstActiveMs:Math.max(0,...frameSamples.filter(sample=>sample.active).map(sample=>sample.interval)),frameIntervalMs:summarize(frameSamples.map(sample=>sample.interval)),
      cpuFrameMs:summarize(frameSamples.map(sample=>sample.cpu)),
      sceneCpuMs:summarize(frameSamples.flatMap(sample=>sample.scene===null?[]:[sample.scene])),
      ...gpu?.metrics?.(),
      quality:cameraSettings.quality,width,height,pixelRatio:ratio,
      renderScale:cameraSettings.adaptive&&gpu?.usesRig?renderScale.factor:1,
      renderWidth:(gpu?.layer||canvas).width,renderHeight:(gpu?.layer||canvas).height};
  }
};
let perfBadge=null,perfBadgeAt=0;
if(frameSamples&&typeof document!=='undefined') {
  perfBadge=document.createElement('div');
  perfBadge.id='perf-badge';
  perfBadge.setAttribute('aria-hidden','true');
  perfBadge.style.cssText='position:fixed;top:max(8px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));z-index:9999;pointer-events:none;font:600 11px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;color:#f3f7ff;background:rgba(10,18,30,.72);backdrop-filter:blur(4px);padding:4px 8px;border-radius:6px;border:1px solid rgba(255,255,255,.16);letter-spacing:.02em;font-variant-numeric:tabular-nums';
  perfBadge.textContent='FPS …';
  document.body?.appendChild(perfBadge);
}
function resultsPanelOpen() {
  return $('panel').open&&$('panel').dataset.kind==='round-results';
}
let firstScene=Boolean(window.SkokiBoot);
function storePodiumPhoto(){
  const {capture,playerPlace}=ceremony;
  ceremony.capture=null;
  try {
    const source=gpu?.layer||canvas,photo=document.createElement('canvas');
    const ratio=Math.min(1,720/Math.max(source.width,source.height));
    photo.width=Math.round(source.width*ratio);photo.height=Math.round(source.height*ratio);
    photo.getContext('2d').drawImage(source,0,0,photo.width,photo.height);
    if(!photo.toBlob||typeof FileReader==='undefined'){
      capture(photo.toDataURL('image/jpeg',.84),playerPlace);
      return;
    }
    photo.toBlob(blob=>{
      if(!blob)return;
      const reader=new FileReader();
      reader.onload=()=>capture(reader.result,playerPlace);
      reader.readAsDataURL(blob);
    },'image/jpeg',.84);
  }catch(error){console.warn('Nie udało się zapisać zdjęcia z podium',error);}
}
function frame(time) {
  requestAnimationFrame(frame);
  if(frameFrozen||loadingScene||videoJob) return;
  if(document.hidden||resultsPanelOpen()) {
    last=0;
    accumulator=0;
    snowClock=null;
    followUntil=0;
    renderScale.pause();
    updateFlightAudio(s,false);
    return;
  }
  const modal=$('panel').open;
  if(!firstScene&&modal&&!cameraReset&&!onlineLive&&!onlineJump&&
    !['athlete','camera','conditions'].includes($('panel').dataset.kind)) {
    last=0;
    accumulator=0;
    snowClock=null;
    renderScale.pause();
    updateFlightAudio(s,false);
    return;
  }
  const idleMenu=!firstScene&&!$('intro').hidden&&!modal&&!openingFilm&&!ceremony&&!replay&&!cpuShow&&!onlineLive&&panoramaRemaining<=0&&!skySwap;
  if(idleMenu&&last&&time-last<48) {
    renderScale.pause();
    return;
  }
  const previousTime=last;
  const elapsed=previousTime?Math.min((time-previousTime)/1000,.075):step;
  const started=frameSamples?performance.now():0;
  let sceneTime=null;
  last=time;
  if(openingFilm){
    openingFilm.time=(time-openingFilm.start)*.001;
    if(openingFilm.time>=(openingFilm.interview?3.2:4.2)||openingFilm.interview&&!gpu?.planFinish)endOpening();
    else {cameraReset=true;render(elapsed,1,time*.001);}
    return;
  }
  const replayMoving=replay?.playing&&!$('panel').open;
  const ceremonyMoving=ceremony&&!ceremony.still&&ceremony.time<7.6&&!$('panel').open;
  if(ceremonyMoving) ceremony.time=Math.min(7.6,ceremony.time+elapsed);
  const exitMoving=!replay&&!cpuShow&&!ceremony&&afterJump&&afterJump.time<afterJump.duration;
  if(!exitMoving&&afterJump&&!replay&&!cpuShow&&!ceremony&&!modal)
    afterJump.idle=(afterJump.idle??0)+elapsed;
  if(exitMoving) {
    const before=afterJump.time;
    afterJump.time=Math.min(afterJump.duration,before+elapsed);
    foldAfterRelease(afterJump);
    releaseTimes.forEach((at,index)=>{
      const cue=afterJump.recovery+at;
      if(!s.fallKind&&before<cue&&afterJump.time>=cue)bindingClick(index);
    });
  }
  if(cpuShow) {
    const before=cpuShow.time;
    if(!$('panel').open&&!cpuShow.summary) cpuShow.time=Math.min(cpuShow.duration,before+elapsed);
    if(before<cpuShow.approach+cpuShow.flight&&cpuShow.time>=cpuShow.approach+cpuShow.flight) {
      const {row}=cpuShow;
      scoreCpuJump();
      $('cpu-score').textContent=`${num(row.distance)} m · wiatr ${row.windPoints>0?'+':''}${num(row.windPoints)} pkt · ${num(row.points)} pkt`;
      $('cpu-skip').textContent=pendingJumper()?'Następny skok':'Zakończ serię';
    }
    if(!cpuShow.summary&&before<cpuShow.duration&&cpuShow.time>=cpuShow.duration) continueOrderedRound();
    accumulator=0;
  } else if(onlineLive) {
    advanceOnlineLive(elapsed);
    accumulator=0;
  } else if(replay) {
    if(replayMoving) {
      replay.time=Math.min(replay.duration,replay.time+elapsed*replay.rate*(replay.directed&&!replay.manualRate?tvRate(replay.time):1));
      if(replay.clips&&replay.time>=replay.duration) closeReplay();
      else {
        if(replay.time>=replay.duration) replay.playing=false;
        updateReplay();
      }
    }
    accumulator=0;
  } else if(s.state==='waiting'&&!$('panel').open) {
    const from=Math.max(previousTime||time,s.waitStamp??0);
    simulate(Math.max(0,(time-from)/1000));
    updateHUD();
    accumulator=0;
  } else if(!$('panel').open && s.state!=='ready' && s.state!=='result') {
    accumulator+=elapsed;
    while(accumulator>=step) {simulate(step);accumulator-=step;}
    updateHUD();
    followUntil=time+680;
  } else accumulator=0;
  if(onlineJump) roomGame.sendLive(s,time);
  if(resultsPanelOpen()) return;
  const playScene=!$('panel').open&&(onlineLive||ceremonyMoving||replayMoving||cpuShow&&!cpuShow.summary||
    s.state==='inrun'||s.state==='flight'||s.state==='outrun');
  if(cameraSettings.adaptive&&gpu?.usesRig&&playScene) {
    if(renderScale.observe(previousTime?time-previousTime:0)) {
      resizeScene();
    }
  } else renderScale.pause();
  const gateMotion=s.state==='waiting'&&!reducedArcMotion?.matches&&time-lastDraw>=(s.waited<3.6?32:75);
  const backgroundMotion=!replay&&gpu?.usesRig&&(s.x>135*hillScale||cameraSettings.view===2);
  const outfitChanged=draftOutfit&&s.state==='ready'&&athletePreview.dirty;
  if(firstScene||gateMotion||texturesChanged||outfitChanged||cameraReset||s.camReset||((onlineLive||ceremonyMoving||cpuShow&&!cpuShow.summary||exitMoving||replayMoving||cameraInMotion()||time<followUntil)&&(gpu||time-lastDraw>=32))||(backgroundMotion&&time-lastDraw>=42)) {
    texturesChanged=false;
    athletePreview.dirty=false;
    const moving=!$('panel').open&&(s.state==='inrun'||s.state==='flight'||s.state==='outrun');
    const renderStarted=frameSamples?performance.now():0;
    render(lastDraw?Math.min((time-lastDraw)/1000,.075):elapsed,moving?accumulator/step:1,onlineLive?.actor.tick??replay?.actor.tick??time*.001);
    if(modal&&$('panel').dataset.kind==='camera'&&gpu?.backend){
      const status=$('gpu-status');
      if(status&&status.textContent!==gpu.backend)status.textContent=gpu.backend;
    }
    if(ceremony?.capture&&ceremony.time>=1.55)storePodiumPhoto();
    if(frameSamples) sceneTime=performance.now()-renderStarted;
    lastDraw=time;
    if(firstScene) {
      firstScene=false;
      Promise.resolve(gpu?.prepared?.()).then(()=>requestAnimationFrame(window.SkokiBoot.finish));
    }
  }
  const shownActor=ceremony?podiumActor(ceremony.medallists[0],0):onlineLive?.actor??(cpuShow?cpuActor():replay?.actor||s);
  if(cpuShow||onlineLive) showSpeed(shownActor);
  updateWind(shownActor);
  updateFlightAudio(shownActor,(!$('panel').open&&!document.hidden)&&(!replay||replayMoving));
  const weather=replay?recording.conditions:conditions;
  if(weather.weather==='snow') {
    const clock=replay?.actor.tick??time/1000;
    const snowInterval=menuPanorama()?1/24:gpu?.usesRig?1/30:0;
    if(snowClock===null||clock<snowClock||clock-snowClock>=snowInterval)drawSnow(clock,shownActor,weather);
  } else snowClock=null;
  if(frameSamples&&previousTime) {
    if(frameSamples.length===1800) frameSamples.splice(0,300);
    frameSamples.push({active:!!playScene,phase:ceremony?'podium':shownActor.state,interval:time-previousTime,cpu:performance.now()-started,scene:sceneTime});
    if(perfBadge&&time-perfBadgeAt>=500) {
      perfBadgeAt=time;
      const tail=frameSamples.slice(-45).map(sample=>sample.interval).sort((a,b)=>a-b);
      const med=tail.length?tail[Math.floor((tail.length-1)*.5)]:0;
      const fps=med>0?Math.round(1000/med):0;
      const scale=cameraSettings.adaptive&&gpu?.usesRig?Math.round(renderScale.factor*100):100;
      perfBadge.textContent=`${fps} FPS · ${med.toFixed(1)} ms · ${scale}% · ${cameraSettings.quality}`;
    }
  }
}
const careerButton=$('menu-career');
function mountCareer() {
  window.PodmuchCareer.mountCareer({
    openPanel:showPanel,closePanel:()=>$('panel').close(),readProfile:()=>athlete,
    preloadVenue,findHill:id=>starterHills.find(hill=>hill.id===id),startAttempt:startCareerAttempt,playReview:startCareerReview,editProfile:athletePanel,
    simulateContest:simulateCareerContest,button:careerButton,resetButton:$('menu-career-reset'),panel:$('panel'),body:$('panel-body'),
    focusMenu:target=>{refreshCareerSummary();if(s.state==='ready'&&!$('panel').open){selectMenuTab('career');(target&&!target.hidden&&target!==$('menu-career-reset')?target:careerButton).focus();}}
  });
  careerButton.hidden=false;
  refreshCareerSummary();
}
function mountMultiplayer() {
  roomGame=window.PodmuchMultiplayer?.setup({
    showPanel,panel:$('panel'),
    defaultProfile:defaultAthlete,countries,
    hills:()=>[...starterHills,...savedHills],
    activeHill:()=>activeHill.id,
    onReplay:startOnlineReplay,
    onLiveStart:startOnlineLive,onLiveFrames:addOnlineLiveFrames,onLiveFinish:finishOnlineLive,onLiveEnd:endOnlineLive,
    onPodium:openOnlinePodium,
    onJump(room,profile) {
      if(onlineReview) endOnlineReplay();
      const roomProfiles=new Map(room.players.map(player=>[player.id,player.profile]));
      const queue=room.order.slice(room.index+1,room.index+6)
        .map(id=>roomProfiles.get(id)).filter(Boolean).map(normalizeAthlete);
      onlineJump={profile:normalizeAthlete(profile),round:room.round,previousHill:activeHill,field:onlineRoundField(room),queue};
      useHill(room.hill,false,room.wind,room.sideWind,true);
      start();
    }
  });
}
if(window.SkokiBoot) {
  window.SkokiBoot.armModes(mountCareer,mountMultiplayer);
} else {
  if(window.PodmuchCareer)mountCareer();
  mountMultiplayer();
}
$('online-live-close').addEventListener('click',()=>roomGame?.stopLiveView());
try {if(window.location?.search&&new URLSearchParams(window.location.search).has('pokoj')) selectMenuTab('online');} catch {}
init();resize();requestAnimationFrame(frame);
if(window.SkokiBoot)window.SkokiBoot.started=true;
