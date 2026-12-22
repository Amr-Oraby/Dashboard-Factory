# Dashboard Factory — Lean Delivery Playbook (`factory_plan.md`)

> End-to-end delivery flow for client admin dashboards from Day 0 to production push — **zero Figma**, pure SPA, strict API ground truth.

---

## Flow Overview

```text
Step 0 (Base Repo — Built Once):
  react-dashboard-starter (Vite SPA + CRUD Kit + RBAC + quota-guard + postman-api-audit + OpenSpec)

Step 1 (Day 0 — Ground Truth & Branding, 1 Pass on Gemini Neon Medium):
  Run postman-api-audit -> docs/api-audit/ (README.md + endpoints/<folder>.md + api-types.ts)
  Detach Postman MCP immediately after.
  Configure client brand tokens via Appearance Studio (/appearance -> Export CSS Tokens) + `brand-bootstrap` skill.

Step 2 (Day 0 — Master Plan & Freeze Shared Files, 1 Pass on Gemini Neon Medium):
  Write docs/MASTER_PLAN.md: Sidebar map, RBAC permission map, ordered CRUD module list, and API quirks.
  Freeze & commit shared files: routes in src/App.tsx, Sidebar items, and all split i18n namespaces.

Step 3 (Day 1+ — Parallel CRUD Assembly):
  Orchestrator (`Gemini Neon (Medium)`) dispatches 1 fresh `Gemini Helium (Medium)` worker per CRUD module
  (using `crud-module-scaffold` skill; e.g., clients, listings, categories, roles, supervisors, settings, notifications).
  Quick Review (`Gemini Helium (Medium)`): verify AR/EN keys, no any/React.FC, PermissionGuard coverage, RTL inline spans, semantic colors, toast + invalidation.

Step 4 (Fast Verification Gate):
  npm run typecheck && npm run lint && npm run build && npm run test:e2e -> log to .ai/test-results.log.
  (On Windows PowerShell 5.1, use `npm.cmd`.)

Step 4.5 (Visual, Responsive & RTL Polish Gate):
  Run `responsive-rtl-audit` across `390×844`, `768×1024`, and `1440×900` in both AR (`rtl`) and EN (`ltr`).

Step 5 (Merge & Push):
  Merge feature branches/worktrees -> final smoke check -> push to GitHub.
```

---

## Step-by-Step Execution

### Step 0 — Base Repo Setup (Once per New Client Project)
1. Clone/initialize from `react-dashboard-starter` and copy `.env.example` to `.env` with `VITE_API_BASE_URL=<client_api_url>`.
2. Install dependencies (`npm install`; use `npm.cmd install` on Windows PowerShell 5.1) and confirm baseline passes `typecheck`, `lint`, and `build`.
3. Ensure `.ai/checkpoint.json` and `.ai/progress.log` are clean.

### Step 1 — Day 0: API Ground Truth & Brand Bootstrap (`Gemini Neon (Medium)`)
1. Run the `postman-api-audit` skill against the client's Postman collection and live API environment.
2. Verify outputs exist under `docs/api-audit/`:
   - `docs/api-audit/README.md` (auth flow, base URL, response envelope, pagination meta, quirks)
   - `docs/api-audit/endpoints/<domain>.md` (per-domain verified request/response JSON)
   - `docs/api-audit/api-types.ts` (extracted TypeScript shapes)
3. **Detach Postman MCP immediately** after the audit finishes to preserve context and rate limits.
4. **Client Brand Bootstrap (`/appearance` + `brand-bootstrap`):**
   - Open the built-in **Appearance Studio** at `/appearance`, tune the client's brand colors, radius, and surface contrast live, then use **Export CSS Tokens**.
   - Run the `brand-bootstrap` skill to paste the exported semantic tokens (`--primary`, `--brand-accent`, `--accent`, etc.) into `src/index.css` so light/dark and RTL/LTR themes stay consistent with zero Figma overhead.

