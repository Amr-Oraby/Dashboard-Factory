# Cookie Auth Specification

## Purpose
Define client-side authentication token persistence and route-level authentication guards for the React SPA dashboard using `js-cookie`.

## Requirements

### Requirement: Cookie Token Helpers
The auth helper module (`src/lib/auth.ts`) SHALL manage the authentication token exclusively via `js-cookie` under `TOKEN_COOKIE_KEY = "token"` and SHALL NOT store auth tokens in `localStorage` or `sessionStorage`.

#### Scenario: Persisting a login token
- **WHEN** `setToken(token)` is called after successful authentication
- **THEN** the cookie `"token"` is written with `{ expires: 7, sameSite: "strict", secure: location.protocol === "https:" }`

#### Scenario: Reading and clearing the token
- **WHEN** `getToken()` or `removeToken()` is called
- **THEN** `getToken()` returns the current `"token"` cookie value or `undefined`, and `removeToken()` deletes the `"token"` cookie

### Requirement: Route Authentication Guards
`ProtectedRoute` and `GuestRoute` (`src/components/protected-route.tsx`) SHALL guard SPA routes based on `getToken()`.

#### Scenario: Unauthenticated access to protected route
- **WHEN** an unauthenticated user navigates to `/` or any route wrapped by `ProtectedRoute`
- **THEN** the router redirects immediately to `/login`

#### Scenario: Authenticated access to guest route
- **WHEN** an authenticated user navigates to `/login` wrapped by `GuestRoute`
- **THEN** the router redirects immediately to `/`
