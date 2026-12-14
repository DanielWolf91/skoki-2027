const phases=['inrun','flight','outrun'];
const frameFields=['tick','x','y','z','yaw','v','vx','vy','vz','pitch','skiPitch','armFold','brake',
  'landCountdown','takeoffTime','extensionTime','firstExtensionPower','timing','landingTime'];
const summaryFields=['flightStart','outStart','takeoffSpeed','takeoffAngle','takeoffTime','takeoffLead','timing','landingLead',
  'landingImpact','landingQuality','touchdownAngle'];
const maxRows=620;
export const maxReplayBytes=55_000;
const rounded=value=>Number.isFinite(value)?Math.round(value*1000)/1000:null;
const validNumber=value=>typeof value==='number'&&Number.isFinite(value)&&Math.abs(value)<2048;
const readFields=(row,fields)=>Object.fromEntries(fields.flatMap((field,i)=>row[i]===null?[]:[[field,row[i]]]));

export function packReplay(summary,frames) {
  if(!(summary.flightStart<summary.outStart)) return null;
  const rows=[];
  for(const frame of frames) {
    if(frame.tick>summary.outStart+1.85) break;
    const phase=phases.indexOf(frame.state);
    if(phase<0) continue;
    const last=rows.at(-1);
    const tick=rounded(frame.tick);
    if(last&&tick<=last[1]) continue;
    if(last&&last[0]===phase&&tick-last[1]<.04) continue;
    rows.push([phase,...frameFields.map(key=>rounded(frame[key])),frame.landingStyle==='both'?1:0]);
  }
  const plan=summary.runout;
  const wait=summary.variableWind?rounded(summary.waited):null;
  const clip={v:1,s:summaryFields.map(key=>rounded(summary[key])),f:rows,
    p:plan?[plan.turn,plan.brakeSide,Number(plan.plow)]:null,...(wait===null?{}:{w:wait,field:2})};
  return validReplay(clip)&&JSON.stringify(clip).length<=maxReplayBytes?clip:null;
}

export function validReplay(clip) {
  if(clip?.v!==1||!Array.isArray(clip.s)||clip.s.length!==summaryFields.length||
    !clip.s.every(value=>value===null||validNumber(value))||!Array.isArray(clip.f)||
    clip.f.length<3||clip.f.length>maxRows||
    clip.w!==undefined&&(!Number.isFinite(clip.w)||clip.w<0||clip.w>10)) return false;
  const [flight,landing,speed,angle]=clip.s;
  if(![flight,landing,speed,angle].every(validNumber)||!(flight>0&&flight<landing&&speed>0)) return false;
  if(clip.p!==null&&(!Array.isArray(clip.p)||clip.p.length!==3||
    ![-1,1].includes(clip.p[0])||![-1,1].includes(clip.p[1])||![0,1].includes(clip.p[2]))) return false;
  let previous=-1,phase=0;
  for(const [index,row] of clip.f.entries()) {
    if(!Array.isArray(row)||row.length!==frameFields.length+2||!phases[row[0]]||
      (index===0&&row[0]!==0)||row[0]<phase||row[0]>phase+1||!row.slice(1,11).every(validNumber)||
      !row.slice(11,-1).every(value=>value===null||validNumber(value))||![0,1].includes(row.at(-1))||
      row[1]<=previous||row[1]<0||row[1]>landing+2) return false;
    previous=row[1];phase=row[0];
  }
  return phase===2;
}

export function unpackReplay(clip) {
  if(!validReplay(clip)) return null;
  const summary=readFields(clip.s,summaryFields);
  if(clip.w!==undefined) summary.waited=clip.w;
  if(clip.field===1||clip.field===2) summary.spatialWind=true;
  if(clip.field===2) summary.zonedWind=true;
  if(clip.p) summary.runout={turn:clip.p[0],brakeSide:clip.p[1],plow:Boolean(clip.p[2])};
  const frames=clip.f.map(row=>({...readFields(row.slice(1,-1),frameFields),state:phases[row[0]],
    landingStyle:row.at(-1)?'both':'telemark'}));
  return {summary,frames};
}

const liveFields=[...frameFields,'flightStart','outStart','takeoffAngle','takeoffSpeed','wind','windSide',
  'inrunLean','landingImpact','landingQuality','touchdownAngle','distance'];
const liveFlightStart=liveFields.indexOf('flightStart')+1,liveOutStart=liveFields.indexOf('outStart')+1;
const landingNames=['Telemark','Lądowanie obunóż','Podparcie','Upadek'];
export function packLiveFrame(actor) {
  const phase=phases.indexOf(actor.state);
  if(phase<0) return null;
  return [phase,...liveFields.map(key=>rounded(actor[key])),landingNames.indexOf(actor.landing),
    Number(actor.landingStyle==='both')];
}
export function validLiveFrames(rows) {
  return Array.isArray(rows)&&rows.length>0&&rows.length<=12&&rows.every((row,index)=>
    Array.isArray(row)&&row.length===liveFields.length+3&&phases[row[0]]&&
    row.slice(1,11).every(validNumber)&&row[1]>=0&&(!index||row[1]>rows[index-1][1])&&
    row.slice(11,-2).every(value=>value===null||validNumber(value))&&
    (row[0]===0||validNumber(row[liveFlightStart])&&row[liveFlightStart]<=row[1])&&
    (row[0]!==2||validNumber(row[liveOutStart])&&row[liveOutStart]<=row[1])&&
    [-1,0,1,2,3].includes(row.at(-2))&&[0,1].includes(row.at(-1)));
}
export function unpackLiveFrames(rows) {
  return rows.map(row=>({...readFields(row.slice(1,-2),liveFields),state:phases[row[0]],
    landing:landingNames[row.at(-2)],landingStyle:row.at(-1)?'both':'telemark'}));
}
