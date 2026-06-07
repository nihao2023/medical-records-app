const cacheName = "medical-records-app-v2";
const appShell = [
  "./",
  "./medical-records-app.html",
  "./manifest.webmanifest",
  "./medical-app-icon.svg",
  "./medical-app-icon-192.png",
  "./medical-app-icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(appShell))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== cacheName).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => (
      cached || fetch(event.request).then(response => {
        const copy = response.clone();
        caches.open(cacheName).then(cache => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match("./medical-records-app.html"))
    ))
  );
});
