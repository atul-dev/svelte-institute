# Digitrum website: rebuild docs

Everything needed to rebuild this site from scratch in **Svelte** (or any framework). It describes
the current React + Vite + Tailwind site in plain terms: what it shows, how it looks, how it behaves,
and how to check that a rebuild matches it.

## What the site is

A one-page, mobile-first, static marketing site for **Digitrum Computer & Digital Marketing Academy**,
a computer training institute in Dehradun. Visitors browse courses, read a course's syllabus, and
contact the institute through WhatsApp, a phone call or Instagram. There is no login, no backend,
no form submission and no prices.

## Read in this order

| # | File | What it covers |
|---|---|---|
| 1 | [01-overview.md](01-overview.md) | Purpose, audience, page structure, hard rules the site must keep |
| 2 | [02-content.md](02-content.md) | Every piece of copy on the page, section by section |
| 3 | [03-design-system.md](03-design-system.md) | Colours, fonts, fluid type scale, spacing, radii, shadows, animation, icons |
| 4 | [04-components.md](04-components.md) | Each component: markup, layout, props, states, phone vs desktop |
| 5 | [05-behaviour.md](05-behaviour.md) | App state, sheets, scroll spy, filters, WhatsApp and Maps links |
| 6 | [06-seo.md](06-seo.md) | `<head>` tags, Open Graph, JSON-LD, robots.txt, sitemap.xml |
| 7 | [07-assets.md](07-assets.md) | Image inventory, sizes, credits, favicon |
| 8 | [08-acceptance-tests.md](08-acceptance-tests.md) | Checklist the rebuild must pass (taken from the current test suites) |
| 9 | [09-svelte-migration.md](09-svelte-migration.md) | Recommended Svelte stack, file layout, React → Svelte mapping, code for the tricky parts |
| — | [icons.svg.md](icons.svg.md) | Raw SVG markup for all 13 icons |

## Data

[`data/`](data/) holds the site's content as JSON, exported from `src/data/*.js`. Copy these straight
into the Svelte project (or turn them back into `.js`/`.ts` modules).

| File | Source | Contents |
|---|---|---|
| `data/institute.json` | `INSTITUTE` in `src/data/instituteData.js` | Name, phone, WhatsApp, Instagram, address, hours, website |
| `data/features.json` | `FEATURES` | The "Why Digitrum" bullet list |
| `data/courses.json` | `COURSES` | All 11 courses, with syllabus, audience and outcomes |
| `data/location.json` | `src/data/locationData.js` | Map link, coordinates, and the three derived Google Maps URLs |
| `data/hero-image.json` | `src/data/heroImage.js` | Hero `src`, `srcset`, `sizes` and share image path |
| `data/structured-data.json` | built `dist/index.html` | The JSON-LD the current build emits, to check the rebuild against |

`scripts/export-data.mjs` regenerates all of these.

If the React data files change before the rebuild is done, regenerate the JSON rather than editing
it by hand (the export script is described in [09-svelte-migration.md](09-svelte-migration.md#regenerating-the-json)).

## Assets to copy as-is

- `public/` (all images, favicon, apple-touch-icon) → the Svelte project's `static/` folder.
- `src/data/board.jpg` is a photo of the institute's signboard: the source of truth for the
  institute name, phone number and course list. It is reference material and is not shown on the site.
