/* 인터넷이 없어도 열리게. 화면은 새 것을 먼저 받고, 안 되면 받아 둔 것을 보여 준다 */
const C='mongsil-knit-v10',F=['./','gowun.ttf','manifest.json','icon-192.png','icon-512.png','ball-s.webp',...[0,1,2,'3o',4,5,6,7,8,9,10,11].map(i=>`yarn-${i}.webp`),...[0,1,2,'3o',4,7,8,9,10,11].map(i=>`ball-${i}.webp`)];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mongsil-knit')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||/^\?v=/.test(new URL(r.url).search))return;
 e.respondWith((async()=>{const c=await caches.open(C),nav=r.mode==='navigate',old=await c.match(nav?'./':r);if(!nav&&old)return old;try{const n=await fetch(r);if(n.ok)c.put(nav?'./':r,n.clone());return n}catch(x){return old||Response.error()}})())});
