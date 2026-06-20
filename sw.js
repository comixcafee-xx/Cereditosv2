/* Hermes AI Credit System — Service Worker v2.2 */
const CACHE = 'hermes-v3';
const FILES = ['./', './index.html', './manifest.json', './icon-192.svg', './icon-512.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  // Never cache external AI API calls
  if (e.request.url.includes('openrouter.ai') || e.request.url.includes('api.anthropic.com')) return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).catch(() =>
      e.request.mode === 'navigate' ? caches.match('./index.html') : undefined
    ))
  );
});
