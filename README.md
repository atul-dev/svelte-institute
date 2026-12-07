# Digitrum website

One-page, mobile-first marketing site for **Digitrum Computer & Digital Marketing Academy**, Dehradun.
Built with **SvelteKit 2 + Svelte 5 (runes)**, **Tailwind CSS 3** and **TypeScript**, and fully
**prerendered** to static HTML (`@sveltejs/adapter-static`) — no backend, no database.

The full spec it was built from is in [`docs/`](docs/README.md).

## Design

- **Logo:** a "D" whose top-right corner breaks into saffron pixels — learning meets digital.
  One SVG source: `src/lib/components/LogoMark.svelte` (also `static/favicon.svg`).
- **Colours:** paper `#FAF7F2` background, ink `#0E1530` text, indigo (Tailwind `indigo-600`) as the
  primary, saffron (`amber-400`) as the accent. Defined in `tailwind.config.js`.
- **Type:** Bricolage Grotesque (headings) + Plus Jakarta Sans (body), from Google Fonts.
- **Motif:** a subtle dot grid and small rounded "pixels" (section eyebrows, list bullets).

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

## Deploying (free)

`npm run build` outputs a plain static site in `build/`. Asset paths are relative, so it works at a
domain root or a sub-path.

**GitHub Pages** — `.github/workflows/deploy.yml` builds and deploys every push to the default branch.
1. Pages is free for **public** repositories (private ones need a paid GitHub plan): make the repo
   public in *Settings → General → Danger zone*, or use one of the hosts below.
2. *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.
3. Push (or run the workflow by hand). The site appears at `https://<user>.github.io/<repo>/`.
4. Custom domain later: add it under *Settings → Pages*, and set a repository variable `BASE_PATH`
   to an empty value.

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
