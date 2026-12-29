// Guarda la app en el dispositivo para que se abra sin internet. No toca tus datos.
const C='libro-app-34',F=['./','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('libro-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const k=e.request.mode==='navigate'?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(k),r=fetch(e.request,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(k,x.clone());return x});
  if(!g)return r;r.catch(()=>{});return Promise.race([r.catch(()=>g),new Promise(z=>setTimeout(()=>z(g),3000))])})())});
