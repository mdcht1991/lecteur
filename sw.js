const C='lumen-v5',SH='lumen-share',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==SH).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method==='POST'&&u.origin===location.origin&&u.searchParams.has('share')){e.respondWith((async()=>{try{const fd=await e.request.formData();const d={title:String(fd.get('title')||''),text:String(fd.get('text')||''),url:String(fd.get('url')||'')};const c=await caches.open(SH);await c.put('share-data',new Response(JSON.stringify(d),{headers:{'Content-Type':'application/json'}}))}catch(x){}return Response.redirect(new URL('./?shared=1',self.registration.scope).href,303)})());return}
if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
