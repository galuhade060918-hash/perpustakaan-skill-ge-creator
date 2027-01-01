self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const m=u.pathname.match(/\/assets\/([^/]+\.(mp4|jpg))$/);
  if(!m)return;
  e.respondWith((async()=>{
    const cache=await caches.open('ge-assets-v2');
    let hit=await cache.match(e.request.url);
    if(hit)return hit;
    let b64='';for(let i=0;;i++){const r=await fetch(u.pathname+'.b64.txt.'+i);if(!r.ok){if(i===0)return r;break;}b64+=(await r.text()).trim();}
    const bin=atob(b64);const bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    const type=m[2]==='mp4'?'video/mp4':'image/jpeg';
    const resp=new Response(bytes,{headers:{'Content-Type':type,'Content-Length':bytes.length,'Accept-Ranges':'bytes','Cache-Control':'public, max-age=31536000'}});
    cache.put(e.request.url,resp.clone());
    return resp;
  })());
});
