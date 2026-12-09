import {book} from './career-finance.mjs';
import {careerStories} from './career-stories.mjs';
import {sponsors,sponsorTerms} from './career-sponsors.mjs';

export const storyById=Object.fromEntries(careerStories.map(scene=>[scene.id,scene]));
export const newStoryState=()=>({entries:[],nextBlocks:0});
const clamp=(value,low,high)=>Math.max(low,Math.min(high,value));
const counters={ready:['readiness',100],blocks:['remaining',3],media:['media',100],xp:['xp',1e9]};

const storyMoment=state=>state.report?.team?'druzyna':state.report?.contest?'po':'przed';
const dateKey=(state,moment=storyMoment(state))=>[state.season,state.chapter,state.week,moment].join(':');
const hasDecision=(state,moment)=>state.story.entries.some(entry=>entry.choice>=0&&entry.date===dateKey(state,moment));

export function storyChoiceShortage(state,effects) {
  if(state.budget+(effects.cash??0)<0) return 'Brakuje środków';
  if(state.remaining+(effects.blocks??0)<0) return 'Brakuje bloku treningowego';
  return '';
}

export function requiredStory(state,race) {
  if(state.report?.contest&&hasDecision(state,'przed')) return null;
  if(storyMoment(state)==='przed'&&state.history.length%3!==0) return null;
  return currentStory(state,race);
}

function nearContractTarget(state) {
  const {contract}=state,place=state.report?.contest?.place;
  return !!contract&&contract.done===1&&contract.hits===0&&sponsorTerms(contract).goal>1&&
    place===sponsors[contract.id].top+1;
}

export function currentStory(state,race) {
  const {entries}=state.story;
  if(state.pending||hasDecision(state)) return null;
  const seen=new Set(entries.filter(entry=>entry.choice>=0).map(entry=>entry.id));
  const result=state.report?.contest??state.report?.team;
  const eligible=careerStories.filter(({min,max,gate,options})=>{
    if(Boolean(result)!==Boolean(gate.post)||
      state.chapter<(gate.min??min)||state.chapter>(gate.max??max)||
      (gate.chapter!==undefined&&gate.chapter!==state.chapter)||
      (gate.week!==undefined&&gate.week!==state.week)||
      (gate.opening&&state.week!==0)||(gate.first&&state.history.length!==0)||
      (gate.contract&&!state.contract)||(gate.tour&&!race.tour)||
      (gate.podium&&!(result?.place>=1&&result.place<=3))||
      (gate.miss&&!result?.unfinished&&!(result?.place>15))||
      (gate.fall&&state.report?.jump?.landing!=='Upadek')||
      (gate.nearTarget&&!nearContractTarget(state))||
      !options.some(([,effects])=>!storyChoiceShortage(state,effects))) return false;
    if(!gate.after) return true;
    const [parent,choice]=gate.after;
    return entries.some(entry=>entry.id===parent&&entry.choice===choice&&entry.start<state.history.length);
  });
  const unseen=eligible.filter(scene=>!seen.has(scene.id));
  const candidates=unseen.length?unseen:eligible.filter(scene=>scene.gate.reusable&&scene.id!==entries.at(-1)?.id);
  const special=candidates.find(({gate})=>gate.after)??candidates.find(({gate})=>gate.first||gate.priority);
  if(special||!candidates.length) return special??null;
  let hash=0;
  for(const char of state.id) hash=(Math.imul(hash,31)+char.codePointAt(0))>>>0;
  return candidates[(hash+state.history.length*17+state.season*7+state.week*3+state.teamHistory.length*11)%candidates.length];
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
  if(!scene||scene.id!==id||!/^\d+$/.test(index)||!Number.isInteger(choice)||choice>=scene.options.length) return false;
  const effects=scene.options[choice][1];
  if(storyChoiceShortage(state,effects)) return false;
  const changes=storyChanges(state,effects,Boolean(scene.gate.post));
  applyChanges(state,changes,scene.title);
  state.story.entries.push({id,choice,date:dateKey(state),start:state.history.length,season:state.season,week:state.week,changes});
  return scene.title+' · zapisano decyzję.';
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
