# API Integration & Cookie Authentication

> Read this before touching `src/lib/auth.ts`, `src/lib/apiClient.ts`, or creating `types.ts`, `api.ts`, and `hooks.ts` inside a feature.

---

## 1. Cookie Auth (`src/lib/auth.ts`)

- Single cookie key: `TOKEN_COOKIE_KEY = "token"` managed via `js-cookie`.
- Cookie flags: `{ expires: 7, sameSite: "strict", secure: location.protocol === "https:" }`.
- Always use the exported helpers: `getToken()`, `setToken(token)`, and `removeToken()`.
- **Never** store tokens in `localStorage` or `sessionStorage`.
- **Never** import or access `Cookies` directly inside feature modules (`src/features/*`) or pages.

---

## 2. Direct `apiClient` (`src/lib/apiClient.ts`)

All API calls go directly from the browser to `import.meta.env.VITE_API_BASE_URL` (pure SPA — no BFF proxy routes).

What `apiClient<T>(endpoint, options)` handles automatically:
1. Attaches `Accept: application/json` and `Accept-Language` (from `i18n.language || "ar"`).
2. Attaches `Authorization: Bearer <token>` when `getToken()` returns a value.
3. **JSON vs `FormData`:**
   - Plain object `body` -> serialized with `JSON.stringify(body)` and `Content-Type: application/json`.
   - `FormData` `body` -> passed raw **without** setting `Content-Type` so the browser generates the multipart boundary.
4. **Empty / `204` Responses:** Safely returns `{}` cast as `T` on `204 No Content` or empty response text.
5. **Global `401` Handling:** Unless `skipAuthRedirect: true` is passed (e.g., on the login mutation) or the user is already on `/login`, a `401` response calls `removeToken()`, clears the `QueryClient` cache, and redirects to `/login`.
6. **Errors:** Throws `ApiError` (`status`, `data`, `message`) on non-2xx responses.

---

## 3. Laravel Backend Conventions

Verify which convention each endpoint uses in `docs/api-audit/`:

1. **Multipart Updates (`_method=put`):**
   PHP/Laravel does not parse `multipart/form-data` on HTTP `PUT`. Always send updates using `FormData` via `POST` with the method override:
   ```ts
   const formData = new FormData();
   formData.append("_method", "put");
   // append fields & optional file...
   return apiClient<ItemResponse>(`/api/admin/items/${id}`, {
     method: "POST",
     body: formData,
   });
   ```
2. **Two-Step Media Hash Upload vs. Direct File Upload:**
   - **Hash mode:** Upload file first (`POST /api/media/upload` with `FormData` containing `file`) -> backend returns `{ data: { hash: "..." } }` (verify exact key in `docs/api-audit/`) -> pass `hash` string in your create/update payload.
   - **Direct file mode:** Append `File` directly onto `FormData` in the create/update request.

---

## 4. Feature Integration Order

Always implement a feature's data layer in this exact order, strictly matching `docs/api-audit/endpoints/<domain>.md`:

1. **`types.ts`**
   - Define request payloads, single item, and paginated response types.
   - Mark optional/nullable backend fields explicitly as `| null` (e.g., `avatar: string | null`).
   - Include nested localized objects (`ar: { name: string }; en: { name: string }`) or `translations` exactly as returned by the API.
   - Reuse `PaginationMeta` from `@/components/crud/DataTable` for paginated lists.
2. **`api.ts`**
   - Pure async functions wrapping `apiClient<T>(...)`.
   - Build query strings with `URLSearchParams` (skip empty/undefined values).
3. **`hooks.ts`**
   - Export React Query v5 `useQuery` and `useMutation` hooks.
   - Include every active filter/search/page parameter in `queryKey` (e.g., `["listings", params]`).
   - On every mutation `onSuccess`: invalidate relevant queries (`queryClient.invalidateQueries({ queryKey: ["listings"] })`, and `["listing", id]` on updates) and trigger `@/lib/toast` (`toast.create`, `toast.success`, `toast.delete`).
   - On mutation `onError`: call `toast.error(error.message)` (or translated fallback).
4. **`components/` & `src/pages/[name]/`**
   - Consume hooks; never call `apiClient` directly inside UI components.
