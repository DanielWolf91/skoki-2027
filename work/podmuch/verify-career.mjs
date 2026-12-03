import assert from 'node:assert/strict';
import {alignedTime,beginAttempt,careerPayout,chapters,escapeHTML,finishAttempt,loadCareer,mountCareer,newCareer,nextWeek,preparation,raceFormat,storageKey,tourStanding} from './career.mjs';
import {loadout,simulateKit} from './career-workshop.mjs';
import {mergeReview,practiceFor} from './career-video.mjs';

const profile={name:'Hanna & <Góral>',country:'FIN',suit:'#aa0044'};
const jump={distance:43.5,timing:.96,lead:12,landing:'Telemark',flight:.08,landingMs:247};
const report={place:1,points:292,unfinished:false};
const make=()=>newCareer(profile,'podhale','technique','test-career');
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
old.owned=['club','balanced'];
old.equipment='balanced';
old.fittings=undefined;
old.pending={kind:'test',seed:8,id:'pending-old',item:'stable',checkpoint:null};
const migrated=loadCareer(JSON.stringify(old));
assert.equal(migrated.version,3);
assert.equal(migrated.finance.at(-1).balance,old.budget);
assert.equal(migrated.finance.length,1);
assert.equal(migrated.equipment,'balanced');
assert.deepEqual(migrated.pending.kit,{skis:'stable',boots:'clubBoots',bindings:'clubBindings',tune:'neutral'});
assert.deepEqual(migrated.owned,['club','balanced','clubBoots','clubBindings']);

const test=make();
assert(preparation(test,'borrow','rass'));
assert.equal(loadout(test).boots,'rass');
assert(!preparation(test,'borrow','rass'));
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
assert.equal(loadout(test).boots,'clubBoots');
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
contest(2,career,out);
assert.match(nextWeek(career),/Brak powołania/);
assert.equal(career.chapter,0);
assert.equal(career.chapterStart,2);
assert.equal(career.season,2);
assert.equal(career.budget,280);

let attempts=2;
for(const [index,chapter] of chapters.entries()) {
  assert.equal(career.chapter,index);
  if([1,3,4].includes(index)) {
    assert(!beginAttempt(career,'contest',9,'staff-unread'));
    assert(preparation(career,'staff'));
    assert(!preparation(career,'staff'));
    assert.equal(career.remaining,3);
  }
  for(const event of chapter.events) {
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
assert.deepEqual(chapters.at(-1).events.map(race=>race.medals),['world','olympic','olympic','flying']);
assert.deepEqual(chapters.at(-1).events.map(race=>raceFormat(chapters.at(-1),race).rounds),[2,2,2,4]);
assert.equal(career.history.filter(row=>row.chapter===5).length,4);
assert.equal(career.history.filter(row=>chapters[row.chapter].events[row.week].tour).length,4);
assert.deepEqual(tourStanding(career.history),{season:6,rounds:4,points:1168,place:1});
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
