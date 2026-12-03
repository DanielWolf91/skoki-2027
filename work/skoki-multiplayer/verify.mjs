import assert from 'node:assert/strict';
import {githubRooms,roomAPI} from './worker.mjs';

const origin='https://danielwolf91.github.io';
const repo=new Map();
let collisions=0,waitForConcurrentReads=false;
const waiters=[];
async function github(url,{method,headers,body}) {
  assert.match(url,/\/repos\/owner\/rooms\/contents\/rooms\/(?:\d{4}|[A-HJ-NP-Z2-9]{6})\.json$/);
  assert.equal(headers.Authorization,'Bearer mock-secret');
  if(method!=='PUT') {
    const snapshot=repo.get(url);
    if(waitForConcurrentReads) await new Promise(resolve=>{
      waiters.push(resolve);
      if(waiters.length===2) {
        waitForConcurrentReads=false;
        for(const release of waiters) release();
      }
    });
    return snapshot?Response.json(snapshot):new Response(null,{status:404});
  }
  const data=JSON.parse(body),prior=repo.get(url);
  if(data.sha!==prior?.sha) {
    collisions++;
    return new Response(null,{status:409});
  }
  repo.set(url,{sha:String(Number(prior?.sha??0)+1),content:data.content});
  return Response.json({}, {status:201});
}
let time=100_000;
const handle=roomAPI(githubRooms({GITHUB_REPOSITORY:'owner/rooms',GITHUB_TOKEN:'mock-secret'},github),{now:()=>time,origins:[origin]});
const player=index=>String(index).padStart(48,'0');
const hill={id:'zakopane',name:'Wielka Krokiew',k:125,hs:140,inrun:'slope',windFactor:10.8};
const hosts={name:'Zawodnik gospodarza',country:'POL',livery:'team27',suit:'#345678'};
const guest={name:'Skoczek gościa',country:'NOR',helmet:'#abc345',skis:'#456789'};
async function call(path,who,data,status=200,from=origin) {
  const request=new Request('https://worker.example/api/rooms'+path,{
    method:data===undefined?'GET':'POST',headers:{Origin:from,Authorization:'Bearer '+player(who)},
    ...(data===undefined?{}:{body:JSON.stringify(data)})
  });
  const result=await handle(request);
  const payload=await result.json();
  assert.equal(result.status,status,JSON.stringify(payload));
  assert.equal(result.headers.get('Cache-Control'),'no-store');
  return payload;
}
await call('',1,{hill,profile:hosts},403,'https://unexpected.example');
const first=await call('',1,{hill,profile:hosts},201);
const {code,host}=first;
assert.match(code,/^[0-9]{4}$/);
const room='/'+code;
assert.equal(first.players[0].profile.name,hosts.name);
assert.equal(first.players[0].profile.suit,hosts.suit);
assert(!JSON.stringify(first).includes('hash'));
await call(room+'/start',1,{},409);
await call(room,5,undefined,401);
waitForConcurrentReads=true;
const [second]=await Promise.all([call(room+'/join',2,{profile:guest}),call(room+'/join',3,{profile:{name:'Trzeci',country:'FIN'}})]);
assert(collisions>0,'Concurrent GitHub file updates must retry');
const joinRetry=await call(room+'/join',2,{profile:hosts});
assert.equal(joinRetry.players.length,3);
assert.equal(joinRetry.players.find(row=>row.id===second.you).profile.name,guest.name);
await call(room+'/start',2,{},403);
const started=await call(room+'/start',1,{});
assert.equal(started.current,host);
const claim={turn:started.turn,claim:crypto.randomUUID()};
await call(room+'/claim',2,claim,409);
await call(room+'/result',1,{...claim,result:{distance:132,points:132,landing:'Telemark'}},409);
await call(room+'/claim',1,claim);
await call(room+'/claim',1,claim);
await call(room+'/claim',1,{...claim,claim:crypto.randomUUID()},409);
await call(room+'/result',1,{...claim,result:{distance:132.1,points:132,landing:'Telemark'}},400);
const result={...claim,result:{distance:132.5,points:132,landing:'Telemark'}};
const next=await call(room+'/result',1,result);
assert.equal(next.results.length,1);
assert.deepEqual((await call(room+'/result',1,result)).results,next.results);
await call(room+'/join',4,{profile:guest},409);
time=next.deadline+1;
const afterSkip=await call(room,1);
assert.equal(afterSkip.results[1].missed,true);
assert.equal(afterSkip.turn,3);
time+=75_000;
const secondRound=await call(room,1);
assert.equal(secondRound.round,2);
assert.equal(secondRound.current,next.current);
time+=3*75_000;
const final=await call(room,1);
assert.equal(final.status,'finished');
assert.equal(final.current,null);
assert.equal(final.results.length,6);
assert.equal(final.results.filter(row=>row.missed).length,5);
const stored=JSON.parse(Buffer.from([...repo.values()][0].content,'base64'));
assert.equal(stored.status,'finished');
assert(stored.players.every(row=>row.hash.length===64&&!row.token));
console.log('Pokoje GitHub: równoczesne dołączenie, kolejka, dwie serie, rozłączenie i ponowienie zapisu.');
