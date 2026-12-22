# Orchestrator Workflow & Subagent Delegation

> Read this when acting as Orchestrator or reviewing parallel module deliveries.

---

## 1. Freeze Shared Files Before Parallel Waves

Before fanning out parallel CRUD subagents, complete and commit these shared files on `Gemini Neon (Medium)`:

1. `docs/MASTER_PLAN.md` (Sidebar map, RBAC permission strings, module list, API quirks).
2. `src/App.tsx` (all module routes wrapped in `<ProtectedRoute>` + `<DashboardLayout>`).
3. `src/components/layout/Sidebar.tsx` (all nav links + `permission` keys).
4. `src/i18n/index.ts` (all feature namespaces registered) + empty `{}` files in `src/messages/ar/<feature>.json` and `src/messages/en/<feature>.json`.
5. `src/index.css` (client brand tokens exported from `/appearance` via `brand-bootstrap`).

Once frozen, **no CRUD worker edits shared files**.

---

## 2. Two-Model Routing Rule (No Pro Tier)

| Tier | Responsibilities |
| :--- | :--- |
| **`Gemini Neon (Medium)` (Orchestrator)** | Day-0 `postman-api-audit` -> `docs/api-audit/`, Day-0 branding via `/appearance` + `brand-bootstrap`, authoring `docs/MASTER_PLAN.md`, freezing shared files, wave coordination, and complex auth/RBAC/multi-step workflows. |
| **`Gemini Helium (Medium)` (Parallel Workers)** | Every standard CRUD module (`types.ts`, `api.ts`, `hooks.ts`, `schemas.ts`, `DataTable` index page, single-line filters, create modal, update page, bento show page, `ar`/`en` translations) and quick wave compliance reviews. |

---

## 3. Wave-Level Disjoint File Ownership

Group parallel workers into waves where **no two workers in the same wave touch the same file**:

- Assign each worker an explicit, disjoint list of paths (e.g., `src/features/<name>/*`, `src/pages/<name>/*`, `src/messages/{ar,en}/<name>.json`).
- Shared files (`src/App.tsx`, `src/components/layout/Sidebar.tsx`, `src/i18n/index.ts`, `src/index.css`, `docs/*`) belong either to the Orchestrator freeze step or to a single designated worker in that wave — never to multiple concurrent workers.
- Never let a parallel worker modify files outside its brief; if a shared helper or token is missing, it should report it back to the Orchestrator.

---

## 4. Subagent Brief Template

Keep every CRUD worker brief focused and self-contained:

- **Read Scope (<= 3 files):**
  1. `AGENTS.md`
  2. 1–2 relevant `docs/agent-rules/*.md` guides (or invoke `crud-module-scaffold` skill)
  3. **Only** that feature's `docs/api-audit/endpoints/<domain>.md`
  *(Include the feature's exact route paths, permission strings, and API quirks from `docs/MASTER_PLAN.md` inline in the prompt.)*
- **Disjoint Write Scope:**
  - `src/features/<name>/*`
  - `src/pages/<name>/*`
  - `src/messages/ar/<name>.json` and `src/messages/en/<name>.json`
  *(Explicitly forbid editing `src/App.tsx`, `src/components/layout/Sidebar.tsx`, `src/i18n/index.ts`, or `src/index.css`.)*
- **Done Criteria:**
  - `npm.cmd run typecheck` and `npm.cmd run lint` pass with 0 errors (use `npm.cmd` on Windows PowerShell 5.1).
  - All `t("key")` keys exist in both `ar` and `en`.
  - All 4 `PermissionGuard` layers (page, create element, row actions, sidebar key alignment) are wired.
  - Return a concise summary of created/updated files and verification results.

---

## 5. Quick Diff Review Checklist (`Gemini Helium (Medium)`)

Run after each wave before merging:
- [ ] **i18n AR/EN Parity:** Every `t(...)` key in feature/page components exists in both `ar/<name>.json` and `en/<name>.json`.
- [ ] **Type & Form Safety:** Zero `any`, zero `React.FC`, zero `z.coerce` / `.transform()` / `.default()` in `schemas.ts`.
- [ ] **CRUD Kit & Table Density:** `getRowIndex` used for `#`, `—` for null cells, truncated long text with `title` tooltip, single-line filter bar (max 4 filters + `UrlSearch` + `ClearFiltersButton`, no `ActiveFiltersBar` chips), `DeleteConfirmDialog` guards deletes, `StatusToggle` handles inline toggles.
- [ ] **Permissions & Feedback:** `PermissionGuard` on page + create element + `TableActionMenu` items; `@/lib/toast` + `invalidateQueries` on every mutation.
- [ ] **RTL Inline Spans:** Only logical Tailwind classes (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`); `dir="ltr"` placed only on inline `<span>` elements (never `<p>`, `<dd>`, `<div>`, `<td>`).
- [ ] **Semantic Colors Only:** Strictly `primary`, `brand-accent`, `accent`, `muted`, `card`, `border`, `success`, `warning`, `info`, `destructive` — zero random rainbow Tailwind colors or hardcoded hex values.
- [ ] **Responsive Overflow:** No horizontal overflow, clipped dropdowns, or broken grids across `390×844`, `768×1024`, and `1440×900` in both AR and EN (`responsive-rtl-audit`).
