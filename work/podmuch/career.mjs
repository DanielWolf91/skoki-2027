import {newCareerWorld,careerForm,formModifiers,setPeakTarget,updateForm,careerRival,recordCareerWorld,addCareerNews,currentRivalry,relationshipAction,rotationDecision} from './career-world.mjs';
import {gear,slots,tuning,setupOptions,skiFlex,starterKit,loadout,validKit,inInventory,gearChapter,gearUnlocked,purchasedPrice,gearChange,removeLegacyLoans,simulateKit,gearFinish,gearAppearance} from './career-workshop.mjs';
import {book,openLedger,careerPayout,careerPrizeType,careerExchangeRate,continentalRules,worldCupRules} from './career-finance.mjs';
import {skills,nextSkill,matchesPractice,recordSkillJump,recoveryBonus} from './career-skills.mjs';
import {sponsors,offersFor,signSponsor,settleMedia,settleSponsor,trackCareerDistance,sponsorTerms} from './career-sponsors.mjs';
import {newStoryState,storyById,currentStory,requiredStory,storyChoiceShortage,storyChanges,chooseStory,settleStories} from './career-story-state.mjs';
import {newAdventureState,ensureAdventure,claimAdventureRewards,settleAdventureContest,adventureSummaryCard,adventureView} from './career-adventure.mjs';
import {seasonTable,nationalSelection,canGuestStart,losesWorldCupPlace,canTeamStart} from './career-selection.mjs';
import {schedules,fullSchedules,latestCalendarVersion,championshipSchedules,championshipEditions,calendarHills,calendarSources} from './career-calendar.mjs';
import {coachSuggestion,coachMetric,evaluateCoachPlan} from './career-coach.mjs';
export {careerPayout} from './career-finance.mjs';
import {mountCabinet} from './career-cabinet.mjs';
import {careerVideoLibrary,practiceFor} from './career-video.mjs';
export {alignedTime} from './career-video.mjs';

const localHills={
  'career-small':{id:'career-small',name:'Klubowa · Podhale',k:35,hs:45,inrun:'slope'},
  'career-medium':{id:'career-medium',name:'Średnia Krokiew · Zakopane',k:65,hs:70,inrun:'slope'},
  'career-iron':{id:'career-iron',name:'Szczyrk · Skalite',k:70,hs:77,inrun:'slope'},
  'career-stams':{id:'career-stams',name:'Stams',k:105,hs:115,inrun:'slope'},
  'career-falun':{id:'career-falun',name:'Falun · Lugnet',k:90,hs:100,inrun:'tower'},
  'career-predazzo-nh':{id:'career-predazzo-nh',name:'Predazzo · normalna',k:98,hs:107,inrun:'tower',windFactor:9},
  'career-predazzo-lh':{id:'career-predazzo-lh',name:'Predazzo · duża',k:128,hs:141,inrun:'tower'}
};
const event=(title,hill,options={})=>({title,hill,...options});
const legacyChapters=[
  {name:'Młodzik',goal:'Ukończ oba starty, w tym jeden w najlepszej ósemce.',top:8,required:1,count:12,final:8,level:'easy',club:true,events:[
    event('Konkurs klubowy','career-small'),event('ORLEN Cup · Zakopane','career-medium',{source:'pzn',edition:'18–20 grudnia 2026'})
  ]},
  {name:'Junior',goal:'Zajmij przynajmniej raz miejsce w najlepszej ósemce.',top:8,required:1,count:16,final:12,level:'easy',club:true,events:[
    event('ORLEN Cup · Zakopane','career-medium',{source:'pzn'}),event('Ogólnopolska Olimpiada Młodzieży','career-iron',{source:'pzn',edition:'22–28 lutego 2027',incident:'camp'})
  ]},
  {name:'FIS Cup',rivals:'fisCup',goal:'Zdobądź co najmniej jedno miejsce w najlepszej dziesiątce.',top:10,required:1,count:24,qualify:18,final:14,level:'easy',events:[
    event('Debiut w FIS Cup','career-iron'),event('FIS Cup · wyjazd','career-stams',{incident:'weather'})
  ]},
  {name:'Puchar Kontynentalny',rivals:'continentalCup',goal:'Dwa razy ukończ konkurs w najlepszej piętnastce, aby wejść do selekcji kadry.',top:15,required:2,count:26,qualify:22,final:16,level:'easy',events:[
    event('Puchar Kontynentalny · Stams','career-stams',{source:'fis'}),event('Puchar Kontynentalny · Bischofshofen','bischofshofen',{source:'fis'}),event('Puchar Kontynentalny · Oberstdorf','oberstdorf',{source:'fis',incident:'camp'})
  ]},
  {name:'Puchar Świata',rivals:'worldCup',goal:'Dwa wyniki w najlepszej dwudziestce otwierają sezon mistrzowski.',top:20,required:2,count:50,qualify:40,final:30,level:'medium',events:[
    event('Puchar Świata · Lillehammer','lillehammer',{source:'fis',incident:'support'}),
    ...['oberstdorf','garmisch','innsbruck','bischofshofen'].map((hill,index)=>event('Turniej Czterech Skoczni',hill,{
      source:'fis',ko:true,tour:index+1,edition:['29 grudnia 2026','1 stycznia 2027','3 stycznia 2027','6 stycznia 2027'][index]
    })),
    event('Puchar Świata · Zakopane','zakopane',{source:'fis'})
  ]},
  {name:'Sezon mistrzowski',goal:'Walcz o medale w każdym z czterech konkursów.',top:1,required:1,count:44,qualify:36,final:30,level:'medium',events:[
    event('Mistrzostwa świata · Falun','career-falun',{source:'falun',edition:'28 lutego 2027',medals:'world',incident:'majorCamp'}),
    event('Igrzyska olimpijskie · skocznia normalna','career-predazzo-nh',{source:'olympicsNormal',edition:'9 lutego 2026',medals:'olympic',incident:'majorCamp',qualify:0,count:50}),
    event('Igrzyska olimpijskie · skocznia duża','career-predazzo-lh',{source:'olympicsLarge',edition:'14 lutego 2026',medals:'olympic',qualify:0,count:50}),
    event('Mistrzostwa świata w lotach · Planica','planica',{source:'flying',edition:'Planica 2028',medals:'flying',incident:'majorCamp',qualify:40,count:50,rounds:4})
  ]}
];
export const chapters=legacyChapters.map((chapter,index)=>({...chapter,
  events:schedules[index]??championshipSchedules[0],
  ...(index===0?{goal:'Ukończ przynajmniej raz konkurs w najlepszej ósemce.'}:{}),
  ...(index===5?{goal:'Walcz w Pucharze Świata i o medale w bieżącej edycji mistrzowskiej.'}:{})
}));
const championshipOf=s=>s.championship??0;
const hasShorterSeason=chapter=>chapter===2||chapter===3;
export function scheduleFor(s) {
  if(!s.calendarVersion) return legacyChapters[s.chapter]?.events;
  if(s.chapter===5) return championshipSchedules[championshipOf(s)];
  return (s.calendarVersion===1?fullSchedules:schedules)[s.chapter];
}
const maxStarts=Math.max(...fullSchedules.map(events=>events.length),...championshipSchedules.map(events=>events.length));
const sources={
  ...calendarSources,
  pzn:['Kalendarz PZN 2026/27','https://www.test.pzn.pl/uploaded_files/1794938406_kalendarz-pzn-skn-zima-2026-2027-z-dn-17112026.pdf'],
  fis:['Kalendarz FIS 2026/27','https://www.fis-ski.com/DB/ski-jumping/calendar-results.html?sectorcode=JP&seasoncode=2027'],
  fisCup:['Wyniki FIS Cup · Einsiedeln, 13.09.2026','https://www.fis-ski.com/DB/general/results.html?sectorcode=JP&raceid=7761'],
  continentalCup:['Wyniki Pucharu Kontynentalnego · Stams, 19.09.2026','https://www.fis-ski.com/DB/general/results.html?sectorcode=JP&raceid=7911'],
  worldCup:['Wyniki Pucharu Świata · Lillehammer','https://www.fis-ski.com/DB/general/results.html?sectorcode=JP&raceid=7797'],
  falun:['Program FIS · Falun 2027','https://www.fis-ski.com/DB/general/results.html?raceid=7930&sectorcode=JP'],
  olympicsNormal:['FIS · konkurs olimpijski HS107','https://medias4.fis-ski.com/pdf/2026/JP/3188/2026JP3188RL1.pdf'],
  olympicsLarge:['FIS · konkurs olimpijski HS141','https://medias4.fis-ski.com/pdf/2026/JP/3190/2026JP3190SLR1.pdf'],
  flying:['FIS · MŚ w lotach 2028','https://assets.fis-ski.com/f/252177/x/25cbbd615b/2025_10_21_fis_council_summaryminutes.pdf#page=6'],
  staff:['PZN · składy sztabów 2026/27','https://www.pzn.pl/skoki-narciarskie']
};
const clubs={podhale:{name:'KS Podhale',color:'#a52636'},beskidy:{name:'KS Beskidy',color:'#158180'}};
const drills={takeoff:'Rytm progu',flight:'Kontrola wiatru',landing:'Pewny telemark',test:'Test zestawu'};
const coaches={
  club:{name:'Marta Łącka',role:'Trenerka klubowa',fee:0,drill:'landing',note:'Ćwiczenie telemarku i regeneracja +26%.'},
  technique:{name:'Piotr Wysocki',role:'Technika wybicia',fee:140,drill:'takeoff',note:'Specjalistyczny trening progu. Regeneracja +20%.'},
  flight:{name:'Ewa Wilk',role:'Analiza lotu',fee:180,drill:'flight',note:'Specjalistyczny trening przy bocznym wietrze. Regeneracja +20%.'}
};
const staffs={
  junior:{name:'Daniel Kwiatkowski',role:'Kadra Narodowa Juniorów',drill:'takeoff',
    briefing:'Pierwsze zgrupowanie · pracuj nad powtarzalnością wybicia.'},
  b:{name:'Wojciech Topór',role:'Kadra B mężczyzn',drill:'flight',
    briefing:'Przed debiutem w Pucharze Kontynentalnym sprawdź pozycję przy bocznym wietrze.'},
  a:{name:'Maciej Maciusiak',role:'Kadra A mężczyzn',drill:'landing',
    briefing:'Przed debiutem w Pucharze Świata przećwicz telemark na większej skoczni.'}
};
const staffId=s=>[null,'junior','junior','b','a','a'][s.chapter]??null;
const staffFor=s=>staffs[staffId(s)]??null;
const newStaff=s=>staffFor(s)&&!s.staffAccepted.includes(staffId(s));
function finishContext(s,race,chapterIndex,training) {
  const member=person=>person?{name:person.name,country:s.profile.country}:null;
  // Use the event class: guest starts and regular rounds of the championship season are World Cup races.
  const level=training?0:race.medals==='olympic'?5:race.medals?4:chapterIndex>=4?3:chapterIndex===3?2:1;
  return {level,coach:member(coaches[s.coach]),staff:newStaff(s)?null:member(staffFor(s))};
}
const incidents={
  majorCamp:{name:'Przygotowania do mistrzostw',description:'Zgrupowanie daje osobny skok na skoczni zawodów. Regeneracja zwiększa gotowość o 18% bez zajmowania bloku.',yes:'Zgrupowanie · 95 zł',no:'Regeneracja · +18%',fee:95},
  camp:{name:'Zaproszenie na zgrupowanie',description:'Klub może zorganizować dodatkowy skok treningowy na skoczni następnego startu.',yes:'Jedź na obóz · 120 zł',no:'Trenuj w klubie',fee:120},
  weather:{name:'Jury przesuwa konkurs',description:'Silny wiatr opóźnił start. Dodatkowy czas możesz przeznaczyć na regenerację.',yes:'Wykorzystaj przerwę · +15%',no:'Zachowaj plan',fee:0},
  support:{name:'Oferta wsparcia klubu',description:'Klub pokryje część kosztów wyjazdu po udanym awansie do kadry.',yes:'Przyjmij wsparcie · +240 zł',no:'Jedź samodzielnie',fee:0}
};
export const storageKey='podmuch-career-v1';
const version=4;
const difficulties={easy:'Łatwy',medium:'Standardowy',hard:'Trudny'};
const difficultyOptions=selected=>Object.entries(difficulties).map(([id,label])=>
  `<option value="${id}"${selected===id?' selected':''}>${label}</option>`).join('');
const clone=value=>JSON.parse(JSON.stringify(value));
const has=(obj,key)=>Object.hasOwn(obj,key);
const guestRace=event('Puchar Świata · gościnny start w Zakopanem','zakopane',{source:'fis'});
const teamRace=event('Konkurs drużynowy · Zakopane','zakopane',{team:true});
const scheduledRace=s=>scheduleFor(s)[s.week];
function rotationRace(s,race) {
  const local=schedules[3][s.week%schedules[3].length];
  return {title:'Puchar Kontynentalny · start kadry B',hill:local.hill,date:race.date,rotation:true};
}
const current=s=>{
  const race=scheduledRace(s);
  if(s.world?.squad.assignment==='b'&&s.chapter>=4)return rotationRace(s,race);
  return s.guest?(s.calendarVersion?{...guestRace,date:race.date}:guestRace):race;
};
const guestOpen=s=>(!s.calendarVersion||scheduledRace(s).date==='2027-01-17')&&canGuestStart(s,scheduleFor(s).length);
const teamOpen=s=>s.world?.squad.assignment!=='b'&&(!s.calendarVersion||scheduledRace(s).hill==='zakopane'&&scheduledRace(s).date==='2027-01-17')&&canTeamStart(s);
const teamRaceFor=s=>s.calendarVersion?{...teamRace,date:'2027-01-16',source:'worldCalendar'}:teamRace;
export const raceFormat=(chapter,race)=>({count:race.ko?51:race.count??chapter.count,
  qualify:race.qualify??chapter.qualify??0,final:race.final??chapter.final,rounds:race.rounds??2});
const isInteger=(v,low,high)=>Number.isInteger(v)&&v>=low&&v<=high;
const kinds=['contest','team',...Object.keys(drills)];
const emptyStats=()=>Object.fromEntries(Object.keys(drills).map(id=>[id,0]));
const cleanName=value=>typeof value==='string'?value.trim().slice(0,28):'';
const newWorkshop=()=>({fittings:{boots:starterKit.boots,bindings:starterKit.bindings},tune:'neutral',bench:null,
  staffAccepted:[],reviewHill:null});
