const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('work/podmuch/dist/index.html', 'utf8');
const script = html.match(/<script>([\s\S]+)<\/script>/)[1];
const elements = new Map();
const createElement = () => ({
  events: {}, style: {}, dataset: {}, clientWidth: 1280, clientHeight: 720,
  addEventListener(name, handler) { this.events[name] = handler; },
  getContext() { return null; }, querySelector() { return null; }, setAttribute() {}, append(...children) { this.children.push(...children); }, focus() {},
  prepend(...children) { this.children.unshift(...children); },
  children: [], _text: '',
  set textContent(value) { this._text = value; this.children.length = 0; },
  get textContent() { return this._text; },
  showModal() { this.open = true; }, close() { this.open = false; }
});
const el = id => {
  if (!elements.has(id)) elements.set(id, createElement());
  return elements.get(id);
};
const storage = new Map();
const document = {getElementById: el, querySelector: () => el('game'), createElement};
// A minimal canvas context is enough because this test exercises controls and scoring.
el('scene').getContext = () => ({setTransform() {}});
const context = vm.createContext({document, window: {addEventListener() {}},
  localStorage: {getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v)},
  requestAnimationFrame() {}, devicePixelRatio: 1, console});
const run = source => vm.runInContext(source, context);
run(script);
run(`
  function complete(distance,fall=false,wind=0) {
    action();
    Object.assign(s,{distance,landing:fall?'Upadek':'Telemark',distancePoints:distancePoints(activeHill,distance),
      flightError:.16,flightLength:3.5,landingImpact:4,flightWind:wind*3.5,timing:1,
      takeoffLead:.015,takeoffTime:4.5,flightStart:4.51,outStart:8,takeoffSpeed:25});
    finish();
  }
`);
const click = id => el(id).events.click({timeStamp: 20});
const next = () => click(el('panel').open&&el('panel').dataset.kind==='round-results'?'round-continue':
  run('!!cpuShow')?'cpu-skip':'again');
function finishCpu() {
  if(run("competition.next==='round'&&!cpuShow")) next();
  if(run('!!cpuShow&&!cpuShow.summary')) click('cpu-close');
}
function openClassification() {
  if(!el('panel').open) {
    assert.equal(el('result').hidden,false);
    click('competition-table');
  }
}
const select = (value, trial) => {
  el('game-mode').events.change({target: {value}});
  el('trial-jump').events.change({target: {checked: trial}});
  click('start');
};
function chooseGate(gate) {
  el('start-gate').events.change({target:{value:String(gate)}});
}
assert(run(`
  (() => {
    const saved={...conditionMode};
    competition=createCompetition('contest',activeHill,false);
    competition.stage='final';
    competition.order=competition.roster;
    conditionMode.weather='snow';
    const last=competition.order.length-1,early=meetWeather('first',0),late=meetWeather('final',last);
    const rival=competition.order[last];
    const snowSpeed=simulatedJump(rival,'final',activeHill).takeoffSpeed;
    conditionMode.weather='clear';
    const drySpeed=simulatedJump(rival,'final',activeHill).takeoffSpeed;
    const dry=meetWeather('final',last);
    Object.assign(conditionMode,saved);
    competition=null;
    return early.day===late.day&&early.snowfall<late.snowfall&&early.trackSnow===0&&
      late.trackSnow>.9&&dry.trackSnow===0&&drySpeed>snowSpeed;
  })()
`),'Opady i narastający opór torów przy stałej porze zawodów');
assert.equal(el('start-gate').value,'auto');
for(const id of ['planica','vikersund','zakopane']){
  run(`useHill(starterHills.find(hill=>hill.id==='${id}'),false,0)`);
  assert.equal(el('start-gate').value,'auto');
  const expectedGate=run('recommendedGateForConditions(activeHill,s.baseWind,conditions,modeChoice).gate');
  assert.match(el('start-gate').innerHTML,new RegExp('Auto \\(Jury · '+expectedGate));
  click('start');
  const startedGate=run('recommendedGateForConditions(activeHill,s.baseWind,conditions,modeChoice).gate');
  assert.equal(run('s.gate'),startedGate);
  run('returnToMenu()');
}
chooseGate(6);
run("useHill(starterHills.find(hill=>hill.id==='planica'),false,0)");
assert.equal(run('s.gate'),6);
chooseGate('auto');
assert.equal(run('s.gate'),run('recommendedGateForConditions(activeHill,s.baseWind,conditions,modeChoice).gate'));
run('useHill(zakopane,false,0)');
const gateSpeeds=[1,7,10].map(gate=>{
  chooseGate(gate);
  click('start');
  assert.equal(run('s.gate'),gate);
  assert(run('s.x===startGateX(s.gate)'));
  assert(el('start-hill').textContent.endsWith('Belka '+gate));
  run("s.baseWind=s.wind=0;s.windSide=s.baseWindSide=0;s.variableWind=false;action();");
  const speed=run("for(let i=0;s.state==='inrun'&&i<4000;i++) simulate(step);s.takeoffSpeed");
  run('returnToMenu()');
  return speed;
});
assert(gateSpeeds[0]<gateSpeeds[1]&&gateSpeeds[1]<gateSpeeds[2]);
assert(Math.abs(gateSpeeds[1]-25)<1.4);
el('game-mode').events.change({target:{value:'contest'}});
assert.equal(el('start-gate').value,'auto');
chooseGate(10);
click('start');
assert(run('competition.gate===10&&competition.gateSpeedDelta>0&&(!cpuShow||cpuActor().x===startGateX(10))'));
finishCpu();
assert(run('s.gate===juryGate(activeHill,10,[...competition.jumps.values()])&&s.x===startGateX(s.gate)&&s.gatePoints===gateCompensation(activeHill,10,s.gate)'));
assert(run(`(() => {
  const jump=(distance,gate=6)=>({distance,gate});
  const far=[jump(140),jump(141),jump(129)];
  const short=[jump(100),jump(105),jump(106)];
  return juryGate(zakopane,6,far)===5&&juryGate(zakopane,6,short)===7&&
    juryGate(zakopane,6,[...far,jump(141,5)])===5&&juryGate(zakopane,6,[])===6&&
    gateCompensation(zakopane,6,5)===4.8&&gateCompensation(zakopane,6,4)===9.5&&
    gateCompensation(zakopane,6,7)===-4.8&&gateCompensation(zakopane,10,10)===0&&
    Math.abs(Math.hypot(startGateX(5)-initialX,ramp(startGateX(5))-ramp(initialX))-.63)<.005;
})()`));
assert.deepEqual(JSON.parse(storage.get('podmuch-start-gates')),{training:10,contest:10});
run('returnToMenu()');
chooseGate(6);
el('game-mode').events.change({target:{value:'training'}});
chooseGate(6);

