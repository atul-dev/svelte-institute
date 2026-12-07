# 6. SEO

Local SEO for "computer courses in Dehradun"-type searches, plus good link previews on WhatsApp and
Facebook. In the React site, the static tags are written in `index.html` and the rest is generated at
build time by `seoPlugin` in `vite.config.js` from the data files. In SvelteKit, put them in
`+layout.svelte`/`+page.svelte` `<svelte:head>` and prerender the page (see
[09-svelte-migration.md](09-svelte-migration.md#seo)).

`SITE_URL` = `website` with exactly one trailing slash = `https://www.digitrum.in/`.

## Static head

```html
<html lang="en">
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#fafaf9" />
<meta name="description" content="Digitrum, Dehradun: computer, CCC, DCA, ADCA, digital marketing, AI tools, Power BI, Tally with GST, Python, Java &amp; C++ courses. Free demo class." />
<title>Computer &amp; Digital Marketing Courses in Dehradun | Digitrum</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

## Generated head (current build output)

```html
<link rel="canonical" href="https://www.digitrum.in/">
<link rel="preload" as="image" href="/images/hero-1600.webp"
      imagesrcset="/images/hero-640.webp 640w, /images/hero-1080.webp 1080w, /images/hero-1600.webp 1600w, /images/hero-2000.webp 2000w"
      imagesizes="100vw" fetchpriority="high">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Digitrum Computer & Digital Marketing Academy">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="https://www.digitrum.in/">
<meta property="og:title" content="{same as <title>}">
<meta property="og:description" content="{same as meta description}">
<meta property="og:image" content="https://www.digitrum.in/images/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{…}</script>
```

`og:image` must be an absolute URL. The hero preload uses the same `srcset`/`sizes` as the hero
`<img>`, so the browser fetches the hero image once, early (good for LCP).

## Structured data (JSON-LD)

The full current output is in [`data/structured-data.json`](data/structured-data.json). How it is built:

| Field | Source |
|---|---|
| `@type` | `["EducationalOrganization", "LocalBusiness"]` |
| `@id` | `{SITE_URL}#organization` |
| `name`, `description` | `institute.name`, `institute.tagline` |
| `url`, `image`, `logo` | `SITE_URL`, absolute `og.jpg`, absolute `apple-touch-icon.png` |
| `telephone` | `phoneE164` |
| `address` | `PostalAddress` parsed from the one-line address (below) |
| `geo` | `GeoCoordinates` from `lat`/`lng` |
| `hasMap` | `mapsLink` (omitted if empty) |
| `areaServed` | `city` |
| `sameAs` | `[instagramUrl]` |
| `hasOfferCatalog` | `OfferCatalog` "Courses", one `Offer` → `Course` per course: `name` = title, `description` = `overview ?? desc`, `teaches` = syllabus, `educationalLevel` = level, `provider` = `{ "@id": "…#organization" }` |

**Opening hours are deliberately left out** until the real hours are confirmed. No prices
(`Offer` has no `price`).

Escape `<` as `<` when inlining the JSON into the `<script>` tag.

### Address parsing

`"727J+4R3, New Canal Rd, Mothrowala, Dehradun, Uttarakhand 248121"`:

```js
function postalAddress(line) {
  const parts = line.split(',').map((p) => p.trim()).filter(Boolean);
  const statePin = parts.at(-1)?.match(/^(.+?)\s+(\d{6})$/);   // "Uttarakhand 248121"
  if (parts.length < 3 || !statePin)
    return { '@type': 'PostalAddress', streetAddress: line, addressCountry: 'IN' };
  return {
    '@type': 'PostalAddress',
    // drop the Google plus code (727J+4R3): it is not a street address
    streetAddress: parts.slice(0, -2).filter((p) => !/^[23456789CFGHJMPQRVWX]{4,}\+/i.test(p)).join(', '),
    addressLocality: parts.at(-2),
    addressRegion: statePin[1],
    postalCode: statePin[2],
    addressCountry: 'IN',
  };
}
```

→ street `New Canal Rd, Mothrowala`, locality `Dehradun`, region `Uttarakhand`, postcode `248121`.

## robots.txt

```
User-agent: *
Allow: /

Sitemap: https://www.digitrum.in/sitemap.xml
```

## sitemap.xml

One URL, `lastmod` = build date (`YYYY-MM-DD`):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.digitrum.in/</loc>
    <lastmod>2026-12-08</lastmod>
  </url>
</urlset>
```

## On-page SEO choices to keep

- One `<h1>`; its first line holds the keywords ("Computer & Digital Marketing Courses in Dehradun"),
  the slogan is the visual headline.
- Course titles are `<h3>`s with the emoji **outside** the heading.
- Course image alt text names the course, the institute and the city.
- Course details sheets and the desktop footer list every course by name.
- The page must be **server-rendered / prerendered HTML**, so crawlers and link-preview bots see the
  content without running JavaScript. (The React build is client-rendered with tags in the HTML
  head only, so a Svelte prerender is an improvement here.)
