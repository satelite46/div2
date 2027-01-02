// 인터넷이 없을 때도 주소와 바탕화면 아이콘으로 열리게 화면을 한 벌 저장해 둠. 인터넷이 되면 늘 새것을 받음
const C='d2-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'no-cache'}))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.mode!=='navigate'||r.method!=='GET')return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',y)))}else if(x.status===404)e.waitUntil(caches.delete(C));return x}).catch(async()=>(await (await caches.open(C)).match('./'))||Response.error()))});
