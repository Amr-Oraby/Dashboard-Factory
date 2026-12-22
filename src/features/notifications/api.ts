import { apiClient, hasApiBaseUrl } from "@/lib/apiClient";
import type { FcmTokenSyncPayload } from "./types";

export async function syncFcmTokenRequest(
  payload: FcmTokenSyncPayload
): Promise<void> {
  if (!hasApiBaseUrl()) {
    return;
  }

  await apiClient<void>("/api/fcm-token", {
    method: "POST",
    body: payload,
  });
}
