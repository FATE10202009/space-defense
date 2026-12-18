var CACHE='space-defense-v2.5.4';
var FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 if(new URL(e.request.url).origin!==self.location.origin)return; // 다른 사이트(Sentry 등) 요청은 건드리지 않음
 // 네트워크 우선: 온라인이면 항상 최신 파일을 받고 캐시에 저장, 오프라인이면 캐시로 대체
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(res){
  if(res&&res.status===200&&res.type==='basic'){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp);}).catch(function(){});}
  return res;
 }).catch(function(){
  return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error());});
 }));
});
