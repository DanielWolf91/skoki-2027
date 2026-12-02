import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from './sites-worker.mjs';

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
await call(path + '/result', 1, { ...claim, result: { distance: 129, points: 131, landing: 'Telemark' } });
assert.equal((await call(path, 2)).results[0].distance, 129);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM rooms').get().count, 1);
console.log('D1: zapis pokoju, konkurencyjne dołączenia, kolejka i widoczność wyniku.');
