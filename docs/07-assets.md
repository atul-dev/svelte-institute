# 7. Assets

Copy `public/` to the Svelte project's `static/` unchanged. Paths stay the same (`/images/...`).

## Inventory

| Path | Size | Use |
|---|---|---|
| `/favicon.svg` | 0.4 KB | Tab icon: blue gradient circle (`#3b82f6` → `#1d4ed8`) with a white serif **D** |
| `/apple-touch-icon.png` | 3.9 KB | iOS home-screen icon; also the JSON-LD `logo` |
| `/images/hero-640.webp` | 23 KB | Hero, 640w |
| `/images/hero-1080.webp` | 47 KB | Hero, 1080w |
| `/images/hero-1600.webp` | 82 KB | Hero, 1600w (the `src` fallback) |
| `/images/hero-2000.webp` | 118 KB | Hero, 2000w |
| `/images/og.jpg` | 101 KB | Link preview, 1200×630 |
| `/images/courses/<id>.webp` | 15–75 KB each | Course cards and details, 800×500 |

The 11 course images: `computer-basic-to-advance`, `ccc`, `dca`, `adca`, `digital-marketing`,
`ai-tools-prompt-engineering`, `power-bi-data-analytics`, `tally-prime-gst`, `python`, `java`, `cpp`.
Each file name equals the course `id`.

## Rules

- Course images: 800×500 WebP, keep under ~100 KB. Shown at `aspect-[16/10]` on cards and `aspect-[16/9]`
  in the details sheet, both `object-cover`.
- Hero: same photo at 4 widths, `sizes="100vw"`, loaded eagerly with `fetchpriority="high"` and preloaded in `<head>`.
- Never reference remote image URLs (tested).
- Real photos of the classroom and students would be better than stock; swap files in place.

## Reference only (not deployed)

- `src/data/board.jpg`: photo of the institute's signboard. It lists the official name, "Certified &
  Authorized Training Centre", www.digitrum.in, +91 8744075807 and the course groups. Two things on
  the board are deliberately **not** on the site: "Spoken English (for kids)" and "AI-enabled learning
  in every course".

## Photo credits

All current photos are from Unsplash ([licence](https://unsplash.com/license): free for commercial
use, no attribution required).

| File | Source |
|---|---|
| hero-*.webp, og.jpg | https://images.unsplash.com/photo-1522202176988-66273c2fd55f |
| computer-basic-to-advance | https://unsplash.com/photos/people-working-at-university-computer-workspace-bK5t_WPETow |
| ccc | https://images.unsplash.com/photo-1434030216411-0b793f4b4173 |
| dca | https://unsplash.com/photos/a-woman-showing-a-woman-something-on-the-laptop-ukDFRP2RNA0 |
| adca | https://images.unsplash.com/photo-1513258496099-48168024aec0 |
| digital-marketing | https://unsplash.com/photos/digital-marketing-artwork-on-brown-wooden-surface-SB0WARG16HI |
| ai-tools-prompt-engineering | https://images.unsplash.com/photo-1677442136019-21780ecad995 |
| power-bi-data-analytics | https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00 |
| tally-prime-gst | https://unsplash.com/photos/person-holding-paper-near-pen-and-calculator-xoU52jUVUXA |
| python | https://images.unsplash.com/photo-1526379095098-d400fd0bf935 |
| java | https://images.unsplash.com/photo-1555066931-4365d14bab8c |
| cpp | https://images.unsplash.com/photo-1461749280684-dccba630e2f6 |
