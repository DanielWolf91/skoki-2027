// The WebGL scene owns the existing PBR shaders. Opt-in WebGPU presentation
// runs a WGSL @compute edge-aware reconstruction pass into a storage texture
// and presents directly at display resolution (up to 4K on Ultra PC).
const computeShader=`
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var dest: texture_storage_2d<rgba8unorm, write>;

fn pixel(uv:vec2f)->vec3f {
  return textureSampleLevel(source,linearSampler,uv,0.).rgb;
}
fn luma(c:vec3f)->f32 {return dot(c,vec3f(.2126,.7152,.0722));}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let outSize=textureDimensions(dest);
  if(gid.x>=outSize.x||gid.y>=outSize.y){return;}
  let p=(vec2f(gid.xy)+vec2f(.5))/vec2f(outSize);
  let texel=vec2f(1.)/vec2f(textureDimensions(source));
  let c=pixel(p);
  let n=pixel(p-vec2f(0.,texel.y));
  let s=pixel(p+vec2f(0.,texel.y));
  let w=pixel(p-vec2f(texel.x,0.));
  let e=pixel(p+vec2f(texel.x,0.));
  let gradient=vec2f(luma(e-w),luma(s-n));
  let contrast=length(gradient);
  let tangent=vec2f(-gradient.y,gradient.x)/max(.001,contrast)*texel*.52;
  let edge=(pixel(p+tangent)+pixel(p-tangent))*.5;
  let base=mix(c,edge,.36*smoothstep(.08,.38,contrast));
  let boost=(base-(n+s+w+e)*.25)*mix(.44,.16,smoothstep(.1,.42,contrast));
  let lo=min(c,min(min(n,s),min(w,e)));
  let hi=max(c,max(max(n,s),max(w,e)));
  textureStore(dest,vec2i(gid.xy),vec4f(clamp(base+boost,lo,hi),1.));
}`;

const blitShader=`
@group(0) @binding(0) var resolved: texture_2d<f32>;
@group(0) @binding(1) var linearSampler: sampler;
struct Output {
  @builtin(position) pos:vec4f,
  @location(0) uv:vec2f
}
@vertex fn vertex(@builtin(vertex_index) i:u32) -> Output {
  let q=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return Output(vec4f(q*2.-1.,0.,1.),vec2f(q.x,1.-q.y));
}
@fragment fn present(in:Output)->@location(0) vec4f {
  return textureSampleLevel(resolved,linearSampler,in.uv,0.);
}`;

async function initialize(layer,fail){
  const adapter=await navigator.gpu.requestAdapter({powerPreference:'high-performance'});
  if(!adapter)throw Error('Brak adaptera WebGPU');
  const device=await adapter.requestDevice();
  const output=document.createElement('canvas');
  output.style.pointerEvents='none';
  output.setAttribute('aria-hidden','true');
  const context=output.getContext('webgpu');
  let sourceTex,workTex,computeBind,blitBind,disposed=false;
  function dispose(){
    disposed=true;
    sourceTex?.destroy();
    workTex?.destroy();
    context?.unconfigure();
    output.remove();
    device.destroy();
  }
  try{
    if(!context)throw Error('Brak kontekstu WebGPU');
    const format=navigator.gpu.getPreferredCanvasFormat();
    const computePipeline=await device.createComputePipelineAsync({
      layout:'auto',
      compute:{module:device.createShaderModule({code:computeShader}),entryPoint:'main'}
    });
    const blitModule=device.createShaderModule({code:blitShader});
    const blitPipeline=await device.createRenderPipelineAsync({
      layout:'auto',vertex:{module:blitModule,entryPoint:'vertex'},
      fragment:{module:blitModule,entryPoint:'present',targets:[{format}]}
    });
    const sampler=device.createSampler({magFilter:'linear',minFilter:'linear'});
    context.configure({device,format,alphaMode:'opaque'});
    device.lost.then(info=>{if(!disposed)fail(info.message);});
    device.onuncapturederror=e=>{if(!disposed)fail(e.error);};
    return {dispose,draw(width,height){
      const resized=output.width!==width||output.height!==height;
      if(resized){
        output.width=width;output.height=height;
        workTex?.destroy();
        workTex=device.createTexture({
          size:[width,height],format:'rgba8unorm',
          usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING
        });
        blitBind=device.createBindGroup({layout:blitPipeline.getBindGroupLayout(0),entries:[
          {binding:0,resource:workTex.createView()},{binding:1,resource:sampler}
        ]});
      }
      const srcChanged=sourceTex?.width!==layer.width||sourceTex?.height!==layer.height;
      if(srcChanged){
        sourceTex?.destroy();
        sourceTex=device.createTexture({
          size:[layer.width,layer.height],format:'rgba8unorm',
          usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT
        });
      }
      if(resized||srcChanged||!computeBind){
        computeBind=device.createBindGroup({layout:computePipeline.getBindGroupLayout(0),entries:[
          {binding:0,resource:sourceTex.createView()},
          {binding:1,resource:sampler},
          {binding:2,resource:workTex.createView()}
        ]});
      }
      device.queue.copyExternalImageToTexture({source:layer},{texture:sourceTex},[layer.width,layer.height]);
      const encoder=device.createCommandEncoder();
      const cpass=encoder.beginComputePass();
      cpass.setPipeline(computePipeline);
      cpass.setBindGroup(0,computeBind);
      cpass.dispatchWorkgroups(Math.ceil(width/8),Math.ceil(height/8));
      cpass.end();
      const rpass=encoder.beginRenderPass({colorAttachments:[{view:context.getCurrentTexture().createView(),
        clearValue:[0,0,0,1],loadOp:'clear',storeOp:'store'}]});
      rpass.setPipeline(blitPipeline);
      rpass.setBindGroup(0,blitBind);
      rpass.draw(3);
      rpass.end();
      device.queue.submit([encoder.finish()]);
      if(!output.isConnected)layer.after(output);
    }};
  }catch(error){dispose();throw error;}
}

export function presentation(layer,refresh){
  let enabled=false,revision=0,status='WebGL 2',target=null;
  function setEnabled(value){
    if(enabled===value)return;
    enabled=value;
    const generation=++revision;
    target?.dispose();
    target=null;
    status='WebGL 2';
    if(!value)return;
    status='Uruchamianie WebGPU Compute…';
    function failed(reason){
      if(generation!==revision)return;
      revision++;
      console.warn('WebGPU',reason);
      target?.dispose();
      target=null;
      status='WebGPU niedostępne · WebGL 2';
      refresh?.();
    }
    initialize(layer,failed).then(next=>{
      if(generation!==revision){next.dispose();return;}
      target=next;
      status='WebGL 2 + WebGPU Compute';
      refresh?.();
    },failed);
  }
  return {setEnabled,get status(){return status;},dispose:()=>setEnabled(false),
    draw(width,height,quality=2){
      if(!target)return;
      const cap=quality===3?8294400:4608000;
      const scale=Math.min(window.devicePixelRatio||1,2,Math.sqrt(cap/(width*height)));
      try{target.draw(Math.round(width*scale),Math.round(height*scale));}
      catch(error){
        console.warn('WebGPU',error);
        target.dispose();
        target=null;
        status='WebGPU niedostępne · WebGL 2';
      }
    }};
}
