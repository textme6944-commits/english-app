const CACHE='pelle-v2';
const FILES=['./','index.html','style.css','lessons.js','app.js','game.js','rewards.js','guide.js','extra.js','settings.js','manifest.json','icon.svg'];

self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin)return;
 const key=url.origin+url.pathname;
 e.respondWith(
  fetch(e.request,{cache:'no-cache'}).then(res=>{
   if(res.ok){
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put(key,copy));
   }
   return res;
  }).catch(()=>caches.match(key))
 );
});
// END
