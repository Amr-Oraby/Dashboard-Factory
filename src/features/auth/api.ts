import { apiClient } from "@/lib/apiClient";
import type { LoginPayload, LoginResponse } from "./types";

export async function loginRequest(payload: LoginPayload): Promise<LoginResponse> {
  return apiClient<LoginResponse>("/api/login", {
    method: "POST",
    body: payload,
    skipAuthRedirect: true,
  });
}

export async function logoutRequest(): Promise<void> {
  await apiClient<void>("/api/logout", {
    method: "POST",
  });
}
