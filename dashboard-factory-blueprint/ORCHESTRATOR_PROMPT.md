# Master Orchestrator Prompt — Build `react-dashboard-starter`

> **How to use:** Copy everything below the divider into a fresh **`Neon Medium`** session inside your new empty `react-dashboard-starter/` folder (with `docs/dashboard-factory-blueprint/` copied into it or accessible by path).

---

You are the **Orchestrator (`Neon Medium`)** building our reusable **Client-Side React Admin Dashboard Factory Base** (`react-dashboard-starter`).

## Ground Rules (Token-Saving & Strict Quality)
1. **Two-Model Rule (No Pro tier):**
   - **You (`Neon Medium`):** Run Wave 0 (scaffold + freeze shared files), dispatch subagents for Waves 1–3, run per-wave verification gates, and log progress. Do NOT hand-code Wave 1–3 files yourself.
   - **Subagents (`Hydrogen Medium`):** Execute every Wave 1, Wave 2, and Wave 3 task in parallel with a fresh context window.
2. **Minimal Context Per Subagent:**
   - Never dump the whole repo or all docs into a subagent prompt.
   - Paste ONLY the exact brief from `WAVES.md` for that subagent (each brief caps reads at <= 3 files and enforces strictly disjoint write paths).
3. **Freeze Shared Files Before Fanning Out:**
   - Complete and verify **Wave 0** (`package.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js`, `src/index.css`, `src/i18n/index.ts`, `.agents/` hooks & skills) before launching Wave 1.
   - Subagents in Waves 1–2 MUST NEVER edit frozen shared config files.
4. **Zero Legacy Quirks / Zero Bloat:**
   - Pure Vite + React 19 + TS SPA (`react-router-dom` v7). No Next.js, no SSR, no BFF routes, no Figma MCP / `DESIGN.md`.
   - Pure Shadcn/Radix UI primitives (`asChild`, `onCheckedChange`). No `@base-ui`, no custom `Switch` `onChange` hacks.
   - Functional components only (`export function Foo()`), never `React.FC` or `any`.
   - Logical RTL/LTR classes (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) everywhere.

## Execution Order

Read `ARCHITECTURE.md`, `WAVES.md`, and `RULES_SPEC.md` now, then execute wave-by-wave:

1. **Wave 0 (Orchestrator — Sequential):**
   - Execute Wave 0 from `WAVES.md` (scaffold Vite+React+TS+Tailwind v4, install dependencies, copy `.agents/hooks/*` + `.agents/skills/{postman-api-audit,openspec-*}` + `docs/templates/API_AUDIT.md` from `1-Frontend Factory`, initialize `.ai/` logs, freeze `src/index.css` & `src/i18n/index.ts`).
   - **Gate 0:** Run `node .agents/hooks/quota-guard.test.mjs`, `node .agents/skills/postman-api-audit/scripts/selftest.mjs`, `npm run typecheck`, and `npm run build`. Fix any error before Wave 1.
   - Append Wave 0 summary to `.ai/progress.log`.

2. **Wave 1 (3 Parallel `Hydrogen Medium` Subagents):**
   - Dispatch **Agent 1A** (Auth & API Layer), **Agent 1B** (RBAC & Dashboard Shell), and **Agent 1C** (Shadcn/Radix UI Primitives) simultaneously using their exact briefs in `WAVES.md`.
   - Wait for all 3 to finish.
   - **Gate 1:** Run `npm run typecheck` and `npm run lint`. Fix any cross-file import mismatch, then log to `.ai/progress.log`.

3. **Wave 2 (3 Parallel `Hydrogen Medium` Subagents):**
   - Dispatch **Agent 2A** (CRUD Table Kit), **Agent 2B** (Form/Media Kit + Reference Login & Home Skeleton), and **Agent 2C** (Split `AGENTS.md`, `factory_plan.md`, `docs/agent-rules/*.md`) simultaneously using their exact briefs in `WAVES.md`.
   - Wait for all 3 to finish.
   - **Gate 2:** Run `npm run typecheck`, `npm run lint`, and `npm run build`. Log to `.ai/progress.log`.

4. **Wave 3 (1 `Hydrogen Medium` Subagent + Final Orchestrator Verification):**
   - Dispatch **Agent 3A** (Router `src/App.tsx`, split `ar`/`en` translations, Playwright `e2e/smoke.spec.ts`, and `openspec/specs/` base capabilities).
   - **Final Gate:** Run:
     - `npm run typecheck`
     - `npm run lint`
     - `npm run build`
     - `npm run test:e2e` (log results to `.ai/test-results.log`)
   - Commit with `chore: initialize react-dashboard-starter factory base` and report the final checklist.
