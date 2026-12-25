// Finish corral crew. One instanced draw per articulated part, irrespective of
// the number of people. Local +Z is forward, a person's origin is between boots.
import {AdditiveBlending, BufferGeometry, CanvasTexture, Color, DynamicDrawUsage,
  Float32BufferAttribute, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry,
  MeshStandardMaterial, Object3D, Sprite, SpriteMaterial, SRGBColorSpace, Vector3} from 'three';

const navy=0x172339, ink=0x0e1725, boot=0x263344, graphite=0x344351, white=0xf5f8ee,
  ice=0xb9cbd4, black=0x090d14, red=0xe82f34, blue=0x1260a1;
const team={POL:0xcd193d,AUT:0xed2d47,GER:0x303d50,NOR:0xb82445,FIN:0x2466a9,
  SLO:0x68ad3a,JPN:0xf0f1f5,SUI:0xd71828,ITA:0x1b60bc,FRA:0x23488e,KAZ:0x0096bd,
  USA:0x263c68,EST:0x2479cc,CZE:0x1e4996,CAN:0xbc1f46,UKR:0x146eb6};
const uniforms={tv:0x175fa1,press:0xcd420e,reporter:0x237385};
const labelsByRole={tv:'TV',press:'FOTO',reporter:'MEDIA'},complexions=[0xe5ab8e,0xd18d67,0xf0b799,0xad7554,0xe29d7e];
const limit=50, sides=[-1,1],up=new Vector3(0,1,0);
const clamp=(v,n)=>Math.max(-n,Math.min(n,v));

// Build one indexed mesh in-place per batch. A section is [height, half width,
// half depth, forward offset, lateral offset]. Sculpt the silhouettes rather than stacking boxes.
function sculpt(build){
  const vertices=[],rgb=[],index=[],paint=new Color();
  function point(x,y,z){vertices.push(x,y,z);rgb.push(paint.r,paint.g,paint.b);}
  function shell(color,x,y,z,sections,n=12){
    paint.setHex(color);
    for(let i=0;i<sections.length;i++){
      const [h,w,d=w,f=0,shift=0]=sections[i],base=vertices.length/3;
      for(let j=0;j<n;j++){
        const a=j*2*Math.PI/n;
        point(x+shift+Math.sin(a)*w,y+h,z+Math.cos(a)*d+f);
        if(i){
          const p=base+j,q=base+(j+1)%n;
          index.push(p-n,q-n,p,q-n,q,p);
        }
      }
    }
  }
  function oval(c,x,y,z,w,h,d,n=9){
    shell(c,x,y,z,[[-h,0],[-.76*h,.67*w,.67*d],[0,w,d],[.76*h,.67*w,.67*d],[h,0]],n);
  }
  function box(c,x,y,z,w,h,d,angle=0){
    paint.setHex(c);
    // Flat normals for hardware and trims.
    const corners=[];
    for(let i=0;i<8;i++){
      const a=i&1?w/2:-w/2,b=i&2?h/2:-h/2;
      corners.push([x+a*Math.cos(angle)-b*Math.sin(angle),y+a*Math.sin(angle)+b*Math.cos(angle),z+(i&4?d:-d)/2]);
    }
    for(const face of [[4,5,7,6],[1,0,2,3],[0,4,6,2],[5,1,3,7],[6,7,3,2],[0,1,5,4]]){
      const b=vertices.length/3;
      for(const i of face)point(...corners[i]);
      index.push(b,b+1,b+2,b,b+2,b+3);
    }
  }
  function lens(c,x,y,z,r,depth){
    const base=vertices.length/3;
    shell(c,0,0,0,[[-depth/2,0],[-depth/2,r],[depth/2,r],[depth/2,0]],14);
    for(let k=base*3;k<vertices.length;k+=3){
      const v=vertices[k+1];vertices[k]+=x;vertices[k+1]=y-vertices[k+2];vertices[k+2]=z+v;
    }
  }
  build({shell,oval,box,lens});
  const result=new BufferGeometry();
  result.setAttribute('position',new Float32BufferAttribute(vertices,3));
  result.setAttribute('color',new Float32BufferAttribute(rgb,3));
  result.setIndex(index);
  result.computeVertexNormals();
  return result;
}

