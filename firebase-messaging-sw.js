importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js");

firebase.initializeApp({
  // YAHAN_CONFIG_PASTE_KARO
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const title = (payload.notification && payload.notification.title) || "Uphar Shringar";
  const body = (payload.notification && payload.notification.body) || "";
  self.registration.showNotification(title, { body: body });
});
