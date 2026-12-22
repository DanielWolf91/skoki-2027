const paths=window.SkokiAssets;
const byId=id=>document.getElementById(id);
const splash=byId('launch');
const retry=byId('launch-retry');
const game=document.querySelector('main.game');
const facts=[
  'Styl V spopularyzował pod koniec lat 80. szwedzki skoczek Jan Boklöv.',
  'W skokach pięciu sędziów ocenia styl. Do wyniku liczą się trzy środkowe noty.',
  'Pierwszy Turniej Czterech Skoczni rozegrano na przełomie 1952 i 1953 roku.',
  'Wielka Krokiew w Zakopanem przyjęła pierwszych zawodników w 1925 roku.',
  'W 1994 roku w Planicy Toni Nieminen jako pierwszy ustał skok na 200 metrów.'
];
byId('launch-fact').textContent=facts[Math.floor(Math.random()*facts.length)];
game.inert=true;
function blockKeys(event) {
  if(game.inert&&event.target!==retry)event.stopImmediatePropagation();
}
window.addEventListener('keydown',blockKeys,true);
retry.onclick=()=>location.reload();
function progress(title,value) {
  byId('launch-task').textContent=title;
  byId('launch-progress').value=value;
  byId('launch-value').textContent=value+'%';
}
function fail(error) {
  console.error(error);
  byId('launch-task').textContent='Nie udało się uruchomić gry';
  byId('launch-fact').textContent='Sprawdź połączenie z internetem i ponów ładowanie.';
  retry.hidden=false;
}
function include(url,style=false) {
  return new Promise((resolve,reject)=>{
    const el=document.createElement(style?'link':'script');
    if(style){el.rel='stylesheet';el.href=url;}
    else el.src=url;
    el.onload=resolve;
    el.onerror=()=>{el.remove();reject(new Error(url));};
    document.head.append(el);
  });
}
async function download(url) {
  const response=await fetch(url);
  if(!response.ok)throw new Error(url+' '+response.status);
  return response.arrayBuffer();
}
let worker,serial=0,idle;
const requests=new Map();
async function unpack(url) {
  const bytes=await download(url);
  if(!window.Worker&&window.DecompressionStream) {
    return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
  }
  clearTimeout(idle);
  if(!worker) {
    worker=new Worker(paths.worker);
    worker.onmessage=({data})=>{
      const {resolve,reject}=requests.get(data.id);
      requests.delete(data.id);
      if(data.error)reject(new Error(data.error));
      else resolve(data.buffer);
      if(!requests.size)idle=setTimeout(()=>{worker.terminate();worker=null;},8000);
    };
    worker.onerror=event=>{
      for(const task of requests.values())task.reject(new Error(event.message));
      requests.clear();
      worker.terminate();
      worker=null;
    };
  }
  return new Promise((resolve,reject)=>{
    const id=++serial;
    requests.set(id,{resolve,reject});
    worker.postMessage({id,bytes},[bytes]);
  });
}
async function installCache() {
  if(!navigator.serviceWorker)return;
  try {
    await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
    if(!navigator.serviceWorker.controller)await navigator.serviceWorker.ready;
  } catch(error) {console.warn('Pamięć podręczna',error);}
}
function armModes(mountCareer,mountMultiplayer) {
  const career=byId('menu-career'),reset=byId('menu-career-reset'),online=byId('menu-online');
  career.hidden=false;
  try {
    if(localStorage.getItem('podmuch-career-v1')) {
      career.textContent='Wznów karierę';
      reset.hidden=false;
    }
  } catch {}
  function onDemand(buttons,load,mount) {
    async function open(event) {
      const button=event?.currentTarget||buttons[0];
      const label=button.textContent.replace(/ · Ponów$/, '');
      buttons.forEach(el=>el.disabled=true);
      button.textContent='Wczytywanie…';
      try {
        await load();
        button.textContent=label;
        mount();
        buttons.forEach(el=>el.removeEventListener('click',open));
        buttons.forEach(el=>el.disabled=false);
        if(event&&!byId('panel').open&&!byId('intro').hidden)button.click();
      } catch(error) {
        console.warn(error);
        button.textContent=label+' · Ponów';
        buttons.forEach(el=>el.disabled=false);
      }
    }
    buttons.forEach(el=>el.addEventListener('click',open));
    return open;
  }
  onDemand([career,reset],()=>Promise.all([include(paths.careerCSS,true),include(paths.career)]),mountCareer);
  const connect=onDemand([online],()=>include(paths.multiplayer),mountMultiplayer);
  if(new URL(location.href).searchParams.has('pokoj'))window.addEventListener('skoki-ready',()=>connect(),{once:true});
}
let music;
function soundtrack() {
  return music??=download(paths.music).catch(()=>{music=null;return null;});
}
function finish() {
  progress('Gotowe',100);
  game.inert=false;
  window.dispatchEvent(new Event('skoki-ready'));
  window.removeEventListener('keydown',blockKeys,true);
  splash.classList.add('done');
  setTimeout(()=>splash.remove(),380);
  if(!navigator.connection?.saveData) setTimeout(soundtrack,250);
}
window.SkokiBoot={unpack,progress,armModes,finish,soundtrack,fail};
async function launch() {
  progress('Przygotowanie gry',3);
  await Promise.race([installCache(),new Promise(resolve=>setTimeout(resolve,450))]);
  for(const [key,value] of Object.entries({...window.SkokiData,...paths.images}))window['Podmuch'+key]=value;
  let done=0;
  const jobs={...paths.models,SurfaceTiles:paths.surface[0],VenueTiles:paths.venue[0]};
  const total=Object.keys(jobs).length;
  window.SkokiBoot.resources=Promise.all([include(paths.renderer),...Object.entries(jobs).map(async([name,path])=>{
    window['Podmuch'+name]=await unpack(path);
    progress(++done<5?'Sprzęt i tekstury':'Model skoczka',3+Math.round(done/total*72));
  })]).then(()=>progress('Przygotowanie skoczni',78));
  // Observe failures even when a network error prevents the main game from mounting.
  window.SkokiBoot.resources.catch(fail);
  await include(paths.game);
  if(!window.SkokiBoot.started)throw new Error('Błąd inicjalizacji');
}
launch().catch(fail);
