import Cookies from "js-cookie";

export const TOKEN_COOKIE_KEY = "token";

export function getToken(): string | undefined {
  return Cookies.get(TOKEN_COOKIE_KEY);
}

export function setToken(token: string): void {
  const isHttps = typeof window !== "undefined" && window.location.protocol === "https:";
  Cookies.set(TOKEN_COOKIE_KEY, token, {
    expires: 7,
    path: "/",
    sameSite: "strict",
    secure: isHttps,
  });
}

export function removeToken(): void {
  Cookies.remove(TOKEN_COOKIE_KEY, { path: "/" });
}
