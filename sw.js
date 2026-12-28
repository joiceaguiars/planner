/* Guarda o site no aparelho para abrir rápido e sem internet. Quando o index.html muda no GitHub, avisa a página. */
const C='planner-1',ARQ=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
async function nova(id){const c=await caches.open(C),r=await fetch('./',{cache:'no-cache'});if(!r.ok)return r;const v=await c.match('./'),t=await r.clone().text();if(v&&await v.text()===t)return r;await c.put('./',r.clone());if(v){const p=await self.clients.get(id);p?.postMessage('nova')}return r}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'){const n=nova(e.resultingClientId);e.waitUntil(n.catch(()=>{}));e.respondWith(caches.match('./').then(v=>v||n));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(v=>v||fetch(e.request)))});
