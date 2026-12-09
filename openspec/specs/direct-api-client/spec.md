# Direct API Client Specification

## Purpose
Define the direct browser-to-backend HTTP client (`src/lib/apiClient.ts`) for the client-side SPA dashboard without any BFF proxy layer.

## Requirements

### Requirement: Base URL and Default Headers
`apiClient<T>(endpoint, options)` SHALL resolve requests against `import.meta.env.VITE_API_BASE_URL` and attach standard headers on every call.

#### Scenario: Missing base URL configuration
- **WHEN** `VITE_API_BASE_URL` is undefined or empty
- **THEN** `apiClient` throws a clear configuration error

#### Scenario: Standard request headers
- **WHEN** a request is dispatched
- **THEN** it includes `Accept: application/json`, `Accept-Language: i18n.language || "ar"`, and `Authorization: Bearer <token>` whenever `getToken()` returns a token

### Requirement: Body Serialization and Response Handling
`apiClient` SHALL serialize plain objects as JSON, pass `FormData` raw, and handle empty `204` responses cleanly.

#### Scenario: JSON vs FormData payload
- **WHEN** `options.body` is a plain object vs a `FormData` instance
- **THEN** plain objects are serialized with `JSON.stringify` and `Content-Type: application/json`, while `FormData` is sent raw without manually setting `Content-Type` (supporting Laravel `_method=put` updates over `POST`)

#### Scenario: 204 No Content response
- **WHEN** the backend responds with HTTP `204` or an empty body
- **THEN** `apiClient` resolves cleanly with `{}` as `T`

### Requirement: Unauthorized (401) Handling
`apiClient` SHALL clear session state and redirect on unauthorized responses unless explicitly suppressed.

#### Scenario: 401 Unauthorized response
- **WHEN** the backend returns `401` and `!options.skipAuthRedirect` and `window.location.pathname !== "/login"`
- **THEN** `apiClient` calls `removeToken()`, clears the React Query cache, and redirects to `/login`
