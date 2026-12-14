import {impulseBonus} from './career-skills.mjs';

import {book} from './career-finance.mjs';
import finishes from './career-gear-finishes.json' with {type:'json'};

export const slots={skis:'Narty',boots:'Buty',bindings:'Wiązania'};
export const starterKit={skis:'club',boots:'clubBoots',bindings:'clubBindings'};
// Dimensionless setup choices. The numeric effects are gameplay tuning,
// independent of the graphic suit colour and the purchased equipment.
export const setupOptions={
  suit:{name:'Kombinezon',options:['Uniwersalny','Prędkość','Nośność'],
    help:'Prędkość zmniejsza opór i siłę nośną. Nośność pomaga w opadaniu, ale zwiększa opór.'},
  mount:{name:'Wiązania',options:['Środek','Płasko','Wyższe dzioby'],
    help:'Płaskie narty szybciej nabierają prędkości. Wyższe dzioby zwiększają kąt natarcia i opór.'},
  wax:{name:'Smar',options:['Uniwersalny','Czyste tory','Świeży śnieg'],
    help:'Dobierz smar do torów. Niedopasowanie kosztuje prędkość na progu.'}
};
const validSetup=setup=>setup===undefined||Boolean(setup&&typeof setup==='object'&&!Array.isArray(setup)&&
  Object.entries(setup).every(([key,n])=>Object.hasOwn(setupOptions,key)&&Number.isInteger(n)&&n>=0&&n<3));