export function newCareer(profile,club,coach,id,difficulty='medium') {
  if(!has(clubs,club)||!has(coaches,coach)||!has(difficulties,difficulty)||!cleanName(profile.name)) return null;
  const career={version,id,profile:{...profile,livery:null,name:cleanName(profile.name),country:'POL',suit:clubs[club].color},club,coach,difficulty,
    chapter:0,week:0,season:1,chapterStart:0,calendarVersion:latestCalendarVersion,championship:0,budget:650,xp:0,readiness:88,stats:emptyStats(),
    owned:Object.values(starterKit),equipment:'club',skills:{},skillProgress:{},media:0,mediaBests:{},contract:null,remaining:2,incident:null,history:[],report:null,pending:null,guest:false,teamHistory:[],coachPlan:null,coachReview:null,story:newStoryState(),adventure:newAdventureState(id),world:newCareerWorld(),...newWorkshop()};
  openLedger(career,'Budżet na start');
  book(career,-coaches[coach].fee,'Zatrudnienie · '+coaches[coach].name);
  return career;
}
export function loadCareer(serialized) {
  try {
    const s=JSON.parse(serialized);
    if(s?.version===1&&Array.isArray(s.owned)) {
      Object.assign(s,newWorkshop(),{version:2,owned:[...new Set([...s.owned,...Object.values(starterKit)])]});
      if(s.pending) s.pending.kit={...loadout(s),skis:s.pending.item};
    }
    const legacyLedger=s?.version===2;
    if((legacyLedger||s?.version===3)&&Array.isArray(s.skills)) {
      s.skills=Object.fromEntries(s.skills.map(id=>[id,5]));
      if(Array.isArray(s.bench?.skills)) s.bench.skills=Object.fromEntries(s.bench.skills.map(id=>[id,5]));
      s.skillProgress=Object.fromEntries(Object.entries(skills).flatMap(([id,skill])=>s.stats?.[skill.metric]>0?[[id,1]]:[]));
      s.media=Math.min(100,(s.history??[]).reduce((total,entry)=>total+(entry.place?entry.place<=3?6:2:1),0));
      s.mediaBests={};
      s.contract=null;
      s.version=version;
    }
    if(s?.loans&&s.fittings&&Array.isArray(s.owned)) removeLegacyLoans(s);
    if(!s||s.version!==version||typeof s.id!=='string'||!cleanName(s.profile?.name)||!has(clubs,s.club)||
      !has(coaches,s.coach)||!isInteger(s.chapter,0,chapters.length-1)||
      (s.calendarVersion!==undefined&&!isInteger(s.calendarVersion,0,latestCalendarVersion))||
      !isInteger(championshipOf(s),0,championshipSchedules.length-1)||!isInteger(s.week,0,scheduleFor(s).length-1)||
      !isInteger(s.season,1,1e6)||!isInteger(s.budget,0,1e9)||!isInteger(s.xp,0,1e9)||!isInteger(s.readiness,0,100)||
      !isInteger(s.remaining,0,3)||!Array.isArray(s.owned)||!s.owned.every(id=>has(gear,id))||
      !s.fittings||!validKit(loadout(s))||!Object.keys(slots).every(slot=>inInventory(s,loadout(s)[slot]))||
      !Array.isArray(s.staffAccepted)||!s.staffAccepted.every(id=>has(staffs,id))||
      !s.skills||Array.isArray(s.skills)||!Object.entries(s.skills).every(([id,level])=>has(skills,id)&&isInteger(level,1,5))||
      !s.skillProgress||!Object.entries(s.skillProgress).every(([id,count])=>has(skills,id)&&isInteger(count,0,4))||
      !isInteger(s.media,0,100)||!s.mediaBests||!Object.values(s.mediaBests).every(distance=>Number.isFinite(distance)&&distance>0)||
      !Object.keys(drills).every(key=>isInteger(s.stats?.[key],0,1e9))||
      !Array.isArray(s.history)||!isInteger(s.chapterStart,0,s.history.length)) return null;
    if(s.pending) {
      const {kind,seed,id,item,checkpoint}=s.pending;
      if(!kinds.includes(kind)||!isInteger(seed,0,0x7fffffff)||typeof id!=='string'||!has(gear,item)||!validKit(s.pending.kit)) return null;
      if(checkpoint) {
        const resumeFinal=kind==='contest'&&checkpoint.next==='round'&&checkpoint.stage==='final'&&
          Array.isArray(checkpoint.order)&&Number.isFinite(checkpoint.finalJump?.distance)&&
          Number.isFinite(checkpoint.finalJump.timing)&&Number.isFinite(checkpoint.finalJump.flight)&&
          ['Telemark','Lądowanie obunóż','Podparcie','Upadek'].includes(checkpoint.finalJump.landing);
        if((!resumeFinal&&!['first','second','third','final'].includes(checkpoint.next))||!Array.isArray(checkpoint.jumps)||
          !Array.isArray(checkpoint.events?.[0]?.entry)||!Array.isArray(checkpoint.events[0].bibNumbers)||
          !Array.isArray(checkpoint.roster)||!Array.isArray(checkpoint.history)) return null;
      }
    }
    if(s.contract&&(!has(sponsors,s.contract.id)||!isInteger(s.contract.starts,1,maxStarts)||
      !isInteger(s.contract.done,0,s.contract.starts-1)||!isInteger(s.contract.hits,0,s.contract.done))) return null;
    s.difficulty??='medium';
    if(!has(difficulties,s.difficulty)) return null;
    s.guest??=false;
    s.teamHistory??=[];
    s.coachPlan??=null;
    s.coachReview??=null;
    if(typeof s.guest!=='boolean'||(s.guest&&s.chapter!==3)||!Array.isArray(s.teamHistory)||
      (s.coachPlan&&!coachMetric(s.coachPlan.metric))||(s.coachReview&&!coachMetric(s.coachReview.metric))) return null;
    s.story??=newStoryState();
    ensureAdventure(s);
    const world=s.world;
    if(!world||!world.form||!world.rivals||!world.relations?.partners||!Array.isArray(world.news)||
      !['a','b'].includes(world.squad?.assignment)||!isInteger(world.squad.from,0,s.history.length)||
      !['fitness','fatigue','confidence'].every(key=>isInteger(world.form[key],0,100))) s.world=newCareerWorld();
    if(!Array.isArray(s.story.entries)||!isInteger(s.story.nextBlocks,0,1)||
      !s.story.entries.every(entry=>has(storyById,entry.id)&&isInteger(entry.choice,-1,storyById[entry.id].options.length-1)&&
        isInteger(entry.start,0,s.history.length)&&isInteger(entry.season,1,1e6)&&isInteger(entry.week,0,maxStarts-1)&&
        typeof entry.date==='string'&&entry.changes)) return null;
    if(legacyLedger||!Array.isArray(s.finance)) openLedger(s,'Saldo przeniesione z zapisu');
    if(s.calendarVersion===1&&hasShorterSeason(s.chapter)&&s.week===0&&!s.pending&&!s.report?.contest) {
      s.calendarVersion=latestCalendarVersion;
    }
    return s;
  } catch {return null;}
}
const nextReadiness=(value,delta)=>Math.max(0,Math.min(100,value+delta));
const hasDrill=(s,id)=>id==='test'||id===coaches[s.coach].drill||!newStaff(s)&&id===staffFor(s)?.drill||
  Boolean(s.skills[({takeoff:'rytm',flight:'analiza',landing:'telemark'})[id]]);
const chapterHits=s=>s.history.slice(s.chapterStart).filter(item=>item.chapter===s.chapter&&!item.rotation&&item.place&&
  item.place<=(item.guest?20:chapters[s.chapter].top)).length;
export function preparation(s,command,id) {
  if(s.pending) return false;
  if(command==='difficulty'&&has(difficulties,id)) {s.difficulty=id;return true;}
  if(command==='story') return chooseStory(s,current(s),id);
  if(command==='claim-adventure') return claimAdventureRewards(s);
  if(command==='peak') return setPeakTarget(s,Number(id),scheduleFor(s).length);
  if(command==='relation') return relationshipAction(s,id);
  if(command==='guest') {
    if(!['accept','decline'].includes(id)||!guestOpen(s)) return false;
    s.guest=id==='accept';
    return s.guest?'Przyjęto powołanie na gościnny start Pucharu Świata.':'Wybrano start w Pucharze Kontynentalnym.';
  }
  if(command==='staff'&&newStaff(s)) {
    s.staffAccepted.push(staffId(s));
    s.remaining=Math.min(3,s.remaining+1);
    return true;
  }
  if(command==='coach'&&has(coaches,id)&&id!==s.coach&&s.budget>=coaches[id].fee) {
    s.coach=id;
    book(s,-coaches[id].fee,'Zatrudnienie · '+coaches[id].name);
    return true;
  }
  if(['buy','equip','tune','setup'].includes(command)) return gearChange(s,command,id);
  if(command==='sponsor'&&has(sponsors,id)) {
    const offer=sponsors[id];
    return signSponsor(s,id,offer.season?scheduleFor(s).length-s.week:offer.starts);
  }
  if(command==='unlock'&&has(skills,id)) {
    const next=nextSkill(s,id);
    if(!next||next.blocked) return false;
    s.skills[id]=next.level;
    s.skillProgress[id]=0;
    s.xp-=next.cost;
    return true;
  }
  if(command==='rest'&&s.remaining>0) {
    s.remaining--;
    updateForm(s,'rest');
    s.readiness=nextReadiness(s.readiness,(s.coach==='club'?26:20)+recoveryBonus(s.skills.regeneracja??0));
    return true;
  }
  if(command==='incident'&&!s.report?.contest&&incidents[current(s).incident]&&s.incident===null&&['yes','no'].includes(id)) {
    const type=current(s).incident;
    if(id==='yes') {
      if(s.budget<incidents[type].fee) return false;
      if(type==='camp') {
        book(s,-incidents[type].fee,incidents[type].name+' · '+current(s).title);
        s.remaining=Math.min(3,s.remaining+1);
      }
      if(type==='majorCamp') {
        book(s,-incidents[type].fee,'Zgrupowanie · '+current(s).title);
        s.campAvailable=true;
      }
      if(type==='weather') s.readiness=nextReadiness(s.readiness,15);
      if(type==='support') book(s,240,'Wsparcie klubu');
    } else if(type==='majorCamp') {
      s.readiness=nextReadiness(s.readiness,18);
    }
    s.incident=id;
    return true;
  }
  return false;
}
const canEnterContest=s=>!s.pending&&!s.campAvailable&&!s.report?.contest&&!newStaff(s)&&
  (!current(s).incident||s.incident!==null);
