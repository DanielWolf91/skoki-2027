import assert from 'node:assert/strict';
import {alignedTime,beginAttempt,careerAwards,careerPayout,chapters,escapeHTML,eventFor,finishAttempt,loadCareer,mountCareer,newCareer,nextWeek,preparation,raceFormat,scheduleFor,storageKey,tourStanding} from './career.mjs';
import {gear,slots,gearUnlocked,gearFinish,gearAppearance,loadout,simulateKit} from './career-workshop.mjs';
import {nextSkill,recordSkillJump} from './career-skills.mjs';
import {careerStories} from './career-stories.mjs';
import {currentStory,requiredStory,storyChoiceShortage} from './career-story-state.mjs';
import {extraCareerStories} from './career-stories-extra.mjs';
import {sponsorTerms} from './career-sponsors.mjs';
import {seasonTable,nationalSelection,canTeamStart} from './career-selection.mjs';
import {careerForm,careerRival,currentRivalry,rotationDecision} from './career-world.mjs';
import {coachSuggestion} from './career-coach.mjs';
import {careerVideoLibrary,mergeReview,practiceFor} from './career-video.mjs';

const profile={name:'Hanna & <Góral>',country:'FIN',suit:'#aa0044'};
const jump={distance:43.5,timing:.96,lead:12,landing:'Telemark',flight:.08,landingMs:247};
const report={place:1,points:292,unfinished:false};
const make=()=>newCareer(profile,'podhale','technique','test-career');
{
  const state=make();
  assert.deepEqual(careerAwards(state),[]);
  const season={chapter:4,season:1,calendarVersion:state.calendarVersion};
  state.history=scheduleFor(season).map((_,week)=>({...season,place:1,week,rivals:[['AUT','Test',2]]}));
  const last=state.history.pop();
  assert(!careerAwards(state).some(t=>t.kind==='globe'));
  state.history.push(last);
  assert.equal(careerAwards(state).filter(t=>t.kind==='globe').length,1);
  const worlds={...season,chapter:5,season:2,championship:0};
  state.history.push({...worlds,place:2,week:scheduleFor(worlds).findIndex(race=>race.medals)});
  assert.equal(careerAwards(state)[0].kind,'medal');
  const library=careerVideoLibrary();
  for(let id=0;id<11;id++)library.photo(state.id,{id});
  await library.photo(state.id,{id:5});
  const album=await library.read(state.id,'@podium');
  assert.deepEqual(album.map(row=>row.id),[5,10,9,8,7,6,4,3]);
  await library.remove(state.id);
  assert.equal(await library.read(state.id,'@podium'),null);
}
const selection=make();
selection.chapter=3;selection.week=scheduleFor(selection).findIndex(race=>race.date==='2027-01-17');
assert(selection.week>0);
selection.staffAccepted.push('b');
selection.history.push({chapter:3,season:1,week:0,place:5,
  rivals:[['POL','Łukasz Łukaszczyk',2],['POL','Szymon Sarniak',9],['AUT','Clemens Aigner',1]],
  technique:{...jump,lead:55,timing:.71}});
assert.equal(nationalSelection(selection).rows.find(row=>row.player).rank,2);
assert.equal(seasonTable(selection.history,3,1,selection.profile).rows[0].name,'Clemens Aigner');
assert(preparation(selection,'guest','accept'));
assert(loadCareer(JSON.stringify(selection)).guest);
assert(beginAttempt(selection,'contest',42,'guest-cup'));
assert(finishAttempt(selection,'guest-cup',jump,{...report,place:19}));
assert.equal(selection.history.at(-1).cycle,4);
assert.equal(seasonTable(selection.history,3,1,selection.profile).events,1);
assert.equal(selection.history.at(-1).reward,careerPayout(19,4));
assert(nextWeek(selection));
assert(!selection.guest);
assert(!preparation(selection,'guest','accept'));

