const localHills={
  'career-small':{id:'career-small',name:'Klubowa · Podhale',k:35,hs:45,inrun:'slope'},
  'career-medium':{id:'career-medium',name:'Średnia Krokiew · Zakopane',k:65,hs:70,inrun:'slope'},
  'career-iron':{id:'career-iron',name:'Szczyrk · Skalite',k:70,hs:77,inrun:'slope'},
  'career-stams':{id:'career-stams',name:'Stams',k:105,hs:115,inrun:'slope'},
  'career-falun':{id:'career-falun',name:'Falun · Lugnet',k:90,hs:100,inrun:'tower'}
};
const event=(title,hill,options={})=>({title,hill,...options});
export const chapters=[
  {name:'Młodzik',goal:'Ukończ oba starty, w tym jeden w najlepszej ósemce.',top:8,required:1,count:12,final:8,level:'easy',club:true,events:[
    event('Konkurs klubowy','career-small'),event('ORLEN Cup · Zakopane','career-medium',{source:'pzn',edition:'18–20 grudnia 2026'})
  ]},
  {name:'Junior',goal:'Zajmij przynajmniej raz miejsce w najlepszej ósemce.',top:8,required:1,count:16,final:12,level:'easy',club:true,events:[
    event('ORLEN Cup · Zakopane','career-medium',{source:'pzn'}),event('Ogólnopolska Olimpiada Młodzieży','career-iron',{source:'pzn',edition:'22–28 lutego 2027',incident:'camp'})
  ]},
  {name:'FIS Cup',goal:'Zdobądź co najmniej jedno miejsce w najlepszej dziesiątce.',top:10,required:1,count:24,qualify:18,final:14,level:'easy',events:[
    event('Debiut w FIS Cup','career-iron'),event('FIS Cup · wyjazd','career-stams',{incident:'weather'})
  ]},
  {name:'Puchar Kontynentalny',goal:'Dwa razy ukończ konkurs w najlepszej piętnastce, aby wejść do selekcji kadry.',top:15,required:2,count:26,qualify:22,final:16,level:'easy',events:[
    event('Puchar Kontynentalny · Stams','career-stams',{source:'fis'}),event('Puchar Kontynentalny · Bischofshofen','bischofshofen',{source:'fis'}),event('Puchar Kontynentalny · Oberstdorf','oberstdorf',{source:'fis',incident:'camp'})
  ]},
  {name:'Puchar Świata',goal:'Dwa wyniki w najlepszej dwudziestce dają nominację na mistrzostwa świata.',top:20,required:2,count:50,qualify:40,final:30,level:'medium',events:[
    event('Puchar Świata · Lillehammer','lillehammer',{source:'fis',incident:'support'}),
    ...['oberstdorf','garmisch','innsbruck','bischofshofen'].map((hill,index)=>event('Turniej Czterech Skoczni',hill,{
      source:'fis',ko:true,tour:index+1,edition:['29 grudnia 2026','1 stycznia 2027','3 stycznia 2027','6 stycznia 2027'][index]
    })),
    event('Puchar Świata · Zakopane','zakopane',{source:'fis'})
  ]},
  {name:'Mistrzostwa świata',goal:'Wygraj indywidualny konkurs na skoczni normalnej.',top:1,required:1,count:44,qualify:36,final:30,level:'medium',events:[
    event('Mistrzostwa świata · Falun','career-falun',{source:'falun',edition:'28 lutego 2027'})
  ]}
];
const sources={
  pzn:['Kalendarz PZN 2026/27','https://www.test.pzn.pl/uploaded_files/1794938406_kalendarz-pzn-skn-zima-2026-2027-z-dn-17112026.pdf'],
  fis:['Kalendarz FIS 2026/27','https://www.fis-ski.com/DB/ski-jumping/calendar-results.html?sectorcode=JP&seasoncode=2027'],
  falun:['Program FIS · Falun 2027','https://www.fis-ski.com/DB/general/results.html?raceid=7930&sectorcode=JP']
};
const clubs={podhale:{name:'KS Podhale',color:'#a52636'},beskidy:{name:'KS Beskidy',color:'#158180'}};
const drills={takeoff:'Rytm progu',flight:'Kontrola wiatru',landing:'Pewny telemark',test:'Test zestawu'};
const coaches={
  club:{name:'Marta Łącka',role:'Trenerka klubowa',fee:0,drill:'landing',note:'Ćwiczenie telemarku i regeneracja +26%.'},
  technique:{name:'Piotr Wysocki',role:'Technika wybicia',fee:140,drill:'takeoff',note:'Specjalistyczny trening progu. Regeneracja +20%.'},
  flight:{name:'Ewa Wilk',role:'Analiza lotu',fee:180,drill:'flight',note:'Specjalistyczny trening przy bocznym wietrze. Regeneracja +20%.'}
};
const gear={
  club:{name:'Zestaw klubowy',price:0,control:0,launch:0,color:'#efaa34',description:'Neutralna reakcja na wiatr i standardowe odbicie.'},
  stable:{name:'Narty Turnia S',price:360,control:.13,launch:0,color:'#5ddeca',description:'O 13% mniejsze wychylenie wywołane podmuchami.'},
  impulse:{name:'Narty Próg R',price:440,control:0,launch:.04,color:'#ed5a52',description:'Do +4% impulsu z dobrze trafionego wybicia. Standardowa reakcja na podmuchy.'},
  balanced:{name:'Zestaw Północ C',price:690,control:.075,launch:.022,color:'#7ec4ff',description:'O 7,5% mniejsze wychylenie od wiatru i do +2,2% impulsu przy dobrym wybiciu.'}
};
const skills={
  rytm:{name:'Rytm progu',branch:'Wybicie',metric:'takeoff',target:1,cost:1,effect:'Pokazuje dokładny błąd wybicia także po zbyt wczesnym ruchu.'},
  odbicie:{name:'Czyste odbicie',branch:'Wybicie',metric:'takeoff',target:3,cost:2,needs:'rytm',effect:'Dodaje do 2% impulsu przy dobrym wybiciu.'},
  analiza:{name:'Czytanie wiatru',branch:'Lot',metric:'flight',target:1,cost:1,effect:'Odprawa porównuje stabilność lotu z poprzednią próbą.'},
  pozycja:{name:'Stabilna sylwetka',branch:'Lot',metric:'flight',target:3,cost:2,needs:'analiza',effect:'Zmniejsza wychylenie od podmuchów o 5%.'},
  telemark:{name:'Rytm telemarku',branch:'Lądowanie',metric:'landing',target:1,cost:1,effect:'Odprawa pokazuje zapas czasu przy lądowaniu.'},
  balans:{name:'Kontrola odjazdu',branch:'Lądowanie',metric:'landing',target:3,cost:2,needs:'telemark',effect:'Po poprawnym telemarku odzyskujesz 5% gotowości.'},
  serwis:{name:'Oko serwisanta',branch:'Przygotowanie',metric:'test',target:1,cost:1,effect:'Każdy zakup sprzętu kosztuje o 10% mniej.'},
  regeneracja:{name:'Plan regeneracji',branch:'Przygotowanie',metric:'test',target:2,cost:2,needs:'serwis',effect:'Przerwa regeneracyjna odzyskuje dodatkowe 8% gotowości.'}
};
const incidents={
  camp:{name:'Zaproszenie na zgrupowanie',description:'Klub może zorganizować dodatkowy skok treningowy na skoczni następnego startu.',yes:'Jedź na obóz · 120 zł',no:'Trenuj w klubie',fee:120},
  weather:{name:'Jury przesuwa konkurs',description:'Silny wiatr opóźnił start. Dodatkowy czas możesz przeznaczyć na regenerację.',yes:'Wykorzystaj przerwę · +15%',no:'Zachowaj plan',fee:0},
  support:{name:'Oferta wsparcia klubu',description:'Klub pokryje część kosztów wyjazdu po udanym awansie do kadry.',yes:'Przyjmij wsparcie · +240 zł',no:'Jedź samodzielnie',fee:0}
};
export const storageKey='podmuch-career-v1';
const version=1;
const clone=value=>JSON.parse(JSON.stringify(value));
const has=(obj,key)=>Object.hasOwn(obj,key);
const current=state=>chapters[state.chapter].events[state.week];
const isInteger=(v,low,high)=>Number.isInteger(v)&&v>=low&&v<=high;
const kinds=['contest',...Object.keys(drills)];
const emptyStats=()=>Object.fromEntries(Object.keys(drills).map(id=>[id,0]));
const cleanName=value=>typeof value==='string'?value.trim().slice(0,28):'';
export function newCareer(profile,club,coach,id) {
  if(!has(clubs,club)||!has(coaches,coach)||!cleanName(profile.name)) return null;
  return {version,id,profile:{...profile,livery:null,name:cleanName(profile.name),country:'POL',suit:clubs[club].color},club,coach,
    chapter:0,week:0,season:1,chapterStart:0,budget:650-coaches[coach].fee,xp:0,readiness:88,stats:emptyStats(),
    owned:['club'],equipment:'club',skills:[],remaining:2,incident:null,history:[],report:null,pending:null};
}
export function loadCareer(serialized) {
  try {
    const s=JSON.parse(serialized);
    if(!s||s.version!==version||typeof s.id!=='string'||!cleanName(s.profile?.name)||!has(clubs,s.club)||
      !has(coaches,s.coach)||!isInteger(s.chapter,0,chapters.length-1)||!isInteger(s.week,0,chapters[s.chapter].events.length-1)||
      !isInteger(s.season,1,1e6)||!isInteger(s.budget,0,1e9)||!isInteger(s.xp,0,1e9)||!isInteger(s.readiness,0,100)||
      !isInteger(s.remaining,0,3)||!Array.isArray(s.owned)||!s.owned.every(id=>has(gear,id))||!s.owned.includes(s.equipment)||
      !Array.isArray(s.skills)||!s.skills.every(id=>has(skills,id))||!Object.keys(drills).every(key=>isInteger(s.stats?.[key],0,1e9))||
      !Array.isArray(s.history)||!isInteger(s.chapterStart,0,s.history.length)) return null;
    if(s.pending) {
      const {kind,seed,id,item,checkpoint}=s.pending;
      if(!kinds.includes(kind)||!isInteger(seed,0,0x7fffffff)||typeof id!=='string'||!has(gear,item)) return null;
      if(checkpoint&&(!['first','final'].includes(checkpoint.next)||!Array.isArray(checkpoint.jumps)||
        !Array.isArray(checkpoint.events?.[0]?.entry)||!Array.isArray(checkpoint.events[0].bibNumbers)||
        !Array.isArray(checkpoint.roster)||!Array.isArray(checkpoint.history))) return null;
    }
    return s;
  } catch {return null;}
}
const nextReadiness=(value,delta)=>Math.max(0,Math.min(100,value+delta));
const purchasedPrice=(s,id)=>Math.round(gear[id].price*(s.skills.includes('serwis')?.9:1));
const skillStatus=(s,id)=>{
  const node=skills[id];
  if(s.skills.includes(id)) return 'Odblokowane';
  if(node.needs&&!s.skills.includes(node.needs)) return 'Wymaga „'+skills[node.needs].name+'”';
  if(s.stats[node.metric]<node.target) return 'Wymaga ukończonych ćwiczeń '+s.stats[node.metric]+'/'+node.target;
  if(s.xp<node.cost) return 'Potrzeba '+node.cost+' pkt umiejętności';
  return null;
};
const hasDrill=(s,id)=>id==='test'||id===coaches[s.coach].drill||s.skills.includes(({takeoff:'rytm',flight:'analiza',landing:'telemark'})[id]);
const chapterHits=s=>s.history.slice(s.chapterStart).filter(item=>item.chapter===s.chapter&&item.place&&item.place<=chapters[s.chapter].top).length;
const rewardFor=place=>place===1?190:place&&place<=8?145:place?100:65;

