# Target Dashboard Rules & Playbook Specification (`RULES_SPEC.md`)

> **Used by:** Wave 2 Agent `2C` when generating `AGENTS.md`, `factory_plan.md`, and `docs/agent-rules/*.md` inside `react-dashboard-starter`.

---

## 1. Root `AGENTS.md` (Target: <= 100 lines)

Must be short, scannable, and act as a **read-on-demand router** so downstream subagents never load all rules upfront:

1. **Read-On-Demand Index Table:**
   | Task | File to Read |
   | :--- | :--- |
   | Auth (`js-cookie`), `apiClient`, Laravel `_method=put`, media hash upload, React Query hooks | `docs/agent-rules/api-and-auth.md` |
   | Data tables, pagination, `UrlFilter`, `UrlSearch`, `TableActionMenu`, delete/toggle actions | `docs/agent-rules/crud-tables-and-filters.md` |
   | Create modals, Update pages, `react-hook-form`, `zod`, `FormData` / `MediaUploadField` | `docs/agent-rules/forms-and-validation.md` |
   | Entity detail / Show pages (`/feature/show/:id`) | `docs/agent-rules/show-pages.md` |
   | Role permissions (`PermissionGuard`), Sidebar links, UI primitives & RTL rules | `docs/agent-rules/permissions-and-ui.md` |
   | Orchestrator delegation, subagent briefs, 2-model routing, quick task review | `docs/agent-rules/orchestrator-workflow.md` |
   | Backend endpoints & live JSON schemas (per client project) | `docs/api-audit/` |
   | Client master plan & permissions/sidebar map (per client project) | `docs/MASTER_PLAN.md` |

2. **Universal Core Rules:**
   - **Client-Side SPA Only:** No SSR, no BFF, no `async` page components, no awaited `params`. Use `useParams()` and `useSearchParams()` from `react-router-dom`.
   - **Simplicity First:** Straightforward, readable code. Functional components only (`export function Foo()`), never `React.FC`, never `any`.
   - **Never Guess Backend Shapes:** Always verify exact endpoints, payloads, and JSON response shapes from `docs/api-audit/` before writing `types.ts` or `api.ts`.
   - **Feature Folder Structure (`src/features/[name]/`):** `components/`, `api.ts`, `hooks.ts`, `types.ts`, and `schemas.ts` (when the feature has a form).
   - **Split i18n Namespaces (`react-i18next`):** Translations live in `src/messages/{ar,en}/{feature}.json`. Register new namespaces in `src/i18n/index.ts` before fanning out parallel agents. Always add every `t("key")` to **both** `ar` and `en`.
   - **Feedback & States:** Use `@/lib/toast` (`toast.create`, `toast.delete`, `toast.success`, `toast.error`, `toast.info`) on every mutation; handle loading, error, and empty states in every query-driven component.
   - **Verification Gate:** Run `npm run typecheck`, `npm run lint`, and `npm run build` with 0 errors before committing.

---

## 2. Read-On-Demand Guides (`docs/agent-rules/*.md`)

### A. `docs/agent-rules/api-and-auth.md`
- **Cookie Auth (`src/lib/auth.ts`):** Single key `token` via `js-cookie` (`sameSite: "strict"`, `secure` on HTTPS). Never store tokens in `localStorage`/`sessionStorage`; never access `Cookies` directly in features.
- **`apiClient` (`src/lib/apiClient.ts`):** Direct calls to `VITE_API_BASE_URL`, attaches `Authorization: Bearer <token>` and `Accept-Language`, omits `Content-Type` on `FormData`, handles `204`/empty bodies, clears cookie + QueryClient + redirects to `/login` on `401`.
- **Laravel Conventions:** Support `POST` + `formData.append("_method", "put")` for updates, and two-step media uploads (`POST /api/media/upload` -> `hash` string) alongside direct `FormData` file uploads.
- **Integration Order:** `types.ts` (nullable `| null` for optional fields, include `ar`/`en` nested objects when returned) -> `api.ts` -> `hooks.ts` (`useQuery` / `useMutation` + `toast` + `invalidateQueries`) -> `components/`.

### B. `docs/agent-rules/crud-tables-and-filters.md`
- **Data Table (`DataTable`):** Reuse `@/components/crud/DataTable`. Never render raw DB `id` as the `#` column — always use `getRowIndex(page, data?.meta?.per_page ?? 10, row.index)`.
- **URL Filters & Search:** Read filter/search/page from `useSearchParams()`. Include every param in the React Query `queryKey` and build API query strings with `URLSearchParams`. Render `<UrlFilter>` and `<UrlSearch>` in `DataTable`'s `topContent`.
- **Row Actions & Delete:** Use `<TableActionMenu>` for Details, Edit, and Delete with `permission` props. Guard Delete with `<DeleteConfirmDialog>` (`AlertDialog`) and only call `useDelete[Feature]` on confirmation.
- **Inline Toggles:** Use `<StatusToggle>` for `PATCH .../toggle-active`, `toggle-ban`, `toggle-status`, `toggle-feature` with `toast` feedback + query invalidation.
- **Cleanup:** Remove any placeholder badges/text before completing a page.

