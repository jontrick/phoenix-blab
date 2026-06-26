var V = 'blab-v1.0.0';
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  try { if(new URL(e.request.url).origin !== self.location.origin) return; } catch(_){ return; }
  e.respondWith(fetch(e.request, {cache:'no-store'}).catch(function(){ return caches.match(e.request); }));
});
self.addEventListener('message', function(e){
  if(e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