el('game-mode').events.change({target:{value:'hotseat'}});
assert.equal(el('hot-seat-settings').hidden,false);
click('hot-seat-players');
const hotSeatInputs=()=>el('hot-seat-list').children.map(row=>row.children[0].children[0]);
click('hot-seat-add');
assert.equal(hotSeatInputs().length,3);
hotSeatInputs().forEach((input,i)=>{input.value=['Ada','Bartek','Celina'][i];input.events.input({target:input});});
assert.deepEqual(JSON.parse(storage.get('podmuch-hot-seat')).names,['Ada','Bartek','Celina']);
click('hot-seat-done');
el('hot-seat-course').events.change({target:{value:'tour'}});
select('hotseat',true);
assert.equal(run('competition.roster.length'),3);
assert.equal(run('competition.events.length'),4);
assert.equal(run('competition.events[0].ko'),false);
for(let venue=0;venue<4;venue++){
  for(const series of ['trial','first','final']){
    assert.equal(run('competition.stage'),series);
    const startWind=run('s.baseWind');
    for(let i=0;i<3;i++){
      assert.equal(el('start-athlete').textContent,['Ada','Bartek','Celina'][i]);
      assert.equal(run('s.baseWind'),startWind);
      run(`complete(${90+i*8})`);
      if(i<2){
        assert.match(el('competition-note').textContent,/Następny skacze/);
        click('again');
      }
    }
    if(series!=='final')click('again');
  }
  assert.equal(run('competition.history.at(-1).result.length'),3);
  assert(run('competition.history.at(-1).result.every(row=>row.jumps.length===2)'));
  if(venue<3)click('again');
}
assert.equal(run('competitionStandings()[0].name'),'Celina');
click('again');
assert.match(el('competition-table-title').textContent,/Klasyfikacja generalna/);
click('round-continue');
assert.equal(run('s.state'),'ready');
run('useHill(zakopane,false,0)');
el('hot-seat-course').events.change({target:{value:'single'}});
select('hotseat',false);
assert(run("competition.events.length===1&&competition.stage==='first'&&activeHill.id==='zakopane'"));
run('returnToMenu()');
el('hot-seat-course').events.change({target:{value:'custom'}});
click('hot-seat-hills');
for(const id of ['vikersund','planica']){
  el('hot-seat-hill-choice').value=id;
  click('hot-seat-hill-add');
}
el('hot-seat-route').children[2].children[0].children[0].events.click();
el('hot-seat-route').children[0].children[0].children[2].events.click();
click('hot-seat-hills-done');
assert.deepEqual(JSON.parse(storage.get('podmuch-hot-seat')).hills,['planica','vikersund']);
run("hotSeatOutfits[0]={suit:'#ff5500',country:'NOR'};hotSeatOutfits[1]={suit:'#0044ff',country:'SLO'};saveHotSeat()");
select('hotseat',false);
assert(run("activeHill.id==='planica'&&competition.events[1].hill.id==='vikersund'"));
assert(run("currentJumper().suit==='#ff5500'&&currentJumper().country==='NOR'"));
run('complete(220)');
click('again');
assert(run("currentJumper().suit==='#0044ff'&&currentJumper().country==='SLO'"));
run('returnToMenu()');
run('useHill(zakopane,false,0)');
el('game-mode').events.change({target:{value:'training'}});

assert(html.includes('<title>SKOKI 2027</title>'));
assert.equal(run('metreValue(70)'), 2.2);
assert.equal(run('metreValue(135)'), 1.6);
assert.equal(run('distancePoints(zakopane,131)'), 70.8);
assert.equal(run('distancePoints({k:200},200)'), 120);
assert.equal(run('windCompensation(zakopane,1)'), -10.8);
assert.equal(run('windCompensation(zakopane,-1)'), 16.2);
const officialJumps=[
  // Predazzo HS107, Ilya Mizernykh, Olympic first round: FIS 2026JP3188RL1.
  // https://medias3.fis-ski.com/pdf/2026/JP/3188/2026JP3188RL1.pdf
  {hill:{k:98,hs:107,windFactor:9},distance:100,marks:[17,17,17,17,17],wind:-.15,gate:0,expected:[64,51,2,117]},
  // Willingen HS147, Domen Prevc, World Cup first round: FIS 2026JP3130RL.
  // https://medias3.fis-ski.com/pdf/2026/JP/3130/2026JP3130RL.pdf
  {hill:{k:130,hs:147,windFactor:11.70},distance:147,marks:[19.5,19.5,19.5,19.5,19.5],wind:1.32,gate:4.4,expected:[90.6,58.5,-15.4,138.1]},
  // Oberstdorf HS235, Philipp Raimund, Ski Flying World Championships first round: FIS 2026JP3294RL.
  // https://medias2.fis-ski.com/pdf/2026/JP/3294/2026JP3294RL.pdf
  {hill:{k:200,hs:235,windFactor:14.4,tailwindFactor:21.6},distance:201.5,marks:[17,17.5,18,17.5,17.5],wind:-.80,gate:0,expected:[121.8,52.5,17.3,191.6]}
];
for(const {hill,distance,marks,wind,gate,expected} of officialJumps) {
  const actual=run(`(() => {
    const hill=${JSON.stringify(hill)};
    const distance=distancePoints(hill,${distance});
    const style=trimmedJudgeMarks(${JSON.stringify(marks)}.map(score=>({score,excluded:false}))).points;
    const wind=windCompensation(hill,${wind});
    return [distance,style,wind,totalJumpPoints(distance,style,wind,${gate})];
  })()`);
  assert.deepEqual([...actual],expected);
}

