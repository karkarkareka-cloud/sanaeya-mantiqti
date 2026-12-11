var C = 'sn-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.host.indexOf('supabase') >= 0) return;
  e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request); }));
});