function trousers({shell,box}){
  for(const s of sides){
    const x=s*.166,z=s*.094;
    shell(boot,x,0,z,[[0,0],[.008,.084,.162,.047],[.048,.084,.162,.047],
      [.081,.08,.157,.046],[.116,.076,.124,.026],[.16,.077,.089],[.19,.079,.084]],10);
    shell(ink,x,0,z,[[.012,.086,.165,.047],[.035,.086,.165,.047]],10);
    box(ice,x,.114,z+.12,.097,.012,.018);
    box(navy,x,.139,z+.101,.11,.016,.018);
    shell(navy,x,0,z,[[.122,.086,.095],[.163,.098,.104],[.205,.09,.092],
      [.24,.097,.105],[.38,.086,.096,.023],[.46,.079,.1,.047],[.49,.088,.103,.059],
      [.515,.084,.102,.056],[.59,.094,.12,.031,-s*.024],[.742,.107,.123,-z*.72,-s*.047],[.825,.091,.119,-z,-s*.062],[.899,.068,.116,-z,-s*.061]],10);
    box(boot,x+s*.096,.669,z*.60,.036,.152,.147);
    box(graphite,x+s*.109,.728,z*.60,.022,.023,.155);
  }
  shell(navy,0,0,0,[[.74,0],[.815,.228,.159],[.89,.215,.154]]);
}
function parka({shell}){
  shell(0xffffff,0,0,0,[[.764,0],[.776,.237,.179],[.848,.246,.18],[.866,.229,.169],
    [.89,.24,.18],[.957,.238,.174],[.973,.226,.166],[1,.23,.17],[1.09,.219,.164],
    [1.102,.213,.16],[1.158,.23,.167],[1.218,.239,.175],[1.227,.231,.166],
    [1.286,.249,.177],[1.365,.254,.166],[1.402,.229,.156],[1.443,.157,.117],[1.453,0]],16);
  shell(0xe2e4ec,0,0,-.074,[[1.31,0],[1.378,.206,.16],[1.45,.194,.154],
    [1.49,.157,.118],[1.498,0]]);
}
function trim({box,shell}){
  shell(boot,0,0,0,[[1.393,.087,.098],[1.551,.063,.071],[1.56,0]]);
  shell(ink,0,0,0,[[1.362,.158,.147],[1.465,.143,.152],[1.486,.138,.145],[1.49,0]]);
  box(navy,0,1.103,.173,.018,.653,.012);
  box(ice,0,1.078,.181,.004,.604,.003);
  box(white,0,1.346,.184,.011,.036,.006);
  for(const s of sides){
    box(ink,.132*s,.939,.15,.019,.196,.03,-.39*s);
    box(white,.108*s,1.317,.16,.108,.028,.021);
    box(navy,.061*s,1.261,.182,.014,.338,.008,-s*.322);
    box(ice,.066*s,1.261,.188,.003,.328,.003,-s*.322);
  }
  box(navy,0,1.079,.193,.109,.137,.011);
  box(white,0,1.083,.201,.096,.119,.006);
  box(blue,0,1.127,.207,.094,.028,.006);
  box(graphite,-.019,1.073,.207,.038,.045,.006);
  for(let i=0;i<3;i++)box(boot,.021,1.085-i*.011,.209,.034,.005,.004);
  box(red,0,1.035,.207,.094,.017,.006);
}
function face({shell,oval}){
  shell(0xfffaf4,0,0,0,[[-.128,0,0,.057],[-.112,.061,.071,.043],
    [-.065,.086,.088,.031],[-.011,.095,.104,.015],[.041,.091,.11,.005],[.095,.079,.095],[.131,0]],14);
  oval(0xf7cbbd,0,-.025,.118,.016,.032,.023);
  oval(0xebb2a4,0,-.039,.132,.011,.010,.008,7);
  for(const s of sides){
    oval(0xf9dacb,s*.091,-.019,0,.015,.029,.017,7);
    // Subtle winter flush on cheeks and nostril shading.
    oval(0xf2b5aa,s*.053,-.028,.097,.027,.017,.010,7);
    oval(0x9a6357,s*.008,-.046,.126,.004,.003,.003,6);
  }
}
function features({oval,box,shell}){
  for(const s of sides){
    // Layered eyes: upper lid shadow, sclera, iris, pupil, specular glint.
    oval(0x2c1f1c,s*.037,.013,.110,.017,.005,.004,7);
    oval(0xf2f4f7,s*.037,.009,.111,.015,.007,.004,8);
    oval(0x3a5a74,s*.037,.009,.113,.008,.0065,.004,7);
    oval(0x14181e,s*.037,.009,.114,.0045,.0045,.003,6);
    oval(0xffffff,s*.037+s*.003,.011,.1155,.0022,.0022,.0018,6);
    box(0x3e2a24,s*.037,.025,.109,.039,.0055,.007,-.10*s);
  }
  // Shaped lips with soft upper/lower lip tone and parting crease.
  oval(0xb96e62,0,-.065,.118,.024,.005,.004,7);
  oval(0xc47b6e,0,-.071,.118,.022,.0055,.004,7);
  oval(0x6c352e,0,-.068,.120,.021,.0018,.003,7);
  shell(navy,0,0,-.009,[[.042,.109,.128],[.094,.109,.123],[.14,.095,.108],
    [.168,.065,.073,-.015],[.185,0,0,-.023]]);
  shell(ink,0,0,-.009,[[.032,.11,.128],[.039,.113,.132],[.088,.111,.13],[.091,.108,.126]]);
  // The knit cap wraps around hair and the nape, leaving the ears exposed.
  oval(0x392c2b,0,-.013,-.051,.095,.082,.062,10);
  for(const s of sides)oval(0x392c2b,s*.089,.013,.024,.012,.042,.037,8);
  shell(0x47566c,0,0,-.009,[[.089,.112,.129],[.098,.111,.126]]);
  box(white,0,.062,.124,.052,.026,.004);
  box(ink,0,.062,.127,.031,.011,.002);
}
function headset({oval,box}){
  for(const s of sides){
    oval(ink,s*.116,0,0,.034,.073,.06);
    oval(graphite,s*.14,0,0,.015,.047,.045);
    box(boot,s*.115,.059,0,.016,.13,.021);
    box(boot,s*.084,.151,0,.015,.106,.022,s*.69);
  }
  box(boot,0,.19,0,.116,.017,.022);
  box(ink,-.122,-.04,.08,.007,.008,.17);
  box(ink,-.091,-.04,.16,.068,.007,.008);
  oval(black,-.054,-.04,.16,.021,.015,.016);
}
function cameraKit(tv){return ({box,lens,oval})=>{
  const z=tv?.242:.144;
  if(tv){
    box(ink,0,0,-.04,.174,.165,.465);
    box(boot,0,.007,-.24,.19,.153,.106);
    box(ink,0,.132,-.003,.036,.022,.23);
    for(const s of sides)box(ink,0,.109,s*.101,.036,.051,.03);
    box(ink,.098,.069,.023,.142,.058,.147);
    box(ink,-.094,-.008,-.035,.026,.105,.174);
    box(0x407991,-.111,-.008,-.035,.012,.095,.163);
    box(red,-.061,.099,.149,.044,.023,.025);
    lens(graphite,-.061,.138,.178,.033,.184);
    oval(0x505664,-.061,.138,.263,.041,.039,.078);
    box(graphite,0,0,.209,.154,.115,.06);
    box(black,.11,0,.153,.055,.104,.089);
  } else {
    box(ink,0,0,.063,.193,.134,.109);
    box(ink,0,.081,.066,.102,.045,.071);
    box(ink,0,.137,.066,.037,.106,.053);
    box(boot,0,.186,.067,.095,.051,.109);
    box(white,0,.184,.123,.084,.039,.012);
    lens(ink,0,0,.129,.072,.054);
  }
  lens(tv?graphite:white,0,0,z+.125,.064,.26);
  for(const d of [.022,.093,.198])lens(ink,0,0,z+d,.067,.036);
  lens(red,0,0,z+.241,.076,.016);
  lens(black,0,0,z+.301,.086,.112);
  lens(0x355480,0,0,z+.359,.077,.007);
  lens(0x132239,0,0,z+.364,.055,.006);
  lens(0x85c6ce,-.024,.028,z+.369,.014,.004);
};}