const demotion=make();
demotion.chapter=4;demotion.week=2;
demotion.history.push({chapter:4,season:1,week:0,place:31},{chapter:4,season:1,week:1,place:null});
demotion.report={contest:demotion.history.at(-1)};
assert.equal(nextWeek(demotion),true);
assert.equal(demotion.chapter,4);
demotion.week=scheduleFor(demotion).length-1;
demotion.report={contest:demotion.history.at(-1)};
assert.match(nextWeek(demotion),/Rotacja kadry/);
assert.equal(demotion.chapter,3);

const staffPlan=make();
staffPlan.chapter=4;staffPlan.week=scheduleFor(staffPlan).findIndex(race=>race.hill==='zakopane');
staffPlan.staffAccepted.push('a');
for(let week=0;week<3;week++) staffPlan.history.push({chapter:4,season:1,week,place:15,technique:{...jump,lead:58,timing:.70}});
assert.equal(coachSuggestion(staffPlan.history).metric,'takeoff');
assert(beginAttempt(staffPlan,'takeoff',1,'coach',staffPlan.equipment,{guided:true,coached:true}));
assert(finishAttempt(staffPlan,'coach',jump));
assert(canTeamStart(staffPlan));
assert(beginAttempt(staffPlan,'team',2,'national-team'));
assert(finishAttempt(staffPlan,'national-team',jump,{place:2,points:910,team:[{country:'POL',place:2,points:910}]}));
assert.equal(staffPlan.history.length,3);
assert(!canTeamStart(staffPlan));
assert.equal(staffPlan.coachPlan.metric,'takeoff');
assert(beginAttempt(staffPlan,'contest',3,'after-coach'));
assert(finishAttempt(staffPlan,'after-coach',jump,report));
assert.equal(staffPlan.coachReview.result,96);
assert.equal(staffPlan.coachPlan,null);
const automated=make();
automated.coachPlan={metric:'takeoff',baseline:82};
const oldDifficulty={...automated};
delete oldDifficulty.difficulty;
assert.equal(loadCareer(JSON.stringify(oldDifficulty)).difficulty,'medium');
assert(preparation(automated,'difficulty','hard'));
assert(beginAttempt(automated,'contest',12,'simulated'));
assert(!preparation(automated,'difficulty','easy'));
const simulatedJump={stage:'final',distance:55,landing:'Telemark',points:115};
const simulatedResult={...report,simulated:true,jumps:[simulatedJump]};
assert(finishAttempt(automated,'simulated',simulatedJump,simulatedResult));
assert(!finishAttempt(automated,'simulated',simulatedJump,simulatedResult));
assert(!beginAttempt(automated,'contest',12,'simulated'));
assert.equal(automated.history[0].simulated,true);
assert.equal(automated.history[0].technique,undefined);
assert.deepEqual(automated.skillProgress,{});
assert.deepEqual(automated.mediaBests,{});
assert.equal(automated.coachPlan.baseline,82);
assert.equal(loadCareer(JSON.stringify(automated)).report.rounds[0].distance,55);
assert.equal(careerStories.length,200);
assert.equal(extraCareerStories.length,100);
assert.equal(new Set(careerStories.map(scene=>scene.id)).size,careerStories.length);
assert.equal(new Set(careerStories.map(scene=>scene.title)).size,careerStories.length);
assert.equal(new Set(extraCareerStories.map(scene=>scene.art)).size,6);
assert(careerStories.every(scene=>scene.options.length>=2&&new Set(scene.options.map(([label])=>label)).size===scene.options.length));

