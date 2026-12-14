const clamp=(value,min=0,max=100)=>Math.max(min,Math.min(max,value));
const keyFor=(country,name)=>country+'|'+name;
const pointFormat=new Intl.NumberFormat('pl-PL',{maximumFractionDigits:1});
function numberFor(value) {
  let hash=2166136261;
  for(const letter of value) hash=Math.imul(hash^letter.codePointAt(0),16777619);
  return hash>>>0;
}
const draw=value=>numberFor(value)/0x100000000;

export function newCareerWorld() {
  return {
    form:{fitness:55,fatigue:15,confidence:50,target:null},
    rivals:{},
    squad:{assignment:'a',from:0},
    relations:{coach:55,press:50,selected:null,partners:{},weekAction:null},
    news:[]
  };
}

export function careerForm(s) {
  const {fitness,fatigue,confidence,target}=s.world.form;
  const ahead=target?.season===s.season?target.week-s.week:null;
  const peak=ahead===null?0:ahead===0?9:ahead===1?4:0;
  const score=clamp(Math.round(fitness*.63+confidence*.22+(100-fatigue)*.15+peak));
  const phase=fatigue>=70?'Przemęczenie':score>=74?'Szczyt formy':score<43?'Kryzys':
    s.world.squad.assignment==='b'?'Odbudowa formy':score>=60?'Stabilizacja':'Budowanie formy';
  return {score,phase,ahead,fitness,fatigue,confidence};
}

export function setPeakTarget(s,week,seasonLength) {
  if(s.pending||s.report?.contest||!Number.isInteger(week)||week<s.week||week>=seasonLength)return false;
  const old=s.world.form.target;
  if(old?.season===s.season)return false;
  s.world.form.target={week,season:s.season};
  return 'Ustalono konkurs docelowy.';
}

export function updateForm(s,activity,jump,entry) {
  const form=s.world.form;
  if(activity==='rest') {
    form.fatigue=clamp(form.fatigue-21);
    form.fitness=clamp(form.fitness-(form.fatigue<15?1:0));
    return;
  }
  if(activity==='week') {
    form.fatigue=clamp(form.fatigue-16);
    form.fitness=clamp(form.fitness-2);
    if(form.target?.season!==s.season)form.target=null;
    return;
  }
  const clean=jump.landing==='Telemark';
  const fall=jump.landing==='Upadek';
  if(activity==='contest') {
    const success=entry.place>0&&entry.place<=(s.chapter<3?10:20);
    form.fatigue=clamp(form.fatigue+18);
    form.confidence=clamp(form.confidence+(fall?-9:success?7:entry.place?0:-7));
    return;
  }
  form.fitness=clamp(form.fitness+(form.fatigue>=65?2:6));
  form.fatigue=clamp(form.fatigue+(fall?18:12));
  form.confidence=clamp(form.confidence+(fall?-3:clean?3:1));
}

export function formModifiers(s) {
  const offset=(careerForm(s).score-57)/100;
  return {timingTolerance:1+offset*.32,inrunStability:1+offset*.30,flightStability:1-offset*.30};
}

const firstNames=['Noah','Emil','Mika','Leon','Theo','Elias','Oskar','Luca','Adam','Alex','Kai','Thomas','Jan','Anton','Daniel','Samuel'];
const familyNames=['Berger','Lind','Wolf','Moser','Novak','Sato','Varga','Fuchs','Haug','Arai','Fischer','Falk','Sund','Salo','Kral','Winter'];
const polishFirst=['Jan','Karol','Marek','Wojciech','Michał','Oskar','Adam','Tomasz'];
const polishLast=['Mazur','Lis','Borowski','Zając','Kania','Borek','Kaczmarczyk','Pawlik'];

