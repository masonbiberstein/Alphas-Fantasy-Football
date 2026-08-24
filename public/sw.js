// Service worker: gives the site an installable "app shell" so it opens
// instantly from the home screen and the static parts (Record Book, Rules,
// Player Profile history) keep working offline. Live data (Sleeper, Firebase)
// is always fetched fresh from the network and never cached.
//
// Bump CACHE_VERSION whenever the shell assets change so old caches are purged.

const CACHE_VERSION = "affl-v2";
const SHELL = [
  "/",
  "/index.html",
  "/css/styles.css",
  "/js/app.js",
  "/js/data.js",
  "/manifest.webmanifest",
  "/assets/pike-crest.png",
  "/assets/icon-192.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;

  // Cross-origin (Sleeper API, Firebase, gstatic SDK): straight to network,
  // never intercept. Keeps live data live and avoids opaque-response caching.
  if (!sameOrigin) return;

  // Navigations: network-first, fall back to the cached shell when offline so
  // the SPA still boots. (Hash routing means every route is really index.html.)
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(() => caches.match("/index.html"))
    );
    return;
  }

  // Same-origin assets: stale-while-revalidate — instant from cache, refreshed
  // in the background so a new deploy is picked up on the next visit.
  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = await cache.match(request);
      const network = fetch(request)
        .then((res) => {
          if (res && res.status === 200) cache.put(request, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
