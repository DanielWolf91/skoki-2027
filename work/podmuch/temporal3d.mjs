import {HalfFloatType,Matrix4,Quaternion,Vector2,Vector3,WebGLRenderTarget} from 'three';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {CopyShader} from 'three/addons/shaders/CopyShader.js';

const vertexShader=`
  varying vec2 coords;
  void main(){coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`;

// Thin geometry and exposed edges are common in this scene. Store view-space
// depth in the HDR alpha channel so history rejection needs no extra depth map.
const resolveShader={
  name:'SkiTemporalResolve',
  uniforms:{
    tDiffuse:{value:null},previous:{value:null},pixel:{value:new Vector2()},jitterUV:{value:new Vector2()},
    inverseProjection:{value:new Matrix4()},previousClipFromView:{value:new Matrix4()},
    athlete:{value:new Vector3()},useHistory:{value:false}
  },
  vertexShader,
  fragmentShader:`
    varying vec2 coords;
    uniform sampler2D tDiffuse,previous;
    uniform vec2 pixel,jitterUV;
    uniform mat4 inverseProjection,previousClipFromView;
    uniform vec3 athlete;
    uniform bool useHistory;

    // Prevent an invalid HDR highlight from spreading through the history
    // or the neighbourhood variance estimate across successive frames.
    vec3 finiteColor(vec3 color,vec3 fallback) {
      return all(lessThanEqual(abs(color),vec3(65000.)))?color:fallback;
    }
    vec3 localColor(vec3 rgb) {
      return vec3(dot(rgb,vec3(.25,.5,.25)),.5*(rgb.r-rgb.b),.5*rgb.g-.25*(rgb.r+rgb.b));
    }
    vec3 rgbColor(vec3 c) {
      return vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z);
    }
    void main() {
      vec4 sampleNow=texture2D(tDiffuse,coords);
      sampleNow.rgb=finiteColor(sampleNow.rgb,finiteColor(texture2D(tDiffuse,coords+vec2(pixel.x,0.)).rgb,vec3(0.)));
      gl_FragColor=sampleNow;
      if(!useHistory)return;

      vec3 ray=(inverseProjection*vec4(coords*2.-1.,1.,1.)).xyz;
      vec3 positionVS=ray*(-sampleNow.a/ray.z);
      // Sample at the unjittered centre on the moving model. Without a
      // skeletal velocity buffer this avoids stair-stepping and ghost trails.
      float background=smoothstep(2.05,2.7,distance(positionVS,athlete));
      if(background<1.) {
        vec3 stable=texture2D(tDiffuse,coords-jitterUV).rgb;
        gl_FragColor.rgb=mix(finiteColor(stable,sampleNow.rgb),sampleNow.rgb,background);
        if(background==0.)return;
      }
      vec4 lastClip=previousClipFromView*vec4(positionVS,1.);
      if(lastClip.w<=0.)return;
      vec2 uv=lastClip.xy/lastClip.w*.5+.5;
      if(any(greaterThan(abs(uv-.5),vec2(.5)-.5*pixel)))return;

      vec4 history=texture2D(previous,uv);
      float depthChange=abs(history.a-lastClip.w)/max(1.,lastClip.w);
      if(!(depthChange<=.024))return;

      // Bound the old illumination to the current neighbourhood in YCoCg,
      // including variance clipping for disocclusions and moving snow.
      vec3 current=localColor(gl_FragColor.rgb);
      vec3 lo=current,hi=current,sum=current,moment=current*current;
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
        if(x==0&&y==0)continue;
        vec3 neighbour=texture2D(tDiffuse,coords+vec2(float(x),float(y))*pixel).rgb;
        vec3 c=localColor(finiteColor(neighbour,sampleNow.rgb));
        lo=min(lo,c);hi=max(hi,c);
        sum+=c;moment+=c*c;
      }
      vec3 mean=sum/9.;
      vec3 sigma=sqrt(max(moment/9.-mean*mean,vec3(0.)));
      vec3 prior=localColor(finiteColor(history.rgb,sampleNow.rgb));
      vec3 clipped=clamp(prior,max(lo,mean-1.35*sigma),min(hi,mean+1.35*sigma));
      float changed=abs(current.x-prior.x)/(.09+max(current.x,prior.x));
      float motion=length((coords-uv)/pixel);
      float retention=.85*background*(1.-smoothstep(.004,.024,depthChange));
      retention*=1.-.77*smoothstep(.22,.85,changed);
      retention*=1.-.62*smoothstep(3.,32.,motion);
      gl_FragColor.rgb=max(vec3(0.),rgbColor(mix(current,clipped,retention)));
    }`
};

