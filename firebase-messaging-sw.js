// Receives notifications while the app is closed, and opens the right screen when one is tapped.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
importScripts('config.js');

firebase.initializeApp(self.CALVARY_CONFIG.firebase);
firebase.messaging(); // shows each push's notification by itself; tapping it opens its link

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

// Notifications the open app showed itself carry their link here.
self.addEventListener('notificationclick', function (e) {
  var link = e.notification && e.notification.data && e.notification.data.link;
  if (!link) return; // Firebase's own notifications handle their link themselves
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if ('navigate' in list[i]) return list[i].navigate(link).then(function (c) { return c && c.focus(); });
    return self.clients.openWindow(link);
  }));
});
