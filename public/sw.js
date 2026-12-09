// Service worker: gives the site an installable "app shell" so it opens
// instantly from the home screen and the static parts (Record Book, Rules,
// Player Profile history) keep working offline. Live data (Sleeper, Firebase)
// is always fetched fresh from the network and never cached.
//
// Bump CACHE_VERSION whenever the shell assets change so old caches are purged.

const CACHE_VERSION = "affl-v12";
const SHELL = [
  "/",
  "/index.html",
  "/css/styles.css",
  "/js/app.js",
  "/js/data.js",
  "/manifest.webmanifest",
  "/assets/alphas-crest.png",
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

  // Same-origin assets (JS/CSS/HTML): network-first, cache as offline fallback.
  // Online visitors always get the newest deploy on the next reload; the cache
  // only kicks in when the network fails, so the app still boots offline.
  // (Was stale-while-revalidate, which served the old file first and left a
  // fresh deploy a visit behind — confusing right after a deploy.)
  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      try {
        const res = await fetch(request);
        if (res && res.status === 200) cache.put(request, res.clone());
        return res;
      } catch (_) {
        const cached = await cache.match(request);
        if (cached) return cached;
        throw new Error("offline and not cached: " + request.url);
      }
    })
  );
});
