// FIS and PZN 2026/27 programmes, checked 4 December 2026.
const day=(month,date)=>`${month>=8?2026:2027}-${String(month).padStart(2,'0')}-${String(date).padStart(2,'0')}`;
const domestic=(title,hill,from,to,options={})=>({title,hill,date:from,endDate:to,source:'pzn',...options});
const orlen=(round,place,hill,month,from,to)=>domestic(`ORLEN Cup ${round} · ${place}`,hill,day(month,from),day(month,to));
const youthCup=hill=>[
  orlen('I','Zakopane',hill,12,18,20),
  orlen('II','Szczyrk','career-iron',1,4,6),
  orlen('III','Szczyrk','career-iron',2,5,7),
  orlen('IV','Zakopane',hill,2,18,20)
];
const juniors=[...youthCup('career-medium'),
  domestic('Ogólnopolska Olimpiada Młodzieży','career-iron',day(2,22),day(2,28),{incident:'camp'})];

const cup=(title,source,meetings)=>meetings.flatMap(([hill,place,month,days,options={}])=>
  days.map((date,index)=>({title:`${title} · ${place}${days.filter(value=>value===date).length>1?' · konkurs '+(index+1):''}`,hill,date:day(month,date),source,
    ...options,...(index===0&&options.firstIncident?{incident:options.firstIncident}:{})})));
const fisCup=cup('FIS Cup','fisCalendar',[
  ['career-fis-szczyrk','Szczyrk',8,[15,16]], ['career-villach','Villach',8,[22,23]],
  ['career-frenstat','Frenštát',9,[4,5]], ['career-einsiedeln','Einsiedeln',9,[12,13]],
  ['career-kranj','Kranj',9,[19,20]], ['career-hinterzarten','Hinterzarten',9,[25,26]],
  ['career-rasnov','Râșnov',10,[3,4]], ['career-kandersteg','Kandersteg',12,[5,6],{firstIncident:'weather'}],
  ['career-notodden','Notodden',12,[11,12]], ['career-klingenthal-large','Klingenthal',1,[16,17]],
  ['career-fis-szczyrk','Szczyrk',1,[23,24]], ['career-rasnov','Râșnov',1,[30,31]],
  ['career-villach','Villach',2,[6,7]], ['zakopane','Zakopane',3,[11,12]]
]);
const continentalCup=cup('Puchar Kontynentalny','continentalCalendar',[
  ['career-stams','Stams',9,[19,20]], ['career-hinterzarten','Hinterzarten',9,[26,27]],
  ['career-klingenthal-large','Klingenthal',10,[3,4]], ['lahti','Lahti',12,[8,9]],
  ['ruka','Ruka',12,[12,13]], ['career-predazzo-lh','Val di Fiemme',12,[19,20]],
  ['engelberg','Engelberg',12,[27,28]], ['bischofshofen','Bischofshofen',1,[9,10]],
  ['career-zhangjiakou','Zhangjiakou',1,[13,14]], ['sapporo','Sapporo',1,[16,17]],
  ['lillehammer','Lillehammer',1,[30,31]], ['career-kranj','Kranj',2,[6,7]],
  ['career-brotterode','Brotterode',2,[13,14]], ['career-iron-mountain','Iron Mountain',2,[20,20,21]],
  ['oberstdorf','Oberstdorf',2,[27,28],{firstIncident:'camp'}], ['zakopane','Zakopane',3,[13,14]]
]);
const worldCup=cup('Puchar Świata','worldCalendar',[
  ['lillehammer','Lillehammer',11,[21,22],{firstIncident:'support'}], ['ruka','Ruka',11,[28,29]],
  ['wisla','Wisła',12,[5,6]], ['titisee','Titisee-Neustadt',12,[12,13]], ['engelberg','Engelberg',12,[19,20]],
  ['oberstdorf','Oberstdorf',12,[29],{ko:true,tour:1}], ['garmisch','Garmisch-Partenkirchen',1,[1],{ko:true,tour:2}],
  ['innsbruck','Innsbruck',1,[3],{ko:true,tour:3}], ['bischofshofen','Bischofshofen',1,[6],{ko:true,tour:4}],
  ['zakopane','Zakopane',1,[17]], ['sapporo','Sapporo',1,[23,24]], ['willingen','Willingen',1,[30,31]],
  ['lake-placid','Lake Placid',2,[6]], ['lahti-duza','Lahti',2,[14]], ['vikersund','Vikersund',2,[20,21]],
  ['oslo','Oslo',3,[13,14]], ['planica','Planica',3,[19,21]]
]).map(race=>race.tour?{...race,title:race.title.replace('Puchar Świata','Turniej Czterech Skoczni')}:race);

