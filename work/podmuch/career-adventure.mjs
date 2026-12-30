
const escape=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

const rivalPool=[
  {name:'Lukas Gruber',country:'AUT',trait:'mistrz wybicia',quote:'Zobaczymy, czy utrzymasz tempo na progu.'},
  {name:'Henrik Solberg',country:'NOR',trait:'lotnik na dużych skoczniach',quote:'Na mamucie liczy się odwaga, nie kalkulacja.'},
  {name:'Tomaž Novak',country:'SLO',trait:'specjalista od telemarku',quote:'Sędziowie pamiętają czyste lądowania.'},
  {name:'Jonas Weber',country:'GER',trait:'równy w każdej pogodzie',quote:'Wiatr nie jest wymówką. Skacz swoje.'},
  {name:'Eero Mäkinen',country:'FIN',trait:'cichy taktyk',quote:'Jeden dobry skok potrafi zmienić cały weekend.'},
  {name:'Matteo Conti',country:'ITA',trait:'szybki na rozbiegu',quote:'W tej serii wszystko rozstrzygnie się za punktem K.'}
];

// Normalized SVG coordinates (viewBox 0 0 600 320) for ski jumping destinations.
const hillCoords={
  zakopane:[362,188,'Tatry · Polska','Góralski doping'],
  wisla:[345,184,'Beskidy · Polska','Wąska dolina'],
  'career-small':[355,190,'Małopolska · Polska','Klubowy start'],
  'career-medium':[342,186,'Śląsk · Polska','Rytm treningu'],
  'career-iron':[338,184,'Beskidy · Polska','Krajowy sprawdzian'],
  'career-fis-szczyrk':[340,185,'Beskidy · Polska','Skocznia Skalite'],
  innsbruck:[274,218,'Tyrol · Austria','Bergisel · miasto w dole'],
  bischofshofen:[296,216,'Salzburg · Austria','Finał TCS'],
  'career-stams':[266,218,'Tyrol · Austria','Szkoła mistrzów'],
  'career-villach':[302,226,'Karyntia · Austria','Alpejska kotlina'],
  planica:[306,238,'Alpy Julijskie · Słowenia','Dolina gigantów'],
  'career-kranj':[312,236,'Słowenia','Krajowy test'],
  oberstdorf:[254,214,'Allgäu · Niemcy','Start TCS'],
  garmisch:[268,212,'Bawaria · Niemcy','Noworoczny konkurs'],
  titisee:[232,208,'Schwarzwald · Niemcy','Leśna arena'],
  willingen:[240,162,'Hesja · Niemcy','Największa duża skocznia'],
  'career-hinterzarten':[230,210,'Schwarzwald · Niemcy','Juniorzy Europy'],
  'career-klingenthal-large':[292,172,'Saksonia · Niemcy','Wogtland Arena'],
  'career-brotterode':[264,168,'Turyngia · Niemcy','Klasyk Pucharu Kontynentalnego'],
  vikersund:[272,88,'Norwegia','Stolica lotów'],
  lillehammer:[274,76,'Norwegia','Olimpijski klasyk'],
  oslo:[278,94,'Norwegia','Holmenkollen'],
  'career-notodden':[264,96,'Telemark · Norwegia','Północny sprawdzian'],
  lahti:[396,80,'Finlandia','Salpausselkä'],
  'lahti-duza':[398,82,'Finlandia','Nocne jupitery'],
  ruka:[418,38,'Laponia · Finlandia','Arktyczny wiatr'],
  engelberg:[232,224,'Szwajcaria','Pod górą Titlis'],
  'career-einsiedeln':[242,220,'Szwajcaria','Letnio-zimowa baza'],
  'career-kandersteg':[222,230,'Alpy Berneńskie · Szwajcaria','Stroma bula'],
  'career-falun':[326,86,'Dalarna · Szwecja','Lugnet'],
  'career-falun-large':[328,88,'Dalarna · Szwecja','Arena MŚ'],
  'career-frenstat':[332,194,'Morawy · Czechy','Lokalna publika'],
  'career-rasnov':[434,218,'Transylwania · Rumunia','Karpacki wiatr'],
  'career-predazzo-nh':[282,232,'Dolomity · Włochy','Olimpijska normalna'],
  'career-predazzo-lh':[284,234,'Dolomity · Włochy','Olimpijska duża'],
  sapporo:[538,96,'Hokkaido · Japonia','Daleka wyprawa'],
  'career-zhangjiakou':[548,142,'Chiny','Wyprawa azjatycka'],
  'lake-placid':[64,132,'USA','Wyprawa za ocean'],
  'career-iron-mountain':[46,120,'Michigan · USA','Długi przelot']
};

