const CACHE = 'mk-va-v19';
const ASSETS = ['./', './index.html', './manifest.json?v=12', './manifest.webmanifest?v=12', './assets/tr.svg?v=6', './assets/favicon-16.png?v=12', './assets/favicon-32.png?v=12', './assets/mk-logo-512.png?v=12', './assets/mk-logo-512-maskable.png?v=12', './assets/mk-logo-192.png?v=12', './assets/mk-logo-64.png?v=12', './assets/apple-touch-icon.png?v=12', './assets/calm-ambient.mp3?v=19'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;

  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then(cache => cache.put(e.request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(e.request).then(response => response || caches.match('./index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).catch(() => caches.match('./index.html'));
    })
  );
});