const firstStory=make(),clubRace=chapters[0].events[0];
assert.equal(currentStory(firstStory,clubRace).id,'first-session');
assert.equal(requiredStory(firstStory,clubRace).id,'first-session');
assert(!preparation(firstStory,'story','first-session/-1'));
assert(preparation(firstStory,'story','first-session/0'));
assert.equal(firstStory.readiness,83);
assert.equal(firstStory.xp,1);
assert(!preparation(firstStory,'story','first-session/1'));
assert.equal(currentStory(loadCareer(JSON.stringify(firstStory)),clubRace),null);
assert(beginAttempt(firstStory,'contest',9,'first-required'));
assert(finishAttempt(firstStory,'first-required',jump,report));
assert.equal(requiredStory(firstStory,clubRace),null);
assert(nextWeek(firstStory));
assert.equal(requiredStory(firstStory,chapters[0].events[1]),null);
assert(beginAttempt(firstStory,'contest',10,'second-required'));
assert(finishAttempt(firstStory,'second-required',jump,report));
const afterStart=requiredStory(firstStory,chapters[0].events[1]);
assert(afterStart?.gate.post);
assert.equal(requiredStory(loadCareer(JSON.stringify(firstStory)),chapters[0].events[1]).id,afterStart.id);
assert(preparation(firstStory,'story',afterStart.id+'/0'));
assert.equal(requiredStory(firstStory,chapters[0].events[1]),null);
const exhausted=make();
exhausted.budget=0;
exhausted.story.entries=careerStories.map(scene=>({id:scene.id,choice:0,date:'prior-season'}));
const fallback=requiredStory(exhausted,clubRace);
assert(fallback?.gate.reusable&&fallback.options.some(([,effects])=>!storyChoiceShortage(exhausted,effects)));
const previousSave=make();
delete previousSave.story;
assert.deepEqual(loadCareer(JSON.stringify(previousSave)).story,{entries:[],nextBlocks:0});

for(const place of [8,12]) {
  const press=make();
  assert(beginAttempt(press,'contest',25,'press-podium'));
  assert(finishAttempt(press,'press-podium',jump,report));
  assert.equal(currentStory(press,clubRace).id,'first-press-podium');
  assert(preparation(press,'story','first-press-podium/0'));
  assert(nextWeek(press));
  const restored=loadCareer(JSON.stringify(press));
  assert(beginAttempt(restored,'contest',26,'press-next'));
  assert(finishAttempt(restored,'press-next',jump,{...report,place}));
  assert.equal(restored.story.entries[0].result.met,place===8);
  assert.equal(restored.story.entries[0].result.changes.media,place===8?7:-3);
  assert.equal(currentStory(restored,chapters[0].events[1]).id,'press-followup');
}

for(const amend of [false,true]) {
  const storySponsor=make();
  storySponsor.chapter=3;
  storySponsor.staffAccepted.push('b');
  assert(preparation(storySponsor,'sponsor','karpaty'));
  assert(beginAttempt(storySponsor,'contest',31,'sponsor-miss'));
  assert(finishAttempt(storySponsor,'sponsor-miss',jump,{...report,place:16}));
  assert.equal(currentStory(storySponsor,chapters[3].events[0]).id,'score-renegotiation');
  assert(preparation(storySponsor,'story','score-renegotiation/'+Number(amend)));
  assert.equal(sponsorTerms(storySponsor.contract).goal,amend?1:2);
  assert(nextWeek(storySponsor));
  const restored=loadCareer(JSON.stringify(storySponsor));
  assert(beginAttempt(restored,'contest',32,'sponsor-success'));
  assert(finishAttempt(restored,'sponsor-success',jump,{...report,place:10}));
  if(amend) assert.equal(currentStory(restored,chapters[3].events[1]).id,'contract-return');
  assert(nextWeek(restored));
  assert(beginAttempt(restored,'contest',33,'sponsor-end'));
  assert(finishAttempt(restored,'sponsor-end',jump,{...report,place:16}));
  assert.equal(restored.report.sponsor.bonus,amend?1000:0);
  assert.equal(restored.contract,null);
}
const legacy=make();
delete legacy.calendarVersion;
delete legacy.championship;
legacy.week=1;
assert.equal(scheduleFor(legacy).length,2);
assert(beginAttempt(legacy,'contest',41,'legacy-in-progress'));
const restoredLegacy=loadCareer(JSON.stringify(legacy));
assert.equal(restoredLegacy.pending.id,'legacy-in-progress');
assert.equal(scheduleFor(restoredLegacy)[1].title,'ORLEN Cup · Zakopane');
assert(finishAttempt(restoredLegacy,'legacy-in-progress',jump,report));
assert(nextWeek(restoredLegacy));
assert.equal(scheduleFor(restoredLegacy).length,5);
assert.equal(eventFor(restoredLegacy.history[0]).title,'ORLEN Cup · Zakopane');

