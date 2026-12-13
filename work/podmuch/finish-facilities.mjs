import {
  BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute,
  Group, InstancedMesh, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D,
  PlaneGeometry, SRGBColorSpace, Vector3
} from 'three';

// The apron is built in resultsVenue coordinates. The centre aisle, both staircases
// and the strip behind the tents are reserved for the skier's exit sequence.
const steel=0x94a9b9, dark=0x182634, black=0x0d1521, white=0xeef7fc, sea=0x12727b;
function canvasMap(w,h) {
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  const map=new CanvasTexture(c);
  map.colorSpace=SRGBColorSpace;
  map.anisotropy=4;
  return map;
}

// One mesh for the entire opaque kit, including its atlas of printed signs.
// The two scoreboards share a separate, smaller, infrequently updated texture.
function batch() {
  const xyz=[],rgb=[],uv=[],indices=[],color=new Color();
  function quad(a,b,c,d,paint,tile) {
    const n=xyz.length/3;
    xyz.push(...a,...b,...c,...d);
    indices.push(n,n+1,n+2,n,n+2,n+3);
    color.set(paint);
    for(let i=0;i<4;i++)rgb.push(color.r,color.g,color.b);
    if(tile===undefined)for(let i=0;i<4;i++)uv.push(.75,.041);
    else {
      const [u,v,w,h]=tile;
      uv.push(u,v,u+w,v,u+w,v+h,u,v+h);
    }
  }
  function box(x,y,z,w,h,d,paint) {
    const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,n=z-d/2,f=z+d/2;
    const A=[l,b,n],B=[r,b,n],C=[r,t,n],D=[l,t,n];
    const E=[l,b,f],F=[r,b,f],G=[r,t,f],H=[l,t,f];
    quad(B,A,D,C,paint);quad(E,F,G,H,paint);
    quad(A,E,H,D,paint);quad(F,B,C,G,paint);
    quad(D,H,G,C,paint);quad(E,A,B,F,paint);
  }
  function bar(a,b,r,paint,top=r,sides=6) {
    const dir=new Vector3().subVectors(new Vector3(...b),new Vector3(...a)).normalize();
    const u=new Vector3(0,1,0);
    if(Math.abs(dir.y)>.96)u.set(1,0,0);
    u.cross(dir).normalize();
    const v=new Vector3().crossVectors(dir,u);
    let p,q;
    const point=(o,s,x,y)=>[o[0]+s*(x*u.x+y*v.x),o[1]+s*(x*u.y+y*v.y),o[2]+s*(x*u.z+y*v.z)];
    for(let i=0;i<=sides;i++){
      const angle=Math.PI*2*i/sides,x=Math.cos(angle),y=Math.sin(angle);
      const nextP=point(a,r,x,y),nextQ=point(b,top,x,y);
      if(i)quad(p,nextP,nextQ,q,paint);
      p=nextP;q=nextQ;
    }
  }
  function panel(x,y,z,w,h,angle,tile) {
    const a=Math.cos(angle)*w/2,b=Math.sin(angle)*w/2,t=y+h/2,l=y-h/2;
    quad([x+a,l,z-b],[x-a,l,z+b],[x-a,t,z+b],[x+a,t,z-b],0xffffff,tile);
  }
  function finish() {
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(xyz,3));
    g.setAttribute('color',new Float32BufferAttribute(rgb,3));
    g.setAttribute('uv',new Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    return g;
  }
  return {quad,box,bar,panel,finish};
}

function markings(){
  const map=canvasMap(1024,512),ctx=map.image.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,1024,512);
  const titles=['SKI TEAM','RACE SERVICE','STREFA MEDIÓW','ZAWODNICY','SLATNAR','WORLD RACE','FLIGHT ELITE'];
  const backgrounds=['#0f4264','#0b6066','#143444','#0b6066','#ffcc1a','#db3b33','#1668ae'];
  for(const [i,title] of titles.entries()){
    ctx.save();ctx.translate(i%2*512,(i>>1)*128);
    ctx.fillStyle=backgrounds[i];ctx.fillRect(0,0,512,128);
    ctx.fillStyle=i===4?'#152744':'#f6fcff';
    ctx.font='italic 900 66px Arial, sans-serif';ctx.textAlign='center';
    ctx.fillText(title,255,86,430);
    ctx.restore();
  }
  // Two extra rail labels share the edge of the white swatch.
  ctx.fillStyle='#15394b';ctx.fillRect(512,384,512,80);
  ctx.fillStyle='white';ctx.textAlign='center';ctx.font='italic 900 46px Arial, sans-serif';
  ctx.fillText('TV    /    FOTO',637,441,208);ctx.fillText('SERWIS',895,441,209);
  map.needsUpdate=true;
  return map;
}
const tile=i=>[(i%2)*.5+.01,.75-(i>>1)*.25+.015,.48,.22];

