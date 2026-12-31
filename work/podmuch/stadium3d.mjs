import {
  AdditiveBlending, Box3, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DepthTexture, TextureLoader, DoubleSide, Float32BufferAttribute, Frustum,
  HalfFloatType, InstancedMesh, LinearFilter, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PlaneGeometry, Points, ShaderMaterial, SRGBColorSpace, UnsignedIntType, Vector3, WebGLRenderTarget
} from 'three';

// Stagger the bursts and sample each particle's path at several ages for tapering trails.
export function makeFireworks(scene) {
  const starts=[],velocities=[],colors=[],trails=[];
  // As the jumper approaches the finish, frame the video board with the middle volleys.
  const shows=[
    [.80,-.21,.31,0xffbb60],[1.24,.23,.36,0x68dfff],[1.94,.02,.43,0xff4462],
    [2.67,-.43,.30,0xf7fbff],[3.07,.44,.33,0xff9239],[3.83,-.39,.40,0x5ae1ff],
    [4.15,.40,.34,0xff4962],[4.92,-.22,.42,0xffdd85]
  ];
  for(const [launch,offset,rise,tint] of shows) {
    for(let i=0;i<124;i++) {
      const polar=1-2*(i+.5)/124,r=Math.sqrt(1-polar*polar);
      const angle=i*2.39996+launch,speed=(i%5===0?10:21)+3*Math.sin(i*37);
      const ink=new Color(i%9===0?0xfff8dd:tint);
      for(let j=0;j<13;j++) {
        starts.push(offset,rise,launch);
        velocities.push(r*Math.cos(angle)*speed,polar*speed,r*Math.sin(angle)*speed);
        colors.push(ink.r,ink.g,ink.b);
        trails.push(j/12,1.18+.36*Math.sin(i*11.7));
      }
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(starts,3));
  geo.setAttribute('velocity',new Float32BufferAttribute(velocities,3));
  geo.setAttribute('tint',new Float32BufferAttribute(colors,3));
  geo.setAttribute('trail',new Float32BufferAttribute(trails,2));
  const uniforms={age:{value:0},pixelScale:{value:1},spread:{value:1}};
  const material=new ShaderMaterial({
    uniforms,transparent:true,blending:AdditiveBlending,depthWrite:false,
    vertexShader:`
      attribute vec3 velocity,tint;
      attribute vec2 trail;
      uniform float age,pixelScale,spread;
      varying vec3 glow;
      void main(){
        float t=age-position.z-trail.x*.20;
        float life=1.0-smoothstep(.45,trail.y,t);
        vec3 p=vec3(position.x*spread,position.y,-1.0)*105.0;
        p+=velocity*(1.0-exp(-1.26*max(0.0,t)))*.84;
        p.y-=4.9*t*t;
        float energy=(1.0-trail.x)*life;
        glow=tint*energy*(trail.x==0.0?3.7:1.04);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
        gl_PointSize=clamp(pixelScale*(1.25+energy*3.0)*105.0/max(1.0,gl_Position.w),1.0,13.0);
        if(t<0.0||life<=0.0) gl_Position=vec4(2.0,2.0,2.0,1.0);
      }`,
    fragmentShader:`
      varying vec3 glow;
      void main(){
        vec2 d=gl_PointCoord*2.0-1.0;
        gl_FragColor=vec4(glow,exp(-dot(d,d)*3.9));
      }`
  });
  const sparks=new Points(geo,material);
  sparks.visible=false;
  sparks.frustumCulled=false;
  scene.add(sparks);
  return {
    update(age,camera,height) {
      sparks.visible=age>=0&&age<6.7;
      if(!sparks.visible) return;
      uniforms.age.value=age;
      uniforms.pixelScale.value=Math.max(.78,height/670);
      uniforms.spread.value=Math.min(1,camera.aspect*1.1);
      sparks.position.copy(camera.position);
      sparks.rotation.y=Math.atan2(camera.matrixWorld.elements[8],camera.matrixWorld.elements[10]);
    },
    dispose(){geo.dispose();material.dispose();}
  };
}

// A dedicated sideline feed. Only render it while the screen faces the main camera.
export function makeVideoBoard(scene,renderer) {
  const feed=new PerspectiveCamera(35,16/9,.22,1600);
  const useHalf=Boolean(renderer.extensions?.has?.('EXT_color_buffer_float'));
  const targetOpts={
    minFilter:LinearFilter,magFilter:LinearFilter,generateMipmaps:false,
    depthTexture:new DepthTexture(640,360,UnsignedIntType)
  };
  if(useHalf) targetOpts.type=HalfFloatType;
  const target=new WebGLRenderTarget(640,360,targetOpts);
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=120;
  const ctx=canvas.getContext('2d');
  const label=new CanvasTexture(canvas);
  label.colorSpace=SRGBColorSpace;
  const panel=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:target.texture,fog:false,toneMapped:useHalf}));
  const lower=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:label,fog:false,toneMapped:false}));
  panel.rotation.y=lower.rotation.y=-Math.PI/2;
  scene.add(panel,lower);
  let previous='',last=-Infinity,source=null,first=0;
  let nextCut=Infinity,shot='',held=false,lastResize=-Infinity;
  const offset=new Vector3(),viewProjection=new Matrix4(),frustum=new Frustum(),boardBounds=new Box3();
  return {
    prepare(compile){
      const previousTarget=renderer.getRenderTarget();
      try {
        renderer.setRenderTarget(target);
        return compile(feed);
      } finally {
        renderer.setRenderTarget(previousTarget);
      }
    },
    update(camera,actor,hill,time,quality,draw){
      const {x,y,width,name,result,clip}=hill.screen;
      const height=width*9/16;
      panel.position.set(x,y,0);
      lower.position.set(x-.05,y-height*.4,0);
      panel.scale.set(width,height,1);
      lower.scale.set(width,height*.212,1);
      offset.copy(panel.position).applyMatrix4(camera.matrixWorldInverse);
      const depth=-offset.z;
      panel.visible=lower.visible=false;
      if(camera.position.x>=x||depth>width*16)return;
      // The rectangular bounds cover both the picture and its caption. Use
      // the actual projection so the check follows off-centre mobile cameras.
      boardBounds.min.set(x-.10,y-height*.52-.06,-width/2-.06);
      boardBounds.max.set(x+.06,y+height/2+.06,width/2+.06);
      viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      frustum.setFromProjectionMatrix(viewProjection,camera.coordinateSystem,camera.reversedDepth);
      if(!frustum.intersectsBox(boardBounds))return;
      if(source!==clip?.source||clip?.age<first){
        source=clip?.source;first=clip?.age??0;last=-Infinity;
      }
      const clock=clip?clip.age-first:time;
      const pixels=width*camera.projectionMatrix.elements[5]*(renderer.domElement?.height??720)
        /(2*Math.max(depth,.01));
      const fps=(clip?[12,18,24,30]:[6,10,15,30])[quality]??15;
      // A small live screen cannot resolve the full update rate.
      // Replays, cuts and large screens retain their normal cadence.
      const interval=!clip&&pixels<56?2/fps:1/fps;
      const cut=clock>=nextCut;
      if(clock<last||cut||clock-last>=interval-1e-5) {
        const sample=clip?.sample(clock,feed.aspect);
        const subject=sample?.subject??actor;
        // Hold the existing texture at touchdown. A cut always gets a fresh frame.
        if(!sample?.contactHold||!held||cut||clock<last||last===-Infinity) {
          // Estimate physical pixels from the board height, even at oblique angles.
          // Hysteresis and a cooldown avoid GPU reallocations during camera pans.
          const size=pixels>(target.width===640?420:500)?640:
            pixels>(target.width===320?310:250)?512:320;
          if(size!==target.width&&(time<lastResize||time-lastResize>=.75)){
            target.setSize(size,Math.round(size*9/16));
            lastResize=time;
          }
          if(sample){
            const {plannedEye,plannedAim,focal}=sample.view;
            feed.position.fromArray(plannedEye);
            feed.lookAt(...plannedAim);
            feed.fov=360/Math.PI*Math.atan(.5/focal);
            // Centre the TV action above the lower third.
            feed.setViewOffset(1600,900,0,90,1600,900);
          } else {
            feed.position.set(actor.x+3.45,actor.y+1.85,actor.z-4.9);
            feed.lookAt(actor.x+.20,actor.y+(actor.state==='flight'?.34:.78),actor.z);
            feed.fov=35;
            feed.clearViewOffset();
          }
          feed.updateMatrixWorld();
          const oldTarget=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
          try {
            renderer.shadowMap.needsUpdate=false;
            renderer.setRenderTarget(target);
            renderer.clear(true,true,false);
            draw(feed,clip?subject:null);
          } finally {
            renderer.setRenderTarget(oldTarget);
            renderer.shadowMap.needsUpdate=shadow;
          }
        }
        nextCut=sample?.nextCut??Infinity;
        held=!!sample?.contactHold;
        shot=sample?.shot??'';
        last=clock;
      }
      const current=(clip?'R':'L')+shot+'|'+name+'|'+result;
      if(current!==previous) {
        ctx.fillStyle='#063c48';ctx.fillRect(0,0,1024,120);
        ctx.fillStyle='#19d5b1';ctx.fillRect(0,0,12,120);
        ctx.textAlign='left';
        if(clip){
          ctx.fillStyle='#be2440';ctx.fillRect(22,10,206,100);
          ctx.font='bold 32px sans-serif';ctx.fillStyle='#fff';ctx.fillText('POWTÓRKA',32,50,187);
          ctx.font='bold 39px sans-serif';ctx.fillText(shot,32,93,187);
        }
        ctx.font='bold 56px sans-serif';ctx.fillStyle='#fff';
        ctx.fillText(name,clip?248:34,81,clip?306:510);
        ctx.textAlign='right';ctx.fillStyle='#92f8db';ctx.fillText(result,997,81,416);
        label.needsUpdate=true;
      }
      previous=current;
      panel.visible=lower.visible=true;
    },
    dispose(){target.dispose();label.dispose();panel.geometry.dispose();lower.geometry.dispose();panel.material.dispose();lower.material.dispose();}
  };
}

