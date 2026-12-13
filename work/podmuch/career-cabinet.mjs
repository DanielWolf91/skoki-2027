// Separate, on-demand 3D viewer. No second WebGL context or animation loop during play.
const metals=[[247,182,65],[204,226,240],[211,118,68]],glass=[122,211,240],slate=[35,67,86];
const tau=2*Math.PI;
function trophyModel(item){
  const faces=[],metal=metals[item.place-1];
  function lathe(profile,color,sides=36,pose=p=>p){
    const rings=profile.map(([r,y])=>Array.from({length:sides},(_,i)=>
      pose([r*Math.sin(tau*i/sides),y,r*Math.cos(tau*i/sides)])));
    for(let i=1;i<rings.length;i++)for(let j=0;j<sides;j++){
      const k=(j+1)%sides;
      faces.push({points:[rings[i-1][j],rings[i-1][k],rings[i][k],rings[i][j]],color});
    }
  }
  lathe([[.78,-1.16],[.83,-1.1],[.83,-1.02],[.73,-.98],[0,-.98]],slate);
  lathe([[.832,-1.085],[.832,-1.055]],metal);
  if(item.kind==='medal'){
    for(const side of [-1,1]) for(const [a,b,color] of [[-.12,0,[225,244,249]],[0,.12,[19,158,161]]]){
      const edge=(x,h)=>[x+side*(.06+h*.43),.17+h*.95,side*.02+h*-.19];
      faces.push({points:[edge(a,0),edge(b,0),edge(b,1),edge(a,1)],color});
    }
    const coin=([x,y,z])=>[x,z-.32,-y];
    lathe([[0,-.07],[.51,-.07],[.53,-.093],[.58,-.093],[.6,-.07],[.6,.07],[.57,.093],[0,.093]],metal,56,coin);
    lathe([[.44,-.072],[.46,-.08],[.48,-.072]],metal,48,coin);
    for(let j=0;j<10;j++){
      const point=i=>{const r=i%2?.165:.36;return [r*Math.sin(i*tau/10),r*Math.cos(i*tau/10)-.32,.081];};
      faces.push({points:[point(j),point(j+1),[0,-.32,.19]],color:metal});
    }
    lathe([[.115,.21],[.115,.32],[.07,.35]],metal);
  }else{
    lathe([[.51,-.98],[.48,-.82],[.28,-.75],[.18,-.71],[.13,-.53],[.26,-.46]],metal);
    if(item.kind==='globe'){
      const ring=i=>[.73*Math.sin(i*Math.PI/14),.26-.73*Math.cos(i*Math.PI/14)];
      lathe(Array.from({length:15},(_,i)=>ring(i)),glass,24);
      lathe([[.738,.24],[.738,.28]],metals[1],24);
    }else{
      lathe([[.24,-.46],[.18,-.32],[.47,-.17],[.62,.02],[.69,.67],[.74,.72],[.745,.8],[.66,.8],[.59,.08],[0,-.12]],metal);
      for(const sign of [-1,1])for(let i=0;i<16;i++){
        const point=(j,w)=>[sign*(.63+w+.42*Math.sin(Math.PI*j/16)),.65-.67*j/16,0];
        faces.push({points:[point(i,0),point(i+1,0),point(i+1,-.076),point(i,-.076)],color:metal});
      }
    }
  }
  return faces;
}
function draw(ctx,faces,angle){
  const c=Math.cos(angle),s=Math.sin(angle);
  const rotate=([x,y,z])=>{
    const d=z*c-x*s;
    return [x*c+z*s,.985*y-.172*d,.172*y+.985*d];
  };
  ctx.clearRect(0,0,600,480);
  const visible=[];
  for(const {points,color} of faces){
    const p=points.map(rotate),a=p[0],u=p[1].map((n,i)=>n-a[i]),v=p.at(-1).map((n,i)=>n-a[i]);
    let x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],z=u[0]*v[1]-u[1]*v[0];
    const length=Math.hypot(x,y,z)||1;
    x/=length;y/=length;z/=length;
    const light=Math.abs(-.5*x+.68*y+.53*z);
    const spec=Math.abs(-.33*x+.39*y+.86*z)**20+.52*Math.abs(.8*x+.6*z)**28;
    const rgb=color.map(n=>Math.min(255,Math.round(n*(.4+.68*light)+163*spec)));
    visible.push({p,depth:p.reduce((sum,q)=>sum+q[2],0)/p.length,tint:'rgb('+rgb.join(',')+')'});
  }
  visible.sort((a,b)=>a.depth-b.depth);
  ctx.lineWidth=.85;
  for(const {p,tint} of visible){
    ctx.beginPath();
    for(const [x,y,z] of p){
      const size=1060/(6-z);
      ctx.lineTo(300+x*size,225-y*size);
    }
    ctx.closePath();ctx.fillStyle=ctx.strokeStyle=tint;ctx.fill();ctx.stroke();
  }
}
export function mountCabinet(body,items,photos){
  const canvas=body.querySelector('.trophy-display canvas');
  if(canvas&&items.length){
    const ctx=canvas.getContext('2d');
    let index=0,angle,lastX,model;
    const paint=()=>draw(ctx,model,angle);
    const change=offset=>{
      index=(index+offset+items.length)%items.length;
      const item=items[index];
      body.querySelector('#award-title').textContent=item.title;
      body.querySelector('#award-detail').textContent=item.detail+' · Sezon '+item.season;
      body.querySelector('#award-index').textContent=(index+1)+' / '+items.length;
      model=trophyModel(item);angle=-.28;paint();
    };
    for(const button of body.querySelectorAll('[data-award]')){
      button.disabled=items.length===1;
      button.onclick=()=>change(Number(button.dataset.award));
    }
    canvas.onpointerdown=e=>{lastX=e.clientX;canvas.setPointerCapture(e.pointerId);};
    canvas.onpointermove=e=>{
      if(!canvas.hasPointerCapture(e.pointerId))return;
      angle+=(e.clientX-lastX)*.022;lastX=e.clientX;paint();
    };
    canvas.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();angle+=e.key==='ArrowLeft'?-.18:.18;paint();
    };
    change(0);
  }
  const album=body.querySelector('.award-album');
  if(!album)return;
  photos.then(rows=>{
    if(!album.isConnected||!Array.isArray(rows)||!rows.length)return;
    album.textContent='';
    for(const row of rows){
      const figure=document.createElement('figure'),photo=new Image(),caption=document.createElement('figcaption');
      if(!row?.image?.startsWith('data:image/jpeg;base64,'))continue;
      photo.loading='lazy';photo.src=row.image;photo.alt='Ceremonia na podium';
      caption.textContent=row.caption;figure.append(photo,caption);album.append(figure);
    }
  });
}
