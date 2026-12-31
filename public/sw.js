// Change the version number whenever you update any of these files
const CACHE = "zinia-v18";
const FILES = ["./", "index.html", "study.js", "manifest.webmanifest", "logo.png", "favicon.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
const URLS = FILES.map(f => new URL(f, self.location).href);

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("zinia-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Saved copy first, so the app opens at once even while the server is asleep.
// The newest files are fetched in the background for next time. /api/ is never cached.
async function refresh(url) {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok) return r;
  // Never save the host's "loading" page in place of the app
  const html = (r.headers.get("content-type") || "").includes("text/html");
  if (html && !(await r.clone().text()).includes('id="prompt"')) return r;
  const cache = await caches.open(CACHE);
  await cache.put(url, r.clone());
  return r;
}
self.addEventListener("fetch", e => {
  const url = e.request.url.split("?")[0];
  if (e.request.method !== "GET" || !URLS.includes(url)) return;
  const fresh = refresh(url);
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.match(url).then(saved => saved || fresh));
});
