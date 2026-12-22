# Dashboard Factory — Agent Rules Index

Pure client-side React SPA admin dashboard (Vite + React 19 + TypeScript + Tailwind v4 + Shadcn/Radix UI + React Query v5 + React Router v7 + `react-i18next`).

## Read-On-Demand Rule Index

Read **only** the guide(s) relevant to your assigned task before writing code:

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

## Project Skills Index

Invoke the relevant skill when working on these workflows:

| Workflow | Skill |
| :--- | :--- |
| Design tokens, semantic colors, bento layout & component polish | `dashboard-design-system` |
| Day-0 client branding, CSS tokens & Appearance Studio (`/appearance`) | `brand-bootstrap` |
| Responsive (`390×844`, `768×1024`, `1440×900`) & AR/EN RTL visual QA | `responsive-rtl-audit` |
| Scaffolding a new CRUD module end-to-end | `crud-module-scaffold` |
| Configuring Firebase Web Push (FCM) per client project | `push-notification-dashboard` |

## Universal Core Rules

- **Client-Side SPA Only:** No SSR, no BFF proxy routes, no `async` page components, and no awaited `params`. Use `useParams()` and `useSearchParams()` from `react-router-dom`.
- **Simplicity First:** Write straightforward, readable code. Use named functional components (`export function Foo()`), never `React.FC`, and never `any`.
- **Never Guess Backend Shapes:** Always verify exact endpoints, request payloads, and JSON response shapes (list vs. detail separately) from `docs/api-audit/` before writing `types.ts` or `api.ts`.
- **Feature Folder Structure:** Put domain code in `src/features/[name]/` (`components/`, `api.ts`, `hooks.ts`, `types.ts`, and `schemas.ts` when the feature has forms) and route pages in `src/pages/[name]/`.
- **Branding & Appearance Studio:** Customize client theme tokens via `/appearance` (Export CSS Tokens) and `ThemeProvider` (`src/lib/theme.tsx`) rather than hardcoding colors in feature components.
- **Split i18n Namespaces (`react-i18next`):** Store translations in `src/messages/{ar,en}/{feature}.json`. Register new namespaces in `src/i18n/index.ts` before fanning out parallel agents. Always add every `t("key")` to **both** `ar` and `en`.
- **Feedback & States:** Call `@/lib/toast` (`toast.create`, `toast.delete`, `toast.success`, `toast.error`, `toast.info`) on every mutation; handle loading, error, and empty states in every query-driven component.
- **Verification Gate:** Run `npm run typecheck`, `npm run lint`, and `npm run build` with 0 errors before committing. On Windows PowerShell 5.1, always run `npm.cmd` (never `npm`).
