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
