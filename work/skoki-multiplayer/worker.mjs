import { maxReplayBytes, validReplay, validLiveFrames } from './replay.mjs';

import { roomCode } from './series.mjs';
const playerToken = /^[a-f0-9]{48}$/;
const claimToken = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const turnDuration = 75_000;
const maxPlayers = 8;
const roomLifetime = 7*24*60*60*1000;
const randomWind = () => (crypto.getRandomValues(new Uint8Array(1))[0]/255-.5)*2;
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
  const {distance,points,landing,stylePoints,takeoffSpeed}=value??{};
  if(!Number.isFinite(distance)||distance<0||distance>hill.hs*1.6||distance*2%1!==0||
    !Number.isFinite(points)||points<0||points>400||!landings.includes(landing)) fail(400,'Nieprawidłowy wynik skoku.');
  return {distance,points:Math.round(points*10)/10,landing,
    ...(Number.isFinite(stylePoints)&&stylePoints>=0&&stylePoints<=60?{stylePoints:Math.round(stylePoints*2)/2}:{}),
    ...(Number.isFinite(takeoffSpeed)&&takeoffSpeed>=0&&takeoffSpeed<=50?{takeoffSpeed:Math.round(takeoffSpeed*1000)/1000}:{})};
}
function configureRoom(room,data) {
  const values=data.hills??[data.hill];
  if(!Array.isArray(values)||values.length<1||values.length>4) fail(400,'Wybierz od jednej do czterech skoczni.');
  const hills=values.map(readHill);
  if(new Set(hills.map(hill=>hill.id)).size!==hills.length) fail(400,'Każdy konkurs musi mieć inną skocznię.');
  if(data.training!==undefined&&typeof data.training!=='boolean') fail(400,'Nieprawidłowa opcja treningu.');
  room.hills=hills;
  room.hill=hills[0];
  room.training=data.training===true;
}
function beginEvent(room, when) {
  room.status='running';
  room.round=room.training?0:1;
  room.index=0;
  room.order=room.players.map(({id})=>id);
  room.deadline=when+turnDuration;
  setTurnWind(room);
}
const currentPlayer = room => room.status==='running' ? room.order[room.index] : null;
const turnNumber = room => room.status==='running' ? room.results.length+1 : null;
const eventIndex = room => room.event??0;
const roomHills = room => room.hills??[room.hill];
const attemptWind=room=>room.turnWind??{wind:room.wind,sideWind:room.sideWind??0};
const currentAttempt = room => ({turn:turnNumber(room),event:eventIndex(room),round:room.round,player:currentPlayer(room),...attemptWind(room)});
function setTurnWind(room) {
  const phase=(room.wind+1)*Math.PI+turnNumber(room)*1.91;
  room.turnWind={
    wind:.65*room.wind+.95*Math.sin(phase),
    sideWind:.65*(room.sideWind??0)+.72*Math.cos(phase)
  };
}
function advance(room, when) {
  room.claim=null;
  delete room.liveFrames;
  delete room.turnWind;
  room.index++;
  if(room.index===room.order.length) {
    if(room.round===2) {
      room.status=eventIndex(room)+1<roomHills(room).length?'between':'finished';
      room.deadline=null;
      return;
    }
    if(room.round===1) {
      const first=new Map(room.results.filter(row=>(row.event??0)===eventIndex(room)&&row.round===1)
        .map(row=>[row.player,row.points??-1]));
      room.order=room.order.slice().sort((a,b)=>first.get(a)-first.get(b));
    }
    room.index=0;
    room.round++;
  }
  room.deadline=when+turnDuration;
  setTurnWind(room);
}
function expireTurns(room, now) {
  const count=room.results.length;
  while(room.status==='running'&&now>=room.deadline) {
    room.results.push({...currentAttempt(room),missed:true});
    advance(room,room.deadline);
  }
  return room.results.length!==count;
}
const expiredRoom=(room,time)=>Number.isFinite(room.updatedAt)&&time-room.updatedAt>=roomLifetime;
function roomView(room,player,replays=false,live=false) {
  return {code:room.code,hill:room.hill,...attemptWind(room),host:room.host,you:player.id,status:room.status,
    hills:roomHills(room),event:eventIndex(room),winds:room.winds??[room.wind],sideWinds:room.sideWinds??[room.sideWind??0],training:!!room.training,
    players:room.players.map(({id,profile})=>({id,profile})),round:room.round,order:room.order,
    index:room.index,current:currentPlayer(room),turn:turnNumber(room),deadline:room.deadline,
    claimed:Boolean(room.claim),replays,live,results:room.results.map(({replay,...result})=>replay?{...result,hasReplay:true}:result)};
}
function makePlayer(profile,hash) {
  return {id:randomHex(8),hash,profile:readProfile(profile)};
}

