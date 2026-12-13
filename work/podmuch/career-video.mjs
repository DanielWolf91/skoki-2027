export function practiceFor(jump) {
  if(jump.lead===null||jump.timing<.82) return 'takeoff';
  if(jump.landing!=='Telemark') return 'landing';
  return 'flight';
}
export function alignedTime(time,from,to) {
  const anchors=clip=>[0,clip.summary.flightStart,clip.summary.outStart,clip.recording.frames.at(-1).tick];
  const source=anchors(from),target=anchors(to);
  const i=time<=source[1]?0:time<=source[2]?1:2;
  const weight=Math.max(0,Math.min(1,(time-source[i])/Math.max(.0001,source[i+1]-source[i])));
  return target[i]+(target[i+1]-target[i])*weight;
}
export function mergeReview(previous,clip) {
  const best=previous?.best;
  const bestJump=best?.jump;
  const valid=clip.jump.landing!=='Upadek';
  return {last:clip,best:valid&&(!bestJump||clip.jump.distance>bestJump.distance||
    clip.jump.distance===bestJump.distance&&clip.jump.flight<bestJump.flight)?clip:best??null};
}
export function careerVideoLibrary() {
  const cache=new Map(),writes=new Map();
  const database=new Promise(resolve=>{
    if(!globalThis.indexedDB) {resolve(null);return;}
    try {
      const request=indexedDB.open('podmuch-odprawa',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('hill');
      request.onsuccess=()=>resolve(request.result);
      request.onerror=request.onblocked=()=>resolve(null);
    } catch {resolve(null);}
  });
  const key=(id,hill)=>id+':'+hill;
  const access=async(mode,operation)=>{
    const db=await database;
    if(!db) return null;
    return new Promise(resolve=>{
      try {
        const transaction=db.transaction('hill',mode);
        const request=operation(transaction.objectStore('hill'));
        transaction.oncomplete=()=>resolve(request.result??null);
        transaction.onabort=transaction.onerror=()=>resolve(null);
      } catch {resolve(null);}
    });
  };
  async function read(id,hill) {
    const name=key(id,hill);
    if(writes.has(name)) await writes.get(name);
    if(!cache.has(name)) {
      const result=await access('readonly',store=>store.get(name));
      if(result&&!cache.has(name)) cache.set(name,result);
    }
    return cache.get(name)??null;
  }
  function add(id,hill,clip) {
    const name=key(id,hill);
    const previous=cache.get(name);
    cache.set(name,mergeReview(previous,clip));
    const prior= writes.get(name)??Promise.resolve();
    const pending=prior.then(async()=>{
      // Update against the persisted best, for example after refreshing between jumps.
      const stored=await access('readonly',store=>store.get(name));
      const updated=mergeReview(stored??previous,clip);
      if(cache.get(name)?.last===clip) cache.set(name,updated);
      await access('readwrite',store=>store.put(updated,name));
    });
    writes.set(name,pending);
    pending.finally(()=>{if(writes.get(name)===pending) writes.delete(name);});
  }
  function photo(id,photo){
    const name=key(id,'@podium');
    const pending=(writes.get(name)??Promise.resolve()).then(async()=>{
      const rows=cache.get(name)??await access('readonly',store=>store.get(name))??[];
      const updated=[photo,...rows.filter(row=>row.id!==photo.id)].slice(0,8);
      cache.set(name,updated);
      await access('readwrite',store=>store.put(updated,name));
    });
    writes.set(name,pending);
    pending.finally(()=>{if(writes.get(name)===pending)writes.delete(name);});
    return pending;
  }
  async function remove(id) {
    const prefix=id+':';
    await Promise.all([...writes].filter(([name])=>name.startsWith(prefix)).map(([,pending])=>pending));
    for(const name of cache.keys()) if(name.startsWith(prefix)) cache.delete(name);
    await access('readwrite',store=>store.delete(IDBKeyRange.bound(prefix,prefix+'\uffff')));
  }
  return {read,add,photo,remove};
}