const hashText=text=>{
  let h=0;
  for(const ch of String(text||'')) h=(Math.imul(h,31)+ch.codePointAt(0))>>>0;
  return h;
};

export function newAdventureState(seed='skoki') {
  const rival=rivalPool[hashText(seed)%rivalPool.length];
  return {
    nemesis:{...rival,wins:0,losses:0,draws:0,streak:0,lastNote:'Pierwszy wspólny sezon przed wami.'},
    chronicle:[],
    settledKeys:[],
    clearedCount:0,
    pendingXp:0,
    pendingMedia:0
  };
}

export function ensureAdventure(state) {
  if(!state.adventure||typeof state.adventure!=='object') state.adventure=newAdventureState(state.id||state.profile?.name);
  const a=state.adventure;
  if(!a.nemesis||typeof a.nemesis!=='object') a.nemesis=newAdventureState(state.id||state.profile?.name).nemesis;
  if(!Array.isArray(a.chronicle)) a.chronicle=[];
  if(!Array.isArray(a.settledKeys)) a.settledKeys=[];
  if(!Number.isFinite(a.clearedCount)) a.clearedCount=0;
  if(!Number.isFinite(a.pendingXp)) a.pendingXp=0;
  if(!Number.isFinite(a.pendingMedia)) a.pendingMedia=0;
  return a;
}

export function claimAdventureRewards(state) {
  const adv=ensureAdventure(state);
  if(adv.pendingXp<=0&&adv.pendingMedia<=0) return false;
  state.xp+=adv.pendingXp;
  state.media=Math.min(100,(state.media??0)+adv.pendingMedia);
  adv.pendingXp=0;
  adv.pendingMedia=0;
  return true;
}

const contestKey=entry=>`${entry.season}:${entry.chapter}:${entry.week}:${entry.actionId??''}`;

export function activeChallenge(state,race) {
  const key=hashText(`${state.id}:${state.season}:${state.chapter}:${state.week}`);
  const list=[
    {id:'telemark-k',title:'Styl za punktem K',desc:'Wyląduj telemarkiem bez upadku i zakończ w TOP 12.',reward:{xp:2,media:4}},
    {id:'clean-takeoff',title:'Zegar na progu',desc:'Osiągnij wybicie ≥ 86% i miejsce w pierwszej piętnastce.',reward:{xp:2,media:3}},
    {id:'beat-nemesis',title:'Pojedynek z rywalem',desc:`Wyprzedź rywala (${ensureAdventure(state).nemesis.name}) w końcowej klasyfikacji.`,reward:{xp:2,media:5}},
    {id:'podium-hunt',title:'Presja faworyta',desc:state.chapter>=3?'Zakończ konkurs w TOP 8.':'Zakończ konkurs na podium (TOP 3).',reward:{xp:3,media:6}},
    {id:'steady-jump',title:'Bezpieczna próba',desc:'Oddaj czysty skok bez upadku i utrzymaj wysoką gotowość.',reward:{xp:1,media:2}}
  ];
  return {...list[key%list.length],raceTitle:race?.title??''};
}

function challengePassed(challenge,entry,jump,beatRival) {
  const place=entry.place??99;
  const landing=jump?.landing??'';
  const timing=jump?.timing??0;
  if(challenge.id==='telemark-k') return landing==='Telemark'&&place>0&&place<=12;
  if(challenge.id==='clean-takeoff') return timing>=.86&&place>0&&place<=15;
  if(challenge.id==='beat-nemesis') return beatRival===true;
  if(challenge.id==='podium-hunt') return place>0&&place<=(entry.chapter>=3?8:3);
  return landing!=='Upadek'&&place>0&&place<=25;
}

