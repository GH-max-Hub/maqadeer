const V='maqadeer-v14';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./q/crops-nisab.html','./q/cubit-cm.html','./q/dinar-gram.html','./q/dirham-gram.html','./q/farsakh-km.html','./q/gold-nisab.html','./q/jarib-m2.html','./q/mile-metre.html','./q/mudd-litre.html','./q/qasr-distance.html','./q/qullatayn-litre.html','./q/ratl-gram.html','./q/sa-kg.html','./q/sa-litre.html','./q/silver-nisab.html','./q/span-cm.html','./q/uqiyah-gram.html','./q/wasq-kg.html','./q/zakat-fitr.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>{const f=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>m);return m||f})))}});
