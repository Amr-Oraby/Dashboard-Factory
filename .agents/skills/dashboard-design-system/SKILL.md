---
name: dashboard-design-system
description: Visual grammar and layout rules for Dashboard-Factory v2 so every generated admin page, KPI strip, filter bar, table, and detail view looks cohesive, RTL-safe, and on-brand on the first pass.
---

# Dashboard-Factory v2 Design System

Use this skill whenever building or reviewing pages, cards, tables, filter bars, or detail views in Dashboard-Factory v2. Every rule below maps directly to the repo's reusable primitives under `src/components/`.

---

## Core Layout Grammar

### 1. `PageHeader` on Every Route
Every route page under `src/pages/` opens with `PageHeader` (`@/components/layout/PageHeader`). Put the localized page title, optional short description, and primary action button(s) (e.g., Create, Export CSV) in its action slot — never build ad-hoc `<h1>` headers.

### 2. Bento KPI Strips (`KpiStatCard`)
When a page displays summary metrics, use `KpiStatCard` (`@/components/dashboard/KpiStatCard`) in a responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`):
- **1 `featured` hero card:** Uses the `.brand-gradient` surface for the primary headline metric (e.g., total revenue, active auctions, total users).
- **Elevated `default` cards:** Remaining KPIs use the standard elevated card variant with semantic icon pills (`primary`, `success`, `warning`, `info`, `destructive`).
- **Loading state:** Render `Skeleton` placeholders matching card height and layout while the summary query is pending — never shift layout or show `0` before data arrives.

### 3. Single-Line Compact Filter Bars
Keep filter toolbars calm, scannable, and single-line on desktop:
- **Maximum 4 core filters** + `UrlSearch` (`@/components/crud/UrlSearch`) + inline `ClearFiltersButton` (`@/components/crud/ClearFiltersButton`) at the end of the row.
- **No bulky `ActiveFiltersBar` chip rows** underneath the filter bar. Rely on each filter control showing its active value and the inline `ClearFiltersButton` to reset.
- **Date presets on top:** When date presets (Today / 7d / 30d / Custom) are needed, place `DateRangePresetBar` (`@/components/crud/DateRangePresetBar`) in its own slim row above the filter controls.
- Use `UrlFilter` and `UrlDateRangeFilter` so every filter state lives in URL search params (`useSearchParams`).

### 4. Dedicated Show Pages vs. Modals
Choose the detail pattern strictly by complexity:
- **Use a dedicated `/feature/show/:id` page** whenever an entity has **more than 6 fields**, **media/attachments**, **nested relations/sub-tables**, or **before/after diffs**. Compose detail grids with `DetailInfoTile` (`@/components/dashboard/DetailInfoTile`) and render `ShowPageSkeleton` (`@/components/dashboard/ShowPageSkeleton`) while loading.
- **Use a modal (`Dialog` / `Sheet`)** only for compact entities (<= 6 simple scalar fields, no nested relations or galleries) or quick create/edit forms.

---

## Table Density & Readability

Keep `DataTable` (`@/components/crud/DataTable`) rows scannable and uniform in height:
- **One datum per cell — no vertical stacking:**
  - Never stack phone numbers, emails, or IDs underneath client names.
  - Never stack rejection reasons, notes, or timestamps underneath status badges.
- **Truncate long text columns:** Cap visible text to ~10–40 characters using `truncate max-w-[...]` and expose the full string via a `title` attribute tooltip (or move full content to the Show page).
- **Null / empty values:** Always display `—` (em dash) for null, undefined, or empty string values — never leave blank cells or render `"null"` / `"N/A"`.
- **Actions & index:** Use `TableActionMenu` (`@/components/crud/TableActionMenu`) for row actions and keep the `#` column powered by `getRowIndex` for accurate cross-page numbering.

---

## Semantic Color Discipline

Use **only** Dashboard-Factory semantic tokens defined in `src/index.css`:

| Token | Intended Use |
| :--- | :--- |
| `primary` | Primary CTAs, active nav, featured gradient base |
| `brand-accent` | Secondary brand highlights, hover/focus accents |
| `accent` | Subtle interactive surface highlights |
| `muted` | Secondary text, subtle backgrounds, disabled states |
| `card` / `border` | Elevated surfaces and hairline dividers |
| `success` | Approved, active, paid, positive deltas |
| `warning` | Pending, awaiting review, expiring soon |
| `info` | Informational states, in-progress, neutral badges |
| `destructive` | Rejected, banned, deleted, errors, negative deltas |

- **Zero random rainbow Tailwind colors** (never use `bg-purple-500`, `text-teal-600`, `bg-orange-100`, etc.). Map every domain status badge to one of the semantic tokens above.

---

## RTL & Logical Property Rules

Dashboard-Factory is **RTL-first** (Arabic default, English supported) via a global `<DirectionProvider>`.

- **Use Tailwind logical properties everywhere:** `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`. Never use `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`.
- **Inline `<span dir="ltr">` only:** Always wrap inherently LTR values — **phone numbers, emails, IBANs, reference codes, currency amounts, URLs, and timestamps** — inside an inline `<span dir="ltr">` within a `text-start` container.
- **Never** put `dir="ltr"` on block elements (`<p>`, `<dd>`, `<div>`, `<td>`). Putting `dir="ltr"` on block elements breaks RTL alignment and punctuation order.

```tsx
// Correct
<dd className="text-start">
  <span dir="ltr" className="tabular-nums">+966 50 123 4567</span>
</dd>

// Wrong — breaks RTL alignment
<dd dir="ltr">+966 50 123 4567</dd>
```

---

## Pre-Finish Checklist

- [ ] Page opens with `PageHeader` and follows semantic spacing.
- [ ] KPI strip uses `KpiStatCard` (1 `featured` `.brand-gradient` card + `default` cards + `Skeleton` loading).
- [ ] Filter bar is single-line, <= 4 filters + `UrlSearch` + inline `ClearFiltersButton` (no `ActiveFiltersBar` chip row).
- [ ] Entities with >6 fields, media, nested relations, or diffs use `/feature/show/:id` with `DetailInfoTile` and `ShowPageSkeleton`.
- [ ] Tables have zero stacked sub-lines, truncated long text with `title`, and `—` for null fields.
- [ ] Only semantic color tokens used — zero hardcoded rainbow Tailwind classes.
- [ ] All directional utilities are logical, and all LTR values use inline `<span dir="ltr">`.