let career=make();
assert.equal(escapeHTML(career.profile.name),'Hanna &amp; &lt;Góral&gt;');
assert.equal(career.profile.country,'POL');
assert.deepEqual(loadCareer(JSON.stringify(career)),career);
assert.equal(loadCareer('{"version":100}'),null);
assert.equal(loadCareer('{'),null);
assert.equal(career.budget,510);
assert(preparation(career,'buy','stable'));
assert(!preparation(career,'buy','stable'));
assert(!preparation(career,'buy','impulse'));
assert.equal(career.budget,150);
assert.deepEqual(career.finance.map(({amount,balance})=>[amount,balance]),[[0,650],[-140,510],[-360,150]]);
assert(preparation(career,'equip','stable'));
assert(beginAttempt(career,'test',30,'first','stable'));
assert(!beginAttempt(career,'test',30,'repeated'));
assert(!preparation(career,'coach','club'));
assert.equal(loadCareer(JSON.stringify(career)).pending.item,'stable');
assert(finishAttempt(career,'first',jump));
assert(!finishAttempt(career,'first',jump));
assert.equal(career.equipment,'stable');
assert.equal(career.remaining,1);
assert(preparation(career,'unlock','serwis'));
assert(!preparation(career,'unlock','serwis'));
assert(preparation(career,'coach','club'));
assert(preparation(career,'rest'));
assert.equal(career.remaining,0);
assert(!preparation(career,'rest'));

const old=make();
old.version=1;
old.skills=['rytm','odbicie'];
old.owned=['club','balanced'];
old.equipment='balanced';
old.fittings=undefined;
old.pending={kind:'test',seed:8,id:'pending-old',item:'stable',checkpoint:null};
const migrated=loadCareer(JSON.stringify(old));
assert.equal(migrated.version,4);
assert.deepEqual(migrated.skills,{rytm:5,odbicie:5});
assert.equal(migrated.finance.at(-1).balance,old.budget);
assert.equal(migrated.finance.length,1);
assert.equal(migrated.equipment,'balanced');
assert.deepEqual(migrated.pending.kit,{skis:'stable',boots:'clubBoots',bindings:'clubBindings',tune:'neutral'});
assert.deepEqual(migrated.owned,['club','balanced','clubBoots','clubBindings']);

const skillCareer=make();
skillCareer.xp=14;
const starter=loadout(skillCareer);
for(let level=1;level<=5;level++) {
  const {cost,progress}=nextSkill(skillCareer,'odbicie');
  assert.equal(cost,level);
  assert.equal(progress,0);
  if(level===5) {
    assert(!preparation(skillCareer,'unlock','odbicie'));
    assert.equal(skillCareer.xp,4);
    recordSkillJump(skillCareer,jump,'contest');
    assert.equal(nextSkill(skillCareer,'odbicie').progress,1);
    recordSkillJump(skillCareer,{...jump,timing:.8},'contest');
    assert.equal(nextSkill(skillCareer,'odbicie').progress,0);
    skillCareer.xp++;
  }
  const points=skillCareer.xp;
  assert(preparation(skillCareer,'unlock','odbicie'));
  assert.equal(skillCareer.xp,points-level);
  assert.deepEqual(skillCareer.skills,{odbicie:level});
}
assert.equal(skillCareer.xp,0);
assert.equal(simulateKit(starter,skillCareer.skills).impulse,1.02);
assert(!preparation(skillCareer,'unlock','odbicie'));
assert.deepEqual(loadCareer(JSON.stringify(skillCareer)),skillCareer);

assert.equal(careerPayout(1,3),4497);
assert.equal(careerPayout(1,4),63750);
assert.equal(careerPayout(8,3,2),451);
assert.equal(careerPayout(9,3),0);

