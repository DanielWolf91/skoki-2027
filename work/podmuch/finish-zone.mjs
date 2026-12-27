// Floor plan in venue units. Keep the centre aisle, both stairways and the
// rear return lane clear. Front row first so LOD never loses the handshake.
const posts=[
  ['coach',1.23,1.9],['tv',-1.54,1.83],['staff',2.45,2.1],['press',-5.22,1.63],
  ['reporter',1.65,5.75],['tv',1.28,4.52],['press',5.49,4.04],['staff',-5.88,6.78],
  ['coach',-2.4,6.94],['staff',4.93,2.15],['press',-3.63,1.62],['tv',5.74,2.81],
  ['staff',-6.5,4.57],['staff',-5.02,6.97],['reporter',-1.32,7.35],['press',4.39,3.54],
  ['staff',3.65,1.89],['coach',-6.38,2.1],['staff',-3.5,6.75],['press',5.45,5.72],
  ['staff',-2.27,5.42],['reporter',-6.52,5.87],['staff',-1.16,4.72],['press',-1.15,5.96],
  ['coach',5.67,1.36],['tv',-6.38,3.27],['staff',-1.23,8.7],['staff',-1.24,9.79],
  ['staff',-3.55,5.69],['reporter',4.48,4.88],['coach',-4.48,5.97],['press',6,6.34],
  ['staff',-5.25,2.58],['staff',-5.97,7.83],['staff',-4.08,7.65],['staff',-2.2,7.89],
  ['staff',-1.22,3.2],['press',1.1,3.18],['staff',-5.68,5.83],['coach',4.52,1.19],
  ['staff',-6.54,1.15],['staff',-3.15,7.69],['staff',3.31,2.82],['press',5.87,4.93],
  ['staff',-4.99,7.84],['staff',-1.97,9.72],
  ['staff',6.62,7.65],['staff',6.54,8.64],['coach',6.62,9.74],['staff',5.41,9.99],
  ['staff',-6.47,6.83],['staff',3.24,10.05],['tv',4.25,9.97],['coach',-6.53,7.78],
  ['staff',2.17,10.05],['staff',1.16,10.05]
];
const counts=[4,10,17,29,39,46];
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const angle=(a,b)=>Math.atan2(b.z-a.z,b.x-a.x);
const point=(p,h=1.48)=>[p.x,p.y+h,p.z];

export function finishReaction(actor,scene){
  if(scene.ceremony)return 'victory';
  if(actor.landing==='Upadek')return 'fall';
  if(actor.crowdRecord||scene.record)return 'record';
  if(actor.landing==='Podparcie')return 'poor';
  if(scene.won)return 'victory';
  if(scene.takesLead)return 'lead';
  return actor.distance>=scene.k?'good':'poor';
}

