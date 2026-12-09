# Dashboard Factory Base — Target Architecture (`react-dashboard-starter`)

> **Purpose:** Single source of truth for generating the reusable **Client-Side React Admin Dashboard Factory Base** (`react-dashboard-starter`).
> **Style:** Pure SPA (no SSR, no BFF proxy routes, no Figma MCP / `DESIGN.md` extraction). Standard Shadcn/Radix UI primitives only.

---

## 1. Tech Stack & Package Versions

- **Build & Runtime:** Vite 6 + React 19 + TypeScript (`strict: true`, path alias `@/* -> ./src/*`)
- **Routing:** `react-router-dom` v7 (SPA `BrowserRouter`, `useParams`, `useSearchParams`, `<Navigate>`)
- **Data Fetching:** `@tanstack/react-query` v5 + native `fetch` (`src/lib/apiClient.ts`)
- **Auth:** `js-cookie` (`src/lib/auth.ts` — single cookie key `token`, never `localStorage`/`sessionStorage`)
- **Forms & Validation:** `react-hook-form` + `@hookform/resolvers` + `zod`
- **Tables:** `@tanstack/react-table` v8
- **Styling & UI:** Tailwind CSS v4 (`@tailwindcss/vite`, `@theme inline` in `src/index.css`), standard **Shadcn/Radix UI** (`radix-ui` / `@radix-ui/*` — standard `asChild` and `onCheckedChange`, **zero** `@base-ui` or custom `Switch` quirks), `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`
- **Notifications / Feedback:** `@radix-ui/react-toast` wrapped via `@/lib/toast` (`toast.create`, `toast.delete`, `toast.success`, `toast.error`, `toast.info`)
- **i18n & RTL:** `i18next` + `react-i18next` with **split feature namespaces** (`src/messages/{ar,en}/{feature}.json`), automatic `<html dir="rtl|ltr" lang="ar|en">` sync
- **E2E Testing:** `@playwright/test` (`1440x900` desktop + `390x844` mobile)

### `package.json` Scripts (Frozen Contract)
```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "lint": "eslint .",
  "typecheck": "tsc --noEmit",
  "test:e2e": "playwright test"
}
```

---

## 2. Target Repository Folder Tree

```text
react-dashboard-starter/
├── .agents/
│   ├── hooks.json
│   ├── quota-guard.config.example.json
│   ├── hooks/
│   │   ├── quota-guard.mjs
│   │   └── quota-guard.test.mjs
│   └── skills/
│       ├── postman-api-audit/          # Copied verbatim from 1-Frontend Factory
│       └── openspec-*/                 # Copied verbatim (all 6 OpenSpec skills)
├── .ai/
│   ├── checkpoint.json
│   ├── progress.log
│   └── test-results.log
├── docs/
│   ├── agent-rules/
│   │   ├── api-and-auth.md
│   │   ├── crud-tables-and-filters.md
│   │   ├── forms-and-validation.md
│   │   ├── show-pages.md
│   │   ├── permissions-and-ui.md
│   │   └── orchestrator-workflow.md
│   └── templates/
│       └── API_AUDIT.md                # Copied verbatim from 1-Frontend Factory
├── e2e/
│   └── smoke.spec.ts
├── openspec/
│   ├── config.yaml                     # schema: spec-driven
│   ├── changes/archive/.gitkeep
│   └── specs/
│       ├── cookie-auth/spec.md
│       ├── direct-api-client/spec.md
│       └── rbac-permissions/spec.md
├── src/
│   ├── components/
│   │   ├── ui/                         # Pure Shadcn/Radix primitives
│   │   ├── layout/                     # Sidebar.tsx, Topbar.tsx, DashboardLayout.tsx
│   │   ├── crud/                       # DataTable, UrlFilter, UrlSearch, TableActionMenu,
│   │   │                               # DeleteConfirmDialog, StatusToggle, MediaUploadField, BilingualFields
│   │   ├── permissions-provider.tsx    # PermissionsProvider + PermissionGuard
│   │   └── protected-route.tsx         # ProtectedRoute + GuestRoute
│   ├── features/
│   │   └── auth/                       # Reference login feature (types, api, hooks, schemas, components)
│   ├── i18n/
│   │   └── index.ts                    # react-i18next init + namespace registry
│   ├── lib/
│   │   ├── auth.ts                     # js-cookie helpers (TOKEN_KEY, getToken, setToken, removeToken)
│   │   ├── apiClient.ts                # Direct fetch client (Bearer, Accept-Language, FormData, 401)
│   │   ├── toast.ts                    # Unified toast helper
│   │   ├── utils.ts                    # cn() helper
│   │   └── providers.tsx               # QueryClientProvider + PermissionsProvider + Toaster
│   ├── messages/
│   │   ├── ar/
│   │   │   ├── common.json
│   │   │   └── auth.json
│   │   └── en/
│   │       ├── common.json
│   │       └── auth.json
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   └── HomePage.tsx                # Clean dashboard stats/welcome skeleton
│   ├── App.tsx                         # BrowserRouter + route table
│   ├── main.tsx
│   └── index.css                       # Tailwind v4 + built-in light-mode oklch dashboard tokens
├── AGENTS.md                           # Concise root index (<= 100 lines)
├── factory_plan.md                     # Lean Dashboard Delivery Playbook (no Figma)
├── .env.example                        # VITE_API_BASE_URL=
├── playwright.config.ts
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## 3. Built-In Light-Mode Dashboard Theme (`src/index.css`)

No Figma extraction is needed. Define clean, high-contrast neutral dashboard tokens in `src/index.css` using Tailwind v4 `@theme inline` + `oklch`:
- `--background`: crisp off-white (`oklch(0.985 0.002 247)`)
- `--card` / `--popover`: pure white (`oklch(1 0 0)`)
- `--foreground`: deep slate (`oklch(0.18 0.02 255)`)
- `--muted` / `--muted-foreground`: subtle neutral surface & readable secondary text
- `--border` / `--input`: soft 1px hairline (`oklch(0.91 0.006 250)`)
- `--primary` / `--primary-foreground`: **single brand accent token** (default clean indigo `oklch(0.51 0.21 264)` — Day 0 theming swaps only this variable)
- `--destructive`, `--success`, `--warning`: semantic status colors for badges, toggles, and delete dialogs
- **RTL/LTR:** Always use logical Tailwind classes (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `start-0`, `end-0`).

---

## 4. Pinned Core Contracts (Subagents MUST Follow Exactly)

### 4.1 Auth Cookie Helpers (`src/lib/auth.ts`)
```ts
export const TOKEN_COOKIE_KEY = "token";

