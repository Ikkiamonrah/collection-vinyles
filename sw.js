/* Vinyle Collection - service worker - cache v11 */
const CACHE = "vinyles-v11";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (/api\.discogs\.com$/.test(u.hostname) || /musicbrainz\.org$/.test(u.hostname) || /coverartarchive\.org$/.test(u.hostname)) return;
  if (u.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then((r) => {
      if (r) return r;
      return fetch(e.request).then((res) => {
        const cp = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, cp));
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
