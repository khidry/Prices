/* إعادة توجيه للرابط الجديد - يمسح الكاش القديم ويشيل نفسه */
var TO="https://appdockyard.github.io/prices/";
self.addEventListener("install",function(){self.skipWaiting();});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));})
    .then(function(){return self.registration.unregister();})
    .then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
  if(e.request.mode==="navigate"){e.respondWith(Response.redirect(TO,302));return;}
});
