const vm = require('node:vm');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('work/podmuch/dist/index.html','utf8');
const script = html.match(/<script>([\s\S]+)<\/script>/)[1];
assert.doesNotMatch(html,/telemark-track|Ląduj teraz|telemark-vibration/);
assert.match(html,/id="flight-arc"[^]*M7 6 Q80 34 153 6/);
assert.doesNotMatch(html,/id="track"/);
const elements = new Map();
const gradient = {addColorStop(){}};
const snowLines=[];
const draw = new Proxy({}, {get:(_, key)=>key.startsWith('create')?()=>gradient:()=>{}});
const document = {activeElement:null,querySelector:()=>document.getElementById('stage'),createElement:()=>({setAttribute(){},addEventListener(){},getContext:()=>null}),getElementById(id){
  if(!elements.has(id)) elements.set(id,{clientWidth:1280,clientHeight:800,getContext:()=>id==='snow-screen'?{
    clearRect(){snowLines.length=0;},beginPath(){},moveTo(x,y){snowLines.push([x,y]);},lineTo(){},stroke(){},setTransform(){}
  }:draw,style:{},dataset:{},events:{},attrs:{},setAttribute(key,value){this.attrs[key]=String(value);},classList:{toggle(){}},addEventListener(event,listener){this.events[event]=listener;},showModal(){this.open=true;},close(){this.open=false;this.events.close?.();},append(){},focus(){},setPointerCapture(id){this.captured=id;}});
  return elements.get(id);
}};
const storage=new Map();
const events={};
const context = vm.createContext({document,window:{addEventListener:(name,callback)=>events[name]=callback,
  removeEventListener:name=>delete events[name]},localStorage:{getItem:key=>storage.get(key),setItem:(key,val)=>storage.set(key,val)},
  requestAnimationFrame(){},HTMLButtonElement:class {},devicePixelRatio:1,performance,setTimeout,clearTimeout,console});
vm.runInContext(script,context);
assert(vm.runInContext(`
  (() => {
    const actor={state:'result',x:runoutEnd-2.25,y:terrain(runoutEnd),z:0,yaw:0,tick:15};
    const walk=exitSequence(actor,true);
    const steps=walk.steps.filter(step=>step.stage==='walk').slice(5,16);
    const cadence=60*(steps.length-1)/(steps.at(-1).time-steps[0].time);
    if(!(cadence>117&&cadence<125))return false;
    const heights=[];
    for(let i=0;i<120;i++){
      const rig={};
      skier(exitActor(actor,walk,walkStart+steps[0].time+i/60),rig);
      heights.push(rig.joints.torso[0][1]);
    }
    return heights.slice(4).every((height,i)=>Math.abs(height-heights[i])<.032);
  })()
`,context),'Rytm marszu i płynne przenoszenie ciężaru w czasie czterech klatek przy 60 FPS');
assert(vm.runInContext(`
  waxResistance({wax:1},'snow')<0 && waxResistance({wax:1},'clear')>0 &&
  waxResistance({wax:-1},'snow')>0 && waxResistance({wax:-1},'clear')<0 &&
  waxResistance(undefined,'snow')===0 &&
  skiPitchTarget({pitch:8,equipment:{mount:1}},-.3,2)>skiPitchTarget({pitch:8},-.3,2) &&
  skiAerodynamics(31,31,1,1.15).lift>skiAerodynamics(31,31).lift &&
  skiAerodynamics(31,31,1.25).drag>skiAerodynamics(31,31).drag &&
  skiAerodynamics(52,31).lift<skiAerodynamics(33,31).lift
`,context));
const scenarios=vm.runInContext(`
function steerFlight() {
  if(s.state!=='flight') return;
  const error=s.pitch-idealFlightPitch;
  down.delete('up');
  down.delete('down');
  if(error>.4) down.add('down');
  if(error<-.4) down.add('up');
}
function steerInrun() {
  down.delete('left');down.delete('right');
  if(Math.abs(s.inrunLean)>.10) down.add(s.inrunLean<0?'right':'left');
}
function run(wind,timed,land,pitch,delay,landingCountdown=.30) {
  down.clear();init(wind);conditions.weather='clear';start();action();
  let pressed=false;
  for(let i=0;i<3500 && s.state!=='result';i++) {
    if(s.state==='inrun') steerInrun();
    if(timed && s.state==='inrun' && secondsToLip(s)<=step && s.takeoffX===undefined) action();
    if(s.state==='flight') {
      if(delay!==undefined&&!pressed&&s.tick-s.lipTime>=delay) {
        action();
        pressed=true;
      }
      if(pitch===undefined) steerFlight();
      else if(typeof pitch==='function') s.pitch=pitch(s);
      else if(pitch!==null) s.pitch=pitch;
    }
    if(land && s.state==='flight' && s.landCountdown<=landingCountdown && s.landingTime===null) action();
    simulate(step);
    updateHUD();
  }
  if(s.state!=='result') throw new Error('Simulation did not end');
  return {wind,distance:s.distance,landing:s.landing,timing:s.timing,lead:s.takeoffLead,points:s.points,finalSpeed:s.v,finalX:s.x,height:s.maxClearance};
}
const scenarios=[run(0,true,true),run(1.6,true,true),run(-1.6,true,true),run(0,false,false),run(0,true,false,34),run(0,true,true,null)];
init();render(step);
scenarios;
`,context);
console.log(scenarios);
const [neutral, head, tail, missed, unstable, passive]=scenarios;
assert.equal(neutral.landing,'Telemark');
assert(neutral.distance>100 && neutral.distance<145);
assert.equal(neutral.timing,1);
assert(neutral.height>3&&neutral.height<8,'Skoczek powinien lecieć kilka metrów nad terenem');
assert(head.distance>neutral.distance && neutral.distance>tail.distance);
assert(missed.distance<neutral.distance-10);
assert.equal(missed.landing,'Upadek');
assert.equal(unstable.landing,'Upadek');
assert(passive.distance>115&&neutral.distance>passive.distance+3&&neutral.distance<passive.distance+15,
  'Poprawne wybicie powinno dawać stabilny lot z przewagą precyzyjnej korekty.');
assert(scenarios.every(run=>run.finalSpeed===0&&run.finalX<232));
assert(scenarios.slice(0,3).every(run=>Math.abs(run.finalX-229.75)<.001));
assert(unstable.finalX<150);
assert(storage.size===1);
assert(vm.runInContext(`(() => {
  const move=(movementY,movementX=0)=>stage.events.pointermove({
    target:canvas,pointerId:1,pointerType:'mouse',movementY,movementX
  });
  init(0);conditions.weather='snow';start();action();
  down.add('right');
  while(s.tick+step<inrunFocusTime) {move(70);simulate(step);}
  const centered=inrunArcReading(s).marker===.5&&s.inrunMouse===0&&s.v>0;
  down.delete('right');
  while(s.tick<inrunFocusTime+.42) simulate(step);
  move(0,70);
  const horizontalIgnored=s.inrunMouse===0;
  move(-8);simulate(step);
  const partial=s.inrunMouse;
  for(let i=0;i<20;i++) simulate(step);
  const finished=s.inrunMouse;
  move(8);
  return centered&&horizontalIgnored&&partial>.04&&partial<.072&&finished<partial*.5&&s.inrunMouse<0;
})()`,context),'Rozbieg reaguje płynnie na małe ruchy myszy góra–dół po spokojnym starcie');
const inrunTrials=vm.runInContext(`(() => {
  function trial(weather,mode) {
    init(0);conditions.weather=weather;start();action();
    const zone=inrunArcReading(s);
    let outside=0,peak=0;
    while(s.state==='inrun') {
      if(mode==='correct') steerInrun();
      if(mode==='mouse'&&Math.abs(s.inrunLean)>inrunBalanceHalf(s)*.60&&Math.abs(s.inrunMouse)<.025) {
        stage.events.pointermove({target:canvas,pointerId:1,pointerType:'mouse',movementY:8*Math.sign(s.inrunLean)});
      }
      if(mode==='hold') down.add('right');
      if(Math.abs(s.inrunLean)>inrunBalanceHalf(s)) outside++;
      peak=Math.max(peak,Math.abs(s.inrunLean));
      if(secondsToLip(s)<=step) action();
      simulate(step);
    }
    return {speed:s.takeoffSpeed*3.6,outside,peak,zone,timing:s.timing};
  }
  const [clear,snow]=['clear','snow'].map(weather=>
    Object.fromEntries(['idle','correct','mouse','hold'].map(mode=>[mode,trial(weather,mode)])));
  return {clear,snow};
})()`,context);
const {clear:clearRun,snow:snowRun}=inrunTrials;
assert(clearRun.correct.speed>clearRun.idle.speed&&snowRun.correct.speed>snowRun.idle.speed+.55,JSON.stringify(inrunTrials));
assert(clearRun.idle.peak<.31&&snowRun.idle.peak<.41,JSON.stringify(inrunTrials));
assert([clearRun,snowRun].every(group=>group.mouse.outside===0&&Math.abs(group.mouse.speed-group.correct.speed)<.02),
  JSON.stringify(inrunTrials));
assert(clearRun.hold.speed<clearRun.idle.speed-2&&snowRun.hold.speed<clearRun.hold.speed,JSON.stringify(inrunTrials));
assert(snowRun.idle.outside>clearRun.idle.outside&&snowRun.idle.peak>clearRun.idle.peak);
assert(snowRun.correct.zone.right<clearRun.correct.zone.right&&snowRun.correct.zone.marker===.5);
assert([clearRun,snowRun].every(group=>Object.values(group).every(trial=>trial.timing===1)));
const landingResults=vm.runInContext(`(() => {
  const jump=(input,countdown)=>{
    run(0,true,input,undefined,undefined,countdown);
    return {outcome:s.landing,lead:s.landingLead,style:s.stylePoints,feedback:$('feedback').textContent};
  };
  return [jump(true,.30),jump(true,.09),jump(true,.65),jump(true,1.10),jump(true,.04),jump(false)];
})()`,context);
assert.deepEqual(Array.from(landingResults,r=>r.outcome),['Telemark','Telemark','Telemark','Podparcie','Podparcie','Upadek']);
assert(landingResults.slice(1).every(r=>r.style<landingResults[0].style));
assert(landingResults.slice(0,3).every(r=>r.style>=51));
assert.match(landingResults[3].feedback,/Za wczesne lądowanie/);
assert.match(landingResults[4].feedback,/Za późne lądowanie/);
assert.match(landingResults[5].feedback,/Brak reakcji/);
assert(vm.runInContext(`(() => {
  function jump(earlyTelemark) {
    init(0);conditions.weather='clear';start();action();
    while(s.state==='inrun') {
      if(secondsToLip(s)<=step&&s.takeoffX===undefined) action();
      simulate(step);
    }
    while(s.state==='flight'&&s.tick-s.flightStart<1.10) {steerFlight();simulate(step);}
    if(earlyTelemark) action('telemark');
    for(let i=0;i<Math.round(.12/step);i++) {steerFlight();simulate(step);}
    const {stride}=airPose(s);
    const inAir=s.state==='flight'&&s.y>terrain(s.x);
    while(s.state==='flight') {steerFlight();simulate(step);}
    return {stride,inAir,distance:s.distance,touchdown:s.tick,landing:s.landing};
  }
  const normal=jump(false),early=jump(true);
  return early.inAir&&early.stride>.06&&normal.stride===0&&early.touchdown<normal.touchdown-.25&&
    early.distance<normal.distance-5&&early.landing!=='Telemark';
})()`,context),'Wczesny telemark od razu zmienia pozycję i skraca lot, a wynik nadal zależy od kontaktu');
assert(vm.runInContext(`
  resolveLanding(null,'telemark',15,4).outcome==='Upadek'
    &&resolveLanding(.28,'telemark',13.5,4).outcome==='Telemark'
    &&resolveLanding(.28,'telemark',15,4).outcome==='Podparcie'
    &&resolveLanding(.28,'telemark',9,13).outcome==='Podparcie'
    &&resolveLanding(.20,'both',9,13).outcome==='Lądowanie obunóż'
    &&resolveLanding(.28,'telemark',18,4).outcome==='Upadek'
`,context),'Amortyzacja i siła kontaktu powinny wpływać na wynik lądowania');
assert(vm.runInContext(`(() => {
  const x=85,base={x,y:terrain(x),z:0,yaw:0,v:24,tick:4,state:'outrun',outStart:4,
    touchdownX:x,touchdownZ:0,touchdownYaw:0,touchdownVx:24,touchdownSpeed:25,
    touchdownAngle:Math.atan(slope(terrain,x)),touchdownPose:{...poses.approach,angle:0},
    landing:'Upadek',fallSide:1};
  if(resolveLanding(null,'telemark',3,0).outcome!=='Upadek'||resolveLanding(-.01,'both',3,0).outcome!=='Upadek')return false;
  const kinds=[classifyFall(-10,0,'pitch'),classifyFall(12,0,'pitch'),classifyFall(0,-1,'missing')];
  if(new Set(kinds).size!==3)return false;
  return kinds.every(fallKind=>{
    const actor={...base,fallKind};
    const slide=fallSlide(actor,1.2),stop=fallSlide(actor,12);
    if(!(slide.x>x+9&&slide.y<actor.y&&stop.x>=slide.x&&stop.v===0))return false;
    const early={...actor,tick:4+(fallProfiles[fallKind].release[0]+fallProfiles[fallKind].release[1])/2};
    const later={...actor,...slide,tick:5.2};
    if(!looseFallSki(early,1)||looseFallSki(early,-1))return false;
    const a=looseFallSki(later,-1).point(0,.02,0),b=looseFallSki(later,1).point(0,.02,0);
    const rig={};skier(later,rig);
    return Math.hypot(...subtract(a,b))>.8&&[a,b].every(point=>point[1]>=terrain(point[0]))&&
      Object.values(rig.joints).flat(2).every(Number.isFinite);
  });
})()`,context),'Upadki bez komendy lub po kontakcie, zjazd i osobne kinematyki nart');
const longLandings=vm.runInContext(`(() => {
  const jump=(lead)=>{
    run(2.4,true,true,undefined,undefined,lead);
    return [s.distance,s.landing,$('takeoff-hint').textContent];
  };
  return [jump(.30),jump(.09),jump(.65)];
})()`,context);
assert(longLandings.every(([m])=>m>150));
assert.deepEqual(Array.from(longLandings,row=>row[1]),['Telemark','Podparcie','Podparcie']);
assert.deepEqual(Array.from(longLandings,row=>row[2]),['Dobra pozycja pod wiatr','Spóźniony telemark','Za wczesny telemark']);
assert(vm.runInContext(`(() => {
  const normal=resolveLanding(.088,'telemark',8,3);
  const hard=resolveLanding(.088,'telemark',8,3,.10,1.3);
  const safe=resolveLanding(.088,'both',8,3,.10,1.3);
  return normal.outcome==='Telemark'&&hard.outcome==='Podparcie'&&safe.outcome==='Lądowanie obunóż';
})()`,context));
const mouseTrials=vm.runInContext(`(() => {
  const reset=()=>{
    down.clear();init(0);conditions.weather='clear';conditions.trackSnow=0;
    start();action();accumulator=0;
  };
  reset();
  while(s.state==='inrun') simulate(step);
  const lip=s.lipTime;
  const trial=(fps,lead,gap,leg=-1)=>{
    reset();
    // Independent event timestamps, grouped into 30 or 60 Hz render frames.
    const first=lip-lead/1000,presses=[first];
    if(gap!=null) presses.push(first+gap/1000);
    for(let i=0;i<3500&&s.state!=='result';i++){
      if(i%(120/fps)===0) {
        last=1000+s.tick*1000;
        while(presses.length&&presses[0]<s.tick+1/fps){
          const press=presses.shift(),pair=s.takeoffX!==undefined;
          action(pair?'both':'telemark',1000+press*1000,'mouse',pair?0:leg);
        }
      }
      if(s.state==='flight'&&s.landCountdown<=.30&&s.landingTime===null) action();
      simulate(step);
    }
    return {lead:Math.round(s.takeoffLead*1000),timing:timingPercent(),power:s.takeoffPower,
      quality:jumpQuality(s),distance:s.distance,points:s.points,landing:s.landing,hint:$('takeoff-hint').textContent};
  };
  const cases=[[120,45],[12,32],[12,80,1],[12,85],[-48,45],[-90,65],[12,null],[120,86],[12,0],[93,36]];
  const results=[30,60].map(fps=>cases.map(args=>trial(fps,...args)));
  last=0;
  return results;
})()`,context);
assert.deepEqual(mouseTrials[0],mouseTrials[1],'Ta sama para naciśnięć ma dać ten sam wynik w 30 i 60 FPS');
const [earlyMouse,goodMouse,rightFirst,edgeMouse,lateMouse,latePair,singleMouse,slowPair,simultaneous,nearEarly]=mouseTrials[0];
assert.equal(earlyMouse.hint,'Wybij później');
assert.equal(lateMouse.hint,'Wybij wcześniej');
assert.equal(earlyMouse.lead,120);
assert.equal(nearEarly.lead,93);
assert(nearEarly.power===1&&nearEarly.timing>=84&&nearEarly.timing<=86&&
  nearEarly.distance>earlyMouse.distance&&nearEarly.distance<goodMouse.distance);