export const tuning={
  neutral:{name:'Neutralne',control:0,launch:0,cost:0},
  wind:{name:'Stabilność',control:.025,launch:0,cost:45},
  takeoff:{name:'Reakcja na progu',control:0,launch:.012,cost:45}
};
export const gear={
  club:{slot:'skis',rank:1,name:'Narty klubowe',price:0},
  stable:{slot:'skis',rank:2,name:'Slatnar Air Racing',price:360,control:.13,
    detail:'Juniorska seria nart skokowych',url:'https://shop.slatnar.com/product-category/skis/junior-skis/'},
  juniorClassic:{slot:'skis',rank:3,name:'Junior Classic',price:420,control:.095,launch:.013,skiShape:'stable'},
  juniorPro:{slot:'skis',rank:4,name:'Junior Pro',price:475,control:.115,launch:.018,skiShape:'stable'},
  impulse:{slot:'skis',rank:5,name:'Slatnar World Cup 218–235',price:495,launch:.04,
    detail:'Katalogowy zakres długości 218–235 cm',url:'https://shop.slatnar.com/product/skis-218-235/'},
  cupGlide:{slot:'skis',rank:6,name:'Cup Glide',price:640,control:.065,launch:.020,skiShape:'balanced'},
  balanced:{slot:'skis',rank:7,name:'Slatnar World Cup 261–273',price:760,control:.075,launch:.022,
    detail:'Katalogowy zakres długości 261–273 cm',url:'https://shop.slatnar.com/product/world-cup-261-273/'},
  continentalPro:{slot:'skis',rank:8,name:'Continental Pro',price:1800,control:.12,launch:.032,skiShape:'balanced'},
  worldRace:{slot:'skis',rank:9,name:'World Race',price:5200,control:.10,launch:.047,skiShape:'impulse'},
  flightElite:{slot:'skis',rank:10,name:'Flight Elite',price:11000,control:.15,launch:.039,skiShape:'balanced'},

  clubBoots:{slot:'boots',rank:1,name:'Buty klubowe',price:0},
  rass:{slot:'boots',rank:2,name:'Rass KID-Jump',price:260,control:.025,
    detail:'Juniorski model butów skokowych',url:'https://sport-schuhe.com/product_info.php?info=p5_kid-jump-white-red.html'},
  juniorFit:{slot:'boots',rank:3,name:'Junior Fit',price:320,control:.027,launch:.003},
  juniorFlex:{slot:'boots',rank:4,name:'Junior Flex',price:395,control:.030,launch:.005},
  cupFit:{slot:'boots',rank:5,name:'Cup Fit',price:550,control:.036,launch:.006},
  cupFlex:{slot:'boots',rank:6,name:'Cup Flex',price:740,control:.040,launch:.008},
  continentalFit:{slot:'boots',rank:7,name:'Continental Fit',price:1200,control:.047,launch:.009},
  continentalFlex:{slot:'boots',rank:8,name:'Continental Flex',price:2100,control:.052,launch:.012},
  worldFit:{slot:'boots',rank:9,name:'World Fit',price:4100,control:.058,launch:.014},
  flightFit:{slot:'boots',rank:10,name:'Flight Fit',price:7700,control:.065,launch:.016},

  clubBindings:{slot:'bindings',rank:1,name:'Wiązania klubowe',price:0},
  juniorLock:{slot:'bindings',rank:2,name:'Junior Lock',price:240,control:.008,launch:.006},
  slatnarAir:{slot:'bindings',rank:3,name:'Slatnar AIR Lite Set',price:460,launch:.014,
    detail:'Zestaw systemu AIR Lite do skoków narciarskich',url:'https://shop.slatnar.com/product/air-lite-set/'},
  juniorLockPro:{slot:'bindings',rank:4,name:'Junior Lock Pro',price:520,control:.012,launch:.015},
  cupLock:{slot:'bindings',rank:5,name:'Cup Lock',price:670,control:.017,launch:.018},
  cupLockPro:{slot:'bindings',rank:6,name:'Cup Lock Pro',price:850,control:.021,launch:.020},
  continentalLock:{slot:'bindings',rank:7,name:'Continental Lock',price:1400,control:.027,launch:.022},
  continentalLockPro:{slot:'bindings',rank:8,name:'Continental Lock Pro',price:2300,control:.033,launch:.024},
  worldLock:{slot:'bindings',rank:9,name:'World Lock',price:4400,control:.037,launch:.028},
  flightLock:{slot:'bindings',rank:10,name:'Flight Lock',price:8200,control:.043,launch:.031}
};
export const gearFinish=id=>finishes[gear[id].slot][gear[id].rank-1];
export function gearAppearance(kit,profile) {
  const [skis,skiAccent]=gearFinish(kit.skis);
  const [boots]=gearFinish(kit.boots);
  const [bindings,bindingAccent]=gearFinish(kit.bindings);
  const customBindings=profile.bindings&&profile.bindings!=='#283940';
  return {
    ...profile,
    skiModel:gear[kit.skis].skiShape??kit.skis,
    skis:profile.customSkiPaint?profile.skis:skis,
    skiAccent:profile.customSkiPaint?null:skiAccent,
    boots:profile.boots&&profile.boots!=='#353e48'?profile.boots:boots,
    bindings:customBindings?profile.bindings:bindings,
    bindingAccent:customBindings?null:bindingAccent
  };
}
const chapterByRank=[0,0,1,1,2,2,3,3,4,5];
export const gearChapter=id=>chapterByRank[gear[id].rank-1];
const has=(obj,key)=>Object.hasOwn(obj,key);
export function loadout(state) {
  return {skis:state.equipment,boots:state.fittings.boots,bindings:state.fittings.bindings,tune:state.tune,...(state.setup?{setup:{...state.setup}}:{})};
}
export function validKit(kit) {
  return Boolean(kit&&validSetup(kit.setup)&&has(tuning,kit.tune)&&Object.keys(slots).every(slot=>has(gear,kit[slot])&&gear[kit[slot]].slot===slot));
}
export const inInventory=(s,id)=>has(gear,id)&&s.owned.includes(id);
export const gearUnlocked=(s,id)=>has(gear,id)&&(inInventory(s,id)||s.chapter>=gearChapter(id));
export const purchasedPrice=(s,id)=>Math.round(gear[id].price*(1-.02*(s.skills.serwis??0)));
export function gearChange(s,command,id) {
  if(command==='setup') {
    if(typeof id!=='string'||!/^(suit|mount|wax)-[012]$/.test(id))return false;
    const [key,value]=id.split('-');
    const n=Number(value);
    if(s.pending||s.bench?.runs.length===1||!has(setupOptions,key)||!validSetup({[key]:n})||(s.setup?.[key]??0)===n)return false;
    s.setup={...s.setup,[key]:n};
    return true;
  }
  if(command==='tune') {
    if(!has(tuning,id)||s.tune===id||s.budget<tuning[id].cost) return false;
    s.tune=id;
    book(s,-tuning[id].cost,'Serwis · '+tuning[id].name);
    return true;
  }
  if(!has(gear,id)) return false;
  const {slot}=gear[id];
  if(command==='buy') {
    const price=purchasedPrice(s,id);
    if(!gearUnlocked(s,id)||s.owned.includes(id)||s.budget<price) return false;
    book(s,-price,'Zakup · '+gear[id].name);
    s.owned.push(id);
    return true;
  }
  if(command!=='equip'||!inInventory(s,id)||loadout(s)[slot]===id) return false;
  equip(s,slot,id);
  return true;
}
function equip(s,slot,id) {
  if(slot==='skis') s.equipment=id;
  else s.fittings[slot]=id;
}
export function removeLegacyLoans(s) {
  const kit=loadout(s);
  for(const slot of Object.keys(slots)) {
    const id=s.loans[slot];
    if(gear[id]?.slot===slot&&kit[slot]===id&&!inInventory(s,id)) equip(s,slot,starterKit[slot]);
  }
  delete s.loans;
}
export function skiFlex(id) {
  const ski=gear[id];
  return Math.min(1.16,Math.max(.84,1+(ski.control??0)*1.1-(ski.launch??0)*3));
}
export function simulateKit(kit,skills={},readiness=70) {
  const components=[gear[kit.skis],gear[kit.boots],gear[kit.bindings],tuning[kit.tune]];
  const control=components.reduce((total,item)=>total+(item.control??0),0);
  const launch=components.reduce((total,item)=>total+(item.launch??0),0);
  const direction=key=>[0,-1,1][kit.setup?.[key]??0];
  const equipment={flex:skiFlex(kit.skis),suit:direction('suit'),mount:direction('mount'),wax:direction('wax')};
  return {equipment,gustScale:Math.max(.77,1-control-((skills.pozycja??0)*.01)-(readiness-70)*.0016),
    impulse:1+Math.min(.085,launch+impulseBonus(skills.odbicie??0))};
}
