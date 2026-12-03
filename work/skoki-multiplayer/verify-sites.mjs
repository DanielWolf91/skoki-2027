import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './sites-worker.mjs';
import { packReplay, unpackReplay } from './replay.mjs';

const db = new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('./drizzle/0000_rooms.sql', import.meta.url), 'utf8'));
const env = { DB: { prepare(sql) {
  return { bind(...args) {
    return {
      async first() { return db.prepare(sql).get(...args); },
      async run() { return { success: true, meta: db.prepare(sql).run(...args) }; }
    };
  }};
}}};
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
await call(path + '/claim', 1, claim);
const summary={flightStart:3,outStart:7,takeoffSpeed:25,takeoffAngle:-.18,timing:1};
const baseFrame={x:0,y:0,z:0,yaw:0,v:25,vx:25,vy:0,vz:0,pitch:8};
const replay=packReplay(summary,[
  {...baseFrame,tick:0,state:'inrun'},
  {...baseFrame,tick:3,state:'flight'},
  {...baseFrame,tick:7,state:'outrun'}
]);
assert(replay);
assert.equal(unpackReplay(replay).frames[1].state,'flight');
assert.equal(unpackReplay({...replay,f:[...replay.f].reverse()}),null);
await call(path + '/result', 1, { ...claim, result: { distance: 129, points: 131, landing: 'Telemark' }, replay });
const room=await call(path, 2);
assert.equal(room.results[0].distance,129);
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
console.log('D1: zapis pokoju, kolejka, powtórki pobierane osobno i zgodność ze starszymi wynikami.');