assert.equal(lateMouse.lead,-48);
assert([goodMouse,rightFirst,edgeMouse,simultaneous].every(r=>r.power===1&&r.timing===100&&r.hint==='Wybicie w punkt'));
assert([earlyMouse,lateMouse,singleMouse].every(r=>r.distance<goodMouse.distance));
assert([singleMouse,slowPair].every(r=>r.power===.5&&r.hint.includes('LPM + PPM')));
assert(latePair.power===1&&latePair.landing==='Telemark');
assert(mouseTrials[0].every(r=>r.landing==='Telemark'));
const lateJumps=vm.runInContext(`[.009,.045,.085,.115,.15].map(delay=>run(0,false,true,undefined,delay))`,context);
assert(lateJumps[0].timing>.83&&lateJumps[0].timing<.92);
assert(lateJumps[0].lead<0&&lateJumps[0].distance>missed.distance+30&&lateJumps[0].distance<neutral.distance);
assert(lateJumps.every((jump,i)=>!i||(jump.distance<=lateJumps[i-1].distance&&jump.timing<lateJumps[i-1].timing)));
assert.equal(lateJumps.at(-1).timing,0);
console.log('Spóźnione wybicia:',lateJumps.map(({lead,timing,distance})=>[lead,Math.round(timing*100),distance]));
assert(vm.runInContext(`
  init(0);start();action();
  while(s.state==='inrun') simulate(step);
  action('telemark',null,'mouse');
  const singlePower=s.timing;
  simulate(step);
  action('both',null,'mouse');
  const appliedBeforeChord=s.appliedTiming;
  simulate(step);
  const smoothResponse=s.appliedTiming>appliedBeforeChord&&s.appliedTiming<s.timing*.5;
  for(let i=0;i<24;i++) simulate(step);
  singlePower>0&&singlePower<=.5&&smoothResponse&&s.appliedTiming>.8&&s.landingTime===null
    &&$('takeoff-result').textContent.includes('spóźnione');
`,context),'Oba przyciski mogą zarejestrować spóźnione wybicie także po zmianie fazy');
assert(vm.runInContext(`
  const grade = lead=>judgeJump({flightError:0,flightLength:4,landingImpact:6,
    landing:'Telemark',landingQuality:landingQuality(lead)}).points;
  const balance=flightBalance({tick:2,flightStart:0,vx:25});
  glideError(balance.center,balance)===0&&glideError(balance.center+balance.half+.5,balance)<.07
    &&glideError(openFlightPitch,balance)>.8&&landingQuality(.27)===1
    &&landingQuality(.015)===0&&landingQuality(.95)===0
    &&grade(.27)>grade(.09)&&grade(.27)>grade(.65);
`,context),'Łagodna korekta w centrum skali i stopniowane noty za telemark');
assert(vm.runInContext(`
init(0);start();action();
while(s.state==='inrun') {
  if(secondsToLip(s)<=step&&s.takeoffX===undefined) action();
  simulate(step);
}
updateHUD();
const openPitch=s.pitch,openHalf=flightBalance(s).half;
let previous=s.pitch,maxChange=0;
while(s.tick-s.flightStart<.94) {
  simulate(step);
  maxChange=Math.max(maxChange,Math.abs(s.pitch-previous));
  previous=s.pitch;
}
updateHUD();
const landedInZone=Math.abs(s.pitch-flightBalance(s).center)<flightBalance(s).half;
const glide=flightBalance(s);
const settles=landedInZone&&s.pitch<openPitch&&maxChange<.35
  &&glide.half<openHalf&&airPose(s).spread>.17;
down.add('down');simulate(step);down.delete('down');
const chosenPitch=s.pitch;
for(let i=0;i<24;i++) simulate(step);
updateHUD();
settles&&s.pitch===chosenPitch&&$('phase').textContent==='Pozycja nośna';
`,context),'Skoczek płynnie wchodzi w lot i zachowuje ręczną korektę');
assert(vm.runInContext(`(()=>{
  const {center,half}=flightBalance(s);
  s.pitch=center+half-.001;
  updateHUD();

  const atEdge=$('hud').dataset.cue==='glide';
  s.pitch=center+half+.1;
  updateHUD();
  const slow=flightBalance({...s,vx:19,vy:0});
  const fast=flightBalance({...s,vx:32,vy:0});
  return atEdge&&fast.half<slow.half&&fast.center<slow.center&&
    $('hud').dataset.cue===''&&$('phase').textContent==='Złóż sylwetkę ←';
})()`,context),'Podpowiedź używa tych samych granic co symulacja, a strefa zmienia się z prędkością');
assert(vm.runInContext(`(() => {
  init(0);start();action();
  down.add('right');
  while(s.tick<1.6)simulate(step);
  down.clear();
  renderInrunArc(s,step);
  const marker=+$('flight-arc-marker').attrs.cx;
  const right=jumperPose(s),left=jumperPose({...s,inrunSway:-s.inrunSway});
  const sample=sway=>{
    const actor={...s,inrunSway:sway},rig={};
    skier(actor,rig);
    return {offset:jumperPose(actor).shoulder[2],contacts:JSON.stringify(rig.skiContacts)};
  };
  const neutral=sample(0),small=sample(.1),opposite=sample(-.1),peak=sample(1);
  if(neutral.offset!==0||small.offset<.024||small.offset!==-opposite.offset||Math.abs(peak.offset-.123)>1e-6)return false;
  if(![small,opposite,peak].every(p=>p.contacts===neutral.contacts))return false;
  const synced=s.inrunSway>0&&s.inrunSway<s.inrunLean&&Math.abs(marker-flightArcX(.5+s.inrunSway*.5))<.01;
  const tilt=right.shoulder[2]>right.head[2]&&right.head[2]>right.hip[2]&&left.shoulder[2]<0;
  while(s.state==='inrun')simulate(step);
  return synced&&tilt&&$('flight-arc').dataset.side===undefined;
})()`,context),'Kulka i sylwetka korzystają z jednego wychylenia, a łuk znika na progu');
assert(vm.runInContext(`(() => {
  const clean={edgeExposure:5,edgeLoss:0,timing:1,trimLoss:0,trimDuration:2,landingQuality:1,landingImpact:5};
  const poor={...clean,edgeLoss:4,trimLoss:1.75,landingQuality:0,timing:.5};
  return jumpQuality(clean).every(n=>n===100)&&jumpQuality(poor).join(',')==='20,50,13,0'&&
    jumpQuality({...clean,trimDuration:0})[2]===null&&jumpQuality({...clean,landingImpact:13})[3]<100;
})()`,context),'Analiza rozróżnia krawędziowanie, moc, lot i kontakt, bez zgadywania brakującego lotu');
const flightTrials=vm.runInContext(`(() => {
  function fly(fps,travel,release=0,wind=0) {
    down.clear();init(wind);conditions.weather='clear';conditions.trackSnow=0;
    start();action();
    while(s.state==='inrun') {
      if(secondsToLip(s)<=.015&&s.takeoffX===undefined) action();
      simulate(step);
    }
    const correction=(pixels,parts)=>{
      for(let i=0;i<parts;i++) steerWithMouse(pixels/parts);
    };
    let early,settled,speed,low;
    for(let i=0;i<1200&&s.state==='flight';i++) {
      if(i===30||i===108) {
        steerWithMouse(20);
        if(i===30) early=s.mousePitch;else settled=s.mousePitch;
        steerWithMouse(-20);
        if(Math.abs(s.mousePitch)>1e-8) throw Error('Mouse reversal drift');
      }
      if(i===108) correction(travel,fps===30?1:6);
      if(i===216) {
        speed=s.vx;updateHUD();low=$('phase').textContent==='Pozycja niska';
        correction(-release,fps===30?1:5);
      }
      if(s.landCountdown<=.30&&s.landingTime===null) action();
      simulate(step);
      if(i%(120/fps)===0) updateHUD();
    }
    return {early,settled,speed,low,distance:s.distance,landing:s.landing,pitch:s.pitch};
  }
  return [30,60].map(fps=>[[0],[90],[90,50],[240],[90,50,1.6],[90,50,-1.6]].map(args=>fly(fps,...args)));
})()`,context);
const [freeFlight,tuck,glide,overTuck,headwindGlide,tailwindGlide]=flightTrials[0];
assert(Math.abs(freeFlight.early-freeFlight.settled)<1e-8&&freeFlight.early<-.5&&freeFlight.early>-1);
assert(tuck.low&&!freeFlight.low&&tuck.speed>freeFlight.speed&&tuck.distance>freeFlight.distance);
assert(glide.distance>tuck.distance&&overTuck.distance<freeFlight.distance);
assert(headwindGlide.distance>glide.distance&&glide.distance>tailwindGlide.distance);
assert(flightTrials[0].every((r,i)=>{
  const other=flightTrials[1][i];
  return r.distance===other.distance&&r.landing===other.landing&&Math.abs(r.pitch-other.pitch)<1e-8;
}),'Dzielenie tego samego ruchu myszy na zdarzenia nie zmienia lotu');
assert(vm.runInContext(`(() => {
  const actor={state:'flight',tick:6,waited:1.1,variableWind:true,baseWind:1.3,baseWindSide:.7};
  const faces=[];
  drawWindStreamers(actor,faces);
  const time=actor.tick+actor.waited;
  const calm=zonedWind(0,0,time,60,terrain(60)+5,0);
  const sample=u=>zonedWind(1.3,.7,time,u*hillScale,terrain(u*hillScale)+4,0);
  const smoothJoins=[0,2,38,75,78,116,123,127,171].every(x=>Math.abs(sample(x-.001).wind-sample(x+.001).wind)<.005);
  return !calm.wind&&!calm.windSide&&smoothJoins&&faces.length>0&&streamers.poles.length===6&&
    streamers.poles.every(({x,y,z,edges})=>{
      const w=zonedWind(1.3,.7,time,x,y,z),[tx,,tz]=edges.at(-1)[0];
      return (x-tx)*w.wind+(tz-z)*w.windSide>0;
    });
})()`,context),'Płynne strefy i kierunek wstążek zgodny z polem wiatru');
assert(vm.runInContext(`(() => {
  const jump={state:'flight',tick:2,flightStart:0,x:60,y:terrain(60)+4,z:0,pitch:9,timing:1,wind:0,
    windSide:1.55,vz:.15,vx:25,vy:-12,takeoffSpeed:25,landCountdown:2};
  const opposite={...jump,windSide:-jump.windSide,vz:-jump.vz};
  const a=airPose(jump),b=airPose(opposite);
  const front=flightSound(jump,{x:1,z:0}),back=flightSound(jump,{x:-1,z:0});
  const high=flightSound({...jump,pitch:17},{x:1,z:0});
  const still=flightSound({...jump,windSide:0},{x:1,z:0});
  const cam={view:0,angle:0,height:0,zoom:100};
  const approach={...jump,y:terrain(60)+.2};
  const eyeHeight=actor=>viewGoal(actor,cam).plannedEye[1]-actor.y;
  return a.hip[2]<0&&a.hip[2]===-b.hip[2]&&a.armCounter>0&&a.armCounter===-b.armCounter&&
    airPose({...jump,landCountdown:0}).armCounter===0&&
    front.pan<0&&front.pan===-back.pan&&front.rush>still.rush&&still.pan===0&&high.tone>front.tone&&
    eyeHeight(approach)>eyeHeight(jump)&&viewGoal(approach,cam).focal<viewGoal(jump,cam).focal;
})()`,context),'Kamera przy zeskoku, przeciwwaga ciała i szum od strony wiatru');
assert(vm.runInContext(`(() => {
  const quiet=snowContactSound({state:'inrun',v:5});
  const quick=snowContactSound({state:'inrun',v:30});
  const lip={state:'flight',tick:1.04,flightStart:1};
  const before=snowContactSound({...lip,tick:.97,timing:1});
  const weak=snowContactSound({...lip,timing:.2});
  const clean=snowContactSound({...lip,timing:1});
  const after=snowContactSound({...lip,tick:1.2,timing:1});
  const touch={state:'outrun',tick:3.05,outStart:3,brake:0,v:25};
  const soft=snowContactSound({...touch,landing:'Telemark',landingImpact:4,landingQuality:1});
  const hard=snowContactSound({...touch,landing:'Podparcie',landingImpact:12});
  return quick.pitch>quiet.pitch&&quick.level<=.05&&before.level===0&&after.level===0&&
    clean.level>weak.level&&clean.pitch>weak.pitch&&hard.level>soft.level&&hard.pitch<soft.pitch;
})()`,context),'Szum torów, dźwięk progu i lądowania wynikają z faktycznego stanu skoku');
const gustTests=vm.runInContext(`(()=>{
  function exercise(wind,counter=false) {
    init(wind,0,true);start();action();
    while(s.state==='inrun') {
      if(secondsToLip(s)<=step) action();
      simulate(step);
    }
    while(s.state==='flight'&&s.tick-s.flightStart<.92) simulate(step);
    s.pitch=idealFlightPitch;
    s.windPitch=0;
    recordFrame();
    let peak=0,largestStep=0,adjustments=0,peakTick=s.tick;
    while(s.state==='flight'&&s.tick-s.flightStart<3.6) {
      const before=s.pitch;
      if(counter&&Math.abs(before-idealFlightPitch)>.75) {
        steerWithMouse(Math.sign(before-idealFlightPitch)*8);
        adjustments++;
      }
      simulate(step);
      largestStep=Math.max(largestStep,Math.abs(s.pitch-before));
      const error=Math.abs(s.pitch-idealFlightPitch);
      if(error>peak) {peak=error;peakTick=s.tick;}
    }
    return {peak,largestStep,adjustments,replayError:Math.abs(replayFrame(peakTick).pitch-idealFlightPitch)};
  }
  return [exercise(0),exercise(.42),exercise(2.1),exercise(2.1,true)];
})()`,context);
const [calmFlight,weakGust,strongGust,counteredGust]=gustTests;
console.log('Wychylenie wiatru i kontra myszą:',gustTests);
assert.equal(calmFlight.peak,0);
assert(weakGust.peak>.2&&weakGust.peak<1);
assert(strongGust.peak>2.4&&strongGust.peak<=2.9&&strongGust.largestStep<.13);
assert.equal(strongGust.peak,strongGust.replayError);
assert(counteredGust.adjustments>0&&counteredGust.peak<1.2);
const cameras=vm.runInContext(`
function capture(index, stage, w, h) {
  init(0);width=w;height=h;cameraSettings.view=index;
  if(stage==='flight') {
    start();action();
    do {if(s.state==='inrun'&&secondsToLip(s)<=step&&s.takeoffX===undefined) action();simulate(step);} while(s.x<51);
  }
  const {plannedEye,plannedAim,focal}=viewGoal();
  const forward=normalize(subtract(plannedAim,plannedEye)),right=normalize(cross(forward,[0,1,0])),up=cross(right,forward);
  const center=[w*(s.state==='ready'&&w>650&&index!==2?.57:.50),h*(index===0?.43:.46)];
  const visible=(p)=>{
    const d=subtract(p,plannedEye),z=dot(d,forward);
    const x=center[0]+dot(d,right)*focal*h/z,y=center[1]-dot(d,up)*focal*h/z;
    return z>.2&&x>0&&x<w&&y>0&&y<h;
  };
  const model=skier();
  return {eye:plannedEye,forward,right,up,focal:focal*h,center,faces:mesh,model,athleteVisible:visible([s.x,s.y+.85,0]),panoramaVisible:[[-83,ramp(-83),0],[0,0,0],[225,terrain(225),0]].every(visible)};
}
[0,1,2,3,4,5,wideCamera].flatMap(i=>['ready','flight'].flatMap(stage=>[[1280,720],[390,740]].map(([w,h])=>({i,stage,w,h,...((({athleteVisible,panoramaVisible})=>({athleteVisible,panoramaVisible}))(capture(i,stage,w,h)))}))));
`,context);
console.log(cameras);
assert(cameras.every(camera=>camera.athleteVisible),'Skoczek powinien być widoczny w każdej kamerze');
assert(cameras.filter(camera=>camera.i===2).every(camera=>camera.panoramaVisible),'Panorama powinna pokazywać trasę');
const takeoffFrames=vm.runInContext(`(() => {
  const saved={...cameraSettings};
  init(0);start();action();
  while(s.state==='inrun'&&s.x < -4) simulate(step);
  const shots=[];
  for(const [w,h] of [[1280,720],[390,740]]) {
    width=w;height=h;
    for(const view of [0,1,3,wideCamera]) {
      Object.assign(cameraSettings,{view,angle:0,height:0,zoom:100});
      cameraReset=true;render(step);
      const forward=normalize(subtract(aim,eye)),right=normalize(cross(forward,[0,1,0])),up=cross(right,forward);
      const project=p=>{
        const delta=subtract(p,eye),depth=dot(delta,forward);
        return {x:shownCenterX+dot(delta,right)*shownFocal*h/(w*depth),y:shownCenterY-dot(delta,up)*shownFocal/depth,depth};
      };
      const jumper=project([s.x,s.y+.82,s.z]);
      const lip=project([0,ramp(0)+.04,0]);
      shots.push({view,w,jumper,lip,centerX:shownCenterX,focal:shownFocal});
    }
  }
  Object.assign(cameraSettings,saved);
  return shots;
})()`,context);
const inFrame=({x,y,depth})=>depth>.25&&x>.03&&x<.97&&y>.03&&y<.97;
assert(takeoffFrames.every(({jumper,lip,centerX})=>inFrame(jumper)&&inFrame(lip)&&centerX===.5),JSON.stringify(takeoffFrames));
assert([1280,390].every(w=>takeoffFrames.find(f=>f.view===7&&f.w===w).focal<takeoffFrames.find(f=>f.view===0&&f.w===w).focal));
events.keydown({code:'Digit2'});
assert.equal(document.getElementById('menu-camera-name').textContent,'Transmisja');
document.getElementById('camera').events.click();
assert(document.getElementById('panel').open);
document.getElementById('zoom').events.input({target:{value:'122'}});
document.getElementById('quality').events.change({target:{value:'2'}});
assert.deepEqual(JSON.parse(storage.get('podmuch-camera')),{view:1,zoom:122,height:0,angle:0,frameX:0,frameY:0,quality:2,adaptive:false});
for(const [profile,quality,adaptive] of [[1,1,true],[0,0,false]]) {
  document.getElementById('quality').events.change({target:{value:String(profile)}});
  const saved=JSON.parse(storage.get('podmuch-camera'));
  assert.equal(saved.quality,quality);
  assert.equal(saved.adaptive,adaptive);
}
document.getElementById('camera-defaults').events.click();
assert.deepEqual(JSON.parse(storage.get('podmuch-camera')),{view:0,zoom:100,height:0,angle:0,frameX:0,frameY:0,quality:1,adaptive:true});
const cameraControl=id=>document.getElementById(id);
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(cameraPreset({zoom:118,height:2,angle:-21}))',context)),
  {zoom:118,height:2,angle:-21,frameX:0,frameY:0});
