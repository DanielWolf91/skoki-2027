// Timer queries refer to actual scene draws. Never wait for the GPU or read back pixels.
export function gpuBudget(gl) {
  const timer=gl.getExtension('EXT_disjoint_timer_query_webgl2');
  const pending=[];
  let active=null,average=0,samples=0,level=0,pressure=0,spare=0,counter=0;
  function reset(){
    for(const query of pending)gl.deleteQuery(query);
    pending.length=0;
    average=samples=pressure=spare=level=counter=0;
  }
  function observe(ms){
    if(!(ms>0&&ms<5000))return;
    samples++;
    average+=((samples===1?1:.22)*(ms-average));
    // Reserve room in a 60 Hz frame for the browser compositor.
    pressure=average>15?pressure+1:0;
    spare=average<10?spare+1:0;
    if(pressure>=3||spare>=14){
      level=Math.max(0,Math.min(2,level+(pressure?1:-1)));
      pressure=spare=0;
    }
  }
  function begin(){
    if(!timer||counter++%5)return;
    if(gl.getParameter(timer.GPU_DISJOINT_EXT)){reset();return;}
    while(pending.length&&gl.getQueryParameter(pending[0],gl.QUERY_RESULT_AVAILABLE)){
      const sample=pending.shift();
      observe(gl.getQueryParameter(sample,gl.QUERY_RESULT)/1e6);
      gl.deleteQuery(sample);
    }
    if(pending.length>=3||gl.getQuery(timer.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))return;
    active=gl.createQuery();
    if(active)gl.beginQuery(timer.TIME_ELAPSED_EXT,active);
  }
  function end(){
    if(!active)return;
    gl.endQuery(timer.TIME_ELAPSED_EXT);
    pending.push(active);
    active=null;
  }
  return {begin,end,reset,get level(){return level;},
    report:()=>({gpuSceneMs:samples?Math.round(average*100)/100:null,gpuSamples:samples,gpuPressure:level})};
}
