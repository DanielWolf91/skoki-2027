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
  function begin(enabled){
    if(!enabled||!timer||active||counter++%5)return;
    let checkedDisjoint=false;
    while(pending.length&&gl.getQueryParameter(pending[0],gl.QUERY_RESULT_AVAILABLE)){
      // Only ask the driver for the disjoint flag when a result can be read.
      if(!checkedDisjoint){
        if(gl.getParameter(timer.GPU_DISJOINT_EXT)){reset();return;}
        checkedDisjoint=true;
      }
      const sample=pending.shift();
      observe(gl.getQueryParameter(sample,gl.QUERY_RESULT)/1e6);
      gl.deleteQuery(sample);
    }
    // This renderer owns the TIME_ELAPSED query, so active tracks its state.
    if(pending.length>=3)return;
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