export function planFinish(v,actor,scene){
  const {x,y,z,prop:p}=v;
  const {time,still,level,quality,ceremony,interview,rows,rivals}=scene;
  const media=interview?actor:scene.pressSpot;
  const pos=(u,w,h=0)=>({x:x+p*u,y:y-.09+h,z:z+p*w});
  const staff=[],skiers=[];
  const age=actor.exitAge??(actor.tick-actor.outStart);
  const reaction=finishReaction(actor,scene);
  const positive=!['poor','fall'].includes(reaction);
  const celebrate=positive&&reaction!=='good';
  const movingOff=actor.exitAge!==undefined&&scene.takesLead;
  const active=!interview&&(ceremony||actor.state==='outrun'||actor.exitAge!==undefined);
  const responding=active&&(ceremony||age<6);
  const count=Math.max(media?6+Math.min(rivals.length,4):ceremony?7:3,Math.round(counts[level]*([.5,.9,1,1][quality]??1)));
  const subject=actor.hidden?pos(0,0):actor;
  const focus=ceremony?pos(3.2,7.1):subject;
  const meeting=pos(0,1.72);
  const distance=Math.hypot(actor.x-meeting.x,actor.z-meeting.z);
  const greeting=active&&!still&&!ceremony&&positive&&actor.gaitAmount>0?
    1-ease((distance-.085)/.45):0;
  let leader;
  if(!ceremony&&!interview&&rivals.length){
    // When the lead changes, step down the front of the leader's stand,
    // then turn away to clear the incoming jumper's route.
    const t=movingOff?(still?6:age):0,down=ease((t-.75)/1.44),away=ease((t-2.19)/2.3);
    const stepHeight=.45-.24*ease((t-1.06)/.36)-.21*ease((t-1.66)/.4);
    leader={...pos(-4.7+2.42*away,4.33-1.49*down+1.42*away,stepHeight*p-.04*(1-down)),
      appearance:rivals[0],uprightSkis:true,yaw:-Math.PI/2+2.04*ease((t-1.91)/.66)-2.04*ease((t-4.09)/.64),
      walkDistance:p*(1.49*down+2.8*away),walkWeight:ease((t-.75)/.27)*(1-ease((t-4.12)/.37)),
      action:t>.75&&t<4.49?'walk':movingOff?'greet':'nervous'};
    skiers.push(leader);
  }
  if(!interview&&!ceremony){
    if(rivals[1]&&quality>=1)skiers.push({...pos(-3.55,6.24),appearance:rivals[1],action:'watch',yaw:1.28});
    if(rivals[2]&&quality>=1&&!media)skiers.push({...pos(4.46,5.65),appearance:rivals[2],action:'gear',yaw:-1.84});
    if(rivals[3]&&quality>=2){
      const f=still?0:(time%10)/10,u=.5-.5*Math.cos(Math.PI*2*f);
      skiers.push({...pos(-1.37,4.2+3.16*u),appearance:rivals[3],action:'walk',
        yaw:Math.PI*(.5-ease((f-.44)/.12)+ease((f-.94)/.06)),
        walkDistance:3.16*p*(f>.5?2-u:u),walkWeight:Math.abs(Math.sin(Math.PI*2*f))});
    }
  }
  const coach=scene.coach;
  const mainTeam=scene.country;
  const label=coach?.name;
  const cameraTarget=interview?point(actor,1.6):point(focus,ceremony?1.98:1.32);
  for(let i=0;i<posts.length&&staff.length+skiers.length<count;i++){
    const [role,u,w]=posts[i];
    let place=pos(u,w);
    if(!i)place.x=x+1.21; // Human arm length does not scale with the hill.
    if(media){
      if(i===4)place={x:media.x-.94,y:media.y,z:media.z-.18};
      else if(i===5)place=pos(1.02,4.78);
      else if(u>1&&u<5.4&&w>2.9)continue;
    }
    if(skiers.length>=4&&u<-.6&&u>-2.25&&w>2.65)continue;
    if(!media&&!ceremony&&i>2&&u>0&&u<4.05&&w>2&&w<6.25&&Math.abs(u-.88*(w-2.35))<1.06)continue;
    if(leader&&w>2.15&&w<3.65&&u< -2&&u> -5.8)continue;
    if(staff.some(a=>Math.hypot(a.x-place.x,a.z-place.z)<.67))continue;
    if(skiers.some(a=>Math.hypot(a.x-place.x,a.z-place.z)<.83)||
       (!actor.hidden&&Math.hypot(actor.x-place.x,actor.z-place.z)<.74))continue;
    const home=i<4||i%5===2;
    const country=home?mainTeam:((rows.length&&rows[i%rows.length].country)||['AUT','NOR','SLO','GER','JPN'][i%5]);
    const name=i===0?coach?.name:i===2?scene.staff?.name:role==='reporter'?scene.reporter:'';
    let action,target=cameraTarget;
    if(role==='press')action=responding&&celebrate&&!still?'flash':'photo';
    else if(role==='tv')action='film';
    else if(role==='reporter')action=(interview||actor.atPress)&&i===4?'interview':'talk';
    else if(!i&&greeting>0){
      action='highfive';target=[actor.x+.645,actor.y+1.58,actor.z+.175];
    }else if(active&&reaction==='fall')action='concern';
    else if(active&&!positive&&i===0)action='console';
    else if(responding&&positive&&(age>.13*(i%5)||ceremony))action=celebrate&&home?'cheer':'clap';
    else if(!i&&distance<2.8)action=positive?'clap':'console';
    else {
      action=['idle','talk','radio','talk','idle'][(i+Math.floor(time/5+i*.38))%5];
      if(action==='talk'){
        const partner=posts[i%2?i-1:i+1]||posts[0];
        target=point(pos(partner[1],partner[2]));
      }
    }
    const yaw=angle(place,{x:target[0],z:target[2]});
    staff.push({...place,role,greeting,country,name,action,target,yaw,seed:i+1});
  }
  const shot=finishCamera(v,actor,scene,staff,leader,distance);
  return {staff,skiers,venue:v,level,rows,greeting,time,shot,label,reaction};
}

