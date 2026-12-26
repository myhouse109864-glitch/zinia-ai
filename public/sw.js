// Change the version number whenever you update any of these files
const CACHE = "zinia-v2";
const FILES = ["./", "index.html", "manifest.webmanifest", "logo.png", "favicon.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
const URLS = FILES.map(f => new URL(f, self.location).href);

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("zinia-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network first, saved copy when offline. /api/chat is never cached.
self.addEventListener("fetch", e => {
  const url = e.request.url.split("?")[0];
  if (e.request.method !== "GET" || !URLS.includes(url)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(url, copy))); }
    return r;
  }).catch(() => caches.match(url)));
});
