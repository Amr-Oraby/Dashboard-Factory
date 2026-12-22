import { useCallback, useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getToken as getAuthToken } from "@/lib/auth";
import { toast } from "@/lib/toast";
import { syncFcmTokenRequest } from "./api";
import {
  getBrowserNotificationPermission,
  getDeviceTokenForAuth,
  isPushSupported,
  playNotificationChime,
  requestFcmToken,
  resolvePushTargetUrl,
  showBrowserNotification,
  subscribeToForegroundMessages,
} from "./fcm";
import { pushLiveNotification } from "./store";
import type { PushNotificationPayload, PushPermissionState } from "./types";

const DISMISSED_STORAGE_KEY = "dashboard_push_prompt_dismissed_v1";

function readDismissedFlag(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(DISMISSED_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export interface UsePushNotificationsResult {
  supported: boolean;
  permission: PushPermissionState;
  dismissed: boolean;
  requesting: boolean;
  shouldShowPrompt: boolean;
  enablePush: () => Promise<void>;
  dismissPrompt: () => void;
}

export function usePushNotifications(): UsePushNotificationsResult {
  const { t } = useTranslation("notifications");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Depend on primitive auth token string (never an object reference).
  const authToken = getAuthToken() ?? null;

  const [supported, setSupported] = useState(false);
  const [permission, setPermission] = useState<PushPermissionState>(() =>
    getBrowserNotificationPermission()
  );
  const [dismissed, setDismissed] = useState<boolean>(() =>
    readDismissedFlag()
  );
  const [requesting, setRequesting] = useState(false);

  const syncedTokenRef = useRef<string | null>(null);

  const syncTokenWithBackend = useCallback(async (newToken: string) => {
    if (!newToken || syncedTokenRef.current === newToken) {
      return;
    }
    const previousToken = getDeviceTokenForAuth();
    try {
      await syncFcmTokenRequest({
        new_device_token: newToken,
        new_device_type: "web",
        ...(previousToken && previousToken !== newToken
          ? {
              old_device_token: previousToken,
              old_device_type: "web" as const,
            }
          : {}),
      });
      syncedTokenRef.current = newToken;
    } catch (err) {
      console.warn("[FCM] Failed to sync token with backend:", err);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void isPushSupported().then((ok) => {
      if (!cancelled) {
        setSupported(ok);
        setPermission(getBrowserNotificationPermission());
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Silently fetch & sync token once per session when signed in and already granted.
  useEffect(() => {
    if (!authToken || !supported || permission !== "granted") {
      return;
    }
    let cancelled = false;

    void requestFcmToken({ askPermission: false }).then((token) => {
      if (!cancelled && token) {
        void syncTokenWithBackend(token);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [authToken, supported, permission, syncTokenWithBackend]);

  // Subscribe to foreground FCM messages + background SW postMessage broadcasts.
  useEffect(() => {
    if (!authToken || !supported) {
      return;
    }

    let unsubscribeForeground: (() => void) | null = null;
    let cancelled = false;

    const handleIncomingPayload = (
      payload: PushNotificationPayload,
      isForeground: boolean
    ) => {
      const data = payload.data ?? {};
      const title =
        payload.notification?.title ||
        data.title ||
        t("push.defaultTitle", { defaultValue: "New Notification" });
      const body = payload.notification?.body || data.body || "";
      const targetUrl = resolvePushTargetUrl(data);

      void queryClient.invalidateQueries({ queryKey: ["notifications"] });

      pushLiveNotification({
        id: `push-${Date.now()}`,
        title,
        body,
        createdAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isRead: false,
        variant: "info",
        url: targetUrl,
      });

      if (isForeground) {
        playNotificationChime();
        void showBrowserNotification({ title, body, url: targetUrl });

        toast.info({
          title,
          description: body || title,
          action: {
            label: t("push.view", { defaultValue: "View" }),
            onClick: () => {
              navigate(targetUrl);
            },
          },
        });
      }
    };

    void subscribeToForegroundMessages((payload) => {
      if (!cancelled) {
        handleIncomingPayload(payload, true);
      }
    }).then((unsub) => {
      if (cancelled) {
        unsub?.();
      } else {
        unsubscribeForeground = unsub;
      }
    });

    const handleSwMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "FCM_PUSH" && event.data.payload) {
        handleIncomingPayload(
          event.data.payload as PushNotificationPayload,
          false
        );
      }
    };

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.addEventListener("message", handleSwMessage);
    }

    return () => {
      cancelled = true;
      unsubscribeForeground?.();
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.removeEventListener("message", handleSwMessage);
      }
    };
  }, [authToken, supported, navigate, queryClient, t]);

  const dismissPrompt = useCallback(() => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISSED_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const enablePush = useCallback(async () => {
    if (requesting) return;
    setRequesting(true);
    try {
      const token = await requestFcmToken({ askPermission: true });
      const nextPermission = getBrowserNotificationPermission();
      setPermission(nextPermission);

      if (nextPermission === "granted") {
        if (token) {
          await syncTokenWithBackend(token);
        }
        toast.success(
          t("push.permissionGranted", {
            defaultValue: "Push notifications enabled",
          })
        );
      } else if (nextPermission === "denied") {
        toast.error(
          t("push.permissionDenied", {
            defaultValue: "Notifications were blocked in your browser settings",
          })
        );
      }
    } finally {
      setRequesting(false);
    }
  }, [requesting, syncTokenWithBackend, t]);

  const shouldShowPrompt =
    Boolean(authToken) &&
    supported &&
    permission === "default" &&
    !dismissed;

  return {
    supported,
    permission,
    dismissed,
    requesting,
    shouldShowPrompt,
    enablePush,
    dismissPrompt,
  };
}