cameraControl('view').events.change({target:{value:'7'}});
cameraControl('zoom').events.input({target:{value:'118'}});
cameraControl('height').events.input({target:{value:'2'}});
cameraControl('angle').events.input({target:{value:'-21'}});
cameraControl('frameX').events.input({target:{value:'12.5'}});
cameraControl('frameY').events.input({target:{value:'-8'}});
cameraControl('camera-favorite-save').events.click();
const favoriteKey='podmuch-camera-favorite';
const savedFavorite={view:7,zoom:118,height:2,angle:-21,frameX:12.5,frameY:-8};
assert.deepEqual(JSON.parse(storage.get(favoriteKey)),savedFavorite);
cameraControl('view').events.change({target:{value:'6'}});
assert.deepEqual(JSON.parse(storage.get('podmuch-camera-views'))[7],{zoom:118,height:2,angle:-21,frameX:12.5,frameY:-8});
assert.equal(cameraControl('camera-favorite-save').disabled,true);
cameraControl('camera-favorite-save').events.click();
assert.deepEqual(JSON.parse(storage.get(favoriteKey)),savedFavorite);
cameraControl('panel').open=false;
vm.runInContext('init(0);start();',context);
assert.deepEqual(JSON.parse(storage.get('podmuch-camera')),{...savedFavorite,quality:1,adaptive:true});
events.keydown({code:'Digit2'});
assert.equal(cameraControl('menu-camera-name').textContent,'Transmisja');
assert.deepEqual(JSON.parse(storage.get(favoriteKey)),savedFavorite);
cameraControl('camera').events.click();
cameraControl('camera-favorite-clear').events.click();
assert.deepEqual(JSON.parse(storage.get(favoriteKey)),{});
cameraControl('camera-defaults').events.click();
document.getElementById('panel').open=false;
assert.deepEqual(Array.from(vm.runInContext(`(() => {
  const scale=adaptiveRenderScale(),feed=(count,ms)=>{
    for(let i=0;i<count;i++) scale.observe(ms);
    return scale.factor;
  };
  scale.observe(120);
  const stable=feed(80,16.7);
  const reduced=feed(26,49);
  scale.pause();
  const held=scale.factor;
  const restored=feed(210,16.7);
  const floor=feed(280,42);
  scale.reset();
  return [stable,reduced,held,restored,floor,scale.factor];
})()`,context)),[1,.87,.87,1,.56,1]);
const transitions=vm.runInContext(`
function continuity(mode) {
  init(0);width=1280;height=720;cameraSettings.view=0;
  const values=actor=>{
    const pose=jumperPose(actor),goal=viewGoal(actor);
    return {pose:[...Object.keys(poses.tuck).map(key=>pose[key]).flat(),pose.angle],camera:[...goal.plannedEye,...goal.plannedAim],phase:actor.state};
  };
  let old=values(s);
  const boundaries=[];
  start();action();
  for(let i=0;i<4000&&s.state!=='result';i++){
    if(s.state==='inrun'&&secondsToLip(s)<=step&&s.takeoffX===undefined) action();
    if(mode==='fall'&&s.state==='flight') s.pitch=34;
    else steerFlight();
    if((mode==='telemark'||mode==='both')&&s.state==='flight'&&s.landCountdown<=.30&&s.landingTime===null) action(mode);
    if(mode==='support'&&s.state==='flight'&&s.landCountdown<=.04&&s.landingTime===null) action('telemark');
    simulate(step);
    const next=values(s);
    if(!next.pose.every(Number.isFinite)) throw new Error('Invalid joint');
    if(old.phase!==next.phase) {
      const delta=(a,b)=>Math.max(...a.map((v,k)=>Math.abs(v-b[k])));
      boundaries.push([old.phase,next.phase,delta(old.pose,next.pose),delta(old.camera,next.camera)]);
    }
    old=next;
  }
  return {result:s.landing,boundaries};
}
['telemark','both','support','fall'].map(continuity);
`,context);
console.log(JSON.stringify(transitions));
assert.deepEqual(Array.from(transitions,t=>t.result),['Telemark','Lądowanie obunóż','Podparcie','Upadek']);
for(const {boundaries} of transitions) {
  assert.equal(boundaries.length,4);
  assert(boundaries.every(([, ,jointDelta,cameraDelta])=>jointDelta<.044&&cameraDelta<.33),'Skok pozy albo kamery przy zmianie fazy');
}
const orbit=vm.runInContext(`
const testShots=[];
for (const phase of ['ready','flight','result']) {
  init(0);width=1280;height=720;
  if(phase!=='ready') {
    start();action();
    while(phase==='result'?s.state!=='result':s.x<61) {
      if(s.state==='inrun'&&secondsToLip(s)<=step&&s.takeoffX===undefined) action();
      if(s.state==='flight'&&s.landCountdown<=.30&&s.landingTime===null) action();
      simulate(step);
    }
  }
  for(const view of [0,1,2,3,4,5,wideCamera]) for(let yaw=-180;yaw<=180;yaw+=10) {
    cameraSettings.view=view;cameraSettings.angle=yaw;
    const {plannedEye,plannedAim,focal}=viewGoal();
    const d=subtract([s.x,s.y+.77,s.z],plannedEye);
    const f=normalize(subtract(plannedAim,plannedEye)),r=normalize(cross(f,[0,1,0])),u=cross(r,f);
    const z=dot(d,f),cx=.5+.07*gateCameraBlend(s)+dot(d,r)*focal*height/(z*width),cy=(view===0?.43:.46)-dot(d,u)*focal/z;
    testShots.push({phase,view,yaw,z,cx,cy});
  }
}
testShots;
`,context);
const outside=orbit.filter(({view,z,cx,cy})=>view!==2&&(z<=0||cx<0||cx>1||cy<0||cy>1));
assert.deepEqual(Array.from(outside),[],'Kamera śledząca powinna utrzymać skoczka w kadrze niezależnie od obrotu');
events.keydown({code:'KeyD'});
assert.equal(JSON.parse(storage.get('podmuch-camera')).angle,-165);
const stage=document.getElementById('stage'),canvas=document.getElementById('scene');
stage.events.pointerdown({button:0,target:canvas,pointerId:2,clientX:100,clientY:70});
assert.equal(canvas.captured,2);
stage.events.pointermove({pointerId:2,clientX:190,clientY:110});
stage.events.pointerup({pointerId:2});
const dragged=JSON.parse(storage.get('podmuch-camera'));
assert(Math.abs(dragged.angle-151.8)<.0001&&Math.abs(dragged.height-2.2)<.0001);
let middlePrevented=false;
stage.events.pointerdown({button:1,target:canvas,pointerId:3,clientX:0,clientY:100,
  preventDefault(){middlePrevented=true;}});
