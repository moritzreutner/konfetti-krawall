// Speichert das Spiel auf dem Gerät, damit es auch ohne Netz gegen Bots läuft. Es bleibt immer nur die neueste Version liegen
const C='krawall-40',L='krawall-lied',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'],X=['https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(!r.ok)throw Error(u);return c.put(u,r)}))).then(()=>Promise.all(X.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
// Alles Alte löschen und offenen Seiten Bescheid geben
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^krawall-/.test(x)&&x!==C&&x!==L).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll()).then(l=>l.forEach(c=>c.postMessage({v:+C.split('-')[1]})))));
const hol=(c,r)=>caches.open(c).then(q=>q.match(r,{ignoreSearch:true}));
// Erst das Netz fragen (neue Version), sonst aus dem Speicher
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin&&u.host!=='cdn.jsdelivr.net')return;
  // Der Song ändert sich nicht: einmal laden, danach aus dem Speicher
  if(u.pathname.endsWith('.mp3')&&!e.request.headers.has('range')){e.respondWith(hol(L,e.request).then(r=>r||fetch(e.request).then(q=>{if(q.status===200){const k=q.clone();caches.open(L).then(c=>c.put(e.request,k))}return q})));return}
  // Diese zwei Bibliotheken haben feste Nummern und ändern sich nie
  if(X.includes(e.request.url)){e.respondWith(hol(C,e.request).then(r=>r||fetch(e.request)));return}
  const nav=e.request.mode==='navigate';
  e.respondWith((nav?fetch(u.href,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();caches.open(C).then(c=>c.put(nav?'./':e.request,k))}return r}).catch(()=>hol(C,nav?'./':e.request).then(r=>r||Response.error())))});
