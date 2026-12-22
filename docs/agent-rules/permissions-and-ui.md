# RBAC Permissions, UI Primitives & RTL Rules

> Read this before implementing guards, sidebar links, UI components, styling, or translations.

---

## 1. RBAC Guarding (`@/components/permissions-provider`)

Every protected module must enforce permissions at **all 4 layers** using the exact permission strings from `docs/MASTER_PLAN.md` and `docs/api-audit/`:

1. **Full Pages (`type="page"`, default):**
   Wrap the full page return in `<PermissionGuard permission="index-[feature]">` (or `create-[feature]`, `update-[feature]`, `show-[feature]`) in addition to `<ProtectedRoute>` in `src/App.tsx`. Unauthorized users see the built-in Unauthorized fallback.
2. **Action Elements (`type="element"`):**
   Wrap Create buttons, Export buttons, or Edit buttons on show pages with:
   ```tsx
   <PermissionGuard permission="create-[feature]" type="element">
     <CreateFeatureModal />
   </PermissionGuard>
   ```
   (`type="element"` renders `null` when the user lacks the permission.)
3. **Table Row Actions (`TableActionMenu`):**
   Pass `permission: "show-[feature]"`, `"update-[feature]"`, or `"delete-[feature]"` on every `ActionMenuItem`. `TableActionMenu` automatically hides unauthorized items and returns `null` if none remain.
4. **Sidebar Links (`src/components/layout/Sidebar.tsx`):**
   Attach `permission` to every nav item (and wrap via `<PermissionGuard permission={item.permission} type="element">`) so unauthorized links never appear in navigation.

---

## 2. Standard Shadcn/Radix UI Primitives Only

- Use standard Shadcn/Radix primitives from `@/components/ui/`:
  - `Dialog` / `AlertDialog` with standard `<DialogTrigger asChild>`
  - `Switch` with standard `checked` and `onCheckedChange`
  - `Select`, `DropdownMenu`, `Button`, `Input`, `Textarea`, `Badge`, `Card`, `Label`
- **Zero** legacy `@base-ui` APIs (`render` prop, custom `Switch` wrapper quirks) — this codebase uses pure Radix UI primitives.

---

## 3. Theming (`ThemeProvider` & Appearance Studio)

- **Global Provider:** Theme mode, brand palette tokens, and surface presets are managed by `ThemeProvider` (`src/lib/theme.tsx`).
- **Appearance Studio (`/appearance`):** Built-in live editor (`src/pages/AppearancePage.tsx`) for previewing client brand colors, light/dark modes, and exporting CSS variables via **Export CSS Tokens**.
- **Day-0 Token Application:** Apply exported tokens in `src/index.css` using the `brand-bootstrap` skill so every page, chart, badge, and card inherits the brand automatically.

---

## 4. RTL/LTR & Semantic Tailwind v4 Tokens

The dashboard supports both Arabic (`dir="rtl"`) and English (`dir="ltr"`):

- **Global Radix `<DirectionProvider>`:** Wrap the app root in Radix UI's `<DirectionProvider dir={dir}>` synced with `i18next`'s active language so dropdowns, selects, dialogs, tabs, and tooltips mirror correctly.
- **Logical CSS Properties Only:**
  - Use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`.
  - **Never** use physical directional classes (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`).
- **Inline `<span dir="ltr">` Rule:**
  - Wrap phone numbers, emails, URLs, codes, SKUs, and numeric IDs in an **inline `<span dir="ltr">`** element (or pass `ltr` to `<DetailInfoTile>`).
  - **Never** put `dir="ltr"` on block elements (`<p>`, `<dd>`, `<div>`, `<td>`) inside RTL pages — it breaks alignment and logical text flow.
- **Strict Semantic-Only Color Palette (`src/index.css`):**
  - Use only semantic tokens: `primary`, `brand-accent`, `accent`, `muted`, `card`, `border`, `background`, `foreground`, `success`, `warning`, `info`, and `destructive` (plus their `-foreground` pairs and subtle `/10` tints).
  - **Never** hardcode hex colors (`#fff`, `#3b82f6`), arbitrary RGB values, or random rainbow Tailwind classes (`bg-purple-500`, `text-pink-600`, `bg-indigo-100`, etc.).
- **Toast Conventions (Top-Start Shadcn Toast):**
  - Always trigger feedback via `@/lib/toast` (`toast.create`, `toast.delete`, `toast.success`, `toast.error`, `toast.info`).
  - Toasts render via Shadcn `<Toaster />` anchored at **top-start** so notifications follow the active reading direction in both AR and EN without covering table actions.
- **i18n Completeness:**
  - Every UI label, table header, filter placeholder, button, badge, and validation/toast message must use `t(...)` from `useTranslation("[feature]")` (or `"common"`).
  - Add every key to **both** `src/messages/ar/[feature].json` and `src/messages/en/[feature].json`.
