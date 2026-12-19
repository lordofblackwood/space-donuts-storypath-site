const SCOPE=self.registration.scope;
const PREFIX='storypath-shell-'+encodeURIComponent(new URL(SCOPE).pathname)+'-';
const CACHE=PREFIX+'cbbcd2f8dd96';
const FILES=["./","assets/index-DWzp6AG7.js","assets/index-DaEnOnJS.css","assets/space-donut.png","icon.svg","index.html","manifest.webmanifest"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const request=event.request;const url=new URL(request.url);if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(SCOPE))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);if(request.mode==='navigate')return await cache.match(new URL('index.html',self.registration.scope))||fetch(request);return await cache.match(request,{ignoreSearch:true})||fetch(request);})());});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
