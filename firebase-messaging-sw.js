importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCyFbpDhJLqQU3cLsEGnPL-rxBZrI4r7Dw",
  authDomain: "upharshringar-and-gifts.firebaseapp.com",
  projectId: "upharshringar-and-gifts",
  storageBucket: "upharshringar-and-gifts.firebasestorage.app",
  messagingSenderId: "88460516528",
  appId: "1:88460516528:web:85e6b26ef08da70f9bef75"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const title = (payload.notification && payload.notification.title) || "Uphar Shringar";
  const body = (payload.notification && payload.notification.body) || "";
  self.registration.showNotification(title, { body: body });
});
