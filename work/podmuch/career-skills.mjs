const costs=[1,1,1,2,2];

export const skills={
  rytm:{name:'Rytm progu',branch:'Wybicie',metric:'takeoff',effect:level=>[
    'Odprawa pokazuje moment wybicia względem krawędzi.',
    'Odprawa podaje błąd wybicia z dokładnością do 25 ms.',
    'Odprawa podaje błąd wybicia z dokładnością do 10 ms.',
    'Odprawa podaje błąd wybicia z dokładnością do 5 ms.',
    'Odprawa podaje dokładny czas wybicia w milisekundach.'
  ][level-1]},
  odbicie:{name:'Czyste odbicie',branch:'Wybicie',metric:'takeoff',needs:'rytm',
    effect:level=>`Do +${format(100*impulseBonus(level))}% impulsu przy dobrym wybiciu.`},
  analiza:{name:'Czytanie wiatru',branch:'Lot',metric:'flight',effect:level=>[
    'Odprawa pokazuje średni błąd lotu.',
    'Odprawa porównuje błąd lotu z poprzednią próbą.',
    'Odprawa pokazuje różnicę względem poprzedniej próby.',
    'Odprawa pokazuje zapas do progu zaliczenia ćwiczenia.',
    'Odprawa pokazuje wynik lotu z dokładnością do 0,001.'
  ][level-1]},
  pozycja:{name:'Stabilna sylwetka',branch:'Lot',metric:'flight',needs:'analiza',
    effect:level=>`Wpływ podmuchów na sylwetkę mniejszy o ${level}%.`},
  telemark:{name:'Rytm telemarku',branch:'Lądowanie',metric:'landing',effect:level=>[
    'Odprawa pokazuje, kiedy przygotowano lądowanie.',
    'Odprawa pokazuje czas reakcji z dokładnością do 50 ms.',
    'Odprawa pokazuje czas reakcji z dokładnością do 25 ms.',
    'Odprawa pokazuje czas reakcji z dokładnością do 10 ms.',
    'Odprawa podaje dokładny czas reakcji w milisekundach.'
  ][level-1]},
  balans:{name:'Kontrola odjazdu',branch:'Lądowanie',metric:'landing',needs:'telemark',
    effect:level=>`Telemark w konkursie odzyskuje ${level} pkt proc. gotowości.`},
  serwis:{name:'Oko serwisanta',branch:'Przygotowanie',metric:'test',
    effect:level=>`Sprzęt tańszy o ${level*2}% przy zakupie.`},
  regeneracja:{name:'Plan regeneracji',branch:'Przygotowanie',metric:'test',needs:'serwis',
    effect:level=>`Regeneracja przywraca dodatkowe ${format(recoveryBonus(level))} pkt proc. gotowości.`}
};

const format=value=>value.toLocaleString('pl-PL',{maximumFractionDigits:3});
export const impulseBonus=level=>[0,.005,.009,.0125,.016,.02][level];
export const recoveryBonus=level=>[0,2,3,5,6,8][level];
export const matchesPractice=(metric,jump)=>({
  takeoff:jump.timing>=.82,
  flight:jump.flight<=.14&&jump.landing!=='Upadek',
  landing:jump.landing==='Telemark',
  test:jump.landing!=='Upadek'
})[metric];
const timing=[.82,.85,.89,.92,.95],flightError=[.14,.13,.115,.10,.085];
const telemarkWindow=[[0,Infinity],[90,480],[120,440],[140,410],[160,380]];

export function nextSkill(state,id) {
  const skill=skills[id],level=state.skills[id]??0;
  if(level===5) return null;
  const {metric}=skill,streak=level===4&&metric!=='test';
  const needed=[1,2,2,3,metric==='test'?4:3][level];
  const progress=Math.min(state.skillProgress[id]??0,needed);
  const [minLead,maxLead]=telemarkWindow[level];
  const goal={
    takeoff:`Wybicie ≥ ${format(timing[level]*100)}%`,
    flight:`Błąd lotu ≤ ${format(flightError[level])} i bez upadku`,
    landing:level?`Telemark z reakcją ${minLead}–${maxLead} ms przed kontaktem`:'Telemark',
    test:level<2?'Lądowanie bez upadku':'Telemark lub lądowanie obunóż'
  }[metric];
  const cost=costs[level];
  const blocked=skill.needs&&!state.skills[skill.needs]?`Wymaga „${skills[skill.needs].name}”`:
    progress<needed?'Dokończ wyzwanie':state.xp<cost?`Brakuje ${cost-state.xp} pkt umiejętności`:'';
  return {level:level+1,goal,needed,progress,streak,cost,blocked};
}

export function recordSkillJump(state,jump,kind) {
  for(const [id,{metric,needs}] of Object.entries(skills)) {
    const next=nextSkill(state,id);
    if(!next||(needs&&!state.skills[needs])||next.progress>=next.needed) continue;
    if(kind!=='contest'&&kind!==metric&&!(kind==='test'&&next.level===1)) continue;
    const rank=next.level-1,[minLead,maxLead]=telemarkWindow[rank];
    const met={
      takeoff:jump.timing>=timing[rank],
      flight:jump.flight<=flightError[rank]&&jump.landing!=='Upadek',
      landing:jump.landing==='Telemark'&&(rank===0||jump.landingMs>=minLead&&jump.landingMs<=maxLead),
      test:rank<2?jump.landing!=='Upadek':['Telemark','Lądowanie obunóż'].includes(jump.landing)
    }[metric];
    if(met) state.skillProgress[id]=next.progress+1;
    else if(next.streak) state.skillProgress[id]=0;
  }
}
