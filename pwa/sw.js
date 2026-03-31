// Caricature Prompt Builder - Service Worker
const CACHE = 'caricature-v1';
const SHELL = ['./', './index.html', './manifest.json'];

self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) { return c.addAll(SHELL); }).catch(function(){}));
  self.skipWaiting();
});

self.addEventListener('activate', function(e) {
  e.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function(e) {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(function(){ return caches.match('./index.html'); }));
  } else {
    e.respondWith(caches.match(e.request).then(function(cached) {
      return cached || fetch(e.request);
    }));
  }
});
