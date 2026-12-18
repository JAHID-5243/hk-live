var C='hk-laptop-v2';
var ASSETS=['./','index.html','maplibre-gl.js','maplibre-gl.css','logo.png','icon-192.png','icon-512.png','manifest.json'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(ASSETS.map(function(u){return c.add(u).catch(function(){});}));
  }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).catch(function(){
    return caches.match(e.request,{ignoreSearch:true}).then(function(r){
      if(r)return r;
      if(e.request.mode==='navigate')return caches.match('index.html');
      return Response.error();
    });
  }));
});
