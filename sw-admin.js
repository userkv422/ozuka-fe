// Service worker minimal untuk PWA Admin OZUKA.
// Tidak menyimpan/cache halaman agar data pesanan selalu dimuat dari jaringan.
self.addEventListener("install", event => {
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});