export function roomAPI(store,{now=Date.now,origins=[],replays=false,live=false}={}) {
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
        const host=makePlayer(data.profile,hash),setup={};
        configureRoom(setup,data);
        const codes=crypto.getRandomValues(new Uint16Array(20));
        for(const candidate of codes) {
          if(candidate>=60_000) continue;
          const code=String(candidate%10_000).padStart(4,'0'),time=now();
          const saved=await store.read(code);
          if(saved&&!expiredRoom(saved.room,time)) continue;
          const wind=randomWind(),sideWind=randomWind();
          const room={...setup,code,id:randomHex(12),wind,winds:[wind],sideWind,sideWinds:[sideWind],event:0,updatedAt:time,host:host.id,status:'lobby',
            players:[host],round:1,index:0,order:[],results:[],claim:null,deadline:null};
          if(await store.write(room,saved?.version??null)) return reply(roomView(room,host,replays,live),201);
        }
        fail(503,'Spróbuj utworzyć pokój jeszcze raz.');
      }
      if(!roomCode.test(code??'')) fail(404,'Nie ma takiego pokoju.');
      for(let attempt=0;attempt<7;attempt++) {
        const saved=await store.read(code);
        if(!saved) fail(404,'Nie ma takiego pokoju.');
        const {room,version}=saved, time=now();
        if(expiredRoom(room,time)) fail(404,'Kod pokoju wygasł.');
        const expired=expireTurns(room,time);
        let recording;
        let player=room.players.find(row=>row.hash===hash);
        if(isPost&&action==='join') {
          if(player) return reply(roomView(room,player,replays,live));
          if(room.status!=='lobby'||room.players.length>=maxPlayers) fail(409,'Pokój jest pełny albo konkurs już trwa.');
          player=makePlayer(data.profile,hash);
          room.players.push(player);
        } else {
          if(!player) fail(401,'Dołącz do pokoju ponownie.');
          if(!isPost&&action==='replay'&&replays) {
            const turn=Number(url.searchParams.get('turn'));
            const row=room.results.find(item=>item.turn===turn);
            const replay=row?.replay??(row?.hasReplay?await store.readReplay(room.id??room.code,turn):null);
            if(!replay) fail(404,'Powtórka tego skoku jest niedostępna.');
            return reply(replay);
          }
          if(!isPost&&action==='live'&&live) {
            const attempt=currentAttempt(room);
            const frames=attempt.turn===Number(url.searchParams.get('turn'))?room.liveFrames??[]:[];
            return reply({...attempt,frames});
          }
          if(!isPost&&!action) {
            if(!expired||await store.write(room,version)) return reply(roomView(room,player,replays,live));
            continue;
          }
          if(!isPost) fail(405,'Niedozwolona metoda.');
          if(action==='settings'||action==='start'||action==='next') {
            if(player.id!==room.host) fail(403,'Tylko gospodarz zarządza pokojem.');
            if(action==='settings') {
              if(room.status!=='lobby') fail(409,'Ustawienia są zablokowane po rozpoczęciu zawodów.');
              configureRoom(room,data);
            } else if(action==='start') {
              if(room.status!=='lobby') return reply(roomView(room,player,replays,live));
              if(room.players.length<2) fail(409,'Poczekaj na drugiego zawodnika.');
              beginEvent(room,time);
            } else {
              if(room.status!=='between'||data.event!==eventIndex(room)) fail(409,'Następny konkurs jeszcze nie jest dostępny.');
              room.event++;
              room.hill=room.hills[room.event];
              room.wind=randomWind();
              room.winds.push(room.wind);
              room.sideWinds??=Array(room.event).fill(0);
              room.sideWind=randomWind();
              room.sideWinds.push(room.sideWind);
              beginEvent(room,time);
            }
          } else if(action==='skip') {
            if(room.results.some(row=>row.turn===data.turn&&row.player===player.id&&row.skipped)) return reply(roomView(room,player,replays,live));
            if(room.round!==0||currentPlayer(room)!==player.id||turnNumber(room)!==data.turn||room.claim) {
              fail(409,'Trening można pominąć przed własnym skokiem.');
            }
            room.results.push({...currentAttempt(room),missed:true,skipped:true});
            advance(room,time);
          } else if(action==='live'&&live) {
            if(currentPlayer(room)!==player.id||turnNumber(room)!==data.turn||
              !room.claim||room.claim!==data.claim) fail(409,'Kolej tego zawodnika już minęła.');
            if(!validLiveFrames(data.frames)) fail(400,'Nieprawidłowe ujęcie skoku.');
            const previous=room.liveFrames??[],last=previous.at(-1)?.[1]??-1;
            const frames=data.frames.filter(row=>row[1]>last);
            if(!frames.length) return reply({ok:true});
            room.liveFrames=[...previous,...frames].slice(-54);
            if(await store.write(room,version)) return reply({ok:true});
            continue;
          } else if(action==='claim'||action==='result') {
            if(!claimToken.test(data.claim??'')) fail(400,'Nieprawidłowy zapis podejścia.');
            if(action==='result'&&room.results.some(row=>row.turn===data.turn&&row.player===player.id&&!row.missed)) {
              return reply(roomView(room,player,replays,live));
            }
            if(currentPlayer(room)!==player.id||turnNumber(room)!==data.turn) fail(409,'Kolej tego zawodnika już minęła.');
            if(action==='claim') {
              if(room.claim===data.claim) return reply(roomView(room,player,replays,live));
              if(room.claim) fail(409,'Ten skok został już rozpoczęty.');
              room.claim=data.claim;
            } else {
              if(room.claim!==data.claim) fail(409,'Najpierw rozpocznij skok z pokoju.');
              const result=readResult(data.result,room.hill);
              if(replays&&validReplay(data.replay)&&JSON.stringify(data.replay).length<=maxReplayBytes) {
                const {v,s,f,p,w,field}=data.replay;
                const clip={v,s,f,p,...(w===undefined?{}:{w}),...(field===1||field===2?{field}:{})};
                if(store.readReplay) {
                  recording={room:room.id??room.code,turn:data.turn,clip};
                  result.hasReplay=true;
                } else result.replay=clip;
              }
              room.results.push({...currentAttempt(room),...result});
              advance(room,time);
            }
          } else {
            fail(404,'Nie ma takiej operacji.');
          }
        }
        room.updatedAt=time;
        if(await store.write(room,version,recording)) return reply(roomView(room,player,replays,live));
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
      const bytes=new TextEncoder().encode(JSON.stringify(room));
      let binary='';
      for(let i=0;i<bytes.length;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
      const encoded=btoa(binary);
      const response=await fetcher(endpoint(room.code),{method:'PUT',headers:{...headers,'Content-Type':'application/json'},
        body:JSON.stringify({message:`Aktualizacja pokoju ${room.code}`,content:encoded,...(version?{sha:version}:{})})});
      if(response.status===409||response.status===422) return false;
      if(!response.ok) throw new Error('GitHub write failed');
      return true;
    }
  };
}

