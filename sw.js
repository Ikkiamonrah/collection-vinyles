const CACHE = "vinyles-1.1.1";
const NOTES = "Fiches d'enregistrement allégées : pochette, reconnaissance et recherche automatique regroupées dans une section repliable après les champs principaux ; barre de statistiques au rayon harmonisé.";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest"];
const CDN = /(^|\.)(cdn\.jsdelivr\.net|unpkg\.com|tessdata\.projectnaptha\.com)$/;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(ASSETS.map(a => c.add(new Request(a, { cache: "reload" }))))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin && !CDN.test(u.hostname)) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => { caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r; }).catch(() => caches.match(e.request).then(m => m || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok || r.type === "opaque") caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r; }).catch(() => caches.match("./index.html"))));
});
