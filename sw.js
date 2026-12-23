const cache='hope-family-2027-v15'
const assets=['./','./index.html','./style.css','./guide.js','./app.js','./analytics.js','./archive.js','./hope.webp','./hope-white.webp','./manifest.webmanifest','./unity-180.png','./unity-192.png','./unity-512.png']
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(assets)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(e.request.method!=='GET'||!assets.some(a=>new URL(a,self.registration.scope).href===e.request.url))return
 e.respondWith((async()=>{
 const c=await caches.open(cache)
 try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone());return r}
 return await c.match(e.request)||r}catch{return await c.match(e.request)||Response.error()}
 })())
}