// Hard cuts only in the directed feed. Never alter saved camera parameters.
function finishCamera(v,a,scene,staff,leader,distance){
  const {ceremony,interview,directed,aspect,cpu}=scene;
  if(!interview&&(a.atPress?scene.manualView:!directed))return null;
  const {x,y,z,prop:p}=v;
  function cut(name,eye,aim,zoom,fit=1){
    return {name,plannedEye:eye,plannedAim:aim,focal:Math.min(zoom,aspect*fit)};
  }
  if(interview||a.atPress)return cut('press',[a.x-.69+(interview?.13*scene.time:.19),a.y+1.56,a.z-2.12],
    [a.x-.44,a.y+(interview?1.33:1.45),a.z],interview?1.27:1.03,1.12);
  if(ceremony){
    if(a.tick>6.04&&a.tick<7.22)return cut('photographers',[x+3.65*p,y+1.69,z+6.01*p],
      [x+5.25*p,y+1.31,z+3.7*p],.96*p,1.04*p);
    return null;
  }
  const age=a.exitAge;
  if(cpu&&a.state==='outrun'&&a.tick-a.outStart>1.31&&leader)
    return cut('leader',[leader.x+.75,leader.y+1.6,leader.z-2.61],point(leader,1.48),1.22,1.29);
  if(!cpu&&a.state==='outrun'&&!a.nightCelebration&&a.landing!=='Upadek'&&a.v<9&&a.tick-a.outStart>2.32)
    return cut('waiting',[a.x+1.72,a.y+1.52,a.z-2.68],point(a,1.27),1.32,1.46);
  if(age===undefined||a.hidden)return null;
  if(age<2.08&&staff.length){
    const c=staff[0];
    return cut('coach',[x-.52*p,y+1.72,z+.03*p],point(c,1.57),.92*p,1.15*p);
  }
  if(leader&&!scene.takesLead&&age>=2.08&&age<3.93)
    return cut('leader',[leader.x+.75,leader.y+1.6,leader.z-2.61],point(leader,1.48),1.22,1.29);
  if(a.z>z-5*p&&a.z<z+2.45*p){
    const near=1-ease((distance-1.42)/3);
    return cut('gate',[x-.27*p,y+2.06,a.z-3.63],[x+.48*near,y+1.25,a.z+.51],1.06,1.48);
  }
  return null;
}

// A broadcast camera may sit on the other side of a person in a custom view.
// Keep the sight line to the subject clear, including the full width of skis.
export function clearView(zone,eye,aim,actor){
  if(!zone||actor.hidden)return;
  const target=zone.shot?aim:point(actor,1.28);
  const dx=target[0]-eye[0],dz=target[2]-eye[2],d2=dx*dx+dz*dz;
  if(d2<.01)return;
  function clear(person){
    if(person.action==='interview'||person.action==='highfive')return true;
    const t=((person.x-eye[0])*dx+(person.z-eye[2])*dz)/d2;
    if(t<0||t>=.94)return true;
    if(eye[1]+(target[1]-eye[1])*t>person.y+2.14)return true;
    return Math.hypot(person.x-eye[0]-dx*t,person.z-eye[2]-dz*t)>.51;
  }
  zone.staff=zone.staff.filter(clear);
  zone.skiers=zone.skiers.filter(clear);
}
