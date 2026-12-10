# Digitrum website

One-page, mobile-first marketing site for **Digitrum Computer & Digital Marketing Academy**, Dehradun.
Built with **SvelteKit 2 + Svelte 5 (runes)**, **Tailwind CSS 3** and **TypeScript**, and fully
**prerendered** to static HTML (`@sveltejs/adapter-static`) — no backend, no database.

The full spec it was built from is in [`docs/`](docs/README.md).

## Design

- **Logo:** the Digitrum logo (pixelated "D" with a play button), recoloured to the site palette:
  an indigo gradient "D" with an amber play button, wordmark DIGI ink + TRUM indigo. The
  originals (navy/orange) are in `docs/brand/`; vector traces are in `static/brand/`
  (`digitrum-mark.svg` and `digitrum-wordmark.svg` are the source traces; `digitrum-logo.svg`,
  `digitrum-logo-white.svg` and the `-indigo` files are recoloured exports). Colours live in
  `scripts/brand.mjs`; `node scripts/brand-components.mjs` rebuilds `LogoMark.svelte` +
  `LogoWordmark.svelte` (pass `dark` for the white version) and `node scripts/brand-icons.mjs`
  rebuilds the favicon and iPhone icon.
- **Colours:** ink `#0E1530` (`ink`), indigo `#4F46E5` (`brand-*`) and amber `#FBBF24` (`accent-*`)
  on a warm paper `#FAF7F2` background. Defined in `tailwind.config.js`.
- **Buttons** (`src/app.css`): `btn` + `btn-primary` (indigo — every main action: Enquire,
  Join now, Get directions), `btn-navy` (solid ink), `btn-accent` (amber, only on the dark
  "Book a free demo" band) or `btn-outline` (View details, See courses). Ticks are green (`emerald-500`).
- **Type:** Bricolage Grotesque (headings) + Plus Jakarta Sans (body), from Google Fonts.
- **Motif:** a subtle dot grid and small amber "pixels", echoing the logo.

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
