import Cookies from "js-cookie";
import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  getMessaging,
  getToken,
  isSupported,
  onMessage,
  type Messaging,
} from "firebase/messaging";
import type {
  PushNotificationData,
  PushNotificationPayload,
  PushPermissionState,
} from "./types";

export const FCM_TOKEN_COOKIE_KEY = "dashboard_fcm_token";
export const FCM_APP_ID_COOKIE_KEY = "dashboard_fcm_app_id";
const NOTIFICATION_ICON = "/notification-icon.png";

let cachedMessaging: Messaging | null = null;

function getFirebaseConfig() {
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY?.trim();
  const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim();
  const databaseURL = import.meta.env.VITE_FIREBASE_DATABASE_URL?.trim();
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim();
  const storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim();
  const messagingSenderId =
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim();
  const appId = import.meta.env.VITE_FIREBASE_APP_ID?.trim();

  if (!apiKey || !projectId || !messagingSenderId || !appId) {
    return null;
  }

  return {
    apiKey,
    authDomain,
    ...(databaseURL ? { databaseURL } : {}),
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
  };
}

export function isFirebaseConfigured(): boolean {
  return Boolean(
    getFirebaseConfig() && import.meta.env.VITE_FIREBASE_VAPID_KEY?.trim()
  );
}

function getCookieOptions(): Cookies.CookieAttributes {
  return {
    expires: 30,
    sameSite: "lax",
    secure:
      typeof window !== "undefined" && window.location.protocol === "https:",
  };
}

function syncAppIdCookie(): void {
  if (typeof window === "undefined") return;
  const currentAppId = import.meta.env.VITE_FIREBASE_APP_ID?.trim();
  if (!currentAppId) return;

  const storedAppId = Cookies.get(FCM_APP_ID_COOKIE_KEY);
  if (storedAppId && storedAppId !== currentAppId) {
    Cookies.remove(FCM_TOKEN_COOKIE_KEY);
  }
  Cookies.set(FCM_APP_ID_COOKIE_KEY, currentAppId, getCookieOptions());
}

/** Synchronous, non-blocking cookie reader for auth payloads (login/logout). */
export function getDeviceTokenForAuth(): string | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }
  syncAppIdCookie();
  const token = Cookies.get(FCM_TOKEN_COOKIE_KEY)?.trim();
  return token && token.length > 0 ? token : undefined;
}

export function saveDeviceToken(token: string): void {
  if (typeof window === "undefined") return;
  syncAppIdCookie();
  Cookies.set(FCM_TOKEN_COOKIE_KEY, token, getCookieOptions());
}

export function clearDeviceToken(): void {
  if (typeof window === "undefined") return;
  Cookies.remove(FCM_TOKEN_COOKIE_KEY);
}

export function getBrowserNotificationPermission(): PushPermissionState {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  return Notification.permission;
}

export async function isPushSupported(): Promise<boolean> {
  if (
    typeof window === "undefined" ||
    !("Notification" in window) ||
    !("serviceWorker" in navigator) ||
    !isFirebaseConfigured()
  ) {
    return false;
  }
  try {
    return await isSupported();
  } catch (err) {
    console.warn("[FCM] Support check failed:", err);
    return false;
  }
}

async function getFirebaseMessagingInstance(): Promise<Messaging | null> {
  if (cachedMessaging) {
    return cachedMessaging;
  }
  const supported = await isPushSupported();
  if (!supported) {
    return null;
  }
  const config = getFirebaseConfig();
  if (!config) {
    return null;
  }

  try {
    const app: FirebaseApp = getApps()[0] ?? initializeApp(config);
    cachedMessaging = getMessaging(app);
    return cachedMessaging;
  } catch (err) {
    console.warn("[FCM] Failed to initialize Firebase Messaging:", err);
    return null;
  }
}

async function getActiveServiceWorkerRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    return null;
  }
  try {
    const registered = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js",
      { scope: "/" }
    );
    const activeReg = registered.active
      ? registered
      : await navigator.serviceWorker.ready;
    return activeReg;
  } catch (err) {
    console.warn("[FCM] Service worker registration failed:", err);
    return null;
  }
}

export interface RequestFcmTokenOptions {
  askPermission?: boolean;
}

export async function requestFcmToken(
  options: RequestFcmTokenOptions = {}
): Promise<string | null> {
  const { askPermission = true } = options;

  if (typeof window === "undefined" || !("Notification" in window)) {
    return null;
  }

  const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY?.trim();
  if (!vapidKey) {
    console.warn("[FCM] Missing VITE_FIREBASE_VAPID_KEY.");
    return null;
  }

  let permission = Notification.permission;
  if (permission === "default" && askPermission) {
    try {
      permission = await Notification.requestPermission();
    } catch (err) {
      console.warn("[FCM] Permission request failed:", err);
      return null;
    }
  }

  if (permission !== "granted") {
    return null;
  }

  const messaging = await getFirebaseMessagingInstance();
  if (!messaging) {
    return null;
  }

  const activeReg = await getActiveServiceWorkerRegistration();
  if (!activeReg) {
    return null;
  }

  try {
    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: activeReg,
    });
    if (token) {
      saveDeviceToken(token);
      return token;
    }
    return null;
  } catch (err) {
    console.warn("[FCM] getToken failed:", err);
    return null;
  }
}

export async function subscribeToForegroundMessages(
  handler: (payload: PushNotificationPayload) => void
): Promise<(() => void) | null> {
  const messaging = await getFirebaseMessagingInstance();
  if (!messaging) {
    return null;
  }
  return onMessage(messaging, (payload) => {
    handler(payload as PushNotificationPayload);
  });
}

export function resolvePushTargetUrl(data?: PushNotificationData): string {
  if (!data) {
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

export interface BrowserNotificationInput {
  title: string;
  body?: string;
  url?: string;
}

export async function showBrowserNotification({
  title,
  body,
  url = "/",
}: BrowserNotificationInput): Promise<void> {
  if (
    typeof window === "undefined" ||
    !("Notification" in window) ||
    Notification.permission !== "granted"
  ) {
    return;
  }

  const options: NotificationOptions = {
    body: body ?? "",
    icon: NOTIFICATION_ICON,
    badge: NOTIFICATION_ICON,
    tag: `dashboard-fg-${Date.now()}`,
    silent: false,
    data: { url },
  };

  try {
    const activeReg = await getActiveServiceWorkerRegistration();
    if (activeReg && typeof activeReg.showNotification === "function") {
      await activeReg.showNotification(title, options);
      return;
    }
  } catch (err) {
    console.warn(
      "[FCM] ServiceWorkerRegistration.showNotification failed, falling back:",
      err
    );
  }

  try {
    const notification = new Notification(title, options);
    notification.onclick = () => {
      window.focus();
      if (url && window.location.pathname !== url) {
        window.location.assign(url);
      }
      notification.close();
    };
  } catch (err) {
    console.warn("[FCM] Fallback Notification constructor failed:", err);
  }
}

export function playNotificationChime(): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Autoplay may be blocked before user interaction; safely ignore.
  }
}