const sponsored=make();
assert(!preparation(sponsored,'sponsor','beskid'));
assert(preparation(sponsored,'sponsor','podhale'));
assert(!preparation(sponsored,'sponsor','podhale'));
assert(beginAttempt(sponsored,'contest',9,'sponsored-first'));
assert(finishAttempt(sponsored,'sponsored-first',jump,report));
assert(!finishAttempt(sponsored,'sponsored-first',jump,report));
assert.equal(sponsored.media,17);
assert.equal(sponsored.contract.done,1);
assert.equal(sponsored.report.sponsor.base,180);
assert.equal(sponsored.report.sponsor.bonus,0);
assert(nextWeek(sponsored));
assert(beginAttempt(sponsored,'contest',10,'sponsored-second'));
assert(finishAttempt(sponsored,'sponsored-second',{...jump,distance:45},report));
assert.equal(sponsored.contract,null);
assert.equal(sponsored.report.sponsor.bonus,180);
assert.deepEqual(sponsored.finance.slice(-2).map(entry=>entry.amount),[180,180]);
assert.deepEqual(loadCareer(JSON.stringify(sponsored)),sponsored);

const equipped=make();
assert(!preparation(equipped,'setup','wax--1'));
assert(preparation(equipped,'setup','wax-2'));
assert(preparation(equipped,'setup','mount-1'));
assert(preparation(equipped,'setup','suit-2'));
const equippedCopy=loadCareer(JSON.stringify(equipped));
assert.deepEqual(simulateKit(loadout(equippedCopy)).equipment,{suit:1,mount:-1,wax:1,flex:1});
assert(beginAttempt(equippedCopy,'test',12,'custom-a','club',{bench:true}));
assert(!preparation(equippedCopy,'setup','wax-1'));
assert.deepEqual(simulateKit(equippedCopy.bench.b).equipment,{suit:0,mount:0,wax:0,flex:1});
assert(finishAttempt(equippedCopy,'custom-a',jump));
assert(!preparation(equippedCopy,'setup','suit-0'));
assert(beginAttempt(equippedCopy,'test',13,'custom-b','club',{bench:true}));
assert.equal(simulateKit(equippedCopy.pending.kit).equipment.wax,0);
const test=make();
assert(!preparation(test,'borrow','rass'));
assert(preparation(test,'buy','rass'));
assert(preparation(test,'equip','rass'));
assert.equal(loadout(test).boots,'rass');
assert(preparation(test,'tune','wind'));
assert(beginAttempt(test,'test',12,'run-a','stable',{bench:true}));
assert.equal(test.pending.kit.skis,'club');
assert(finishAttempt(test,'run-a',jump));
assert.equal(test.remaining,1);
assert(beginAttempt(test,'test',13,'run-b','stable',{bench:true}));
assert.equal(test.pending.kit.skis,'stable');
assert(finishAttempt(test,'run-b',{...jump,distance:46}));
assert.equal(test.remaining,1);
assert.equal(test.bench.runs.length,2);
assert(simulateKit(test.bench.b).gustScale<simulateKit(test.bench.a).gustScale);
assert.equal(loadout(test).skis,'club');
assert(beginAttempt(test,'contest',14,'after-ab'));
const balanceBefore=test.budget;
assert(finishAttempt(test,'after-ab',jump,report));
assert.equal(test.history.at(-1).reward,careerPayout(1));
assert.equal(test.report.balance,balanceBefore+careerPayout(1));
assert.equal(test.budget,test.report.balance);
assert(!finishAttempt(test,'after-ab',jump,report));
assert.equal(test.budget,test.report.balance);
assert(beginAttempt(test,'flight',15,'guided','club',{guided:true}));
assert(finishAttempt(test,'guided',jump));
assert.equal(test.report.contest.place,1);
assert(nextWeek(test));
assert.equal(loadout(test).boots,'rass');
for(const slot of Object.keys(slots)) {
  const entries=Object.entries(gear).filter(([,item])=>item.slot===slot);
  assert.deepEqual(entries.map(([,item])=>item.rank),[1,2,3,4,5,6,7,8,9,10]);
  assert.equal(new Set(entries.map(([id])=>gearFinish(id).join('/'))).size,10);
  assert.equal(gearUnlocked({chapter:0,owned:[]},entries.at(-1)[0]),false);
  assert.equal(gearUnlocked({chapter:5,owned:[]},entries.at(-1)[0]),true);
}
const raceKit={skis:'flightElite',boots:'rass',bindings:'cupLock'};
const stock=gearAppearance(raceKit,{});
assert.deepEqual([stock.skis,stock.skiAccent],gearFinish('flightElite'));
assert.equal(stock.boots,gearFinish('rass')[0]);
assert.deepEqual([stock.bindings,stock.bindingAccent],gearFinish('cupLock'));
const personal=gearAppearance(raceKit,{skis:'#fed321',customSkiPaint:true,boots:'#121212',bindings:'#ffffff'});
assert.equal(personal.skis,'#fed321');
assert.equal(personal.skiAccent,null);
assert.equal(personal.boots,'#121212');
assert.equal(personal.bindings,'#ffffff');
assert.equal(personal.bindingAccent,null);
const oldLoan=make();
oldLoan.fittings.boots='rass';
oldLoan.loans={boots:'rass'};
assert(beginAttempt(oldLoan,'contest',42,'loan-in-progress'));
const restoredLoan=loadCareer(JSON.stringify(oldLoan));
assert.equal(loadout(restoredLoan).boots,'clubBoots');
assert.equal(restoredLoan.pending.kit.boots,'rass');
assert.equal(restoredLoan.budget,oldLoan.budget);
assert(!('loans' in restoredLoan));
assert(finishAttempt(restoredLoan,'loan-in-progress',jump,report));
assert(!preparation(restoredLoan,'equip','rass'));
assert(test.bench);