function nextTalent(row,generation) {
  const seed=numberFor(keyFor(row.country,row.name)+'|'+generation);
  const polish=row.country==='POL';
  const first=polish?polishFirst:firstNames,last=polish?polishLast:familyNames;
  const middle=first[(seed>>>16)%first.length];
  const name=first[seed%first.length]+' '+middle[0]+'. '+last[(seed>>>8)%last.length];
  return {country:row.country,name};
}

function bornIn(row,chapter) {
  return (chapter>=4?-19:chapter>=2?-16:-13)-numberFor(keyFor(row.country,row.name))%(chapter>=4?16:9);
}

export function careerRival(s,row,hs,tier=s.chapter,hill) {
  const baseKey=keyFor(row.country,row.name);
  const stored=s.world.rivals[baseKey];
  const born=stored?.born??bornIn(row,tier);
  const retirementAge=35+numberFor(baseKey)%6;
  const retired=s.season-born>=retirementAge;
  const firstReplacement=born+retirementAge;
  const generation=retired?1+Math.floor((s.season-firstReplacement)/18):0;
  const recovering=stored?.rest?.season===s.season&&stored.rest.until>=s.week;
  const replacement=retired||recovering;
  const identity=replacement?nextTalent(row,retired?generation:0):row;
  const key=keyFor(identity.country,identity.name);
  const profile=s.world.rivals[key];
  const firstSeason=retired?firstReplacement+(generation-1)*18:s.season;
  const debut=profile?.born??firstSeason-19;
  const age=s.season-(replacement?debut:born);
  const seed=numberFor(key);
  const specialty=['normal','large','flying'][seed%3];
  const size=hs>=185?'flying':hs>=115?'large':'normal';
  const favorite=['planica','vikersund','zakopane','lillehammer','oberstdorf','innsbruck','bischofshofen','garmisch'][seed%8];
  const affinity=hill===favorite?.045:0;
  const seasonWave=.07*Math.sin(s.week*.41+s.season*.9+seed%9);
  const seasonProgress=age<25?(age-21)*.012:age>31?-(age-31)*.009:.044;
  const recent=profile?.form??0;
  return {
    ...identity,
    careerProfile:{age,born:replacement?debut:born,specialty,favorite,replacement,
      ...(replacement?{replaces:row.name,reason:retired?'retirement':'rest'}:{}),
      adjustment:clamp(seasonWave+seasonProgress+recent+(specialty===size?.055:0)+affinity,-.24,.24)}
  };
}

export function recordCareerWorld(s,entry,race,jump,rivalResults=[]) {
  const world=s.world;
  const results=entry.rivals??[];
  for(const [country,name,place,profile] of rivalResults){
    const key=keyFor(country,name);
    const person=world.rivals[key]??={country,name,starts:0,podiums:0,form:0};
    if(profile)Object.assign(person,profile);
    person.starts++;
    if(place>0&&place<=3)person.podiums++;
    person.best=place>0?Math.min(person.best??Infinity,place):person.best??null;
    person.last={season:s.season,week:s.week,place,hill:race.hill};
    const recent=place>0?clamp(.065-(place-1)*.006,-.07,.065):-.09;
    person.form=Math.round((person.form*.6+recent*.4)*1000)/1000;
    if(s.chapter>=2&&draw(key+'|'+s.season+'|'+s.week+'|rest')<.012) {
      person.rest={season:s.season,until:s.week+1+(numberFor(key)%2)};
    }
  }
  const relations=world.relations;
  if(jump.landing==='Telemark'&&entry.place>0)relations.coach=clamp(relations.coach+2);
  if(!entry.place||jump.landing==='Upadek')relations.coach=clamp(relations.coach-3);
  const opponent=currentRivalry(s);
  if(opponent&&results.some(([country,name])=>keyFor(country,name)===opponent.id))entry.duel=opponent.id;
  const winner=results.find(([, ,place])=>place===1);
  const previousBest=s.history.slice(s.chapterStart,-1)
    .filter(row=>!row.rotation&&row.place).reduce((best,row)=>Math.min(best,row.place),Infinity);
  const name=s.profile.name;
  const title=entry.place===1?name+' wygrywa konkurs':
    entry.place>0&&entry.place<=3?name+' na podium':
    entry.place>0&&entry.place<previousBest?name+' z najlepszym wynikiem sezonu':
    winner?winner[1]+' wygrywa zawody':'Zakończono konkurs';
  const duel=entry.duel&&results.find(([country,name])=>keyFor(country,name)===entry.duel);
  const outcome=duel?.[2]>0&&entry.place>0?
    ' Bezpośredni pojedynek · '+duel[1]+' · '+(entry.place<duel[2]?'wygrana.':entry.place>duel[2]?'przegrana.':'remis.'):'';
  const result=entry.place?name+' zajmuje '+entry.place+'. miejsce i zdobywa '+pointFormat.format(entry.points)+' pkt.'+outcome:
    name+' kończy start bez miejsca w klasyfikacji konkursu.';
  addCareerNews(s,title,race.title+' · '+result,entry.actionId);
}

