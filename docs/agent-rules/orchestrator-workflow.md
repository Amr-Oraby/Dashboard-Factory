# Orchestrator Workflow & Subagent Delegation

> Read this when acting as Orchestrator or reviewing parallel module deliveries.

---

## 1. Freeze Shared Files Before Parallel Waves

Before fanning out parallel CRUD subagents, complete and commit these shared files on `Neon Medium`:

1. `docs/MASTER_PLAN.md` (Sidebar map, RBAC permission strings, module list, API quirks).
2. `src/App.tsx` (all module routes wrapped in `<ProtectedRoute>` + `<DashboardLayout>`).
3. `src/components/layout/Sidebar.tsx` (all nav links + `permission` keys).
4. `src/i18n/index.ts` (all feature namespaces registered) + empty `{}` files in `src/messages/ar/<feature>.json` and `src/messages/en/<feature>.json`.
5. `src/index.css` (`--primary` / `--primary-foreground` client brand accent, if requested).

Once frozen, **no CRUD subagent edits shared files**.

---

## 2. Two-Model Routing Rule (No Pro Tier)

| Tier | Responsibilities |
| :--- | :--- |
| **`Neon Medium`** | Day-0 `postman-api-audit` -> `docs/api-audit/`, authoring `docs/MASTER_PLAN.md`, freezing shared files, Orchestrator coordination, and complex auth/RBAC/multi-step workflows. |
| **`Hydrogen Medium`** | Every standard CRUD module (`types.ts`, `api.ts`, `hooks.ts`, `schemas.ts`, `DataTable` index page, filters, create modal, update page, show page, `ar`/`en` translations) and quick diff/compliance reviews. |

---

## 3. Subagent Brief Template

Keep every CRUD subagent brief focused and self-contained:

- **Read Scope (<= 3 files):**
  1. `AGENTS.md`
  2. 1–2 relevant `docs/agent-rules/*.md` guides
  3. **Only** that feature's `docs/api-audit/endpoints/<domain>.md`
  *(Include the feature's exact route paths, permission strings, and API quirks from `docs/MASTER_PLAN.md` inline in the prompt.)*
- **Disjoint Write Scope:**
  - `src/features/<name>/*`
  - `src/pages/<name>/*`
  - `src/messages/ar/<name>.json` and `src/messages/en/<name>.json`
  *(Explicitly forbid editing `src/App.tsx`, `src/components/layout/Sidebar.tsx`, `src/i18n/index.ts`, or `src/index.css`.)*
- **Done Criteria:**
  - `npm run typecheck && npm run lint` pass with 0 errors.
  - All `t("key")` keys exist in both `ar` and `en`.
  - All 4 `PermissionGuard` layers (page, create element, row actions, sidebar key alignment) are wired.
  - Return a concise summary of created/updated files and verification results.

---

## 4. Quick Diff Review Checklist (`Hydrogen Medium`)

Run after each wave before merging:
- [ ] **i18n Parity:** Every `t(...)` key in feature/page components exists in both `ar/<name>.json` and `en/<name>.json`.
- [ ] **Type & Form Safety:** Zero `any`, zero `React.FC`, zero `z.coerce` / `.transform()` / `.default()` in `schemas.ts`.
- [ ] **CRUD Kit Compliance:** `getRowIndex` used for `#`, `UrlSearch`/`UrlFilter` wired to `useSearchParams()` and `queryKey`, `DeleteConfirmDialog` guards deletes, `StatusToggle` handles inline toggles.
- [ ] **Permissions & Feedback:** `PermissionGuard` on page + create element + `TableActionMenu` items; `@/lib/toast` + `invalidateQueries` on every mutation.
- [ ] **RTL & Theme:** Only logical Tailwind classes (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) and semantic color tokens; no placeholder text.