export function beginAttempt(s,kind,seed,id,item=s.equipment,{guided=false,bench=false,coached=false}={}) {
  if(s.pending) return false;
  const secondTest=bench&&s.bench?.runs.length===1;
  const camp=kind==='test'&&!guided&&!bench&&!!s.campAvailable;
  if(kind==='team') {
    if(!teamOpen(s)||newStaff(s)) return false;
  } else if(kind==='contest') {
    if(!canEnterContest(s)) return false;
  } else if(!has(drills,kind)||!guided&&!hasDrill(s,kind)||!secondTest&&s.remaining<1&&!camp||s.report?.contest&&!guided) {
    return false;
  }
  if(!has(gear,item)||kind!=='test'&&item!==s.equipment||kind==='test'&&!gearUnlocked(s,item)) return false;
  const kit=loadout(s);
  if(bench&&kind==='test') {
    if(secondTest) {
      s.pending={kind,seed,id,item:s.bench.item,kit:s.bench.b,checkpoint:null,bench:2};
      return true;
    }
    const slot=gear[item].slot;
    if(kit[slot]===item&&kit.tune==='neutral'&&!Object.values(kit.setup??{}).some(Boolean)) return false;
    s.bench={a:kit,b:kit[slot]===item?{...kit,tune:'neutral',setup:undefined}:{...kit,[slot]:item},item,skills:{...s.skills},
      hill:current(s).hill,runs:[]};
    s.pending={kind,seed,id,item,kit,checkpoint:null,bench:1};
    return true;
  }
  if(coached) {
    const plan=coachSuggestion(s.history);
    if(!plan||s.coachPlan||plan.metric!==kind) return false;
    s.coachPlan=plan;
  }
  s.pending={kind,seed,id,item,kit:{...kit,[gear[item].slot]:item},checkpoint:null,guided,camp,coached,form:formModifiers(s)};
  if(kind==='contest') s.pending.bestAtStart=s.mediaBests[current(s).hill]??0;
  return true;
}
export function finishAttempt(s,id,jump,contest) {
  if(s.pending?.id!==id) return false;
  const {kind,item,bench,guided,camp}=s.pending;
  if((kind==='contest'||kind==='team')&&!contest) return false;
  const previous=s.report?.jump;
  const report={jump,kind,item,previousFlight:previous?.flight??null};
  if(kind==='team') {
    if(!contest.team) return false;
    const entry={season:s.season,week:s.week,place:contest.place,points:contest.points,rows:contest.team};
    s.teamHistory.push(entry);
    report.team=entry;
    s.readiness=nextReadiness(s.readiness,-14);
    report.earned=contest.place<=3?3:1;
    s.xp+=report.earned;
    const previousMedia=s.media;
    s.media=Math.min(100,s.media+(contest.place<=3?7:2));
    report.media={gain:s.media-previousMedia,labels:['Start w reprezentacji']};
    recordSkillJump(s,jump,'contest');
    updateForm(s,'contest',jump,entry);
    addCareerNews(s,contest.place<=3?'Polska na podium konkursu drużynowego':'Polska kończy konkurs drużynowy',
      'Zakopane · '+contest.place+'. miejsce i '+contest.points+' pkt.');
  } else if(kind==='contest') {
    const race=current(s),simulated=contest.simulated===true;
    if(!simulated) {
      recordSkillJump(s,jump,kind);
      trackCareerDistance(s,race.hill,jump);
    }
    const {place,points,unfinished,scores,tied}=contest;
    const entry={chapter:s.chapter,season:s.season,week:s.week,place,points,unfinished,actionId:id};
    if(simulated) {entry.simulated=true;report.rounds=contest.jumps;}
    else entry.technique=jump;
    if(s.calendarVersion) {entry.calendarVersion=s.calendarVersion;entry.championship=championshipOf(s);}
    if(s.guest) entry.guest=true;
    if(race.rotation){entry.rotation=true;entry.cycle=3;}
    else if(s.guest||s.chapter===5&&!race.medals) entry.cycle=4;
    if(Array.isArray(contest.rivals)) entry.rivals=contest.rivals.map(row=>row.slice(0,3));
    if(current(s).tour&&Array.isArray(scores)) entry.tourScores=scores;
    s.history.push(entry);
    report.contest=entry;
    const cycle=entry.cycle??s.chapter;
    report.reward=careerPayout(place,cycle,tied,race.medals);
    book(s,report.reward,careerPrizeType(cycle)+' · '+race.title);
    if(s.coachPlan&&!simulated) {
      s.coachReview=evaluateCoachPlan(s.coachPlan,jump);
      s.coachPlan=null;
    }
    report.media=settleMedia(s,entry,race);
    report.adventure=settleAdventureContest(s,entry,race,jump,contest.rivals);
    report.sponsor=settleSponsor(s,entry);
    entry.reward=report.reward;
    report.earned=place?2:1;
    s.xp+=report.earned;
    s.readiness=nextReadiness(s.readiness,-22+(jump.landing==='Telemark'?(s.skills.balans??0):0));
    settleStories(s,entry);
    updateForm(s,'contest',jump,entry);
    recordCareerWorld(s,entry,race,jump,contest.rivals);
    report.balance=s.budget;
  } else {
    const met=matchesPractice(kind,jump);
    if(bench!==1) recordSkillJump(s,jump,kind);
    // A sound all-round trial can fulfil the first practice milestone in multiple disciplines.
    const baseline=kind==='test'?['takeoff','flight','landing']:[];
    if(bench) s.bench.runs.push(jump);
    if(camp) s.campAvailable=false;
    if(bench!==2) {
      if(!camp) s.remaining--;
      s.readiness=nextReadiness(s.readiness,-9);
      updateForm(s,'training',jump);
    }
    if(met&&bench!==1) {
      s.stats[kind]++;
      report.earned=s.stats[kind]<=3?1:0;
      s.xp+=report.earned;
    }
    for(const key of baseline) if(matchesPractice(key,jump)&&s.stats[key]===0) s.stats[key]=1;
    report.met=met;
  }
  if(!guided||!s.report?.contest) s.report=report;
  s.pending=null;
  return true;
}
const hasGuestResult=s=>s.chapter===3&&s.history.slice(s.chapterStart).some(entry=>entry.guest&&entry.place>0&&entry.place<=20);
export function nextWeek(s) {
  if(!s.report?.contest||s.pending) return false;
  const chapter=chapters[s.chapter];
  const last=s.week===scheduleFor(s).length-1;
  const selection=[2,3].includes(s.chapter)?nationalSelection(s):null;
  const qualifies=chapterHits(s)>=chapter.required&&(!selection||selection.eligible||hasGuestResult(s));
  let transition='';
  const previousSeason=s.season,assignment=s.world.squad.assignment;
  if((last||!s.calendarVersion)&&(losesWorldCupPlace(s)||s.chapter>=4&&assignment==='b')) {
    s.chapter=3;
    s.season++;
    s.week=0;
    s.chapterStart=s.history.length;
    transition='Rotacja kadry · dwa wyniki poza TOP 30. Odbuduj formę w Pucharze Kontynentalnym.';
  } else if(!last) {
    s.week++;
  } else if(s.chapter<chapters.length-1) {
    if(qualifies) {
      s.chapter++;
      transition='Awans · '+chapters[s.chapter].name;
    } else {
      transition='Brak powołania. Możesz spróbować ponownie w kolejnym sezonie.';
    }
    s.season++;
    s.week=0;
    s.chapterStart=s.history.length;
  } else {
    s.chapter--;
    if(s.calendarVersion) s.championship=(championshipOf(s)+1)%championshipSchedules.length;
    s.season++;
    s.week=0;
    s.chapterStart=s.history.length;
    transition='Zakończono sezon mistrzowski. Rozpoczynasz kolejny sezon Pucharu Świata.';
  }
  if(s.week===0) s.calendarVersion=latestCalendarVersion;
  if(s.season!==previousSeason){
    s.world.squad={assignment:'a',from:s.history.length};
    if(transition)addCareerNews(s,transition,'Decyzja sztabu po zakończeniu sezonu.');
  } else if(s.chapter>=4){
    const next=rotationDecision(s);
    // Keep an ongoing Four Hills Tour entry consistent between hills.
    const tour=scheduleFor(s)[s.week]?.tour;
    if(next&&!(tour>1)){
      s.world.squad={assignment:next,from:s.history.length};
      transition=next==='b'?'Rotacja kadry · starty w Pucharze Kontynentalnym':
        'Powołanie do kadry A · wracasz do Pucharu Świata';
      addCareerNews(s,transition,next==='b'?'Sztab zastąpił najbliższe starty PŚ startami w PK. Dwa wyniki w TOP 15 otwierają powrót.':
        'Dwa wyniki w TOP 15 Pucharu Kontynentalnego zapewniły powrót do składu.');
    }
  }
  updateForm(s,'week');
  s.world.relations.weekAction=null;
  s.report=null;
  s.guest=false;
  s.remaining=2+s.story.nextBlocks;
  s.story.nextBlocks=0;
  s.incident=null;
  s.campAvailable=false;
  if(s.bench?.runs.length!==2) s.bench=null;
  s.readiness=nextReadiness(s.readiness,22);
  return transition||true;
}
export const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const money=value=>value.toLocaleString('pl-PL')+' zł';
const number=(value,digits=1)=>value.toLocaleString('pl-PL',{minimumFractionDigits:digits,maximumFractionDigits:digits});
export const eventFor=entry=>{
  const race=scheduleFor(entry)?.[entry.week];
  return entry.rotation&&race?rotationRace(entry,race):entry.guest?guestRace:race;
};
const titleEarned=(s,kind)=>s.history.some(entry=>eventFor(entry)?.medals===kind&&entry.place===1);
const pageNames={plan:'Plan startu',adventure:'Przygoda',stories:'Dziennik',news:'Wiadomości',relationships:'Relacje',rivals:'Rywale',calendar:'Kalendarz',standings:'Klasyfikacje',selection:'Kadra',skills:'Umiejętności',gear:'Sprzęt',coach:'Sztab',video:'Powtórki',history:'Historia',finance:'Budżet',sponsors:'Sponsorzy',cabinet:'Trofea'};
const careerSections=[['Centrum',['plan','adventure','news','stories','video']],['Sezon',['calendar','standings','selection','rivals','history','cabinet']],
  ['Zawodnik',['skills','gear','coach','relationships']],['Finanse',['finance','sponsors']]];
const card=(body,selected=false)=>`<article class="career-card${selected?' career-selected':''}">${body}</article>`;
const action=(label,command,id='',{disabled=false,primary=false}={})=>`<button type="button" data-command="${command}" data-value="${id}" ${disabled?'disabled':''} ${primary?'data-primary':''}>${label}</button>`;
const polDate=new Intl.DateTimeFormat('pl-PL',{day:'numeric',month:'long',timeZone:'UTC'});
const raceDate=race=>{
  if(!race.date) return race.edition??'';
  const from=new Date(race.date+'T00:00:00Z');
  return race.endDate?polDate.formatRange(from,new Date(race.endDate+'T00:00:00Z')):polDate.format(from);
};
const sourceLink=id=>id?`<a href="${sources[id][1]}" target="_blank" rel="noopener">${sources[id][0]}</a>`:'';
export function tourStanding(history) {
  const lastTour=history.findLast(item=>item.tourScores);
  if(!lastTour) return null;
  const rounds=history.filter(item=>item.season===lastTour.season&&item.tourScores);
  const totals=new Map();
  for(const round of rounds) {
    for(const [bib,points] of round.tourScores) totals.set(bib,(totals.get(bib)??0)+Math.round(points*10));
  }
  const total=totals.get(0);
  return {season:lastTour.season,rounds:rounds.length,points:(total??0)/10,
    place:total===undefined?null:[...totals.values()].filter(points=>points>total).length+1};
}
function reportRewards(s) {
  const {reward,balance,media,sponsor,earned}=s.report;
  return `${reward?`<p class="career-metric">Wpłata do budżetu +${money(reward)}${Number.isFinite(balance)?' · Saldo po wypłacie '+money(balance):''}</p>`:''}
    ${media?.gain?`<p>Medialność +${media.gain} · ${media.labels.join(' · ')}</p>`:''}
    ${sponsor?`<p>${sponsor.name} · wypłata ${money(sponsor.base+sponsor.bonus)}
      ${sponsor.ended?` · koniec umowy · cel ${sponsor.hits}/${sponsor.goal}`:''}</p>`:''}
    ${earned?`<p class="career-metric">+${earned} pkt umiejętności</p>`:''}`;
}
function jumpReport(s) {
  if(!s.report) return '';
  const {jump,contest,kind,met,previousFlight,rounds}=s.report;
  const label=s.report.team?`Polska · ${s.report.team.place}. miejsce · ${number(s.report.team.points)} pkt`:contest?(contest.place?`${contest.place}. miejsce`:contest.unfinished?'Brak awansu':'Bez miejsca'):met?'Cel ćwiczenia osiągnięty':'Cel ćwiczenia do powtórzenia';
  if(contest?.simulated) {
    const stages={qual:'Kwalifikacje',first:'1. seria',second:'2. seria',third:'3. seria',
      final:current(s).rounds===4?'4. seria':'Finał'};
    return card(`<span class="career-kicker">Symulacja konkursu</span><h4>${label}</h4>
      ${contest.place?`<p>${number(contest.points)} pkt w konkursie</p>`:''}
      <ul class="career-list">${rounds.map(row=>`<li>${stages[row.stage]} · ${number(row.distance)} m · ${row.landing} · ${number(row.points)} pkt</li>`).join('')}</ul>
      ${reportRewards(s)}`);
  }
  const takeoffLevel=s.skills.rytm??0,flightLevel=s.skills.analiza??0,landingLevel=s.skills.telemark??0;
  const timed=(value,step)=>Math.round(value/step)*step;
  const early=takeoffLevel&&jump.lead!==null?
    jump.lead===0?' · próg w punkt':
      takeoffLevel===1?` · ${jump.lead>0?'przed':'po'} krawędzi`:
        ` · ${timed(Math.abs(jump.lead),[0,0,25,10,5,1][takeoffLevel])} ms ${jump.lead>0?'przed':'po'} krawędzi`:'';
  const precision=flightLevel===5?3:2;
  const comparison=flightLevel>=2&&previousFlight!==null?` · poprzednio ${number(previousFlight,precision)}`:'';
  const delta=flightLevel>=3&&previousFlight!==null?
    ` · zmiana ${jump.flight>=previousFlight?'+':''}${number(jump.flight-previousFlight,precision)}`:'';
  const flightGoal=flightLevel>=4?` · do celu ${number(Math.max(0,jump.flight-.14),precision)}`:'';
  const landing=landingLevel&&jump.landingMs!==null?
    landingLevel===1?` · ${jump.landingMs>0?'reakcja przed kontaktem':'reakcja przy kontakcie'}`:
      ` · reakcja ${timed(jump.landingMs,[0,0,50,25,10,1][landingLevel])} ms przed kontaktem`:'';
  const advice=jump.lead===null?'Spróbuj wybić się przy końcu progu.':jump.timing<.82?
    (jump.lead<0?`Wybicie ${-jump.lead} ms po krawędzi. Naciśnij przycisk wcześniej.`:'Przesuń ruch bliżej krawędzi progu.') :
    jump.landing==='Upadek'?'Otwórz sylwetkę przed kontaktem z zeskokiem.':jump.flight>.14?'Utrzymuj sylwetkę bliżej środka wskaźnika lotu.':'Powtórz rytm z tej próby przy kolejnej zmianie warunków.';
  return card(`<span class="career-kicker">${s.report.team?'Drużynówka':contest?'Wynik konkursu':drills[kind]}</span><h4>${label}</h4>
    <p><strong class="career-metric">${number(jump.distance)} m</strong> · ${escapeHTML(jump.landing)}${landing} · wybicie ${number(jump.timing*100,0)}%${early}</p>
    ${contest?.place?`<p>${number(contest.points)} pkt w konkursie</p>`:''}
    ${flightLevel?`<p>Średni błąd lotu ${number(jump.flight,precision)}${comparison}${delta}${flightGoal}</p>`:''}
    <p>${advice}</p>
    ${s.reviewHill?action('Powtórki skoku','tab','video'):''}
    ${reportRewards(s)}`);
}
function careerRaceFormat(s,race) {
  const chapter=chapters[s.guest||s.chapter===5&&!race.medals?4:s.chapter];
  const {qualify,rounds}=raceFormat(race.rotation?chapters[3]:chapter,race);
  if(race.ko) return 'Kwalifikacje do 50 · Pary KO';
  if(rounds===4) return 'Kwalifikacje do 40 · Cztery serie';
  return qualify?`Kwalifikacje do ${qualify} · Dwie serie`:'Dwie serie konkursowe';
}
function nextRaceView(s,hillName) {
  const race=current(s),incident=incidents[race.incident],report=s.report?.contest,pending=s.pending;
  const staffPending=newStaff(s),waiting=incident&&s.incident===null&&!report&&!pending;
  const event=pending?.kind==='team'?teamRaceFor(s):race;
  const starts=scheduleFor(s).length;
  const primary=pending?action('Wznów '+(pending.kind==='team'?'drużynówkę':pending.kind==='contest'?'konkurs':'trening'),'resume','',{primary:true}):
    report?action(s.week===starts-1?'Zakończ sezon':'Następny start','next','',{primary:true}):
    staffPending?action('Odbierz powołanie','tab','coach',{primary:true}):
    waiting?'':s.campAvailable?action('Skok na skoczni zawodów','jump','test',{primary:true}):action('Rozpocznij konkurs','jump','contest',{primary:true});
  return `<section class="career-next career-cover" aria-labelledby="career-race-title">
    <div class="career-next-header"><span class="career-kicker">${pending?'Próba w toku':report?'Rozegrany konkurs':'Najbliższy start'}</span>
      ${pending?.kind==='team'?'':`<span class="career-race-count">Start ${s.week+1} z ${starts}</span>`}</div>
    <h3 id="career-race-title">${event.title}</h3>
    <p class="career-race-meta"><span>${hillName(event.hill)}</span>${raceDate(event)?`<span>${raceDate(event)}</span>`:''}</p>
    <p class="career-race-format">${pending?.kind==='team'?'Konkurs reprezentacji':careerRaceFormat(s,race)}</p>
    ${staffPending&&!pending&&!report?'<p class="career-race-format">Przyjmij powołanie, aby wystartować.</p>':''}
    ${!staffPending&&waiting?`<div class="career-incident"><strong>${incident.name}</strong><p>${incident.description}</p><div class="career-actions">
      ${action(incident.yes,'incident','yes',{disabled:s.budget<incident.fee,primary:true})}${action(incident.no,'incident','no')}
    </div></div>`:`<div class="career-actions career-race-actions">${primary}${canEnterContest(s)?action('Symuluj konkurs','simulate-contest'):''}
      ${s.guest||guestOpen(s)||teamOpen(s)?action('Zobacz skład i powołania','tab','selection'):''}</div>`}</section>`;
}
const availableStory=s=>(s.report?.contest||s.report?.team?requiredStory:currentStory)(s,current(s));
function interviewFor(s,config) {
  // Preview only the exact pending decision. Its choice and effects remain in the story panel.
  const scene=availableStory(s);
  if(!scene?.gate.post) return null;
  const reporter=scene.speaker==='Reporterka'||scene.speaker==='Reporter';
  if(!reporter&&!scene.id.startsWith('story-mic-')&&scene.id!=='wc-podium-routine') return null;
  return {id:scene.id,title:scene.title,name:reporter?scene.speaker:'Reporter',
    profile:config.profile,finishContext:config.finishContext};
}
function planView(s,hillName) {
  const chapter=chapters[s.chapter],story=availableStory(s),latest=s.world.news[0];
  const report=s.report?.contest,pending=s.pending,staffPending=newStaff(s);
  const training=Object.keys(drills).filter(id=>hasDrill(s,id)).map(id=>action(drills[id],'jump',id));
  const upcoming=scheduleFor(s).slice(s.week+1,s.week+4);
  const nextResults=jumpReport(s);
  const {score,phase,ahead,fitness,fatigue,confidence}=careerForm(s);
  const target=s.world.form.target;
  const calendar=scheduleFor(s);
  const locked=Boolean(s.pending||s.report?.contest||target?.season===s.season);
  const candidates=calendar.flatMap((race,week)=>week>=s.week?[[race,week]]:[]);
  const quickChips=[
    story?`<button type="button" class="career-chip career-chip-accent" data-command="tab" data-value="stories">Dziennik · 1</button>`:'',
    latest?`<button type="button" class="career-chip" data-command="tab" data-value="news">Portal</button>`:'',
    `<button type="button" class="career-chip" data-command="tab" data-value="adventure">Przygoda</button>`,
    upcoming.length?`<button type="button" class="career-chip" data-command="tab" data-value="calendar">Kalendarz</button>`:''
  ].filter(Boolean).join('');
  const statusCard=card(`<div class="career-bars">
      <div class="career-bar-row"><div class="career-card-title"><span>Gotowość</span><strong>${s.readiness}%</strong></div>
        <div class="career-bar" role="progressbar" aria-label="Gotowość" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.readiness}"><i style="width:${s.readiness}%"></i></div></div>
      <div class="career-bar-row"><div class="career-card-title"><span>Forma · <em>${phase}</em></span><strong>${score}/100</strong></div>
        <div class="career-bar career-bar-cyan" role="progressbar" aria-label="Forma sportowa" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${score}"><i style="width:${score}%"></i></div></div>
    </div>
    <p class="career-status-meta">${staffFor(s)&&!staffPending?staffFor(s).name:coaches[s.coach].name} · ${gear[s.equipment].name}</p>
    ${!pending&&!report?`<div class="career-train-block">
      <div class="career-card-title"><span>Trening przed startem</span><strong>${s.remaining} ${s.remaining===1?'blok':s.remaining>=2&&s.remaining<=4?'bloki':'bloków'}</strong></div>
      ${s.remaining?`<div class="career-actions career-train-grid">${training.join('')}<button type="button" class="career-rest-btn" data-command="rest" data-value="">Regeneracja</button></div>`:'<p class="career-sub">Wszystkie bloki wykorzystane przed tym startem.</p>'}
    </div>`:''}
    <details class="career-compact-details"><summary>Szczegóły formy${ahead!==null&&target?` · Szczyt ${ahead===0?'teraz':ahead>0?`za ${ahead}`:'po starcie'}`:''}</summary>
      <p>Kondycja ${fitness} · Zmęczenie ${fatigue} · Pewność ${confidence}. Forma wpływa na balans w torach, tolerancję wybicia i stabilność w locie.</p>
      ${ahead!==null&&target?`<p>Cel formy: ${escapeHTML(calendar[target.week]?.title)} (${hillName(calendar[target.week]?.hill??current(s).hill)}).</p>`:''}
      ${locked?'':`<label>Zaplanuj szczyt formy<select id="career-peak-target">
        <option value="">Wybierz start</option>
        ${candidates.map(([race,week])=>`<option value="${week}">${week+1}. ${escapeHTML(race.title)} · ${escapeHTML(raceDate(race)??'')}</option>`).join('')}
      </select></label>`}</details>`,false);
  const weekBrief=card(`<div class="career-card-title"><h4>Tydzień w skrócie</h4><div class="career-chip-row">${quickChips}</div></div>
    ${story?`<p class="career-brief-note"><strong>${escapeHTML(story.theme)}:</strong> ${escapeHTML(story.title)}</p>`:latest?`<p class="career-brief-note"><strong>Portal:</strong> ${escapeHTML(latest.title)}</p>`:''}
    ${upcoming.length?`<ol class="career-list career-upcoming">${upcoming.map(event=>`<li><strong>${event.title}</strong>${raceDate(event)?`<span>${raceDate(event)}</span>`:''}</li>`).join('')}</ol>`:''}`);
  return `<div class="career-dashboard">
    <div class="career-main-column">${nextRaceView(s,hillName)}${nextResults}${weekBrief}</div>
    <div class="career-side-column">
      ${statusCard}
      ${card(`<div class="career-card-title"><h4>Cel sezonu</h4></div><p>${(s.calendarVersion?chapter:legacyChapters[s.chapter]).goal}</p>${s.chapter===5?'':promotionCard(s)}
        ${chapter.rivals?`<details class="career-compact-details"><summary>Źródło składu rywali</summary>${sourceLink(chapter.rivals)}</details>`:''}`)}
    </div>
  </div>`;
}