function glowTexture(){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=64;
  const pen=canvas.getContext('2d'),glow=pen.createRadialGradient(32,32,0,32,32,32);
  glow.addColorStop(0,'#fff');glow.addColorStop(.14,'#dcfaff');
  glow.addColorStop(.32,'#b9dfff77');glow.addColorStop(1,'#73bcff00');
  pen.fillStyle=glow;pen.fillRect(0,0,64,64);
  return new CanvasTexture(canvas);
}

// One atlas and one draw for all credentials. Regenerate text only when
// assignments change, not as the labels follow a moving jacket.
function credentials(scene){
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=1024;
  const pen=canvas.getContext('2d'),map=new CanvasTexture(canvas);
  map.colorSpace=SRGBColorSpace;
  const pos=new Float32BufferAttribute(new Float32Array(limit*12),3).setUsage(DynamicDrawUsage);
  const uv=[],idx=[],labels=[];
  for(let i=0;i<limit;i++){
    const u=i%4/4,v=1-(i>>2)/16,j=i*4;
    uv.push(u,v-1/16,u+1/4,v-1/16,u+1/4,v,u,v);
    idx.push(j,j+1,j+2,j,j+2,j+3);
  }
  const geo=new BufferGeometry().setAttribute('position',pos).setAttribute('uv',new Float32BufferAttribute(uv,2));
  geo.setIndex(idx);
  const mesh=new Mesh(geo,new MeshStandardMaterial({map,roughness:.88}));
  mesh.frustumCulled=mesh.visible=false;
  scene.add(mesh);
  const pt=new Vector3();
  return {
    add(i,p,m){
      const label=labelsByRole[p.role]||p.name||p.country||'TEAM';
      if(labels[i]!==label){
        labels[i]=label;
        const x=i%4*256,y=(i>>2)*64;
        pen.fillStyle='#102236';pen.fillRect(x,y,256,64);
        pen.fillStyle='#f9ffff';pen.textAlign='center';pen.font='bold 48px sans-serif';
        pen.fillText(String(label).toUpperCase(),x+128,y+49,229);
        map.needsUpdate=true;
      }
      for(let j=0;j<4;j++){
        pt.set(j===0||j===3?-.104:.104,j<2?1.18:1.232,.196).applyMatrix4(m);
        pos.setXYZ(4*i+j,pt.x,pt.y,pt.z);
      }
    },
    finish(n){mesh.visible=n>0;geo.setDrawRange(0,n*6);if(n)uploadActive(pos,n*4);},
    dispose(){mesh.removeFromParent();geo.dispose();mesh.material.dispose();map.dispose();}
  };
}

