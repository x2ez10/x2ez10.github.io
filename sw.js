// в память кладём только файлы с версией в адресе и шрифты: устареть они не могут
const N='x2ez-1',ok=u=>u.origin===location.origin&&!/\.(mp4|pack)/.test(u.pathname)&&(/^\?[0-9a-f]{8}$/.test(u.search)||/\.woff2$/.test(u.pathname));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==N&&/^x2ez-/.test(n)).map(n=>caches.delete(n))))));
addEventListener('fetch',e=>{const u=new URL(e.request.url); if(e.request.method!=='GET'||!ok(u))return; e.respondWith(caches.open(N).then(async c=>{const h=await c.match(e.request); if(h)return h; const r=await fetch(e.request); if(r.ok){for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k); c.put(e.request,r.clone())} return r}))});