function newsView(s) {
  const [lead,...articles]=s.world.news;
  if(!lead)return card('<h3>Wiadomości</h3><p>Portal opublikuje relację po pierwszym konkursie.</p>');
  const article=(item,featured=false)=>`<article class="career-card career-news-article">
    ${featured?`<div class="career-news-cover career-story-art" data-art="crowd" aria-hidden="true">
      ${item.photo?`<img data-competition-photo="${escapeHTML(item.photo)}" alt="" hidden>`:''}</div>`:''}
    <span class="career-kicker">Sezon ${item.season} · Start ${item.week+1}</span>
    <h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(item.body)}</p></article>`;
  return `<h3 class="career-section">Wiadomości z sezonu</h3>${article(lead,true)}
    <div class="career-board career-news-grid">${articles.map(item=>article(item)).join('')}</div>`;
}

function relationshipsView(s) {
  const relations=s.world.relations,rival=currentRivalry(s);
  const disabled=Boolean(s.pending||s.report?.contest||relations.weekAction);
  return `<h3 class="career-section">Relacje i rywalizacja</h3>
    <div class="career-board">${card(`<h4>Sztab</h4><p>Zaufanie ${relations.coach}/100</p>
    <p>Przy zaufaniu od 75 sztab daje dodatkowy start na poprawę wyniku w Pucharze Świata.</p>
    ${action('Odprawa ze sztabem · 1 blok','relation','coach',{disabled:disabled||!s.remaining})}`)}
    ${card(`<h4>Media</h4><p>Relacja z prasą ${relations.press}/100</p>
      <p>Rozmowa buduje relację i medialność kosztem zmęczenia.</p>
      ${action('Porozmawiaj z dziennikarzami','relation','press',{disabled})}`)}
    ${card(`<h4>Bezpośredni rywal</h4>${rival?`<p><strong>${escapeHTML(rival.name)}</strong> · ${escapeHTML(rival.country)}</p>
      <p>Bliskie pojedynki w ostatnich startach · ${rival.wins} wygr. · ${rival.losses} przegr. · ${rival.ties} rem.</p>
      <p>Współpraca ${relations.partners[rival.id]??0}/100. Wspólny trening podnosi kondycję i zmęczenie.</p>
      ${action('Zaproś na trening · 1 blok','relation','train',{disabled:disabled||!s.remaining})}`:
      '<p>Rywal pojawi się na podstawie różnic w wynikach wspólnych konkursów.</p>'}`)}
    </div>`;
}

function rivalsView(s,hillName) {
  const names={normal:'Skocznie normalne',large:'Duże skocznie',flying:'Loty'};
  const recent=Object.values(s.world.rivals).sort((a,b)=>b.last.season-a.last.season||
    b.last.week-a.last.week||(a.last.place??999)-(b.last.place??999)).slice(0,32);
  return `<h3 class="career-section">Rywale</h3>${card(`<p>Profile, rozwój i przerwy zawodników są symulowane w tym zapisie.</p>
    ${recent.length?`<div class="competition-scroll" tabindex="0" role="region" aria-label="Profile rywali">
      <table class="competition-table"><thead><tr><th>Zawodnik</th><th>Wiek</th><th>Forma</th><th>Profil</th><th>Starty</th><th>Podia</th><th>Najlepsze</th></tr></thead>
      <tbody>${recent.map(row=>`<tr><td>${escapeHTML(row.name)} · ${escapeHTML(row.country)}
        ${row.rest?.season===s.season&&row.rest.until>=s.week?' · Przerwa zdrowotna':''}
        ${row.replaces?`<br><small>${row.reason==='retirement'?'Debiut po zakończeniu kariery przez':'Zastępstwo za'} ${escapeHTML(row.replaces)}</small>`:''}</td>
        <td>${Number.isInteger(row.born)?s.season-row.born:row.age??'—'}</td><td>${row.form>.02?'Rośnie':row.form<-.02?'Spada':'Stabilna'}</td>
        <td>${names[row.specialty]??'—'}${row.favorite?`<br><small>${hillName(row.favorite)}</small>`:''}</td>
        <td>${row.starts}</td><td>${row.podiums}</td><td>${row.best??'—'}</td></tr>`).join('')}</tbody></table>
      </div>`:'<p>Profile pojawią się po pierwszym konkursie.</p>'}`)}`;
}

const storyEffectLabels={cash:'budżet',ready:'gotowość',blocks:'bloki treningowe',
  blocksNext:'blok w następnym tygodniu',media:'medialność',xp:'pkt umiejętności'};
function storyEffects(changes={}) {
  return Object.entries(changes).filter(([,delta])=>delta).map(([key,delta])=>{
    if(key==='amend') return 'o jeden wynik mniej do celu · połowa premii';
    if(!has(storyEffectLabels,key)) return '';
    const amount=key==='cash'?money(Math.abs(delta)):key==='ready'?Math.abs(delta)+' pkt proc.':Math.abs(delta);
    return `${delta>0?'+':'−'}${amount} · ${storyEffectLabels[key]}`;
  }).filter(Boolean).join(' / ');
}
const storyGoal=goal=>goal.finish?'Zostań sklasyfikowany w następnym konkursie':`Zajmij miejsce w TOP ${goal.top} w następnym konkursie`;

function storyScene(s,active) {
  const art=active.art??(active.theme.match(/sprzęt|serwis/i)?'gear':
    active.theme.match(/sponsor|media|pras/i)?'media':active.theme.match(/mistrz|turniej|puchar/i)?'crowd':'analysis');
  return `<section class="career-story-scene" tabindex="-1">
    <div class="career-story-art" data-art="${art}" aria-hidden="true"></div>
    <div class="career-story-scene-body"><span class="career-kicker">${active.theme} · ${active.gate.post?'Po konkursie':'Przed konkursem'}</span>
    <blockquote class="career-story-quote"><p>„${active.line.replace(/^„|”$/g,'')}”</p><cite>${active.speaker}</cite></blockquote>
    <p class="career-story-fiction">Scena fabularna</p>
    <ol class="career-list career-story-choices">${active.options.map(([label,effects],index)=>{
      const change=storyEffects(storyChanges(s,effects,Boolean(active.gate.post)));
      const shortage=storyChoiceShortage(s,effects);
      const goal=effects.goal;
      return `<li>${action(label,'story',active.id+'/'+index,{disabled:!!shortage})}
        ${change?`<p>${change}</p>`:''}
        ${goal?`<p>${storyGoal(goal)}. Nagroda ${storyEffects(goal.success)}.
          ${storyEffects(goal.fail)?`Przy niepowodzeniu ${storyEffects(goal.fail)}.`:''}</p>`:''}
        ${shortage?`<p>${shortage}</p>`:''}</li>`;
    }).join('')}</ol>
    </div></section>`;
}

