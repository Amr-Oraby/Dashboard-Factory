# Wave Execution Plan & Subagent Briefs (`react-dashboard-starter`)

> **Rule:** Every subagent below runs on **`Hydrogen Medium`** with a fresh context window, reads at most **3 files**, and writes **only** to its disjoint file scope. Never let parallel subagents touch the same file.

---

## Wave 0 — Orchestrator Setup & Shared-File Freeze (`Neon Medium`)

**Owned by Orchestrator (runs sequentially before any subagent):**
1. Scaffold Vite + React 19 + TypeScript project (`package.json` with scripts `dev`, `build`, `preview`, `lint`, `typecheck`, `test:e2e`).
2. Install dependencies:
   - Runtime: `react`, `react-dom`, `react-router-dom`, `@tanstack/react-query`, `@tanstack/react-table`, `react-hook-form`, `@hookform/resolvers`, `zod`, `js-cookie`, `i18next`, `react-i18next`, `lucide-react`, `radix-ui` (or `@radix-ui/react-dialog`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-select`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-slot`, `@radix-ui/react-label`), `clsx`, `tailwind-merge`, `class-variance-authority`.
   - Dev: `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `tailwindcss`, `typescript`, `@types/react`, `@types/react-dom`, `@types/js-cookie`, `eslint`, `@playwright/test`.
3. Configure `tsconfig.json` (`strict: true`, `@/* -> ./src/*`), `vite.config.ts` (alias `@` + `@tailwindcss/vite`), `eslint.config.js`, `.env.example` (`VITE_API_BASE_URL=`).
4. Create frozen `src/index.css` (Tailwind v4 `@theme inline` built-in light-mode `oklch` dashboard tokens per `ARCHITECTURE.md` Section 3) and `src/lib/utils.ts` (`cn()`).
5. Create frozen `src/i18n/index.ts` (`i18next` + `react-i18next` loading split namespaces `common` and `auth` from `src/messages/{ar,en}/*.json` and syncing `document.documentElement.dir` + `lang`). Create empty placeholder JSONs `src/messages/{ar,en}/{common,auth}.json` (`{}`).
6. Copy automation files verbatim from `1-Frontend Factory` (per `ARCHITECTURE.md` Section 5):
   - `.agents/hooks.json`, `.agents/hooks/quota-guard.mjs`, `.agents/hooks/quota-guard.test.mjs`, `.agents/quota-guard.config.example.json`
   - `.agents/skills/postman-api-audit/`
   - `.agents/skills/openspec-*` (all 6 skills)
   - `docs/templates/API_AUDIT.md`
   - Create fresh `.ai/progress.log`, `.ai/test-results.log`, `.ai/checkpoint.json` (`{}`).
7. **Wave 0 Gate:** Run `node .agents/hooks/quota-guard.test.mjs`, `node .agents/skills/postman-api-audit/scripts/selftest.mjs`, `npm run typecheck`, `npm run build`.

---

## Wave 1 — Core Infrastructure (3 Parallel Subagents — `Hydrogen Medium`)

### Agent 1A: Auth, API Client & Providers
```text
Role: Build Auth, Direct API Client, Toast, and App Providers
Model: Hydrogen Medium

Read ONLY these files:
1. docs/dashboard-factory-blueprint/ARCHITECTURE.md (Sections 1, 4.1, 4.2, 4.3)
2. src/i18n/index.ts

Create ONLY these files:
- src/lib/auth.ts (TOKEN_COOKIE_KEY="token", getToken, setToken, removeToken via js-cookie; sameSite:"strict", secure on https)
- src/lib/apiClient.ts (direct fetch to VITE_API_BASE_URL, Bearer token, Accept-Language from i18n, FormData without manual Content-Type, 204/empty body handling, ApiError class, 401 -> removeToken + clear QueryClient + redirect /login without loops)
- src/lib/toast.ts (unified toast.create, toast.delete, toast.success, toast.error, toast.info backed by Radix toast state)
- src/components/protected-route.tsx (ProtectedRoute + GuestRoute using getToken() and <Navigate>)
- src/lib/providers.tsx (QueryClientProvider with exported queryClient + PermissionsProvider wrapper + Toaster)

Do NOT edit: package.json, src/index.css, src/i18n/index.ts, or any files outside your list.
Constraints: Export functional components only (no React.FC), strict TypeScript (no any).
Done when: All 5 files match Section 4 contracts cleanly. Return a 3-line summary.
```

### Agent 1B: RBAC Permissions & Dashboard Shell
```text
Role: Build PermissionsProvider, PermissionGuard, and RTL/LTR Dashboard Shell
Model: Hydrogen Medium

Read ONLY these files:
1. docs/dashboard-factory-blueprint/ARCHITECTURE.md (Sections 3, 4.3)
2. src/lib/utils.ts

Create ONLY these files:
- src/components/permissions-provider.tsx (PermissionsProvider fetching configurable permissions endpoint when token exists + PermissionGuard supporting type="page" | "element")
- src/components/layout/Sidebar.tsx (collapsible RTL/LTR sidebar with logical CSS classes ms-/me-/ps-/pe-, lucide-react icons, NavLink active state, and PermissionGuard type="element" support on nav items)
- src/components/layout/Topbar.tsx (mobile sidebar toggle, ar/en language switcher calling i18n.changeLanguage, profile/logout button)
- src/components/layout/DashboardLayout.tsx (wraps Sidebar + Topbar + <Outlet /> main container)

Do NOT edit: package.json, src/index.css, src/i18n/index.ts, or any files outside your list.
Constraints: Functional components only, no React.FC, no hardcoded hex colors, logical RTL classes only.
Done when: Shell compiles cleanly against ARCHITECTURE.md contracts. Return a 3-line summary.
```

### Agent 1C: Standard Shadcn/Radix UI Primitives
```text
Role: Build Standard Shadcn/Radix UI Primitives
Model: Hydrogen Medium

Read ONLY these files:
1. docs/dashboard-factory-blueprint/ARCHITECTURE.md (Sections 1, 3)
2. src/lib/utils.ts

Create ONLY these files under src/components/ui/:
- button.tsx, card.tsx, badge.tsx, input.tsx, label.tsx, textarea.tsx, skeleton.tsx
- dialog.tsx, alert-dialog.tsx, dropdown-menu.tsx, select.tsx, switch.tsx, tabs.tsx, table.tsx
- toast.tsx, toaster.tsx (wired to src/lib/toast.ts)

Do NOT edit: package.json, src/index.css, or any files outside src/components/ui/.
Constraints: Standard Radix/Shadcn props ONLY (DialogTrigger supports asChild; Switch supports onCheckedChange). No @base-ui, no React.FC, no hardcoded hex colors (use semantic Tailwind v4 tokens).
Done when: All UI primitives are created with clean TypeScript props. Return a 3-line summary.
```

**Wave 1 Orchestrator Gate:** Run `npm run typecheck && npm run lint`. Fix any minor cross-file import issue, then log to `.ai/progress.log`.

---

## Wave 2 — CRUD Kit, Reference Auth & Agent Rules (3 Parallel Subagents — `Hydrogen Medium`)

### Agent 2A: Reusable CRUD Table & Filter Kit
```text
Role: Build Reusable Dashboard CRUD Table, Filter, and Action Primitives
Model: Hydrogen Medium

Read ONLY these files:
1. docs/dashboard-factory-blueprint/ARCHITECTURE.md (Section 4.4)
2. src/components/permissions-provider.tsx

Create ONLY these files under src/components/crud/:
- DataTable.tsx (TanStack Table v8 + server pagination controls + getRowIndex(page, perPage, rowIndex) helper + loading skeleton + empty state + topContent slot)
- UrlFilter.tsx (react-router-dom useSearchParams select filter; resets page=1 on change)
- UrlSearch.tsx (debounced search input synced with URL search param; resets page=1)
- TableActionMenu.tsx (3-dot DropdownMenu with permission-filtered items via hasPermission; supports href link, onClick, icon, variant="destructive")
- DeleteConfirmDialog.tsx (AlertDialog confirmation modal with pending spinner state)
- StatusToggle.tsx (wraps standard Shadcn Switch with onCheckedChange and disabled={isPending})

Do NOT edit: src/components/ui/*, package.json, or any files outside src/components/crud/.
Constraints: Functional components only, strict TS (no any), logical RTL classes.
Done when: All 6 CRUD components match Section 4.4 prop interfaces. Return a 3-line summary.
```

### Agent 2B: Form/Media Kit + Reference Auth & Home Skeleton
```text
Role: Build Form/Media Helpers, Reference Auth Feature, and Dashboard Home Skeleton
Model: Hydrogen Medium

Read ONLY these files:
1. docs/dashboard-factory-blueprint/ARCHITECTURE.md (Sections 4.1, 4.2, 4.4)
2. src/lib/apiClient.ts

Create ONLY these files:
- src/components/crud/MediaUploadField.tsx (supports mode="file" for FormData and mode="hash" for POST /api/media/upload; includes image preview + remove button)
- src/components/crud/BilingualFields.tsx (responsive 2-col wrapper for paired ar/en inputs)
- src/features/auth/types.ts, api.ts, schemas.ts, hooks.ts, components/LoginForm.tsx (zod + react-hook-form following strict Zod rules: no z.coerce/.transform()/.default(); calls apiClient with skipAuthRedirect:true, setToken, toast feedback)
- src/pages/LoginPage.tsx (clean centered login card rendering LoginForm)
- src/pages/HomePage.tsx (minimal dashboard overview skeleton with stat cards + i18n keys)

Do NOT edit: shared configs, src/App.tsx, or files outside your list.
Constraints: Functional components only, strict TS, toast feedback on mutations.
Done when: Reference auth feature and form helpers compile cleanly. Return a 3-line summary.
```

### Agent 2C: Split Agent Rules & Dashboard Factory Playbook
```text
Role: Author Concise AGENTS.md, factory_plan.md, and Read-on-Demand docs/agent-rules/*.md
Model: Hydrogen Medium

Read ONLY these files:
1. docs/dashboard-factory-blueprint/RULES_SPEC.md
2. docs/dashboard-factory-blueprint/ARCHITECTURE.md (Sections 1–2)

Create ONLY these files:
- AGENTS.md (<= 100 lines, concise rule index + universal dashboard SPA rules)
- factory_plan.md (lean Day-0 to Day-N dashboard delivery playbook: postman-api-audit -> MASTER_PLAN -> freeze shared files -> parallel Hydrogen Medium CRUD subagents -> fast gate; zero Figma)
- docs/agent-rules/api-and-auth.md
- docs/agent-rules/crud-tables-and-filters.md
- docs/agent-rules/forms-and-validation.md
- docs/agent-rules/show-pages.md
- docs/agent-rules/permissions-and-ui.md
- docs/agent-rules/orchestrator-workflow.md

Do NOT edit: any src/ files or .agents/ files.
Constraints: Keep every guide concise, practical, and free of legacy @base-ui / custom Switch quirks.
Done when: All 8 markdown files exist and satisfy RULES_SPEC.md. Return a 3-line summary.
```

**Wave 2 Orchestrator Gate:** Run `npm run typecheck && npm run lint && npm run build`. Log to `.ai/progress.log`.

---

## Wave 3 — Wiring, i18n, E2E Smoke & OpenSpec Base Specs (1 Subagent — `Hydrogen Medium`)

### Agent 3A: App Router, Translations, Playwright & OpenSpec Base
```text
Role: Wire App Router, Split AR/EN Translations, Playwright Smoke Test, and OpenSpec Specs
Model: Hydrogen Medium

Read ONLY these files:
1. docs/dashboard-factory-blueprint/ARCHITECTURE.md (Sections 2, 4.3)
2. src/pages/LoginPage.tsx
3. src/pages/HomePage.tsx

Create/Edit ONLY these files:
- src/App.tsx (BrowserRouter wiring /login under GuestRoute, / under ProtectedRoute + DashboardLayout -> HomePage, fallback redirect)
- src/main.tsx (renders <AppProviders><App /></AppProviders> and imports ./i18n and ./index.css)
- src/messages/ar/common.json, src/messages/en/common.json (sidebar, topbar, table, delete dialog, common actions)
- src/messages/ar/auth.json, src/messages/en/auth.json (login form labels, validation, logout)
- playwright.config.ts (desktop 1440x900 + mobile 390x844, webServer running vite)
- e2e/smoke.spec.ts (verifies unauthenticated / redirects to /login, login page renders cleanly in AR RTL and EN LTR with zero console errors)
- openspec/config.yaml (schema: spec-driven)
- openspec/specs/cookie-auth/spec.md, openspec/specs/direct-api-client/spec.md, openspec/specs/rbac-permissions/spec.md

Do NOT edit: src/components/*, src/lib/*, or .agents/*.
Done when: App boots cleanly, AR/EN keys match 1:1, and smoke test is ready. Return a 3-line summary.
```

**Final Orchestrator Gate (`Neon Medium`):**
1. Run `npm run typecheck`, `npm run lint`, `npm run build`, and `npm run test:e2e`.
2. Log test results to `.ai/test-results.log` and final status to `.ai/progress.log`.
3. Commit with `chore: initialize react-dashboard-starter factory base`.
