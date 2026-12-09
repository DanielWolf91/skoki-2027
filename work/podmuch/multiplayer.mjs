import { packReplay, unpackReplay, packLiveFrame, unpackLiveFrames } from '../skoki-multiplayer/replay.mjs';

const savedSessionKey='skoki-2027-online-room';
const savedProfileKey='skoki-2027-online-profile';
import { cupStandings, eventComplete, eventStandings, roomCode } from '../skoki-multiplayer/series.mjs';
const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const decimal=new Intl.NumberFormat('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1});
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),byte=>byte.toString(16).padStart(2,'0')).join('');
const profileColors=[['suit','Kombinezon'],['legs','Spodnie'],['helmet','Kask'],['skis','Narty']];

export function setup({showPanel,panel,defaultProfile,countries,hills,activeHill,onJump,onReplay,onPodium,onLiveStart,onLiveFrames,onLiveFinish,onLiveEnd}) {
  const $=id=>document.getElementById(id);
  const isOpen=()=>panel.open&&panel.dataset.kind==='online';
  let api='',room=null,jump=null,timer,clock,busy=false,reading=false,nextClaim=null,watching=false;
  let session=null,shownEvent=null,editingSettings=false;
  let liveView=null,liveTimer,liveSending=false,liveFrames=[],lastLiveTick=-1,lastLiveSend=0,lastLivePhase=null;
  try {session=JSON.parse(localStorage.getItem(savedSessionKey));} catch {}
  const invited=new URL(location.href).searchParams.get('pokoj')?.toUpperCase()??'';
  if(!roomCode.test(session?.code??'')||!/^[a-f0-9]{48}$/.test(session?.token??'')) session=null;
  let savedProfile=null;
  try {savedProfile=JSON.parse(localStorage.getItem(savedProfileKey));} catch {}
  let entryProfile={
    name:typeof savedProfile?.name==='string'?savedProfile.name.trim().slice(0,28):'',
    country:Object.hasOwn(countries,savedProfile?.country)?savedProfile.country:defaultProfile.country,
    ...Object.fromEntries(profileColors.map(([key])=>[key,/^#[0-9a-f]{6}$/i.test(savedProfile?.[key]??'')?savedProfile[key]:defaultProfile[key]]))
  };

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
  function hillOptions(venues,selected) {
    return [['Normalne i mniejsze',hill=>hill.hs<110],['Duże',hill=>hill.hs>=110&&hill.hs<185],['Mamucie',hill=>hill.hs>=185]]
      .map(([group,matches])=>{
        const choices=venues.filter(matches).map(hill=>({value:hill.id,label:`${hill.name} · K${hill.k} / HS${hill.hs}`}));
        return choices.length?`<optgroup label="${group}">${selectOptions(choices,selected)}</optgroup>`:'';
      }).join('');
  }
  function entryScreen(code='') {
    clearTimeout(timer);
    const venues=hills();
    showPanel('Multiplayer',`<fieldset class="online-profile"><legend>Skoczek multiplayer</legend>
      <label for="online-name">Nazwa skoczka</label>
      <input id="online-name" type="text" value="${escape(entryProfile.name)}" maxlength="28" required autocomplete="nickname">
      <label for="online-country">Kraj</label>
      <select id="online-country">${selectOptions(Object.entries(countries).map(([value,label])=>({value,label})),entryProfile.country)}</select>
      <div class="online-profile-colors">${profileColors.map(([key,label])=>
        `<label for="online-color-${key}">${label}<input type="color" id="online-color-${key}" value="${entryProfile[key]}"></label>`).join('')}</div>
      <p class="setting-note">Profil obowiązuje w nowo tworzonych pokojach i tych, do których dołączasz po raz pierwszy.</p>
      </fieldset>
      <div class="settings-row"><label for="online-code">Kod pokoju (4 cyfry)</label><input id="online-code" value="${escape(code)}" maxlength="6" autocomplete="off" autocapitalize="characters">
      <button id="online-join" type="button" class="primary">Dołącz do pokoju</button></div>
      <div class="settings-row"><label for="online-hill">Skocznia</label><select id="online-hill">${hillOptions(venues,activeHill())}</select>
      <button id="online-create" type="button">Utwórz pokój</button></div>
      <p class="setting-note" id="online-message" role="status"></p>`,'online');
    $('online-code').addEventListener('keydown',event=>{if(event.key==='Enter') $('online-join').click();});
    $('online-join').addEventListener('click',()=>enter(false));
    $('online-create').addEventListener('click',()=>enter(true));
    async function enter(create) {
      if(busy) return;
      const code=$('online-code').value.trim().toUpperCase();
      if(!create&&!roomCode.test(code)) {showMessage('Wpisz czterocyfrowy kod pokoju lub wklej stary kod.');return;}
      const name=$('online-name').value.trim();
      const rejoining=!create&&session?.code===code;
      if(!name&&!rejoining) {showMessage('Wpisz nazwę skoczka.');$('online-name').focus();return;}
      const profile={name,country:$('online-country').value,
        ...Object.fromEntries(profileColors.map(([key])=>[key,$('online-color-'+key).value]))};
      const hill=venues.find(hill=>hill.id===$('online-hill').value);
      entryProfile=profile;
      try {localStorage.setItem(savedProfileKey,JSON.stringify(profile));} catch {}
      busy=true;
      showMessage('Łączenie z pokojem…');
      try {
        await loadEndpoint();
        const key=rejoining?session.token:token();
        room=await request(create?'':`/${code}/join`,key,{profile,...(create?{hill}:{})});
        storeSession(session?.code===room.code&&session.token===key?session:{code:room.code,token:key});
        if(isOpen()) roomScreen();
      } catch(error) {showMessage(error.message);}
      finally {busy=false;}
    }
  }
  function roomScreen() {
    shownEvent=null;
    editingSettings=false;
    showPanel('Pokój online',`<div class="settings-row"><label for="online-link">Link do pokoju ${escape(room.code)}</label>
      <input id="online-link" readonly value="${escape(joinLink(room.code))}"><button type="button" id="online-copy">Kopiuj link</button></div>
      <p id="online-copy-message" class="setting-note" role="status"></p>
      <p id="online-phase" role="status"></p><p id="online-turn-time" class="setting-note"></p>
      <div id="online-lobby-options" hidden></div>
      <div id="online-event-picker" class="settings-row" hidden><label for="online-event">Wyniki konkursu</label><select id="online-event"></select></div>
      <table class="competition-table"><thead><tr><th>Zawodnik</th><th id="online-trial-heading" hidden>Trening</th><th>1. seria</th><th>2. seria</th><th>Pkt</th></tr></thead><tbody id="online-standings"></tbody></table>
      <div id="online-cup" hidden><h3>Klasyfikacja minipucharu</h3><table class="competition-table"><thead><tr><th>Zawodnik</th><th>Pkt cyklu</th></tr></thead><tbody id="online-cup-rows"></tbody></table></div>
      <div class="settings-buttons"><button type="button" class="primary" id="online-start" hidden>Rozpocznij konkurs</button>
      <button type="button" class="primary" id="online-podium" hidden>Zobacz podium</button>
      <button type="button" id="online-next" hidden>Następny konkurs</button>
      <button type="button" id="online-watch-live" hidden>Oglądaj na żywo</button>
      <button type="button" class="primary" id="online-jump" hidden>Na belkę</button><button type="button" id="online-skip" hidden>Pomiń trening</button>
      <button type="button" id="online-exit">Wróć do wyboru pokoju</button></div>
      <p id="online-message" class="setting-note" role="status"></p>`,'online');
    bindLobbySettings();
    $('online-event').addEventListener('change',event=>{
      shownEvent=Number(event.target.value);
      paintRoom();
    });
    $('online-next').addEventListener('click',()=>changeRoom('next',{event:room.event}));
    $('online-skip').addEventListener('click',()=>changeRoom('skip',{turn:room.turn}));
    $('online-copy').addEventListener('click',async ()=>{
      const link=$('online-link');
      try {await navigator.clipboard.writeText(link.value);showMessage('Link skopiowany.','online-copy-message');}
      catch {link.select();showMessage('Skopiuj zaznaczony link.','online-copy-message');}
    });
    $('online-exit').addEventListener('click',()=>entryScreen());
    $('online-start').addEventListener('click',()=>changeRoom('start',{}));
    $('online-jump').addEventListener('click',takeTurn);
    $('online-watch-live').addEventListener('click',startLiveView);
    $('online-podium').addEventListener('click',()=>{
      const event=shownEvent??room.event;
      if(!eventComplete(room,event)||busy) return;
      const medallists=eventStandings(room,event).filter(row=>row.competed).slice(0,3);
      if(!medallists.length) return;
      panel.close();
      onPodium(room.hills[event],medallists);
    });
    $('online-standings').addEventListener('click',event=>{
      const button=event.target.closest('button[data-replay-turn]');
      if(button) void watchJump(Number(button.dataset.replayTurn));
    });
    paintRoom();
    schedule();
  }
  function bindLobbySettings() {
    if(room.status!=='lobby'||room.you!==room.host) return;
    const available=new Map([...hills(),...room.hills].map(hill=>[hill.id,hill]));
    const venues=[...available.values()];
    $('online-lobby-options').innerHTML=`<div class="settings-row"><label for="online-format">Format</label>
      <select id="online-format"><option value="1">Jeden konkurs</option><option value="2">Minipuchar · 2 skocznie</option>
      <option value="3">Minipuchar · 3 skocznie</option><option value="4">Minipuchar · 4 skocznie</option></select></div>
      <div id="online-calendar"></div><label><input type="checkbox" id="online-training"> Skok treningowy przed każdym konkursem</label>
      <button type="button" id="online-save-settings">Zapisz ustawienia</button>`;
    $('online-format').value=String(room.hills.length);
    $('online-training').checked=room.training;
    const renderCalendar=()=>{
      const count=Number($('online-format').value);
      const current=[...$('online-calendar').querySelectorAll('select')].map(select=>select.value);
      const picked=new Set();
      $('online-calendar').innerHTML=Array.from({length:count},(_,index)=>{
        const id=current[index]??room.hills[index]?.id??venues.find(hill=>!picked.has(hill.id))?.id;
        picked.add(id);
        return `<div class="settings-row"><label for="online-venue-${index}">${count===1?'Skocznia':`Konkurs ${index+1}`}</label>
          <select id="online-venue-${index}">${hillOptions(venues,id)}</select></div>`;
      }).join('');
    };
    renderCalendar();
    $('online-lobby-options').addEventListener('change',event=>{
      if(event.target.id==='online-format') renderCalendar();
      editingSettings=true;
      paintRoom();
    });
    $('online-save-settings').addEventListener('click',()=>{
      const selected=[...$('online-calendar').querySelectorAll('select')].map(select=>available.get(select.value));
      if(new Set(selected.map(hill=>hill.id)).size!==selected.length) {
        showMessage('Każdy konkurs musi mieć inną skocznię.');
        return;
      }
      void changeRoom('settings',{hills:selected,training:$('online-training').checked});
    });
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
      const event=result.event??0;
      onReplay({...room,hill:room.hills[event],wind:result.wind??room.winds[event]??room.wind,
        sideWind:result.sideWind??room.sideWinds?.[event]??0},profile,result,clip);
      paintReplayTurn();
    } catch(error) {
      if(watching) {watching=false;roomScreen();}
      showMessage(error.message);
    } finally {busy=false;schedule();}
  }
  function watchable() {
    return room?.live&&room.status==='running'&&room.current&&room.current!==room.you;
  }
  function followLive() {
    const profile=room.players.find(player=>player.id===room.current)?.profile;
    if(!profile) {stopLiveView();return;}
    const sameHill=liveView.hill===room.hill.id;
    liveView.turn=room.turn;
    liveView.hill=room.hill.id;
    onLiveStart(room,profile,sameHill);
    void refreshLive(liveView);
  }
  function startLiveView() {
    if(busy||liveView||!watchable()) return;
    liveView={};
    panel.close();
    followLive();
  }
  function stopLiveView() {
    if(!liveView) return;
    liveView=null;
    clearTimeout(liveTimer);
    onLiveEnd();
    roomScreen();
  }
  async function refreshLive(view) {
    const started=performance.now();
    try {
      const current=await request(`/${session.code}/live?turn=${view.turn}`);
      if(liveView!==view) return;
      if(current.turn===view.turn) {
        if(current.frames.length) onLiveFrames(unpackLiveFrames(current.frames));
      } else {
        const [updated]=await Promise.all([request(`/${session.code}`),onLiveFinish()]);
        if(liveView!==view) return;
        room=updated;
        if(!watchable()) {stopLiveView();return;}
        followLive();
        return;
      }
    } catch(error) {
      if(liveView!==view) return;
      if([401,404,405].includes(error.status)) {stopLiveView();showMessage(error.message);return;}
    }
    if(liveView===view) liveTimer=setTimeout(()=>void refreshLive(view),Math.max(120,390-(performance.now()-started)));
  }
  function sendLive(actor,time) {
    if(!jump||!room?.live) return;
    const phaseChanged=actor.state!==lastLivePhase;
    if(phaseChanged||actor.tick-lastLiveTick>=.059) {
      const frame=packLiveFrame(actor);
      if(!frame) return;
      lastLiveTick=actor.tick;
      lastLivePhase=actor.state;
      liveFrames.push(frame);
      if(liveFrames.length>12) liveFrames.shift();
    }
    if(liveSending||time-lastLiveSend<380||!liveFrames.length) return;
    const frames=liveFrames.slice(),sentJump=jump;
    lastLiveSend=time;
    liveSending=true;
    void request(`/${session.code}/live`,session.token,{...jump,frames}).then(()=>{
      if(jump===sentJump) liveFrames=liveFrames.filter(frame=>frame[1]>frames.at(-1)[1]);
    }).catch(()=>{}).finally(()=>{liveSending=false;});
  }
  function paintRoom() {
    if(!isOpen()||!$('online-standings')) return;
    const event=shownEvent??room.event;
    const rows=eventStandings(room,event);
    const lobby=room.status==='lobby';
    const cup=room.hills.length>1;
    $('online-lobby-options').hidden=!lobby||room.you!==room.host;
    $('online-event-picker').hidden=!cup||lobby;
    const eventOptions=selectOptions(room.hills.slice(0,room.event+1).map((hill,index)=>({
      value:index,label:`${index+1}. ${hill.name}`
    })),event);
    if($('online-event').dataset.options!==eventOptions) {
      $('online-event').dataset.options=eventOptions;
      $('online-event').innerHTML=eventOptions;
    }
    $('online-podium').hidden=!eventComplete(room,event)||!rows.some(row=>row.competed);
    $('online-next').hidden=room.status!=='between'||room.you!==room.host;
    $('online-skip').hidden=room.round!==0||!canJump()||room.claimed;
    $('online-trial-heading').hidden=!room.training;
    const renderJump=(jumps,round,name)=>{
      const jump=jumps.find(row=>row.round===round);
      if(!jump||jump.missed) return jump?.skipped?'Pominięty':jump?'DNS':'—';
      const distance=`${decimal.format(jump.distance)} m`;
      return jump.hasReplay?`<button type="button" class="online-replay-link" data-replay-turn="${jump.turn}"
        aria-label="Powtórka: ${escape(name)}, ${round===0?'trening':`seria ${round}`}, ${distance}">${distance}</button>`:distance;
    };
    const table=rows.map(({id,profile,jumps,points})=>`<tr${id===room.you?' class="player"':''}><td><span class="flag" data-flag="${escape(profile.country)}" aria-label="${escape(profile.country)}"></span> ${escape(profile.name)}</td>
      ${room.training?`<td>${renderJump(jumps,0,profile.name)}</td>`:''}<td>${renderJump(jumps,1,profile.name)}</td><td>${renderJump(jumps,2,profile.name)}</td><td>${decimal.format(points)}</td></tr>`).join('');
    if(table!==$('online-standings').dataset.rows) {
      $('online-standings').dataset.rows=table;
      $('online-standings').innerHTML=table;
    }
    const showCup=cup&&!lobby&&(room.event>0||eventComplete(room,0));
    $('online-cup').hidden=!showCup;
    if(showCup) $('online-cup-rows').innerHTML=cupStandings(room).map(row=>
      `<tr${row.id===room.you?' class="player"':''}><td>${row.place?`${row.place}. `:''}${escape(row.profile.name)}</td><td>${row.points}</td></tr>`).join('');
    const start=$('online-start'),button=$('online-jump'),save=$('online-save-settings');
    start.hidden=!lobby||room.host!==room.you;
    start.disabled=room.players.length<2||editingSettings;
    if(save) save.disabled=!editingSettings;
    button.hidden=!canJump();
    $('online-watch-live').hidden=!watchable();
    const current=room.players.find(row=>row.id===room.current)?.profile.name;
    const ahead=room.order.indexOf(room.you)-room.index;
    const series=room.round===0?'Trening':`Seria ${room.round}/2`;
    const phase=lobby?`${room.hills.map(hill=>hill.name).join(' → ')} · ${room.training?'z treningiem':'dwie serie konkursowe'} · ${room.players.length}/8 zawodników`:
      room.status==='finished'?`${cup?'Minipuchar':'Konkurs'} zakończony · ${room.hill.name}`:
      room.status==='between'?`Konkurs zakończony · ${room.hill.name}. Następna skocznia: ${room.hills[room.event+1].name}.`:
      room.current===room.you?`${series} · ${button.hidden?'Skok rozpoczęty':'Twoja kolej'}`:
      `${series} · Skacze teraz: ${current}${ahead>0?` · Przed tobą: ${ahead}`:''}`;
    showMessage(phase,'online-phase');
    updateClock();
  }
  async function changeRoom(action,data) {
    if(busy) return;
    busy=true;
    const button=$(({settings:'online-save-settings',start:'online-start',next:'online-next',skip:'online-skip'})[action]
      ??(watching?'online-replay-jump':'online-jump'));
    button.disabled=true;
    try {
      room=await request(`/${session.code}/${action}`,session.token,data);
      if(action==='claim') {
        jump=data;
        liveFrames=[];
        lastLiveTick=-1;
        lastLivePhase=null;
        lastLiveSend=0;
        nextClaim=null;
        watching=false;
        clearTimeout(timer);
        clearInterval(clock);
        if(panel.open) panel.close();
        const profile=room.players.find(row=>row.id===room.you).profile;
        onJump(room,profile);
      } else {
        if(action==='settings') {editingSettings=false;showMessage('Zapisano ustawienia.');}
        if(action==='next') shownEvent=null;
        paintRoom();
      }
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
        if(session===member&&room===current&&!busy) {
          if(room.event!==updated.event) shownEvent=null;
          room=updated;
        }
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
      return state;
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
  if(roomCode.test(invited)) {void open(invited);updateTimer();}
  return {
    sendLive,stopLiveView,
    finish(result,summary,frames,onStandings) {
      if(!jump) return;
      const replay=room.replays?packReplay(summary,frames):null;
      const {round,event=0,you}=room;
      const attempt=jump;
      storeSession({...session,pending:{...attempt,result,...(replay?{replay}:{})}});
      jump=null;
      const standings=state=>{
        const complete=eventComplete(state,event);
        const rows=eventStandings(state,event).filter(row=>row.competed&&
          (complete||row.jumps.some(jump=>jump.round===round&&!jump.missed)));
        const ranked=rows.map(({id,profile,points,jumps},index)=>{
          const current=jumps.find(jump=>jump.round===round&&!jump.missed);
          const local=id===you&&current?.turn===attempt.turn?result:null;
          return {
            bib:id,name:profile?.name,country:profile?.country,points,distance:current?.distance,
            stylePoints:current?.stylePoints??local?.stylePoints,takeoffSpeed:current?.takeoffSpeed??local?.takeoffSpeed,
            place:1+(index>0&&rows[index-1].points===points?rows.findIndex(row=>row.points===points):index)
          };
        });
        onStandings(ranked,you);
      };
      if(round>0&&onStandings) standings({...room,results:[...room.results,{...result,player:you,round,event,turn:attempt.turn}]});
      void flush().then(state=>{
        if(state&&round>0&&onStandings) standings(state);
      }).catch(()=>{});
    },
    openRoom() {watching=false;void open();updateTimer();}
  };
}