function storyView(s) {
  const active=availableStory(s);
  const history=s.story.entries.filter(entry=>entry.choice>=0).slice().reverse();
  const promises=history.filter(entry=>!entry.result&&storyById[entry.id].options[entry.choice][1].goal);
  const live=active?card(`<span class="career-kicker">${active.theme} · ${active.gate.post?'Po konkursie':'Przed konkursem'}</span>
    <h3>${active.title}</h3><div class="career-actions">${action('Podejmij decyzję','open-story','',{primary:true})}</div>`):
    card(`<h3>Wydarzenia</h3><p>${s.pending?'Dokończ rozpoczętą próbę, aby wrócić do wydarzeń.':
      'Kolejne rozmowy pojawiają się przy następnych startach i po wynikach konkursów.'}</p>`);
  const log=history.length?`<details class="career-card"><summary>Podjęte decyzje · ${history.length}</summary>
    <ol class="career-list career-story-log">${history.map(entry=>{
      const scene=storyById[entry.id],[choice]=scene.options[entry.choice];
      return `<li><strong>${scene.title}</strong><p>Sezon ${entry.season} · start ${entry.week+1} · ${choice}</p>
        ${storyEffects(entry.changes)?`<p>${storyEffects(entry.changes)}</p>`:''}
        ${entry.result?`<p${entry.result.met?' data-good':''}>${entry.result.met?'Cel osiągnięty':'Cel nieosiągnięty'}
          ${storyEffects(entry.result.changes)?' · '+storyEffects(entry.result.changes):''}</p>`:''}</li>`;
    }).join('')}</ol></details>`:'';
  return `<h3 class="career-section">Dziennik kariery</h3><div class="career-story-layout">${live}
    ${promises.length?card(`<h4>Rozstrzygnie następny start</h4><ol class="career-list">${promises.map(entry=>{
      const scene=storyById[entry.id];
      return `<li><strong>${scene.title}</strong><p>${storyGoal(scene.options[entry.choice][1].goal)}</p></li>`;
    }).join('')}</ol>`):''}${log}</div>`;
}
function promotionCard(s) {
  const chapter=chapters[s.chapter],next=chapters[s.chapter+1];
  const hits=Math.min(chapterHits(s),chapter.required);
  const startsLeft=scheduleFor(s).length-s.week-(s.report?.contest?1:0);
  const selection=[2,3].includes(s.chapter)?nationalSelection(s):null;
  const status=chapter.required-hits>startsLeft?'Kolejna szansa w następnym sezonie.':
    hits<chapter.required?'Decyzja o powołaniu po zakończeniu sezonu.':
    selection&&!selection.eligible&&!hasGuestResult(s)?`Cel wynikowy spełniony. Potrzebujesz jeszcze miejsca w TOP ${selection.quota} selekcji.`:
    'Warunki awansu spełnione. Dokończ sezon.';
  return `<div class="career-promotion"><strong>Droga do etapu ${next.name}</strong>
    <progress max="${chapter.required}" value="${hits}" aria-label="Postęp do powołania"></progress>
    <p>Wyniki w TOP ${chapter.top} · ${hits}/${chapter.required}. Pozostałe starty · ${startsLeft}.</p>
    <p>${status}</p></div>`;
}
const calendarMonth=new Intl.DateTimeFormat('pl-PL',{month:'long',timeZone:'UTC'});
function calendarView(s,hillName) {
  const events=scheduleFor(s),results=new Map(s.history.filter(entry=>entry.season===s.season).map(entry=>[entry.week,entry]));
  const totalDone=s.week+(s.report?.contest?1:0);
  const currentIndex=Math.min(totalDone,events.length-1);
  const grouped=new Map();
  events.forEach((regular,index)=>{
    const result=results.get(index);
    const race=result?.rotation?rotationRace(result,regular):
      index===s.week&&!result?current(s):result?.guest?{...regular,...guestRace}:regular;
    const key=race.date?.slice(0,7)??'';
    if(!grouped.has(key)) grouped.set(key,[]);
    grouped.get(key).push({race,index,result});
  });
  const teamResult=s.teamHistory.find(entry=>entry.season===s.season);
  return `<section class="career-card career-calendar" aria-labelledby="career-calendar-title">
    <div class="career-card-title"><h3 id="career-calendar-title">Kalendarz sezonu</h3><span>${totalDone} / ${events.length} rozegranych</span></div>
    <progress max="${events.length}" value="${totalDone}" aria-label="Rozegrane konkursy"></progress>
    ${s.calendarVersion&&s.chapter===5?`<p>${championshipEditions[championshipOf(s)].label}</p>`:''}
    ${[...grouped].map(([key,rows])=>{
      const active=rows.some(row=>row.index===currentIndex);
      const month=key?calendarMonth.format(new Date(key+'-01T00:00:00Z')):'Terminarz';
      const done=rows.filter(row=>row.index<totalDone).length;
      return `<details class="career-calendar-month"${active?' open':''}><summary><span>${month}</span><small>${done} / ${rows.length} rozegranych</small></summary>
        <ol class="career-list">${rows.map(({race,index,result})=>{
          const team=s.calendarVersion&&s.chapter>=4&&race.hill==='zakopane'&&race.date==='2027-01-17'?teamRaceFor(s):null;
          const next=index===totalDone;
          const status=result?(result.place?`${result.place}. miejsce`:'Brak awansu'):next?'Następny start':index<totalDone?'Rozegrano':'Nadchodzi';
          return `${team?`<li><div><strong>${team.title}</strong><small>${raceDate(team)}</small></div><span>${teamResult?`Polska · ${teamResult.place}. miejsce`:'Po powołaniu'}</span></li>`:''}
            <li${next?' class="career-calendar-current" aria-current="step"':''}><div>
              <strong>${race.title}${race.tour?` · etap ${race.tour}/4`:''}</strong>
              <small>${[raceDate(race),hillName(race.hill),sourceLink(race.source)].filter(Boolean).join(' · ')}</small></div><span>${status}</span></li>`;
        }).join('')}</ol></details>`;
    }).join('')}
    <details class="career-calendar-month"><summary>Ścieżka kariery</summary><ol class="career-list">${chapters.map((chapter,index)=>
      `<li><strong>${chapter.name}</strong><span>${index===s.chapter?'Obecny etap':index<s.chapter||s.history.some(entry=>entry.chapter===index)?'Osiągnięty':'Do zdobycia'}</span></li>`).join('')}</ol></details>
    <p class="career-sources">${s.calendarVersion===latestCalendarVersion&&hasShorterSeason(s.chapter)?
      'Wybrane konkursy z terminarza FIS 2026/27.':s.calendarVersion?
      'Terminarz oparty na programach PZN i FIS 2026/27. Kolejne lata powtarzają ten układ, a edycje mistrzowskie się zmieniają.':
      'Aktualny kalendarz włączy się od następnego sezonu.'}</p>
  </section>`;
}
function standingsView(s,selected) {
  const options=[];
  for(const cycle of [2,3]) {
    const seasons=[...new Set(s.history.filter(entry=>(entry.cycle??entry.chapter)===cycle).map(entry=>entry.season))];
    if(s.chapter===cycle&&!seasons.includes(s.season)) seasons.push(s.season);
    if(!seasons.length) seasons.push(s.season);
    for(const season of seasons.reverse()) options.push({cycle,season,key:`${cycle}/${season}`});
  }
  const picked=options.find(option=>option.key===selected)??options.find(option=>option.cycle===s.chapter)??options[0];
  const {events,rows}=seasonTable(s.history,picked.cycle,picked.season,s.profile);
  return `<h3 class="career-section">Klasyfikacje sezonu</h3>${card(`
    <label class="settings-row">Cykl i sezon<select id="career-standings-season">${options.map(({cycle,season,key})=>
      `<option value="${key}"${key===picked.key?' selected':''}>${chapters[cycle].name} · sezon ${season}</option>`).join('')}</select></label>
    <p>Konkursy w klasyfikacji · ${events}. Punkty cyklu są przyznawane za miejsce w konkursie.</p>
    ${rows.length?`<div class="competition-scroll" tabindex="0" role="region" aria-label="Klasyfikacja cyklu">
    <table class="competition-table"><thead><tr><th>M.</th><th>Zawodnik</th><th>Kraj</th><th>Starty</th><th>Pkt</th></tr></thead><tbody>
      ${rows.map(row=>`<tr${row.player?' class="player"':''}><td>${row.place??'—'}</td><td>${escapeHTML(row.name)}</td>
        <td>${escapeHTML(row.country)}</td><td>${row.starts}</td><td>${row.points}</td></tr>`).join('')}
    </tbody></table></div>`:'<p>Klasyfikacja pojawi się po pierwszym konkursie.</p>'}`)}`;
}
function selectionView(s) {
  const board=nationalSelection(s),guest=guestOpen(s);
  const inB=s.world.squad.assignment==='b'&&s.chapter>=4;
  const returnHits=s.history.slice(s.world.squad.from).filter(row=>row.rotation&&row.place>0&&row.place<=15).length;
  const role=inB||s.chapter===3?'Kadra B':s.chapter>=4?'Kadra A':s.chapter>=1?'Kadra młodzieżowa':'Zawodnik klubowy';
  const callup=teamOpen(s),lastTeam=s.teamHistory.at(-1),staffPending=Boolean(newStaff(s));
  return `<h3 class="career-section">Kadra narodowa</h3><div class="career-board">
    ${card(`<h4>${role}</h4>
      ${inB?`<p>Startujesz w Pucharze Kontynentalnym. Powrót do kadry A po dwóch wynikach w TOP 15.</p>
        <progress value="${Math.min(2,returnHits)}" max="2" aria-label="Postęp do powrotu do kadry A"></progress>
        <p>${returnHits}/2 wyników w TOP 15</p>`:s.chapter>=4?`<p>Sztab ocenia ostatnie trzy starty w PŚ. ${s.world.relations.coach>=75?
          'Przy obecnym zaufaniu rotacja następuje po trzech słabszych wynikach.':'Dwa wyniki poza TOP 30 mogą uruchomić rotację.'}</p>`:
        '<p>Wyniki startów otwierają drogę do wyższej kadry.</p>'}
      ${action('Relacje ze sztabem','tab','relationships')}`)}
    ${card(`<h4>Selekcja indywidualna</h4>
      ${s.chapter>=2?`<p>Forma z ostatnich ${board.events.length}/3 startów w bieżącym cyklu. Sztab porównuje punkty zdobyte przez Polaków w tych konkursach.</p>
        <table class="competition-table"><thead><tr><th>M.</th><th>Zawodnik</th><th>Pkt selekcji</th></tr></thead><tbody>
        ${board.rows.map(row=>`<tr${row.player?' class="player"':''}><td>${row.rank}.</td><td>${escapeHTML(row.name)}</td><td>${row.total}</td></tr>`).join('')}
        </tbody></table>
        ${[2,3].includes(s.chapter)?`<p>Do stałego awansu potrzebujesz celu sezonu i miejsca w TOP ${board.quota} selekcji.${s.chapter===3?' Dobry start gościnny w PŚ może potwierdzić miejsce.':''}</p>`:''}
`:
        '<p>Selekcja międzynarodowa rozpoczyna się w FIS Cupie.</p>'}
      ${guest?`<p>${s.guest?'Przyjęte powołanie · gościnny start PŚ w Zakopanem.':'TOP 10 i miejsce w selekcji dają ci gościnny start PŚ w Zakopanem zamiast najbliższego konkursu PK.'}</p>
        <div class="career-actions">${s.guest?action('Wróć do konkursu PK','guest','decline'):action('Przyjmij gościnny start PŚ','guest','accept',{primary:true})}</div>`:''}`)}
    ${card(`<h4>Konkurs drużynowy</h4>
      <p>Dwa wyniki w TOP 30 w ostatnich trzech startach PŚ dają szansę na powołanie do Polski. W grze skaczesz w czwartej grupie, a wyniki trzech kolegów są symulowane.</p>
      ${callup?`<p>Powołanie · Zakopane. Dziewięć reprezentacji, osiem w finale.</p>${action('Wystartuj dla Polski','jump','team',{primary:true,disabled:staffPending})}`:''}
      ${lastTeam?`<p>Ostatni wynik · sezon ${lastTeam.season} · Polska ${lastTeam.place}. · ${number(lastTeam.points)} pkt</p>
        <details><summary>Wyniki reprezentacji</summary><ol class="career-list">${lastTeam.rows.map(row=>
          `<li>${row.place}. · ${escapeHTML(row.country)} · ${number(row.points)} pkt</li>`).join('')}</ol></details>`:''}`)}
  </div>`;
}
function coachPlanView(s) {
  const plan=s.coachPlan??coachSuggestion(s.history),review=s.coachReview;
  const score=(value,id)=>number(value,id==='flight'?2:0)+coachMetric(id).unit;
  return card(`<h4>Indywidualny plan trenera</h4>
    ${plan?`<p><strong>${drills[plan.metric]}</strong> · ${plan.note}</p>
      <p>Punkt odniesienia z trzech konkursów · ${score(plan.baseline,plan.metric)}.</p>
      ${s.coachPlan?'<p>Trener sprawdzi efekt po następnym konkursie indywidualnym.</p>':
        action('Wykonaj zalecone ćwiczenie','coach-practice',plan.metric,{disabled:!!s.pending||!s.remaining})}`:
      '<p>Trener zaproponuje plan po trzech konkursach z zapisanymi pomiarami.</p>'}
    ${review?`<p><strong>Ostatnia weryfikacja · ${coachMetric(review.metric).name}</strong></p>
      <p>Przed treningiem ${score(review.baseline,review.metric)} · w kolejnym konkursie ${score(review.result,review.metric)}.</p>`:''}`);
}
const skillBranches={};
for(const [id,skill] of Object.entries(skills)) (skillBranches[skill.branch]??=[]).push(id);
const skillIcons={
  takeoff:'M3 19h8l10-7M8 16l7-9m-4 0h4v4M17 7h3m-1-2v4',
  flight:'M2 14c5 0 5-6 10-6h10M4 19h10c3 0 4-2 4-4M7 5h8',
  landing:'M3 20h18M5 16l5-3 5 1 4-5M7 9l2 2 3-4',
  test:'M14 5a5 5 0 0 0-5 6l-5 5a2 2 0 0 0 3 3l5-5a5 5 0 0 0 6-5l-3 3-3-3 3-3z',
  rytm:'M3 13h4l3-7 4 12 3-5h4',
  odbicie:'m4 18 7-7 4 3 5-9m-4 0h4v4',
  analiza:'M3 8h13a3 3 0 1 0-3-3M3 12h17M4 16h10a3 3 0 1 1-3 3',
  pozycja:'M4 12h16M12 5v14m-5 0h10M4 12l-2 4h4l-2-4m16 0-2 4h4l-2-4',
  telemark:'M4 17h10l6-4M3 21h14l4-3M8 13l3-4 3 2 3-5',
  balans:'M4 7l12 12M20 7 8 19M3 19h4m10 0h4',
  regeneracja:'M9 3a8 8 0 1 0 12 12A9 9 0 0 1 9 3Zm7 3h4m-2-2v4',
  lock:'M7 11h10v9H7zm2 0V7a3 3 0 0 1 6 0v4',
  check:'m5 12 4 4L19 6',ready:'m12 4 8 8-8 8-8-8z'
};
const skillIcon=id=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${skillIcons[id]}"/></svg>`;
function skillMarks(level,next) {
  const marks=Array.from({length:5},(_,i)=>`<i${i<level?' data-earned':i+1===next?.level?' data-next':''}></i>`).join('');
  return `<span class="career-skill-marks" aria-hidden="true">${marks}</span>`;
}
function skillView(s,selected) {
  const {branch,metric,name,effect}=skills[selected];
  const level=s.skills[selected]??0,next=nextSkill(s,selected);
  const branches=Object.entries(skillBranches).map(([label,ids])=>{
    const first=ids[0],type=skills[first].metric;
    const total=ids.reduce((sum,id)=>sum+(s.skills[id]??0),0);
    return `<button class="career-skill-branch" type="button" data-command="skill-branch" data-value="${first}" data-metric="${type}" aria-pressed="${label===branch}">
      <span class="career-skill-icon">${skillIcon(type)}</span><span><strong>${label}</strong><small>${total}/${ids.length*5} poziomów</small></span>
    </button>`;
  }).join('');
  const tiles=skillBranches[branch].map(id=>{
    const node=skills[id],rank=s.skills[id]??0,upgrade=nextSkill(s,id);
    const [status,icon]=!upgrade?['Poziom maksymalny','check']:upgrade.blocked?['Brakuje punktów','lock']:
      s.pending?['Po zakończeniu próby','lock']:[`Ulepsz za ${upgrade.cost} pkt`,'ready'];
    return `<button class="career-skill-tile" type="button" data-command="skill-node" data-value="${id}" data-status="${icon}" aria-pressed="${id===selected}">
      <span class="career-skill-tile-top"><span class="career-skill-icon">${skillIcon(id==='serwis'?'test':id)}</span><span class="career-skill-state">${skillIcon(icon)}</span></span>
      <strong>${node.name}</strong>${skillMarks(rank,upgrade)}<small><b>${rank}/5</b> · ${status}</small>
    </button>`;
  }).join('');
  return `<section aria-labelledby="career-skill-title">
    <header class="career-skill-header"><h3 id="career-skill-title">Drzewko umiejętności</h3><span><b>${s.xp}</b> pkt umiejętności</span></header>
    <div class="career-skill-layout">
      <div class="career-skill-board">
        <div class="career-skill-branches" role="group" aria-label="Specjalizacje">${branches}</div>
        <div class="career-skill-nodes" data-metric="${metric}" role="group" aria-label="${branch}">${tiles}</div>
      </div>
      <section class="career-card career-skill-detail" id="career-skill-detail" data-metric="${metric}" aria-labelledby="career-skill-name">
        <span class="career-kicker">${branch}</span><h4 id="career-skill-name">${name}</h4>
        ${skillMarks(level,next)}<p>Poziom ${level}/5${next?'':' · Poziom maksymalny'}</p>
        ${level?`<div><h5>Aktualny efekt</h5><p>${effect(level)}</p></div>`:''}
        ${next?`<div><h5>Efekt poziomu ${next.level}</h5><p>${effect(next.level)}</p></div>
        <div><h5>Opcjonalne wyzwanie treningowe</h5><p>${next.goal}</p>
          <div class="career-skill-progress"><progress value="${next.progress}" max="${next.needed}" aria-label="Postęp wyzwania"></progress><small>${next.progress}/${next.needed}${next.streak?' z rzędu':''}</small></div>
        </div><div class="career-skill-cost">
          ${next.blocked?`<b>Koszt · ${next.cost} pkt</b><p>${next.blocked}</p>`:
            action(`Odblokuj poziom ${next.level} · ${next.cost} pkt`,'unlock',selected,{primary:true,disabled:!!s.pending})}
          ${s.pending&&!next.blocked?'<p>Dostępne po zakończeniu próby.</p>':''}
        </div>`:''}
      </section>
    </div>
  </section>`;
}
function sponsorView(s) {
  const contract=s.contract,active=contract&&sponsors[contract.id],terms=contract&&sponsorTerms(contract);
  const mark=offer=>`<span class="career-sponsor-mark" style="--sponsor-color:${offer.color}">${offer.mark}</span>`;
  const goal=(offer,starts)=>`${Math.min(offer.hits,starts)} × TOP ${offer.top}`;
  return `<div class="career-split career-media-summary">
    ${card(`<h3>Medialność · ${s.media}/100</h3>
      <progress value="${s.media}" max="100" aria-label="Medialność"></progress>
      <p>Debiuty, rekordy kariery, podia i dobre występy w Polsce podnoszą medialność.</p>
      ${s.report?.media?.gain?`<p>Ostatni konkurs · +${s.report.media.gain} · ${s.report.media.labels.join(' · ')}</p>`:''}`)}
    ${card(active?`<h3>Aktywny kontrakt</h3>${mark(active)}<p>${active.name} · logo na nartach</p>
      <p>Starty ${contract.done}/${contract.starts} · cel ${contract.hits}/${terms.goal} · TOP ${terms.top}</p>
      <p>${money(active.base)} za start · ${money(terms.bonus)} premii po zakończeniu umowy.</p>`:
      '<h3>Aktywny kontrakt</h3><p>Brak podpisanej umowy.</p>')}
    </div><h3 class="career-section">Oferty sponsorskie</h3><div class="career-split">${offersFor(s.chapter).map(([id,offer])=>{
      const starts=offer.season?scheduleFor(s).length-s.week:offer.starts;
      const unavailable=active?'Masz aktywny kontrakt':s.report?.contest?'Oferty dostępne przed kolejnym startem':
        s.media<offer.media?`Wymagana medialność ${offer.media}/100`:'';
      return card(`${mark(offer)}<h4>${offer.name}</h4>
        <p>${offer.season?'Do końca sezonu · ':''}${starts} ${starts===1?'start':starts<=4?'starty':'startów'} · logo na nartach</p>
        <p>${money(offer.base)} za start · ${money(offer.bonus)} za cel ${goal(offer,starts)}.</p>
        ${unavailable?`<p>${unavailable}</p>`:action('Podpisz kontrakt','sponsor',id,{disabled:!!s.pending})}`);
    }).join('')}</div>`;
}
function gearArt(id) {
  const {slot,rank}=gear[id],index=Object.keys(slots).indexOf(slot)*10+rank-1;
  return `<span class="career-gear-art" data-model="${id}" data-slot="${slot}"
    style="--gear-x:${index%5*25}%;--gear-y:${Math.floor(index/5)*20}%" aria-hidden="true"></span>`;
}
function gearDetails(s,kit,id,between) {
  const item=gear[id],pending=!!s.pending;
  const owned=s.owned.includes(id),active=kit[item.slot]===id;
  const price=purchasedPrice(s,id),unlocked=gearUnlocked(s,id);
  return `<section class="career-card career-gear-details" id="career-gear-details" aria-labelledby="career-gear-model">
    <span class="career-kicker">Poziom ${item.rank}/10</span><h4 id="career-gear-model">${item.name}</h4>
    ${item.detail?`<p>${item.detail} · <a href="${item.url}" target="_blank" rel="noopener">Katalog producenta</a></p>`:''}
    ${item.slot==='skis'?`<p>Ugięcie nart · ${number(skiFlex(id)*100,0)}% bazowego pod obciążeniem</p>`:''}
    ${active?'<p class="career-gear-equipped">Założony</p>':''}
    ${owned&&!active?'<p>W wyposażeniu</p>':''}
    <dl class="career-metrics"><div><dt>Stabilizacja</dt><dd>${number((item.control??0)*100)}%</dd></div>
      <div><dt>Impuls</dt><dd>+${number((item.launch??0)*100)}%</dd></div></dl>
    ${!unlocked?`<p>Dostęp od etapu ${chapters[gearChapter(id)].name}.</p>`:!owned&&s.budget<price?'<p>Za mało środków na zakup.</p>':''}
    <div class="career-actions">
      ${!active&&owned?action('Załóż','equip',id,{primary:true,disabled:pending}):''}
      ${!owned?action('Kup · '+money(price),'buy',id,{primary:true,disabled:pending||!unlocked||s.budget<price}):''}
      ${!active||kit.tune!=='neutral'||Object.values(kit.setup??{}).some(Boolean)?action('Porównaj A/B','bench',id,{disabled:pending||between||!unlocked||!s.remaining||!!s.report?.contest}):''}
    </div>
  </section>`;
}
function gearView(s,hillName,activeSlot,selectedGear) {
  const kit=loadout(s),bench=s.bench,between=bench?.runs.length===1;
  const pending=!!s.pending;
  const setupLabel=kit=>Object.entries(setupOptions).map(([key,{options}])=>options[kit.setup?.[key]??0]).join(' · ');
  const compare=bench?card(`<h4>Test A/B · ${hillName(bench.hill)}</h4>
    <p>Ta sama belka, skocznia i sekwencja podmuchów. Dwie próby zajmują jeden blok.</p>
    <p>A · ${Object.keys(slots).map(slot=>gear[bench.a[slot]].name).join(' / ')} · ${tuning[bench.a.tune].name} · ${setupLabel(bench.a)}</p>
    <p>B · ${Object.keys(slots).map(slot=>gear[bench.b[slot]].name).join(' / ')} · ${tuning[bench.b.tune].name} · ${setupLabel(bench.b)}</p>
    <ol class="career-list">${bench.runs.map((jump,i)=>`<li>${i===0?'A':'B'} · ${number(jump.distance)} m · wybicie ${number(jump.timing*100,0)}% · błąd lotu ${number(jump.flight,2)} · ${escapeHTML(jump.landing)}</li>`).join('')}</ol>
    ${between?action('Skocz na zestawie B','bench',bench.item,{primary:true,disabled:pending||!!s.report?.contest}):''}`):'';
  const currentId=kit[activeSlot],selected=selectedGear??currentId;
  const alternatives=Object.entries(gear).filter(([id,item])=>item.slot===activeSlot&&id!==currentId);
  return `<section aria-labelledby="career-gear-title">
    <header class="career-gear-header"><h3 id="career-gear-title">Zestaw skoczka</h3>
      <div class="career-actions"><span class="career-gear-budget">${money(s.budget)}</span>${action('Kreator skoczka','edit-athlete','',{disabled:pending||between})}</div>
    </header>
    ${between?`<div class="career-after">${compare}</div>`:''}
    <div class="career-loadout">
      <div class="career-gear-slots" role="group" aria-label="Kategorie sprzętu">${Object.entries(slots).map(([id,label])=>
        `<button class="career-gear-slot" type="button" data-command="slot" data-value="${id}" aria-pressed="${id===activeSlot}">
          ${gearArt(kit[id])}<span><strong>${label}</strong><small>${gear[kit[id]].name} · poz. ${gear[kit[id]].rank}</small></span>
        </button>`).join('')}</div>
      <figure class="career-gear-stage" style="--gear-accent:${gearFinish(selected)[1]}">
        <div class="career-gear-display">${gearArt(selected)}</div>
        <figcaption><span class="career-kicker">${selected===currentId?'Założone':'Podgląd'} · ${slots[activeSlot]}</span><strong>${gear[selected].name}</strong></figcaption>
      </figure>
      ${gearDetails(s,kit,selected,between)}
      <section class="career-gear-alternatives" aria-label="Zamienniki">
        <h4>Zamienniki</h4><div class="career-gear-options" data-slot="${activeSlot}">${alternatives.map(([id,item])=>{
          const label=s.owned.includes(id)?'Posiadany':gearUnlocked(s,id)?money(purchasedPrice(s,id)):'Zablokowany';
          return `<button type="button" class="career-gear-option" data-command="gear-item" data-value="${id}" aria-pressed="${id===selected}">
            ${gearArt(id)}<span><strong>${item.name}</strong><small>Poziom ${item.rank} · ${label}</small></span>
          </button>`;
        }).join('')}</div>
      </section>
    </div>
    <div class="career-gear-bottom">
      ${card(`<h4>Dopasowanie · ${tuning[kit.tune].name}</h4><div class="career-actions">${Object.entries(tuning).map(([id,tune])=>
        action(tune.name+(tune.cost?' · '+money(tune.cost):''),'tune',id,{disabled:pending||id===kit.tune||s.budget<tune.cost})).join('')}</div>`)}
      ${Object.entries(setupOptions).map(([key,{name,options,help}])=>card(`<h4>${name} · ${options[kit.setup?.[key]??0]}</h4>
        <p>${help}</p><div class="career-actions">${options.map((label,n)=>action(label,'setup',key+'-'+n,
          {disabled:pending||between||n===(kit.setup?.[key]??0),primary:n===(kit.setup?.[key]??0)})).join('')}</div>`)).join('')}
    </div>
    ${compare&&!between?`<div class="career-after">${compare}</div>`:''}
    <p class="career-gear-credit"><a href="https://sketchfab.com/3d-models/janne-ahonens-smart-ski-jumping-shoe-b06b2537958941019d5abc3a9e766d3a" target="_blank" rel="noopener">Skan buta · TAHTO</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener">CC BY-NC 4.0</a></p>
  </section>`;
}
function coachView(s) {
  const staff=staffFor(s);
  return `<h3 class="career-section">Sztab szkoleniowy</h3>
    <div class="career-after">${coachPlanView(s)}</div>
    ${staff?card(`<span class="career-kicker">${staff.role} · 2026/27</span><h4>${staff.name}</h4><p>${staff.briefing}</p>
      <p>Plan sztabu w grze · ${drills[staff.drill]}. Pierwsze powołanie daje dodatkowy blok przygotowań.</p>
      <p>${sourceLink('staff')}</p>
      ${newStaff(s)?action('Przyjmij powołanie','staff','',{primary:true,disabled:!!s.pending}):'<p class="career-metric">Powołanie przyjęte</p>'}`):
      card('<h4>Droga do kadry</h4><p>Pierwsze powołanie do sztabu pojawi się po awansie do juniorów.</p>')}
    <h3 class="career-section career-after">Trener indywidualny · ${money(s.budget)}</h3><p class="career-note">Koszt zmiany jest jednorazowy. Dotychczasowe umiejętności zostają w zapisie.</p>
    <div class="career-split">${Object.entries(coaches).map(([id,coach])=>card(
    `<span class="career-kicker">${coach.role}</span><h4>${coach.name}</h4><p>${coach.note}</p>
    ${s.coach===id?'<p class="career-metric">Obecny trener</p>':action(coach.fee?'Zatrudnij · '+money(coach.fee):'Wybierz bez opłat','coach',id,{disabled:!!s.pending||s.budget<coach.fee})}`,s.coach===id)).join('')}</div>`;
}
function videoView(s,review,hillName) {
  if(!s.reviewHill) return card('<h3>Powtórki</h3><p>Tutaj pojawi się nagranie po pierwszym skoku.</p>');
  if(review===undefined) return card('<h3>Powtórki</h3><p role="status">Wczytywanie powtórki…</p>');
  if(!review) return card('<h3>Powtórki</h3><p>Powtórka tej próby jest niedostępna. Kolejną znajdziesz tu po skoku.</p>');
  const {last,best}=review,practice=practiceFor(last.jump),hasOtherJump=best&&best!==last;
  const metrics=(clip,label)=>card(`<span class="career-kicker">${label}</span><h4>${number(clip.jump.distance)} m</h4>
    <dl class="career-metrics"><div><dt>Wybicie</dt><dd>${clip.jump.lead===null?'Brak wybicia':number(Math.abs(clip.jump.lead),0)+' ms '+(clip.jump.lead<0?'po':'przed')+' krawędzią'}</dd></div>
    <div><dt>Średni błąd lotu</dt><dd>${number(clip.jump.flight,2)}</dd></div>
    <div><dt>Lądowanie</dt><dd>${escapeHTML(clip.jump.landing)}${clip.jump.landingMs===null?'':' · '+number(clip.jump.landingMs,0)+' ms do kontaktu'}</dd></div></dl>`);
  return card(`<h3>Powtórki · ${hillName(s.reviewHill)}</h3>
    <p>Ostatni skok · <strong>${number(last.jump.distance)} m</strong> · ${escapeHTML(last.jump.landing)}</p>
    <div class="career-actions">${action('Obejrzyj ostatni skok','video','last',{primary:true})}
      ${hasOtherJump?action(`Obejrzyj najdłuższy skok · ${number(best.jump.distance)} m`,'video','best'):''}</div>
    <details class="career-compact-details"><summary>Szczegóły skoków i trening</summary>
      <div class="career-board career-after">${metrics(last,'Ostatni skok')}${hasOtherJump?metrics(best,'Najdłuższy bez upadku'):''}</div>
      ${action('Trenuj: '+drills[practice],'guided',practice,{disabled:!!s.pending||!s.remaining})}</details>`);
}
function financeView(s) {
  return `<h3 class="career-section">Budżet · ${money(s.budget)}</h3>${card(`<h4>Historia transakcji</h4>
    <ol class="career-list career-history">${s.finance.slice().reverse().map(entry=>`<li>
      <strong>${escapeHTML(entry.label)}</strong> · sezon ${entry.season}, start ${entry.week+1}
      ${entry.amount?`<strong class="career-amount" data-good="${entry.amount>0}">${entry.amount>0?'+':'−'}${money(Math.abs(entry.amount))}</strong>`:''}
      <br>Saldo ${money(entry.balance)}</li>`).join('')}</ol><p>Nagrody Pucharu Kontynentalnego i Pucharu Świata rozliczamy według tabel FIS. Stały kurs w grze: 1 EUR = ${number(careerExchangeRate,2)} PLN.</p>
    <p><a href="${continentalRules}" target="_blank" rel="noopener">Tabela Pucharu Kontynentalnego</a> ·
    <a href="${worldCupRules}" target="_blank" rel="noopener">Tabela Pucharu Świata</a></p>
    <p>Premie mistrzowskie i umowy sponsorów to kwoty przyjęte w karierze.</p>`)}`;
}
export function careerAwards(s){
  const awards=[],seasons=new Map();
  for(const entry of s.history){
    if(!seasons.has(entry.season))seasons.set(entry.season,[]);
    seasons.get(entry.season).push(entry);
    if(!(entry.place>=1&&entry.place<=3))continue;
    const race=eventFor(entry);
    if(!race)continue;
    const medal=race.medals;
    awards.push({kind:medal?'medal':'cup',season:entry.season,place:entry.place,
      title:race.title,detail:medal?['Złoty medal','Srebrny medal','Brązowy medal'][entry.place-1]:entry.place+'. miejsce'});
  }
  for(const [season,entries] of seasons){
    const tour=tourStanding(entries);
    if(tour?.rounds===4&&tour.place&&tour.place<=3)awards.push({kind:'cup',place:tour.place,
      title:'Turniej Czterech Skoczni',detail:tour.place+'. miejsce w turnieju',season});
    const last=entries.at(-1),calendar=scheduleFor(last);
    if(!calendar||last.chapter<4||last.guest||entries.length!==calendar.length||last.week!==calendar.length-1)continue;
    const cup=entries.filter(row=>(row.cycle??row.chapter)===4);
    if(!cup.length||cup.some(row=>!row.rivals?.length))continue;
    const player=seasonTable(cup,4,season,s.profile).rows.find(row=>row.player);
    if(player?.place===1)awards.push({kind:'globe',season,place:1,title:'Kryształowa Kula',
      detail:'Puchar Świata · '+player.points+' pkt'});
  }
  return awards.reverse().sort((a,b)=>b.season-a.season);
}
function cabinetView(s,items) {
  const championships={olympic:'Igrzyska olimpijskie',world:'Mistrzostwa świata',flying:'MŚ w lotach'};
  const seasons=new Map();
  for(const item of s.history) {
    if(!item.tourScores) continue;
    if(!seasons.has(item.season)) seasons.set(item.season,[]);
    seasons.get(item.season).push(item);
  }
  const tours=[...seasons.values()].map(tourStanding).filter(result=>result.rounds===4&&result.place);
  const best=tours.reduce((top,result)=>!top||result.place<top.place?result:top,null);
  const medalCount=rows=>['🥇','🥈','🥉'].map((icon,i)=>icon+' '+rows.filter(row=>row.place===i+1).length).join(' · ');
  return `<h3 class="career-section">Gablotka trofeów · ${items.length}</h3>
    ${items.length?`<section class="trophy-display">
      <canvas tabindex="0" aria-label="Obracaj trofeum przeciągnięciem lub strzałkami" width="600" height="480"></canvas>
      <div aria-live="polite"><small id="award-detail"></small><h3 id="award-title"></h3>
      <div class="award-pager"><button type="button" aria-label="Poprzednie trofeum" data-award="-1">‹</button>
      <b id="award-index"></b><button type="button" aria-label="Następne trofeum" data-award="1">›</button></div>
      <small>Przeciągnij, aby obrócić trofeum</small></div></section>`:
      card('<h4>Pierwsze trofeum</h4><p>Stań na podium w konkursie, żeby zapełnić gablotę.</p>')}
    <h3 class="career-section">Zdjęcia z podium</h3><div class="award-album">Tu pojawią się zdjęcia z oglądanych ceremonii z Twoim udziałem.</div>
    <div class="career-split career-medals">
    ${Object.entries(championships).map(([kind,label])=>card(`<div class="career-trophy" aria-hidden="true">${{olympic:'🏅',world:'🏆',flying:'🦅'}[kind]}</div>
      <h4>${label}</h4><p>${medalCount(s.history.filter(row=>eventFor(row)?.medals===kind))}</p>`)).join('')}
    ${card(`<div class="career-trophy" aria-hidden="true">🏔️</div><h4>Turniej Czterech Skoczni</h4>
      <p>${medalCount(tours)}</p><p>${best?`Najlepszy wynik · ${best.place}. miejsce w sezonie ${best.season}`:'Klasyfikacja po czterech konkursach.'}</p>`)}</div>`;
}
function historyView(s) {
  const recent=s.history.slice(-100).reverse();
  const tcs=tourStanding(s.history);
  return `<h3 class="career-section">Historia startów${titleEarned(s,'world')?' · 🥇 Mistrz świata':''}</h3>
    ${card(`${tcs?`<p>Turniej Czterech Skoczni · sezon ${tcs.season} · ${tcs.rounds}/4 etapów · ${tcs.place?`${tcs.place}. miejsce · ${number(tcs.points)} pkt`:'Bez klasyfikacji'}</p>`:''}
    ${recent.length?`<ol class="career-list career-history">${recent.map(row=>{
      const race=eventFor(row);
      return `<li><strong>${race?.title??'Konkurs'}</strong>${row.simulated?' · symulacja':''} · sezon ${row.season} · ${row.place?`${row.place}. miejsce · ${number(row.points)} pkt`:'Brak awansu'}${race?.medals&&row.place&&row.place<=3?' · '+['złoto','srebro','brąz'][row.place-1]:''}</li>`;
    }).join('')}</ol>`:'<p>Tu pojawią się wyniki rozegranych konkursów.</p>'}`)}`;
}

