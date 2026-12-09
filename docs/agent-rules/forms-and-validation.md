# Forms, Validation & Media Uploads

> Read this before creating `schemas.ts`, `Create[Feature]Modal.tsx`, or `Update[Feature]Page.tsx`.

---

## 1. Strict Zod + `react-hook-form` Rules

To keep `@hookform/resolvers/zod` strictly typed without `any` or type mismatches, follow all 5 rules:

1. **NO `z.coerce`** (e.g., never `z.coerce.number()`). Accept `z.union([z.string(), z.number()])` with `.refine(...)`, and cast/convert explicitly inside `onSubmit`.
2. **NO `.transform()`** inside form schemas.
3. **NO `.default()`** inside form schemas — set all default values exclusively in `useForm({ defaultValues: { ... } })`.
4. Cast `handleSubmit((data) => onSubmit(data as unknown as FormValues))` when TypeScript requires alignment with `zodResolver`.
5. Always export the inferred type: `export type CreateFormValues = z.infer<typeof createSchema>`.

Example:
```ts
export const createSchema = z.object({
  ar_name: z.string().trim().min(1, "required"),
  en_name: z.string().trim().min(1, "required"),
  price: z
    .union([z.string(), z.number()])
    .refine((v) => String(v).trim() !== "" && !Number.isNaN(Number(v)) && Number(v) >= 0, {
      message: "invalidNumber",
    }),
  image: z.any().optional(),
});

export type CreateFormValues = z.infer<typeof createSchema>;
```

---

## 2. Create Modal vs. Create Page

- **Standard Create Modal (`Create[Feature]Modal.tsx`):**
  - Use pure Shadcn/Radix `Dialog` (`<DialogTrigger asChild>` — never legacy `@base-ui` props).
  - Gate the trigger button with `<PermissionGuard permission="create-[feature]" type="element">`.
  - Use a responsive grid (`grid grid-cols-1 md:grid-cols-2 gap-4`) for multi-field forms.
  - On mutation success: `reset()`, close the dialog (`setOpen(false)`), and let the hook show `toast.create` + invalidate the list query.
- **Large / Multi-Section Forms:** Use a dedicated `/[feature]/create` page with the same grid, validation, and redirect-on-success pattern.

---

## 3. Bilingual Fields & Media Uploads

- **Bilingual Inputs (`<BilingualFields>`):**
  Use `@/components/crud/BilingualFields` for paired Arabic and English inputs (`ar[name]` / `en[name]`). Verify exact bracket/nested payload keys in `docs/api-audit/`.
- **Media Upload (`<MediaUploadField>`):**
  Use `@/components/crud/MediaUploadField`, which provides built-in image preview and remove controls:
  - `mode="file"`: stores `File | File[]` in form state and appends it to `FormData` on submit.
  - `mode="hash"`: uploads immediately to the media endpoint (e.g. `POST /api/media/upload`) and returns the `hash` string + preview URL.

---

## 4. Update Pages (`/[feature]/update/:id`)

1. Read `const { id } = useParams<{ id: string }>()` and fetch the record with `use[Feature](id)`.
2. Handle loading (`Loader2`) and error/not-found states before rendering the form.
3. Populate existing values with `useEffect` + `reset(...)` once `data` arrives:
   ```tsx
   useEffect(() => {
     if (!data) return;
     reset({
       ar_name: data.ar?.name ?? "",
       en_name: data.en?.name ?? "",
       price: String(data.price ?? ""),
     });
   }, [data, reset]);
   ```
4. **Optional Media on Update:** Keep file/image fields optional (`z.any().optional()`) on update schemas; display the existing image URL as initial preview and only send a new file/hash if the user selected one.
5. **Laravel `FormData` Updates:** Send `POST` with `formData.append("_method", "put")` when submitting `FormData`.
6. **Dual Cache Invalidation:** On update success, invalidate **both** the list query (`["[features]"]`) and the detail query (`["[feature]", id]`), and trigger `toast.success`.
