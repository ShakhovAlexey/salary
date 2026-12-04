// Основная версия (/salary/) и бета (/salary/beta/) — у каждой свой кэш
const PREFIX=self.registration.scope.indexOf('/beta/')>=0?'salary-beta-v':'salary-v';
const CACHE=PREFIX+'39-2';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf(PREFIX)===0&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim();});
// Сеть в обход HTTP-кэша браузера — обновления приходят сразу; без сети — из кэша. Бета-файлы основной кэш не трогает
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||/goatcounter|zgo\.at/.test(e.request.url))return;if(PREFIX==='salary-v'&&e.request.url.indexOf('/beta/')>=0)return;e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const c=r.clone();caches.open(CACHE).then(ch=>ch.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));});
