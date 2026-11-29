import assert from 'node:assert/strict';
import {beginAttempt,chapters,escapeHTML,finishAttempt,loadCareer,newCareer,nextWeek,preparation,tourStanding} from './career.mjs';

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
assert(preparation(career,'equip','stable'));
assert(beginAttempt(career,'test',30,'first','balanced'));
assert(!beginAttempt(career,'test',30,'repeated'));
assert(!preparation(career,'coach','club'));
assert.equal(loadCareer(JSON.stringify(career)).pending.item,'balanced');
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
  for(const event of chapter.events) {
    if(event.incident) {
      assert(!beginAttempt(career,'contest',9,'incident-unresolved'));
      assert(preparation(career,'incident','yes'));
      assert(!preparation(career,'incident','yes'));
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
assert.equal(career.history.filter(row=>chapters[row.chapter].events[row.week].tour).length,4);
assert.deepEqual(tourStanding(career.history),{season:6,rounds:4,points:1168,place:1});
assert.equal(tourStanding([{season:1,tourScores:[[1,90]]}]).place,null);
console.log('Kariera: zakup, trening, umiejętności, przygotowanie, ponowienie sezonu, powołania, TCS i mistrzostwa świata.');