function buildKit() {
  const {quad,box,bar,panel,finish}=batch(),screens=batch();
  function tent(x,color,trim,id) {
    const l=x-1.54,r=x+1.54,n=8.23,f=10.55,e=2.39;
    for(const a of [l+.08,r-.08])for(const z of [n+.1,f-.1]){
      bar([a,0,z],[a,e,z],.031,steel);
      box(a,.057,z,.15,.114,.15,dark);
      bar([a,1.94,z],[a+Math.sign(x-a)*.55,e,z],.021,steel);
    }
    // A ridge cap over four tensioned roof panels, with a contrasting drip edge.
    const A=[l,e,n],B=[r,e,n],C=[r,e,f],D=[l,e,f],L=[x-.42,3.06,9.39],R=[x+.42,3.06,9.39];
    quad(A,L,R,B,color);quad(B,R,[x+.42,3.06,9.4],C,color);
    quad(C,R,L,D,color);quad(D,L,[x-.42,3.06,9.38],A,color);
    for(const [p,q] of [[A,L],[D,L],[B,R],[C,R],[L,R]])bar(p,q,.017,trim);
    box(x,e-.137,n,3.08,.274,.028,color);
    box(x,e-.27,n,3.08,.036,.035,trim);
    panel(x,e-.129,n-.016,1.48,.232,0,tile(id));
    for(const a of [l,r])box(a,e-.133,9.39,.017,.266,2.32,color);
    box(x,1.17,10.48,2.91,2.34,.04,color);
    box(x,1.29,10.454,2.92,.1,.02,trim);
    box(x,.025,9.42,3.03,.05,2.18,dark);
  }
  tent(-6.42,0x0f4264,0xe9314a,0);tent(-3.29,0x0b6066,0x76edce,1);
  // Rubber-lined ski cradle. Slightly curved tips and separate toe plates.
  for(const x of [-7.64,-6.22]){
    box(x,.62,8.85,.052,1.16,.06,steel);
    box(x,.104,8.85,.07,.07,.58,steel);
  }
  for(const y of [.22,1.12])box(-6.93,y,8.81,1.55,.085,.064,dark);
  for(let i=0;i<6;i++) {
    const x=-7.48+i*.215,face=8.9,paint=[0xffcc1a,0xdb3b33,0x1668ae][i>>1];
    const y=2.04+.045*(i>>1);
    box(x,y/2+.065,face,.116,y-.03,.025,paint);
    box(x,.61,face-.019,.081,.19,.031,black);
    box(x,.69,face-.044,.088,.07,.063,steel);
    box(x,1.28,face-.017,.116,.05,.009,white);
    quad([x+.058,y+.05,face],[x-.058,y+.05,face],[x-.044,y+.176,face-.065],[x+.044,y+.176,face-.065],paint);
    const [u,v,w,h]=tile(4+(i>>1)),a=face-.015;
    quad([x-.056,1.42,a],[x-.056,y,a],[x+.056,y,a],[x+.056,1.42,a],0xffffff,[u,v,w,h]);
  }
  // Slatted bench, two duffels with webbing, service table and clamps.
  for(const x of [-5.98,-5.24])box(x,.23,8.95,.043,.4,.32,dark);
  for(let i=0;i<3;i++)box(-5.61,.44,8.78+i*.145,1.03,.04,.135,0xb68359);
  for(const [x,y,z,paint] of [[-5.64,.46,8.94,0x244868],[-4.32,.05,8.69,0xb72d48]]) {
    bar([x-.295,y+.16,z],[x+.295,y+.16,z],.16,paint,.16,10);
    for(const s of [-1,1]){
      const a=x+s*.17;
      bar([a-.024,y+.16,z],[a+.024,y+.16,z],.164,black,.164,10);
      box(x+s*.302,y+.16,z,.037,.254,.266,black);
      bar([a,y+.3,z],[x+s*.08,y+.42,z],.015,black);
    }
    bar([x-.08,y+.42,z],[x+.08,y+.42,z],.019,black);
  }
  for(const x of [-4.25,-2.14])for(const z of [9.18,9.72])bar([x,.05,z],[x,.88,z],.028,steel);
  box(-3.21,.88,9.45,2.5,.09,.63,black);
  for(const x of [-4.16,-2.5])box(x,1.02,9.32,.14,.19,.22,0xde4245);
  box(-3.33,1.14,9.32,2.65,.035,.114,0xffcb22);

  for(const side of [-1,1]){
    const x=side<0?-7.53:6.93;
    for(let i=0;i<3;i++){
      const z=2.44+i*1.72;
      bar([x,0,z],[x,1.04,z],.035,steel);
      box(x,.037,z,.46,.074,.086,dark);
      if(i<2){
        bar([x,1.04,z],[x,1.04,z+1.72],.038,steel);
        box(x,.59,z+.86,.026,.79,1.69,side<0?sea:dark);
        panel(x-side*.018,.62,z+.86,1.44,.32,side*Math.PI/2,
          i===0?tile(side<0?3:2):[side<0?.77:.52,.103,.21,.122]);
        box(x,.235,z+.86,.034,.054,1.69,0x74e2ca);
      }
    }
    for(let i=0;i<2;i++){
      let prev;
      for(let j=0;j<=12;j++){
        const point=[x+side*(.29+.048*Math.sin(j+i*2)),.019,2.24+j*.384];
        if(prev)bar(prev,point,.016,i?black:0x394857);
        prev=point;
      }
    }
  }

  // A locked-off camera across the mixed zone points towards the leader.
  const tripodX=-7.55,tripodZ=6.62;
  for(let i=0;i<3;i++){
    const dx=Math.cos(2.094*i)*.4,dz=Math.sin(2.094*i)*.4;
    bar([tripodX+dx,.01,tripodZ+dz],[tripodX,1.36,tripodZ],.017,steel,.033);
    bar([tripodX,.39,tripodZ],[tripodX+.68*dx,.44,tripodZ+.68*dz],.012,black);
  }
  bar([tripodX,.34,tripodZ],[tripodX,1.42,tripodZ],.027,black);
  box(tripodX,1.45,tripodZ,.18,.12,.19,dark);
  box(tripodX,1.6,tripodZ,.23,.21,.24,black);
  box(tripodX,1.729,tripodZ,.057,.048,.045,0xff2643);
  const lens=(d,y=1.6)=>[tripodX+d*.8,y,tripodZ-d*.6];
  bar(lens(.06),lens(.34),.081,dark,.097,12);
  bar(lens(.21),lens(.228),.097,0xd64436,.097,12);
  bar(lens(.32),lens(.42),.096,black,.111,12);
  bar(lens(.386),lens(.389),.09,0x346490,.001,12);
  bar(lens(-.09,1.53),lens(-.38,1.32),.02,dark);
  for(let i=0;i<2;i++){
    const loop=j=>[-7.44+.19*Math.cos(j*Math.PI/8),.023+i*.031,1.96+.23*Math.sin(j*Math.PI/8)];
    for(let j=0;j<16;j++)bar(loop(j),loop(j+1),.017,black);
  }

  function display(x,z,side) {
    const w=side?1.31:1.75,h=w/2;
    box(x,.06,z,side?.42:.84,.12,side?.84:.42,dark);
    bar([x,0,z],[x,1.56,z],.056,steel);
    box(x,1.52,z,side?.112:w+.08,h+.083,side?w+.08:.112,black);
    screens.panel(x-(side?.058:0),1.52,z-(side?0:.058),w,h,side?Math.PI/2:0,[0,0,1,1]);
  }
  display(-2.85,8.44,false);display(6.98,5.38,true);
  // Gas patio heater and protective guard.
  const X=6.86,Z=6.58;
  const column=(a,b,r,c,q=r)=>bar([X,a,Z],[X,b,Z],r,c,q,14);
  column(0,.1,.28,black);column(.10,.67,.233,steel,.194);
  column(.67,.75,.19,dark,.061);column(.74,1.63,.045,steel);
  column(1.63,1.68,.176,dark);column(1.68,1.96,.122,0xff8030);
  for(let i=0;i<12;i++){
    const x=X+.15*Math.cos(i*.524),z=Z+.15*Math.sin(i*.524);
    bar([x,1.68,z],[x,1.96,z],.008,steel);
  }
  column(1.96,2.08,.366,steel,.078);column(2.08,2.11,.082,dark,.001);
  return {kit:finish(),screens:screens.finish()};
}