### C. `docs/agent-rules/forms-and-validation.md`
- **Strict Zod + `react-hook-form` Rules:**
  1. **NO `z.coerce`** — accept `z.union([z.string(), z.number()])` with `.refine()`, cast explicitly in `onSubmit`.
  2. **NO `.transform()`** in form schemas.
  3. **NO `.default()`** in form schemas — set defaults only in `useForm({ defaultValues })`.
  4. Cast `handleSubmit((data) => onSubmit(data as unknown as FormValues))` when needed.
  5. Export `type FormValues = z.infer<typeof schema>`.
- **Create vs. Update:**
  - **Create:** Modal (`Create[Feature]Modal.tsx` using standard Shadcn `Dialog` with `asChild`) or page; responsive `md:grid-cols-2` grid; `<BilingualFields>` for `ar[...]` / `en[...]` fields; `<MediaUploadField>` with preview & remove.
  - **Update (`/feature/update/:id`):** Fetch via `use[Feature](id)`, populate with `useEffect` + `reset(...)`, make file inputs optional (`z.any().optional()`), invalidate **both** list `["features"]` and single `["feature", id]` queries on success.

### D. `docs/agent-rules/show-pages.md`
- Route `/[feature]/show/:id`, read `const { id } = useParams()`.
- Verify exact single-item endpoint path (singular vs. plural) and exact response shape in `types.ts` (including `ar`/`en` keys if present).
- UI layout: compact header (avatar/icon, title, ID, status `Badge`), responsive `grid-cols-1 md:grid-cols-2` detail cards (`Card`, `CardContent`, `lucide-react` icons), centered `Loader2` loading state, and translated Not Found / error state.

### E. `docs/agent-rules/permissions-and-ui.md`
- **RBAC Guarding (`PermissionGuard`):**
  1. **Pages:** Wrap full page return in `<PermissionGuard permission="index-[feature]">` (in addition to `ProtectedRoute`).
  2. **Elements (Create buttons, etc.):** `<PermissionGuard permission="create-[feature]" type="element">`.
  3. **Table Actions:** Pass `permission: "update-[feature]"` / `"delete-[feature]"` on each `TableActionMenu` item.
  4. **Sidebar Links:** Guard nav items in `Sidebar.tsx` via `permission` property / `<PermissionGuard type="element">`.
- **Standard UI & RTL Rules:**
  - Pure Shadcn/Radix primitives (`DialogTrigger asChild`, `Switch onCheckedChange`) — **zero** legacy `@base-ui` or custom `Switch` quirks.
  - Logical RTL/LTR classes (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) and semantic Tailwind v4 tokens only (no hardcoded hex).

### F. `docs/agent-rules/orchestrator-workflow.md`
- **Freeze Shared Files Before Parallel Waves:** Merge `src/App.tsx` routes, `src/components/layout/Sidebar.tsx` nav items, `src/i18n/index.ts` namespace registrations + empty `src/messages/{ar,en}/<feature>.json` files, and `src/index.css` primary color token before fanning out subagents.
- **2-Model Rule:** `Neon Medium` for Day-0 API audit docs, Master Plan, Orchestrator, and complex permissions/workflows; `Hydrogen Medium` for every standard CRUD module, form, table, show page, translation file, and quick diff review (no Pro tier).
- **Subagent Brief Template:** <= 3 files to read (`AGENTS.md`, 1–2 relevant `docs/agent-rules/*.md`, and ONLY that feature's `docs/api-audit/endpoints/<domain>.md`), disjoint write paths (`src/features/<name>/`, `src/pages/<name>/`, `src/messages/{ar,en}/<name>.json`), and `npm run typecheck && npm run lint` done criteria.

---

## 3. Target `factory_plan.md` — Lean Client Dashboard Delivery Flow (Zero Figma)

```text
Step 0 (Base Repo — Built Once):
  react-dashboard-starter (Vite SPA + CRUD Kit + RBAC + quota-guard + postman-api-audit + OpenSpec)

Step 1 (Day 0 — Ground Truth, 1 Pass on Neon Medium):
  Run postman-api-audit -> docs/api-audit/ (README + per-domain endpoints/<folder>.md + api-types.ts)
  Detach Postman MCP immediately after.
  Swap --primary token in src/index.css if client has a brand color (30 seconds, zero Figma).

Step 2 (Day 0 — Master Plan & Freeze Shared Files, 1 Pass on Neon Medium):
  Write docs/MASTER_PLAN.md: Sidebar map, RBAC permission map, ordered CRUD module list, and API quirks.
  Freeze & commit shared files: routes in src/App.tsx, Sidebar items, and all split i18n namespaces.

Step 3 (Day 1+ — Parallel CRUD Assembly):
  Orchestrator (Neon Medium) dispatches 1 fresh Hydrogen Medium subagent per CRUD module
  (e.g., clients, listings, categories, roles, supervisors, settings, notifications).
  Quick Review (Hydrogen Medium): verify AR/EN keys, no any/React.FC, PermissionGuard coverage, toast + invalidation.

Step 4 (Fast Verification Gate):
  npm run typecheck && npm run lint && npm run build && npm run test:e2e -> log to .ai/test-results.log.

Step 5 (Merge & Push):
  Merge feature branches/worktrees -> final smoke check -> push to GitHub.
```