// A snow-laden spruce bough, reused across curved, drooping branch tiers.
function spruceBranch() {
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=256;
  const ctx=canvas.getContext('2d');
  let seed=365;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function stroke(x,z,u,v,width,color) {
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(x,z);ctx.lineTo(u,v);ctx.stroke();
  }
  stroke(1,128,508,128,10,'#36433d');
  for(const sign of [-1,1]) for(let i=0;i<32;i++) {
    const x=12+i*14,len=(.7+random()*.3)*(1-x/560);
    const dx=105*len,dz=sign*111*len;
    stroke(x,128,x+dx,128+dz,6,'#293f3c');
    for(let j=0;j<28;j++) {
      const t=j/28,a=x+dx*t,b=128+dz*t;
      stroke(a,b,a+(11+random()*26)*len,b+sign*(random()*37-9)*len,3+random()*5,
        ['#174139','#396451','#54796a'][j%3]);
    }
    const load=.34+random()*.54;
    stroke(x,128,x+dx*load,128+dz*load,6+10*len,'#adc4d2');
    stroke(x,126,x+dx*load,126+dz*load,4+7*len,'#eef5fc');
  }
  const map=new CanvasTexture(canvas);
  map.colorSpace=SRGBColorSpace;
  return map;
}

function spruceShape(tiers,count) {
  const data=[],uv=[],indices=[];
  for(let i=0;i<tiers;i++) for(let j=0;j<count;j++) {
    const t=i/tiers,angle=2*Math.PI*j/count+i*2.33;
    const c=Math.cos(angle),s=Math.sin(angle);
    const length=.25*(1-t)*(.93+.14*Math.sin(i*15+j*36));
    const offset=data.length/3;
    for(const f of [0,.56,1]) for(const side of [-1,1]) {
      const r=f*length,z=side*length*.34;
      data.push(r*c-z*s,.35+.65*t-length*(.84*f+.11*Math.sin(3.14*f)+.08*Math.sin(j*3)),r*s+z*c);
      uv.push(f,side>0?1:0);
    }
    for(const k of [offset,offset+2]) indices.push(k,k+1,k+2,k+2,k+1,k+3);
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(data,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}

// Lightweight 3-tier crossed spruce impostor (~18 triangles vs 252/640) for distant ridges & background forest.
function spruceImpostor() {
  const data=[],uv=[],indices=[];
  const tiers=[[0.05,0.44,0.23],[0.34,0.74,0.175],[0.62,1.02,0.115]];
  for(const [y0,y1,r] of tiers) {
    for(let p=0;p<3;p++) {
      const ang=p*(Math.PI/3),c=Math.cos(ang),s=Math.sin(ang);
      const off=data.length/3;
      data.push(-r*c,y0,-r*s, r*c,y0,r*s, -r*.22*c,y1,-r*.22*s, r*.22*c,y1,r*.22*s);
      uv.push(0.05,0, 0.95,0, 0.38,1, 0.62,1);
      indices.push(off,off+1,off+2, off+2,off+1,off+3);
    }
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(data,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}

export function makeForest(scene) {
  const map=spruceBranch();
  const mat=new MeshStandardMaterial({map,side:DoubleSide,alphaTest:.39,roughness:.92});
  const shapes=[spruceShape(16,10),spruceShape(9,7),spruceImpostor()];
  const groups=[];
  function clear(){
    for(const group of groups){scene.remove(group);group.dispose();}
    groups.length=0;
  }
  return {
    groups,shapes,
    plant(faces){
      clear();
      const sectors=new Map();
      for(const {spruce,list} of faces) {
        if(!spruce)continue;
        const [x,y,z]=list[0],height=(list[2][1]-y)/.48;
        const id=Math.floor(x/42)+':'+Math.floor(z/38);
        if(!sectors.has(id))sectors.set(id,[]);
        sectors.get(id).push({x,y,z,height});
      }
      const matrix=new Matrix4(),scale=new Vector3();
      for(const trees of sectors.values()) {
        const group=new InstancedMesh(shapes[1],mat,trees.length);
        group.matrixAutoUpdate=false;
        trees.forEach(({x,y,z,height},index)=>{
          const w=height*(1.0+.15*Math.sin(x*11));
          matrix.makeRotationY(x+z).scale(scale.set(w,height,w)).setPosition(x+.06,y,z+.07);
          group.setMatrixAt(index,matrix);
        });
        group.computeBoundingSphere();group.boundingSphere.radius+=2;
        group.receiveShadow=true;
        scene.add(group);groups.push(group);
      }
    },
    update(camera,quality){
      const nearReach=[0,32,68,125][quality]??68;
      const midReach=[36,78,138,210][quality]??138;
      for(const group of groups) {
        const b=group.boundingSphere;
        const dist=camera.position.distanceTo(b.center)-b.radius;
        group.geometry=dist<=nearReach?shapes[0]:dist<=midReach?shapes[1]:shapes[2];
      }
    },
    dispose(){clear();map.dispose();mat.dispose();for(const geo of shapes)geo.dispose();}
  };
}

// Project a rolling history of ski contact patches onto the landing surface.
// A canvas update happens once per run, independent of the number of views or frames.
export function makeTrackMap() {
  const canvas=document.createElement('canvas');
  canvas.width=2048;canvas.height=512;
  const ctx=canvas.getContext('2d');
  const texture=new CanvasTexture(canvas);
  texture.anisotropy=4;
  let previous,omitted,lastSnow,lastScale;
  return {texture,update(hill,freshSnow) {
    const {snowRuns:runs,excludeRun,scale}=hill;
    const snowCover=Math.round(freshSnow*8)/8;
    if(previous===runs.at(-1)&&omitted===excludeRun&&lastSnow===snowCover&&lastScale===scale)return;
    previous=runs.at(-1);omitted=excludeRun;lastSnow=snowCover;lastScale=scale;
    ctx.fillStyle='black';ctx.fillRect(0,0,2048,512);
    const sx=2048/(240*scale);
    for(let i=0;i<runs.length;i++) {
      if(runs[i]===excludeRun)continue;
      const weight=.71*Math.pow(.898-.27*snowCover,runs.length-1-i);
      for(const path of runs[i]) {
        if(path.length<2)continue;
        ctx.beginPath();
        for(const [x,z,w] of path)ctx.lineTo(x*sx,256-(z-w*.5)*32);
        for(let j=path.length-1;j>=0;j--){
          const [x,z,w]=path[j];ctx.lineTo(x*sx,256-(z+w*.5)*32);
        }
        ctx.closePath();
        ctx.fillStyle='rgba(255,255,255,'+weight+')';ctx.fill();
      }
    }
    texture.needsUpdate=true;
  },dispose(){texture.dispose();}};
}

// A final wide podium shot shows the three flags rising behind the sponsor wall.
export async function makePodiumFlags(scene,images) {
  const maps=new Map(),loader=new TextureLoader();
  // Decode before the first hoist, including when a replay or screenshot seeks to the end.
  await Promise.all(Object.entries(images??{}).map(async ([code,url])=>{
    const texture=await loader.loadAsync(url).catch(()=>null);
    if(!texture)return;
    texture.colorSpace=SRGBColorSpace;
    maps.set(code,texture);
  }));
  const flags=Array.from({length:3},()=>{
    const pole=new Mesh(new CylinderGeometry(.018,.021,1,10),new MeshStandardMaterial({
      color:0xbabec7,roughness:.36,metalness:.65
    }));
    const cloth=new Mesh(new PlaneGeometry(1,.75,18,4),new MeshStandardMaterial({
      roughness:.9,side:DoubleSide
    }));
    pole.visible=cloth.visible=false;
    scene.add(pole,cloth);
    return {pole,cloth};
  });
  return {
    update(award){
      flags.forEach(({pole,cloth},i)=>{
        const code=award?.codes[i];
        pole.visible=cloth.visible=!!(maps.has(code)&&award.time>4.35);
        if(!pole.visible)return;
        if(cloth.material.map!==maps.get(code)){
          cloth.material.map=maps.get(code);cloth.material.needsUpdate=true;
        }
        const {x,y,z,prop,time}=award;
        const t=Math.min(1,Math.max(0,(time-4.35-i*.11)/2.25));
        const rise=t*t*(3-2*t);
        const center=x+(3.2+[0,1.42,-1.42][i])*prop;
        const high=[4.74,4.39,4.18][i];
        const h=3.12+(high-3.12)*rise;
        const length=h+.74-2.94;
        pole.position.set(center+.57*prop,y+(2.94+length/2)*prop,z+8.29*prop);
        pole.scale.y=length*prop;
        cloth.position.set(center,y+(h+.23)*prop,z+8.29*prop);
        cloth.scale.set(-1.14*prop,1.14*prop,prop);
        const {uv,position}=cloth.geometry.attributes;
        for(let j=0;j<position.count;j++){
          const u=uv.getX(j),v=uv.getY(j);
          const ripple=Math.sin(9*u+v-time*4.8);
          position.setXYZ(j,u-.5,(v-.5)*.75+u*(.038*ripple-.062),u*.12*ripple);
        }
        position.needsUpdate=true;
        cloth.geometry.computeVertexNormals();
      });
    },
    dispose(){
      for(const {pole,cloth} of flags)for(const obj of [pole,cloth]){
        scene.remove(obj);obj.material.dispose();obj.geometry.dispose();
      }
      for(const map of maps.values())map.dispose();
    }
  };
}
