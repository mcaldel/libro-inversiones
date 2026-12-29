// Guarda la app en el dispositivo para que se abra sin internet. No toca tus datos.
const C='libro-app-47',F=['./','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('libro-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const k=e.request.mode==='navigate'?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(k),r=fetch(e.request,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(k,x.clone());return x});
  if(!g)return r;r.catch(()=>{});return Promise.race([r.catch(()=>g),new Promise(z=>setTimeout(()=>z(g),3000))])})())});
// Avisos del chat
self.addEventListener('push',e=>e.waitUntil((async()=>{const c=await self.clients.matchAll({type:'window',includeUncontrolled:true});c.forEach(x=>x.postMessage('chat'));if(c.some(x=>x.focused&&x.visibilityState==='visible')&&/Chrome|Firefox/.test(navigator.userAgent))return;await self.registration.showNotification('Libro de inversiones',{body:'Tienes un mensaje nuevo en el chat',icon:'icono-192.png',badge:'icono-192.png',tag:'chat',renotify:true})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const c=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(c[0]){await c[0].focus();c[0].postMessage('abre')}else await self.clients.openWindow('./#chat')})())});