const clip={summary:{flightStart:3,outStart:6},jump,recording:{frames:[{tick:9}]}};
const clipShort={summary:{flightStart:2,outStart:4},jump:{...jump,distance:40},recording:{frames:[{tick:6}]}};
assert.equal(alignedTime(3,clip,clipShort),2);
assert.equal(alignedTime(4.5,clip,clipShort),3);
assert.equal(alignedTime(6,clip,clipShort),4);
assert.equal(mergeReview(mergeReview(null,clip),clipShort).best,clip);
assert.equal(mergeReview(null,{...clip,jump:{...jump,landing:'Upadek'}}).best,null);
assert.equal(practiceFor({...jump,timing:.6}),'takeoff');

function contest(attempt,state,finish) {
  assert(beginAttempt(state,'contest',attempt,attempt.toString()));
  assert(finishAttempt(state,attempt.toString(),jump,finish));
  assert(!finishAttempt(state,attempt.toString(),jump,finish));
}
const out={place:null,points:0,unfinished:true};
contest(1,career,out);
assert(!beginAttempt(career,'contest',11,'already-played'));
assert(nextWeek(career));
const failedStarts=scheduleFor(career).length;
for(let start=2;start<=failedStarts;start++) {
  contest(start,career,out);
  if(start<failedStarts) assert.equal(nextWeek(career),true);
}
assert.match(nextWeek(career),/Brak powołania/);
assert.equal(career.chapter,0);
assert.equal(career.chapterStart,failedStarts);
assert.equal(career.season,2);
assert.equal(career.budget,150+65*failedStarts);

const seasonContract=make();
seasonContract.chapter=4;
assert(preparation(seasonContract,'sponsor','alpin'));
assert.equal(loadCareer(JSON.stringify(seasonContract)).contract.starts,27);

