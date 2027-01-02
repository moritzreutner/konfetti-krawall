// Speichert das Spiel auf dem Gerät, damit es auch ohne Netz gegen Bots läuft.
const C='krawall-34',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'],X=['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.all(X.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('krawall-34')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Erst das Netz fragen (neue Version), sonst aus dem Speicher
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin&&u.host!=='cdn.jsdelivr.net')return;
  // Der Song ändert sich nicht: einmal laden, danach aus dem Speicher
  if(u.pathname.endsWith('.mp3')&&!e.request.headers.has('range')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(q=>{if(q.status===200){const k=q.clone();caches.open(C).then(c=>c.put(e.request,k))}return q})));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
