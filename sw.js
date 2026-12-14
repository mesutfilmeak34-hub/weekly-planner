// Weekly Planner: Mit Internet immer die neueste Fassung holen, ohne Internet die letzte gespeicherte zeigen.
const KASTEN = 'weekly-planner';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(antwort => {
      if (antwort.ok || antwort.type === 'opaque') {
        const kopie = antwort.clone();
        caches.open(KASTEN).then(k => k.put(e.request, kopie));
      }
      return antwort;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./')))
  );
});
