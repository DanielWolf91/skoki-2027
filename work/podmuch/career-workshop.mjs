import {impulseBonus} from './career-skills.mjs';

import {book} from './career-finance.mjs';

export const slots={skis:'Narty',boots:'Buty',bindings:'Wiązania'};
export const starterKit={skis:'club',boots:'clubBoots',bindings:'clubBindings'};
export const tuning={
  neutral:{name:'Neutralne',control:0,launch:0,cost:0},
  wind:{name:'Stabilność',control:.025,launch:0,cost:45},
  takeoff:{name:'Reakcja na progu',control:0,launch:.012,cost:45}
};
export const gear={
  club:{slot:'skis',name:'Narty klubowe',price:0,color:'#b8e023'},
  stable:{slot:'skis',name:'Slatnar Air Racing',price:360,loan:55,control:.13,color:'#5ddeca',
    detail:'Juniorska seria nart skokowych',url:'https://shop.slatnar.com/product-category/skis/junior-skis/'},
  impulse:{slot:'skis',name:'Slatnar World Cup 218–235',price:495,loan:75,launch:.04,color:'#ed5a52',level:2,
    detail:'Katalogowy zakres długości 218–235 cm',url:'https://shop.slatnar.com/product/skis-218-235/'},
  balanced:{slot:'skis',name:'Slatnar World Cup 261–273',price:760,loan:110,control:.075,launch:.022,color:'#7ec4ff',level:3,
    detail:'Katalogowy zakres długości 261–273 cm',url:'https://shop.slatnar.com/product/world-cup-261-273/'},
  clubBoots:{slot:'boots',name:'Buty klubowe',price:0},
  rass:{slot:'boots',name:'Rass KID-Jump',price:260,loan:40,control:.025,
    detail:'Juniorski model butów skokowych',url:'https://sport-schuhe.com/product_info.php?info=p5_kid-jump-white-red.html'},
  clubBindings:{slot:'bindings',name:'Wiązania klubowe',price:0},
  slatnarAir:{slot:'bindings',name:'Slatnar AIR Lite Set',price:460,loan:75,launch:.014,level:1,
    detail:'Zestaw systemu AIR Lite do skoków narciarskich',url:'https://shop.slatnar.com/product/air-lite-set/'}
};
const has=(obj,key)=>Object.hasOwn(obj,key);
export function loadout(state) {
  return {skis:state.equipment,boots:state.fittings.boots,bindings:state.fittings.bindings,tune:state.tune};
}
export function validKit(kit) {
  return Boolean(kit&&has(tuning,kit.tune)&&Object.keys(slots).every(slot=>has(gear,kit[slot])&&gear[kit[slot]].slot===slot));
}
export const inInventory=(s,id)=>has(gear,id)&&(s.owned.includes(id)||s.loans[gear[id].slot]===id);
export const gearUnlocked=(s,id)=>inInventory(s,id)||s.chapter>=(gear[id].level??0);
export const purchasedPrice=(s,id)=>Math.round(gear[id].price*(1-.02*(s.skills.serwis??0)));
export function gearChange(s,command,id) {
  if(command==='tune') {
    if(!has(tuning,id)||s.tune===id||s.budget<tuning[id].cost) return false;
    s.tune=id;
    book(s,-tuning[id].cost,'Serwis · '+tuning[id].name);
    return true;
  }
  if(!has(gear,id)) return false;
  const {slot,loan}=gear[id];
  if(command==='buy') {
    const price=purchasedPrice(s,id);
    if(!gearUnlocked(s,id)||s.owned.includes(id)||s.budget<price) return false;
    book(s,-price,'Zakup · '+gear[id].name);
    s.owned.push(id);
    if(s.loans[slot]===id) delete s.loans[slot];
    return true;
  }
  if(command==='borrow') {
    if(!loan||!gearUnlocked(s,id)||s.owned.includes(id)||s.loans[slot]||s.budget<loan) return false;
    book(s,-loan,'Wypożyczenie · '+gear[id].name);
    s.loans[slot]=id;
    equip(s,slot,id);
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
export function expireLoans(s) {
  const kit=loadout(s);
  for(const [slot,id] of Object.entries(s.loans)) if(kit[slot]===id) equip(s,slot,starterKit[slot]);
  s.loans={};
}
export function simulateKit(kit,skills={},readiness=70) {
  const components=[gear[kit.skis],gear[kit.boots],gear[kit.bindings],tuning[kit.tune]];
  const control=components.reduce((total,item)=>total+(item.control??0),0);
  const launch=components.reduce((total,item)=>total+(item.launch??0),0);
  return {color:gear[kit.skis].color,gustScale:Math.max(.77,1-control-((skills.pozycja??0)*.01)-(readiness-70)*.0016),
    impulse:1+Math.min(.085,launch+impulseBonus(skills.odbicie??0))};
}
