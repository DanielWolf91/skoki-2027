import assert from 'node:assert/strict';
import {clearView,finishReaction,planFinish} from './finish-zone.mjs';

const actor={x:0,y:-.09,z:1.72,gaitAmount:1,state:'result',exitAge:15,distance:126,landing:'Telemark'};
const scene={k:120,still:false,level:3,time:15,directed:true,aspect:1.5,quality:2,country:'POL',
  rows:[],rivals:[1,2,3,4],coach:{name:'Trener'}};
const venue={x:0,y:0,z:0,prop:1};
for(const prop of [.79,1,1.24]){
  const a={...actor,z:actor.z*prop};
  const v={...venue,prop};
  let previous=0;
  for(let level=0;level<=5;level++){
    const run={...scene,level,rivals:level?scene.rivals:[]};
    const zone=planFinish(v,a,run);
    const all=[...zone.staff,...zone.skiers];
    assert.ok(all.length>=previous&&all.length<=50);
    assert.ok(all.every(o=>Math.abs(o.x)>.7&&o.z<10.7*prop));
    assert.equal(zone.shot.name,'gate');
    clearView(zone,zone.shot.plannedEye,zone.shot.plannedAim,a);
    assert.equal(zone.staff[0].action,'highfive');
    assert.equal(zone.greeting,1);
    const low=planFinish(v,a,{...run,quality:0,directed:false});
    assert.ok(low.staff.length+low.skiers.length<all.length);
    assert.equal(low.shot,null);
    previous=all.length;
  }
  const guest={...actor,x:3.79*prop,z:5.68*prop};
  const stopped={...guest,atPress:true,gaitAmount:0};
  for(const time of [30,600]){
    const zone=planFinish(v,stopped,{...scene,pressSpot:guest,time,aspect:.52,level:1,quality:0});
    assert.equal(zone.shot.name,'press');
    assert.ok(Math.abs(zone.shot.plannedEye[0]-guest.x)<1);
    clearView(zone,zone.shot.plannedEye,zone.shot.plannedAim,stopped);
    assert.ok(zone.staff.some(p=>p.role==='reporter'&&p.action==='interview'));
  }
  assert.equal(planFinish(v,stopped,{...scene,pressSpot:guest,manualView:true}).shot,null);
  const press=planFinish(v,guest,{...scene,time:1,interview:true,level:1,quality:0});
  assert.equal(press.shot.name,'press');
  clearView(press,press.shot.plannedEye,press.shot.plannedAim,guest);
  assert.ok(press.staff.some(p=>p.action==='interview'));
  assert.ok(press.staff.some(p=>p.action==='film'));
}
const fall=planFinish(venue,{...actor,landing:'Upadek'},{...scene,record:true});
assert.equal(fall.staff[0].action,'concern');
assert.equal(fall.greeting,0);
assert.equal(finishReaction({...actor,distance:110},scene),'poor');
assert.equal(finishReaction(actor,scene),'good');
assert.equal(finishReaction(actor,{...scene,won:true}),'victory');
assert.equal(finishReaction(actor,{...scene,record:true}),'record');
const leader=planFinish(venue,actor,scene).skiers[0];
assert.equal(leader.action,'nervous');
const change=planFinish(venue,actor,{...scene,takesLead:true});
assert.equal(change.reaction,'lead');
assert.ok(change.skiers[0].y<leader.y);
assert.equal(change.skiers[0].action,'greet');
const ceremony=planFinish(venue,{...actor,tick:6.5},{...scene,ceremony:true});
assert.equal(ceremony.shot.name,'photographers');
assert.ok(ceremony.staff.some(p=>p.action==='flash'));
const still=planFinish(venue,actor,{...scene,ceremony:true,still:true,directed:false});
assert.ok(!still.shot&&!still.greeting&&!still.staff.some(p=>p.action==='flash'));
console.log('Strefa wyników: skala obiektu, bramka, reakcje, zmiana lidera, wywiad i ceremonia.');