function makeScreen() {
  const map=canvasMap(512,256),ctx=map.image.getContext('2d');
  // Cache values rather than the row references. The competition can mutate
  // a result in place, or supply a fresh list with the same three leaders.
  let previousLevel;
  const previous=[];
  function refresh(rows,level){
    const count=Math.min(rows?.length??0,3);
    let same=level===previousLevel&&previous.length===count;
    for(let i=0;i<count;i++){
      const row=rows[i],old=previous[i]??(previous[i]={});
      if(old.place!==row.place||old.name!==row.name||old.points!==row.points||old.country!==row.country){
        same=false;
        old.place=row.place;old.name=row.name;old.points=row.points;old.country=row.country;
      }
    }
    if(same)return;
    previousLevel=level;
    previous.length=count;
    const lines=previous.map(({name,country,points,place},i)=>[
      String(place??i+1),String(name??''),String(country??''),
      Number.isFinite(points)?points.toFixed(1).replace('.',','):'–'
    ]);
    ctx.fillStyle='#061627';ctx.fillRect(0,0,512,256);
    ctx.fillStyle='#0d565e';ctx.fillRect(0,0,512,60);
    ctx.fillStyle='#78f5d6';ctx.fillRect(0,57,512,3);
    ctx.font='900 31px Arial, sans-serif';ctx.textAlign='left';
    ctx.fillStyle='#fff';ctx.fillText(level?'KLASYFIKACJA':'TRENING',15,42);
    ctx.fillStyle='#78f5d6';ctx.fillText('SKOKI 2027',305,42);
    if(!lines.length){
      ctx.font='italic 900 48px Arial, sans-serif';
      ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText('SKI JUMPING',256,160);
      ctx.fillStyle='#78f5d6';ctx.font='700 25px Arial, sans-serif';
      ctx.fillText('STREFA WYNIKÓW',256,207);
    }
    for(const [i,[rank,name,country,points]] of lines.entries()) {
      const y=65+i*63;
      ctx.fillStyle=i?'#11283b':'#165057';ctx.fillRect(0,y,512,58);
      ctx.font='bold 30px Arial, sans-serif';ctx.textAlign='left';
      ctx.fillStyle='#7bfce0';ctx.fillText(rank,15,y+39,37);ctx.fillText(country,60,y+39,70);
      ctx.fillStyle='#fff';ctx.fillText(name,147,y+39,236);
      ctx.textAlign='right';ctx.fillText(points,495,y+39,97);
    }
    map.needsUpdate=true;
  }
  return {map,refresh};
}

