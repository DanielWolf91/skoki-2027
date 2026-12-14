import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './sites-worker.mjs';
import { cupStandings,eventStandings } from './series.mjs';
import { packReplay, unpackReplay, packLiveFrame } from './replay.mjs';

const db = new DatabaseSync(':memory:');
for(const file of ['0000_rooms','0001_room_replays']) db.exec(readFileSync(new URL('./drizzle/'+file+'.sql',import.meta.url),'utf8'));
const env = { DB: {
  prepare(sql) {
    return { bind(...args) {
      return {
        async first() { return db.prepare(sql).get(...args); },
        async run() { return { success: true, meta: db.prepare(sql).run(...args) }; }
      };
    }};
  },
  async batch(statements) {
    db.exec('BEGIN');
    try {
      const results=[];
      for(const statement of statements) results.push(await statement.run());
      db.exec('COMMIT');
      return results;
    } catch(error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
}};
const origin = 'https://danielwolf91.github.io';
const base = 'https://rooms.example/api/rooms';
const token = index => index.toString(16).padStart(48, '0');
async function call(path, player, body, status = 200) {
  const request = new Request(base + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { Origin: origin, Authorization: 'Bearer ' + token(player) },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const reply = await worker.fetch(request, env);
  const payload = await reply.json();
  assert.equal(reply.status, status, JSON.stringify(payload));
  assert.equal(reply.headers.get('Access-Control-Allow-Origin'), origin);
  return payload;
}
const hill = { id: 'zakopane', name: 'Wielka Krokiew', k: 125, hs: 140, inrun: 'slope' };
const host = await call('', 1, { hill, profile: { name: 'Gospodarz', country: 'POL' } }, 201);
const path = '/' + host.code;
await Promise.all([
  call(path + '/join', 2, { profile: { name: 'Gość', country: 'NOR' } }),
  call(path + '/join', 3, { profile: { name: 'Drugi gość', country: 'FIN' } })
]);
assert.equal((await call(path, 1)).players.length, 3);
const started = await call(path + '/start', 1, {});
const claim = { turn: started.turn, claim: crypto.randomUUID() };
await call(path + '/claim', 2, claim, 409);
const claimed=await call(path + '/claim', 1, claim);
assert.deepEqual([claimed.wind,claimed.sideWind],[started.wind,started.sideWind]);
const summary={flightStart:3,outStart:7,takeoffSpeed:25,takeoffAngle:-.18,timing:1,variableWind:true,waited:2.4};
const baseFrame={x:0,y:0,z:0,yaw:0,v:25,vx:25,vy:0,vz:0,pitch:8};
const replay=packReplay(summary,[
  {...baseFrame,tick:0,state:'inrun'},
  {...baseFrame,tick:3,state:'flight'},
  {...baseFrame,tick:7,state:'outrun'}
]);
assert(replay);
assert.equal(unpackReplay(replay).frames[1].state,'flight');
assert.equal(unpackReplay(replay).summary.waited,2.4);
assert.equal(unpackReplay(replay).summary.spatialWind,true);
assert.equal(unpackReplay(replay).summary.zonedWind,true);
assert.equal(unpackReplay({...replay,field:1}).summary.zonedWind,undefined);
assert.equal(unpackReplay({...replay,field:1}).summary.spatialWind,true);
assert.equal(unpackReplay({...replay,field:undefined}).summary.spatialWind,undefined);
assert.equal(unpackReplay({...replay,w:11}),null);
assert.equal(unpackReplay({...replay,f:[...replay.f].reverse()}),null);
assert.equal(started.live,true);
assert(Number.isFinite(started.sideWind));
const livePath=path+'/live';
const frames=[
  packLiveFrame({...baseFrame,tick:2.9,state:'inrun'}),
  packLiveFrame({...baseFrame,tick:3.1,flightStart:3,state:'flight'})
];
await call(livePath,2,{...claim,frames},409);
await call(livePath,1,{...claim,frames:frames.toReversed()},400);
await call(livePath,1,{...claim,frames});
await call(livePath,1,{...claim,frames});
const live=await call(livePath+'?turn=1',2);
assert.deepEqual(live.frames,frames);
assert.equal(live.player,host.you);
assert.deepEqual([live.wind,live.sideWind],[started.wind,started.sideWind]);
assert.equal(live.claim,undefined);
await call(livePath+'?turn=1',4,undefined,401);
await call(path + '/result', 1, { ...claim, result: { distance: 129, points: 131, landing: 'Telemark' }, replay });
const room=await call(path, 2);
assert.deepEqual((await call(livePath+'?turn=1',2)).frames,[]);
await call(livePath,1,{...claim,frames},409);
assert.equal(room.results[0].distance,129);
assert.deepEqual([room.results[0].wind,room.results[0].sideWind],[started.wind,started.sideWind]);
assert.notDeepEqual([room.wind,room.sideWind],[started.wind,started.sideWind]);
assert.equal(room.results[0].hasReplay,true);
assert.equal(room.results[0].replay,undefined);
assert.deepEqual(await call(path+'/replay?turn=1',2),replay);
await call(path+'/replay?turn=1',4,undefined,401);
await call(path+'/replay?turn=2',2,undefined,404);
const nextPlayer=room.current===room.you?2:3;
const nextClaim={turn:room.turn,claim:crypto.randomUUID()};
await call(path+'/claim',nextPlayer,nextClaim);
const withInvalidClip=await call(path+'/result',nextPlayer,{
  ...nextClaim,result:{distance:126,points:128,landing:'Telemark'},replay:{v:1,s:[],f:[]}
});
assert.equal(withInvalidClip.results[1].distance,126);
assert.equal(withInvalidClip.results[1].hasReplay,undefined);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM rooms').get().count,1);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM room_replays').get().count,1);
console.log('D1: zapis pokoju, kolejka, powtórki pobierane osobno i zgodność ze starszymi wynikami.');

const secondHill={id:'planica',name:'Planica',k:200,hs:240,inrun:'tower'};
const hills=[hill,secondHill,
  {id:'lahti',name:'Lahti',k:90,hs:100,inrun:'tower'},
  {id:'willingen',name:'Willingen',k:130,hs:147,inrun:'slope'}];
const cup=await call('',1,{hill,profile:{name:'Gospodarz',country:'POL'}},201);
assert.match(cup.code,/^[0-9]{4}$/);
const cupPath='/'+cup.code;
const participant=await call(cupPath+'/join',2,{profile:{name:'Gość',country:'NOR'}});
await call(cupPath+'/settings',2,{hills,training:true},403);
await call(cupPath+'/settings',1,{hills:[hill,hill],training:true},400);
await call(cupPath+'/settings',1,{hills,training:true});
let state=await call(cupPath+'/start',1,{});
await call(cupPath+'/settings',1,{hills:[hill]},409);
assert.equal(state.round,0);
const completed=[];
for(let event=0;event<hills.length;event++){
  const expectedHill=hills[event];
  assert.equal(state.hill.id,expectedHill.id);
  const skip={turn:state.turn};
  state=await call(cupPath+'/skip',1,skip);
  await call(cupPath+'/skip',1,skip);
  for(let turn=0;turn<5;turn++) {
    const player=state.current===cup.you?1:2;
    const attempt={turn:state.turn,claim:crypto.randomUUID()};
    await call(cupPath+'/claim',player,attempt);
    const points=state.round===0?390:player===event%2+1?150:140;
    state=await call(cupPath+'/result',player,{...attempt,replay,result:{distance:125,points,landing:'Telemark'}});
  }
  completed.push(state.results.at(-1).turn);
  assert.equal(state.status,event<hills.length-1?'between':'finished');
  const standings=eventStandings(state,event);
  assert.equal(standings[0].id,event%2===0?cup.you:participant.you);
  assert.equal(standings[0].points,300);
  if(event<hills.length-1) {
    await call(cupPath+'/next',2,{event},403);
    state=await call(cupPath+'/next',1,{event});
    await call(cupPath+'/next',1,{event},409);
  }
}
assert.deepEqual(cupStandings(state).map(row=>[row.points,row.place]),[[360,1],[360,1]]);
for(const turn of completed) assert.deepEqual(await call(cupPath+'/replay?turn='+turn,1),replay);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM room_replays').get().count,21);
db.prepare("INSERT INTO rooms (code,state,version) VALUES ('ABCDEF',?,1)").run(JSON.stringify({
  code:'ABCDEF',hill,wind:0,host:'existing-host',status:'lobby',players:[{id:'existing-host',profile:{name:'Zawodnik',country:'POL'}}],order:[],results:[],index:0,round:1
}));
assert.equal((await call('/ABCDEF/join',3,{profile:{name:'Starszy link',country:'SLO'}})).code,'ABCDEF');
console.log('Minipuchar: czterocyfrowy kod, zmiana skoczni, pominięcie treningu, punkty cyklu i archiwum czterech konkursów.');