export function getToken(): string | undefined;
export function setToken(token: string): void; // { expires: 7, sameSite: "strict", secure: location.protocol === "https:" }
export function removeToken(): void;
```
- Feature code MUST NEVER touch `Cookies` directly; always use `src/lib/auth.ts` or `apiClient`.

### 4.2 Direct API Client (`src/lib/apiClient.ts`)
```ts
export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown; // Plain object -> JSON.stringify; FormData -> passed raw (no Content-Type header)
  skipAuthRedirect?: boolean;
}

export class ApiError extends Error {
  status: number;
  data: unknown;
}

export async function apiClient<T>(endpoint: string, options?: ApiRequestOptions): Promise<T>;
```
- Reads `import.meta.env.VITE_API_BASE_URL` (throws clear config error if missing).
- Attaches `Accept: application/json`, `Accept-Language: i18n.language || "ar"`, and `Authorization: Bearer <token>` when `getToken()` exists.
- Handles `204 No Content` / empty body cleanly (`return {} as T`).
- On `401` (when `!skipAuthRedirect` and `window.location.pathname !== "/login"`): calls `removeToken()`, clears QueryClient, redirects to `/login`.
- Supports Laravel updates via `POST` + `formData.append("_method", "put")`.

### 4.3 Route & Permission Guards
```ts
// src/components/protected-route.tsx
export function ProtectedRoute({ children }: { children?: React.ReactNode }): JSX.Element; // checks getToken(), redirects to /login
export function GuestRoute({ children }: { children?: React.ReactNode }): JSX.Element;     // if getToken(), redirects to /

