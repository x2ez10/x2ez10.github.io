// оболочка админки открывается и без интернета; сначала всегда пробуем свежую из сети
const N='adm-1';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(N).then(c=>c.add('./')))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(N); try{const r=await fetch(e.request); if(r.ok){for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k); await c.put(e.request,r.clone())} return r}catch(x){const h=await c.match(e.request,{ignoreSearch:true}); if(h)return h; throw x}})())});