export function preparation(s,command,id) {
  if(s.pending) return false;
  if(command==='coach'&&has(coaches,id)&&id!==s.coach&&s.budget>=coaches[id].fee) {
    s.coach=id;
    s.budget-=coaches[id].fee;
    return true;
  }
  if(command==='buy'&&has(gear,id)&&!s.owned.includes(id)&&s.budget>=purchasedPrice(s,id)) {
    s.budget-=purchasedPrice(s,id);
    s.owned.push(id);
    return true;
  }
  if(command==='equip'&&s.owned.includes(id)&&s.equipment!==id) {
    s.equipment=id;
    return true;
  }
  if(command==='unlock'&&has(skills,id)&&!skillStatus(s,id)) {
    s.skills.push(id);
    s.xp-=skills[id].cost;
    return true;
  }
  if(command==='rest'&&s.remaining>0) {
    s.remaining--;
    s.readiness=nextReadiness(s.readiness,(s.coach==='club'?26:20)+(s.skills.includes('regeneracja')?8:0));
    return true;
  }
  if(command==='incident'&&incidents[current(s).incident]&&s.incident===null&&['yes','no'].includes(id)) {
    const type=current(s).incident;
    if(id==='yes') {
      if(s.budget<incidents[type].fee) return false;
      if(type==='camp') {s.budget-=120;s.remaining=Math.min(3,s.remaining+1);}
      if(type==='weather') s.readiness=nextReadiness(s.readiness,15);
      if(type==='support') s.budget+=240;
    }
    s.incident=id;
    return true;
  }
  return false;
}
export function beginAttempt(s,kind,seed,id,item=s.equipment) {
  if(s.pending) return false;
  if(kind==='contest') {
    if(s.report?.contest||current(s).incident&&s.incident===null) return false;
  } else if(!has(drills,kind)||!hasDrill(s,kind)||s.remaining<1||s.report?.contest) {
    return false;
  }
  if(!has(gear,item)||item!==s.equipment&&kind!=='test') return false;
  s.pending={kind,seed,id,item,checkpoint:null};
  return true;
}
export function finishAttempt(s,id,jump,contest) {
  if(s.pending?.id!==id) return false;
  const {kind,item}=s.pending;
  if(kind==='contest'&&!contest) return false;
  const previous=s.report?.jump;
  const report={jump,kind,item,previousFlight:previous?.flight??null};
  if(kind==='contest') {
    const {place,points,unfinished,scores}=contest;
    const entry={chapter:s.chapter,season:s.season,week:s.week,place,points,unfinished};
    if(current(s).tour&&Array.isArray(scores)) entry.tourScores=scores;
    s.history.push(entry);
    report.contest=entry;
    report.reward=rewardFor(place);
    report.earned=place?2:1;
    s.budget+=report.reward;
    s.xp+=report.earned;
    s.readiness=nextReadiness(s.readiness,-22+(s.skills.includes('balans')&&jump.landing==='Telemark'?5:0));
  } else {
    const met=({takeoff:jump.timing>=.82,flight:jump.flight<=.14&&jump.landing!=='Upadek',landing:jump.landing==='Telemark',test:jump.landing!=='Upadek'})[kind];
    // A sound all-round trial can fulfil the first practice milestone in multiple disciplines.
    const baseline=kind==='test'?{takeoff:jump.timing>=.82,flight:jump.flight<=.14&&jump.landing!=='Upadek',landing:jump.landing==='Telemark'}:{};
    s.remaining--;
    s.readiness=nextReadiness(s.readiness,-9);
    if(met) {
      s.stats[kind]++;
      report.earned=s.stats[kind]<=3?1:0;
      s.xp+=report.earned;
    }
    for(const [key,fulfilled] of Object.entries(baseline)) if(fulfilled&&s.stats[key]===0) s.stats[key]=1;
    report.met=met;
  }
  s.report=report;
  s.pending=null;
  return true;
}
export function nextWeek(s) {
  if(!s.report?.contest||s.pending) return false;
  const chapter=chapters[s.chapter];
  const last=s.week===chapter.events.length-1;
  const qualifies=chapterHits(s)>=chapter.required;
  let transition='';
  if(!last) {
    s.week++;
  } else if(s.chapter<chapters.length-1) {
    if(qualifies) {
      s.chapter++;
      transition='Awans · '+chapters[s.chapter].name;
    } else {
      transition='Brak powołania. Możesz spróbować ponownie w kolejnym sezonie.';
    }
    s.season++;
    s.week=0;
    s.chapterStart=s.history.length;
  } else {
    s.chapter--;
    s.season++;
    s.week=0;
    s.chapterStart=s.history.length;
    transition=qualifies?'Tytuł zdobyty. Rozpoczynasz kolejny sezon Pucharu Świata.':'Kolejna szansa po ponownej selekcji w Pucharze Świata.';
  }
  s.report=null;
  s.remaining=2;
  s.incident=null;
  s.readiness=nextReadiness(s.readiness,22);
  return transition||true;
}
export const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const money=value=>value.toLocaleString('pl-PL')+' zł';
const number=(value,digits=1)=>value.toLocaleString('pl-PL',{minimumFractionDigits:digits,maximumFractionDigits:digits});
const medal=s=>s.history.some(entry=>entry.chapter===chapters.length-1&&entry.place===1);
const pageNames={plan:'Plan',calendar:'Kalendarz',skills:'Rozwój',gear:'Sprzęt',coach:'Trener',history:'Historia'};
const card=(body,selected=false)=>`<article class="career-card${selected?' career-selected':''}">${body}</article>`;
const action=(label,command,id='',{disabled=false,primary=false}={})=>`<button type="button" data-command="${command}" data-value="${id}" ${disabled?'disabled':''} ${primary?'data-primary':''}>${label}</button>`;
const sourceLink=id=>id?`<a href="${sources[id][1]}" target="_blank" rel="noopener">${sources[id][0]}</a>`:'';
export function tourStanding(history) {
  const lastTour=history.findLast(item=>item.tourScores);
  if(!lastTour) return null;
  const rounds=history.filter(item=>item.season===lastTour.season&&item.tourScores);
  const totals=new Map();
  for(const round of rounds) {
    for(const [bib,points] of round.tourScores) totals.set(bib,(totals.get(bib)??0)+Math.round(points*10));
  }
  const total=totals.get(0);
  return {season:lastTour.season,rounds:rounds.length,points:(total??0)/10,
    place:total===undefined?null:[...totals.values()].filter(points=>points>total).length+1};
}
function jumpReport(s) {
  if(!s.report) return '';
  const {jump,contest,kind,reward,earned,met,previousFlight}=s.report;
  const label=contest?(contest.place?`${contest.place}. miejsce`:contest.unfinished?'Brak awansu':'Bez miejsca'):met?'Cel ćwiczenia osiągnięty':'Cel ćwiczenia do powtórzenia';
  const early=s.skills.includes('rytm')&&jump.lead>25?` · ${jump.lead} ms przed krawędzią`:'';
  const comparison=s.skills.includes('analiza')&&previousFlight!==null?` · poprzednio ${number(previousFlight,2)}`:'';
  const landing=s.skills.includes('telemark')&&jump.landingMs!==null?` · reakcja ${jump.landingMs} ms przed kontaktem`:'';
  const advice=jump.lead===null?'Spróbuj wybić się przy końcu progu.':jump.timing<.82?
    (jump.lead<0?`Wybicie ${-jump.lead} ms po krawędzi. Naciśnij przycisk wcześniej.`:'Przesuń ruch bliżej krawędzi progu.') :
    jump.landing==='Upadek'?'Otwórz sylwetkę przed kontaktem z zeskokiem.':jump.flight>.14?'Utrzymuj sylwetkę bliżej środka wskaźnika lotu.':'Powtórz rytm z tej próby przy kolejnej zmianie warunków.';
  return card(`<span class="career-kicker">Odprawa · ${contest?'Konkurs':drills[kind]}</span><h4>${label}</h4>
    <p><strong class="career-metric">${number(jump.distance)} m</strong> · ${escapeHTML(jump.landing)}${landing} · wybicie ${number(jump.timing*100,0)}%${early}</p>
    ${contest?.place?`<p>${number(contest.points)} pkt w konkursie</p>`:''}
    ${s.skills.includes('analiza')?`<p>Średni błąd lotu ${number(jump.flight,2)}${comparison}</p>`:''}
    <p>${advice}</p>
    ${reward||earned?`<p class="career-metric">${reward?'+'+money(reward):''}${reward&&earned?' · ':''}${earned?'+'+earned+' pkt umiejętności':''}</p>`:''}`);
}
function planView(s,hillName) {
  const chapter=chapters[s.chapter],race=current(s),incident=incidents[race.incident];
  const report=s.report?.contest;
  const pending=s.pending;
  const waiting=incident&&s.incident===null;
  const weekAction=report?action('Następny tydzień','next','',{primary:true}):
    pending?action('Wznów '+(pending.kind==='contest'?'konkurs':'trening'),'resume','',{primary:true}):
    waiting?'':action('Na belkę konkursu','jump','contest',{primary:true});
  const training=Object.keys(drills).filter(id=>hasDrill(s,id)).map(id=>action(drills[id],'jump',id));
  const format=race.ko?'Kwalifikacje do 50 · 1. seria w parach KO':chapter.qualify?`Kwalifikacje do ${chapter.qualify} · dwie serie`:'Dwie serie konkursowe';
  return `<div class="career-board">
    ${card(`<span class="career-kicker">Następny start</span><h3>${race.title}</h3><p>${hillName(race.hill)} · ${format}</p>
      <p>${chapter.goal} Wyniki spełniające cel: ${Math.min(chapterHits(s),chapter.required)}/${chapter.required}.</p>
      <div class="career-actions">${weekAction}</div>
      ${waiting?`<div class="career-card"><h4>${incident.name}</h4><p>${incident.description}</p><div class="career-actions">
        ${action(incident.yes,'incident','yes',{disabled:s.budget<incident.fee,primary:true})}${action(incident.no,'incident','no')}
      </div></div>`:''}
      ${s.incident?`<p>Wydarzenie rozstrzygnięte · ${s.incident==='yes'?incident.yes:incident.no}</p>`:''}`)}
    ${jumpReport(s)||card(`<span class="career-kicker">Plan przygotowań</span><h3>Bloki do dyspozycji · ${s.remaining}</h3>
      <p>${coaches[s.coach].name} · ${gear[s.equipment].name}</p>
      <progress max="100" value="${s.readiness}" aria-label="Gotowość"></progress><p>Gotowość ${s.readiness}% · wpływa na odporność na podmuchy.</p>
      ${!pending&&s.remaining?`<div class="career-actions">${training.join('')}${action('Regeneracja','rest')}</div>`:''}`)}
    ${s.report&&!report&&!pending&&s.remaining?`<div class="career-card"><h3>Przygotowania</h3><p>Pozostałe bloki: ${s.remaining}</p><div class="career-actions">${training.join('')}${action('Regeneracja','rest')}</div></div>`:''}
  </div>`;
}
function calendarView(s,hillName) {
  const chapter=chapters[s.chapter];
  return `<h3 class="career-section">Sezon ${s.season} · ${chapter.name}</h3><div class="career-board">
    ${card(`<h4>Plan startów</h4><ol class="career-list">${chapter.events.map((e,i)=>`<li${i===s.week?' data-good':''}><strong>${e.title}</strong>${e.tour?` · etap ${e.tour}/4`:''}<br>${hillName(e.hill)} · ${i<s.week?'Rozegrano':i===s.week?'Obecny tydzień':'Nadchodzący'}${e.source?` · ${sourceLink(e.source)}`:''}${e.edition?`<br>Data edycji 2026/27 · ${e.edition}`:''}</li>`).join('')}</ol>`)}
    ${card(`<h4>Szczeble kariery</h4><ol class="career-list">${chapters.map((c,i)=>`<li${i===s.chapter?' data-good':''}>${c.name} · ${i===s.chapter?'Obecny etap':i<s.chapter||s.history.some(entry=>entry.chapter===i)?'Osiągnięty':'Do zdobycia'}</li>`).join('')}</ol>`)}
  </div><p class="career-sources">Skrócone sezony męskiej kariery. Obiekty i imprezy są inspirowane kalendarzami PZN i FIS. Daty, liczebność i progi awansu dostosowano do gry.</p>`;
}
function skillView(s) {
  const groups={};
  for(const entry of Object.entries(skills)) (groups[entry[1].branch]??=[]).push(entry);
  return `<h3 class="career-section">Drzewko umiejętności · ${s.xp} pkt</h3><div class="career-split">${Object.entries(groups).map(([branch,nodes])=>card(
    `<h4>${branch}</h4><ol class="career-list">${nodes.map(([id,node])=>`<li><strong>${node.name}</strong>
    <p>${node.effect}</p><p>Ćwiczenie „${drills[node.metric]}” · ${Math.min(s.stats[node.metric],node.target)}/${node.target} · ${node.cost} pkt</p>
    ${node.needs?`<p>Po „${skills[node.needs].name}”</p>`:''}
    ${skillStatus(s,id)?`<p${s.skills.includes(id)?' data-good':''}>${skillStatus(s,id)}</p>`:action('Odblokuj','unlock',id,{disabled:!!s.pending})}</li>`).join('')}</ol>`)).join('')}</div>`;
}
function gearView(s) {
  const equipped=gear[s.equipment];
  return `<h3 class="career-section">Sprzęt · ${money(s.budget)}</h3><p class="career-note">Założony zestaw: <strong>${equipped.name}</strong>. Na treningu zmierz różnicę przy tym samym wietrze.</p>
    <div class="career-split">${Object.entries(gear).map(([id,item])=>{
      const owned=s.owned.includes(id),active=s.equipment===id,price=purchasedPrice(s,id);
      return card(`<h4>${item.name}</h4><p>${item.description}</p>
        ${!active?`<p>Względem założonego: stabilizacja ${number((item.control-equipped.control)*100)} p.p., impuls ${number((item.launch-equipped.launch)*100)} p.p.</p>`:''}
        <div class="career-actions">${active?'<span class="career-metric">Założony</span>':owned?action('Załóż','equip',id,{disabled:!!s.pending}):
          action('Kup · '+money(price),'buy',id,{disabled:!!s.pending||s.budget<price})}
          ${action('Przetestuj','test',id,{disabled:!!s.pending||!s.remaining||!!s.report?.contest})}</div>`,active);
    }).join('')}</div>`;
}
function coachView(s) {
  return `<h3 class="career-section">Trener · ${money(s.budget)}</h3><p class="career-note">Koszt zmiany jest jednorazowy. Dotychczasowe umiejętności zostają w zapisie.</p>
    <div class="career-split">${Object.entries(coaches).map(([id,coach])=>card(
    `<span class="career-kicker">${coach.role}</span><h4>${coach.name}</h4><p>${coach.note}</p>
    ${s.coach===id?'<p class="career-metric">Obecny trener</p>':action(coach.fee?'Zatrudnij · '+money(coach.fee):'Wybierz bez opłat','coach',id,{disabled:!!s.pending||s.budget<coach.fee})}`,s.coach===id)).join('')}</div>`;
}
function historyView(s) {
  const recent=s.history.slice(-100).reverse();
  const tcs=tourStanding(s.history);
  return `<h3 class="career-section">Historia startów${medal(s)?' · 🥇 Mistrz świata':''}</h3>
    ${card(`${tcs?`<p>Turniej Czterech Skoczni · sezon ${tcs.season} · ${tcs.rounds}/4 etapów · ${tcs.place?`${tcs.place}. miejsce · ${number(tcs.points)} pkt`:'Bez klasyfikacji'}</p>`:''}
    ${recent.length?`<ol class="career-list career-history">${recent.map(row=>{
      const title=chapters[row.chapter]?.events[row.week]?.title??'Konkurs';
      return `<li><strong>${title}</strong> · sezon ${row.season} · ${row.place?`${row.place}. miejsce · ${number(row.points)} pkt`:'Brak awansu'}</li>`;
    }).join('')}</ol>`:'<p>Tu pojawią się wyniki rozegranych konkursów.</p>'}`)}`;
}

