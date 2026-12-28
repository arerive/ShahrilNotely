/* Shahril Workspace service worker: offline app shell, network-first pages. */
const CACHE = "shahril-workspace-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./calendar.ics",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (cache) {
        return Promise.allSettled(ASSETS.map(function (u) { return cache.add(u); }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    // Network-first for the page itself so updates are never masked by cache;
    // fall back to the cached shell when offline.
    e.respondWith(
      fetch(req)
        .then(function (res) {
          const copy = res.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put("./index.html", copy);
            cache.put("./", copy.clone());
          });
          return res;
        })
        .catch(function () {
          return caches.match("./index.html", { ignoreSearch: true })
            .then(function (m) { return m || caches.match("./", { ignoreSearch: true }); });
        })
    );
    return;
  }

  // Static assets (icons, manifest, calendar feed): cache, then network.
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        const copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      });
    })
  );
});