let attempts=failedStarts;
for(const [index,chapter] of chapters.entries()) {
  assert.equal(career.chapter,index);
  if([1,3,4].includes(index)) {
    assert(!beginAttempt(career,'contest',9,'staff-unread'));
    assert(preparation(career,'staff'));
    assert(!preparation(career,'staff'));
    assert.equal(career.remaining,3);
  }
  for(const event of scheduleFor(career)) {
    if(event.incident) {
      assert(!beginAttempt(career,'contest',9,'incident-unresolved'));
      assert(preparation(career,'incident','yes'));
      assert(!preparation(career,'incident','yes'));
    }
    if(event.incident==='majorCamp') {
      const {remaining,budget}=career;
      assert(!beginAttempt(career,'contest',9,'camp-unfinished'));
      assert(beginAttempt(career,'test',9,'camp-training'));
      assert(finishAttempt(career,'camp-training',jump));
      assert.equal(career.remaining,remaining);
      assert.equal(career.finance.at(-1).balance,budget);
    }
    contest(++attempts,career,event.tour?{...report,scores:[[0,292],[1,event.tour===1?294:288],[2,288]]}:report);
    const packed=JSON.stringify(career);
    career=loadCareer(packed);
    assert(career);
    assert.equal(career.history.length,attempts);
    assert(nextWeek(career));
  }
}
assert.equal(career.chapter,4);
assert(career.history.some(row=>row.chapter===5&&row.place===1));
assert.deepEqual(chapters.map(chapter=>chapter.events.length),[4,5,10,15,27,29]);
for(const [chapter,oldCount,newCount] of [[2,28,10],[3,33,15]]) {
  const unstarted={...make(),chapter,calendarVersion:1};
  assert.equal(scheduleFor(loadCareer(JSON.stringify(unstarted))).length,newCount);
  const pending=structuredClone(unstarted);
  assert(preparation(pending,'staff'));
  assert(beginAttempt(pending,'contest',42,'old-cup-first'));
  const restoredPending=loadCareer(JSON.stringify(pending));
  assert.equal(restoredPending.pending.id,'old-cup-first');
  assert.equal(scheduleFor(restoredPending).length,oldCount);
  const started={...unstarted,week:12};
  const oldRace=scheduleFor(started)[started.week];
  const restored=loadCareer(JSON.stringify(started));
  assert.equal(scheduleFor(restored).length,oldCount);
  assert.equal(eventFor({chapter,week:12,calendarVersion:1}).date,oldRace.date);
  assert.equal(scheduleFor(restored)[12].date,oldRace.date);
  restored.week=oldCount-1;
  restored.report={contest:report};
  assert.match(nextWeek(restored),/Brak powołania/);
  assert.equal(scheduleFor(restored).length,newCount);
}
assert.deepEqual(chapters.at(-1).events.filter(race=>race.medals).map(race=>race.medals),['world','world']);
assert.equal(raceFormat(chapters[5],scheduleFor({...career,chapter:5}).find(race=>race.medals==='flying')).rounds,4);
assert.equal(scheduleFor({...career,chapter:5,championship:2}).filter(race=>race.medals==='olympic').length,2);
assert.equal(career.history.filter(row=>row.chapter===5).length,29);
assert.equal(career.championship,1);
assert.equal(career.history.filter(row=>eventFor(row)?.tour).length,8);
assert.deepEqual(tourStanding(career.history),{season:7,rounds:4,points:1168,place:1});
assert.equal(tourStanding([{season:1,tourScores:[[1,90]]}]).place,null);
console.log('Kariera: zakup, trening, umiejętności, przygotowanie, ponowienie sezonu, powołania, TCS i mistrzostwa świata.');

// Exercise the career result callback with a failed write and a competing tab.
function mountPendingContest() {
  const state=make();
  assert(beginAttempt(state,'contest',40,'pending-race'));
  let raw=JSON.stringify(state),failNext=false,attempt;
  const panel={open:false,dataset:{kind:'career'},addEventListener(){}};
  const events=new Map();
  const body={querySelector(){return null;},addEventListener(type,fn){events.set(type,fn);}};
  const button={addEventListener(){}};
  globalThis.document={};
  globalThis.addEventListener=()=>{};
  globalThis.localStorage={
    getItem:key=>{assert.equal(key,storageKey);return raw;},
    setItem(key,value){
      assert.equal(key,storageKey);
      if(failNext) {
        failNext=false;
        throw new DOMException('Testowy limit','QuotaExceededError');
      }
      raw=value;
    }
  };
  mountCareer({button,panel,body,closePanel(){},startAttempt:value=>{attempt=value;}});
  events.get('click')({target:{closest:()=>({dataset:{command:'resume'}})}});
  return {
    result:()=>attempt.onResult(jump,report,null,null),
    fail:()=>{failNext=true;},
    read:()=>JSON.parse(raw),
    replace:value=>{raw=JSON.stringify(value);}
  };
}
try {
  const retry=mountPendingContest(),budget=retry.read().budget;
  retry.fail();
  assert.equal(retry.result(),'retry');
  assert.equal(retry.read().history.length,0);
  assert.equal(retry.result(),'saved');
  assert.equal(retry.result(),'stale');
  assert.equal(retry.read().history.length,1);
  assert.equal(retry.read().budget,budget+careerPayout(1));

  const conflict=mountPendingContest();
  conflict.fail();
  assert.equal(conflict.result(),'retry');
  const other=conflict.read();
  other.pending.checkpoint={next:'first',jumps:[],events:[{entry:[],bibNumbers:[]}],roster:[],history:[]};
  conflict.replace(other);
  assert.equal(conflict.result(),'stale');
  assert.equal(conflict.result(),'stale');
  assert.deepEqual(conflict.read(),other);
} finally {
  delete globalThis.document;
  delete globalThis.addEventListener;
  delete globalThis.localStorage;
}
console.log('Kariera: ponawianie zapisu wyniku, brak podwójnej wypłaty i ochrona zapisu z drugiej karty.');

