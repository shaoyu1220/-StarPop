const CACHE='starpop-2026-v20261220204741'
const FILES=['./index.html','./manifest.webmanifest',
'./icon-180.png','./icon-192.png','./icon-512.png']
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))
 .then(()=>self.skipWaiting()))
})
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(
 keys.filter(k=>k.startsWith('starpop-2026-')&&k!==CACHE)
 .map(k=>caches.delete(k))
 )).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 if(new URL(e.request.url).origin!==self.location.origin)return
 e.respondWith(caches.open(CACHE).then(async c=>{
 const cached=await c.match(e.request)
 if(cached)return cached
 try{return await fetch(e.request)}
 catch(err){
 if(e.request.mode==='navigate')return c.match('./index.html')
 throw err
 }
 }))
})