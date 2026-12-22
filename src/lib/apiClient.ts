import i18n from "@/i18n";
import { getToken, removeToken } from "@/lib/auth";

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  skipAuthRedirect?: boolean;
}

export class ApiError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(message: string, status: number, data: unknown = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

let queryClientClearer: (() => void) | null = null;

export function registerQueryClientClearer(clearer: () => void): void {
  queryClientClearer = clearer;
}

export function hasApiBaseUrl(): boolean {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  return typeof baseUrl === "string" && baseUrl.trim().length > 0;
}

function buildUrl(endpoint: string): string {
  if (/^https?:\/\//i.test(endpoint)) {
    return endpoint;
  }

  const baseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
  if (!baseUrl) {
    throw new Error(
      "Missing VITE_API_BASE_URL environment variable. Configure it in .env before calling apiClient.",
    );
  }

  const normalizedBase = baseUrl.replace(/\/+$/, "");
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${normalizedBase}${normalizedEndpoint}`;
}

function extractErrorMessage(data: unknown, fallback: string): string {
  if (typeof data === "object" && data !== null && "message" in data) {
    const message = (data as { message?: unknown }).message;
    if (typeof message === "string" && message.trim().length > 0) {
      return message;
    }
  }
  return fallback;
}

export async function apiClient<T>(
  endpoint: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { body, skipAuthRedirect = false, headers: customHeaders, ...restInit } = options;

  const url = buildUrl(endpoint);
  const headers = new Headers(customHeaders);

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  if (!headers.has("Accept-Language")) {
    headers.set("Accept-Language", i18n.language || "ar");
  }

  const token = getToken();
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let requestBody: BodyInit | undefined;
  if (body instanceof FormData) {
    headers.delete("Content-Type");
    requestBody = body;
  } else if (body !== undefined && body !== null) {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    requestBody = typeof body === "string" ? body : JSON.stringify(body);
  }

  const response = await fetch(url, {
    ...restInit,
    headers,
    body: requestBody,
  });

  if (response.status === 204 || response.status === 205) {
    return {} as T;
  }

  const rawText = await response.text();
  let parsedData: unknown = null;

  if (rawText.length > 0) {
    try {
      parsedData = JSON.parse(rawText) as unknown;
    } catch {
      parsedData = rawText;
    }
  }

  if (!response.ok) {
    if (
      response.status === 401 &&
      !skipAuthRedirect &&
      typeof window !== "undefined" &&
      window.location.pathname !== "/login"
    ) {
      removeToken();
      queryClientClearer?.();
      window.location.assign("/login");
    }

    const fallbackMessage =
      response.statusText || `Request failed with status ${response.status}`;
    throw new ApiError(
      extractErrorMessage(parsedData, fallbackMessage),
      response.status,
      parsedData,
    );
  }

  if (rawText.length === 0) {
    return {} as T;
  }

  return parsedData as T;
}
