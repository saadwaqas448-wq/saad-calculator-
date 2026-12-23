const C='saad-v12',FONTS='saad-fonts';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).then(res=>{const copy=res.clone();caches.open(C).then(c=>c.put('./index.html',copy));return res}).catch(()=>caches.match('./index.html')));
  return;
 }
 e.respondWith(caches.match(e.request,{ignoreSearch:!e.request.url.includes('fonts.')}).then(r=>r||fetch(e.request).then(n=>{
  if(n.ok&&/fonts\.(googleapis|gstatic)\.com/.test(e.request.url)){const copy=n.clone();caches.open(FONTS).then(c=>c.put(e.request,copy))}
  return n
 })));
});