{
  let state=make();
  delete state.world;
  state=loadCareer(JSON.stringify(state));
  assert.equal(state.world.squad.assignment,'a');
  assert.equal(careerForm(state).score,58);
  const targetWeek=Math.min(1,scheduleFor(state).length-1);
  assert(preparation(state,'peak',String(targetWeek)));
  assert.equal(careerForm(state).ahead,targetWeek);
  assert.equal(preparation(state,'peak','0'),false);
  assert(beginAttempt(state,'takeoff',1,'training-world'));
  assert.equal(preparation(state,'relation','coach'),false);
  assert(finishAttempt(state,'training-world',jump,null));
  const fatigue=careerForm(state).fatigue;
  assert(preparation(state,'rest'));
  assert(careerForm(state).fatigue<fatigue);
  assert.deepEqual(loadCareer(JSON.stringify(state)),state);
}
{
  let state=make();
  state.chapter=4;
  state.staffAccepted.push('a');
  const opponent=['POL','Rywal testowy',33,{age:24,born:-23,specialty:'large',favorite:'zakopane',adjustment:.04}];
  function startAndFinish(place){
    state.incident='no';
    const id='world-'+state.week;
    assert(beginAttempt(state,'contest',123,id));
    assert(finishAttempt(state,id,jump,{place,points:200,rivals:[opponent]}));
    assert(!finishAttempt(state,id,jump,{place,points:200,rivals:[opponent]}));
    assert.deepEqual(state.history.at(-1).rivals,[opponent.slice(0,3)]);
  }
  for(const place of [32,34,31]){
    startAndFinish(place);
    assert(nextWeek(state));
  }
  assert.equal(state.world.squad.assignment,'b');
  assert.equal(currentRivalry(state).name,opponent[1]);
  assert(preparation(state,'relation','train'));
  assert.equal(state.world.relations.partners['POL|Rywal testowy'],14);
  assert.equal(preparation(state,'relation','press'),false);
  startAndFinish(14);
  assert.equal(state.history.at(-1).cycle,3);
  assert.equal(eventFor(state.history.at(-1)).rotation,true);
  assert(nextWeek(state));
  assert.equal(state.world.squad.assignment,'b');
  state=loadCareer(JSON.stringify(state));
  startAndFinish(12);
  assert.equal(rotationDecision(state),'a');
  assert(nextWeek(state));
  assert.equal(state.world.squad.assignment,'a');
  assert.equal(state.world.rivals['POL|Rywal testowy'].starts,5);
  assert.match(state.world.news[0].title,/Powołanie/);
  const row={country:'AUT',name:'Zawodnik testowy'};
  assert.deepEqual(careerRival(state,row,130,4,'zakopane'),careerRival(state,row,130,4,'zakopane'));
  state.season=30;
  const replacement=careerRival(state,row,130,4,'zakopane');
  assert.notEqual(replacement.name,row.name);
  assert.equal(replacement.careerProfile.reason,'retirement');
}
console.log('Kariera: forma, zapis relacji, wyniki rywali, rotacja do PK i powrót do PŚ, zmiana pokoleniowa i portal.');