export function settleAdventureContest(state,entry,race,jump,rivals=[]) {
  const adv=ensureAdventure(state);
  const key=contestKey(entry);
  if(adv.settledKeys.includes(key)) return null;
  adv.settledKeys.push(key);
  if(adv.settledKeys.length>120) adv.settledKeys.splice(0,adv.settledKeys.length-120);

  const nemesis=adv.nemesis;
  const place=entry.place??99;
  // Compare against actual rival row when present, otherwise deterministic close score based on chapter.
  const rivalRow=Array.isArray(rivals)?rivals.find(r=>String(r?.[0]??'').includes(nemesis.name)):null;
  let beatRival=false;
  if(rivalRow&&Number.isFinite(rivalRow[2])) {
    beatRival=(entry.points??0)>=rivalRow[2];
  } else {
    const h=hashText(key)%100;
    const targetPlace=Math.max(1,Math.min(28,Math.round(place+(h<42?-2:h<84?2:0))));
    beatRival=place<targetPlace;
  }
  const tied=!rivalRow&&hashText(key)%100>=84;
  if(tied) {
    nemesis.draws++;
    nemesis.streak=0;
    nemesis.lastNote=`Remisowe starcie w ${race.title}. Następny konkurs rozstrzygnie.`;
  } else if(beatRival) {
    nemesis.wins++;
    nemesis.streak=nemesis.streak>0?nemesis.streak+1:1;
    nemesis.lastNote=`Wyprzedzasz go w ${race.title}. „Do zobaczenia na kolejnej skoczni!”`;
  } else {
    nemesis.losses++;
    nemesis.streak=nemesis.streak<0?nemesis.streak-1:-1;
    nemesis.lastNote=`${nemesis.name} był wyżej w ${race.title}. Czas na rewanż.`;
  }

  const challenge=activeChallenge(state,race);
  const cleared=challengePassed(challenge,entry,jump,beatRival);
  if(cleared) {
    adv.clearedCount++;
    adv.pendingXp+=challenge.reward.xp;
    adv.pendingMedia+=challenge.reward.media;
  }

  // Chronicle newspaper clipping
  const fall=jump?.landing==='Upadek';
  const headline=place===1?`Zwycięstwo w ${race.title}!`
    :place<=3?`Podium (${place}. miejsce) na ${race.title}`
    :fall?`Groźny upadek i walka o powrót`
    :cleared?`Misja wykonana: ${challenge.title}`
    :beatRival?`Lepszy od ${nemesis.name} w ${race.title}`
    :`Start w ${race.title} (${place}. miejsce)`;
  const excerpt=`${state.profile.name} kończy zawody na ${place}. miejscu (${entry.points??0} pkt)`
    +`${jump?.distance?`, skok ${jump.distance} m`:''}`
    +`${cleared?`. Cel dnia zaliczony (+${challenge.reward.xp} XP, +${challenge.reward.media} med.).`:'.'}`;
  adv.chronicle.unshift({
    season:state.season,
    week:state.week+1,
    hill:race.title,
    place,
    headline,
    excerpt,
    tag:place===1?'WYGRANA':place<=3?'PODIUM':fall?'POWRÓT':cleared?'MISJA':'START'
  });
  if(adv.chronicle.length>24) adv.chronicle.length=24;

  return {cleared,challenge,beatRival,tied,nemesisName:nemesis.name};
}

export function adventureSummaryCard(state,race,action) {
  const adv=ensureAdventure(state);
  const challenge=activeChallenge(state,race);
  const n=adv.nemesis;
  return `<article class="career-card career-adventure-strip">
    <div class="career-card-title"><div><span class="career-kicker">Wyzwanie dnia</span><h4>${escape(challenge.title)}</h4></div>
    ${action('Przygoda','tab','adventure')}</div>
    <p>${escape(challenge.desc)} <strong>(+${challenge.reward.xp} XP · +${challenge.reward.media} med.)</strong></p>
    <p class="career-meta">Rywal: <strong>${escape(n.name)}</strong> (${escape(n.country)}) · Bilans ${n.wins}:${n.losses}${n.draws?`:${n.draws}`:''}</p>
  </article>`;
}

