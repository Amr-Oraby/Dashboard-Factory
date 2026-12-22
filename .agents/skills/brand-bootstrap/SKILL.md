---
name: brand-bootstrap
description: Day-0 client branding runbook for Dashboard-Factory v2 — collect brand assets, configure CSS tokens via /appearance or src/index.css and theme-types.ts, update app titles and login imagery, and verify AR/EN light/dark modes.
---

# Brand Bootstrap (Day-0 Client Branding)

Use this skill when cloning Dashboard-Factory v2 for a new client or rebranding an existing deployment.

---

## Step 1: Collect Client Brand Inputs

Gather these 6 items from the client or design brief before editing any code:

1. **Primary color hex** (e.g., `#1E40AF`) — drives primary buttons, active sidebar items, and the `.brand-gradient` hero KPI surface.
2. **Brand accent hex** (e.g., `#D97706`) — drives secondary highlights, accent rings, and decorative gradients.
3. **App name (AR & EN)** — exact Arabic and English dashboard titles for the browser tab, sidebar brand header, and login screen.
4. **Logo assets** — light-mode and dark-mode friendly SVG/PNG mark (plus compact favicon).
5. **Login hero image** — high-resolution background/side visual saved under `public/login-bg.*` (e.g., `public/login-bg.jpg` or `public/login-bg.webp`).
6. **Public website URL** — set as `VITE_WEBSITE_URL` in `.env` (and `.env.example` placeholder) for "Visit Website" / external links.

---

## Step 2: Configure Design Tokens

Choose **Option A** (fastest, visual) or **Option B** (direct code edit):

### Option A: Appearance & Style Studio (`/appearance`)
1. Run the app locally and navigate to `/appearance` (`src/pages/AppearancePage.tsx`).
2. Enter the client's **primary** and **brand-accent** colors and tune surface radius, contrast, and sidebar styling while previewing live in both **Light** and **Dark** modes.
3. Click **Export CSS Tokens**.
4. Paste the exported `:root` and `.dark` token blocks into `src/index.css`.
5. Mirror the default configuration values inside `DEFAULT_THEME_CONFIG` in `src/lib/theme-types.ts` so fresh users (with empty `localStorage`) load the client brand immediately.

### Option B: Direct Token Checklist
Update both light and dark scopes carefully:
- `src/index.css`:
  - Update `:root` tokens (`--primary`, `--primary-foreground`, `--brand-accent`, `--ring`, and chart/gradient stops).
  - Update `.dark` tokens ensuring readable contrast (`>= 4.5:1` for text on surfaces and buttons).
  - Verify `.brand-gradient` looks balanced in both light and dark modes.
- `src/lib/theme-types.ts`:
  - Update `DEFAULT_THEME_CONFIG` so initial runtime defaults match `src/index.css`.

---

## Step 3: Update App Metadata, Copy & Assets

1. **`index.html`:**
   - Update `<title>` to the client app name.
   - Update the favicon `<link rel="icon" ...>` path to the client mark.
2. **Translations (`src/messages/{ar,en}/common.json`):**
   - Update `app.title` (and any tagline/footer keys) in **both** Arabic (`ar`) and English (`en`).
3. **Environment (`.env` / `.env.example`):**
   - Set `VITE_WEBSITE_URL` to the client's public website URL.
   - Verify `VITE_API_BASE_URL` matches the client's API environment (never commit real secrets).
4. **Login hero image:**
   - Replace `public/login-bg.*` with the client image and ensure `src/pages/LoginPage.tsx` references the exact filename/extension.
5. **Logo component / sidebar header:**
   - Swap the logo mark in the sidebar/login layout and verify it scales cleanly in both expanded and collapsed sidebar states.

---

## Step 4: Dual-Theme & Bilingual Verification

Verify all 4 combinations before handing off the branded starter:

| Mode | Locale | Check |
| :--- | :--- | :--- |
| Light | Arabic (`ar`, RTL) | Primary/accent contrast, `.brand-gradient`, logo legibility, login hero crop |
| Dark | Arabic (`ar`, RTL) | Dark surfaces, border visibility, readable button text, no washed-out gradients |
| Light | English (`en`, LTR) | `app.title`, font alignment, sidebar icon/label spacing |
| Dark | English (`en`, LTR) | Full contrast, autofill styling on login inputs |

Run the verification gate:
```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

---

## Output Checklist

- [ ] Client primary & brand-accent hex applied to `:root` and `.dark` in `src/index.css`.
- [ ] `DEFAULT_THEME_CONFIG` updated in `src/lib/theme-types.ts`.
- [ ] `index.html` title and favicon updated.
- [ ] `src/messages/{ar,en}/common.json` (`app.title`) updated in both languages.
- [ ] `public/login-bg.*` replaced and renders cleanly.
- [ ] `VITE_WEBSITE_URL` configured.
- [ ] Light/Dark + AR/EN visually checked and verification commands pass with 0 errors.