const medal=(title,hill,date,source,medals,options={})=>({title,hill,date,source,medals,incident:'majorCamp',
  level:'medium',count:44,qualify:36,final:30,...options});
export const championshipEditions=[
  {label:'MŚ · Falun 2027',events:[
    medal('Mistrzostwa świata · skocznia normalna','career-falun',day(2,28),'falun','world'),
    medal('Mistrzostwa świata · skocznia duża','career-falun-large',day(3,6),'falun','world')
  ]},
  {label:'MŚ w lotach · Planica 2028',events:[
    medal('Mistrzostwa świata w lotach · Planica','planica',day(3,24),'flying','flying',{
      count:50,qualify:40,rounds:4,endDate:day(3,26)})
  ]},
  {label:'Igrzyska · Predazzo 2026',events:[
    medal('Igrzyska olimpijskie · skocznia normalna','career-predazzo-nh',day(2,9),'olympicsNormal','olympic',{
      count:50,qualify:0}),
    medal('Igrzyska olimpijskie · skocznia duża','career-predazzo-lh',day(2,14),'olympicsLarge','olympic',{
      count:50,qualify:0})
  ]}
];
export const fullSchedules=[youthCup('career-medium'),juniors,fisCup,continentalCup,worldCup];
export const latestCalendarVersion=2;
function selectStarts(calendar,days) {
  const dates=new Set(days.map(([month,date])=>day(month,date)));
  return calendar.filter(race=>dates.has(race.date));
}
export const schedules=[
  fullSchedules[0],
  juniors,
  selectStarts(fisCup,[[8,15],[8,23],[9,5],[9,13],[10,4],[12,5],[12,12],[1,17],[2,7],[3,12]]),
  selectStarts(continentalCup,[[9,19],[9,27],[10,4],[12,9],[12,13],[12,20],[12,28],[1,10],
    [1,14],[1,17],[1,31],[2,7],[2,21],[2,27],[3,14]]),
  worldCup
];
export const championshipSchedules=championshipEditions.map(({events})=>{
  const medalDays=new Set(events.map(race=>race.date));
  return [...worldCup.filter(race=>!medalDays.has(race.date)),...events].sort((a,b)=>a.date.localeCompare(b.date));
});
export const calendarSources={
  fisCalendar:['Kalendarz FIS Cup 2026/27','https://www.fis-ski.com/DB/ski-jumping/calendar-results.html?categorycode=FC&gendercode=M&seasoncode=2027'],
  continentalCalendar:['Kalendarz Pucharu Kontynentalnego 2026/27','https://www.fis-ski.com/DB/ski-jumping/calendar-results.html?categorycode=COC&gendercode=M&seasoncode=2027'],
  worldCalendar:['Kalendarz Pucharu Świata 2026/27','https://www.fis-ski.com/DB/ski-jumping/calendar-results.html?categorycode=WC&gendercode=M&seasoncode=2027']
};

export const calendarHills=Object.fromEntries([
  ['career-fis-szczyrk','Szczyrk · Skalite',95,104,'slope'],
  ['career-villach','Villach',90,98,'slope'], ['career-frenstat','Frenštát',95,106,'tower'],
  ['career-einsiedeln','Einsiedeln',105,117,'tower'], ['career-kranj','Kranj',100,109,'slope'],
  ['career-hinterzarten','Hinterzarten',95,109,'tower'], ['career-rasnov','Râșnov',90,97,'tower'],
  ['career-kandersteg','Kandersteg',95,106,'tower'], ['career-notodden','Notodden',90,98,'tower'],
  ['career-klingenthal-large','Klingenthal · duża',125,140,'tower'],
  ['career-zhangjiakou','Zhangjiakou',125,140,'tower'], ['career-brotterode','Brotterode',105,117,'tower'],
  ['career-iron-mountain','Iron Mountain',120,133,'tower'], ['career-falun-large','Falun · duża',120,134,'tower']
].map(([id,name,k,hs,inrun])=>[id,{id,name,k,hs,inrun}]));
