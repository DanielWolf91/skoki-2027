import {book} from './career-finance.mjs';

export const sponsors={
  podhale:{name:'Podhale Sport',mark:'PODHALE',color:'#20576a',tier:0,media:0,starts:2,base:180,bonus:180,top:8,hits:1},
  beskid:{name:'Beskid Serwis',mark:'BESKID',color:'#116457',tier:0,media:5,starts:2,base:140,bonus:400,top:5,hits:1},
  karpaty:{name:'Karpaty Travel',mark:'KARPATY',color:'#873126',tier:1,media:0,starts:3,base:1100,bonus:2000,top:15,hits:2},
  vertex:{name:'Vertex Wintersport',mark:'VERTEX',color:'#343475',tier:1,media:20,starts:3,base:750,bonus:4500,top:8,hits:2},
  alpin:{name:'Alpin Performance',mark:'ALPIN',color:'#193e6a',tier:2,media:0,season:true,base:6000,bonus:24000,top:10,hits:2},
  aurum:{name:'Aurum Nordic',mark:'AURUM',color:'#79501a',tier:2,media:45,season:true,base:4000,bonus:60000,top:3,hits:2}
};
const tier=chapter=>chapter<2?0:chapter<4?1:2;
const homeHills=new Set(['career-small','career-medium','career-iron','zakopane','wisla']);
export const offersFor=chapter=>Object.entries(sponsors).filter(([,offer])=>offer.tier===tier(chapter));

export function signSponsor(state,id,starts) {
  const offer=Object.hasOwn(sponsors,id)?sponsors[id]:null;
  if(!offer||state.contract||state.report?.contest||offer.tier!==tier(state.chapter)||offer.media>state.media) return false;
  state.contract={id,starts,done:0,hits:0};
  return true;
}

export function trackCareerDistance(state,hill,jump) {
  if(jump.landing==='Upadek'||!Number.isFinite(jump.distance)||jump.distance<=0) return;
  const prior=state.mediaBests[hill]??0;
  if(jump.distance<=prior) return;
  state.mediaBests[hill]=jump.distance;
  if(state.pending.bestAtStart>0) state.pending.brokeBest=true;
}

export function settleMedia(state,entry,race) {
  const moments=[];
  if(!state.history.slice(0,-1).some(result=>result.chapter===entry.chapter)) moments.push(['Debiut w cyklu',5]);
  if(state.pending.brokeBest) moments.push(['Rekord kariery na skoczni',3]);
  if(entry.place&&entry.place<=3) moments.push([race.medals?'Medal':entry.place===1?'Zwycięstwo':'Podium',race.medals?14:entry.place===1?9:6]);
  else if(entry.place&&entry.place<=10) moments.push(['Wynik w pierwszej dziesiątce',2]);
  if(homeHills.has(race.hill)&&entry.place&&entry.place<=10) moments.push(['Dobry występ przed własną publicznością',3]);
  const before=state.media;
  state.media=Math.min(100,before+moments.reduce((total,[,points])=>total+points,0));
  return {gain:state.media-before,labels:moments.map(([label])=>label)};
}

export function sponsorTerms(contract) {
  const {hits,top,bonus}=sponsors[contract.id];
  const goal=Math.min(hits,contract.starts);
  return {top,goal:contract.amended?Math.max(1,goal-1):goal,bonus:contract.amended?Math.floor(bonus/2):bonus};
}

export function settleSponsor(state,entry) {
  if(!state.contract) return null;
  const contract=state.contract,offer=sponsors[contract.id];
  contract.done++;
  const terms=sponsorTerms(contract);
  if(entry.place&&entry.place<=terms.top) contract.hits++;
  book(state,offer.base,'Sponsor · '+offer.name+' · start');
  const ended=contract.done>=contract.starts;
  const bonus=ended&&contract.hits>=terms.goal?terms.bonus:0;
  if(bonus) book(state,bonus,'Sponsor · '+offer.name+' · premia za wyniki');
  if(ended) state.contract=null;
  return {name:offer.name,base:offer.base,bonus,ended,hits:contract.hits,goal:terms.goal};
}
