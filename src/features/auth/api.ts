import { apiClient, hasApiBaseUrl } from "@/lib/apiClient";
import type { LoginPayload, LoginResponse } from "./types";

export const MOCK_CREDENTIALS: LoginPayload = {
  email: "admin@example.com",
  password: "password123",
};

export async function loginRequest(payload: LoginPayload): Promise<LoginResponse> {
  if (!hasApiBaseUrl()) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return {
      token: "mock-demo-token",
      user: {
        id: 1,
        name: "Demo Admin",
        email: payload.email,
        role: "admin",
        avatar: null,
        permissions: ["*"],
      },
    };
  }

  return apiClient<LoginResponse>("/api/login", {
    method: "POST",
    body: payload,
    skipAuthRedirect: true,
  });
}

export async function logoutRequest(): Promise<void> {
  if (!hasApiBaseUrl()) {
    return;
  }

  await apiClient<void>("/api/logout", {
    method: "POST",
  });
}