export function makeStaff(scene){
  // A soft contact patch keeps stationary shoes grounded even without shadow maps.
  const patch=document.createElement('canvas');
  patch.width=patch.height=64;
  const ctx=patch.getContext('2d'),fade=ctx.createRadialGradient(32,32,1,32,32,32);
  fade.addColorStop(0,'#1b314f77');fade.addColorStop(.5,'#23375333');fade.addColorStop(1,'#23375300');
  ctx.fillStyle=fade;ctx.fillRect(0,0,64,64);
  const contact=new InstancedMesh(new PlaneGeometry(1.05,.72).rotateX(-Math.PI/2),
    new MeshBasicMaterial({map:new CanvasTexture(patch),transparent:true,depthWrite:false}),limit+5);
  contact.visible=contact.frustumCulled=false;
  contact.instanceMatrix.setUsage(DynamicDrawUsage);
  scene.add(contact);
  const contactMatrix=new Matrix4();
  function ground(person){
    contactMatrix.makeRotationY(-person.yaw).setPosition(person.x,person.y+.014,person.z);
    contact.setMatrixAt(contact.count++,contactMatrix);
  }
  const fabric=new MeshStandardMaterial({vertexColors:true,roughness:.89});
  const gear=new MeshStandardMaterial({vertexColors:true,roughness:.32,metalness:.24});
  const batches=[],tint=new Color(),badges=credentials(scene);
  function batch(build,n=1,material=fabric){
    const mesh=new InstancedMesh(sculpt(build),material,limit*n);
    mesh.castShadow=mesh.receiveShadow=true;
    mesh.frustumCulled=mesh.visible=false;
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    scene.add(mesh);batches.push(mesh);
    return (matrix,color)=>{
      if(color!==undefined)mesh.setColorAt(mesh.count,tint.setHex(color));
      mesh.setMatrixAt(mesh.count++,matrix);
    };
  }
  const legs=batch(trousers),body=batch(parka),accents=batch(trim);
  // At ~65 screen pixels or less retain the silhouette, colours, both arm
  // targets and equipment direction. Omit fine quilting and all text.
  const farUniform=batch(({shell})=>{
    shell(0xffffff,0,0,0,[[.764,0],[.782,.237,.179],[1.098,.214,.16],
      [1.36,.259,.173],[1.443,.157,.117],[1.453,0]],8);
  });
  const farFigure=batch(({shell,box})=>{
    for(const s of sides){
      shell(navy,.153*s,0,.086*s,[[.012,.086,.165,.047],[.116,.081,.109],
        [.49,.088,.103,.059],[.82,.096,.123,-.086*s,-s*.05]],6);
    }
    shell(ink,0,0,0,[[1.389,.145,.134],[1.49,.137,.139],[1.49,0]],7);
    shell(0xc8916e,0,0,.026,[[1.476,.063,.071,.044],[1.59,.099,.108],[1.65,.095,.104]],7);
    shell(navy,0,0,.016,[[1.629,.109,.13],[1.701,.109,.118],[1.781,.035,.038],[1.782,0]],7);
    box(white,0,1.311,.16,.286,.031,.023);
    box(navy,0,1.109,.174,.102,.127,.013);
  });
  const farGear=batch(({box})=>{
    box(ink,0,0,.07,.186,.155,.299);
    box(black,0,0,.353,.128,.134,.305);
    box(0x415e83,0,0,.511,.117,.121,.023);
  });
  const farSleeve=batch(({shell})=>shell(0xffffff,0,0,0,
    [[-.196,0],[0,.089],[.93,.078],[1.159,.032],[1.16,0]],6),4);
  const farGlove=batch(({oval})=>oval(ink,0,0,0,.052,.098,.042,6),2);
  const skin=batch(face),hat=batch(features),ears=batch(headset);
  const eyewear=batch(({box,lens})=>{
    for(const s of sides){
      box(ink,.091*s,.008,.057,.009,.013,.126);
      lens(ink,s*.044,.008,.115,.039,.013);
      lens(0x356584,s*.044,.008,.125,.032,.006);
      box(0x77a4bb,s*.044,.021,.129,.054,.005,.002);
    }
    box(ink,0,.013,.118,.023,.009,.011);
  },1,gear);
  const tvCamera=batch(cameraKit(true),1,gear),photo=batch(cameraKit(false),1,gear);
  const sleeve=batch(({shell})=>shell(0xffffff,0,0,0,[[-.18,0],[-.12,.079],
    [.12,.092],[.21,.087],[.24,.081],[.46,.092],[.51,.086],[.72,.085],
    [.79,.079],[.93,.079],[1.09,.065],[1.17,0]],10),4);
  const hand=batch(({oval,box})=>{
    oval(ink,0,0,0,.052,.098,.042);
    oval(boot,.041,-.014,.016,.024,.044,.024);
    box(graphite,0,-.045,.027,.077,.022,.016);
  },2);
  const microphone=batch(({oval,box,shell})=>{
    shell(black,0,0,0,[[-.127,.016],[.132,.016]],8);
    box(red,0,.123,0,.084,.071,.085);
    box(white,0,.125,.043,.061,.024,.006);
    oval(ink,0,.203,0,.054,.072,.054);
  });
  const radio=batch(({box})=>{
    box(black,0,.028,0,.078,.147,.05);
    box(ink,.023,.153,0,.01,.124,.01);
    box(0x86bbbf,0,.061,.027,.058,.033,.005);
    box(red,0,.088,.027,.019,.008,.005);
  });
  const flashMat=new SpriteMaterial({map:glowTexture(),blending:AdditiveBlending,depthWrite:false,toneMapped:false});
  const bulbs=[];
  const base=new Object3D(),pose=new Object3D(),m=new Matrix4(),head=new Matrix4(),
    cam=new Matrix4(),gaze=new Vector3(),target=new Vector3(),inverse=new Matrix4();
  const shoulder=new Vector3(),elbow=new Vector3(),wrist=new Vector3(),axis=new Vector3(),
    bend=new Vector3(),palm=new Vector3(),grip=new Vector3();
  const cache=Array.from({length:limit},()=>({left:new Vector3(),right:new Vector3()}));
  function limb(a,b,color,far){
    axis.subVectors(b,a);
    pose.position.copy(a);
    pose.scale.set(1,axis.length(),1);
    pose.quaternion.setFromUnitVectors(up,axis.normalize());
    pose.updateMatrix();
    (far?farSleeve:sleeve)(m.multiplyMatrices(base.matrix,pose.matrix),color);
  }
  function part(dst,x,y,z,yaw=0,pitch=0,roll=0){
    pose.position.set(x,y,z);
    pose.rotation.set(pitch,yaw,roll,'YXZ');
    pose.scale.setScalar(1);
    pose.updateMatrix();
    return dst.multiplyMatrices(base.matrix,pose.matrix);
  }
  function update(people,time,still,cameraView,skiers=[]){
    contact.count=0;
    for(const person of skiers)ground(person);
    for(const mesh of batches)mesh.count=0;
    for(const bulb of bulbs)bulb.visible=false;
    let flashes=0,badgeCount=0;
    const reach=11*(cameraView?.projectionMatrix?.elements[5]||2);
    const count=Math.min(people.length,limit);
    for(let i=0;i<count;i++){
      const p=people[i],id=Number.isFinite(p.seed)?p.seed:i,phase=id*2.39,t=still?0:time;
      ground(p);
      const tv=p.role==='tv',press=p.role==='press',camera=tv||press;
      const coach=p.role==='coach',reporter=p.role==='reporter',act=p.action;
      const coat=uniforms[p.role]||team[p.country]||(coach?blue:graphite);
      const h=1+.044*Math.sin(phase),breath=Math.sin(t*2.6+phase),beat=Math.sin(t*8+phase);
      const sway=act==='cheer'?.015*beat:.006*breath;
      const memory=cache[i],dt=t-memory.t;
      const smooth=memory.seed===id&&memory.role===p.role&&dt>0&&dt<.2&&!still&&act!=='highfive'?1-Math.exp(-dt*20):1;
      memory.t=t;memory.seed=id;memory.role=p.role;
      base.position.set(p.x,p.y,p.z);
      base.rotation.y=Math.PI/2-p.yaw;
      base.scale.set(1+.066*Math.cos(phase),h,1);
      const far=!!cameraView&&base.position.distanceToSquared(cameraView.position)>
        (reach+(memory.far?-1:1))**2;
      memory.far=far;
      base.updateMatrix();
      if(far)farFigure(base.matrix);else legs(base.matrix);
      base.position.y+=sway;
      base.updateMatrix();
      if(far)farUniform(base.matrix,coat);
      else {body(base.matrix,coat);accents(base.matrix);badges.add(badgeCount++,p,base.matrix);}
      inverse.copy(base.matrix).invert();
      if(p.target)target.fromArray(p.target).applyMatrix4(inverse);
      else target.set(0,1.56,3);
      gaze.copy(target);gaze.y-=1.597;gaze.z-=.026;
      const yaw=clamp(Math.atan2(gaze.x,gaze.z),camera?.81:.91)+.034*Math.sin(phase+t*1.52);
      const pitch=clamp(-Math.atan2(gaze.y,Math.hypot(gaze.z,gaze.x)),.39)+
        (act==='concern'?.175:act==='cheer'?-.12:act==='talk'?.076*beat:.021*breath);
      const nod=act==='concern'?.116:.02*Math.sin(t*1.37+phase);
      part(head,0,1.597,.026,yaw,pitch,nod);
      if(!far){
        skin(head,complexions[Math.abs(Math.floor(id))%5]);
        hat(head);
        if(!camera&&!reporter&&Math.cos(phase)>.26)eyewear(head);
        if(tv||coach||p.role==='staff')ears(head);
      }
      if(camera){
        // Lens, hand grips and flash shoe all live in the same rotating space.
        cam.makeTranslation(tv?-.181:0,tv?-.047:0,tv?.05:.151).premultiply(head);
        (far?farGear:tv?tvCamera:photo)(cam);
        if(press){
          if(!still&&act==='flash'){
            const q=((t+phase*.517)%1.91+1.91)%1.91;
            if(q>=0&&q<.127){
              if(!bulbs[flashes]){
                const bulb=new Sprite(flashMat);
                scene.add(bulb);bulbs.push(bulb);
              }
              const bulb=bulbs[flashes++];
              bulb.visible=true;bulb.position.set(0,.186,.155).applyMatrix4(cam);
              bulb.scale.setScalar(.095+.81*Math.sin(q*Math.PI/.127)**2);
            }
          }
        }
      }
      const near=target.x>.04?1:-1;
      for(const s of sides){
        const hi=act==='highfive'&&s===near;
        const mike=reporter&&s===-1;
        const call=(coach||p.role==='staff')&&act==='radio'&&s===-1;
        shoulder.set(s*.225,1.352,0);
        if(camera){
          grip.set(s*(tv?.074:.079),s<0?-.042:-.079,s<0?(tv?.179:.053):.269);
          palm.copy(grip).applyMatrix4(cam).applyMatrix4(inverse);
        } else if(mike){
          const forward=act==='interview';
          palm.set(-.159,forward?1.29:1.227,forward?.525:.285);
        } else if(call)palm.set(-.143,1.397,.192);
        else if(hi)palm.set(s*.16,1.32,.439).lerp(target,p.greeting??1);
        else if(act==='clap')palm.set(s*(.055+.112*(1+Math.cos(t*17+phase))),1.32+s*.019+.022*beat,.439);
        else if(act==='cheer')palm.set(s*(.493+.064*breath),1.843+.085*beat,.155);
        else if(act==='concern')palm.set(s*.065,1.367,.312);
        else if(act==='talk'&&s===1)palm.set(.265+.086*breath,1.199+.082*beat,.425);
        else if(act==='console'&&s===near)palm.set(s*.143,1.35+.026*beat,.561);
        else palm.set(s*(.267+.015*breath),.802+s*.014,.117+s*.019*breath);
        // Keep a fixed elbow pole outside the torso while solving both arm
        // segments. Ease between targets except when the athlete owns contact.
        axis.subVectors(palm,shoulder).clampLength(.11,.681);
        palm.addVectors(shoulder,axis);
        const held=s===1?memory.right:memory.left;
        palm.copy(held.lerp(palm,smooth));
        axis.subVectors(palm,shoulder);
        const span=axis.length();
        axis.normalize();
        bend.set(s*.45,-1,-.41);
        bend.addScaledVector(axis,-bend.dot(axis)).normalize();
        elbow.copy(shoulder).addScaledVector(axis,span*.463)
          .addScaledVector(bend,Math.sqrt(Math.max(.0005,.323**2-(span*.463)**2)));
        wrist.copy(palm).lerp(elbow,.18);
        limb(shoulder,elbow,coat,far);limb(elbow,wrist,coat,far);
        if(hi||call||mike||camera||act==='clap'||act==='concern'){
          part(m,palm.x,palm.y,palm.z,hi?0:s*1.38,hi?-.06:.20);
        } else {
          pose.position.copy(palm);pose.scale.setScalar(1);
          pose.quaternion.setFromUnitVectors(up,axis.subVectors(palm,elbow).normalize());
          pose.updateMatrix();m.multiplyMatrices(base.matrix,pose.matrix);
        }
        (far?farGlove:hand)(m);
        if(mike)microphone(part(m,palm.x,palm.y,palm.z,0,act==='interview'?.79:.192));
        if(call)radio(part(m,palm.x,palm.y,palm.z,0,.198));
      }
      if(!far&&(coach||p.role==='staff')&&act!=='radio')radio(part(m,-.241,.924,.073,0,.081));
    }
    contact.visible=contact.count>0;
    if(contact.visible)uploadActive(contact.instanceMatrix,contact.count);
    badges.finish(badgeCount);
    for(const mesh of batches){
      mesh.visible=mesh.count>0;
      if(mesh.visible){
        uploadActive(mesh.instanceMatrix,mesh.count);
        if(mesh.instanceColor)uploadActive(mesh.instanceColor,mesh.count);
      }
    }
  }
  function dispose(){
    contact.removeFromParent();contact.geometry.dispose();contact.material.map.dispose();contact.material.dispose();contact.dispose();
    for(const mesh of batches){mesh.removeFromParent();mesh.geometry.dispose();mesh.dispose();}
    for(const bulb of bulbs)bulb.removeFromParent();
    badges.dispose();flashMat.map.dispose();flashMat.dispose();fabric.dispose();gear.dispose();
  }
  return {update,dispose};
}

function uploadActive(attribute,count){
  attribute.clearUpdateRanges();
  attribute.addUpdateRange(0,count*attribute.itemSize);
  attribute.needsUpdate=true;
}
