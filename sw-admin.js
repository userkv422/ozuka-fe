// Service worker PWA Admin + Firebase Cloud Messaging OZUKA.

// Tangani klik sebelum memuat Firebase Messaging agar handler tidak tertimpa.
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const targetUrl = new URL("./?oz-adm", self.location.origin).href;
  event.waitUntil((async () => {
    const clientsList = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of clientsList) {
      if (client.url.startsWith(self.location.origin) && "focus" in client) {
        await client.focus();
        if ("navigate" in client) await client.navigate(targetUrl);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(targetUrl);
  })());
});

importScripts("https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDrpQJIzhcY3R495k9TgmbbLeOvDt9SZio",
  authDomain: "ozuka-fe.firebaseapp.com",
  projectId: "ozuka-fe",
  storageBucket: "ozuka-fe.firebasestorage.app",
  messagingSenderId: "199268087560",
  appId: "1:199268087560:web:b2fc733d0fbc59a51bdebd"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const notification = payload.notification || {};
  const data = payload.data || {};
  const title = notification.title || data.title || "PESANAN BARU DITERIMA";
  const body = notification.body || data.body || "Ada pesanan baru masuk ke OZUKA.";

  // ID unik menjaga setiap pesanan tetap tampil sebagai notifikasi tersendiri.
  const notificationTag = data.orderKey || payload.messageId ||
    ("ozuka-order-" + Date.now());

  return self.registration.showNotification(title, {
    body: body,
    icon: "./ozuka-admin-icon.svg",
    badge: "./ozuka-admin-icon.svg",
    tag: notificationTag,
    renotify: true,
    requireInteraction: true,
    vibrate: [250, 120, 250, 120, 400],
    timestamp: Date.now(),
    data: { url: "./?oz-adm" }
  });
});

self.addEventListener("install", event => { self.skipWaiting(); });
self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});
