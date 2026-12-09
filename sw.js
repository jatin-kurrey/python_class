/* PyHero Service Worker — offline-first shell */
var CACHE = 'pyhero-v3';
var ASSETS = [
  './', './index.html', './course.html', './dashboard.html', './quizzes.html', './certificate.html', './404.html',
  './css/style.css', './js/main.js', './js/data.js', './js/quizzes.js', './js/search-index.js',
  './js/quizzes-webdev.js', './js/quizzes-java.js', './js/quizzes-cpp.js', './js/quizzes-sql.js',
  './assets/favicon.svg'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // lessons: network-first with cache fallback
  if (/\/lessons\/(?:[a-z]+\/)?day\d+\.html$/.test(url.pathname)) {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () { return caches.match(e.request); })
    );
    return;
  }
  // everything else: cache-first
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () {
        if (e.request.mode === 'navigate') return caches.match('./404.html');
      });
    })
  );
});