export function adventureView(state,schedule,hillName) {
  const adv=ensureAdventure(state);
  const race=schedule[state.week]??schedule[0];
  const challenge=activeChallenge(state,race);
  const n=adv.nemesis;

  // Build route points for SVG tour map
  const stops=schedule.map((ev,idx)=>{
    const info=hillCoords[ev.hill]??[320+((idx*27)%80)-40,180+((idx*19)%50)-25,'Europa','Przystanek sezonu'];
    return {idx,ev,x:info[0],y:info[1],region:info[2],mood:info[3]};
  });
  const path=stops.map((st,i)=>`${i?'L':'M'}${st.x} ${st.y}`).join(' ');
  const pins=stops.map(st=>{
    const done=st.idx<state.week,current=st.idx===state.week;
    const fill=current?'#ff6b4a':done?'#25a18e':'#6c869a';
    const r=current?8.5:done?6:5;
    return `<g>
      ${current?`<circle cx="${st.x}" cy="${st.y}" r="14" fill="#ff6b4a38"/>`:''}
      <circle cx="${st.x}" cy="${st.y}" r="${r}" fill="${fill}" stroke="#f3f8fc" stroke-width="2"/>
      <text x="${st.x}" y="${st.y-12}" text-anchor="middle" font-size="9" font-weight="700" fill="${current?'#fff':'#cfe0eb'}">${st.idx+1}</text>
    </g>`;
  }).join('');

  const curInfo=hillCoords[race?.hill]??[340,185,'Europa','Trasa sezonu'];
  const mapCard=`<article class="career-card">
    <div class="career-card-title"><div><span class="career-kicker">Sezon ${state.season}</span><h3>Mapa trasy (Tournée)</h3></div>
      <strong>Przystanek ${state.week+1}/${schedule.length}</strong></div>
    <svg viewBox="0 0 600 280" style="width:100%;height:auto;border-radius:10px;background:linear-gradient(180deg,#0f2638,#16384f 62%,#0c1f2e);border:1px solid #355871;margin:8px 0" role="img" aria-label="Mapa trasy sezonu">
      <rect x="18" y="88" width="90" height="72" rx="8" fill="#173247" stroke="#3c627c" stroke-dasharray="4 3"/>
      <text x="63" y="102" text-anchor="middle" font-size="9" fill="#9cc0d6">USA</text>
      <rect x="498" y="64" width="84" height="106" rx="8" fill="#173247" stroke="#3c627c" stroke-dasharray="4 3"/>
      <text x="540" y="78" text-anchor="middle" font-size="9" fill="#9cc0d6">AZJA</text>
      <path d="M180 245 Q210 155 265 110 Q320 55 410 38 Q465 95 455 215 Q360 258 245 250 Z" fill="#1e4057" stroke="#3d6580" stroke-width="1.2"/>
      <path d="${path}" fill="none" stroke="#85d8c8" stroke-width="2.4" stroke-dasharray="5 4" opacity=".82"/>
      ${pins}
    </svg>
    <p><strong>${escape(race?.title??'')}</strong> · ${escape(hillName(race?.hill??''))} · ${escape(curInfo[2])} — <em>${escape(curInfo[3])}</em></p>
    <p class="career-meta">Legenda: <span style="color:#25a18e">●</span> zaliczone · <span style="color:#ff6b4a">●</span> aktualny przystanek · <span style="color:#85a3b8">●</span> przed Tobą</p>
  </article>`;

  const rivalCard=`<article class="career-card">
    <div class="career-card-title"><div><span class="career-kicker">Rywal sezonu</span><h4>${escape(n.name)} (${escape(n.country)})</h4></div>
      <strong>${n.wins}:${n.losses}${n.draws?`:${n.draws}`:''}</strong></div>
    <p>Styl: <strong>${escape(n.trait)}</strong>${n.streak?` · Seria: ${n.streak>0?`+${n.streak} wygr.`:`${n.streak} por.`}`:''}</p>
    <p><em>„${escape(n.quote)}”</em></p>
    <p class="career-meta">${escape(n.lastNote)}</p>
  </article>`;

  const pending=(adv.pendingXp>0||adv.pendingMedia>0)?`<p><button type="button" data-command="claim-adventure" data-value="" data-primary>Odbierz nagrodę (+${adv.pendingXp} XP · +${adv.pendingMedia} med.)</button></p>`:'';
  const goalCard=`<article class="career-card">
    <div class="career-card-title"><div><span class="career-kicker">Wyzwanie dnia · Zaliczone: ${adv.clearedCount}</span><h4>${escape(challenge.title)}</h4></div>
      <strong>+${challenge.reward.xp} XP</strong></div>
    <p>${escape(challenge.desc)}</p>
    <p class="career-meta">Nagroda po zaliczeniu: <strong>+${challenge.reward.xp} XP</strong> i <strong>+${challenge.reward.media} medialności</strong> (jednorazowo za ten start).</p>
    ${pending}
  </article>`;

  const clips=adv.chronicle.length?adv.chronicle.map(item=>`<article class="career-card" style="border-left:4px solid ${item.tag==='WYGRANA'?'#f2b949':item.tag==='PODIUM'?'#42d6b4':item.tag==='POWRÓT'?'#e66858':'#5e91b8'}">
    <div class="career-card-title"><div><span class="career-kicker">Sezon ${item.season} · Przystanek ${item.week} · ${escape(item.tag)}</span><h4>${escape(item.headline)}</h4></div>
      <strong>${item.place}. msc</strong></div>
    <p>${escape(item.excerpt)}</p>
  </article>`).join(''):`<article class="career-card"><p>Kronika zapełni się wycinkami prasowymi po pierwszym konkursie.</p></article>`;

  return `<div class="career-adventure-grid">${mapCard}<div class="career-split">${rivalCard}${goalCard}</div>
    <section><h3>Kronika skoczka</h3>${clips}</section></div>`;
}
