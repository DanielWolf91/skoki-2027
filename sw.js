const files=["game-assets/basis-88a51cf3ec69989c/basis_transcoder.wasm","game-assets/basis-88a51cf3ec69989c/basis_transcoder.js","game-assets/9fb34d657ad435f3-loading.webp","game-assets/edcd6d866ac7eb65-graphics.js","game-assets/6c0f4179bab9832e-decoder.js","game-assets/940ab74a0b847273-career.js","game-assets/5ec934902056627a-multiplayer.js","game-assets/b50ba8515415b0bb-record-music.mp3","game-assets/b3aa851a57ffa7ec-career-hill.webp","game-assets/10b44f672abb96ea-career-gear-variants.webp","game-assets/001a8bad3e61fb7a-career-story-scenes.webp","game-assets/3b1ff92378be5581-career.css","game-assets/4eb001b61d417534-athlete.glb.bin","game-assets/90fa1cce3578b628-boot.glb.bin","game-assets/7dc67e05bcaaf68f-face.glb.bin","game-assets/cb39203c59ed080a-helmet.glb.bin","game-assets/ca344ba229e065a0-goggles.glb.bin","game-assets/9a56e05169a426b1-v27.glb.bin","game-assets/701aa45b3763a508-v28.glb.bin","game-assets/d262daf5db6e794d-v29.glb.bin","game-assets/ce0c0e2cf9301a86-v29gemini.glb.bin","game-assets/6086e3c7267255ca-surface-64.bin","game-assets/30d3453ba58bfe5b-surface-128.bin","game-assets/103e4a524aedf695-surface-256.bin","game-assets/2ba90697dade724c-venue-256.bin","game-assets/a3de616483c234f8-venue-512.bin","game-assets/0c59c50bc1da36a3-venue-1024.bin","game-assets/0de7780a632869eb-venue.ktx2","game-assets/39525f7382ee64e0-ski-topsheet.webp","game-assets/e6cf5df7e71e6197-mountain-diffuse.webp","game-assets/6c46bf18cb197b0a-snow_field_puresky.webp","game-assets/ce5fef77ed1d64e5-qwantani_sunset_puresky.webp","game-assets/2a5be192518cce77-game.js"];
// The build supplies the paths of content-addressed files. Never cache room or settings requests.
const scope=self.registration.scope;
const current=new Set(files.map(path=>new URL(path,scope).href));
const bucket='skoki-2027-static-v1';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  const cache=await caches.open(bucket);
  for(const key of await cache.keys()) {
    if(key.url.startsWith(scope)&&!current.has(key.url))await cache.delete(key);
  }
})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!current.has(request.url)||request.headers.has('Range'))return;
  event.respondWith((async()=>{
    const cache=await caches.open(bucket).catch(()=>null);
    const saved=await cache?.match(request).catch(()=>null);
    if(saved)return saved;
    const response=await fetch(request);
    if(cache&&response.ok&&!response.redirected) {
      await cache.put(request,response.clone()).catch(()=>{});
    }
    return response;
  })());
});
