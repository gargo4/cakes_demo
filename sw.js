/* Service worker: приложение открывается без сети. Версию поднимай при каждом изменении файлов. */
const CACHE = 'pudra-v1';
const SHELL = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "assets/app.js",
  "assets/style.css",
  "assets/img/bento-dr.jpg",
  "assets/img/bento-mame.jpg",
  "assets/img/dvuhyarusnyj.jpg",
  "assets/img/fistashkovyj.jpg",
  "assets/img/kapkejki.jpg",
  "assets/img/klubnichnyj.jpg",
  "assets/img/makaronc.jpg",
  "assets/img/shokolad-klubnika.jpg",
  "assets/img/shokolad-yagody.jpg",
  "assets/icons/apple-touch-icon.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pudra-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Шрифты Google: из кэша, в фоне обновляем
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  // Всё чужое (база данных, API, мессенджеры) не трогаем: данные всегда свежие
  if (url.origin !== location.origin) return;

  // Страницы: сначала сеть, без сети — копия из кэша
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })
        .catch(() => caches.match(req).then((r) => r || caches.match('./')))
    );
    return;
  }

  // Файлы приложения: из кэша, в фоне обновляем
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req);
    const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
