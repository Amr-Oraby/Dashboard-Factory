---
name: push-notification-dashboard
description: End-to-end Firebase Cloud Messaging (FCM) Web Push Notifications integration skill for React + Vite SPA admin dashboards (Dashboard-Factory). Always asks the user for their Firebase Web App keys, VAPID key, and backend contract before configuring or wiring push notifications.
---

# Push Notifications for React Dashboards (`push-notification-dashboard`)

Use this skill whenever configuring **Firebase Cloud Messaging (FCM) Web Push Notifications** in a **client-side React + Vite SPA admin dashboard** (`react-router-dom`, `@tanstack/react-query`, `js-cookie`, `react-i18next`, direct `apiClient`).

---

## 1. Mandatory First Step — Ask the User for Keys & Contract

**NEVER reuse, copy, or guess Firebase keys from another project.** Before editing `.env` or `public/firebase-messaging-sw.js`, check `docs/api-audit/` for backend endpoints and **ask the user** for any missing items:

1. **Firebase Web App Config** (Firebase Console → Project Settings → Web App):
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`
   - `databaseURL` *(optional)*
   - **Sanitize pasted snippets:** strip curly quotes (`“` / `”`) and markdown link wrappers (`[domain](http://domain)`) into plain strings.
2. **Firebase Web Push VAPID Key** (`VITE_FIREBASE_VAPID_KEY`, from Cloud Messaging → Web Push certificates).
3. **Notification Icon (PNG):** Confirm whether to keep `public/notification-icon.png` or replace it with the client's PNG logo (always use `.png`, never `.svg`, for reliable Windows/macOS/Android tray icons).
4. **Backend API Contract** (verify in `docs/api-audit/` first; ask only if missing):
   - Token sync endpoint, HTTP method, headers (e.g., `user-type: admin`), and exact body fields (starter default: `POST /api/fcm-token` with `{ new_device_token, new_device_type: "web", old_device_token?, old_device_type? }`).
   - Auth endpoints accepting optional `device_token` + `type: "web"` (`login`, `logout`, `refresh`).
   - Deep-link `data` payload keys (`url`, `click_action`, `notify_type`, `notify_id`) and target dashboard routes (e.g., `/orders/show/:id`, `/customers/show/:id`).

---

## 2. Files to Configure in Dashboard-Factory

The core FCM scaffolding is already built into this React dashboard starter. Once the user provides their keys and backend contract, update only these places:

1. **`.env`** *(gitignored — never commit)* & **`.env.example`** *(blank placeholders only)*:
   ```env
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_DATABASE_URL=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   VITE_FIREBASE_VAPID_KEY=
   ```
2. **`public/firebase-messaging-sw.js`:**
   - Replace the `REPLACE_WITH_FIREBASE_*` placeholders in `firebaseConfig` with the client's sanitized public Web App config.
   - Update `resolveTargetUrl(data)` to map the client's `notify_type`/`notify_id` to real SPA routes.
   - Keep `install` (`self.skipWaiting()`), `activate` (`self.clients.claim()`), `onBackgroundMessage` (OS banner + `postMessage({ type: "FCM_PUSH", payload })`), and `notificationclick` (focus/navigate existing tab or `openWindow`).
3. **`src/features/notifications/api.ts` & `src/features/auth/api.ts`:**
   - Update `syncFcmTokenRequest` endpoint, headers, and payload fields to match `docs/api-audit/`.
   - Keep `loginRequest` and `logoutRequest` reading `getDeviceTokenForAuth()` synchronously (omitting `device_token` when unavailable so auth never blocks).
4. **`src/features/notifications/fcm.ts` & `src/features/notifications/hooks.ts`:**
   - Update `resolvePushTargetUrl(data)` to mirror `public/firebase-messaging-sw.js`.
   - Keep `usePushNotifications()` depending on a **primitive** auth token or `user?.id` (never a mutable object reference).
   - Keep foreground `onMessage` triggering:
     - `queryClient.invalidateQueries({ queryKey: ["notifications"] })`
     - `pushLiveNotification(...)` (updates Topbar `AlertsBellPopover`)
     - `playNotificationChime()`
     - `showBrowserNotification(...)` (real OS banner while tab is open)
     - `toast.info({ title, description, action: { label, onClick: () => navigate(targetUrl) } })`
5. **`public/notification-icon.png`:** Replace with the client's PNG logo if provided.
6. **Translations (`src/messages/{ar,en}/notifications.json`):** Update `push.defaultTitle` with the client's AR/EN dashboard name while keeping 1:1 key parity.
7. **Restart `npm.cmd run dev`** so Vite picks up the new `VITE_FIREBASE_*` values from `.env`.

---

## 3. Battle-Tested Pitfalls & Verification Checklist

| Pitfall | Fix |
| :--- | :--- |
| Only in-app toast shows while tab is open (no OS banner) | Firebase skips SW `onBackgroundMessage` in foreground; always call `showBrowserNotification()` inside `onMessage` using `activeReg.showNotification(...)` (fallback `new Notification(...)`). |
| `POST /fcm-token` cancelled right after login | Depend on primitive `authToken` or `user?.id` in `useEffect`, never a mutable `user` object. |
| SW stuck in `installing`/`waiting` | Keep `skipWaiting()` + `clients.claim()` in SW and wait for `registered.active ? registered : await navigator.serviceWorker.ready`. |
| Repeat notifications silently coalesced | Pass unique `tag` (`dashboard-fg-${Date.now()}` / `dashboard-bg-${Date.now()}`) + `renotify: true` (SW) + `silent: false`. |
| Silent failures hard to debug | Log `console.warn("[FCM] ...", err)` in catch blocks while keeping UI non-blocking. |
| Windows Chrome hides banners despite `permission === "granted"` | Check `Get-ItemProperty "HKCU:\Software\Microsoft\Windows\CurrentVersion\Notifications\Settings\Chrome" \| Select-Object Enabled, ShowInActionCenter` and ensure Do Not Disturb is OFF. |
| Playwright incognito blocks Push API | For live push E2E tests, use `chromium.launchPersistentContext(tempDir, { headless: false, channel: "chrome" })` + `context.grantPermissions(["notifications"], { origin })`. |

### Final Verification Gate
```powershell
npm.cmd run typecheck; if ($LASTEXITCODE -eq 0) { npm.cmd run lint }; if ($LASTEXITCODE -eq 0) { npm.cmd run build }; if ($LASTEXITCODE -eq 0) { npm.cmd run test:e2e }
```
