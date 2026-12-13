// The WebGL scene owns the existing PBR shaders. Opt-in WebGPU presentation
// reconstructs edges from the render resolution directly at the display resolution.
const shader=`
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var linearSampler: sampler;
struct Output {
  @builtin(position) pos:vec4f,
  @location(0) uv:vec2f
}
@vertex fn vertex(@builtin(vertex_index) i:u32) -> Output {
  let q=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return Output(vec4f(q*2.-1.,0.,1.),vec2f(q.x,1.-q.y));
}
fn pixel(uv:vec2f)->vec3f {
  return textureSampleLevel(source,linearSampler,uv,0.).rgb;
}
fn luma(c:vec3f)->f32 {return dot(c,vec3f(.2126,.7152,.0722));}
@fragment fn resolve(in:Output)->@location(0) vec4f {
  let texel=vec2f(1.)/vec2f(textureDimensions(source));
  let p=in.uv;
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
  return vec4f(clamp(base+boost,lo,hi),1.);
}`;

async function initialize(layer,fail){
  const adapter=await navigator.gpu.requestAdapter({powerPreference:'high-performance'});
  if(!adapter)throw Error('Brak adaptera WebGPU');
  const device=await adapter.requestDevice();
  const output=document.createElement('canvas');
  output.style.pointerEvents='none';
  output.setAttribute('aria-hidden','true');
  const context=output.getContext('webgpu');
  let texture,bindings,disposed=false;
  function dispose(){
    disposed=true;
    texture?.destroy();
    context?.unconfigure();
    output.remove();
    device.destroy();
  }
  try{
    if(!context)throw Error('Brak kontekstu WebGPU');
    const format=navigator.gpu.getPreferredCanvasFormat();
    const module=device.createShaderModule({code:shader});
    const pipeline=await device.createRenderPipelineAsync({
      layout:'auto',vertex:{module,entryPoint:'vertex'},
      fragment:{module,entryPoint:'resolve',targets:[{format}]}
    });
    const sampler=device.createSampler({magFilter:'linear',minFilter:'linear'});
    context.configure({device,format,alphaMode:'opaque'});
    device.lost.then(info=>{if(!disposed)fail(info.message);});
    device.onuncapturederror=e=>{if(!disposed)fail(e.error);};
    return {dispose,draw(width,height){
      if(output.width!==width||output.height!==height){
        output.width=width;output.height=height;
      }
      if(texture?.width!==layer.width||texture?.height!==layer.height){
        texture?.destroy();
        texture=device.createTexture({
          size:[layer.width,layer.height],format:'rgba8unorm',
          usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT
        });
        bindings=device.createBindGroup({layout:pipeline.getBindGroupLayout(0),entries:[
          {binding:0,resource:texture.createView()},{binding:1,resource:sampler}
        ]});
      }
      device.queue.copyExternalImageToTexture({source:layer},{texture},[layer.width,layer.height]);
      const encoder=device.createCommandEncoder();
      const pass=encoder.beginRenderPass({colorAttachments:[{view:context.getCurrentTexture().createView(),
        clearValue:[0,0,0,1],loadOp:'clear',storeOp:'store'}]});
      pass.setPipeline(pipeline);
      pass.setBindGroup(0,bindings);
      pass.draw(3);
      pass.end();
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
    status='Uruchamianie WebGPU…';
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
      status='WebGL 2 + WebGPU';
      refresh?.();
    },failed);
  }
  return {setEnabled,get status(){return status;},dispose:()=>setEnabled(false),
    draw(width,height){
      if(!target)return;
      const scale=Math.min(window.devicePixelRatio||1,2,Math.sqrt(4608000/(width*height)));
      try{target.draw(Math.round(width*scale),Math.round(height*scale));}
      catch(error){
        console.warn('WebGPU',error);
        target.dispose();
        target=null;
        status='WebGPU niedostępne · WebGL 2';
      }
    }};
}