export function addCareerNews(s,title,body,photo=null) {
  s.world.news.unshift({season:s.season,week:s.week,title,body,photo});
  s.world.news.length=Math.min(24,s.world.news.length);
}

export function currentRivalry(s) {
  const rivals=new Map();
  for(const entry of s.history.slice(-14)){
    if(!entry.place)continue;
    for(const [country,name,place] of entry.rivals??[]){
      if(!(place>0)||Math.abs(entry.place-place)>12)continue;
      const id=keyFor(country,name);
      const pair=rivals.get(id)??{id,country,name,wins:0,losses:0,ties:0,starts:0,weight:0};
      rivals.set(id,pair);
      pair.starts++;
      if(entry.place<place)pair.wins++;
      else if(entry.place>place)pair.losses++;
      else pair.ties++;
      pair.weight+=13-Math.abs(entry.place-place)+(country===s.profile.country?2:0);
    }
  }
  return rivals.get(s.world.relations.selected)??[...rivals.values()]
    .sort((a,b)=>b.weight-a.weight||b.starts-a.starts||a.id.localeCompare(b.id))[0]??null;
}

export function relationshipAction(s,kind) {
  if(s.pending||s.report?.contest||s.world.relations.weekAction)return false;
  const relations=s.world.relations;
  const rival=currentRivalry(s);
  if(kind==='train'){
    if(!rival||s.remaining<1)return false;
    s.remaining--;
    relations.selected=rival.id;
    relations.partners[rival.id]=clamp((relations.partners[rival.id]??0)+14);
    s.world.form.fitness=clamp(s.world.form.fitness+(relations.partners[rival.id]>=42?7:5));
    s.world.form.fatigue=clamp(s.world.form.fatigue+9);
  } else if(kind==='coach'){
    if(s.remaining<1)return false;
    s.remaining--;
    relations.coach=clamp(relations.coach+9);
    s.world.form.confidence=clamp(s.world.form.confidence+5);
  } else if(kind==='press'){
    relations.press=clamp(relations.press+7);
    s.media=clamp(s.media+(relations.press>=70?3:2));
    s.world.form.fatigue=clamp(s.world.form.fatigue+4);
  } else return false;
  relations.weekAction=kind;
  return 'Zapisano decyzję i jej wpływ na przygotowania.';
}

export function rotationDecision(s) {
  const {assignment,from}=s.world.squad;
  const results=s.history.slice(from).filter(entry=>entry.season===s.season&&entry.actionId);
  if(assignment==='b'){
    return results.filter(entry=>entry.rotation&&entry.place>0&&entry.place<=15).length>=2?'a':null;
  }
  const last=results.filter(entry=>(entry.cycle??entry.chapter)===4).slice(-3);
  const outside=last.filter(entry=>!entry.place||entry.place>30).length;
  return last.length===3&&outside>=(s.world.relations.coach>=75?3:2)?'b':null;
}
