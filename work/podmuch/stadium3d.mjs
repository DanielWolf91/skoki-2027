import {
  AdditiveBlending, BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute,
  InstancedMesh, LinearFilter, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PlaneGeometry, Points, ShaderMaterial, SRGBColorSpace, Vector3, WebGLRenderTarget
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
  const feed=new PerspectiveCamera(35,16/9,.16,1600);
  const target=new WebGLRenderTarget(640,360,{minFilter:LinearFilter});
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=120;
  const ctx=canvas.getContext('2d');
  const label=new CanvasTexture(canvas);
  label.colorSpace=SRGBColorSpace;
  const panel=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:target.texture}));
  const lower=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:label,toneMapped:false}));
  panel.rotation.y=lower.rotation.y=-Math.PI/2;
  scene.add(panel,lower);
  let previous='',last=-Infinity;
  const offset=new Vector3();
  return {
    update(camera,actor,hill,time,quality){
      const {x,y,width,name,result}=hill.screen;
      const height=width*9/16;
      panel.position.set(x,y,0);
      lower.position.set(x-.04,y-height*.4,0);
      panel.scale.set(width,height,1);
      lower.scale.set(width,height*.212,1);
      offset.copy(panel.position).applyMatrix4(camera.matrixWorldInverse);
      const depth=-offset.z,halfHeight=depth/camera.projectionMatrix.elements[5];
      panel.visible=lower.visible=false;
      if(camera.position.x>=x||depth<0||depth>width*16||
        Math.abs(offset.x)>halfHeight*camera.aspect+width||Math.abs(offset.y)>halfHeight+height)return;
      const current=name+'|'+result;
      if(current!==previous) {
        ctx.fillStyle='#063c48';ctx.fillRect(0,0,1024,120);
        ctx.fillStyle='#19d5b1';ctx.fillRect(0,0,12,120);
        ctx.font='bold 56px sans-serif';ctx.textAlign='left';ctx.fillStyle='#fff';
        ctx.fillText(name,34,81,510);
        ctx.textAlign='right';ctx.fillStyle='#92f8db';ctx.fillText(result,997,81,416);
        label.needsUpdate=true;
      }
      if(time<last||time-last>1/[6,10,15][quality]||current!==previous) {
        feed.position.set(actor.x+3.45,actor.y+1.85,actor.z-4.9);
        feed.lookAt(actor.x,actor.y+.87,actor.z);
        const oldTarget=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
        try {
          renderer.shadowMap.needsUpdate=false;
          renderer.setRenderTarget(target);
          renderer.render(scene,feed);
        } finally {
          renderer.setRenderTarget(oldTarget);
          renderer.shadowMap.needsUpdate=shadow;
        }
        last=time;
      }
      previous=current;
      panel.visible=lower.visible=true;
    },
    dispose(){target.dispose();label.dispose();panel.material.dispose();lower.material.dispose();}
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

export function makeForest(scene) {
  const map=spruceBranch();
  const mat=new MeshStandardMaterial({map,side:DoubleSide,alphaTest:.39,roughness:.92});
  const shapes=[spruceShape(16,10),spruceShape(9,7)];
  const groups=[];
  function clear(){
    for(const group of groups){scene.remove(group);group.dispose();}
    groups.length=0;
  }
  return {
    plant(faces){
      clear();
      const sectors=new Map();
      for(const {spruce,list} of faces) {
        if(!spruce)continue;
        const [x,y,z]=list[0],height=(list[2][1]-y)/.48;
        const id=Math.floor(x/48)+':'+Math.floor(z/42);
        if(!sectors.has(id))sectors.set(id,[]);
        sectors.get(id).push({x,y,z,height});
      }
      const matrix=new Matrix4(),scale=new Vector3();
      for(const trees of sectors.values()) {
        const group=new InstancedMesh(shapes[1],mat,trees.length);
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
      for(const group of groups) {
        const b=group.boundingSphere;
        group.geometry=shapes[Number(camera.position.distanceTo(b.center)>b.radius+[0,35,75][quality])];
      }
    },
    dispose(){clear();map.dispose();mat.dispose();for(const geo of shapes)geo.dispose();}
  };
}