// src/components/permissions-provider.tsx
export interface PermissionsContextValue {
  permissions: string[];
  isLoading: boolean;
  hasPermission: (permission?: string) => boolean;
}
export function PermissionsProvider({ children }: { children: React.ReactNode }): JSX.Element;
export function PermissionGuard(props: {
  permission?: string;
  type?: "page" | "element"; // default "page" (renders Unauthorized fallback); "element" returns null
  children: React.ReactNode;
}): JSX.Element | null;
```

### 4.4 Reusable CRUD Kit (`src/components/crud/`)
1. **`DataTable.tsx`**:
   ```ts
   export interface PaginationMeta {
     current_page: number;
     last_page: number;
     per_page: number;
     total: number;
   }
   export interface DataTableProps<TData> {
     columns: ColumnDef<TData>[];
     data: TData[];
     isLoading?: boolean;
     meta?: PaginationMeta;
     onPageChange?: (page: number) => void;
     topContent?: React.ReactNode;
     emptyMessage?: string;
   }
   ```
   - Export helper `getRowIndex(page: number, perPage: number, rowIndex: number): number` -> `(page - 1) * (perPage || 10) + rowIndex + 1`.
2. **`UrlFilter.tsx` & `UrlSearch.tsx`**:
   ```ts
   export interface FilterOption { label: string; value: string; }
   export function UrlFilter(props: { filterKey: string; placeholder: string; options: FilterOption[] }): JSX.Element;
   export function UrlSearch(props: { paramKey?: string; placeholder?: string }): JSX.Element; // debounced, resets page=1
   ```
3. **`TableActionMenu.tsx`**:
   ```ts
   export interface ActionMenuItem {
     text: string;
     href?: string;
     onClick?: () => void;
     icon?: React.ReactNode;
     permission?: string;
     variant?: "default" | "destructive";
   }
   export function TableActionMenu(props: { items: ActionMenuItem[] }): JSX.Element | null;
   ```
4. **`DeleteConfirmDialog.tsx`**:
   - Wraps Shadcn `AlertDialog`, accepts `open`, `onOpenChange`, `onConfirm`, `isPending`, `title?`, `description?`.
5. **`StatusToggle.tsx`**:
   - Wraps standard Shadcn/Radix `<Switch checked={...} onCheckedChange={...} disabled={isPending} />` for `PATCH .../toggle-active`, `toggle-ban`, `toggle-status`, `toggle-feature`.
6. **`MediaUploadField.tsx`**:
   - Supports **two modes**:
     - `mode="file"`: stores `File | File[]` for direct `FormData` submission.
     - `mode="hash"`: immediately uploads to configurable endpoint (e.g., `POST /api/media/upload`) and returns the `hash` string + preview URL.
   - Always includes image preview and a remove button.
7. **`BilingualFields.tsx`**:
   - Clean 2-column responsive wrapper (`grid-cols-1 md:grid-cols-2 gap-4`) for paired Arabic (`ar[...]`) and English (`en[...]`) form fields.

---

## 5. Automation Layer Carried Over Verbatim from `1-Frontend Factory`

Copy these exact files/folders from `1-Frontend Factory` into `react-dashboard-starter` during Wave 0:

| Source Path in `1-Frontend Factory` | Destination in `react-dashboard-starter` | Purpose |
| :--- | :--- | :--- |
| `.agents/hooks.json` | `.agents/hooks.json` | Quota circuit-breaker hook registration (`PreInvocation`, `Stop`) |
| `.agents/hooks/quota-guard.mjs` | `.agents/hooks/quota-guard.mjs` | Quota/rate-limit circuit breaker + atomic `.ai/checkpoint.json` |
| `.agents/hooks/quota-guard.test.mjs` | `.agents/hooks/quota-guard.test.mjs` | Verification tests for `quota-guard.mjs` |
| `.agents/quota-guard.config.example.json` | `.agents/quota-guard.config.example.json` | Hook config template |
| `.agents/skills/postman-api-audit/` | `.agents/skills/postman-api-audit/` | Live Postman API audit skill + `audit-runner.mjs` + `selftest.mjs` |
| `.agents/skills/openspec-apply-change/` | `.agents/skills/openspec-apply-change/` | OpenSpec apply skill |
| `.agents/skills/openspec-archive-change/` | `.agents/skills/openspec-archive-change/` | OpenSpec archive skill |
| `.agents/skills/openspec-explore/` | `.agents/skills/openspec-explore/` | OpenSpec explore skill |
| `.agents/skills/openspec-propose/` | `.agents/skills/openspec-propose/` | OpenSpec propose skill |
| `.agents/skills/openspec-sync-specs/` | `.agents/skills/openspec-sync-specs/` | OpenSpec sync skill |
| `.agents/skills/openspec-update-change/` | `.agents/skills/openspec-update-change/` | OpenSpec update skill |
| `docs/templates/API_AUDIT.md` | `docs/templates/API_AUDIT.md` | Standardized API audit report template |
| `.ai/checkpoint.json` (reset clean) | `.ai/checkpoint.json` | Clean circuit-breaker checkpoint state |

### Explicitly EXCLUDED (Do NOT Copy)
- `.agents/skills/figma-to-design-md/`
- `docs/templates/DESIGN.md`
- `lib/api/serverFetch.ts`, `proxy.ts`, Next.js `app/`, `next-intl` config, `ecommerce-features.md`
