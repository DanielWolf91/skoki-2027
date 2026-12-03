import {book} from './career-finance.mjs';
import {careerStories} from './career-stories.mjs';
import {sponsors,sponsorTerms} from './career-sponsors.mjs';

export const storyById=Object.fromEntries(careerStories.map(scene=>[scene.id,scene]));
export const newStoryState=()=>({entries:[],nextBlocks:0});
const clamp=(value,low,high)=>Math.max(low,Math.min(high,value));
const counters={ready:['readiness',100],blocks:['remaining',3],media:['media',100],xp:['xp',1e9]};

const dateKey=state=>[state.season,state.chapter,state.week,state.report?.contest?'po':'przed'].join(':');

function nearContractTarget(state) {
  const {contract}=state,place=state.report?.contest?.place;
  return !!contract&&contract.done===1&&contract.hits===0&&sponsorTerms(contract).goal>1&&
    place===sponsors[contract.id].top+1;
}

export function currentStory(state,race) {
  const {entries}=state.story;
  if(state.pending||entries.some(entry=>entry.date===dateKey(state))) return null;
  const seen=new Set(entries.map(entry=>entry.id)),result=state.report?.contest;
  const candidates=careerStories.filter(({id,min,max,gate})=>{
    if(seen.has(id)||Boolean(result)!==Boolean(gate.post)||
      state.chapter<(gate.min??min)||state.chapter>(gate.max??max)||
      (gate.chapter!==undefined&&gate.chapter!==state.chapter)||
      (gate.week!==undefined&&gate.week!==state.week)||
      (gate.opening&&state.week!==0)||(gate.first&&state.history.length!==0)||
      (gate.contract&&!state.contract)||(gate.tour&&!race.tour)||
      (gate.podium&&!(result?.place>=1&&result.place<=3))||
      (gate.miss&&!result?.unfinished&&!(result?.place>15))||
      (gate.fall&&state.report?.jump?.landing!=='Upadek')||
      (gate.nearTarget&&!nearContractTarget(state))) return false;
    if(!gate.after) return true;
    const [parent,choice]=gate.after;
    return entries.some(entry=>entry.id===parent&&entry.choice===choice&&entry.start<state.history.length);
  });
  const special=candidates.find(({gate})=>gate.after)??candidates.find(({gate})=>gate.first||gate.priority);
  if(special||!candidates.length) return special??null;
  let hash=0;
  for(const char of state.id) hash=(Math.imul(hash,31)+char.codePointAt(0))>>>0;
  return candidates[(hash+state.history.length*17+state.season*7+state.week*3)%candidates.length];
}

export function storyChanges(state,effects,post=false) {
  const changes={};
  for(const [key,delta] of Object.entries(effects)) {
    if(key==='cash') changes.cash=delta;
    else if(key==='amend') changes.amend=true;
    else if(key==='blocks'&&post) changes.blocksNext=clamp(state.story.nextBlocks+delta,0,1)-state.story.nextBlocks;
    else if(Object.hasOwn(counters,key)) {
      const [field,limit]=counters[key];
      changes[key]=clamp(state[field]+delta,0,limit)-state[field];
    }
  }
  return changes;
}
function applyChanges(state,changes,label) {
  for(const [key,delta] of Object.entries(changes)) {
    if(!delta) continue;
    if(key==='cash') book(state,delta,'Dziennik · '+label);
    else if(key==='amend') state.contract.amended=true;
    else if(key==='blocksNext') state.story.nextBlocks+=delta;
    else state[counters[key][0]]+=delta;
  }
}

export function chooseStory(state,race,choiceKey) {
  const scene=currentStory(state,race);
  const [id,index]=choiceKey.split('/');
  const choice=Number(index);
  if(!scene||scene.id!==id||!Number.isInteger(choice)||choice< -1||choice>=scene.options.length) return false;
  const effects=choice<0?{}:scene.options[choice][1];
  if(state.budget+(effects.cash??0)<0||state.remaining+(effects.blocks??0)<0) return false;
  const changes=storyChanges(state,effects,Boolean(scene.gate.post));
  applyChanges(state,changes,scene.title);
  state.story.entries.push({id,choice,date:dateKey(state),start:state.history.length,season:state.season,week:state.week,changes});
  return choice<0?'Wydarzenie pominięte.':scene.title+' · zapisano decyzję.';
}

export function settleStories(state,entry) {
  for(const decision of state.story.entries) {
    if(decision.choice<0||decision.result||decision.start>=state.history.length) continue;
    const scene=storyById[decision.id],goal=scene.options[decision.choice][1].goal;
    if(!goal) continue;
    const met=goal.finish?Boolean(entry.place):entry.place>0&&entry.place<=goal.top;
    const changes=storyChanges(state,met?goal.success:goal.fail,true);
    applyChanges(state,changes,scene.title);
    decision.result={met,changes};
  }
}
