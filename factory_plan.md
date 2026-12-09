# Dashboard Factory — Lean Delivery Playbook (`factory_plan.md`)

> End-to-end delivery flow for client admin dashboards from Day 0 to production push — **zero Figma**, pure SPA, strict API ground truth.

---

## Flow Overview

```text
Step 0 (Base Repo — Built Once):
  react-dashboard-starter (Vite SPA + CRUD Kit + RBAC + quota-guard + postman-api-audit + OpenSpec)

Step 1 (Day 0 — Ground Truth, 1 Pass on Neon Medium):
  Run postman-api-audit -> docs/api-audit/ (README.md + endpoints/<folder>.md + api-types.ts)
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

---

## Step-by-Step Execution

### Step 0 — Base Repo Setup (Once per New Client Project)
1. Clone/initialize from `react-dashboard-starter` and copy `.env.example` to `.env` with `VITE_API_BASE_URL=<client_api_url>`.
2. Install dependencies (`npm install`) and confirm baseline passes `npm run typecheck && npm run lint && npm run build`.
3. Ensure `.ai/checkpoint.json` and `.ai/progress.log` are clean.

### Step 1 — Day 0: API Ground Truth (`Neon Medium`)
1. Run the `postman-api-audit` skill against the client's Postman collection and live API environment.
2. Verify outputs exist under `docs/api-audit/`:
   - `docs/api-audit/README.md` (auth flow, base URL, response envelope, pagination meta, quirks)
   - `docs/api-audit/endpoints/<domain>.md` (per-domain verified request/response JSON)
   - `docs/api-audit/api-types.ts` (extracted TypeScript shapes)
3. **Detach Postman MCP immediately** after the audit finishes to preserve context and rate limits.
4. **Zero-Figma Brand Accent:** If the client specifies a brand color, update only `--primary` (and `--primary-foreground` if needed) in `src/index.css`. Keep all neutral light-mode tokens intact.

### Step 2 — Day 0: Master Plan & Shared-File Freeze (`Neon Medium`)
1. Author `docs/MASTER_PLAN.md` containing:
   - **Sidebar Map:** Groupings, route paths, `lucide-react` icons, and exact permission keys.
   - **RBAC Permission Map:** Exact permission strings per module (`index-*`, `show-*`, `create-*`, `update-*`, `delete-*`, `toggle-*`).
   - **Ordered CRUD Module List:** Modules grouped into independent feature slices (`clients`, `listings`, `categories`, `roles`, `supervisors`, `settings`, `notifications`, etc.).
   - **API Quirks:** Pagination parameter names, single-item endpoint singular/plural differences, `_method=put` requirements, `mode="hash"` vs `mode="file"` media endpoints, and `ar`/`en` nested object shapes.
2. **Freeze & Commit Shared Files** before launching parallel agents:
   - `src/App.tsx` — declare all module routes wrapped in `<ProtectedRoute>` and `<DashboardLayout>`.
   - `src/components/layout/Sidebar.tsx` — add all navigation items with `permission` guards and translation keys.
   - `src/i18n/index.ts` — register every module namespace (`"clients"`, `"listings"`, etc.) and create stub `src/messages/{ar,en}/<feature>.json` files (`{}`).
   - Commit the freeze (`chore: master plan and frozen shared routes/i18n`).

### Step 3 — Day 1+: Parallel CRUD Assembly (`Neon Medium` Orchestrator + `Hydrogen Medium` Workers)
1. See `docs/agent-rules/orchestrator-workflow.md` for brief structure and model routing.
2. Dispatch **one fresh `Hydrogen Medium` subagent per module** in isolated worktrees or disjoint feature paths (`src/features/<name>/`, `src/pages/<name>/`, `src/messages/{ar,en}/<name>.json`).
3. Run a **Quick Review (`Hydrogen Medium`)** after each wave:
   - Every `t("key")` exists in both `ar` and `en` JSON files.
   - Zero `any`, zero `React.FC`, zero `z.coerce`/`.transform()`/`.default()`.
   - `PermissionGuard` covers page, create button, and `TableActionMenu` items.
   - All mutations trigger `@/lib/toast` + `queryClient.invalidateQueries`.
   - `getRowIndex(...)` used for `#` column (never raw DB `id`).

### Step 4 — Fast Verification Gate
Run the full verification suite after integrating module work:
```powershell
npm run typecheck; if ($LASTEXITCODE -eq 0) { npm run lint }; if ($LASTEXITCODE -eq 0) { npm run build }; if ($LASTEXITCODE -eq 0) { npm run test:e2e }
```
Record pass/fail output in `.ai/test-results.log` and update `.ai/progress.log`.

### Step 5 — Merge & Push
1. Merge verified feature branches/worktrees into main.
2. Run a final smoke check (`npm run typecheck && npm run lint && npm run build`).
3. Push to GitHub when clean.
