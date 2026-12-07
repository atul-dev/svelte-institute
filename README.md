# Digitrum website

One-page, mobile-first marketing site for **Digitrum Computer & Digital Marketing Academy**, Dehradun.
Built with **SvelteKit 2 + Svelte 5 (runes)**, **Tailwind CSS 3** and **TypeScript**, and fully
**prerendered** to static HTML (`@sveltejs/adapter-static`) — no backend, no database.

The full spec it was built from is in [`docs/`](docs/README.md).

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

`static/images/` currently holds **generated placeholder images** (the original photos were not in the
docs archive). Replace any file with a real photo of the same name and size — no code change needed:

- `images/hero-{640,1080,1600,2000}.webp` — hero, same photo at 4 widths
- `images/courses/<course-id>.webp` — 800×500, under ~100 KB
- `images/og.jpg` — 1200×630 link preview

## Deploying

`npm run build` outputs a plain static site in `build/`; host it anywhere (Vercel, Netlify,
Cloudflare Pages, GitHub Pages…). The canonical URL is `https://www.digitrum.in/` (from
`institute.json → website`).

## To confirm with the client

- Course durations and schedules are typical values.
- Opening hours are not yet in the JSON-LD.
- The hero badge "Admissions open · New batch starts Monday" is hard-coded in `Hero.svelte`.
