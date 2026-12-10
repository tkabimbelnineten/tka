// Nine Ten TKA – selalu ambil versi terbaru dari internet; cadangan hanya bila offline.
const CACHE = 'nineten-tka-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const salin = res.clone(); caches.open(CACHE).then(c => c.put(req, salin)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./')))
  );
});