assert(middlePrevented);
assert.equal(vm.runInContext('cameraSettings.view',context),8);
stage.events.pointermove({pointerId:3,clientX:750,clientY:110});
assert(Math.abs(vm.runInContext('cameraSettings.angle',context))<1e-8);
stage.events.pointermove({pointerId:3,clientX:1125,clientY:110});
stage.events.pointerup({pointerId:3});
assert.deepEqual(JSON.parse(storage.get('podmuch-camera-views'))[8],{zoom:100,height:.55,angle:-180,frameX:0,frameY:0});
assert(vm.runInContext(`(() => {
  const shot=angle=>viewGoal(s,{...cameraSettings,height:0,angle});
  const a=shot(0),b=shot(90),c=shot(180),d=shot(360);
  return a.plannedEye[0]<s.x&&b.plannedEye[2]<s.z&&c.plannedEye[0]>s.x&&
    Math.hypot(...subtract(a.plannedEye,d.plannedEye))<1e-8&&
    Math.hypot(...subtract(a.plannedAim,b.plannedAim))<1e-8;
})()`,context),'Kamera zatacza pełny obrót wokół skoczka');
vm.runInContext(`useCamera(${dragged.view})`,context);
const angles=vm.runInContext(`
init(0);start();action();
while(s.state==='inrun') {
  if(secondsToLip(s)<=step&&s.takeoffX===undefined) action();
  simulate(step);
}
const samples=[];
while(s.state==='flight'){
  steerFlight();
  simulate(step);
  const age=s.tick-s.flightStart;
  if(age>1.15&&s.landCountdown>.82&&s.state==='flight') {
    const pose=airPose(s);
    samples.push({angle:(pose.angle-Math.atan2(s.vy,s.vx+s.wind))*180/Math.PI,roll:pose.roll});
  }
}
samples;
`,context);
assert(angles.length>100);
assert(angles.every(sample=>sample.angle>24&&sample.angle<38));
assert(vm.runInContext(`(() => {
  const neutral=skiAerodynamics(30,30),raised=skiAerodynamics(35,30),excess=skiAerodynamics(50,30);
  return raised.lift>neutral.lift&&raised.drag>neutral.drag&&excess.drag>raised.drag&&excess.lift<raised.lift;
})()`,context));
assert(vm.runInContext(`(() => {
  init(0);start();action();
  while(s.state==='inrun') {
    if(secondsToLip(s)<=step&&s.takeoffTime===undefined) action();
    simulate(step);
  }
  while(s.tick-s.flightStart<1.1) {steerFlight();simulate(step);}
  down.clear();
  const pitch=s.pitch, skis=s.skiPitch;
  s.mousePitch=8;
  simulate(step);
  const atInput=s.skiPitch, time=s.tick;
  const immediate=s.pitch-pitch>7&&Math.abs(atInput-skis)<.01;
  for(let i=0;i<18;i++) simulate(step);
  return immediate&&s.skiPitch>atInput+.022&&replayFrame(time).skiPitch===atInput;
})()`,context));
assert(Math.max(...angles.map(s=>s.roll))-Math.min(...angles.map(s=>s.roll))>.020);
const venues=vm.runInContext(`
const previousTrainingGate=startGates.training;
startGates.training=defaultGate; // The reference speeds correspond to gate 8 on every hill.
const generated=[...starterHills.slice(1),{id:'small-test',name:'Min',k:35,hs:45},{id:'large-test',name:'Max',k:223,hs:250}];
const venueResults=generated.map(hill=>{
  if(!validHill(hill)) throw Error('Błędna skocznia');
  prepareHill(hill);
  const simulated=run(0,true,true);
  return {...simulated,id:hill.id,k:hill.k,hs:hill.hs,speed:s.takeoffSpeed*3.6,
    expected:referenceInrunSpeed(hill)*3.6,xStart:initialX,xEnd:runoutEnd,
    kLine:distanceAtX(xAtDistance(hill.k)),hsLine:distanceAtX(xAtDistance(hill.hs))};
});
startGates.training=previousTrainingGate;
prepareHill(zakopane);
init(0);start();action();
while(secondsToLip(s)>step) simulate(step);
venueResults;
`,context);
assert(venues.every(x=>x.timing===1&&x.landing==='Telemark'&&x.distance>x.hs*.7&&x.distance<x.hs*1.18
  &&Math.abs(x.finalX-(x.xEnd-2.25))<.001&&Math.abs(x.hsLine-x.hs)<.002&&Math.abs(x.kLine-x.k)<.002),
  JSON.stringify(venues.map(({id,speed,distance,landing})=>({id,speed,distance,landing}))));
