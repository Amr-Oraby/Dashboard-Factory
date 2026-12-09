# CRUD Tables, URL Filters & Row Actions

> Read this before building list/index pages, table columns, search/filter bars, inline toggles, or delete dialogs.

---

## 1. `DataTable` (`@/components/crud/DataTable`)

Always reuse `@/components/crud/DataTable` with `@tanstack/react-table` `ColumnDef<TData>[]`:

- Pass `columns`, `data`, `isLoading`, `meta`, `onPageChange`, `topContent`, and `emptyMessage`.
- **Sequential Row Index (`#` column):** **Never** render raw database `id` as the `#` column. Always compute the page-aware index with `getRowIndex`:
  ```tsx
  import { DataTable, getRowIndex } from "@/components/crud/DataTable";

  {
    id: "index",
    header: "#",
    cell: ({ row }) => getRowIndex(page, data?.meta?.per_page ?? 10, row.index),
  }
  ```

---

## 2. URL Filters, Search & Pagination

Keep list state in the URL via `useSearchParams()` from `react-router-dom` so reloads and back-navigation preserve filters:

1. **Read Params in the Page Component:**
   ```tsx
   const [searchParams, setSearchParams] = useSearchParams();
   const page = Number(searchParams.get("page") ?? "1") || 1;
   const search = searchParams.get("search") ?? "";
   const status = searchParams.get("status") ?? "";
   ```
2. **Pass All Params to `useQuery`:**
   Include every filter/search/page param in both the React Query `queryKey` and the `api.ts` `URLSearchParams` builder so changing any filter refetches cleanly.
3. **Page Change Handler:**
   Update `page` in `searchParams` while preserving existing filter params.
4. **Toolbar (`topContent`):**
   Render `<UrlSearch>` and `<UrlFilter>` inside `DataTable`'s `topContent` slot:
   ```tsx
   topContent={
     <div className="flex flex-wrap items-center gap-3">
       <UrlSearch placeholder={t("searchPlaceholder")} />
       <UrlFilter
         filterKey="status"
         placeholder={t("filterStatus")}
         options={[
           { label: t("active"), value: "1" },
           { label: t("inactive"), value: "0" },
         ]}
       />
     </div>
   }
   ```
   (`UrlSearch` is debounced and automatically resets `page=1` on change.)

---

## 3. Row Actions & Delete Confirmation

1. **`<TableActionMenu>` (`@/components/crud/TableActionMenu`):**
   Render Details, Edit, and Delete actions in the `actions` column with exact `permission` strings:
   ```tsx
   <TableActionMenu
     items={[
       {
         text: tCommon("details"),
         href: `/listings/show/${row.original.id}`,
         icon: <Eye className="h-4 w-4" />,
         permission: "show-listings",
       },
       {
         text: tCommon("edit"),
         href: `/listings/update/${row.original.id}`,
         icon: <Pencil className="h-4 w-4" />,
         permission: "update-listings",
       },
       {
         text: tCommon("delete"),
         onClick: () => setDeleteTarget(row.original),
         icon: <Trash2 className="h-4 w-4" />,
         variant: "destructive",
         permission: "delete-listings",
       },
     ]}
   />
   ```
2. **`<DeleteConfirmDialog>` (`@/components/crud/DeleteConfirmDialog`):**
   - Never delete immediately on menu click.
   - Store `deleteTarget` in component state, render `<DeleteConfirmDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)} onConfirm={handleDelete} isPending={deleteMutation.isPending} />`, and call `useDelete[Feature]()` only when confirmed.

---

## 4. Inline Status Toggles

Use `<StatusToggle>` (`@/components/crud/StatusToggle`) for boolean toggle endpoints (`PATCH .../toggle-active`, `toggle-ban`, `toggle-status`, `toggle-feature`):
- Verify the exact HTTP method (`PATCH` or `POST`) and endpoint path in `docs/api-audit/`.
- Guard or disable while `isPending` (and optionally check `update-[feature]` permission).
- Fire `toast.success` / `toast.error` and `invalidateQueries` inside the mutation hook.

---

## 5. Pre-Completion Cleanup

Remove any temporary placeholder badges, hardcoded sample rows, `console.log`, or "TODO" text before marking a page complete.
