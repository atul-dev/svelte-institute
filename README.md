# Digitrum website

One-page, mobile-first marketing site for **Digitrum Computer & Digital Marketing Academy**, Dehradun.
Built with **SvelteKit 2 + Svelte 5 (runes)**, **Tailwind CSS 3** and **TypeScript**, and fully
**prerendered** to static HTML (`@sveltejs/adapter-static`) — no backend, no database.

The full spec it was built from is in [`docs/`](docs/README.md).

## Design

- **Logo:** the original Digitrum logo in its own navy `#012360` and orange `#F77601`
  (navy turns white on dark backgrounds such as the footer). The original images are in
  `docs/brand/`. They were traced into vector shapes (`static/brand/digitrum-mark.svg`,
  `static/brand/digitrum-wordmark.svg`), with each shape tagged `navy` or `orange`, so the logo
  stays sharp at any size and its colours are set in code rather than baked into a picture.
  To change logo colours, edit `NAVY` / `ORANGE` / `COLORS` in `scripts/brand.mjs`, then run:
  `node scripts/brand-components.mjs` (site logo: `LogoMark.svelte` + `LogoWordmark.svelte`),
  `node scripts/brand-lockups.mjs` (`static/brand/digitrum-logo*.svg`),
  `node scripts/brand-icons.mjs` (favicon, iPhone icon) and
  `node scripts/process-photos.mjs <photos-folder>` (link-preview image).
- **Colours:** ink `#0E1530` (`ink`), indigo `#4F46E5` (`brand-*`) and amber `#FBBF24` (`accent-*`)
  on a warm paper `#FAF7F2` background. Defined in `tailwind.config.js`.
- **Buttons** (`src/app.css`, the `.btn-*` classes): `btn-primary` (indigo — Enquire / Join now,
  Get directions), `btn-navy` (solid ink — Enquire in the top bar), `btn-accent`
  (amber — Book a free demo on the dark band) and `btn-outline` (View details, See courses).
  Ticks are green (`emerald-500`). See "Trying other button colours" below.
- **Type:** Bricolage Grotesque (headings) + Plus Jakarta Sans (body), from Google Fonts.
- **Motif:** a subtle dot grid and small amber "pixels", echoing the logo.

### Trying other button colours

All button colours are in one place, `src/app.css`:

```css
.btn-primary { @apply bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700; }
```

- Swap a colour name for another [Tailwind colour](https://v3.tailwindcss.com/docs/customizing-colors)
  (`bg-teal-600`, `hover:bg-teal-700`, ...) or any hex code in square brackets
  (`bg-[#012360] hover:bg-[#0A3A85]`). `bg-` is the fill, `text-` the label, `hover:bg-` the
  colour under the mouse.
- To change the whole theme at once, edit the `brand` (indigo), `accent` (amber) or `ink`
  values in `tailwind.config.js`; every button, link and highlight using them follows.
- Run `npm run dev` and open the link it prints: the page updates as soon as you save.
- Keep enough contrast between fill and label (dark text on light fills, white on dark);
  `npm run test:e2e` runs an accessibility check that flags low contrast.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site → build/
npm run preview    # serve build/ on http://localhost:4173
```

| Script | What it does |
|---|---|
| `npm run check` | Type-check Svelte + TS |
| `npm test` | Unit tests (Vitest + Testing Library): data rules, components, page flows |
| `npm run test:e2e` | Playwright on iPhone 14, Pixel 7 and desktop, incl. axe accessibility checks |
| `npm run images` | Create any missing placeholder images (`-- --force` to redo all) |

## Architecture

```
src/
  app.html  app.css              page shell, fonts, global styles
  lib/
    data/                        ← all site content lives here
      institute.json  courses.json  features.json  location.json  hero-image.json
      index.ts                   typed exports + derived links (Maps, WhatsApp, tel)
      types.ts
    seo.ts                       title, description, JSON-LD
    components/                  one file per UI block (Hero, CoursesGrid, sheets, navs…)
    icons/                       one tiny SVG component per icon
  routes/
    +page.svelte                 the page: shared state + wiring
    +layout.ts                   prerender everything
    robots.txt/  sitemap.xml/    generated at build time
static/                          images, favicon (served as-is)
e2e/                             Playwright acceptance tests
docs/                            the original rebuild spec
```

- **Content edits**: change the JSON in `src/lib/data/`. The page, course filter chips, menus, footer
  and SEO data all update from it. Tests guard the business rules (no prices, one phone number, etc.).
- **State**: four `$state` values in `+page.svelte` (contact sheet, enquiry course, active section,
  course details). No stores, no router.

## Images

Photos are from [Unsplash](https://unsplash.com/license) (free for commercial use, no attribution
required). Swap in real photos of the institute any time:

```bash
node scripts/process-photos.mjs path/to/folder   # hero.jpg + <course-id>.jpg, any size
```

It crops and compresses them into `static/images/` (courses 800×500 WebP, hero at 4 widths, and the
1200×630 link-preview `og.jpg`). `npm run images -- --force` restores the generated placeholders.

| Image | Unsplash photo |
|---|---|
| hero, og.jpg | `photo-1522202176988-66273c2fd55f` |
| computer-basic-to-advance | `photo-1531482615713-2afd69097998` |
| ccc | `photo-1434030216411-0b793f4b4173` |
| dca | `photo-1524178232363-1fb2b075b655` |
| adca | `photo-1513258496099-48168024aec0` |
| digital-marketing | `photo-1557838923-2985c318be48` |
| ai-tools-prompt-engineering | `photo-1677442136019-21780ecad995` |
| power-bi-data-analytics | `photo-1551288049-bebda4e38f71` |
| tally-prime-gst | `photo-1554224154-26032ffc0d07` |
| python | `photo-1526379095098-d400fd0bf935` |
| java | `photo-1555066931-4365d14bab8c` |
| cpp | `photo-1461749280684-dccba630e2f6` |

(Each is at `https://images.unsplash.com/<id>`.)

## Deploying (free)

`npm run build` outputs a plain static site in `build/`. Asset paths are relative, so it works at a
domain root or a sub-path.

**GitHub Pages** — `.github/workflows/deploy.yml` builds and deploys every push to the default branch.
1. Pages is free for **public** repositories (private ones need a paid GitHub plan): make the repo
   public in *Settings → General → Danger zone*, or use one of the hosts below.
2. *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.
3. Push (or run the workflow by hand). The site appears at `https://<user>.github.io/<repo>/`.
4. Custom domain (www.digitrum.in, DNS at Hostinger):
   - DNS: four `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
     `185.199.111.153`, and a `CNAME` for `www` → `<user>.github.io` (remove any other `@` A/AAAA
     records and any other `www` record).
   - Verify the domain under your GitHub profile *Settings → Pages* (protects against takeover).
   - Repo *Settings → Pages → Custom domain:* `www.digitrum.in`, then tick **Enforce HTTPS**.
   - Re-run the deploy workflow: it asks Pages for the base path, so it now builds for the domain root.

**Free hosts that also work with a private repo** — Cloudflare Pages, Netlify or Vercel: import the
GitHub repo, build command `npm run build`, output directory `build`.

The canonical URL in the page head is `https://www.digitrum.in/` (from `institute.json → website`).

## Changes from the original spec (docs/)

- New visual design and logo (above); hero is a split layout instead of a full-bleed photo.
- Course durations removed everywhere (data, cards, menus, details) and the
  "New batch starts Monday" badge removed.

## To confirm with the client

- Course schedules are typical values.
- Opening hours are not yet in the JSON-LD.
