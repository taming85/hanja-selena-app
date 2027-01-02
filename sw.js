const CACHE_NAME = 'hanja-selena-app-v2.9.4';
const CORE_ASSETS = [
  './',
  './index.html',
  './tokens.css',
  './hanja-data.js',
  './hanja-ext.js',
  './hanja-loader.js',
  './hanja-advanced.js',
  './selena-data.js',
  './idioms.js',
  './srs-engine.js',
  './stroke-writer.js',
  './tts.js',
  './battle.js',
  './cloud-sync.js',
  './character-3d.js',
  './data/manifest-grades.json',
  './data/hanja-8.json',
  './data/hanja-7.json',
  './data/hanja-6.json',
  './data/hanja-5.json',
  './data/hanja-4.json',
  './data/hanja-3.json',
  './data/hanja-2.json',
  './data/hanja-1.json',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never cache external requests, version.json, or manifest.json (matches hatchuping-edu)
  if (url.origin !== self.location.origin || url.pathname.endsWith('version.json') || url.pathname.endsWith('manifest.json')) {
    return;
  }

  // Network-First strategy: always gets newest update automatically when online, offline fallback when disconnected!
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
