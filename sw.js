const C='veltrix',F=['./','index.html','manifest.json','apple-touch-icon.png','veltrix-192.png','veltrix-512.png'];
// solo guarda lo que falta: la versión guardada cambia cuando el usuario acepta actualizar
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(async f=>{if(!await c.match(f))await c.add(new Request(f,{cache:'reload'}))}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all(['v1','v2','v3'].map(k=>caches.delete(k))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.cache==='no-store')return;
const saved=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
// ?web = navegador pidiendo la versión más nueva
if(new URL(e.request.url).searchParams.has('web'))e.respondWith(fetch(e.request.url,{cache:'no-cache'}).catch(saved));
else e.respondWith(saved().then(r=>r||fetch(e.request)))});