assert.equal(run("targetDistance({wind:0,windTarget:{leader:117,previous:0}},zakopane)"),125.5);
assert.equal(run("targetDistance({wind:0,windTarget:{leader:240,previous:123}},zakopane)"),125.5);
assert.equal(run("targetDistance({wind:0,windTarget:{record:139}},zakopane)"),139.5);
assert(run("targetDistance({wind:1,windTarget:{leader:117,previous:0}})>targetDistance({wind:-1,windTarget:{leader:117,previous:0}})"));
run(`(() => {
  const field=onlineRoundField({round:2,event:1,you:'b',index:1,order:['a','b','c'],
    players:['a','b','c'].map(id=>({id,profile:{name:id}})),
    results:[{player:'a',round:2,points:333},{event:1,player:'a',round:1,points:120},
      {event:1,player:'a',round:2,points:112.6},{event:1,player:'b',round:1,points:123},
      {event:1,player:'c',round:1,points:125}]});
  showFinalResult($('final-result'),{finalField:field,points:111});
})()`);
assert.equal(el('final-result').textContent,'Obejmujesz prowadzenie o 1,4 pkt · Z 2. na 1. miejsce · Został 1 skok');
run(`(() => {
  const room={round:1,event:1,you:'c',current:'b',index:1,order:['a','b','c'],
    players:['a','b','c'].map(id=>({id,profile:{name:id}})),hill:zakopane,wind:0,
    results:[{event:0,player:'a',round:1,points:333},{event:1,player:'a',round:1,points:117},
      {event:1,player:'b',round:0,points:250}]};
  const field=onlineRoundField(room,'b');
  onlineJump={round:1,field,previousHill:activeHill};
  init(0);start();
  if(s.finalField||targetDistance(s)!==125.5) throw Error('Cel w pierwszej serii online');
  onlineJump=null;
  startOnlineLive(room,{name:'b',country:'POL'},true);
  if(targetDistance(onlineLive.actor)!==125.5) throw Error('Brak celu u widza');
  endOnlineLive();
  if(finalLead(onlineRoundField({...room,index:0}))) throw Error('Cel przed pierwszym wynikiem');
  if(onlineRoundField({...room,round:0})) throw Error('Cel w treningu');
})()`);
assert.equal(el('start-lead-distance').textContent,'≈ 125,5 m');
assert.equal(el('gate-leader-name').textContent,'a');
assert.equal(el('gate-standings-top-rows').children.length,1);
assert.equal(el('gate-own-points').textContent,'0,0 pkt');
run(`(() => {
  const jump={bib:1,name:'Rywal',points:117};
  const earlier=[{bib:0,points:112},{bib:1,points:120}];
  competition={stage:'first',active:{bib:0},index:0,events:[{}],jumps:new Map([[1,jump]])};
  const actor={state:'waiting',wind:0,windTarget:leadTargetReference()};
  if(targetDistance(actor)!==125.5) throw Error('Cel w konkursie lokalnym');
  updateWindTarget(actor);
  competition.stage='second';
  competition.events[0].first=earlier;
  const combined=leadTargetReference();
  if(combined.leader!==237||combined.previous!==112) throw Error('Cel w wieloseryjnym konkursie kariery');
  competition=null;
})()`);
assert.equal(el('start-lead-target').hidden,false);
assert.equal(el('start-lead-distance').textContent,'≈ 125,5 m');

assert.equal(run("targetDistance({state:'flight',flightStart:1,tick:2,wind:1,windTarget:{leader:117,previous:0}})"),
  run("targetDistance({wind:1,windTarget:{leader:117,previous:0}})"));

assert(run(`(() => {
  const faces=[];
  drawLeadLine({wind:0,windTarget:{record:130}},faces);
  if(faces.length) return false;
  drawLeadLine({wind:0,windTarget:{leader:117,previous:0}},faces);
  const next=[];
  drawLeadLine({wind:0,windTarget:{leader:117,previous:0}},next);
  return faces.length>0&&faces[0]===next[0]&&faces.every(face=>face.color==='#1184e9'||face.color==='#68dcff');
})()`));
run('updateWind({wind:-1,windSide:0})');
assert.equal(el('wind-arrow').style.transform,'rotate(-180.0deg)');
run('updateWind({wind:1,windSide:0})');
assert.equal(el('wind-arrow').style.transform,'rotate(0.0deg)');
run('updateWind({wind:0,windSide:1})');
assert.equal(el('wind-arrow').style.transform,'rotate(-90.0deg)');
run('updateWind({wind:2.4,windSide:0})');
assert.equal(el('wind').textContent,'2,4');
assert.equal(el('wind-level-fill').style.width,'60%');
assert.equal(el('wind-arrow').dataset.calm,'false');
run('updateWind({wind:8,windSide:0})');
assert.equal(el('wind-level-fill').style.width,'100%');
run('updateWind({wind:.04,windSide:0})');
assert.equal(el('wind').textContent,'0,0');
assert.equal(el('wind-level-fill').style.width,'0%');
assert.equal(el('wind-arrow').dataset.calm,'true');
assert.equal(el('wind-picture').dataset.windFrom,undefined);
assert(run(`
  const koRows=Array.from({length:50},(_,i)=>({bib:i+1,points:i===0||i===49?80:i<25?210+i:100+i,
    distance:125,fall:false,windPoints:0}));
  const koCut=cutForFinal(koRows,{ko:true,entry:koRows,hill:zakopane});
  koCut.length===30&&koCut.some(row=>row.bib===50)&&!koCut.some(row=>row.bib===1)
`));