export function mountCareer({openPanel,closePanel,readProfile,preloadVenue,findHill,startAttempt,playReview,editProfile,simulateContest,button,resetButton,panel,body,focusMenu}) {
  let raw=null,state=null,page='plan',notice='',inAttempt=false;
  let activeSlot='skis',selectedGear=null,activeSkill='rytm',review;
  let resetOrigin=null,menuControl=button,storyAction=null;
  const library=careerVideoLibrary();
  const hillFor=id=>localHills[id]??calendarHills[id]??findHill(id);
  const hillName=id=>escapeHTML(hillFor(id).name)+' · HS'+hillFor(id).hs;
  const refresh=()=>{
    try {raw=localStorage.getItem(storageKey);}
    catch {raw=null;notice='Zapis w przeglądarce jest obecnie niedostępny.';}
    state=loadCareer(raw);
    button.textContent=state?'Wznów karierę':'Kariera';
    if(resetButton) resetButton.hidden=!state;
  };
  const store=(update)=>{
    const next=state?clone(state):null;
    const result=update(next);
    if(!result) return false;
    const value=typeof result==='object'?result:next;
    try {
      if(localStorage.getItem(storageKey)!==raw) {
        refresh();
        notice='Kariera zmieniła się w innej karcie. Wczytano najnowszy zapis.';
        return false;
      }
      const encoded=JSON.stringify(value);
      localStorage.setItem(storageKey,encoded);
      raw=encoded;
      state=value;
    } catch {
      notice='Nie udało się zapisać kariery. Zwolnij miejsce w przeglądarce i spróbuj ponownie.';
      return false;
    }
    button.textContent='Wznów karierę';
    if(resetButton) resetButton.hidden=false;
    if(typeof result==='string') notice=result;
    return true;
  };
  function setupView() {
    return `<div class="career-cover"><span class="career-kicker">Kariera · SKOKI 2027</span>
      <h3>Droga na szczyt</h3><p class="career-meta">Od pierwszego skoku w klubie do mistrzostw świata i igrzysk.</p></div>
      <form id="career-setup" class="career-setup career-card"><h3>Twój zawodnik</h3><div class="career-split">
      <label>Imię i nazwisko<input name="name" maxlength="28" value="${escapeHTML(readProfile().name)}" required></label>
      <label>Klub<select name="club">${Object.entries(clubs).map(([id,club])=>`<option value="${id}">${club.name}</option>`).join('')}</select></label>
      <label>Trener<select name="coach">${Object.entries(coaches).map(([id,c])=>`<option value="${id}">${c.name} · ${c.role} · ${money(c.fee)}</option>`).join('')}</select></label>
      <label><span id="career-setup-difficulty">Poziom trudności</span><select name="difficulty" aria-labelledby="career-setup-difficulty">${difficultyOptions('medium')}</select></label>
      </div><p>Polska · budżet początkowy 650 zł · zestaw klubowy</p>
      ${raw?'<label><input type="checkbox" name="replace" required> Zastąp nieczytelny lub nieobsługiwany zapis</label>':''}
      <button data-primary>Rozpocznij karierę</button></form>`;
  }
  let standingsSeason='';
  function openStory(scene,continuation=null) {
    storyAction=continuation;
    openPanel(scene.title,`${notice?`<p class="career-notice" role="status">${escapeHTML(notice)}</p>`:''}${storyScene(state,scene)}`,'career-story');
    panel.scrollTop=0;
    body.querySelector('.career-story-scene')?.focus({preventScroll:true});
  }
  function render(focusCommand) {
    if(state&&page==='plan'&&!resetOrigin&&!state.report?.contest)preloadVenue?.(hillFor(current(state).hill));
    if(state&&!resetOrigin&&(state.report?.contest||state.report?.team)) {
      const scene=requiredStory(state,current(state));
      if(scene) {openStory(scene);return;}
    }
    const chapter=state&&chapters[state.chapter];
    const resetView=resetOrigin&&state?card(`<h3>Zresetować karierę?</h3>
      <p><strong>${escapeHTML(state.profile.name)}</strong> · sezon ${state.season} · ${chapter.name}</p>
      <p>Trwale usuniesz postęp kariery, w tym wyniki, budżet, sprzęt i powtórki. Po resecie możesz rozpocząć nową karierę.</p>
      <div class="career-actions">${action('Zachowaj karierę','cancel-reset','',{primary:true})}
      ${action('Usuń zapis kariery','delete-career')}</div>`):null;
    const active=careerSections.find(([,pages])=>pages.includes(page))?.[1];
    const titles=[['olympic','Mistrz olimpijski'],['world','Mistrz świata'],['flying','Mistrz świata w lotach']];
    const title=state&&titles.find(([id])=>titleEarned(state,id))?.[1];
    const awards=page==='cabinet'&&state&&!resetView?careerAwards(state):null;
    const initials=state?state.profile.name.trim().split(/\s+/).slice(0,2).map(w=>w[0]??'').join('').toUpperCase()||'SK':'';
    const content=resetView??(state?`<div class="career-layout"><nav class="career-sections" aria-label="Sekcje kariery">${careerSections.map(([label,pages])=>
         `<button type="button" data-command="section" data-value="${pages[0]}" aria-pressed="${pages===active}">${label}</button>`).join('')}</nav>
       <div class="career-content">${active?`<nav class="career-pages" aria-label="Widoki sekcji">${active.map(id=>
         `<button type="button" data-command="tab" data-value="${id}"${id===page?' aria-current="page"':''}>${pageNames[id]}</button>`).join('')}</nav>`:''}
       ${({plan:()=>planView(state,hillName),adventure:()=>adventureView(state,scheduleFor(state),hillName),news:()=>newsView(state),relationships:()=>relationshipsView(state),rivals:()=>rivalsView(state,hillName),stories:()=>storyView(state),calendar:()=>calendarView(state,hillName),standings:()=>standingsView(state,standingsSeason),selection:()=>selectionView(state),skills:()=>skillView(state,activeSkill),
         gear:()=>gearView(state,hillName,activeSlot,selectedGear),coach:()=>coachView(state),video:()=>videoView(state,review,hillName),history:()=>historyView(state),
         finance:()=>financeView(state),sponsors:()=>sponsorView(state),cabinet:()=>cabinetView(state,awards),save:()=>card(`<h3>Ustawienia kariery</h3>
           <label class="settings-row"><span id="career-difficulty-label">Poziom trudności</span><select id="career-difficulty" aria-labelledby="career-difficulty-label"${state.pending?' disabled':''}>${difficultyOptions(state.difficulty)}</select></label>
           <p>Łatwy osłabia rywali. Na Trudnym skaczą dalej, zdobywają lepsze noty i rzadziej upadają. Zmiana obowiązuje od następnego startu.</p>
           <p>Gra zapisuje postęp w tej przeglądarce.</p><div class="career-save">${action('Resetuj karierę','ask-reset')}</div>`)})[page]()}</div></div>`:setupView());
    const topHeader=state&&!resetView
      ?`<header class="career-top career-profile">
          <div class="career-id">
            <span class="career-avatar" aria-hidden="true">${escapeHTML(initials)}</span>
            <div class="career-id-text">
              <div class="career-id-line"><h3>${escapeHTML(state.profile.name)}</h3><span class="career-stage-pill">${chapter.name} · Sezon ${state.season}</span></div>
              <p>${clubs[state.club].name}${title?' · '+title:''}</p>
            </div>
          </div>
          <div class="career-top-right">
            <dl class="career-resources-pill">
              <div><dt>Budżet</dt><dd>${money(state.budget)}</dd></div>
              <div><dt>Pkt</dt><dd class="career-xp-val">${state.xp}</dd></div>
              <div><dt>Media</dt><dd>${state.media}</dd></div>
            </dl>
            <div class="career-actions"><button type="button" data-command="tab" data-value="save"${page==='save'?' aria-current="page"':''}>Ustawienia</button>${action('Menu gry','close')}</div>
          </div>
        </header>`
      :`<header class="career-top"><strong>Kariera skoczka</strong><div class="career-actions">${action('Menu gry','close')}</div></header>`;
    const html=`<div class="career-shell">${topHeader}
      <p class="career-notice" role="status">${escapeHTML(notice)}</p>${content}</div>`;
    const focus=document.activeElement?.dataset;
    const top=['tab','section'].includes(focus?.command)?0:panel.scrollTop;
    if(panel.open&&panel.dataset.kind==='career') {
      const options=body.querySelector('.career-gear-options');
      const optionsTop=options?.dataset.slot===activeSlot?options.scrollTop:0;
      body.innerHTML=html;
      const renderedOptions=body.querySelector('.career-gear-options');
      if(renderedOptions) renderedOptions.scrollTop=optionsTop;
      panel.scrollTop=top;
      const choices=[...body.querySelectorAll('[data-command]')];
      const preferred=choices.find(element=>element.dataset.command===focus?.command&&element.dataset.value===focus?.value&&!element.disabled);
      const next=(focusCommand?choices.find(element=>element.dataset.command===focusCommand):null)??
        preferred??choices.find(element=>element.dataset.command==='tab'&&element.dataset.value===page)??body.querySelector('[data-primary], input');
      if(resetView) panel.scrollTop=0;
      next?.focus({preventScroll:true});
    } else {
      openPanel('Kariera skoczka',html,'career');
      panel.scrollTop=0;
      body.querySelector('[data-primary], input')?.focus({preventScroll:true});
    }
    if(awards)mountCabinet(body,awards,library.read(state.id,'@podium'));
    const photo=body.querySelector('[data-competition-photo]');
    if(page==='news'&&state&&photo)library.read(state.id,'@podium').then(rows=>{
      const image=rows?.find(row=>row.id===photo.dataset.competitionPhoto)?.image;
      if(photo.isConnected&&typeof image==='string'&&/^data:image\/(webp|png|jpeg);base64,/.test(image)){
        photo.src=image;
        photo.hidden=false;
      }
    });
  }
  function loadVideo() {
    const id=state?.id,hill=state?.reviewHill;
    review=undefined;
    if(!hill) return;
    library.read(id,hill).then(value=>{
      if(page==='video'&&state?.id===id&&state.reviewHill===hill&&panel.open) {
        review=value;
        render();
      }
    });
  }
  function open(tab='plan',reset=null) {
    refresh();
    resetOrigin=reset;
    page=tab;
    if(page==='video') loadVideo();
    render();
  }
  function cancelReset() {
    const origin=resetOrigin;
    resetOrigin=null;
    notice='';
    if(origin==='menu') closePanel();
    else render('ask-reset');
  }
  function attemptConfig(careerState) {
    const {pending}=careerState,team=pending.kind==='team',race=team?teamRaceFor(careerState):current(careerState);
    const chapterIndex=race.rotation?3:!team&&(careerState.guest||careerState.chapter===5&&!race.medals)?4:careerState.chapter;
    const chapter=chapters[chapterIndex];
    const hill=hillFor(race.hill),training=pending.kind!=='contest'&&!team;
    const trainingWind=({takeoff:[.15,0],flight:[.6,1.4],landing:[.1,0],test:[.75,.55]})[pending.kind];
    const {gustScale,impulse,equipment}=simulateKit(pending.kit,pending.bench?careerState.bench.skills:careerState.skills,pending.kind==='test'?70:careerState.readiness);
    const starts=careerState.history.filter(entry=>entry.season===careerState.season);
    const podiums=starts.filter(entry=>entry.place>0&&entry.place<=3).length;
    const sponsor=careerState.contract?sponsors[careerState.contract.id]:null;
    return {
      finishContext:finishContext(careerState,race,chapterIndex,training),
      seasonLine:training||team?'':`Sezon ${careerState.season} · Starty ${starts.length} · Podia ${podiums}`,
      profile:{...gearAppearance(pending.kit,careerState.profile),
        sponsor:sponsor?{mark:sponsor.mark,color:sponsor.color}:null},
      payout:(place,tied)=>careerPayout(place,chapterIndex,tied,race.medals),
      hill,race,date:race.date?raceDate(race):null,format:team?{count:1,qualify:0,rounds:2,final:8}:raceFormat(chapter,race),club:chapter.club,rivals:chapter.rivals,level:chapter.level,training,trainingWind,fixedWeather:!!pending.bench,
      difficulty:careerState.difficulty,chapter:chapterIndex,seed:pending.seed,checkpoint:pending.checkpoint,
      rivalFor:!team?row=>careerRival(careerState,row,hill.hs,chapterIndex,hill.id):null,
      timingTolerance:pending.form?.timingTolerance,inrunStability:pending.form?.inrunStability,
      gustScale:gustScale*(pending.form?.flightStability??1),impulse,equipment
    };
  }
  function simulateNext(next) {
    const id=[next.id,next.season,next.chapter,next.week].join(':');
    let seed=0;
    for(const letter of id) seed=(Math.imul(seed,31)+letter.codePointAt(0))&0x7fffffff;
    if(!beginAttempt(next,'contest',seed,id)) return false;
    const attempt=attemptConfig(next);
    const recent=next.history.filter(entry=>entry.technique).slice(-3);
    const timing=recent.length?recent.reduce((sum,entry)=>sum+entry.technique.timing,0)/recent.length:.80;
    const form={ability:.49+(next.readiness-75)*.003+(timing-.80)*.45+(attempt.impulse-1)*1.8+
      (careerForm(next).score-57)*.003,
      equipment:attempt.equipment,stability:attempt.gustScale,fall:Math.max(.015,.06-next.readiness*.0004-(next.skills.telemark??0)*.003),
      style:(next.skills.telemark??0)*.35};
    const {jump,result}=simulateContest(attempt,form);
    return finishAttempt(next,id,jump,result);
  }
  function launch() {
    const {pending}=state,id=pending.id,career=state.id;
    if(!validKit(pending.kit)) {notice='Zapis próby zawiera nieznany zestaw.';render();return;}
    const config=attemptConfig(state),{hill,race,training}=config,team=pending.kind==='team';
    let expectedRaw=raw;
    inAttempt=true;
    closePanel();
    const season=state.season;
    startAttempt({...config,
      pressStory() {
        if(training||!inAttempt||raw!==expectedRaw||state?.id!==career||state.pending||state.report?.kind!==pending.kind) return null;
        return interviewFor(state,config);
      },
      savePodium:pending.kind!=='contest'?null:(image,place)=>{
        if(state?.id===career)library.photo(career,{id,image,caption:hill.name+' · '+place+'. miejsce · Sezon '+season});
      },
      hillBest:pending.kind==='contest'?()=>state.mediaBests[race.hill]??0:null,
      onResult(jump,result,checkpoint,clip) {
        if(raw!==expectedRaw||state?.pending?.id!==id) return 'stale';
        if(!store(next=>{
          if(next?.pending?.id!==id) return false;
          if(clip) next.reviewHill=hill.id;
          if(training||result) return finishAttempt(next,id,jump,result);
          if(!checkpoint.finalJump) {
            recordSkillJump(next,jump,'contest');
            if(!team) trackCareerDistance(next,race.hill,jump);
          }
          next.pending.checkpoint=checkpoint;
          return true;
        })) {
          notice||= 'Postęp próby nie został zapisany. Możesz wznowić ostatnią zapisaną serię.';
          return raw===expectedRaw?'retry':'stale';
        }
        expectedRaw=raw;
        notice='';
        if(clip) library.add(career,hill.id,clip);
        return 'saved';
      },
      onReturn:()=>{inAttempt=false;open(pending.bench?'gear':pending.coached?'coach':pending.guided?'video':'plan');}
    });
  }
  body.addEventListener('submit',event=>{
    if(event.target.id!=='career-setup') return;
    event.preventDefault();
    const form=new FormData(event.target);
    const name=cleanName(form.get('name'));
    if(!name) {notice='Wpisz imię i nazwisko zawodnika.';render();return;}
    notice='';
    const id=globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    if(store(()=>newCareer({...readProfile(),name},form.get('club'),form.get('coach'),id,form.get('difficulty')??'medium'))) page='plan';
    render();
  });
  body.addEventListener('change',event=>{
    if(panel.dataset.kind!=='career') return;
    if(event.target.id==='career-difficulty'&&state) {
      notice='';
      if(store(next=>preparation(next,'difficulty',event.target.value))) notice='Zmieniono poziom trudności kariery.';
      render();
      body.querySelector('#career-difficulty')?.focus();
      return;
    }
    if(event.target.id==='career-peak-target'&&event.target.value!=='') {
      notice='';
      store(next=>preparation(next,'peak',event.target.value));
      render();
      return;
    }
    if(event.target.id!=='career-standings-season') return;
    standingsSeason=event.target.value;
    render();
    body.querySelector('#career-standings-season')?.focus();
  });
  function handleCareerCommand(command,value,detail) {
    if(command==='close') {closePanel();return;}
    if(!state) return;
    notice='';
    if(command==='open-story') {
      const scene=availableStory(state);
      if(scene) openStory(scene);
      return;
    }
    if(command==='next'||command==='simulate-contest'||command==='jump'&&value==='contest') {
      const scene=requiredStory(state,current(state));
      if(scene) {
        openStory(scene,command==='next'?null:{command,value});
        return;
      }
    }
    if(command==='ask-reset') {
      resetOrigin='save';
      render('cancel-reset');
      return;
    } else if(command==='cancel-reset'&&resetOrigin) {
      cancelReset();
      return;
    } else if(command==='delete-career'&&resetOrigin) {
      const id=state.id;
      try {
        if(localStorage.getItem(storageKey)===raw) {
          localStorage.removeItem(storageKey);
          void library.remove(id);
          review=undefined;
          standingsSeason='';
          activeSlot='skis';
          selectedGear=null;
          activeSkill='rytm';
          page='plan';
          notice='Zapis kariery usunięty. Możesz utworzyć nowego zawodnika.';
        } else notice='Zapis zmienił się w innej karcie. Sprawdź go przed ponownym resetem.';
        resetOrigin=null;
        refresh();
        panel.scrollTop=0;
      } catch {
        notice='Nie udało się usunąć zapisu. Spróbuj ponownie.';
        render('cancel-reset');
        return;
      }
    } else if(command==='tab'||command==='section') {
      page=value;
      if(page==='video') loadVideo();
    } else if(command==='slot') {
      if(page!=='gear'||!Object.hasOwn(slots,value)) return;
      activeSlot=value;
      selectedGear=null;
    } else if(command==='gear-item') {
      if(page!=='gear'||!Object.hasOwn(gear,value)||gear[value].slot!==activeSlot) return;
      selectedGear=value;
      render();
      if(detail>0&&matchMedia('(max-width:740px)').matches) {
        body.querySelector('.career-gear-stage').scrollIntoView({block:'start'});
      }
      return;
    } else if(command==='skill-branch'||command==='skill-node') {
      if(page!=='skills'||!Object.hasOwn(skills,value)) return;
      if(command==='skill-branch'&&skills[value].branch===skills[activeSkill].branch) return;
      activeSkill=value;
      render();
      if(command==='skill-node'&&detail>0&&matchMedia('(max-width:740px)').matches) {
        body.querySelector('#career-skill-detail').scrollIntoView({block:'nearest'});
      }
      return;
    } else if(command==='edit-athlete'&&editProfile&&!state.pending&&state.bench?.runs.length!==1) {
      const {id,profile}=state;
      const [stockSkis]=gearFinish(state.equipment);
      editProfile({
        profile,
        stockSkis,
        onSave:update=>store(next=>{
          if(next.id!==id||next.pending) return false;
          next.profile={...update,country:next.profile.country};
          return 'Zapisano profil zawodnika.';
        }),
        onClose:()=>open('gear')
      });
      return;
    } else if(command==='video'&&review) {
      const data=review;
      closePanel();
      playReview(data,hillFor(state.reviewHill),()=>open('video'),value);
      return;
    } else if(command==='resume'&&state.pending) {
      launch();
      return;
    } else if(['jump','bench','guided','coach-practice'].includes(command)) {
      const seed=Math.floor(Math.random()*0x7fffffff);
      const id=state.id+'-'+state.season+'-'+state.week+'-'+seed;
      const bench=command==='bench',coached=command==='coach-practice',guided=command==='guided'||coached;
      if(store(next=>beginAttempt(next,bench?'test':value,seed,id,bench?value:next.equipment,{bench,guided,coached}))) {
        launch();
        return;
      }
    } else if(command==='simulate-contest'&&simulateContest) {
      if(store(simulateNext)) {
        notice='Zapisano wynik symulacji.';
        render('next');
        return;
      }
    } else if(command==='next') {
      store(next=>nextWeek(next));
    } else if(store(next=>preparation(next,command,value))) {
      if(command==='buy') notice='Zakupiono '+gear[value].name+'. Możesz założyć sprzęt w tym widoku.';
      if(command==='equip') notice='Założono '+gear[value].name+'.';
      if(command==='buy'||command==='equip') {
        render();
        (body.querySelector('[data-command="gear-item"][aria-pressed="true"]')??
          body.querySelector('[data-command="slot"][aria-pressed="true"]'))?.focus({preventScroll:true});
        return;
      }
      if(command==='setup')notice='Zapisano ustawienia sprzętu.';
      if(command==='tune') notice='Ustawiono dopasowanie '+tuning[value].name+'.';
      if(command==='staff') {notice='Powołanie przyjęte. Dodatkowy trening jest dostępny w planie.';page='plan';}
      if(command==='unlock') {
        notice=skills[value].name+' · poziom '+state.skills[value]+'/5.';
        render();
        body.querySelector('[data-command="skill-node"][aria-pressed="true"]')?.focus({preventScroll:true});
        return;
      }
      if(command==='sponsor') notice='Podpisano kontrakt z '+sponsors[value].name+'.';
    }
    render();
  }
  body.addEventListener('click',event=>{
    const control=event.target.closest('button[data-command]');
    if(!control||control.disabled) return;
    const {command,value}=control.dataset;
    if(panel.dataset.kind==='career-story') {
      if(command!=='story') return;
      const continuation=storyAction;
      if(store(next=>preparation(next,'story',value))) {
        storyAction=null;
        if(continuation) handleCareerCommand(continuation.command,continuation.value,0);
        else render();
      } else {
        const scene=state&&availableStory(state);
        if(scene) openStory(scene,continuation);
        else render();
      }
    } else if(panel.dataset.kind==='career') handleCareerCommand(command,value,event.detail);
  });
  globalThis.addEventListener('storage',event=>{
    if(event.key!==storageKey) return;
    if(panel.open&&['career','career-story'].includes(panel.dataset.kind)) {
      const continuation=storyAction;
      const wasStory=panel.dataset.kind==='career-story';
      resetOrigin=null;
      refresh();
      notice='Wczytano zapis z innej karty.';
      if(page==='video') loadVideo();
      const scene=wasStory&&state&&availableStory(state);
      if(scene) openStory(scene,continuation);
      else render();
    } else if(!inAttempt) refresh();
  });
  panel.addEventListener('cancel',event=>{
    if(panel.dataset.kind==='career-story') {event.preventDefault();return;}
    if(panel.dataset.kind!=='career'||!resetOrigin) return;
    event.preventDefault();
    cancelReset();
  });
  panel.addEventListener('close',()=>{
    if(panel.dataset.kind==='career') {
      resetOrigin=null;
      focusMenu(menuControl);
    }
  });
  button.addEventListener('click',()=>{menuControl=button;notice='';open();});
  resetButton?.addEventListener('click',()=>{menuControl=resetButton;notice='';open('save','menu');});
  refresh();
}
