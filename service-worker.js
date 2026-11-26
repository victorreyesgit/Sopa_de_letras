// Primero busca la version nueva en internet (asi las actualizaciones se ven al instante);
// si no hay conexion, usa la copia guardada.
const CACHE="vr-sopa_de_letras-v4";
const FILES=["./","index.html","manifest.json","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k => (k.startsWith("vr-sopa_de_letras-") || k === "sopa-v1") && k !== CACHE).map(k=>caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    try{
      const r=await fetch(e.request,{cache:"no-cache"});
      if(r.ok)c.put(e.request,r.clone());
      return r;
    }catch(err){
      const hit=await c.match(e.request,{ignoreSearch:true});
      if(hit)return hit;
      throw err;
    }
  }));
});
