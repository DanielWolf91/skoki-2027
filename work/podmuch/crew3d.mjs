import {BoxGeometry,CylinderGeometry,SphereGeometry,Float32BufferAttribute,InstancedMesh,Object3D,DynamicDrawUsage,MeshStandardMaterial,
  Color,Vector3,Quaternion,Sprite,SpriteMaterial,CanvasTexture,AdditiveBlending} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Build articulated stations in metres, with +Z pointing into the landing area.
// Batch the rigid and rotating sections separately. Lenses follow the jumper.
function parts(){
  const pieces=[];
  function add(shape,x,y,z,tint){
    const c=new Color(tint),n=shape.attributes.position.count;
    const rgb=new Float32Array(3*n);
    for(let i=0;i<n;i++) c.toArray(rgb,3*i);
    shape.setAttribute('color',new Float32BufferAttribute(rgb,3));
    shape.translate(x,y,z);
    pieces.push(shape);
  }
  return {
    box:(x,y,z,w,h,d,c)=>add(new BoxGeometry(w,h,d),x,y,z,c),
    oval:(x,y,z,w,h,d,c)=>add(new SphereGeometry(1,12,8).scale(w,h,d),x,y,z,c),
    lens:(z,r,d,c)=>add(new CylinderGeometry(r,r,d,20).rotateX(Math.PI/2),0,0,z,c),
    tube(a,b,r,c,ratio=1){
      const v=new Vector3(...b).sub(new Vector3(...a));
      const shape=new CylinderGeometry(r*ratio,r,v.length(),10);
      shape.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0,1,0),v.normalize()));
      add(shape,...a.map((p,i)=>(p+b[i])*.5),c);
    },
    finish(){
      const merged=mergeGeometries(pieces);
      for(const geo of pieces)geo.dispose();
      return merged;
    }
  };
}
function station(role){
  const base=parts(),top=parts();
  const wax=role==='wax';
  const tv=role==='tv',press=role==='press',camera=tv||press;
  const dark=0x202c3b,rubber=0x111921,steel=0x9caab5,trim=0xf5f2e7;
  const vest=tv?0x3389a3:press?0xd33c4a:0xff9d19;
  const coat=press?0x30374c:0x1d3e56;
  for(const s of [-1,1]){
    const f=s*.17,z=s*.13;
    base.oval(f,.095,z+.064,.096,.098,.177,rubber);
    base.tube([f,.1,z],[s*.14,.49,z+.073],.087,dark,1.14);
    base.oval(s*.14,.49,z+.07,.103,.105,.112,dark);
    base.tube([s*.14,.49,z+.07],[s*.102,.9,0],.10,dark,1.28);
    const elbow=[s*.30,1.13,.14],hand=wax?[s*.125,1.015,.465]:camera?[s*.103,1.46,.32]:[s*.16,1.01,.22];
    base.oval(s*.215,1.36,0,.108,.115,.126,coat);
    base.tube([s*.215,1.36,0],elbow,.099,coat,.8);
    base.oval(...elbow,.08,.08,.08,coat);
    const arms=wax?top:base;
    arms.tube(elbow,hand,.083,coat,.69);
    arms.oval(...hand,.066,.081,.077,rubber);
  }
  base.oval(0,.92,0,.237,.19,.168,dark);
  base.tube([0,.88,0],[0,1.39,0],.244,vest,1.05);
  base.tube([0,1.03,0],[0,1.09,0],.253,trim);
  base.box(0,1.255,.258,.167,.1,.02,trim);
  base.box(0,1.267,.272,.124,.038,.012,coat);
  base.oval(0,1.415,0,.221,.10,.197,coat);
  base.oval(0,1.569,.041,.117,.154,.128,0xd49d80);
  base.oval(0,1.679,.021,.146,.114,.147,dark);
  base.oval(0,1.632,.02,.152,.051,.157,vest);
  // Ears, brows, nose tip, cheeks, mouth, and sleek tinted sport glasses.
  for(const s of [-1,1]){
    base.oval(s*.114,1.565,.022,.018,.032,.020,0xc99275);
    base.oval(s*.054,1.552,.138,.029,.019,.012,0xd88d81);
    base.box(s*.042,1.622,.150,.042,.007,.010,0x3a2a24);
    base.oval(s*.042,1.600,.156,.016,.008,.006,0xf0f4f8);
    base.oval(s*.042,1.600,.159,.008,.007,.005,0x31506b);
    base.oval(s*.042,1.600,.161,.0045,.0045,.003,0x14181e);
  }
  base.box(0,1.599,.159,.192,.042,.020,rubber);
  base.box(0,1.599,.169,.170,.028,.005,0x1f4566);
  base.box(-.025,1.608,.172,.082,.007,.003,0x7fc3ea);
  base.oval(0,1.565,.163,.022,.033,.036,0xd69783);
  base.oval(0,1.515,.156,.032,.007,.006,0x9e564c);
  if(wax){
    top.box(0,.965,.46,.36,.069,.13,0xe55035);
    return {body:base.finish(),head:top.finish()};
  }
  if(!camera){
    base.box(0,1.12,.288,.308,.21,.03,0x354654);
    base.box(0,1.12,.305,.27,.169,.01,0xdde9ea);
    base.box(.135,1.356,.221,.065,.119,.047,rubber);
    base.tube([.13,1.401,.22],[.13,1.53,.22],.008,rubber);
    return {body:base.finish()};
  }
  if(tv){
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3;
      base.tube([0,1.32,.56],[Math.sin(a)*.5,.015,.56+.52*Math.cos(a)],.027,dark);
      base.tube([0,.54,.56],[Math.sin(a)*.33,.46,.56+.35*Math.cos(a)],.011,steel);
    }
    base.box(0,1.36,.56,.165,.12,.166,dark);
    base.tube([0,1.647,-.09],[0,1.76,-.07],.009,rubber);
    for(const s of [-1,1])base.oval(.132*s,1.572,.019,.045,.086,.079,rubber);
    top.box(0,0,0,.276,.25,.49,dark);
    top.box(0,.151,-.106,.198,.111,.139,rubber);
    top.box(0,.146,.17,.091,.044,.026,0xff2532);
    top.box(-.126,0,0,.035,.14,.36,steel);
    top.box(.089,.145,.05,.058,.053,.26,rubber);
  } else top.box(0,0,0,.181,.146,.13,rubber);
  const a=tv?.24:.066,r=tv?.117:.081;
  top.lens(a+.147,r,.315,press?trim:dark);
  top.lens(a+.12,r*1.04,.065,rubber);
  top.lens(a+.254,r*1.05,.021,press?0xea3821:steel);
  top.lens(a+.37,r*1.14,.136,rubber);
  top.lens(a+.44,r*.96,.014,0x234567);
  top.lens(a+.45,r*.69,.012,0x0b172b);
  return {body:base.finish(),head:top.finish()};
}

