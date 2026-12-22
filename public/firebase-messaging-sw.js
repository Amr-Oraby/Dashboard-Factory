importScripts(
  "https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js"
);

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Replace these placeholders per client project (see .agents/skills/push-notification-dashboard/SKILL.md)
const firebaseConfig = {
  apiKey: "REPLACE_WITH_FIREBASE_API_KEY",
  authDomain: "REPLACE_WITH_FIREBASE_AUTH_DOMAIN",
  projectId: "REPLACE_WITH_FIREBASE_PROJECT_ID",
  storageBucket: "REPLACE_WITH_FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "REPLACE_WITH_FIREBASE_MESSAGING_SENDER_ID",
  appId: "REPLACE_WITH_FIREBASE_APP_ID",
};

const isConfigured =
  Boolean(firebaseConfig.apiKey) &&
  !firebaseConfig.apiKey.startsWith("REPLACE_WITH_");

function resolveTargetUrl(data) {
  if (!data || typeof data !== "object") {
    return "/";
  }
  if (typeof data.url === "string" && data.url.trim()) {
    return data.url.trim();
  }
  if (typeof data.click_action === "string" && data.click_action.trim()) {
    return data.click_action.trim();
  }
  const type = data.notify_type || data.type;
  const id = data.notify_id || data.id;
  if (type === "order" && id) {
    return `/orders/show/${id}`;
  }
  if (type === "customer" && id) {
    return `/customers/show/${id}`;
  }
  return "/";
}

if (isConfigured) {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }

  const messaging = firebase.messaging();

  messaging.onBackgroundMessage((payload) => {
    const data = payload?.data || {};
    const title =
      payload?.notification?.title || data.title || "Admin Dashboard";
    const body = payload?.notification?.body || data.body || "";
    const targetUrl = resolveTargetUrl(data);

    const notificationOptions = {
      body,
      icon: "/notification-icon.png",
      badge: "/notification-icon.png",
      tag: `dashboard-bg-${Date.now()}`,
      renotify: true,
      data: {
        ...data,
        url: targetUrl,
      },
    };

    self.registration.showNotification(title, notificationOptions);

    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          client.postMessage({ type: "FCM_PUSH", payload });
        }
      })
      .catch(() => {});
  });
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const rawUrl = event.notification?.data?.url || "/";
  const targetHref = new URL(rawUrl, self.location.origin).href;

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (
            client.url.startsWith(self.location.origin) &&
            "focus" in client
          ) {
            if (client.url !== targetHref && "navigate" in client) {
              return client.navigate(targetHref).then(() => client.focus());
            }
            return client.focus();
          }
        }
        return self.clients.openWindow(targetHref);
      })
  );
});
