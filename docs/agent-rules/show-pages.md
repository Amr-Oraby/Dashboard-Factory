# Entity Detail / Show Pages

> Read this before building `/[feature]/show/:id` pages.

---

## 1. Route, Params & Guards

- Register the route in `src/App.tsx` as `/[feature]/show/:id` inside `<ProtectedRoute>` + `<DashboardLayout>`.
- Read the ID synchronously via React Router:
  ```tsx
  const { id } = useParams<{ id: string }>();
  ```
- Wrap the page return in `<PermissionGuard permission="show-[feature]">` (check exact permission string in `docs/MASTER_PLAN.md`).

---

## 2. Verify Endpoint & Response Shape

Before writing the query hook or JSX:
1. Check `docs/api-audit/endpoints/<domain>.md` for the **exact** single-item path — Laravel APIs frequently mix singular vs. plural paths (e.g., `/api/admin/listing/:id` vs. `/api/admin/listings/:id`).
2. Verify the exact JSON shape in `types.ts`:
   - Handle nullable fields (`| null`) safely in JSX (fallback to `"-"` or `tCommon("notProvided")`).
   - Check whether localized fields come back as top-level translated strings, nested `ar`/`en` objects, or a `translations` array.

---

## 3. Standard Show Page Layout

Follow a clean, scannable layout using Shadcn `Card`, `Badge`, and `lucide-react` icons:

1. **Loading State:**
   Centered spinner while `isLoading` is true:
   ```tsx
   if (isLoading) {
     return (
       <div className="flex min-h-[320px] items-center justify-center">
         <Loader2 className="h-8 w-8 animate-spin text-primary" />
       </div>
     );
   }
   ```
2. **Error / Not Found State:**
   If `isError || !item`, render a translated Not Found / Error state with a back link to `/[feature]`.
3. **Compact Header:**
   - Back button (`ArrowLeft` / logical directional icon or `Link` to `/[feature]`).
   - Optional avatar/thumbnail image (with fallback icon).
   - Entity title, `#ID` metadata, and status `<Badge>` (`success`, `destructive`, `secondary`, etc.).
   - Optional Edit `<Button asChild>` linking to `/[feature]/update/${id}`, wrapped in `<PermissionGuard permission="update-[feature]" type="element">`.
4. **Detail Cards Grid:**
   - Responsive `grid grid-cols-1 md:grid-cols-2 gap-4`.
   - Use `<Card>`, `<CardHeader>`, `<CardTitle>`, and `<CardContent>` with `lucide-react` icons (`Mail`, `Phone`, `Calendar`, `MapPin`, `Tag`, etc.) for grouped fields (Basic Info, Localized AR/EN Details, Relations/Metadata, Media Gallery).
   - Use logical RTL/LTR spacing (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) everywhere.
