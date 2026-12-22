---
name: crud-module-scaffold
description: Step-by-step recipe for scaffolding a new CRUD module in Dashboard-Factory v2 directly from docs/api-audit/endpoints/<domain>.md with strict typing, separate List vs Detail payload checks, RBAC guards, i18n parity, and verification.
---

# CRUD Module Scaffold

Use this skill whenever adding a new domain CRUD module to Dashboard-Factory v2. Always derive types, endpoints, and payloads from `docs/api-audit/endpoints/<domain>.md` — **never guess backend shapes**.

---

## 1. Prerequisites (Read First)

Before creating files, read:
- `docs/api-audit/endpoints/<domain>.md` for exact HTTP methods, paths, query params, enums, and JSON responses.
- `docs/MASTER_PLAN.md` (if present) for exact sidebar placement and permission strings.
- `docs/agent-rules/crud-tables-and-filters.md` and `docs/agent-rules/api-and-auth.md` as needed.

### Mandatory List vs. Detail Payload Check
Backend APIs frequently return **different shapes** for index (`list`) and detail (`show`) endpoints. Explicitly compare both in `docs/api-audit/endpoints/<domain>.md` before writing `types.ts`:
- **Localized fields:** Index endpoints often return flat strings (e.g., `title`, `body` in the active locale), while `show` endpoints return nested objects (e.g., `content: { ar, en }` or `title: { ar, en }`).
- **Relations & media:** Index endpoints often omit nested arrays, galleries, or full audit metadata that `show` returns.
- **Model them separately** when they differ (e.g., `EntityListItem` vs. `EntityDetail`) instead of using unsafe optional hacks or `any`.

---

## 2. Exact File Tree

Replace `<name>` with the kebab-case domain name (e.g., `auctions`, `banners`, `users`):

```text
src/
├── features/<name>/
│   ├── types.ts          # API response/request types (List vs Detail split if needed)
│   ├── api.ts            # apiClient calls (no business logic, strict return types)
│   ├── hooks.ts          # React Query v5 queries & mutations + invalidation + toast
│   ├── schemas.ts        # Zod schemas for create/update forms (when feature has forms)
│   └── components/       # Columns, filters, create/edit modals, detail sections
├── pages/<name>/
│   ├── ListPage.tsx      # PageHeader + optional KpiStatCard strip + filter bar + DataTable
│   └── ShowPage.tsx      # PageHeader + DetailInfoTile grid + ShowPageSkeleton (when needed)
└── messages/
    ├── ar/<name>.json    # Arabic translations (registered in src/i18n/index.ts)
    └── en/<name>.json    # English translations (100% key parity with ar)
```

> **Show page decision:** Create `ShowPage.tsx` (`/feature/show/:id`) whenever the entity has >6 fields, media, nested relations, or diffs. Otherwise keep quick view/edit inside a modal.

---

## 3. Implementation Rules

### Types, API & Hooks
- **Strict TypeScript:** Zero `any`, zero `React.FC`. Always use named functional component exports (`export function Foo()`).
- **Queries & Mutations (`hooks.ts`):**
  - Scope query keys consistently (e.g., `["<name>", "list", params]`, `["<name>", "detail", id]`).
  - On every mutation success, call `queryClient.invalidateQueries({ queryKey: ["<name>"] })` and fire the appropriate `@/lib/toast` notification (`toast.create`, `toast.success`, `toast.delete`, `toast.error`, `toast.info`).
  - Handle loading, error, and empty states in every query-driven component.

### Table & Filter Conventions (`ListPage.tsx`)
- Open with `PageHeader` (`@/components/layout/PageHeader`).
- Use `getRowIndex` for the `#` column so row numbering continues properly across paginated pages.
- Keep the filter bar single-line: **max 4 core filters** + `UrlSearch` + inline `ClearFiltersButton` (put `DateRangePresetBar` above if date presets are needed).
- Use `TableActionMenu` for row actions and `DeleteConfirmDialog` for destructive actions.
- Use `StatusToggle` for boolean active/inactive endpoints.
- Follow `dashboard-design-system` rules: no stacked cells, truncate long text with `title`, `—` for nulls, inline `<span dir="ltr">` for LTR values.

### RBAC & Routing
- Wrap routes, create/edit buttons, and destructive menu items with `PermissionGuard` using the exact permission strings from `docs/MASTER_PLAN.md` / backend API.
- Register the route(s) in the app router and add the sidebar entry with the matching permission check.
- Register the new i18n namespace `<name>` in `src/i18n/index.ts` **before** fanning out parallel work, and keep `ar/<name>.json` and `en/<name>.json` at 100% key parity.

### Forms & Validation (`schemas.ts`)
- Use `react-hook-form` + `zod` (`@hookform/resolvers/zod`).
- Use `BilingualFields` for AR/EN localized inputs and `MediaUploadField` for image/file uploads.
- For Laravel multipart `PUT` updates, follow `docs/agent-rules/api-and-auth.md` (`_method=put` via `POST` `FormData`).

---

## 4. Verification Gate

Run on Windows PowerShell 5.1 before finishing:

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

All commands must exit with 0 errors.

---

## Scaffold Checklist

- [ ] Verified List vs. Detail response shapes separately in `docs/api-audit/endpoints/<domain>.md`.
- [ ] All files placed in the exact `src/features/<name>/`, `src/pages/<name>/`, and `src/messages/{ar,en}/` tree.
- [ ] Namespace registered in `src/i18n/index.ts` with 100% AR/EN key parity.
- [ ] `PermissionGuard` applied to route, create/edit actions, and delete/toggle actions.
- [ ] `#` column uses `getRowIndex`.
- [ ] Every mutation calls `@/lib/toast` and invalidates the feature's query key.
- [ ] Zero `any`, zero `React.FC`, named exports only.
- [ ] `typecheck`, `lint`, and `build` pass with 0 errors.
