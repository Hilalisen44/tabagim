// Tabağım - internetsiz çalışma
const ON='tabagim-',CACHE=ON+'v3',CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
// aynı adreste başka uygulamalar da var: yalnızca kendi eski önbelleğini sil
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(ON)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||r.url.endsWith('.apk'))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
  if(r.mode==='navigate'){try{const x=await fetch(r);if(x.ok)c.put('./index.html',x.clone());return x}catch{return c.match('./index.html')}}
  const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x})());
});