// A centred low-discrepancy sequence in fractions of a pixel.
const jitter=[[0,-.17],[-.25,.17],[.25,-.39],[-.375,-.056],[.125,.28],[-.125,-.28],[.375,.056],[0,.39]];

export class TemporalPass extends ShaderPass {
  constructor(){
    super(resolveShader);
    this.material.depthTest=false;
    this.material.depthWrite=false;
    this.copy=new ShaderPass(CopyShader);
    this.copy.material.depthTest=false;
    this.copy.material.depthWrite=false;
    this.history=new WebGLRenderTarget(1,1,{depthBuffer:false,type:HalfFloatType});
    this.projection=new Matrix4();
    this.previousClip=new Matrix4();
    this.eye=new Vector3();
    this.orientation=new Quaternion();
    this.frame=0;
    this.lastTime=-Infinity;
  }
  setSize(width,height){
    this.uniforms.pixel.value.set(1/width,1/height);
    this.history.setSize(width,height);
    this.lastTime=-Infinity;
  }
  begin(camera,{actor,still,viewId,day,weather}){
    const now=performance.now();
    const advancing=actor&&actor.tick>this.lastTick&&actor.tick-this.lastTick<.16;
    const stable=now-this.lastTime<175&&viewId===this.viewId&&day===this.day&&weather===this.weather&&
      camera.position.distanceToSquared(this.eye)<25&&
      Math.abs(camera.quaternion.dot(this.orientation))>.997&&Math.abs(camera.fov-this.fov)<3;
    this.lastTick=actor?.tick;
    this.lastTime=now;
    this.viewId=viewId;
    this.day=day;
    this.weather=weather;
    this.eye.copy(camera.position);
    this.orientation.copy(camera.quaternion);
    this.fov=camera.fov;
    this.enabled=!!(advancing&&stable&&!still);
    if(!this.enabled){
      this.frame=0;
      return;
    }
    this.projection.copy(camera.projectionMatrix);
    const uniforms=this.uniforms;
    uniforms.useHistory.value=this.frame>0;
    uniforms.jitterUV.value.set(0,0);
    if(this.frame>0){
      const offset=jitter[(this.frame-1)%jitter.length];
      const uv=uniforms.jitterUV.value.fromArray(offset).multiply(uniforms.pixel.value);
      camera.projectionMatrix.elements[8]+=2*uv.x;
      camera.projectionMatrix.elements[9]+=2*uv.y;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    }
    uniforms.inverseProjection.value.copy(camera.projectionMatrixInverse);
    uniforms.previousClipFromView.value.multiplyMatrices(this.previousClip,camera.matrixWorld);
    uniforms.athlete.value.set(actor.x,actor.y+.73,actor.z??0).applyMatrix4(camera.matrixWorldInverse);
    this.previousClip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    this.frame++;
  }
  restore(camera){
    if(!this.enabled)return;
    camera.projectionMatrix.copy(this.projection);
    camera.projectionMatrixInverse.copy(this.projection).invert();
  }
  render(renderer,writeBuffer,readBuffer){
    this.uniforms.previous.value=this.frame>1?this.history.texture:readBuffer.texture;
    super.render(renderer,writeBuffer,readBuffer);
    this.copy.render(renderer,this.history,writeBuffer);
  }
  dispose(){
    this.history.dispose();
    this.copy.dispose();
    super.dispose();
  }
}
