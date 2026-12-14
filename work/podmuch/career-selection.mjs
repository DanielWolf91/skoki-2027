const cupPoints=[100,80,60,50,45,40,36,32,29,26,24,22,20,18,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1];
const pointsFor=place=>place?cupPoints[place-1]??0:0;
const identity=(country,name)=>country+'|'+name;

export function seasonTable(history,cycle,season,profile) {
  const events=history.filter(entry=>(entry.cycle??entry.chapter)===cycle&&entry.season===season);
  const rows=new Map();
  const add=(id,name,country,place,player)=>{
    if(!rows.has(id)) rows.set(id,{name,country,player,points:0,starts:0,places:[]});
    const row=rows.get(id);
    row.points+=pointsFor(place);
    row.starts++;
    if(place) row.places.push(place);
  };
  for(const entry of events) {
    add('player',profile.name,profile.country,entry.place,true);
    for(const [country,name,place] of entry.rivals??[]) add(identity(country,name),name,country,place,false);
  }
  const position=(a,b)=>a.points-b.points||
    Array.from({length:30},(_,i)=>a.places.filter(place=>place===i+1).length-b.places.filter(place=>place===i+1).length).find(diff=>diff!==0)||0;
  const ordered=[...rows.values()].sort((a,b)=>position(b,a)||a.name.localeCompare(b.name,'pl'));
  return {events:events.length,rows:ordered.map((row,i)=>({...row,place:row.points?1+ordered.slice(0,i).filter(other=>position(other,row)>0).length:null}))};
}
export function nationalSelection(state) {
  const cycle=state.chapter>=4&&state.world?.squad.assignment==='b'?3:Math.min(4,state.chapter);
  const events=state.history.filter(entry=>(entry.cycle??entry.chapter)===cycle).slice(-3);
  const scores=new Map([['player',{name:state.profile.name,total:0,starts:0,player:true}]]);
  for(const entry of events) {
    const home=entry.rivals?.filter(([country])=>country===state.profile.country)??[];
    home.push([state.profile.country,state.profile.name,entry.place,'player']);
    for(const [country,name,place,player] of home) {
      const id=player??identity(country,name);
      if(!scores.has(id)) scores.set(id,{name,total:0,starts:0,player:false});
      const score=scores.get(id);
      score.total+=pointsFor(place);
      score.starts++;
    }
  }
  const rows=[...scores.values()].sort((a,b)=>b.total-a.total||b.starts-a.starts||a.name.localeCompare(b.name,'pl'))
    .map(row=>({...row,rank:1+[...scores.values()].filter(other=>other.total>row.total).length}));
  const quota=state.chapter===2?3:state.chapter===3?2:4;
  return {rows,eligible:rows.some(row=>row.player&&row.total>0&&row.rank<=quota),quota,events};
}
export function canGuestStart(state,weekCount) {
  if(state.chapter!==3||state.week>=weekCount||state.report?.contest||state.pending||state.campAvailable||
    state.history.some(entry=>entry.season===state.season&&entry.guest)) return false;
  const board=nationalSelection(state);
  return board.eligible&&board.events.some(entry=>entry.season===state.season&&entry.place>0&&entry.place<=10);
}
export function losesWorldCupPlace(state) {
  if(state.chapter!==4) return false;
  const recent=state.history.filter(entry=>entry.season===state.season&&(entry.cycle??entry.chapter)===4).slice(-3);
  return recent.filter(entry=>!entry.place||entry.place>30).length>=2;
}
export function canTeamStart(state) {
  if((state.chapter!==4&&state.chapter!==5)||state.pending||state.report?.contest||state.campAvailable||
    state.teamHistory.some(entry=>entry.season===state.season)) return false;
  return state.history.filter(entry=>(entry.cycle??entry.chapter)===4).slice(-3)
    .filter(entry=>entry.place>0&&entry.place<=30).length>=2;
}
