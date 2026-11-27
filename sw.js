var C='muskelquiz-v3',A=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/instrument-sans-latin-400-normal.woff2","fonts/instrument-sans-latin-500-normal.woff2","fonts/instrument-sans-latin-600-normal.woff2","fonts/instrument-sans-latin-700-normal.woff2","fonts/lora-latin-600-normal.woff2","fonts/lora-latin-700-normal.woff2"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
// Netzwerk zuerst (immer die neueste Version), bei fehlender Verbindung aus dem Zwischenspeicher
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(function(r){
    var copy=r.clone();caches.open(C).then(function(c){c.put(e.request,copy)});return r;
  }).catch(function(){return caches.match(e.request)}));
});
