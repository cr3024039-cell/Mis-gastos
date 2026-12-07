const CACHE = "gastos-v3";
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(FILES);
    })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (nombres) {
      return Promise.all(
        nombres
          .filter(function (n) {
            return n !== CACHE;
          })
          .map(function (n) {
            return caches.delete(n);
          })
      );
    })
  );
});

self.addEventListener("fetch", function (e) {
  e.respondWith(
    fetch(e.request)
      .then(function (r) {
        const copia = r.clone();
        caches.open(CACHE).then(function (c) {
          c.put(e.request, copia);
        });
        return r;
      })
      .catch(function () {
        return caches.match(e.request);
      })
  );
});
