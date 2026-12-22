---
name: responsive-rtl-audit
description: Pre-delivery visual, responsive, and RTL/LTR QA runbook for Dashboard-Factory v2 across mobile, tablet, and desktop viewports in both Arabic and English, with light/dark mode and i18n parity checks.
---

# Responsive & RTL Quality Audit

Run this audit before delivering a feature, client milestone, or major UI refactor in Dashboard-Factory v2.

---

## 1. Viewport & Locale Matrix

Test every key route (Dashboard Home, Login, List pages, Show pages, Forms, and `/appearance`) across all **6 viewport × locale combinations**:

| Viewport | Size | Arabic (`ar`, RTL) | English (`en`, LTR) |
| :--- | :--- | :--- | :--- |
| Mobile | `390×844` | `dir="rtl"` | `dir="ltr"` |
| Tablet | `768×1024` | `dir="rtl"` | `dir="ltr"` |
| Desktop | `1440×900` | `dir="rtl"` | `dir="ltr"` |

Repeat critical checks in both **Light** and **Dark** themes.

---

## 2. Visual, Layout & RTL Checks

### Horizontal Overflow (Must Be Zero)
- Confirm the document itself never scrolls horizontally at any viewport:
  `document.documentElement.scrollWidth <= document.documentElement.clientWidth`.
- Wide `DataTable` views must scroll **inside their own table wrapper**, never pushing the page shell wider.
- Filter bars must wrap gracefully on tablet/mobile without clipping `UrlSearch` or `ClearFiltersButton`.

### RTL Alignment & Direction Rules
- Verify `<DirectionProvider>` switches `dir="rtl"` (`ar`) and `dir="ltr"` (`en`) cleanly.
- Confirm all labels, headings, and table cells use logical alignment (`text-start` / `text-end`), not hardcoded `text-left` / `text-right`.
- Check every **phone number, email, IBAN, code, amount, URL, and timestamp**:
  - Must be wrapped in an **inline `<span dir="ltr">`** inside a `text-start` container.
  - Must **not** have `dir="ltr"` on `<p>`, `<dd>`, `<div>`, or `<td>`.
- Verify directional icons (arrows, chevrons, back buttons) flip correctly in RTL.

### Radix Overlays & Feedback Positioning
- **DropdownMenu / TableActionMenu:** Opens aligned cleanly inside the viewport without clipping off the start/end edge in both `ar` and `en`.
- **Dialog / Sheet:** Centered or anchored to the proper logical edge, scrollable on `390×844` mobile when content is tall, focus ring visible.
- **Toast (`@/lib/toast`):** Positioned consistently without overlapping the topbar, sidebar toggle, or mobile action buttons.

### Dark Mode Contrast & Autofill
- Text, badges, muted labels, borders, and icon pills remain legible in `.dark` mode.
- Browser autofill on login and profile inputs does not produce blinding white boxes or unreadable dark-on-dark text.

### Table Density & Data States
- Zero stacked sub-lines in table cells (no phone under name, no reason under status badge).
- Long text columns truncate cleanly with a `title` tooltip.
- Null/empty fields render `—`.
- **Loading state:** `Skeleton` / `ShowPageSkeleton` renders smoothly with minimal layout shift.
- **Error state:** Clear localized error message + retry action.
- **Empty state:** Clear localized empty message (distinct from loading and error).

---

## 3. i18n Key Parity Check

Verify **100% key parity** between `src/messages/ar/*.json` and `src/messages/en/*.json`:
- Every namespace file exists in both `ar/` and `en/` and is registered in `src/i18n/index.ts`.
- Every `t("key")` used in code exists in **both** `ar` and `en` (no raw keys leaking into the UI, no missing Arabic/English strings).

---

## 4. Verification Commands

On Windows PowerShell 5.1, always use `npm.cmd`:

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
npm.cmd run test:e2e
```

All four commands must pass before reporting completion. If a test environment lacks browser binaries or backend fixtures for `test:e2e`, report the exact failure output explicitly rather than claiming a pass.

---

## Audit Report Template

When finishing an audit, report:
1. **Routes checked** and viewports/locales tested.
2. **Overflow results** (`scrollWidth <= clientWidth` pass/fail per viewport).
3. **RTL / Dark mode / Table / State defects found** (with exact file path and line).
4. **i18n parity status** (missing keys if any).
5. **Command results** (`typecheck`, `lint`, `build`, `test:e2e`).
