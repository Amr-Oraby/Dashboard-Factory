# Entity Detail / Show Pages

> Read this before building `/[feature]/show/:id` pages.

---

## 1. When to Use a Dedicated Show Page vs. Modal

- **Dedicated `/[feature]/show/:id` Page (default for rich entities):** Use a dedicated route whenever the entity has **> 6 fields**, **media/galleries/documents**, **nested relations/sub-tables**, or **audit logs / status diffs**.
- **Modal / Dialog:** Reserve compact view modals only for simple lookup entities (e.g., tags, units, short 3–6 field records with no media or nested tables).

---

## 2. Route, Params & Guards

- Register the route in `src/App.tsx` as `/[feature]/show/:id` inside `<ProtectedRoute>` + `<DashboardLayout>`.
- Read the ID synchronously via React Router:
  ```tsx
  const { id } = useParams<{ id: string }>();
  ```
- Wrap the page return in `<PermissionGuard permission="show-[feature]">` (check exact permission string in `docs/MASTER_PLAN.md`).

---

## 3. Verify Endpoint & Response Shape

Before writing the query hook or JSX:
1. Check `docs/api-audit/endpoints/<domain>.md` for the **exact** single-item path — Laravel APIs frequently mix singular vs. plural paths (e.g., `/api/admin/listing/:id` vs. `/api/admin/listings/:id`).
2. Verify the exact JSON shape in `types.ts` (do **not** assume it matches the list endpoint payload):
   - Handle nullable fields (`| null`) safely in JSX — always fall back to `—` (em-dash).
   - Check whether localized fields come back as top-level translated strings, nested `ar`/`en` objects, or a `translations` array.

---

## 4. Standard Bento Show Page Layout

Use the shared dashboard primitives under `@/components/dashboard/` so every detail page shares a cohesive, responsive bento layout:

1. **Loading State (`<ShowPageSkeleton />`):**
   Always render `@/components/dashboard/ShowPageSkeleton` instead of a bare spinner so the layout matches the loaded bento structure:
   ```tsx
   import { ShowPageSkeleton } from "@/components/dashboard/ShowPageSkeleton";

   if (isLoading) {
     return <ShowPageSkeleton />;
   }
   ```
2. **Error / Not Found State:**
   If `isError || !item`, render a translated Not Found / Error state with a back link to `/[feature]`.
3. **Compact Header:**
   - Back button (`ArrowLeft` / logical directional icon or `Link` to `/[feature]`).
   - Optional avatar/thumbnail image (with fallback icon).
   - Entity title, inline `<span dir="ltr">#{id}</span>` metadata, and semantic status `<Badge>` (`success`, `warning`, `info`, `destructive`, `secondary`).
   - Optional Edit `<Button asChild>` linking to `/[feature]/update/${id}`, wrapped in `<PermissionGuard permission="update-[feature]" type="element">`.
4. **Bento KPI Strip (`<KpiStatCard />`):**
   Render 3–4 summary metrics across `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4` using `@/components/dashboard/KpiStatCard` (`tone`: `"primary" | "success" | "warning" | "info" | "destructive"`, optional `variant="featured"` for the hero stat):
   ```tsx
   import { KpiStatCard } from "@/components/dashboard/KpiStatCard";

   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
     <KpiStatCard
       label={t("totalValue")}
       value={<span dir="ltr">{item.total_formatted}</span>}
       icon={Wallet}
       variant="featured"
     />
     <KpiStatCard label={t("status")} value={item.status_label} icon={Activity} tone="info" />
   </div>
   ```
5. **Detail Cards & Info Tiles (`<DetailInfoTile />`):**
   - Responsive `grid grid-cols-1 gap-6 lg:grid-cols-2` of Shadcn `<Card>` panels.
   - Inside each card, render a 2-column grid of `@/components/dashboard/DetailInfoTile` items (`tone`: `"primary" | "accent" | "muted"`).
   - Pass `ltr` on phone numbers, emails, URLs, IDs, SKUs, and formatted codes — `DetailInfoTile` automatically wraps non-empty values in an inline `<span dir="ltr">` and renders `—` for `null`, `undefined`, or `""`:
     ```tsx
     import { DetailInfoTile } from "@/components/dashboard/DetailInfoTile";

     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
       <DetailInfoTile icon={Phone} label={t("phone")} value={item.phone} ltr />
       <DetailInfoTile icon={Mail} label={t("email")} value={item.email} ltr tone="accent" />
       <DetailInfoTile icon={MapPin} label={t("city")} value={item.city_name} tone="muted" />
     </div>
     ```
   - Use logical RTL/LTR spacing (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) everywhere.