export function makeCrew(scene) {
  const rigs=new Map(['tv','press','staff','wax'].map(role=>[role,station(role)]));
  const fabric=new MeshStandardMaterial({vertexColors:true,roughness:.82});
  const equipment=new MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.4});
  const crew=[];
  const flare=document.createElement('canvas');
  flare.width=flare.height=64;
  const pen=flare.getContext('2d'),glow=pen.createRadialGradient(32,32,0,32,32,32);
  for(const [u,color] of [[0,'#ffffff'],[.11,'#ebffff'],[.22,'#acddff83'],[1,'#73bcff00']])glow.addColorStop(u,color);
  pen.fillStyle=glow;pen.fillRect(0,0,64,64);
  const flash=new SpriteMaterial({map:new CanvasTexture(flare),transparent:true,blending:AdditiveBlending,depthWrite:false,toneMapped:false});

  const batches=new Map();
  function batch(geometry,material,count,rigid){
    const mesh=new InstancedMesh(geometry,material,count);
    mesh.castShadow=mesh.receiveShadow=rigid;
    if(!rigid)mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.count=0;
    scene.add(mesh);
    return mesh;
  }
  function clear(){
    for(const {body} of crew)body.removeFromParent();
    crew.length=0;
    for(const {base,top} of batches.values()){
      for(const mesh of [base,top])if(mesh){mesh.removeFromParent();mesh.dispose();}
    }
    batches.clear();
  }
  return {
    place(faces){
      clear();
      const counts=new Map();
      for(const {crew:spot} of faces)if(spot){
        const role=spot.wax?'wax':spot.role;
        counts.set(role,(counts.get(role)||0)+1);
      }
      for(const [role,count] of counts){
        const {body,head}=rigs.get(role);
        batches.set(role,{base:batch(body,fabric,count,true),top:head?batch(head,equipment,count,false):null});
      }
      for(const {crew:spot} of faces){
        if(!spot)continue;
        const {origin,yaw,role}=spot,group=batches.get(spot.wax?'wax':role);
        const body=new Object3D();
        body.position.fromArray(origin);body.rotation.y=yaw;
        body.updateMatrix();
        const head=group.top?new Object3D():null;
        if(head){
          if(!spot.wax)head.position.set(0,1.554,role==='tv'?.56:.288);
          body.add(head);
        }

        let bulb=null;
        if(role==='press') {
          bulb=new Sprite(flash);
          bulb.position.set(0,.135,.16);bulb.visible=false;
          head.add(bulb);scene.add(body);
        }
        crew.push({body,head,group,yaw,bulb,wax:spot.wax,delay:crew.length*.236});
      }
    },
    update(actor,camera,quality,still){
      const range=[45,84,150][quality]**2;
      for(const group of batches.values())group.count=0;
      for(const station of crew){
        const {body,head,group,yaw,bulb,wax,delay}=station;
        body.visible=camera.position.distanceToSquared(body.position)<range;
        if(!body.visible){station.slot=-1;continue;}
        const slot=group.count++;
        if(station.slot!==slot){
          group.base.setMatrixAt(slot,body.matrix);
          station.slot=slot;
          group.changed=true;
        }
        if(!head)continue;
        if(wax){
          head.rotation.y=still?0:.26*Math.sin(actor.tick*5.2);
        } else {
          const x=actor.x-body.position.x,z=actor.z-body.position.z;
          const turn=Math.atan2(x,z)-yaw;
          head.rotation.y=Math.max(-.94,Math.min(.94,Math.atan2(Math.sin(turn),Math.cos(turn))));
          head.rotation.x=Math.max(-.68,Math.min(.48,Math.atan2(body.position.y+.72-actor.y,Math.hypot(x,z))));
          head.rotation.order='YXZ';
        }
        head.updateMatrix();
        head.matrixWorld.multiplyMatrices(body.matrix,head.matrix);
        group.top.setMatrixAt(slot,head.matrixWorld);
        if(bulb) {
          const t=actor.ceremony?actor.tick-5.06:actor.tick-actor.outStart;
          const dt=t-delay;
          bulb.visible=!still&&quality>0&&dt>0&&dt<.17&&(actor.ceremony||actor.state==='outrun'&&actor.landing!=='Upadek');
          if(bulb.visible)bulb.scale.setScalar(.12+1.04*Math.sin(dt/.17*Math.PI)**2);
        }
      }
      for(const group of batches.values()){
        const {base,top,count}=group;
        // The fixed station transforms only change when the visible set changes.
        if(group.changed||base.count!==count){
          base.visible=count>0;
          base.count=count;
          base.instanceMatrix.needsUpdate=true;
          base.computeBoundingSphere();
          group.changed=false;
        }
        if(top){
          top.visible=count>0;
          top.count=count;
          if(count){
            top.instanceMatrix.needsUpdate=true;
            top.computeBoundingSphere();
          }
        }
      }
    },
    dispose(){
      clear();for(const {body,head} of rigs.values()){body.dispose();head?.dispose();}
      flash.map.dispose();flash.dispose();fabric.dispose();equipment.dispose();
    }
  };
}