function heaterVapour() {
  const map=canvasMap(64,64),ctx=map.image.getContext('2d');
  const g=ctx.createRadialGradient(32,32,1,32,32,32);
  g.addColorStop(0,'#eef7ff');g.addColorStop(.52,'#d7eaff70');g.addColorStop(1,'#ffffff00');
  ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
  const steam=new InstancedMesh(new PlaneGeometry(1,1),
    new MeshBasicMaterial({map,transparent:true,opacity:.125,depthWrite:false,side:DoubleSide}),9);
  steam.material.forceSinglePass=true;
  const pose=new Object3D();
  function rise(time){
    for(let i=0;i<steam.count;i++){
      const phase=(time*.52+i/steam.count)%1;
      pose.position.set(6.86-.24*phase+.046*Math.sin(i+time*3),2.13+.84*phase,6.58+.03*Math.cos(time*2+i));
      pose.rotation.set(0,i*1.95,time+i);
      pose.scale.setScalar(.78*Math.sqrt(phase)*(1-phase**4));
      pose.updateMatrix();
      steam.setMatrixAt(i,pose.matrix);
    }
    steam.instanceMatrix.needsUpdate=true;
  }
  rise(0);
  steam.computeBoundingSphere();steam.boundingSphere.radius+=1;
  return {steam,rise};
}

export function makeFacilities(scene) {
  const root=new Group(),{kit,screens}=buildKit(),score=makeScreen(),{steam,rise}=heaterVapour();
  const solid=new Mesh(kit,new MeshStandardMaterial({
    vertexColors:true,map:markings(),side:DoubleSide,roughness:.71,metalness:.1
  }));
  solid.castShadow=solid.receiveShadow=true;
  const displays=new Mesh(screens,new MeshBasicMaterial({map:score.map,toneMapped:false}));
  root.add(solid,displays,steam);root.visible=false;scene.add(root);
  return {
    update(venue,rows,time,still,level){
      root.visible=!!venue;
      if(!venue)return;
      const {x,y,z,prop}=venue;
      root.position.set(x,y-.09,z);
      root.scale.setScalar(prop);
      score.refresh(rows,level);
      steam.visible=!still;
      if(!still)rise(time);
    },
    dispose(){
      scene.remove(root);
      for(const mesh of root.children){
        mesh.geometry.dispose();mesh.material.map.dispose();mesh.material.dispose();
      }
      steam.dispose();
    }
  };
}