assert(venues.every(row=>Math.abs(row.speed-row.expected)<.5));
stage.events.mousedown({button:0,buttons:1,target:canvas});
assert.equal(vm.runInContext('s.timing',context),.5);
stage.events.mousedown({button:2,buttons:3,target:canvas});
assert.equal(vm.runInContext('s.timing',context),1);
vm.runInContext("while(s.state==='inrun')simulate(step);",context);
stage.events.pointermove({target:canvas,pointerId:8,pointerType:'mouse',movementY:-21});
assert(vm.runInContext('s.mousePitch>0',context));
for(let i=0;i<6;i++){
  stage.events.pointermove({target:canvas,pointerId:8,pointerType:'mouse',movementY:32});
  vm.runInContext('for(let j=0;j<5;j++) simulate(step)',context);
}
// The automatic entry is still in progress at 250 ms. Check the manual
// offset separately, then ease out of the tuck and verify the settled angle.
assert(vm.runInContext('s.flightEntryPitch-s.pitch>6&&s.flightEntryPitch-s.pitch<9',context));
stage.events.pointermove({target:canvas,pointerId:8,pointerType:'mouse',movementY:-81});
vm.runInContext("while(s.tick-s.flightStart<.95)simulate(step);",context);
assert(vm.runInContext('Math.abs(s.pitch-idealFlightPitch)<3',context));
vm.runInContext("while(s.state==='flight'&&!(s.landCountdown<=.30))simulate(step);",context);
stage.events.mousedown({button:0,buttons:1,target:canvas});
assert.equal(vm.runInContext('s.landingStyle',context),'telemark');
stage.events.mousedown({button:2,buttons:3,target:canvas});
assert.equal(vm.runInContext('s.landingStyle',context),'both');
vm.runInContext("while(s.state!=='result')simulate(step);",context);
assert.equal(vm.runInContext('s.landing',context),'Lądowanie obunóż');
console.log('Mysz oraz skocznie HS45–250:',Array.from(venues,x=>[x.hs,x.distance]));
const el=id=>document.getElementById(id);
vm.runInContext(`
  prepareHill(zakopane);best=0;init(0);conditions.weather='clear';start();action();
  while(s.state==='inrun'||s.state==='flight') {
    if(s.state==='inrun') {
      steerInrun();
      if(secondsToLip(s)<=step) action();
    } else {
      steerFlight();
      if(s.landCountdown<=.30&&s.landingTime===null) action();
    }
    simulate(step);
    updateHUD();
  }
`,context);
assert.equal(vm.runInContext('s.state',context),'outrun');
assert.equal(el('record-notice').hidden,false);
assert.match(el('record-notice-distance').textContent,/m · Wielka Krokiew/);
vm.runInContext("while(s.state==='outrun') {simulate(step);updateHUD();}",context);
const completed=vm.runInContext('s',context);
assert(completed.takeoffSpeed>20);
const expectedSpeed=(completed.takeoffSpeed*3.6).toLocaleString('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1})+' km/h';
assert.equal(el('speed').textContent,expectedSpeed);
assert.equal(el('result-speed').textContent,expectedSpeed);
assert(vm.runInContext(`(() => {
  stage.dataset.metrics='compact';
  showSpeed({v:19});const before=$('speed').textContent==='68 km/h'&&$('speed-label').textContent==='Prędkość';
  showSpeed({v:31,takeoffSpeed:25});const flight=$('speed').textContent==='90,0 km/h'&&$('speed-cell').dataset.locked==='';
  showSpeed({v:0,takeoffSpeed:25});const after=$('speed').textContent==='90,0 km/h'&&$('speed-label').textContent==='Prędkość na progu';
  showSpeed(s);
  return before&&flight&&after;
})()`,context));
assert(vm.runInContext(`
  const a=exitSequence(s,true),b=exitSequence(s,false);
  a.time=a.duration;b.time=b.duration;
  const winner=exitActor(s,a),guest=exitActor(s,b),spot=pressPosition();
  winner.onPodium&&!winner.hidden&&!guest.hidden&&guest.atPress&&!guest.onPodium&&Math.abs(guest.x-spot.x)<.001&&Math.abs(guest.z-spot.z)<.001&&Math.abs(turnDelta(guest.yaw,pressYaw))<.001
`,context));
// The timer follows the second binding, including recovery after a fall.
el('result').parentElement={toggleAttribute(){}};
vm.runInContext(`
  (() => {
    const saved=afterJump;
    afterJump={recovery:1.36,time:5.38};
    phoneResultActive=true;
    foldAfterRelease(afterJump);
    if(afterJump.folded)throw Error('Results folded before release + 2 s');
    afterJump.time=5.40;
    foldAfterRelease(afterJump);
    if(!afterJump.folded||!$('result').inert)throw Error('Results not folded');
    $('result-handle').events.click();
    foldAfterRelease(afterJump);
    if(afterJump.folded||$('result').inert)throw Error('Results did not stay open');
    phoneResultActive=false;
    afterJump={recovery:0,time:10};
    foldAfterRelease(afterJump);
    if(afterJump.folded)throw Error('Desktop result folded');
    afterJump=saved;
  })()
`,context);
delete el('result').parentElement;
assert.equal(completed.judgeMarks.length,5);
assert.deepEqual(Array.from(completed.judgeMarks,m=>m.code),['AUT','NOR','SLO','GER','SUI']);
assert.equal(completed.judgeMarks.filter(m=>m.excluded).length,2);
assert(completed.judgeMarks.every(m=>m.score>=0&&m.score<=20&&Number.isInteger(m.score*2)));
assert.equal(completed.stylePoints,completed.judgeMarks.filter(m=>!m.excluded).reduce((sum,m)=>sum+m.score,0));
assert.equal(completed.points,Math.round((completed.distancePoints+completed.stylePoints)*10)/10);
for(const code of ['AUT','NOR','SLO','GER','SUI']) assert(el('judges').innerHTML.includes('data-flag="'+code+'"'));
assert.equal((el('judges').innerHTML.match(/tv-judge excluded/g)||[]).length,2);
assert.equal(el('result-flag').dataset.flag,'POL');
assert.equal(el('stage').dataset.broadcast,'result');
assert.equal(el('result').hidden,false);
assert.equal(el('watch-record-replay').hidden,false);
assert.equal(el('watch-replay').hidden,false);
assert(vm.runInContext("recordFaces.length>12&&Math.abs(distanceAtX(xAtDistance(best))-best)<.001",context));
assert(vm.runInContext(`(() => {
  const end=s.outStart,duration=end-s.flightStart,original=s.tick,clip=boardReplay(s);
  const first=clip?.sample(0);
  if(first?.shot!=='Próg'||first.subject.state!=='flight'||first.subject.tick!==s.flightStart)return false;
  const shots=[],held=[];
  for(let t=0;t<duration*3;t+=1/60){
    const frame=clip.sample(t);
    if(frame.subject.tick<s.flightStart||frame.subject.tick>end||!Number.isFinite(frame.view.focal))return false;
    if(shots.at(-1)!==frame.shot)shots.push(frame.shot);
    if(frame.contactHold)held.push(frame.subject);
  }
  return shots.slice(0,4).join('/')==='Próg/Profil/Lądowanie/Próg'&&held.length>1&&
    held.every(frame=>frame.state==='outrun'&&frame.tick===end)&&s.tick===original&&!replay&&afterJump.time===0;
})()`,context),'Telebim zapętla sam skok od progu do kontaktu bez przewijania gry');
assert(vm.runInContext(`(() => {
  const walk=exitSequence(s,true,true);
  walk.time=4.7;
  const flights=[replayFrame(1),replayFrame(s.flightStart+1),replayFrame(s.outStart+.18),exitActor(s,walk)];
  const cache=[];
  for(const appearance of [currentJumper(),{...currentJumper(),skiModel:'stable',skiAccent:'#e34666',
        sponsor:{mark:'SKI',color:'#2277bb'}},currentJumper()]) {
    const snapshot=actor=>JSON.stringify(skier({...actor,appearance},{}));
    let first=null;
    for(const frame of flights) {
      const expected=snapshot(frame);
      const model=skier({...frame,appearance},{},null,cache);
      if(first&&first!==model[0])return false;
      first=model[0];
      if(JSON.stringify(model)!==expected)return false;
      boardSkier(flights[1],appearance);
      if(JSON.stringify(model)!==expected)return false;
    }
  }
  return cache.length===2;
})()`,context),'Siatka nart zachowuje geometrię, kolory, UV i odrębne położenie w powtórce');
assert(vm.runInContext(`(() => {
  const walk=exitSequence(s,true,true);
  for(const time of [.78,1.22,1.67,2.1,2.68,3.3,4.7,walk.duration]){
    walk.time=time;
    const actor=exitActor(s,walk),rig={},tips=[];
    skier(actor,rig,tips);
    if(time===1.22&&(walkFoot(actor,-1).loose!==1||walkFoot(actor,1).loose!==0))return false;
    for(const tag of ['L','R'])for(const segment of ['arm','forearm']){
      const [a,b]=rig.joints[segment+tag];
      if(!(Math.abs(Math.hypot(...subtract(a,b))-athleteSegments[segment])<1e-5))return false;
    }
    if(time>=3.3&&[0,1].some(i=>Math.hypot(...subtract(tips[i],tips[i+2]))>.17))return false;
  }
  return true;
})()`,context),'Osobne odpięcia, zachowane długości ramion i para nart w jednej dłoni');
const savedResult=el('distance').textContent;
const savedRecord=storage.get('podmuch-record-zakopane');
assert(vm.runInContext(`(() => {
  const saved=best;
  const ordinary=run(0,true,true);
  if(ordinary.distance!==saved||!$('record-notice').hidden) return false;
  const first=afterJump;
  const fallen=run(0,true,false,34);
  const second=afterJump;
  const venue=resultsVenue(),podium=leaderPodium(venue);
  const reached=sequence=>{
    if(!sequence?.trainingPodium) return false;
    sequence.time=sequence.duration;
    const actor=exitActor(s,sequence);
    return actor.onPodium&&!actor.hidden&&actor.x===podium.x&&
      Math.abs(actor.y-(podium.y+.45*venue.prop))<.001;
  };
  return fallen.landing==='Upadek'&&$('record-notice').hidden&&reached(first)&&reached(second);
})()`,context),'Trening prowadzi na Lidera także bez rekordu i po upadku');
assert(vm.runInContext(`(() => {
  function lineMatches(distance) {
    const green=displayRecordFaces(displayRecordDistance()).find(face=>face.color==='#13a85b');
    return green&&Math.abs((green.list[0][0]+green.list[1][0])*.5-xAtDistance(distance))<1e-6;
  }
  best=100;
  updateRecordLine();
  run(0,true,true);
  if(best<=100||!lineMatches(100))return false;
  for(const record of [true,false]){
    if(!openReplay(record))return false;
    seekReplay(record?replay.clips.takeoffLength+replay.clips.landingAt:s.outStart);
    if(!lineMatches(100))return false;
    closeReplay();
  }
  start();
  return lineMatches(best);
})()`,context),'Linia poprzedniego rekordu przy lądowaniu i nowa linia przed kolejnym skokiem');
vm.runInContext('best=0;run(0,true,true)',context);
el('watch-record-replay').events.click();
assert(vm.runInContext('displayRecordFaces(displayRecordDistance()).length===0',context),
  'Pierwszy rekord skoczni nie ma wcześniejszej linii');
assert.equal(el('replay-title').textContent,'Powtórka rekordu');
assert.equal(el('replay-close').textContent,'Pomiń powtórkę');
assert(el('replay-phase').textContent.includes(el('speed').textContent));
assert(vm.runInContext(`(() => {
  const {takeoffLength,landingAt}=replay.clips;
  if(replay.rate!==.5||replay.landingShot||s.distance>=activeHill.hs||!s.crowdRecord) return false;
  if(replay.duration<takeoffLength+landingAt+1.5||replay.duration/replay.rate>8) return false;
  seekReplay(takeoffLength+landingAt+1.5);
  const rig={};
  skier(replay.actor,rig);
  return ['handL','handR'].every(hand=>rig.joints[hand][0][1]>rig.joints.head[1][1]+.08);
})()`,context),'Rekord poniżej HS pokazuje gest triumfu także w krótkiej powtórce');
el('replay-landing').events.click();
assert(vm.runInContext("replay.landingShot&&!replay.playing&&Math.abs(replay.actor.tick-s.outStart)<1e-9",context));
assert(el('replay-phase').textContent.includes(savedResult));
el('replay-seek').events.input({target:{value:'.2'}});
assert(vm.runInContext("!replay.landingShot&&!replay.playing&&replay.actor.tick>0",context));
el('replay-close').events.click();
assert.equal(el('stage').dataset.broadcast,'result');
assert.equal(el('result').hidden,false);
vm.runInContext("openReplay(true);seekReplay(replay.duration-.01);toggleReplay();last=100;frame(150)",context);
assert(vm.runInContext('replay===null',context));
assert.equal(el('result').hidden,false);
el('watch-replay').events.click();
assert.equal(el('stage').dataset.broadcast,undefined);
assert.equal(el('result').hidden,true);
assert.equal(el('replay-panel').hidden,false);
assert.equal(vm.runInContext('replay.actor.state',context),'inrun');
assert(vm.runInContext(`replay.directed && tvRate(s.flightStart)<.5 && tvRate(s.outStart)<.5 &&
  tvRate(.2)===1 && [0,1.58,s.flightStart,(s.flightStart+s.outStart)/2,s.outStart,s.outStart+2]
    .map(tvShot).join('/')==='Trener/Najazd/Próg/Profil/Lądowanie/Wybieg'`,context));
assert(vm.runInContext(`(() => {
  const lip=s.flightStart;
  if(!(Math.abs(tvRate(lip)-.35)<1e-9&&tvRate(lip-.50)===1&&tvRate(lip+.58)===1))return false;
  for(const aspect of [1280/720,390/740]) {
    for(const offset of [-.14,0,.14]) {
      const actor=replayFrame(lip+offset);
      const {plannedEye,plannedAim,focal}=takeoffReplayView(actor,lip,aspect);
      const forward=normalize(subtract(plannedAim,plannedEye));
      const right=normalize(cross(forward,[0,1,0]));
      const up=cross(right,forward);
      const horizontalPoints=[[0,ramp(0),0],[actor.x-1.6,actor.y,actor.z],[actor.x+1.6,actor.y+1.7,actor.z]];
      for(const point of horizontalPoints) {
        const ray=subtract(point,plannedEye),depth=dot(ray,forward);
        if(!(depth>0&&Math.abs(dot(ray,right)*focal/depth)<aspect*.5&&
          Math.abs(dot(ray,up)*focal/depth)<.37))return false;
      }
    }
  }
  return true;
})()`,context),'Kamera przy progu zachowuje skoczka i krawędź w kadrze także w pionie, a powtórka zwalnia do 0,35×');
assert(vm.runInContext(`(() => {
  const clean={flightStart:6,outStart:11,landing:'Telemark',takeoffLead:.012,timing:1};
  const loss=replayHighlight(clean,8,2);
  const late=replayHighlight({...clean,landing:'Podparcie',landingReason:'late'},8,3);
  const early=replayHighlight({...clean,takeoffLead:.12,takeoffTime:5.88},8,3);
  const detail=replay.focus;
  return early.shot==='Próg'&&early.at===5.88&&loss.shot==='Profil'&&loss.at===8&&
    late.label==='Spóźniony telemark'&&late.at===11&&detail.shot==='Lądowanie'&&
    tvFocusWeight(detail.at)===1&&tvRate(detail.at)<.25&&tvFocusWeight(detail.at-.6)===0;
})()`,context),'Zbliżenie TV wybiera fazę na podstawie przebiegu danego skoku');
el('tv-cut').events.click();
assert(!vm.runInContext('replay.directed',context));
el('tv-cut').events.click();
assert(vm.runInContext('replay.directed',context));
el('replay-rate').events.change({target:{value:'.25'}});
vm.runInContext('last=100;frame(150)',context);
assert(Math.abs(vm.runInContext('replay.time',context)-.0125)<1e-9);
el('replay-takeoff').events.click();
assert(el('replay-phase').textContent.includes('Wybicie 100%'));
assert(vm.runInContext('replay.time===s.takeoffTime&&!replay.playing',context));
assert.equal(el('takeoff-analysis').hidden,false);
assert.equal(el('analysis-score').textContent,'100%');
assert.equal(el('analysis-press').hidden,false);
vm.runInContext('seekReplay(s.flightStart)',context);
assert.match(el('analysis-speed').textContent,/km\/h$/);
assert(vm.runInContext(`(() => {
  const original=s;
  try {
    const lip=s.flightStart;
    s={...s,takeoffTime:lip+.024,takeoffLead:-.024,timing:.75};
    seekReplay(lip);
    if(!$('analysis-press').hidden||$('analysis-timing').textContent!=='—')return false;
    seekReplay(lip+.025);
    if($('analysis-timing').textContent!=='24 ms po krawędzi'||$('analysis-score').textContent!=='75%'||
      parseFloat($('analysis-press').style.left)<=50)return false;
    s={...original,timing:0,takeoffTime:undefined,takeoffLead:undefined};
    seekReplay(lip+.15);
    return $('analysis-press').hidden&&$('analysis-timing').textContent==='Brak wybicia'&&$('analysis-score').textContent==='0%';
  } finally {s=original;seekReplay(original.flightStart);}
})()`,context),'Analiza respektuje czas naciśnięcia i rozpoznaje brak wybicia');
el('replay-fps').events.click();
assert.equal(el('takeoff-analysis').hidden,true);
el('tv-cut').events.click();
assert.equal(el('takeoff-analysis').hidden,false);
el('replay-landing').events.click();
assert.equal(el('takeoff-analysis').hidden,true);
assert(vm.runInContext('replay.actor.state==="outrun"&&replay.actor.x===s.touchdownX',context));
assert(el('replay-phase').textContent.includes('Telemark'));
el('replay-seek').events.input({target:{value:'.36'}});
assert.equal(vm.runInContext('replay.actor.tick',context),.36);
el('replay-close').events.click();
assert.equal(el('stage').dataset.broadcast,'result');
assert.equal(el('result').hidden,false);
assert.equal(el('distance').textContent,savedResult);
assert.equal(storage.get('podmuch-record-zakopane'),savedRecord);
assert(vm.runInContext('run(0,false,true);replay===null',context));
vm.runInContext("prepareHill({id:'new-record-test',name:'Nowa skocznia',k:90,hs:105});",context);
assert.equal(vm.runInContext('recordFaces.length',context),0);
vm.runInContext("run(0,false,true); prepareHill(zakopane)",context);
assert.equal(storage.get('podmuch-record-zakopane'),savedRecord);
assert(vm.runInContext('best===JSON.parse(localStorage.getItem("podmuch-record-zakopane"))&&recordFaces.length>12',context));
assert.equal(vm.runInContext('conditionMode.day+" "+conditionMode.weather',context),'mixed mixed');
assert(vm.runInContext('const initialConditions={...conditions}; init(); conditions.day!==initialConditions.day&&conditions.weather!==initialConditions.weather',context));
el('conditions').events.click();
el('condition-day').events.change({target:{value:'night'}});
el('condition-weather').events.change({target:{value:'snow'}});
assert.equal(el('snow-screen').hidden,false);
vm.runInContext('drawSnow(1)',context);
assert(snowLines.length>120);
const firstSnow=JSON.stringify(snowLines);
vm.runInContext('drawSnow(1.04)',context);
assert.notEqual(firstSnow,JSON.stringify(snowLines));
el('condition-weather').events.change({target:{value:'clear'}});
assert.equal(el('snow-screen').hidden,true);
assert.equal(JSON.parse(storage.get('podmuch-conditions')).weather,'clear');
el('panel').close();
assert(vm.runInContext("init();conditions.day==='night'&&conditions.weather==='clear'",context));
vm.runInContext('init(0); frame(1000)',context);
el('start').events.click({timeStamp:1010});
assert.equal(el('start-seconds').textContent,'10 s');
assert.equal(el('start-signal').hidden,false);
assert.equal(el('broadcast-start').hidden,false);
assert.equal(el('stage').dataset.broadcast,'start');
assert.equal(el('start-flag').dataset.flag,'POL');
assert.equal(el('hud').dataset.phase,'waiting');
assert.equal(el('takeoff-result').hidden,true);
assert.equal(el('flight-arc').dataset.side,undefined);
vm.runInContext('frame(5000)',context);
assert.equal(el('start-seconds').textContent,'7 s');
assert(vm.runInContext("s.state==='waiting'&&s.x===initialX&&s.v===0&&s.wind!==s.baseWind",context));
vm.runInContext('frame(11009)',context);
assert.equal(el('start-seconds').textContent,'1 s');
vm.runInContext('frame(11010)',context);
assert(vm.runInContext("s.state==='inrun'&&s.x===initialX",context));
assert.equal(el('start-signal').hidden,true);
assert.equal(el('broadcast-start').hidden,true);
assert.equal(el('stage').dataset.broadcast,undefined);

vm.runInContext('init(0)',context);
el('start').events.click();
stage.events.mousedown({button:0,buttons:1,target:canvas});
assert.equal(vm.runInContext('s.state',context),'inrun');
assert.equal(el('hud').dataset.phase,'inrun');
assert.equal(el('flight-arc').dataset.side,undefined);
vm.runInContext("while(secondsToLip(s)>step) simulate(step)",context);
stage.events.mousedown({button:0,buttons:1,target:canvas});
assert.equal(vm.runInContext('s.timing',context),.5);
assert.equal(el('takeoff-result').hidden,true);
vm.runInContext("while(s.state==='inrun') simulate(step)",context);
assert.equal(el('takeoff-result').textContent,'Wybicie · 50%');
assert.equal(el('takeoff-result').hidden,false);
vm.runInContext("while(s.state==='flight')simulate(step)",context);
assert.equal(el('hud').hidden,true);
assert.equal(el('touch').hidden,true);
const approachPerfectWindow="init(0); start(); action(); while(secondsToLip(s)>perfectTakeoffWindow) simulate(step); last=0";
vm.runInContext(approachPerfectWindow,context);
assert(vm.runInContext('secondsToLip(s)>step',context));
events.keydown({code:'Space',repeat:false,target:canvas,preventDefault(){}});
assert.equal(vm.runInContext('s.timing',context),1);
vm.runInContext(approachPerfectWindow,context);
stage.events.mousedown({button:0,buttons:1,target:canvas});
assert.equal(vm.runInContext('s.timing',context),.5);
stage.events.mousedown({button:2,buttons:3,target:canvas});
assert.equal(vm.runInContext('s.timing',context),1);
assert(vm.runInContext(`takeoffScore(.025)===1&&takeoffScore(.026)<1&&takeoffScore(.08)>.89
  &&takeoffScore(.093)>.84&&takeoffScore(.12)<.75&&takeoffScore(.22)<.055
  &&takeoffScore(-.01)>.88&&takeoffScore(-.01)<.90&&takeoffScore(-.14)===0`,context));

events.keydown({code:'Digit6'});
assert.equal(el('menu-camera-name').textContent,'Z góry');
events.keydown({code:'KeyC'});
assert.equal(el('menu-camera-name').textContent,'Strefa wyników');
events.keydown({code:'KeyC'});
assert.equal(el('menu-camera-name').textContent,'Szerokie ujęcie');
events.keydown({code:'Digit1'});
events.keydown({code:'Digit8'});
assert.equal(el('menu-camera-name').textContent,'Szerokie ujęcie');
events.keydown({code:'KeyC'});
assert.equal(el('menu-camera-name').textContent,'Orbita 360°');
events.keydown({code:'KeyC'});
assert.equal(el('menu-camera-name').textContent,'Za skoczkiem');
let wheels=0;
const wheel=deltaY=>stage.events.wheel({target:canvas,deltaY,preventDefault(){wheels++;}});
const getZoom=()=>JSON.parse(storage.get('podmuch-camera')).zoom;
wheel(120);
assert(getZoom()<100);
for(let i=0;i<12;i++) wheel(120);
assert.equal(getZoom(),28);
wheel(-120);
assert(getZoom()>28);
assert.equal(wheels,14);
vm.runInContext('init(0);start();cameraSettings.zoom=100;cameraSettings.angle=178;cameraReset=true;render(step)',context);
wheel(120);
const cameraMotion=vm.runInContext(`
  const before=shownFocal;
  render(step);
  const first=shownFocal,firstZoom=framing.zoom;
  const zoomTarget=cameraSettings.zoom;
  rotateCamera(5);
  render(step);
  const firstTurn=framing.angle;
  for(let i=0;i<115;i++) render(step);
  ({before,first,firstZoom,zoomTarget,firstTurn,after:shownFocal,settledZoom:framing.zoom,settledAngle:framing.angle})
`,context);
assert(cameraMotion.before>cameraMotion.first&&cameraMotion.first>cameraMotion.after);
assert(cameraMotion.firstZoom<100&&cameraMotion.firstZoom>cameraMotion.zoomTarget);
assert(Math.abs(cameraMotion.settledZoom-cameraMotion.zoomTarget)<.001);
assert(cameraMotion.firstTurn>178&&Math.abs(cameraMotion.settledAngle-(-177))<.001);
el('panel').getBoundingClientRect=()=>({right:357,top:52});
assert(vm.runInContext(`(() => {
  init(0); start();
  const button=$('camera');
  button.events.click();
  last=100;
  s.waited=4;
  frame(45100);
  const stayedOnGate=s.state==='waiting'&&s.waited===4&&cameraPanelOpen()&&$('panel-close').textContent==='Wróć na belkę';
  $('panel').close();
  frame(60100);
  const paused=s.waited===4;
  frame(61100);
  const resumed=s.state==='waiting'&&s.waited===5;
  last=0;
  return stayedOnGate&&paused&&resumed;
})()`,context));
assert(vm.runInContext(`(() => {
  const previousHill=activeHill,preferredView=cameraSettings.view;
  useHill(starterHills.find(hill=>hill.id!==previousHill.id),false);
  render(step);
  const initialX=eye[0];
  for(let i=0;i<8;i++) render(.16);
  const panned=framing.view===2&&Math.abs(eye[0]-initialX)>10;
  useHill(previousHill,false);
  start();render(step);
  return panned&&framing.view===preferredView&&cameraSettings.view===preferredView;
})()`,context));
const windTest=vm.runInContext(`
  const readings=[
    windReading({wind:1,windSide:0}),
    windReading({wind:1,windSide:0,yaw:Math.PI}),
    windReading({wind:0,windSide:1}),
    windReading({wind:0,windSide:-1})
  ];
  init(0,1.55);start();action();
  while(s.state==='inrun') {if(secondsToLip(s)<=step) action();simulate(step);}
  for(let i=0;i<160;i++) simulate(step);
  ({readings,z:s.z,rank:s.vz})
`,context);
assert.deepEqual(Array.from(windTest.readings,r=>r.direction),['Pod narty','W plecy','Z lewej','Z prawej']);
assert.equal(Math.abs(windTest.readings[0].skierAngle),0);
assert.equal(Math.abs(windTest.readings[1].skierAngle),180);
assert.equal(windTest.readings[2].skierAngle,-90);
assert.equal(windTest.readings[3].skierAngle,90);
assert(windTest.z>.35&&windTest.rank>.55);
const variants=vm.runInContext(`
  function brakeVariant(plow,sign) {
    init(0);start();action();
    while(s.state==='inrun') {if(secondsToLip(s)<=step) action();simulate(step);}
    while(s.state==='flight') {
      if(s.landCountdown<=.30&&s.landingTime===null) action();
      simulate(step);
    }
    Object.assign(s.runout,{turn:sign,sweep:2.25,destination:sign*2.6,brakeSide:sign,brakeRange:29,plow});
    let spread=0,yaw=0,previousZ=s.z,maxStep=0,swath=0,glideGap=0,brakeWidth=0;
    while(s.state==='outrun') {
      simulate(step); const pose=jumperPose(s);
      const dx=s.x-s.previous.x,dz=s.z-s.previous.z,span=Math.hypot(dx,dz);
      if(span>.01) {
        const [left,right]=skiContactBands(s,skiPaths(s),-dz/span,dx/span);
        const gap=right[0]-left[1],width=right[1]-left[0];
        if(s.brake>.5) {
          if(gap===0) swath=Math.max(swath,width);
          brakeWidth=Math.max(brakeWidth,left[1]-left[0],right[1]-right[0]);
        } else if(!s.brake) glideGap=Math.max(glideGap,gap);
      }
      spread=Math.min(pose.spread,spread);yaw=Math.max(yaw,Math.abs(s.yaw));
      maxStep=Math.max(maxStep,Math.abs(s.z-previousZ));previousZ=s.z;
    }
    const expected=[[],[]];
    let lastX=-Infinity;
    for(const frame of recording.frames){
      if(frame.state!=='outrun'||frame.x-lastX<.47)continue;
      lastX=frame.x;
      skiContactBands(frame,skiPaths(frame),0,1).forEach(([a,b],i)=>
        expected[i].push([frame.x,frame.z+(a+b)*.5,b-a]));
    }
    if(recording.pendingTracks||snowRuns.at(-1)!==recording.tracks||
      JSON.stringify(recording.tracks)!==JSON.stringify(expected))throw Error('Zmienione ślady hamowania');
    return {spread,yaw,z:s.z,x:s.x,maxStep,swath,glideGap,brakeWidth};
  }
  [brakeVariant(true,-1),brakeVariant(false,1),brakeVariant(false,-1)]
`,context);
assert(variants[0].spread<-.10&&variants[1].yaw>.60);
assert(variants[0].z<-2&&variants[1].z>2);
assert(variants.every(v=>v.maxStep<.05&&v.x===229.75));
assert(variants.every(v=>v.glideGap>.20),JSON.stringify(variants));
assert(variants[0].brakeWidth>.25&&variants.slice(1).every(v=>v.swath>1.0),JSON.stringify(variants));
const coachFlags=vm.runInContext(`
  [...new Set(mesh.filter(face=>face.motion?.fan?.signal).map(face=>face.motion.flag).filter(Boolean))]
    .map(flag=>flag.pole[0]-baseStart/2)
`,context);
assert.equal(coachFlags.length,1);
assert(Math.abs(coachFlags[0])<1);
assert(vm.runInContext(`(() => {
  const closeToLip=(x,z)=>Math.abs(x)<takeoffClearance-.05&&Math.abs(z)<12;
  const aboveDeck=([x,y,z])=>closeToLip(x,z)&&y>(x<=0?baseRamp(x):baseTerrain(x))+.15;
  const clear=[mesh,hillsideInrun,towerInrun].every(faces=>!faces.some(face=>face.list.some(aboveDeck)));
  return clear&&lampPositions.every(({source:[x,,z]})=>!closeToLip(x,z));
})()`,context));
vm.runInContext("run(0,true,true)",context);
el('show-venue').events.click();
assert.equal(el('menu-camera-name').textContent,'Strefa wyników');
assert(vm.runInContext("eventBoards.length===2&&eventScreenFaces.length>160&&Math.abs(viewGoal().plannedAim[0]-resultsVenue().x)<1",context));
assert(vm.runInContext("!mesh.some(f=>f.color==='#afc0cc'&&f.list[0][2]>0&&f.list.some(p=>p[0]>baseExitX-exitHalfGap&&p[0]<baseExitX+exitHalfGap))",context));
assert(vm.runInContext(`(() => {
  const previous=activeHill;
  const leftOfTrack=(faces,margin=2.3)=>faces.length>0&&
    faces.every(face=>face.list.every(point=>point[2]<-margin));
  for(const tower of [false,true]) {
    const hut=[];
    startHouse(hut,tower);
    if(!leftOfTrack(hut))throw Error('Budka startowa wchodzi na rozbieg');
  }
  for(const hill of [zakopane,...['innsbruck','willingen','vikersund','oslo']
    .map(id=>starterHills.find(hill=>hill.id===id))]) {
    prepareHill(hill);
    for(const gate of [gateNumbers[0],defaultGate,gateNumbers.at(-1)]) {
      buildStartBench(gate);
      const parts=[],waiting=[];
      addGateQueue({tick:0,waited:0},parts,waiting,true,startGateX(gate));
      if(!leftOfTrack(startDeck,2.7)||!leftOfTrack(parts,2.7)||waiting.length!==3||
        waiting.some(({rig})=>rig.origin[2]>=-2.7))throw Error('Kolejka poza lewym podestem');
    }
    const coach=tvCamera({x:initialX,y:ramp(initialX),z:0,tick:1.55},'Trener');
    if(coach.plannedAim[2]>=-5||coach.plannedEye[2]<=coach.plannedAim[2])throw Error('Kadr trenerów poza lewą stroną');
  }
  prepareHill(zakopane);
  if(!starterHills.every(hill=>architecture[hill.id])) throw Error('Brak profilu architektury');
  if(new Set(worldFaces.filter(f=>f.crew).map(f=>f.crew.role)).size!==3) throw Error('Niekompletna obsługa zawodów');
  if(!Object.keys(countries).every(code=>awardTunes[code==='EST'?'FIN':code]))throw Error('Brak motywu hymnu');
  for(let i=0;i<24;i++)archiveOpponent({distance:127+i%6,takeoffSpeed:25,bib:i+1});
  if(snowRuns.length!==18||snowRuns.some(lines=>lines.length!==2))throw Error('Błąd historii śladów');
  const reaction=(country,points)=>crowdReaction({appearance:{country},distance:115,state:'outrun',outStart:10,
    tick:11,landing:'Telemark',windTarget:{leader:180,previous:90},audiencePoints:points});
  if(!(reaction('POL',103)>reaction('GER',103)&&reaction('GER',103)>reaction('GER',81)))throw Error('Reakcja trybun');
  const timber=worldFaces.some(face=>face.color==='#a57a53');
  prepareHill(starterHills.find(hill=>hill.id==='planica'));
  if(snowRuns.length)throw Error('Ślady z obcej skoczni');
  const alpine=worldFaces.some(face=>face.material===3&&face.color==='#e1e9ef')&&
    worldFaces.filter(face=>face.color==='#80a9ad').length>10;
  prepareHill(starterHills.find(hill=>hill.id==='innsbruck'));
  const bergisel=worldFaces.some(face=>face.finish===finishes.glass&&face.color==='#6d95b0');
  prepareHill(starterHills.find(hill=>hill.id==='willingen'));
  const skywalk=worldFaces.filter(face=>face.color==='#bac7cb');
  const approachIsClear=skywalk.length===36&&skywalk.every(face=>face.list.every(([x,y])=>y>ramp(x)+6));
  const upland=worldFaces.some(face=>face.material===3&&face.color==='#869c98');
  prepareHill(starterHills.find(hill=>hill.id==='vikersund'));
  const nordic=worldFaces.some(face=>face.material===3&&face.color==='#91a8b1')&&
    worldFaces.some(face=>face.finish===finishes.glass&&face.color==='#91b2c3');
  prepareHill(previous);
  return timber&&alpine&&bergisel&&approachIsClear&&upland&&nordic;
})()`,context));

el('menu-hill').events.click();
el('create-hill').events.click();
el('new-hill-name').value='Dolina próbna';
el('new-k').value='105';el('new-hs').value='100';
el('new-hill').events.submit({preventDefault(){}});
assert(el('hill-error').textContent.includes('większe'));
el('new-k').value='85';el('new-hs').value='101';
el('new-inrun').value='tower';
el('new-hill').events.submit({preventDefault(){}});
const saved=JSON.parse(storage.get('podmuch-hills-v1'))[0];
assert.equal(saved.inrun,'tower');
assert(vm.runInContext('snowfield(-88*hillScale,0)<(baseSnowfield(-88,0)-25)*hillHeight',context));
assert.equal(JSON.parse(storage.get('podmuch-active-hill')),saved.id);
assert.equal(el('hill-details').textContent,'K85 / HS101');
vm.runInContext('run(0,true,true)',context);
const customBest=Number(storage.get('podmuch-record-'+saved.id));
el('menu-athlete').events.click();
el('athlete-name').value='Ada Nowak';
assert.equal(el('athlete-model').value,'classic');
el('athlete-model').events.change({target:{value:'v28'}});
el('color-gloves').events.input({target:{value:'#d300a2'}});
el('athlete-country').value='SLO';
el('color-helmet').events.input({target:{value:'#daf035'}});
el('athlete-tab-inrun').events.click();
el('athlete-preset-inrun-1').events.click();
el('athlete-tab-flight').events.click();
el('athlete-preset-flight-2').events.click();
el('color-boots').events.input({target:{value:'#97624b'}});
el('color-goggles').events.input({target:{value:'#537ae6'}});
el('color-bindings').events.input({target:{value:'#a80f35'}});
el('athlete-form').events.submit({preventDefault(){}});
const customAthlete=JSON.parse(storage.get('podmuch-athlete-v1'));
assert.equal(customAthlete.model,'v28');
assert.equal(customAthlete.gloves,'#d300a2');
assert.equal(vm.runInContext("normalizeAthlete({model:'unknown'}).model",context),'classic');
assert.equal(vm.runInContext("normalizeAthlete({model:'v27'}).model",context),'v27');
assert.equal(customAthlete.helmet,'#daf035');
assert.equal(customAthlete.boots,'#97624b');
assert.equal(customAthlete.goggles,'#537ae6');
assert.equal(customAthlete.bindings,'#a80f35');
assert.deepEqual(customAthlete.technique,{tuckHeight:-6,tuckTorso:-5,tuckHands:-3,flightTorso:3,flightV:8,flightArms:2});
assert(vm.runInContext(`(() => {
  const tuck=jumperPose({outfitPreview:true,previewPhase:'inrun'},athlete.technique);
  const flight={outfitPreview:true,previewPhase:'flight',x:0};
  const neutral=jumperPose(flight),styled=jumperPose(flight,athlete.technique);
  return tuck.hip[1]<poses.tuck.hip[1]&&styled.spread>neutral.spread&&styled.hand[2]>neutral.hand[2]&&
    normalizeAthlete({technique:{tuckHeight:-100,flightV:99,tuckTorso:'abc'}}).technique.tuckHeight===-8;
})()`,context));
assert.equal(el('menu-athlete-name').textContent,'Ada Nowak');
el('menu-athlete').events.click();
assert.equal(el('athlete-model').value,'v28');
assert.equal(el('color-gloves').value,'#d300a2');
el('athlete-model').events.change({target:{value:'v29'}});
assert.equal(el('athlete-v29-palette-row').hidden,false);
assert.equal(el('color-suit').value,'#254859');
el('athlete-v29-palette').events.change({target:{value:'chestnut'}});
assert.equal(el('color-suit').value,'#6e352a');
assert.equal(vm.runInContext('normalizeAthlete(draftOutfit).v29Palette',context),'chestnut');
el('athlete-roster').value='falcon';
el('athlete-roster').events.change();
assert.equal(el('athlete-model').value,'classic');
assert.equal(el('athlete-v29-palette-row').hidden,true);
assert.equal(el('athlete-name').value,'Sokół');
el('athlete-form').events.submit({preventDefault(){}});
assert.equal(el('menu-athlete-name').textContent,'Sokół');
assert.deepEqual(JSON.parse(storage.get('podmuch-athlete-v1')).roster.map(item=>item.name),['Ada Nowak','Sokół']);
el('menu-athlete').events.click();
el('athlete-roster').value='team27';
el('athlete-roster').events.change();
assert.equal(el('athlete-name').value,'Skoczek 27');
el('athlete-form').events.submit({preventDefault(){}});
assert.equal(JSON.parse(storage.get('podmuch-athlete-v1')).roster[2].livery,'team27');
assert(vm.runInContext("normalizeAthlete({name:'Stary profil'}).livery===undefined&&normalizeAthlete(athlete).livery==='team27'",context));
el('menu-athlete').events.click();
el('athlete-roster').value='0';
el('athlete-roster').events.change();
el('athlete-form').events.submit({preventDefault(){}});
assert.equal(el('menu-athlete-name').textContent,'Ada Nowak');
assert.doesNotMatch(html,/id="(?:menu-wind|binding-style)"|data-wind-style=/);
const jointProgress=vm.runInContext(`(()=>{
  const measure=(press,power)=>{
    const base=poses.release;
    const pose=takeoffPose({tick:.090,extensionTime:press,takeoffTime:press,
      firstExtensionPower:power,timing:power},poses.tuck,.090);
    return ['knee','hip','shoulder','hand'].map(key=>
      Math.hypot(...pose[key].map((v,i)=>v-base[key][i]))/
      Math.hypot(...poses.extend[key].map((v,i)=>v-base[key][i])));
  };
  return [measure(0,1),measure(.075,.4)];
})()`,context);
const [onTime,late]=jointProgress;
assert(onTime.every((value,i)=>i===0||value<onTime[i-1]),'Legs should extend before the shoulder and hands');
assert(late.every((value,i)=>value<onTime[i]),'Late extension should remain visibly shorter');
const kneeAngles=vm.runInContext(`(()=>{
  init(0);start();action();
  const angles=actor=>{
    const rig={};skier(actor,rig);
    return ['L','R'].map(tag=>{
      const [hip,knee]=rig.joints['thigh'+tag];
      const ankle=rig.joints['shin'+tag][1];
      const cosine=dot(normalize(subtract(hip,knee)),normalize(subtract(ankle,knee)));
      return Math.acos(clamp(cosine,-1,1))*180/Math.PI;
    });
  };
  while(secondsToLip(s)>.037) simulate(step);
  action();
  const pressed=s.takeoffTime,live=angles(s);
  while(s.state==='inrun'||s.tick-s.lipTime<.12) {steerFlight();simulate(step);}
  return {live,atPress:angles(replayFrame(pressed)),atLip:angles(replayFrame(s.lipTime)),
    followThrough:angles(replayFrame(s.lipTime+.07))};
})()`,context);
console.log('Knee angles at takeoff',kneeAngles);
for(const pair of Object.values(kneeAngles)) assert(pair.every(angle=>angle>=170),'Straight knees at takeoff');
assert(vm.runInContext(`(() => {
  const lip=s.lipTime;
  while(s.tick<lip+.33&&s.state==='flight') {steerFlight();simulate(step);}
  const edge=replayFrame(lip), noseReleased=replayFrame(lip+.09), tailReleased=replayFrame(lip+.14);
  const load=skiDeflection(edge), nose=skiDeflection(noseReleased), tail=skiDeflection(tailReleased);
  const firm=skiDeflection({...edge,equipment:{flex:.8}}), soft=skiDeflection({...edge,equipment:{flex:1.2}});
  const atPush=jumperPose(replayFrame(lip+.07)), inFlight=jumperPose(replayFrame(lip+.32));
  return load[0]>.075&&nose[0]<-.022&&tail[1]<-.015&&soft[0]>firm[0]&&
    inFlight.shoulder[1]<atPush.shoulder[1]-.12&&inFlight.spread>atPush.spread;
})()`,context),'Narty sprężynują od dziobów do piętek, a po wyproście skoczek płynnie przechodzi do pozycji lotnej');
const liftOff=vm.runInContext(`[0,.045,.15].map(delay=>{
  init(0);start();action();
  while(s.state==='inrun') {
    if(delay===0&&secondsToLip(s)<=step&&s.takeoffTime===undefined) action();
    simulate(step);
  }
  while(s.tick<s.lipTime+.13) {
    if(delay>0&&s.tick>=s.lipTime+delay&&s.takeoffTime===undefined) action();
    simulate(step);
  }
  const lip=replayFrame(s.lipTime),air=replayFrame(s.lipTime+.12);
  const hop=(air.y-lip.y)*Math.cos(s.takeoffAngle)-(air.x-lip.x)*Math.sin(s.takeoffAngle);
  const exactLip=recording.frames.some(frame=>frame.tick===s.lipTime);
  const frames=recording.frames.length;
  const ticks=Math.round(s.tick/step);
  while(s.state==='flight') {steerFlight();simulate(step);}
  const landing=replayFrame(s.outStart);
  return {lipX:lip.x,hop,timing:s.timing,exactLip,frames,ticks,
    exactLanding:landing.state==='outrun'&&landing.x===s.touchdownX&&landing.tick===s.outStart};
})`,context);
console.log('Rise above the extended takeoff table',liftOff);
assert(liftOff.every(jump=>Math.abs(jump.lipX)<1e-9),'Replay should contain the actual lip crossing');
assert(liftOff.every(jump=>jump.exactLip&&jump.exactLanding&&jump.frames<.65*jump.ticks));
assert(liftOff[0].hop>.32&&liftOff[0].hop<.65);
assert(liftOff[0].hop>liftOff[1].hop&&liftOff[1].hop>liftOff[2].hop);
const visualTransitions=vm.runInContext(`(()=>{
  const flight={...s,state:'flight',tick:0,flightStart:0,lipTime:0,
    x:0,vx:25,vy:0,wind:0,windSide:0,takeoffSpeed:25,landCountdown:Infinity,landingTime:null,
    pitch:idealFlightPitch,armFold:1,takeoffTime:0,extensionTime:0,timing:1,firstExtensionPower:1};
  const at=age=>airPose({...flight,tick:age});
  const spread=[0,.032,.10,.23,.40,.70].map(age=>at(age).spread);
  const atLip=at(0),noPush=airPose({...flight,tick:.23,timing:0,firstExtensionPower:0});
  const approach=preparedLandingPose({tick:0,landingTime:-.28});
  const landing={state:'outrun',tick:.10,outStart:0,v:24,x:100,y:terrain(100),z:0,
    touchdownX:100,touchdownZ:0,touchdownSpeed:24,touchdownPose:approach,touchdownAngle:-.44};
  const clean={...landing,landing:'Telemark',landingQuality:1,landingImpact:5};
  const hard={...landing,landing:'Lądowanie obunóż',landingImpact:14,touchdownPose:poses.approach};
  const recovery={...hard,tick:.77},braking={...clean,tick:1.3,brake:.85};
  const cleanPose=jumperPose(clean),hardPose=jumperPose(hard);
  const heldTelemark=jumperPose({...clean,tick:.63});
  const standing=jumperPose({...clean,tick:1.62});
  const particles=actor=>{const faces=[];snowSpray(actor,faces,skiContact(actor));return faces.length;};
  const powder=landingPowder(clean,.12,skiContact(clean).impact,2);
  const heights=powder.map(({x,y})=>y-terrain(x));
  return {spread,lipMatches:atLip.hip.every((value,i)=>Math.abs(value-poses.release.hip[i])<1e-8),
    lateSpread:noPush.spread,stride:cleanPose.stride,hardStride:hardPose.stride,
    heldStride:heldTelemark.stride,standingStride:standing.stride,
    cleanHip:cleanPose.hip[1],hardHip:hardPose.hip[1],recoveredHip:jumperPose(recovery).hip[1],
    impacts:[skiContact(clean).impact,skiContact(hard).impact],brake:skiContact(braking).skid,
    stopped:skiContact({...braking,v:0}).skid,particles:[particles(clean),particles(braking),particles({...braking,v:0})],
    powder:{both:powder.some(p=>p.z<-.20)&&powder.some(p=>p.z>.20),peak:Math.max(...heights),
      atContact:landingPowder(clean,0,1,2).length,after:landingPowder(clean,.5,1,2).length}};
})()`,context);
assert(visualTransitions.lipMatches&&visualTransitions.spread[0]===0&&visualTransitions.spread[1]===0,JSON.stringify(visualTransitions));
assert(visualTransitions.spread.slice(2).every((value,i)=>value>visualTransitions.spread[i+1]));
assert(visualTransitions.lateSpread<visualTransitions.spread[3]&&visualTransitions.spread.at(-1)>.24);
assert(visualTransitions.stride>.25&&visualTransitions.hardStride===0);
assert(visualTransitions.heldStride>.29&&visualTransitions.standingStride===0,
  'Telemark utrzymuje rozstaw po kontakcie i płynnie wraca do równoległego ustawienia');
assert(visualTransitions.hardHip+.15<visualTransitions.cleanHip&&visualTransitions.recoveredHip>.85);
assert(visualTransitions.impacts[1]>visualTransitions.impacts[0]*1.8);
assert(visualTransitions.brake>.9&&visualTransitions.stopped===0);
assert(visualTransitions.particles[0]>0&&visualTransitions.particles[1]>0&&visualTransitions.particles[2]===0);
assert(visualTransitions.powder.both&&visualTransitions.powder.peak>.06&&visualTransitions.powder.peak<.25&&
  visualTransitions.powder.atContact===0&&visualTransitions.powder.after===0,JSON.stringify(visualTransitions.powder));
assert(vm.runInContext(`(() => {
  const hs=activeHill.hs,x=xAtDistance(hs);
  const base={state:'outrun',appearance:currentJumper(),x,y:terrain(x),z:0,yaw:0,v:20,
    outStart:5,tick:6.52,distance:hs,landing:'Telemark',landingQuality:1,landingImpact:6,touchdownPose:poses.approach};
  const raised=overrides=>{
    const rig={};
    skier({...base,...overrides},rig);
    return ['handL','handR'].every(hand=>rig.joints[hand][0][1]>rig.joints.head[1][1]+.08);
  };
  const snapshot=s;
  try {
    s={...base,flightStart:2,takeoffSpeed:25};
    const clip=recordReplayClips([{tick:0},{tick:9}]);
    return raised({})&&raised({distance:hs+.5})&&raised({landing:'Podparcie'})&&raised({distance:hs-.5,crowdRecord:true})&&
      !raised({distance:hs-.5})&&!raised({landing:'Upadek',crowdRecord:true})&&!raised({tick:5.25})&&!raised({tick:7.45})&&
      clip.landingStart+clip.landingLength>s.outStart+1.6;
  } finally {s=snapshot;}
})()`,context),'Po skoku na HS obie ręce wznoszą się na odjeździe także w ujęciu powtórki rekordu');
const touches=vm.runInContext(`['telemark','both'].map(style=>{
  const tap=id=>{
    const button=$(id);
    button.events.pointerdown({button:0,timeStamp:0,preventDefault(){}});
    button.events.click({detail:1,timeStamp:0});
  };
  document.getElementById('panel').open=false;
  init(0);start();
  const visibleOnGate=s.state==='waiting'&&!$('touch-flight').hidden;
  tap('action');
  const visibleOnStart=s.state==='inrun'&&!$('touch-balance').hidden&&$('touch-flight').hidden&&!$('action').disabled;
  while(s.tick<inrunFocusTime+.40) simulate(step);
  const press={button:0,pointerId:3,preventDefault(){}};
  $('balance-right').events.pointerdown(press);
  const beforeLip=s.pitch,beforeLean=s.inrunLean;
  simulate(step);
  const steeredRun=s.pitch===beforeLip&&s.inrunLean>beforeLean&&touchHeld.get('right')===3;
  $('balance-right').events.pointercancel(press);
  while(s.state==='inrun'&&secondsToLip(s)>step) {steerInrun();simulate(step);}
  $('balance-right').events.pointerdown(press);
  tap('action');
  while(s.state==='inrun') simulate(step);
  const pitch=s.pitch;
  const changedAtLip=!touchHeld.has('right')&&$('touch-balance').hidden&&!$('touch-flight').hidden;
  $('lower').events.pointerdown(press);
  simulate(step);
  const lowered=s.pitch<pitch;
  $('lower').events.pointercancel(press);
  const released=s.pitch-s.flightEntryPitch;
  simulate(step);
  const sensitiveRelease=Math.abs(s.pitch-s.flightEntryPitch-released)<1e-8;
  while(s.state==='flight'&&s.tick-s.flightStart<.5) simulate(step);
  updateHUD();
  const availableInFlight=!$('action').disabled&&!$('land-both').disabled;
  while(s.state==='flight'&&!(s.landCountdown<=.30)) {steerFlight();simulate(step);}
  updateHUD();
  const noCue=$('hud').dataset.cue!=='land'&&$('touch').dataset.cue===undefined
    &&!$('action').disabled&&!$('land-both').disabled;
  tap(style==='both'?'land-both':'action');
  updateHUD();
  return {style,visibleOnGate,visibleOnStart,steeredRun,changedAtLip,lowered,sensitiveRelease,availableInFlight,noCue,confirmed:$('action').disabled,timing:s.timing,landingTime:s.landingTime,landingStyle:s.landingStyle,state:s.state};
})`,context);
assert(touches.every(t=>t.visibleOnGate&&t.visibleOnStart&&t.steeredRun&&t.changedAtLip&&t.lowered&&t.sensitiveRelease&&t.availableInFlight&&t.noCue&&t.confirmed&&t.timing===1&&t.landingTime!==null&&t.landingStyle===t.style),
  JSON.stringify(touches));
assert(vm.runInContext(`(() => {
  const early=crowdReaction({state:'flight',tick:2,flightStart:1,x:xAtDistance(activeHill.k*.4)});
  const late=crowdReaction({state:'flight',tick:3,flightStart:1,x:xAtDistance(activeHill.k)});
  const landing={state:'outrun',tick:5,outStart:4,landing:'Telemark',distance:activeHill.hs};
  return crowdReaction({state:'inrun'})===0&&late>early&&
    crowdReaction({...landing,crowdRecord:true})>crowdReaction(landing)&&
    crowdReaction(landing)>crowdReaction({...landing,landing:'Upadek'})&&
    crowdReaction({...landing,tick:10})===0;
})()`,context));

(async()=>{
  await vm.runInContext(`window.DeviceOrientationEvent={requestPermission:async()=>'denied'};toggleTilt()`,context);
  assert.equal(vm.runInContext('tilt.status',context),'denied');
  await vm.runInContext(`window.DeviceOrientationEvent.requestPermission=async()=>'granted';toggleTilt()`,context);
  try {
    assert.equal(typeof events.deviceorientation,'function');
    for(const orientation of [
      {angle:0,neutral:{beta:55,gamma:0},fold:{beta:40,gamma:0}},
      {angle:90,neutral:{beta:0,gamma:-55},fold:{beta:0,gamma:-40}},
      {angle:270,neutral:{beta:0,gamma:55},fold:{beta:0,gamma:40}}
    ]) {
      context.window.screen={orientation:{angle:orientation.angle}};
      events.deviceorientation(orientation.neutral);
      assert.equal(vm.runInContext('tiltSteering(.1)',context),0);
      events.deviceorientation(orientation.fold);
      assert(vm.runInContext('tiltSteering(.2)<-10',context));
    }
    assert(vm.runInContext('tilt.stamp-=600;tiltSteering(.01)===0',context),'Stale sensor releases steering');
  } finally {
    await vm.runInContext('toggleTilt()',context);
  }
  assert.equal(events.deviceorientation,undefined);
  console.log('Sterowanie dotykowe i przechył w pionie oraz obu orientacjach poziomych.');
  const oldProfile=JSON.parse(storage.get('podmuch-athlete-v1'));
  storage.set('podmuch-athlete-v1',JSON.stringify({...oldProfile,bindingStyle:'guide',
    roster:oldProfile.roster.map(profile=>({...profile,bindingStyle:'strap'}))}));
  storage.set('podmuch-controls-v1',JSON.stringify({mouse:false,windStyle:'split'}));
  const reload=vm.createContext({document,window:{addEventListener(){}},localStorage:{getItem:key=>storage.get(key),setItem:(key,val)=>storage.set(key,val)},requestAnimationFrame(){},devicePixelRatio:1,console});
  vm.runInContext(script,reload);
  assert.equal(vm.runInContext('activeHill.hs',reload),101);
  assert.equal(vm.runInContext('activeHill.inrun',reload),'tower');
  assert.equal(vm.runInContext('best',reload),customBest);
  assert(vm.runInContext('recordFaces.length>12',reload));
  assert.equal(vm.runInContext('athlete.name',reload),'Ada Nowak');
  assert.equal(vm.runInContext('athlete.country',reload),'SLO');
  assert.equal(vm.runInContext('athleteRoster[1].name',reload),'Sokół');
  assert(vm.runInContext(`controls.mouse===false&&controls.windStyle===undefined&&
    athlete.bindingStyle===undefined&&athleteRoster.every(profile=>profile.bindingStyle===undefined)`,reload));
})().catch(error=>{console.error(error);process.exitCode=1;});
if (process.argv.includes('--render')) {
  const {render}=require('./podmuch-raster.cjs');
  for(const [i,stage] of [[0,'ready'],[1,'flight'],[2,'ready']]) {
    const shot=vm.runInContext(`capture(${i},'${stage}',1100,630)`,context);
    fs.writeFileSync(`work/podmuch-camera-${i+1}.png`,render(shot,1100,630));
  }
}
const flyingBalance=vm.runInContext(`
  prepareHill(starterHills.find(hill=>hill.id==='planica'));
  const flyingPassive=run(0,true,true,null);
  const trimPitch=actor=>{
    if(actor.tick-actor.flightStart<.92||actor.landingTime!==null)return actor.pitch;
    const {center,half}=flightBalance(actor);
    const path=Math.atan2(actor.vy,actor.vx+actor.wind);
    return center+half*mix(-.58,.44,smooth(.32,.50,-path));
  };
  const flyingControlled=run(0,true,true,trimPitch);
  const flyingHeadwind=run(1.2,true,true,trimPitch);
  [flyingPassive,flyingControlled,flyingHeadwind];
`,context);
assert(flyingBalance.every(jump=>jump.landing==='Telemark')&&
  flyingBalance[0].distance>185&&flyingBalance[1].distance>flyingBalance[0].distance+3&&
  flyingBalance[1].distance<flyingBalance[0].distance+20&&flyingBalance[2].distance>240,'Stabilny lot bez korekty także na mamucie');
assert(vm.runInContext(`(()=>{
  down.clear();prepareHill(zakopane);init(0);start();action();
  while(s.state==='inrun') {
    if(secondsToLip(s)<=step) action();
    simulate(step);
  }
  while(s.tick-s.flightStart<1.0) simulate(step);
  const before=s.pitch;
  down.add('down');
  simulate(step);
  const tap=before-s.pitch;
  for(let i=0;i<46;i++) simulate(step);
  down.delete('down');
  const held=before-s.pitch;
  const balance=flightBalance(s);
  return tap>0&&tap<.45&&held>tap*12&&glideError(s.pitch,balance)>0;
})()`,context),'Krótkie naciśnięcie daje małą korektę, przytrzymanie pozwala wyjść poza strefę');
assert(vm.runInContext(`(() => {
  init(0);athletePanel();
  $('athlete-tab-inrun').events.click();
  frame(1000000);
  frame(1000100);
  const idle=lastDraw===1000000;
  $('athlete-pose-tuckHeight').events.input({target:{value:'-8'}});
  frame(1000200);
  const updated=lastDraw===1000200&&draftOutfit.technique.tuckHeight===-8;
  frame(1000300);
  const settled=lastDraw===1000200;
  $('athlete-tab-equipment').events.click();
  frame(1000400);
  $('color-bindings').events.input({target:{value:'#fb5a15'}});
  frame(1000500);
  const manual=lastDraw===1000500&&draftOutfit.bindings==='#fb5a15';
  const saved=localStorage.getItem('podmuch-athlete-v1');
  const suit=draftOutfit.suit;
  $('outfit-randomize').events.click();
  frame(1000600);
  const picked=draftOutfit.suit;
  const randomized=lastDraw===1000600&&picked!==suit&&draftOutfit.customSkiPaint&&
    draftOutfit.technique.tuckHeight===-8&&athleteColors.every(([id])=>
      /^#[0-9a-f]{6}$/.test(draftOutfit[id])&&$('color-'+id).value===draftOutfit[id]);
  $('outfit-randomize').events.click();
  return idle&&updated&&settled&&manual&&randomized&&draftOutfit.suit!==picked&&
    localStorage.getItem('podmuch-athlete-v1')===saved;
})()`,context),'Podgląd kreatora odświeża się po edycji i odpoczywa między zmianami');
assert(vm.runInContext(`(() => {
  $('panel').close();
  init(0);
  stage.dataset.touchControls='';
  stage.clientWidth=320;stage.clientHeight=680;
  resizeViewport();
  start();action();simulate(step);
  const tick=s.tick;
  touchHeld.set('left',1);
  stage.clientWidth=690;stage.clientHeight=300;
  resizeViewport();
  return width===690&&height===300&&cameraReset&&s.state==='inrun'&&s.tick===tick&&touchHeld.size===0;
})()`,context),'Obrót telefonu dostosowuje kadr i zachowuje trwający skok');

// Source time must be enough to reconstruct cuts, weather and the rival's pose.
assert(vm.runInContext(`(() => {
  const shot=t=>directedShot(t,7,12,19);
  const a={name:'Adam',country:'POL'},b={name:'Jan',country:'POL'};
  const style=row=>JSON.stringify(rivalTechnique(row));
  const wind=(u,w=1,z=.6)=>windField(w,z,4,u*hillScale,terrain(u*hillScale)+5,0);
  const steady=variableWindAt(1,.6,4);
  const scale=adaptiveRenderScale();
  for(let i=0;i<5;i++)scale.observe(68);
  return [0,2,4.7,7,10,12,13.7,14.7].map(shot).join('/')===
    'Trener/Najazd/Wieża/Próg/Profil/Lądowanie/Wybieg/Reakcja'&&
    style(a)===style({...a,bib:54})&&style(a)!==style(b)&&
    wind(0).wind===steady.wind&&wind(200).windSide===steady.windSide&&
    wind(46).wind!==wind(95).wind&&wind(46).windSide===wind(46).windSide&&
    Math.hypot(wind(53,0,0).wind,wind(53,0,0).windSide)===0&&
    scale.factor<1;
})()`,context));
assert(vm.runInContext(`(() => {
  const room={wind:.85,sideWind:1.04};
  const summary={waited:1.37,flightStart:5};
  for(const field of [variableWindAt,windField]) {
    const rows=[];
    let z=0,vz=.03;
    const round=n=>Math.round(n*1000)/1000;
    for(let i=0;i<420;i++){
      const age=i*step,tick=5+age,x=24*age,y=terrain(x)+4;
      if(i%5===0)rows.push({state:'flight',tick:round(tick),x,y,z:round(z),vz:round(vz)});
      const local=field(room.wind,room.sideWind,tick+summary.waited,x,y,z);
      vz+=lateralAcceleration(local.windSide,vz,age)*step;
      z+=vz*step;
    }
    if(replayWindModel(room,summary,rows)!==field)return false;
  }
  return replayWindModel(room,summary,[])===variableWindAt;
})()`,context),'Rozpoznawanie obu modeli wiatru po zapisie na serwerze v1');
assert(vm.runInContext(`(() => {
  prepareHill(zakopane);
  init(0);
  const el=id=>document.getElementById(id);
  const labels={};
  let pillDuringTour='';
  for(const mode of ['training','contest','cup','tour','hotseat']) {
    el('game-mode').events.change({target:{value:mode}});
    labels[mode]=el('start-label').textContent;
    if(mode==='tour') pillDuringTour=el('menu-hill-pill').textContent;
  }
  el('game-mode').events.change({target:{value:'training'}});
  const summaryDefault=el('menu-series-summary').textContent;
  el('menu-series-drawer').hidden=true;
  el('menu-series-toggle').events.click();
  const drawerOpened=el('menu-series-drawer').hidden===false&&
    el('menu-series-toggle').attrs['aria-expanded']==='true'&&
    el('menu-series-toggle').textContent==='Ukryj';
  el('menu-series-toggle').events.click();
  const drawerClosed=el('menu-series-drawer').hidden===true&&
    el('menu-series-toggle').attrs['aria-expanded']==='false'&&
    el('menu-series-toggle').textContent==='Zmień';
  selectMenuTab('career');
  const careerActive=el('menu-tab-career').attrs['aria-selected']==='true'&&
    el('menu-tab-quick').attrs['aria-selected']==='false'&&
    el('menu-pane-career').hidden===false&&el('menu-pane-quick').hidden===true;
  selectMenuTab('online');
  const onlineActive=el('menu-tab-online').attrs['aria-selected']==='true'&&
    el('menu-pane-online').hidden===false&&el('menu-pane-career').hidden===true;
  selectMenuTab('quick');
  const quickActive=el('menu-tab-quick').attrs['aria-selected']==='true'&&
    el('menu-pane-quick').hidden===false;
  return labels.training==='Rozpocznij trening · Wielka Krokiew'&&
    labels.contest==='Start konkursu · Wielka Krokiew (HS140)'&&
    labels.cup==='Rozpocznij Puchar Świata'&&
    labels.tour==='Start Turnieju 4 Skoczni'&&
    /^Start Hot Seat · \\d+ graczy$/.test(labels.hotseat)&&
    pillDuringTour==='Oberstdorf · HS137'&&
    summaryDefault==='Belka: Auto (8)'&&
    drawerOpened&&drawerClosed&&careerActive&&onlineActive&&quickActive;
})()`,context),'Zakładki menu Wariantu 1, szuflada opcji serii i dynamiczne etykiety startu');
storage.delete('podmuch-career-v1');
vm.runInContext('refreshCareerSummary()',context);
assert.equal(el('menu-career-tab-badge').textContent,'Nowa');
assert.equal(el('menu-career-tab-badge').dataset.alert,'false');
storage.set('podmuch-career-v1',JSON.stringify({season:2,chapter:2,club:'podhale',budget:1240,readiness:88,pending:null}));
vm.runInContext('refreshCareerSummary()',context);
assert.equal(el('menu-career-tab-badge').textContent,'S2');
assert.equal(el('menu-career-tab-badge').dataset.alert,'false');
storage.set('podmuch-career-v1',JSON.stringify({season:2,chapter:2,club:'podhale',budget:1240,readiness:88,pending:{round:1}}));
vm.runInContext('refreshCareerSummary()',context);
assert.equal(el('menu-career-tab-badge').textContent,'Seria!');
assert.equal(el('menu-career-tab-badge').dataset.alert,'true');
assert.equal(el('menu-career-card').dataset.alert,'true');
storage.delete('podmuch-career-v1');
vm.runInContext('refreshCareerSummary()',context);