select('contest', true);
assert.equal(run('competition.stage'), 'trial');
run('complete(130)');
assert.equal(run('competition.history.length'), 0);
assert.equal(el('again-label').textContent, 'Do kwalifikacji');
click('again');
assert.equal(run('competition.stage'),'qual');
assert.equal(run('cpuShow?cpuActor().windTarget:s.windTarget'),null);
finishCpu();
run('complete(141)');
finishCpu();
assert.equal(run('competition.events[0].qual.length'),51);
assert(run('competition.events[0].entry.length>=50'));
openClassification();
assert.equal(el('panel').open,true);
assert.equal(el('panel-title').textContent,'Kwalifikacje');
assert.equal(el('competition-rows').children.length,51);
assert.equal(el('cpu-panel').hidden,true);
assert(run(`(() => {
  const presentation=cpuShow;
  cpuShow??={time:0};
  const draw=render,snow=drawSnow,wind=updateWind,time=cpuShow.time;
  let calls=0;
  try {
    render=drawSnow=updateWind=()=>{calls++;};
    frame(1000);
    return calls===0&&cpuShow.time===time;
  } finally {render=draw;drawSnow=snow;updateWind=wind;cpuShow=presentation;}
})()`));
next();
assert.equal(run('competition.stage'),'first');
const jumpsBeforePlayer = run('competition.order.findIndex(row=>row.human)');
finishCpu();
assert.equal(run('competition.jumps.size'),jumpsBeforePlayer);
const bibNumber=run('competition.events[0].qual.findIndex(row=>row.human)+1');
assert.equal(run('currentJumper().bibNumber'),bibNumber);
run('complete(141,false,1)');
assert.equal(run('s.windPoints'), -10.8);
assert.equal(run('roundResults(competition.order,competition.stage).length'),jumpsBeforePlayer+1);
const first = run('s.points');
finishCpu();
assert.equal(run('competition.next'), 'final');
openClassification();
assert.equal(el('panel-title').textContent,'1. seria');
next();
assert(run(`cpuShow.row.bib===competition.order[0].bib&&
  competition.order[0].points===Math.min(...competition.events[0].finalists.map(row=>row.points))`));
