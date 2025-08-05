self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open('ipl-auction-app')
    .then(cache => cache.addAll([
      './',
      './index.html',
      './style.css',   // or your file
      './app.js',      // or your file
      './icon-192.png',
      './icon-512.png'
    ]))
  );
});
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
    .then(resp => resp || fetch(event.request))
  );
});
