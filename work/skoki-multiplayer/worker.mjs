import { maxReplayBytes, validReplay } from './replay.mjs';

const roomCode = /^[A-HJ-NP-Z2-9]{6}$/;
const roomAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const playerToken = /^[a-f0-9]{48}$/;
const claimToken = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const turnDuration = 75_000;
const maxPlayers = 8;
const landings = ['Telemark','Lądowanie obunóż','Podparcie','Upadek'];
const text = (value, limit) => typeof value === 'string' ? value.trim().slice(0,limit) : '';
const randomHex = length => Array.from(crypto.getRandomValues(new Uint8Array(length)),byte=>byte.toString(16).padStart(2,'0')).join('');

class RoomError extends Error {
  constructor(status,message) { super(message); this.status=status; }
}
const fail = (status,message) => { throw new RoomError(status,message); };
async function tokenHash(token) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
}
function readProfile(profile) {
  const name=text(profile?.name,28),country=text(profile?.country,3);
  if(!name||!/^[A-Z]{3}$/.test(country)) fail(400,'Wybierz zawodnika z gry.');
  const colors={};
  for(const field of ['suit','legs','helmet','skis']) {
    if(/^#[0-9a-f]{6}$/i.test(profile[field]??'')) colors[field]=profile[field];
  }
  return {name,country,...colors,...(profile.livery==='team27'?{livery:'team27'}:{})};
}
function readHill(value) {
  const id=text(value?.id,100),name=text(value?.name,36);
  const {k,hs,inrun='slope',windFactor,tailwindFactor}=value??{};
  if(!/^[a-z0-9-]+$/.test(id)||!name||!Number.isInteger(k)||k<25||k>230||
    !Number.isInteger(hs)||hs<45||hs>250||hs<=k||!['slope','tower'].includes(inrun)) fail(400,'Wybierz skocznię.');
  const hill={id,name,k,hs,inrun};
  for(const [field,factor] of [['windFactor',windFactor],['tailwindFactor',tailwindFactor]]) {
    if(Number.isFinite(factor)&&factor>=0&&factor<=35) hill[field]=factor;
  }
  return hill;
}
function readResult(value, hill) {
  const {distance,points,landing}=value??{};
  if(!Number.isFinite(distance)||distance<0||distance>hill.hs*1.6||distance*2%1!==0||
    !Number.isFinite(points)||points<0||points>400||!landings.includes(landing)) fail(400,'Nieprawidłowy wynik skoku.');
  return {distance,points:Math.round(points*10)/10,landing};
}
function advance(room, when) {
  room.claim=null;
  room.index++;
  if(room.index===room.order.length) {
    if(room.round===2) {
      room.status='finished';
      room.deadline=null;
      return;
    }
    const first = new Map(room.results.map(row=>[row.player,row.points??-1]));
    room.order=room.order.slice().sort((a,b)=>first.get(a)-first.get(b));
    room.index=0;
    room.round=2;
  }
  room.deadline=when+turnDuration;
}
const currentPlayer = room => room.status==='running' ? room.order[room.index] : null;
const turnNumber = room => room.status==='running' ? (room.round-1)*room.order.length+room.index+1 : null;
function expireTurns(room, now) {
  const count=room.results.length;
  while(room.status==='running'&&now>=room.deadline) {
    room.results.push({turn:turnNumber(room),round:room.round,player:currentPlayer(room),missed:true});
    advance(room,room.deadline);
  }
  return room.results.length!==count;
}
function roomView(room,player,replays=false) {
  return {code:room.code,hill:room.hill,wind:room.wind,host:room.host,you:player.id,status:room.status,
    players:room.players.map(({id,profile})=>({id,profile})),round:room.round,order:room.order,
    index:room.index,current:currentPlayer(room),turn:turnNumber(room),deadline:room.deadline,
    claimed:Boolean(room.claim),replays,results:room.results.map(({replay,...result})=>replay?{...result,hasReplay:true}:result)};
}
function makePlayer(profile,hash) {
  return {id:randomHex(8),hash,profile:readProfile(profile)};
}

export function roomAPI(store,{now=Date.now,origins=[],replays=false}={}) {
  return async request=>{
    const origin=request.headers.get('Origin');
    const headers={'Cache-Control':'no-store','Vary':'Origin'};
    const reply=(value,status=200)=>Response.json(value,{status,headers});
    if(origin) {
      if(!origins.includes(origin)) return reply({error:'Niedozwolony adres gry.'},403);
      headers['Access-Control-Allow-Origin']=origin;
    }
    if(request.method==='OPTIONS') {
      return new Response(null,{status:204,headers:{...headers,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Max-Age':'600'}});
    }
    try {
      const url=new URL(request.url);
      const match=url.pathname.match(/^\/api\/rooms(?:\/([^/]+)(?:\/([^/]+))?)?$/);
      if(!match) fail(404,'Nie ma takiej strony.');
      const [,code,action]=match;
      const isPost=request.method==='POST';
      if(!isPost&&request.method!=='GET') fail(405,'Niedozwolona metoda.');
      let data={};
      const token=request.headers.get('Authorization')?.replace(/^Bearer /,'')??'';
      if(!playerToken.test(token)) fail(401,'Dołącz do pokoju ponownie.');
      const hash=await tokenHash(token);
      if(isPost) {
        const raw=await request.text();
        if(raw.length>(replays&&action==='result'?maxReplayBytes+4096:4096)) fail(413,'Zapis jest za duży.');
        try {data=JSON.parse(raw);} catch {fail(400,'Nieprawidłowe dane pokoju.');}
        if(!data||typeof data!=='object'||Array.isArray(data)) fail(400,'Nieprawidłowe dane pokoju.');
      }
      if(!code&&isPost) {
        const hill=readHill(data.hill),host=makePlayer(data.profile,hash);
        for(let attempt=0;attempt<6;attempt++) {
          const code=Array.from(crypto.getRandomValues(new Uint8Array(6)),byte=>roomAlphabet[byte%roomAlphabet.length]).join('');
          const wind=(crypto.getRandomValues(new Uint8Array(1))[0]/255-.5)*2;
          const room={code,hill,wind,host:host.id,status:'lobby',players:[host],round:1,index:0,
            order:[],results:[],claim:null,deadline:null};
          if(await store.write(room,null)) return reply(roomView(room,host,replays),201);
        }
        fail(503,'Spróbuj utworzyć pokój jeszcze raz.');
      }
      if(!roomCode.test(code??'')) fail(404,'Nie ma takiego pokoju.');
      for(let attempt=0;attempt<7;attempt++) {
        const saved=await store.read(code);
        if(!saved) fail(404,'Nie ma takiego pokoju.');
        const {room,version}=saved, time=now();
        const expired=expireTurns(room,time);
        let player=room.players.find(row=>row.hash===hash);
        if(isPost&&action==='join') {
          if(player) return reply(roomView(room,player,replays));
          if(room.status!=='lobby'||room.players.length>=maxPlayers) fail(409,'Pokój jest pełny albo konkurs już trwa.');
          player=makePlayer(data.profile,hash);
          room.players.push(player);
        } else {
          if(!player) fail(401,'Dołącz do pokoju ponownie.');
          if(!isPost&&action==='replay'&&replays) {
            const turn=Number(url.searchParams.get('turn'));
            const replay=room.results.find(row=>row.turn===turn)?.replay;
            if(!replay) fail(404,'Powtórka tego skoku jest niedostępna.');
            return reply(replay);
          }
          if(!isPost&&!action) {
            if(!expired||await store.write(room,version)) return reply(roomView(room,player,replays));
            continue;
          }
          if(!isPost) fail(405,'Niedozwolona metoda.');
          if(action==='start') {
            if(player.id!==room.host) fail(403,'Konkurs może rozpocząć gospodarz.');
            if(room.status!=='lobby') return reply(roomView(room,player,replays));
            if(room.players.length<2) fail(409,'Poczekaj na drugiego zawodnika.');
            room.status='running';
            room.order=room.players.map(({id})=>id);
            room.deadline=time+turnDuration;
          } else if(action==='claim'||action==='result') {
            if(!claimToken.test(data.claim??'')) fail(400,'Nieprawidłowy zapis podejścia.');
            if(action==='result'&&room.results.some(row=>row.turn===data.turn&&row.player===player.id&&!row.missed)) {
              return reply(roomView(room,player,replays));
            }
            if(currentPlayer(room)!==player.id||turnNumber(room)!==data.turn) fail(409,'Kolej tego zawodnika już minęła.');
            if(action==='claim') {
              if(room.claim===data.claim) return reply(roomView(room,player,replays));
              if(room.claim) fail(409,'Ten skok został już rozpoczęty.');
              room.claim=data.claim;
            } else {
              if(room.claim!==data.claim) fail(409,'Najpierw rozpocznij skok z pokoju.');
              const result=readResult(data.result,room.hill);
              if(replays&&validReplay(data.replay)&&JSON.stringify(data.replay).length<=maxReplayBytes) {
                const {v,s,f,p}=data.replay;
                result.replay={v,s,f,p};
              }
              room.results.push({turn:data.turn,round:room.round,player:player.id,...result});
              advance(room,time);
            }
          } else {
            fail(404,'Nie ma takiej operacji.');
          }
        }
        if(await store.write(room,version)) return reply(roomView(room,player,replays));
      }
      fail(503,'Pokój właśnie się aktualizuje. Spróbuj ponownie.');
    } catch (error) {
      if(error instanceof RoomError) return reply({error:error.message},error.status);
      return reply({error:'Serwer pokoju jest chwilowo niedostępny.'},503);
    }
  };
}

export function githubRooms({GITHUB_REPOSITORY:repository,GITHUB_TOKEN:token},fetcher=fetch) {
  if(!/^[\w.-]+\/[\w.-]+$/.test(repository??'')||!token) throw new Error('Missing GitHub room storage configuration');
  const endpoint=code=>`https://api.github.com/repos/${repository}/contents/rooms/${code}.json`;
  const headers={'Accept':'application/vnd.github+json','Authorization':`Bearer ${token}`,
    'X-GitHub-Api-Version':'2022-11-28','User-Agent':'skoki-2027-multiplayer'};
  return {
    async read(code) {
      const response=await fetcher(endpoint(code),{headers});
      if(response.status===404) return null;
      if(!response.ok) throw new Error('GitHub read failed');
      const {sha,content}=await response.json();
      const bytes=Uint8Array.from(atob(content.replace(/\s/g,'')),char=>char.charCodeAt(0));
      return {room:JSON.parse(new TextDecoder().decode(bytes)),version:sha};
    },
    async write(room,version) {
      const encoded=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(room))));
      const response=await fetcher(endpoint(room.code),{method:'PUT',headers:{...headers,'Content-Type':'application/json'},
        body:JSON.stringify({message:`Aktualizacja pokoju ${room.code}`,content:encoded,...(version?{sha:version}:{})})});
      if(response.status===409||response.status===422) return false;
      if(!response.ok) throw new Error('GitHub write failed');
      return true;
    }
  };
}

export default {
  fetch(request,env) {
    const origins=(env.GAME_ORIGINS??'https://danielwolf91.github.io').split(',').map(origin=>origin.trim());
    try {return roomAPI(githubRooms(env),{origins})(request);}
    catch {return new Response('Multiplayer storage is not configured.',{status:503});}
  }
};
