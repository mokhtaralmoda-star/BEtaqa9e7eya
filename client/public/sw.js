/* Service Worker — registration-only shim.
 * The app calls navigator.serviceWorker.register("/sw.js") on boot; this file
 * exists so that registration succeeds instead of returning 404.
 * It deliberately registers NO fetch handler, so every request goes straight
 * to the network and page content is always fresh (no stale cache).
 */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      } catch (e) {
        /* ignore */
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});