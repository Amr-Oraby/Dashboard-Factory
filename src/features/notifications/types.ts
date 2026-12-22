export type PushPermissionState = NotificationPermission | "unsupported";

export interface PushNotificationData {
  url?: string;
  click_action?: string;
  notify_type?: string;
  type?: string;
  notify_id?: string;
  id?: string;
  title?: string;
  body?: string;
  [key: string]: string | undefined;
}

export interface PushNotificationPayload {
  notification?: {
    title?: string;
    body?: string;
    icon?: string;
  };
  data?: PushNotificationData;
}

export interface FcmTokenSyncPayload {
  new_device_token: string;
  new_device_type: "web";
  old_device_token?: string;
  old_device_type?: "web";
}