const recordVersionPattern=/^\d+\.\d+\.\d+$/;
function readGlobalRecord(data) {
  const hillId=text(data?.hillId,64),athlete=text(data?.athlete,28),country=text(data?.country,3),version=text(data?.version,20);
  const hs=Number(data?.hs),distance=Number(data?.distance);
  if(!/^[a-z0-9-]+$/.test(hillId)||!athlete||!/^[A-Z]{3}$/.test(country)||!recordVersionPattern.test(version)) {
    fail(400,'Nieprawidłowe dane rekordu.');
  }
  if(!Number.isFinite(hs)||hs<45||hs>260||!Number.isFinite(distance)||distance<20||distance>hs*1.45||distance*2%1!==0) {
    fail(400,'Nieprawidłowa odległość rekordu.');
  }
  return {hillId,distance,athlete,country,version};
}
export function recordsAPI(store,{now=Date.now,origins=[]}={}) {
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
        'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'}});
    }
    try {
      if(request.method==='GET') {
        const saved=await store.read();
        return reply(saved?.board??{updatedAt:null,records:{}});
      }
      if(request.method!=='POST') fail(405,'Niedozwolona metoda.');
      const raw=await request.text();
      if(raw.length>1024) fail(413,'Zapis jest za duży.');
      let data;
      try {data=JSON.parse(raw);} catch {fail(400,'Nieprawidłowe dane rekordu.');}
      const entry=readGlobalRecord(data);
      for(let attempt=0;attempt<5;attempt++) {
        const saved=await store.read();
        const board=saved?.board??{updatedAt:null,records:{}};
        const current=board.records?.[entry.hillId];
        if(current&&Number(current.distance)>=entry.distance) {
          return reply({updated:false,record:current,records:board.records});
        }
        const stamp=new Date(now()).toISOString();
        const nextRecord={distance:entry.distance,athlete:entry.athlete,country:entry.country,version:entry.version,updatedAt:stamp};
        const nextBoard={updatedAt:stamp,records:{...(board.records??{}),[entry.hillId]:nextRecord}};
        if(await store.write(nextBoard,saved?.version??null,entry)) {
          return reply({updated:true,record:nextRecord,records:nextBoard.records},201);
        }
      }
      fail(503,'Tablica rekordów jest zajęta. Spróbuj ponownie.');
    } catch (error) {
      if(error instanceof RoomError) return reply({error:error.message},error.status);
      return reply({error:'Serwer rekordów jest chwilowo niedostępny.'},503);
    }
  };
}
export function githubRecords({GITHUB_RECORDS_REPOSITORY,GITHUB_REPOSITORY,GITHUB_TOKEN:token},fetcher=fetch) {
  const repository=GITHUB_RECORDS_REPOSITORY||GITHUB_REPOSITORY;
  if(!/^[\w.-]+\/[\w.-]+$/.test(repository??'')||!token) throw new Error('Missing GitHub records configuration');
  const endpoint=`https://api.github.com/repos/${repository}/contents/records.json`;
  const headers={'Accept':'application/vnd.github+json','Authorization':`Bearer ${token}`,
    'X-GitHub-Api-Version':'2022-11-28','User-Agent':'skoki-2027-records'};
  return {
    async read() {
      const response=await fetcher(endpoint,{headers});
      if(response.status===404) return null;
      if(!response.ok) throw new Error('GitHub records read failed');
      const {sha,content}=await response.json();
      const bytes=Uint8Array.from(atob(content.replace(/\s/g,'')),char=>char.charCodeAt(0));
      return {board:JSON.parse(new TextDecoder().decode(bytes)),version:sha};
    },
    async write(board,version,entry) {
      const bytes=new TextEncoder().encode(JSON.stringify(board,null,2)+'\n');
      let binary='';
      for(let i=0;i<bytes.length;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
      const encoded=btoa(binary);
      const message=entry?`Rekord skoczni ${entry.hillId}: ${entry.distance} m (${entry.athlete}, v${entry.version})`:'Aktualizacja rekordów skoczni';
      const response=await fetcher(endpoint,{method:'PUT',headers:{...headers,'Content-Type':'application/json'},
        body:JSON.stringify({message,content:encoded,...(version?{sha:version}:{})})});
      if(response.status===409||response.status===422) return false;
      if(!response.ok) throw new Error('GitHub records write failed');
      return true;
    }
  };
}

export default {
  fetch(request,env) {
    const origins=(env.GAME_ORIGINS??'https://danielwolf91.github.io').split(',').map(origin=>origin.trim());
    const pathname=new URL(request.url).pathname;
    if(pathname==='/api/records') {
      try {return recordsAPI(githubRecords(env),{origins})(request);}
      catch {return new Response('Records storage is not configured.',{status:503});}
    }
    try {return roomAPI(githubRooms(env),{origins})(request);}
    catch {return new Response('Multiplayer storage is not configured.',{status:503});}
  }
};