export function mountCareer({openPanel,closePanel,readProfile,findHill,startAttempt,button,panel,body,focusMenu}) {
  let raw=null,state=null,page='plan',notice='',inAttempt=false;
  const hillFor=id=>localHills[id]??findHill(id);
  const hillName=id=>escapeHTML(hillFor(id).name)+' · HS'+hillFor(id).hs;
  const refresh=()=>{
    try {raw=localStorage.getItem(storageKey);}
    catch {raw=null;notice='Zapis w przeglądarce jest obecnie niedostępny.';}
    state=loadCareer(raw);
    button.textContent=state?'Wznów karierę':'Kariera';
  };
  const store=(update)=>{
    const next=state?clone(state):null;
    const result=update(next);
    if(!result) return false;
    const value=typeof result==='object'?result:next;
    try {
      if(localStorage.getItem(storageKey)!==raw) {
        refresh();
        notice='Kariera zmieniła się w innej karcie. Wczytano najnowszy zapis.';
        return false;
      }
      const encoded=JSON.stringify(value);
      localStorage.setItem(storageKey,encoded);
      raw=encoded;
      state=value;
    } catch {
      notice='Nie udało się zapisać kariery. Zwolnij miejsce w przeglądarce i spróbuj ponownie.';
      return false;
    }
    button.textContent='Wznów karierę';
    if(typeof result==='string') notice=result;
    return true;
  };
  function setupView() {
    return `<div class="career-cover"><span class="career-kicker">Kariera · SKOKI 2027</span>
      <h3>Droga na szczyt</h3><p class="career-meta">Zacznij jako młodzik i wywalcz miejsce na mistrzostwach świata.</p></div>
      <form id="career-setup" class="career-setup career-card"><h3>Twój zawodnik</h3><div class="career-split">
      <label>Imię i nazwisko<input name="name" maxlength="28" value="${escapeHTML(readProfile().name)}" required></label>
      <label>Klub<select name="club">${Object.entries(clubs).map(([id,club])=>`<option value="${id}">${club.name}</option>`).join('')}</select></label>
      <label>Trener<select name="coach">${Object.entries(coaches).map(([id,c])=>`<option value="${id}">${c.name} · ${c.role} · ${money(c.fee)}</option>`).join('')}</select></label>
      </div><p>Polska · budżet początkowy 650 zł · zestaw klubowy</p>
      ${raw?'<label><input type="checkbox" name="replace" required> Zastąp nieczytelny lub nieobsługiwany zapis</label>':''}
      <button data-primary>Rozpocznij karierę</button></form>`;
  }
  function render() {
    const chapter=state&&chapters[state.chapter];
    const content=state?`<div class="career-cover"><span class="career-kicker">Sezon ${state.season} · ${chapter.name}${medal(state)?' · Mistrz świata':''}</span>
       <h3>${escapeHTML(state.profile.name)}</h3><div class="career-meta"><span>${clubs[state.club].name}</span><span>${money(state.budget)}</span><span>${state.xp} pkt umiejętności</span><span>${state.readiness}% gotowości</span></div></div>
       <nav class="career-tabs" aria-label="Centrum kariery">${Object.entries(pageNames).map(([id,name])=>
         `<button type="button" data-command="tab" data-value="${id}"${id===page?' aria-current="page"':''}>${name}</button>`).join('')}</nav>
       ${({plan:()=>planView(state,hillName),calendar:()=>calendarView(state,hillName),skills:()=>skillView(state),gear:()=>gearView(state),coach:()=>coachView(state),history:()=>historyView(state)})[page]()}`:setupView();
    const html=`<div class="career-shell"><header class="career-top"><strong>KARIERA SKOCZKA</strong>${action('Menu gry','close')}</header>
      <p class="career-notice" role="status">${escapeHTML(notice)}</p>${content}</div>`;
    const focus=document.activeElement?.dataset;
    const top=panel.scrollTop;
    if(panel.open&&panel.dataset.kind==='career') {
      body.innerHTML=html;
      panel.scrollTop=top;
      const choices=[...body.querySelectorAll('[data-command]')];
      const preferred=choices.find(element=>element.dataset.command===focus?.command&&element.dataset.value===focus?.value&&!element.disabled);
      (preferred??choices.find(element=>element.dataset.command==='tab'&&element.dataset.value===page)??body.querySelector('[data-primary]'))?.focus({preventScroll:true});
    } else {
      openPanel('Kariera skoczka',html,'career');
      panel.scrollTop=0;
      body.querySelector('[data-primary], input')?.focus({preventScroll:true});
    }
  }
  function open() {
    refresh();
    page='plan';
    render();
  }
  function launch() {
    const pending=state.pending,chapter=chapters[state.chapter],race=current(state),item=gear[pending.item],id=pending.id;
    if(!item) {notice='Zapis próby zawiera nieznany zestaw.';render();return;}
    const hill=hillFor(race.hill),training=pending.kind!=='contest';
    const trainingWind=({takeoff:[.15,0],flight:[.6,1.4],landing:[.1,0],test:[.75,.55]})[pending.kind];
    const readinessEffect=pending.kind==='test'?0:(state.readiness-70)*.0016;
    const damp=Math.max(.77,1-item.control-(state.skills.includes('pozycja')?.05:0)-readinessEffect);
    const impulse=1+item.launch+(state.skills.includes('odbicie')?.02:0);
    inAttempt=true;
    closePanel();
    startAttempt({
      profile:{...state.profile,skis:item.color},
      hill,race,chapter,training,trainingWind,
      seed:pending.seed,checkpoint:pending.checkpoint,gustScale:damp,impulse,
      onResult(jump,result,checkpoint) {
        if(!store(next=>{
          if(next?.pending?.id!==id) return false;
          if(training||result) return finishAttempt(next,id,jump,result);
          next.pending.checkpoint=checkpoint;
          return true;
        })) {
          notice||= 'Postęp próby nie został zapisany. Możesz wznowić ostatnią zapisaną serię.';
          return false;
        }
        return true;
      },
      onReturn:()=>{inAttempt=false;open();}
    });
  }
  body.addEventListener('submit',event=>{
    if(event.target.id!=='career-setup') return;
    event.preventDefault();
    const form=new FormData(event.target);
    const name=cleanName(form.get('name'));
    if(!name) {notice='Wpisz imię i nazwisko zawodnika.';render();return;}
    notice='';
    const id=globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
    if(store(()=>newCareer({...readProfile(),name},form.get('club'),form.get('coach'),id))) page='plan';
    render();
  });
  body.addEventListener('click',event=>{
    if(panel.dataset.kind!=='career') return;
    const control=event.target.closest('button[data-command]');
    if(!control||control.disabled) return;
    const {command,value}=control.dataset;
    if(command==='close') {closePanel();focusMenu();return;}
    if(!state) return;
    notice='';
    if(command==='tab') {
      page=value;
    } else if(command==='resume'&&state.pending) {
      launch();
      return;
    } else if(command==='jump'||command==='test') {
      const seed=Math.floor(Math.random()*0x7fffffff);
      const id=state.id+'-'+state.season+'-'+state.week+'-'+seed;
      if(store(next=>beginAttempt(next,command==='test'?'test':value,seed,id,command==='test'?value:next.equipment))) {
        launch();
        return;
      }
    } else if(command==='next') {
      store(next=>nextWeek(next));
    } else if(store(next=>preparation(next,command,value))) {
      if(command==='buy') notice='Zakupiono '+gear[value].name+'. Możesz założyć sprzęt w tym widoku.';
      if(command==='equip') notice='Założono '+gear[value].name+'.';
      if(command==='unlock') notice='Odblokowano umiejętność „'+skills[value].name+'”.';
    }
    render();
  });
  globalThis.addEventListener('storage',event=>{
    if(event.key!==storageKey) return;
    if(panel.open&&panel.dataset.kind==='career') {
      refresh();
      notice='Wczytano zapis z innej karty.';
      render();
    } else if(!inAttempt) refresh();
  });
  panel.addEventListener('close',()=>{
    if(panel.dataset.kind==='career') focusMenu();
  });
  button.addEventListener('click',()=>{notice='';open();});
  refresh();
}
