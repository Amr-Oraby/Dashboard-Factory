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

## 3. RTL/LTR & Semantic Tailwind v4 Tokens

The dashboard supports both Arabic (`dir="rtl"`) and English (`dir="ltr"`):

- **Logical CSS Properties Only:**
  - Use `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`.
  - **Never** use physical directional classes (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`).
- **Semantic Theme Tokens Only (`src/index.css`):**
  - Use `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`, `text-primary-foreground`, `bg-destructive`, etc.
  - **Never** hardcode hex colors (`#fff`, `#3b82f6`) or arbitrary RGB values in feature components.
- **i18n Completeness:**
  - Every UI label, table header, filter placeholder, button, badge, and validation/toast message must use `t(...)` from `useTranslation("[feature]")` (or `"common"`).
  - Add every key to **both** `src/messages/ar/[feature].json` and `src/messages/en/[feature].json`.