### Step 2 — Day 0: Master Plan & Shared-File Freeze (`Gemini Neon (Medium)`)
1. Author `docs/MASTER_PLAN.md` containing:
   - **Sidebar Map:** Groupings, route paths, `lucide-react` icons, and exact permission keys.
   - **RBAC Permission Map:** Exact permission strings per module (`index-*`, `show-*`, `create-*`, `update-*`, `delete-*`, `toggle-*`).
   - **Ordered CRUD Module List:** Modules grouped into independent feature slices (`clients`, `listings`, `categories`, `roles`, `supervisors`, `settings`, `notifications`, etc.).
   - **API Quirks:** Pagination parameter names, single-item endpoint singular/plural differences, list vs. detail payload differences, `_method=put` requirements, `mode="hash"` vs `mode="file"` media endpoints, and `ar`/`en` nested object shapes.
2. **Freeze & Commit Shared Files** before launching parallel agents:
   - `src/App.tsx` — declare all module routes wrapped in `<ProtectedRoute>` and `<DashboardLayout>`.
   - `src/components/layout/Sidebar.tsx` — add all navigation items with `permission` guards and translation keys.
   - `src/i18n/index.ts` — register every module namespace (`"clients"`, `"listings"`, etc.) and create stub `src/messages/{ar,en}/<feature>.json` files (`{}`).
   - Commit the freeze (`chore: master plan and frozen shared routes/i18n`).

### Step 3 — Day 1+: Parallel CRUD Assembly (`Gemini Neon (Medium)` Orchestrator + `Gemini Helium (Medium)` Workers)
1. See `docs/agent-rules/orchestrator-workflow.md` for brief structure, wave ownership, and model routing.
2. Dispatch **one fresh `Gemini Helium (Medium)` worker per module** in isolated worktrees or disjoint feature paths (`src/features/<name>/`, `src/pages/<name>/`, `src/messages/{ar,en}/<name>.json`). Use the `crud-module-scaffold` skill as the baseline template.
3. Run a **Quick Review (`Gemini Helium (Medium)`)** after each wave:
   - Every `t("key")` exists in both `ar` and `en` JSON files.
   - Zero `any`, zero `React.FC`, zero `z.coerce`/`.transform()`/`.default()`.
   - `PermissionGuard` covers page, create button, and `TableActionMenu` items.
   - Semantic-only color tokens (no random rainbow Tailwind classes) and inline `<span dir="ltr">` for LTR values inside RTL.
   - All mutations trigger `@/lib/toast` + `queryClient.invalidateQueries`.
   - `getRowIndex(...)` used for `#` column (never raw DB `id`), `—` for null cells.

### Step 4 — Fast Verification Gate
Run the full verification suite after integrating module work (on Windows PowerShell 5.1, always use `npm.cmd`):
```powershell
npm.cmd run typecheck; if ($LASTEXITCODE -eq 0) { npm.cmd run lint }; if ($LASTEXITCODE -eq 0) { npm.cmd run build }; if ($LASTEXITCODE -eq 0) { npm.cmd run test:e2e }
```
Record pass/fail output in `.ai/test-results.log` and update `.ai/progress.log`.

### Step 4.5 — Visual, Responsive & RTL Polish Gate
Run the `responsive-rtl-audit` skill before merging any release wave:
1. Verify all key routes (index tables, filter bars, modals, show pages, `/appearance`) across 3 canonical viewports:
   - **Mobile:** `390×844`
   - **Tablet:** `768×1024`
   - **Desktop:** `1440×900`
2. Test **both** directions: Arabic (`dir="rtl"`) and English (`dir="ltr"`).
3. Fix any horizontal overflow, clipped table action menus, crowded multi-line filter bars, missing `<span dir="ltr">` wrapping on phones/emails/IDs/codes, or low-contrast tokens.

### Step 5 — Merge & Push
1. Merge verified feature branches/worktrees into main.
2. Run a final smoke check (`npm.cmd run typecheck; if ($LASTEXITCODE -eq 0) { npm.cmd run lint }; if ($LASTEXITCODE -eq 0) { npm.cmd run build }`).
3. Push to GitHub when clean.