assert.equal(run('competition.jumps.size'),0);
assert(run(`(() => {
  const {approach,flight,row}=cpuShow;
  const first=cpuActor(approach),middle=cpuActor(approach+flight/2);
  const last=cpuActor(approach+flight),after=cpuActor(approach+flight+.0001);
  return first.z===0&&Math.abs(last.z-after.z)<.001&&Number.isFinite(middle.vz)&&
    first.wind!==middle.wind&&Math.abs(last.flightWind/flight-row.wind)<1e-8;
})()`));
click('cpu-tv');
assert.equal(run('broadcastCPU'),false);
click('cpu-tv');
assert.equal(run('broadcastCPU'),true);
click('cpu-close');
assert.equal(run('currentJumper().bibNumber'),bibNumber);
assert.equal(run('s.windTarget.previous'),first);
run('complete(143)');
assert.equal(el('panel').open,false);
assert.equal(el('result').hidden,false);
assert.equal((el('judges').innerHTML.match(/class="tv-judge/g)||[]).length,5);
finishCpu();
assert.equal(run('competition.events[0].result.find(row=>row.bib===0).points'), Math.round((first + run('s.points')) * 10) / 10);
openClassification();
assert.equal(el('panel-title').textContent,'Wyniki konkursu');
assert.equal(run('ceremony'),null);
click('round-podium');
assert.equal(el('panel').open,false);
click('podium-close');
assert.equal(el('panel').open,true);
assert.equal(el('panel-title').textContent,'Wyniki konkursu');
next();
assert.equal(run('competition'), null);

assert.equal(run('cupCalendar.length'),27);
assert.equal(run('podiumPrize([{place:1}],1)'),15000);
assert.equal(run('podiumPrize([{place:1},{place:1}],1)'),13250);
assert.equal(run('new Set(cupCalendar.map(row=>row.hill.id)).size'),17);
assert.equal(run("cupCalendar.find(row=>row.hill.id==='lahti').hill.hs"),100);
assert.equal(run("starterHills.find(row=>row.id==='lahti-duza').hs"),130);
for (const [mode, count] of [['cup', 27], ['tour', 4]]) {
  select(mode, true);
  for (let index = 0; index < count; index++) {
    assert.equal(run('competition.stage'), 'trial');
    assert.equal(run('currentJumper().yellowBib'),mode==='cup'&&index>0);
    run('complete(activeHill.hs-3)');
    assert.equal(run('competition.history.length'), index);
    click('again');
    const special = run('competition.events[competition.index].previousResults||competition.events[competition.index].seasonFinal');
    if(special) {
      assert.equal(run('competition.stage'),'first');
      if(run('competition.events[competition.index].previousResults')) {
        assert(run('competition.order.at(-1).bib===competition.history.at(-1).result[0].bib'));
      } else {
        assert(run('competition.order.length>=30&&competition.order.length<=34'));
      }
    } else {
      assert.equal(run('competition.stage'), 'qual');
      if(mode==='cup') {
        assert.equal(run('competition.order.length'),51);
        if(index===0) assert(run(`competition.order.every((row,i,order)=>i===0||
          competitionRandom(order[i-1].bib,'start-order')()<=competitionRandom(row.bib,'start-order')())`));
        else assert.equal(run('competition.order.at(-1).bib'),
          run(`(() => {
            const past=competition.history.filter(event=>isFlyingHill(event.hill));
            return competitionStandings(isFlyingHill(activeHill)&&past.length?past:competition.history)[0].bib;
          })()`));
        if(index===1) {
          assert.equal(run('competition.order.at(-1).bib'),0);
          assert.equal(el('cpu-panel').hidden,false);
          assert(run('Math.abs(cpuShow.takeoffSpeed-referenceInrunSpeed(activeHill))<.19'));
          const before=run('competition.jumps.size');
          run(`(() => {
            const draw=render;
            render=()=>{};
            try {
              cpuShow.time=cpuShow.approach+cpuShow.flight-.005;
              last=1000;frame(1020);
            } finally {render=draw;}
          })()`);
          assert.equal(run('competition.jumps.size'),before+1);
          click('cpu-skip');
          assert.equal(run('competition.jumps.size'),before+1);
        }
        finishCpu();
      }
      run('complete(activeHill.hs+20)');
      if(mode==='cup') finishCpu();
      assert(run('competition.events[competition.index].entry.length>=(isFlyingHill(activeHill)?40:50)'));
      if(mode==='cup'&&index===1) {
        openClassification();
        assert.equal(el('panel-title').textContent,'Kwalifikacje');
        const player=el('competition-rows').children.find(row=>row.className==='player');
        assert.equal(player.children[3].textContent,'90,0');
        assert.equal(player.children[4].textContent,run('num(s.stylePoints)'));
        assert(el('competition-rows').children.some(row=>row.className!== 'player'&&/^\d+,\d$/.test(row.children[3].textContent)));
        click('round-details');
        assert.equal(el('panel').open,false);
        assert.equal(el('result').hidden,false);
        click('competition-table');
        assert.equal(el('panel').open,true);
      }
      next();
    }
    assert.equal(run('competition.stage'), 'first');
    if(mode==='cup') {
      if(run('competition.events[competition.index].ko')) {
        assert(run(`(() => {
          const {entry}=competition.events[competition.index];
          return competition.order.every((row,i)=>row.bib===entry[i%2?24-Math.floor(i/2):25+Math.floor(i/2)].bib);
        })()`));
      }
      finishCpu();
    }
    if (index === 0) {
      assert.equal(run('competition.events[0].ko'),mode==='tour');
      assert(el('start-hill').textContent.includes('1. seria'));
    }
    run('complete(activeHill.hs+20)');
    if(mode==='cup') finishCpu();
    assert.equal(run('competition.next'), 'final');
    openClassification();
    assert.equal(el('panel-title').textContent,'1. seria');
    assert(el('competition-rows').children.some(tr=>tr.className==='player'&&tr.children[1].textContent.includes('Awans')));
    next();
    finishCpu();
    assert.match(el('gate-leader-points').textContent,/^Lider · /);
    assert.match(el('wind-target-value').textContent,/^≈ .* m$/);
    run('complete(activeHill.hs+20)');
    finishCpu();
    assert.equal(run('competition.history.length'), index + 1);
    assert.match(el('final-result').textContent,/Wygrywasz o .* pkt/);
    openClassification();
    assert.equal(el('panel').open,true);
    click('round-podium');
    if(mode==='cup') assert(run('podiumActor(ceremony.medallists[0],0).appearance.yellowBib'));
    assert.equal(run('ceremony.medallists.length'),3);
    if(index===0) assert(run(`(() => {
      const row=ceremony.medallists[0],rig={};
      const sample=time=>{
        const actor={...podiumActor(row,0),tick:time};
        skier(actor,rig);
        return rig.joints.forearmL[1][1];
      };
      const idle=sample(0),raised=sample(1.6),rest=sample(5.95),photo=sample(7.6);
      return raised-idle>.55&&Math.abs(idle-rest)<.001&&photo-idle>.43;
    })()`));
    assert(run(`ceremony.medallists.every((row,i)=>{
      const rig={};const faces=skier(podiumActor(row,i),rig);
      const [hip,knee]=rig.joints.thighL,[,boot]=rig.joints.shinL;
      const cheque=competition.mode==='cup'?row.cheque?.endsWith(' EUR'):row.cheque===null;
      return Math.abs(hip[2]-knee[2])<.01&&Math.abs(hip[2]-boot[2])<.01&&faces.length>100&&cheque;
    })`));
    assert(run("competition.events[competition.index].result[0].jumps.length===2"));
    click('podium-close');
    if (index + 1 < count) next();
  }
  const score = run('competitionStandings().find(row=>row.bib===0).points');
  const expected = run(`tenth(competition.history.reduce((sum,event)=>{
    const row=event.result.find(row=>row.bib===0);
    return sum+(competition.mode==='cup'?cupPoints[row.place-1]:row.points);
  },0))`);
  assert.equal(score, expected);
  assert(el('panel-body').innerHTML.includes('id="round-continue">Menu główne'));
  next();
  assert.equal(run('activeHill.id'), mode==='cup'?'planica':'bischofshofen');
  run('useHill(zakopane,false,0)');
}

select('tour', false);
run('complete(30,true)');
assert.equal(run('competition.next'), 'event');
assert.equal(run('competition.history[0].result.some(row=>row.bib===0)'), false);
assert(el('competition-note').textContent.includes('Brak awansu'));
assert.equal(el('panel').open,false);
openClassification();
assert.equal(el('panel').open,true);
next();
assert.equal(run('activeHill.id'), 'garmisch');
click('return-menu');
assert.equal(run('activeHill.id'), 'garmisch');
run('useHill(zakopane,false,0)');
run(`athleteRoster=[normalizeAthlete({name:'Gracz drugi',country:'AUT',suit:'#123456'})];cupGuestSlots.add(0);`);
el('cup-difficulty').events.change({target:{value:'hard'}});
assert.equal(JSON.parse(storage.get('podmuch-cup-difficulty')),'hard');
select('cup',true);
assert.equal(run('competition.roster.filter(row=>!row.human).length'),50);
assert.equal(run('new Set(competition.roster.filter(row=>!row.human).map(row=>row.name)).size'),50);
assert(run("competition.roster.some(row=>row.name==='Kacper Tomasiak'&&row.country==='POL')"));
assert.equal(run('competition.difficulty'),'hard');
const strength=run(`['easy','medium','hard'].map(level=>{
  competition.difficulty=level;
  return competition.roster.filter(row=>!row.human).reduce((sum,row)=>sum+simulatedJump(row,'qual',activeHill).points,0);
})`);
assert(strength[0]<strength[1]&&strength[1]<strength[2]);
run('complete(activeHill.hs)');
assert.equal(run('competition.next'),'player');
click('again');
assert.equal(el('start-athlete').textContent,'Gracz drugi');
run('complete(activeHill.hs)');
assert.equal(run('recording.athlete.suit'),'#123456');
click('again');
assert.equal(run('competition.stage'),'qual');
for(let i=0;i<2;i++) {
  finishCpu();
  run('complete(competition.active.bib===0?activeHill.hs+20:20,competition.active.bib===-1)');
}
finishCpu();
assert.equal(run('competition.events[0].qual.length'),52);
assert.equal(run('competition.next'),'first');
next();
finishCpu();
assert.equal(run('competition.active.bib'),0);
run('complete(activeHill.hs+20)');
finishCpu();
next();
finishCpu();
assert.equal(run('competition.stage'),'final');
run('complete(activeHill.hs+20)');
finishCpu();
assert.equal(run('competitionStandings().filter(row=>row.human).length'),2);
assert.equal(run("competitionStandings().find(row=>row.bib===-1).points"),0);
click('round-menu');
el('cup-difficulty').events.change({target:{value:'easy'}});
select('cup',false);
for(const stage of ['qual','first','final']) {
  assert.equal(run('competition.stage'),stage);
  for(let i=0;i<2;i++) {
    finishCpu();
    run('complete(activeHill.hs+(competition.active.bib===0?25:24))');
  }
  finishCpu();
  if(stage!=='final') next();
}
assert.equal(run('competition.history[0].result.filter(row=>row.human).length'),2);
assert(run('competitionStandings().filter(row=>row.human).every(row=>row.points>0)'));
click('round-menu');
for(const [rivals,count,qualify,final,expected] of [
  ['fisCup',24,18,14,'Mateusz Mysza'],
  ['continentalCup',26,22,16,'Łukasz Łukaszczyk']
]) {
  run(`
    globalThis.lowerCheckpoint=null;
    globalThis.lowerResult=null;
    globalThis.beginLower=(checkpoint=null)=>startCareerAttempt({
      profile:athlete,hill:zakopane,race:{},rivals:${JSON.stringify(rivals)},level:'easy',
      format:{count:${count},qualify:${qualify},final:${final},rounds:2},seed:1931,checkpoint,onReturn(){},
      onResult(_jump,result,round){lowerResult=result;lowerCheckpoint=round;return 'saved';}
    });
    beginLower();
  `);
  const roster=run('competition.roster');
  assert.equal(roster.length,count);
  assert.equal(new Set(roster.map(row=>row.bib)).size,count);
  assert(roster.some(row=>row.country==='POL'&&row.name===expected));
  if(rivals==='continentalCup') {
    assert(!roster.some(row=>row.name==='Domen Prevc'));
    assert(roster.some(row=>row.name==='Rok Masle'));
    assert(run("worldCupRivals.some(([,name])=>name==='Domen Prevc')"));
  }
  assert(run('competition.roster.slice(1).every(row=>careerRivals[careerAttempt.rivals].some(([country,name])=>row.country===country&&row.name===name))'));
  assert(run('cpuShow&&!cpuShow.row.human&&s.state==="ready"'));
  assert.equal(el('cpu-close').textContent,'Do mojego skoku');
  click('cpu-skip');
  assert.equal(run('competition.jumps.size'),1);
  click('cpu-table');
  assert.equal(el('competition-rows').children.length,1);
  el('panel').close();
  finishCpu();
  assert.equal(run('s.state'),'waiting');
  run('complete(150)');
  assert.equal(run('competition.events[0].entry.length'),qualify);
  run("$('panel').close();returnToMenu();beginLower(lowerCheckpoint)");
  assert.equal(run('competition.stage'),'first');
  assert.deepEqual(run('competition.roster.map(row=>row.name).join("|")'),roster.map(row=>row.name).join('|'));
  finishCpu();
  run('complete(150)');
  assert.equal(run('competition.events[0].finalists.length'),final);
  next();
  finishCpu();
  run('complete(150)');
  finishCpu();
  assert.equal(run('lowerResult.place'),1);
  run("$('panel').close();returnToMenu();");
}
run(`
  let finalCheckpoint,finalPlacement=null,finalSaves=0;
  const finalAttempt={profile:athlete,hill:zakopane,race:{},level:'medium',
    format:{count:16,qualify:0,final:12,rounds:2},seed:1931,onReturn(){},
    onResult(jump,result,round) {
      if(!result) {finalCheckpoint=round;return 'saved';}
      if(++finalSaves===1) return 'retry';
      finalPlacement={place:result.place,distance:jump.distance};
      return 'saved';
    }};
  const fifthStart=createCareerCompetition(finalAttempt);
  const fifthEvent=fifthStart.events[0];
  fifthEvent.first=rankScores(fifthStart.roster.map((row,i)=>({...row,startNumber:i+1,
    points:i===0?122:i<=4?131-i:117-i,distance:130-i,windPoints:0,takeoffSpeed:25})));
  fifthEvent.finalists=fifthEvent.first.slice(0,12);
  fifthStart.next='final';
  startCareerAttempt({...finalAttempt,checkpoint:JSON.parse(JSON.stringify(fifthStart,(_,value)=>value instanceof Map?[...value]:value))});
`);
finishCpu();
assert.equal(run('s.finalField.startPlace'),5);
run('complete(132)');
assert.equal(run('competition.next'),'round');
assert.equal(run('competition.events[0].result'),undefined);
assert.equal(run('competition.order.length-competition.jumps.size'),4);
assert.equal(el('result').hidden,false);
assert.equal(el('final-result').hidden,true);
assert.match(el('competition-note').textContent,/Skoki do końca: 4/);
assert.equal(run('finalCheckpoint.finalJump.distance'),132);
assert.equal(run('finalSaves'),0);
run('returnToMenu();startCareerAttempt({...finalAttempt,checkpoint:finalCheckpoint})');
for(let i=4;i>0;i--) {
  assert.equal(run('competition.events[0].result'),undefined);
  assert.equal(run('competition.order.length-competition.jumps.size'),i);
  assert.equal(run('cpuShow.row.bib'),i);
  if(i===4) run(`(() => {
    const draw=render;
    try {
      render=()=>{};
      last=1000;
      cpuShow.time=cpuShow.approach+cpuShow.flight-.005;
      frame(1020);
      cpuShow.time=cpuShow.duration-.005;
      frame(1040);
    } finally {render=draw;}
  })()`);
  else click('cpu-skip');
}
assert.equal(run('competition.next'),'end');
assert.equal(el('panel-title').textContent,'Wyniki konkursu');
const finalPlayerRow=el('competition-rows').children.find(row=>row.className==='player');
assert.equal(finalPlayerRow.children[0].textContent,run("competition.events[0].result.find(row=>row.human).place+'.'"));
assert.doesNotMatch(el('panel-body').innerHTML,/round-player-breakdown|round-final-result/);
assert.match(el('round-career-save-status').textContent,/Nie zapisano wyniku/);
assert.equal(run('finalSaves'),1);
click('round-continue');
assert.equal(el('panel').open,true);
assert.equal(run('finalSaves'),2);
assert.equal(run('finalPlacement.distance'),132);
assert.equal(run('finalPlacement.place'),run('competition.events[0].result.find(row=>row.human).place'));
next();
run(`
  let savedFlying=null;
  function beginFlying(checkpoint=null) {
    const hill=starterHills.find(item=>item.id==='planica');
    startCareerAttempt({profile:athlete,hill,race:{rounds:4,medals:'flying'},level:'medium',
      format:{count:50,qualify:40,final:30,rounds:4},seed:1930,checkpoint,onReturn(){},
      onResult(_jump,result,round){savedFlying=round;return 'saved';}});
  }
  beginFlying();
`);
for(const stage of ['qual','first','second','third','final']) {
  assert.equal(run('competition.stage'),stage);
  finishCpu();
  run('complete(247)');
  if(stage==='qual') assert.equal(run('competition.events[0].entry.length'),40);
  if(stage==='second') {
    assert.equal(run('competition.events[0].second.length'),40);
    assert.equal(run('competition.events[0].finalists.length'),30);
    assert.equal(run('savedFlying.next'),'third');
    run("$('panel').close();returnToMenu();beginFlying(savedFlying);");
  } else if(stage!=='final') next();
  else finishCpu();
}
assert(run(`(() => {
  const row=competition.events[0].result.find(item=>item.human);
  return row.jumps.length===4&&row.points===tenth(row.jumps.reduce((total,jump)=>total+jump.points,0));
})()`));
next();
run('beginFlying()');
finishCpu();
run('complete(247)');
next();
finishCpu();
run('complete(110,true)');
next();
finishCpu();
run('complete(110,true)');
assert.equal(run('competition.next'),'end');
assert.equal(run('competition.events[0].result.find(row=>row.human).jumps.length'),2);
assert.equal(run('competition.events[0].result[0].jumps.length'),4);
next();
run(`
  function autoCareer(difficulty,race,hill,ability,stability=1) {
    return simulateCareerContest({profile:athlete,hill,race,level:'medium',difficulty,
      format:{count:51,qualify:race.ko?50:40,final:30,rounds:race.rounds??2},seed:1930},
      {ability,stability,fall:0,style:4}).result;
  }
  const easyAuto=autoCareer('easy',{},zakopane,.6);
  const mediumAuto=autoCareer('medium',{},zakopane,.6);
  const hardAuto=autoCareer('hard',{},zakopane,.6);
  const koAuto=autoCareer('medium',{ko:true},tourHills[0],.92,0);
  const autoFlying=autoCareer('medium',{rounds:4},starterHills.find(hill=>hill.id==='planica'),.92,0);
  const belowCut=autoCareer('hard',{},zakopane,.08,0);
`);
assert(run('(easyAuto.place??99)<(mediumAuto.place??99)&&(mediumAuto.place??99)<(hardAuto.place??99)'));
assert(run("JSON.stringify(mediumAuto)===JSON.stringify(autoCareer('medium',{},zakopane,.6))"));
assert(run("koAuto.jumps.map(row=>row.stage).join()==='qual,first,final'&&koAuto.scores.some(([bib])=>bib===0)"));
assert(run("autoFlying.jumps.map(row=>row.stage).join()==='qual,first,second,third,final'"));
assert(run('belowCut.unfinished&&belowCut.jumps.length===1&&belowCut.rivals.length>0'));
assert.equal(run('competition'),null);
const hardScaling=run(`
  (() => {
    const hill={...zakopane,k:35,hs:45};
    const attempt={profile:athlete,hill,race:{},level:'easy',format:{count:12,qualify:0,final:8,rounds:2}};
    function sample(difficulty,chapter) {
      let reach=0,wins=0;
      for(let seed=10;seed<34;seed++) {
        competition=createCareerCompetition({...attempt,difficulty,chapter,seed});
        const rivals=competition.roster.filter(row=>!row.human).map(row=>simulatedJump(row,'first',hill));
        reach+=rivals.reduce((sum,row)=>sum+(row.distance+row.windPoints/metreValue(hill.k)-hill.k)/(hill.hs-hill.k),0)/rivals.length;
        const averageJump=totalJumpPoints(distancePoints(hill,42),50,0);
        if(rivals.every(row=>row.points<averageJump)) wins++;
      }
      return {reach:reach/24,wins};
    }
    const standard=sample('medium',0),hard=sample('hard',0),elite=sample('hard',5);
    competition=null;
    return {standard,hard,elite};
  })()
`);
assert(hardScaling.hard.reach-hardScaling.standard.reach>.65);
assert(hardScaling.elite.reach-hardScaling.hard.reach>.15);
assert(hardScaling.hard.wins<3&&hardScaling.standard.wins>hardScaling.hard.wins);
assert(run("(autoCareer('hard',{},zakopane,.92,0).place??99)<=30"));
run(`
  let teamCheckpoint=null,teamResult=null;
  function beginTeam(checkpoint=null) {
    startCareerAttempt({profile:athlete,hill:zakopane,race:{team:true},level:'medium',
      format:{count:1,qualify:0,final:8,rounds:2},seed:1938,checkpoint,onReturn(){},
      onResult(_jump,result,round){teamCheckpoint=round;teamResult=result;return 'saved';}});
  }
  beginTeam();
`);
assert(run('cpuShow.row.country==="POL"&&cpuShow.row.name==="Kacper Tomasiak"'));
assert.equal(el('cpu-table').hidden,true);
finishCpu();
assert.equal(run('competition.jumps.size'),35);
assert.match(el('start-hill').textContent,/Polska po 3 skokach.*finału/);
run('complete(165)');
assert.equal(run('teamCheckpoint.events[0].teamFirst.length'),9);
assert.equal(run('teamCheckpoint.events[0].teamFirst.find(row=>row.human).jumps.length'),4);
assert.equal(run('teamCheckpoint.next'),'final');
run("$('panel').close();returnToMenu();beginTeam(teamCheckpoint);");
assert.equal(run('competition.stage'),'final');
finishCpu();
assert.match(el('start-hill').textContent,/Polska po 3 skokach/);
run('complete(160)');
assert.equal(run('teamResult.team.length'),9);
assert.equal(run("teamResult.points===teamResult.team.find(row=>row.country==='POL').points"),true);
next();
run('beginTeam()');
finishCpu();
run('complete(1,true)');
assert(run('teamResult?.team?.length===9&&teamResult.place===9'));
next();
const walkCheck=run(`
  (() => {
    const jumper={state:'result',x:runoutEnd-2.25,y:terrain(runoutEnd),z:0,yaw:0,tick:15};
    const walk=exitSequence(jumper,true);
    const planted=[];
    let peakLift=0;
    for(walk.time=3;walk.time<6;walk.time+=.01) {
      const actor=exitActor(jumper,walk);
      if(!actor.gaitAmount) continue;
      peakLift=Math.max(peakLift,walkFoot(actor,1).lift);
      const phase=actor.gait/walkCycleDistance;
      if(actor.gaitAmount!==1||phase<1.21||phase>1.29) continue;
      const rig={};
      skier(actor,rig);
      const foot=poseRotation(rig,rig.yaw)(rig.joints.bootR[0]);
      planted.push(foot.map((value,i)=>value+rig.origin[i]));
    }
    const slide=planted.length>1?Math.max(...planted.slice(1).map(foot=>Math.hypot(...subtract(foot,planted[0])))):Infinity;
    return {slide,peakLift};
  })()
`);
assert(walkCheck.slide<.001,'Stopa przesuwa się w płaskiej fazie podparcia.');
assert(walkCheck.peakLift>.055,'Brak uniesienia buta w fazie przenoszenia.');
const exits = run(`
  [45,82,140,250].map(hs=>{
    prepareHill({id:'exit-test',name:'Test dojścia',k:Math.round(hs*.89),hs});
    const venue=resultsVenue(),gate=resultsGate(venue);
    const barrierColors=['#b74342','#7899b1','#c94634','#a8312e','#84272d','#df443c','#c63735'];
    const openingBlocked=worldFaces.some(face=>barrierColors.includes(face.color)&&face.list.some(([x,y,z])=>
      x>venue.x-7.5*hillScale&&x<venue.x+3.6*hillScale&&Math.abs(z-venue.z)<.95*hillWidth&&y>venue.y+.05));
    const archBuilt=worldFaces.some(face=>face.color==='#5c819c'&&face.list.every(([x,y,z])=>
      Math.abs(x-gate.x)<=gate.halfWidth+.001&&y>=gate.y+gate.height-gate.beam-.001&&Math.abs(z-gate.z)<.55));
    const passWidth=gate.halfWidth-1.11*gate.post;
    let crossings=0,clearance=Infinity;
    for(const side of [-1,1]) {
      const jumper={state:'result',x:runoutEnd-2.25,y:terrain(runoutEnd),z:side*2.6,yaw:side*.83,tick:15};
      const walk=exitSequence(jumper,true,true);
      updateFootprints(exitActor(jumper,walk),walk);
      if(walk.footprints.length) throw Error('Ślady przed rozpoczęciem chodu');
      for(let t=2.5;t<walk.duration;t+=.032) {
        walk.time=t;
        const actor=exitActor(jumper,walk);
        updateFootprints(actor,walk);
        if(Math.abs(actor.z-gate.z)>2.6) continue;
        for(const face of skier(actor,{})) for(const [x,y,z] of face.list) {
          if(z<gate.z-.105||z>gate.z+.45*venue.prop) continue;
          crossings++;
          clearance=Math.min(clearance,passWidth-Math.abs(x-gate.x),gate.y+gate.height-gate.beam-y);
        }
      }
      walk.time=walk.duration;
      const actor=exitActor(jumper,walk),podium=leaderPodium(venue);
      if(!actor.onPodium||actor.x!==podium.x||walk.footprints.length<2) throw Error('Brak dojścia do podium');
    }
    return {hs,openingBlocked,archBuilt,crossings,clearance};
  })
`);
console.log('Przejście przez bramkę z nartami na skoczniach HS45–250:',exits);
assert(exits.every(exit=>!exit.openingBlocked&&exit.archBuilt&&exit.crossings>0&&exit.clearance>.03));
console.log('Puchar Świata o 27 etapach, przeglądanie skoków CPU, podium i pozostałe tryby.');
