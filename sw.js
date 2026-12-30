// Ambil dari jaringan dulu supaya versi baru langsung masuk, pakai salinan kalau tanpa sinyal
self.addEventListener('install', e => e.waitUntil(caches.open('v1').then(c => c.addAll(['./', 'manifest.json', 'ikon.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const k = r.clone(); e.waitUntil(caches.open('v1').then(c => c.put(e.request, k))) }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' })) || Response.error()));
});
