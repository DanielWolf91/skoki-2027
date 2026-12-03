import { packReplay, unpackReplay } from '../skoki-multiplayer/replay.mjs';

const savedSessionKey='skoki-2027-online-room';
const codePattern=/^[A-HJ-NP-Z2-9]{6}$/;
const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const decimal=new Intl.NumberFormat('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1});
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),byte=>byte.toString(16).padStart(2,'0')).join('');

function roomStandings(room) {
  const rows=room.players.map(player=>{
    const jumps=room.results.filter(row=>row.player===player.id);
    const competed=jumps.some(row=>!row.missed);
    const points=Math.round(jumps.reduce((sum,row)=>sum+(row.points??0),0)*10)/10;
    return {...player,jumps,points,competed};
  });
  if(room.status==='lobby') return rows;
  rows.sort((a,b)=>Number(b.competed)-Number(a.competed)||b.points-a.points);
  for(const [index,row] of rows.entries()) {
    const previous=rows[index-1];
    const tied=row.competed&&previous?.competed&&row.points===previous.points;
    row.place=row.competed?(tied?previous.place:index+1):null;
  }
  return rows;
}

export function setup({showPanel,panel,profiles,hills,activeHill,onJump,onReplay,onPodium}) {
  const $=id=>document.getElementById(id);
  const isOpen=()=>panel.open&&panel.dataset.kind==='online';
  let api='',room=null,jump=null,timer,clock,busy=false,reading=false,nextClaim=null,watching=false;
  let session=null;
  try {session=JSON.parse(localStorage.getItem(savedSessionKey));} catch {}
  const invited=new URL(location.href).searchParams.get('pokoj')?.toUpperCase()??'';
  if(!codePattern.test(session?.code??'')||!/^[a-f0-9]{48}$/.test(session?.token??'')) session=null;

  function storeSession(value) {
    session=value;
    try {
      if(value) localStorage.setItem(savedSessionKey,JSON.stringify(value));
      else localStorage.removeItem(savedSessionKey);
    } catch {}
  }
  async function loadEndpoint() {
    if(api) return;
    try {
      const response=await fetch(new URL('multiplayer-config.json',location.href),{cache:'no-store'});
      const config=await response.json();
      if(typeof config.api!=='string'||!config.api) throw new Error();
      const url=new URL(config.api,location.href);
      if(!['https:','http:'].includes(url.protocol)) throw new Error();
      api=url.href.replace(/\/$/,'');
    } catch {
      throw new Error('Pokoje online będą dostępne po uruchomieniu serwera gry.');
    }
  }
  async function request(path='',key=session.token,data) {
    const response=await fetch(api+path,{
      ...(data===undefined?{}:{method:'POST',body:JSON.stringify(data)}),
      headers:{'Authorization':`Bearer ${key}`,...(data===undefined?{}:{'Content-Type':'application/json'})},
      signal:AbortSignal.timeout(8000)
    });
    let payload;
    try {payload=await response.json();} catch {}
    if(!response.ok||!payload) throw Object.assign(new Error(payload?.error||'Serwer pokoju jest chwilowo niedostępny.'),{status:response.status});
    return payload;
  }
  function showMessage(message,id='online-message') {
    const node=$(id);
    if(isOpen()&&node&&node.textContent!==message) node.textContent=message;
  }
  function joinLink(code) {
    const url=new URL(location.href);
    url.searchParams.set('pokoj',code);
    return url.href;
  }
  function selectOptions(items,selected) {
    return items.map(({value,label})=>`<option value="${escape(value)}"${value===selected?' selected':''}>${escape(label)}</option>`).join('');
  }
  function entryScreen(code='') {
    clearTimeout(timer);
    const athletes=profiles(),venues=hills();
    showPanel('Multiplayer',`<div class="settings-row"><label for="online-profile">Twój zawodnik</label>
      <select id="online-profile">${selectOptions(athletes.map(({name,country},value)=>({value,label:`${name} · ${country}`})),0)}</select></div>
      <div class="settings-row"><label for="online-code">Kod pokoju</label><input id="online-code" value="${escape(code)}" maxlength="6" autocomplete="off" autocapitalize="characters">
      <button id="online-join" type="button" class="primary">Dołącz do pokoju</button></div>
      <div class="settings-row"><label for="online-hill">Skocznia</label><select id="online-hill">${selectOptions(venues.map(hill=>({value:hill.id,label:hill.name})),activeHill())}</select>
      <button id="online-create" type="button">Utwórz pokój</button></div>
      <p class="setting-note" id="online-message" role="status"></p>`,'online');
    const selected=()=>athletes[Number($('online-profile').value)];
    $('online-code').addEventListener('keydown',event=>{if(event.key==='Enter') $('online-join').click();});
    $('online-join').addEventListener('click',()=>enter(false));
    $('online-create').addEventListener('click',()=>enter(true));
    async function enter(create) {
      if(busy) return;
      const code=$('online-code').value.trim().toUpperCase();
      if(!create&&!codePattern.test(code)) {showMessage('Wpisz sześcioznakowy kod pokoju.');return;}
      const profile=selected(),hill=venues.find(hill=>hill.id===$('online-hill').value);
      busy=true;
      showMessage('Łączenie z pokojem…');
      try {
        await loadEndpoint();
        const key=!create&&session?.code===code?session.token:token();
        room=await request(create?'':`/${code}/join`,key,{profile,...(create?{hill}:{})});
        storeSession(session?.code===room.code?session:{code:room.code,token:key});
        if(isOpen()) roomScreen();
      } catch(error) {showMessage(error.message);}
      finally {busy=false;}
    }
  }
  function roomScreen() {
    showPanel('Pokój online',`<div class="settings-row"><label for="online-link">Link do pokoju ${escape(room.code)}</label>
      <input id="online-link" readonly value="${escape(joinLink(room.code))}"><button type="button" id="online-copy">Kopiuj link</button></div>
      <p id="online-copy-message" class="setting-note" role="status"></p>
      <p id="online-phase" role="status"></p><p id="online-turn-time" class="setting-note"></p>
      <table class="competition-table"><thead><tr><th>Zawodnik</th><th>1. seria</th><th>2. seria</th><th>Pkt</th></tr></thead><tbody id="online-standings"></tbody></table>
      <div class="settings-buttons"><button type="button" class="primary" id="online-start" hidden>Rozpocznij konkurs</button>
      <button type="button" class="primary" id="online-podium" hidden>Zobacz podium</button>
      <button type="button" class="primary" id="online-jump" hidden>Na belkę</button><button type="button" id="online-exit">Wróć do wyboru pokoju</button></div>
      <p id="online-message" class="setting-note" role="status"></p>`,'online');
    $('online-copy').addEventListener('click',async ()=>{
      const link=$('online-link');
      try {await navigator.clipboard.writeText(link.value);showMessage('Link skopiowany.','online-copy-message');}
      catch {link.select();showMessage('Skopiuj zaznaczony link.','online-copy-message');}
    });
    $('online-exit').addEventListener('click',()=>entryScreen());
    $('online-start').addEventListener('click',()=>changeRoom('start',{}));
    $('online-jump').addEventListener('click',takeTurn);
    $('online-podium').addEventListener('click',()=>{
      if(room.status!=='finished'||busy) return;
      const medallists=roomStandings(room).filter(row=>row.competed).slice(0,3);
      if(!medallists.length) return;
      panel.close();
      onPodium(room.hill,medallists);
    });
    $('online-standings').addEventListener('click',event=>{
      const button=event.target.closest('button[data-replay-turn]');
      if(button) void watchJump(Number(button.dataset.replayTurn));
    });
    paintRoom();
    schedule();
  }
  function updateClock() {
    if(!isOpen()||!room||!$('online-turn-time')) return;
    const remaining=room.deadline?Math.max(0,Math.ceil((room.deadline-Date.now())/1000)):0;
    $('online-turn-time').textContent=room.deadline?`Czas na skok · ${remaining} s`:'';
  }
  const canJump=()=>room?.current===room?.you&&Boolean(room?.current)&&
    (!room.claimed||nextClaim?.turn===room.turn);

  function paintReplayTurn() {
    if(!watching) return;
    const available=canJump();
    const status=$('online-replay-turn');
    let message='';
    if(available) message='Twoja kolej';
    else if(room.status==='running') {
      const current=room.players.find(row=>row.id===room.current)?.profile.name;
      if(current) message=`Skacze teraz: ${current}`;
    }
    if(status.textContent!==message) status.textContent=message;
    $('online-replay-jump').hidden=!available;
  }

  function takeTurn() {
    if(busy||!canJump()) return;
    if(nextClaim?.turn!==room.turn) nextClaim={turn:room.turn,claim:crypto.randomUUID()};
    void changeRoom('claim',nextClaim);
  }
  async function watchJump(turn) {
    if(busy) return;
    const result=room.results.find(row=>row.turn===turn&&row.hasReplay);
    const profile=room.players.find(player=>player.id===result?.player)?.profile;
    if(!profile) return;
    busy=true;
    showMessage('Pobieranie powtórki…');
    try {
      const clip=unpackReplay(await request(`/${session.code}/replay?turn=${turn}`));
      if(!clip) throw new Error('Zapis powtórki jest nieczytelny.');
      if(!isOpen()||!$('online-standings')) return;
      watching=true;
      panel.close();
      onReplay(room,profile,result,clip);
      paintReplayTurn();
    } catch(error) {
      if(watching) {watching=false;roomScreen();}
      showMessage(error.message);
    } finally {busy=false;schedule();}
  }
  function paintRoom() {
    if(!isOpen()||!$('online-standings')) return;
    const rows=roomStandings(room);
    $('online-podium').hidden=room.status!=='finished'||!rows.some(row=>row.competed);
    const renderJump=(rows,round,name)=>{
      const jump=rows.find(row=>row.round===round);
      if(!jump||jump.missed) return jump?'DNS':'—';
      const distance=`${decimal.format(jump.distance)} m`;
      return jump.hasReplay?`<button type="button" class="online-replay-link" data-replay-turn="${jump.turn}"
        aria-label="Powtórka: ${escape(name)}, seria ${round}, ${distance}">${distance}</button>`:distance;
    };
    const table=rows.map(({id,profile,jumps,points})=>`<tr${id===room.you?' class="player"':''}><td><span class="flag" data-flag="${escape(profile.country)}" aria-label="${escape(profile.country)}"></span> ${escape(profile.name)}</td>
      <td>${renderJump(jumps,1,profile.name)}</td><td>${renderJump(jumps,2,profile.name)}</td><td>${decimal.format(points)}</td></tr>`).join('');
    if(table!==$('online-standings').dataset.rows) {
      $('online-standings').dataset.rows=table;
      $('online-standings').innerHTML=table;
    }
    const start=$('online-start'),button=$('online-jump');
    start.hidden=room.status!=='lobby'||room.host!==room.you;
    start.disabled=room.players.length<2;
    button.hidden=!canJump();
    const current=room.players.find(row=>row.id===room.current)?.profile.name;
    const ahead=room.order.indexOf(room.you)-room.index;
    const phase=room.status==='lobby'?`${room.hill.name} · ${room.players.length}/8 zawodników`:
      room.status==='finished'?`Konkurs zakończony · ${room.hill.name}`:
      room.current===room.you?`Seria ${room.round}/2 · ${button.hidden?'Skok rozpoczęty':'Twoja kolej'}`:
      `Seria ${room.round}/2 · Skacze teraz: ${current}${ahead>0?` · Przed tobą: ${ahead}`:''}`;
    showMessage(phase,'online-phase');
    updateClock();
  }
  async function changeRoom(action,data) {
    if(busy) return;
    busy=true;
    const button=$(action==='start'?'online-start':watching?'online-replay-jump':'online-jump');
    button.disabled=true;
    try {
      room=await request(`/${session.code}/${action}`,session.token,data);
      if(action==='claim') {
        jump=data;
        nextClaim=null;
        watching=false;
        clearTimeout(timer);
        clearInterval(clock);
        if(panel.open) panel.close();
        onJump(room,room.players.find(row=>row.id===room.you).profile);
      } else paintRoom();
    } catch(error) {
      if(error.status===409) nextClaim=null;
      if(watching) $('online-replay-turn').textContent=error.message;
      else showMessage(error.message);
    } finally {
      busy=false;
      button.disabled=false;
      paintRoom();
    }
  }
  const readingRoom=()=>watching||(isOpen()&&Boolean($('online-standings')));
  function schedule() {
    clearTimeout(timer);
    if(readingRoom()&&room?.status!=='finished') timer=setTimeout(refresh,3000);
  }
  async function refresh() {
    if(!readingRoom()) return;
    if(busy||reading) {schedule();return;}
    reading=true;
    const current=room,member=session;
    try {
      if(member.pending) await flush();
      else {
        const updated=await request(`/${member.code}`,member.token);
        if(session===member&&room===current&&!busy) room=updated;
      }
      paintRoom();
      paintReplayTurn();
      if(!session.pending) showMessage('');
    } catch(error) {showMessage(error.message);}
    finally {reading=false;schedule();}
  }
  let sending=null;
  function flush() {
    if(sending) return sending;
    const snapshot=session,pending=snapshot.pending;
    if(!pending) return;
    sending=request(`/${snapshot.code}/result`,snapshot.token,pending).then(state=>{
      if(session===snapshot) {room=state;storeSession({code:snapshot.code,token:snapshot.token});}
    }).catch(error=>{
      if(session===snapshot&&[400,409].includes(error.status)) storeSession({code:snapshot.code,token:snapshot.token});
      throw error;
    }).finally(()=>{sending=null;});
    return sending;
  }
  async function open(preferred='') {
    if(busy) return;
    if(session&&(!preferred||preferred===session.code)) {
      if(room?.code===session.code) {roomScreen();void refresh();return;}
      busy=true;
      try {
        await loadEndpoint();
        if(session.pending) await flush();
        else room=await request(`/${session.code}`);
        roomScreen();
      } catch(error) {entryScreen(preferred||session.code);showMessage(error.message);}
      finally {busy=false;}
    } else entryScreen(preferred);
  }
  panel.addEventListener('close',()=>{if(!watching){clearTimeout(timer);clearInterval(clock);}});
  $('online-replay-jump').addEventListener('click',takeTurn);
  const updateTimer=()=>{
    clearInterval(clock);
    clock=setInterval(updateClock,1000);
  };
  document.getElementById('menu-online').addEventListener('click',()=>{void open();updateTimer();});
  if(codePattern.test(invited)) {void open(invited);updateTimer();}
  return {
    finish(result,summary,frames) {
      if(!jump) return;
      const replay=room.replays?packReplay(summary,frames):null;
      storeSession({...session,pending:{...jump,result,...(replay?{replay}:{})}});
      jump=null;
      void flush().catch(()=>{});
    },
    openRoom() {watching=false;void open();updateTimer();}
  };
}
