# 9. Rebuilding in Svelte

## Recommended stack

| Concern | React site today | Svelte rebuild |
|---|---|---|
| Framework | React 18, client-rendered | **Svelte 5** (runes) with **SvelteKit 2** |
| Output | `vite build` → `dist/` SPA | `@sveltejs/adapter-static`, whole site **prerendered** to HTML → `build/` |
| Styling | Tailwind 3.4 | **Tailwind 3.4** first, so every class in these docs copies over unchanged. Move to v4 later with `npx @tailwindcss/upgrade` if wanted (v4 renames some utilities, e.g. `shadow-sm` → `shadow-xs`, `bg-gradient-to-r` → `bg-linear-to-r`, `outline-none` → `outline-hidden`) |
| SEO tags | custom Vite plugin | `<svelte:head>` + prerendered `robots.txt` / `sitemap.xml` routes |
| Unit tests | Vitest + @testing-library/react | Vitest + `@testing-library/svelte` |
| E2E | Playwright | Playwright, same spec file (change the web server command and port) |
| Icons | inline SVG components | one `.svelte` file per icon, or a single `Icon.svelte` with a `name` prop |

Prerendering is a real upgrade: the course list, headings and links are in the HTML, so search
engines and link-preview bots read them without running JavaScript.

## Setup

```bash
npx sv create digitrum            # SvelteKit minimal, TypeScript, add: vitest, playwright
cd digitrum
npm i -D @sveltejs/adapter-static tailwindcss@3 postcss autoprefixer @axe-core/playwright @testing-library/svelte @testing-library/jest-dom jsdom
npx tailwindcss init -p
```

- Copy `public/*` → `static/`.
- Copy `docs/data/*.json` → `src/lib/data/`.
- Copy `tailwind.config.js` from this repo, changing `content` to `['./src/**/*.{html,svelte,js,ts}']`.
- Copy `src/index.css` → `src/app.css` and import it in `src/routes/+layout.svelte`.

`svelte.config.js`:

```js
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  preprocess: vitePreprocess(),
  kit: { adapter: adapter() },
};
```

`src/routes/+layout.ts`:

```ts
export const prerender = true;
export const trailingSlash = 'always';   // so the canonical URL is exactly https://www.digitrum.in/
```

`src/app.html` (static head from [06-seo.md](06-seo.md)):

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#fafaf9" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <link rel="icon" href="%sveltekit.assets%/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="%sveltekit.assets%/apple-touch-icon.png" />
    %sveltekit.head%
  </head>
  <body data-sveltekit-preload-data="hover">
    <div style="display: contents">%sveltekit.body%</div>
  </body>
</html>
```

## File layout

```
src/
  app.html
  app.css                      ← from src/index.css
  lib/
    data/
      institute.json  features.json  courses.json  location.json  hero-image.json
      location.ts              ← derived Maps URLs (or use location.json → derived)
      types.ts                 ← Course type from 02-content.md
    seo.ts                     ← SITE_URL, postalAddress(), structuredData()
    components/
      Logo.svelte  SectionHeading.svelte  SkeletonImage.svelte
      Hero.svelte  CoursesGrid.svelte  AboutSection.svelte  LocationMap.svelte  Footer.svelte
      TopNav.svelte  BottomNav.svelte
      BottomSheet.svelte  ContactSheet.svelte  CourseSheet.svelte
    icons/
      Home.svelte  BookOpen.svelte  Info.svelte  Message.svelte  Phone.svelte  Close.svelte
      Clock.svelte  Calendar.svelte  MapPin.svelte  ArrowRight.svelte  Check.svelte
      Instagram.svelte  WhatsApp.svelte
  routes/
    +layout.svelte  +layout.ts  +page.svelte
    robots.txt/+server.ts
    sitemap.xml/+server.ts
static/                         ← copy of public/
tests/ or e2e/                  ← Playwright spec
```

## React → Svelte 5 cheat sheet

| React | Svelte 5 |
|---|---|
| `function X({ a, b = 1 })` | `let { a, b = 1 } = $props();` |
| `useState(x)` | `let v = $state(x);` |
| derived value in render | `const v = $derived(expr);` |
| `useEffect(() => {...; return cleanup}, [deps])` | `$effect(() => {...; return cleanup;});` (deps are tracked automatically) |
| `useEffect(..., [])` (mount only) | `onMount(() => {...})` or an `$effect` that reads no state |
| `useRef` on an element | `let el; <img bind:this={el}>` |
| `useCallback` | not needed |
| `className` | `class` (and `class:active={cond}` or template strings for toggles) |
| `onClick={fn}` | `onclick={fn}` |
| `{cond && <X/>}` / ternary | `{#if cond}<X/>{:else}…{/if}` |
| `{list.map(i => <li key={i.id}>)}` | `{#each list as i (i.id)}<li>…</li>{/each}` |
| `children` prop | `let { children } = $props();` … `{@render children?.()}` |
| element-valued prop (`footer={<div/>}`) | snippet prop: `{#snippet footer()}…{/snippet}` passed inside the component tag |
| `<>…</>` | not needed |
| `fetchpriority` / `srcSet` | `fetchpriority` / `srcset` (plain HTML attribute names) |
| `referrerPolicy`, `allowFullScreen` | `referrerpolicy`, `allowfullscreen` |
| `strokeWidth` etc. in SVG | `stroke-width` etc. |
| `window` listeners in effects | `<svelte:window onscroll={…} onkeydown={…} bind:scrollY={y} />` |

## The page (`src/routes/+page.svelte`)

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import TopNav from '$lib/components/TopNav.svelte';
  import BottomNav from '$lib/components/BottomNav.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import CoursesGrid from '$lib/components/CoursesGrid.svelte';
  import AboutSection from '$lib/components/AboutSection.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import ContactSheet from '$lib/components/ContactSheet.svelte';
  import CourseSheet from '$lib/components/CourseSheet.svelte';
  import Seo from '$lib/components/Seo.svelte';
  import type { Course } from '$lib/data/types';

  let sheetOpen = $state(false);
  let enquiryCourse = $state('');
  let activeId = $state('home');
  let detailCourse = $state<Course | null>(null);

  // course (optional) prefills the WhatsApp message; '' resets it for general enquiries
  const openContact = (course = '') => { enquiryCourse = course; sheetOpen = true; };
  const closeContact = () => (sheetOpen = false);
  const openDetails = (c: Course) => (detailCourse = c);
  const closeDetails = () => (detailCourse = null);
  const enquireFromDetails = (title: string) => { detailCourse = null; openContact(title); };
  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Scroll spy: highlight the nav item for the section in the middle band of the screen
  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) activeId = e.target.id; }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['home', 'courses', 'about'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  });
</script>

<Seo />

<div class="min-h-screen bg-stone-50">
  <TopNav {activeId} onContact={() => openContact()} onDetails={openDetails} />
  <main>
    <Hero onContact={() => openContact()} />
    <CoursesGrid onEnquire={openContact} onDetails={openDetails} />
    <AboutSection onContact={() => openContact()} />
    <Footer onDetails={openDetails} />
  </main>
  <BottomNav {activeId} onNavigate={scrollToSection} onContact={() => openContact()} />
  <CourseSheet course={detailCourse} onClose={closeDetails} onEnquire={enquireFromDetails} />
  <ContactSheet open={sheetOpen} course={enquiryCourse} onClose={closeContact} />
</div>
```

Note `onContact={() => openContact()}`, not `onContact={openContact}`: passing the function directly
would hand it the click event as the "course" argument.

## BottomSheet

A direct port of the class-based animation keeps the exact easing and the different phone/desktop
motion (the tests measure the `.pointer-events-auto` panel).

```svelte
<script lang="ts">
  import type { Snippet } from 'svelte';

  let { open, onClose, label, children, footer }: {
    open: boolean; onClose: () => void; label: string;
    children: Snippet; footer?: Snippet;
  } = $props();

  let mounted = $state(open);
  let shown = $state(false);

  // mount → slide in (after 20ms) / slide out → unmount (after 300ms)
  $effect(() => {
    if (open) {
      mounted = true;
      const t = setTimeout(() => (shown = true), 20);
      return () => clearTimeout(t);
    }
    shown = false;
    const t = setTimeout(() => (mounted = false), 300);
    return () => clearTimeout(t);
  });

  // Escape to close + lock page scroll while open
  $effect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });
</script>

{#if mounted}
  <div class="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={label}>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div
      onclick={onClose}
      class="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-300 {shown ? 'opacity-100' : 'opacity-0'}"
    ></div>
    <div class="pointer-events-none absolute inset-0 flex items-end justify-center md:items-center md:p-6">
      <div
        class="pointer-events-auto flex max-h-[90svh] w-full max-w-md flex-col rounded-t-3xl border-t border-stone-200 bg-white shadow-2xl transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] md:max-h-[85vh] md:max-w-xl md:rounded-3xl md:border {shown
          ? 'translate-y-0 md:opacity-100'
          : 'translate-y-full md:translate-y-6 md:opacity-0'}"
      >
        <div class="overflow-y-auto overscroll-contain p-5 md:p-7 {footer ? '' : 'pb-safe'}">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone-300 md:hidden" aria-hidden="true"></div>
          {@render children()}
        </div>
        {#if footer}
          <div class="border-t border-stone-200 bg-white px-5 pt-3 pb-safe md:rounded-b-3xl md:px-7 md:pb-5">
            {@render footer()}
          </div>
        {/if}
      </div>
    </div>
  </div>
{/if}
```

Tailwind only sees class names that appear whole in the source, so keep every toggled class written
out in full (as above), never built from pieces like `` `translate-y-${x}` ``.

Usage with a footer snippet (CourseSheet):

```svelte
<BottomSheet open={course !== null} {onClose} label="{c.title} course details">
  {#snippet footer()}
    <div class="space-y-2">
      <button onclick={() => onEnquire(c.title)} class="tap-target flex h-12 w-full …">Enquire about this course</button>
      <p class="text-center text-fluid-xs text-stone-500">Free demo class · Certificate on completion</p>
    </div>
  {/snippet}
  <!-- body content here -->
</BottomSheet>
```

CourseSheet keeps the last course so the content stays while sliding out:

```svelte
let { course, onClose, onEnquire } = $props();
let last = $state<Course | null>(null);
$effect(() => { if (course) last = course; });
const c = $derived(course ?? last);
// {#if c} <BottomSheet …> {/if}
```

## SkeletonImage

```svelte
<script lang="ts">
  let { src, srcset = undefined, sizes = undefined, alt = '', emoji = '🎓',
        class: klass = '', imgClass = '', eager = false } = $props();

  let loaded = $state(false);
  let failed = $state(false);
  let img: HTMLImageElement | undefined = $state();

  // Prerendered HTML starts loading images before the JS hydrates, so the load
  // event can fire before Svelte attaches onload. Check `complete` on mount.
  $effect(() => {
    src; // re-run when src changes
    if (img?.complete) {
      if (img.naturalWidth > 0) loaded = true;
      else failed = true;
    }
  });
</script>

<div class="relative overflow-hidden bg-stone-200/70 {klass}">
  {#if !loaded && !failed}
    <div class="absolute inset-0 overflow-hidden bg-stone-200">
      <div class="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent"></div>
      <span class="absolute inset-0 grid place-items-center text-fluid-lg opacity-60">{emoji}</span>
    </div>
  {/if}

  {#if failed}
    <div class="absolute inset-0 grid place-items-center bg-gradient-to-br from-stone-100 to-stone-200 text-4xl">
      <span aria-hidden="true">{emoji}</span>
    </div>
  {:else}
    <img
      bind:this={img}
      {src} {srcset} {sizes} {alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined}
      decoding="async"
      onload={() => (loaded = true)}
      onerror={() => (failed = true)}
      class="h-full w-full object-cover {eager
        ? 'opacity-100'
        : `transition-opacity duration-700 ease-out ${loaded ? 'opacity-100' : 'opacity-0'}`} {imgClass}"
    />
  {/if}
</div>
```

**Prerender caveat:** lazy images are in the HTML with `opacity-0`, so they stay invisible if
JavaScript fails. That matches the React site's behaviour (where nothing renders without JS). If you
want them visible without JS, add `<noscript><style>img{opacity:1!important}</style></noscript>` to the layout.

## Other components: notes

- **CoursesGrid:** `let filter = $state('All')`, `const categories = ['All', ...new Set(courses.map(c => c.category))]`,
  `const visible = $derived(filter === 'All' ? courses : courses.filter(c => c.category === filter))`.
  Keep `data-card-link` on the title button and the `after:` classes.
- **TopNav:** `<svelte:window bind:scrollY />` and `const scrolled = $derived(scrollY > 8)`. On the
  server `scrollY` is 0, so the prerendered header is the unscrolled style; correct.
  The hover/focus dropdown is pure CSS (`group-hover`, `group-focus-within`) and ports as-is.
- **Footer:** `new Date().getFullYear()` runs at **build** time when prerendered, so the year freezes
  until the next deploy. Either rebuild yearly, or set it on mount: `let year = $state(<build year>); onMount(() => year = new Date().getFullYear());`.
- **ContactSheet:** build `waHref` with `$derived` from `course`; logic in [05-behaviour.md](05-behaviour.md#whatsapp-links).
- **Hero:** keep the `absolute inset-0` wrapper around SkeletonImage and `z-10` on the phone brand row (see the hard rules in [01-overview.md](01-overview.md#hard-rules-each-was-a-client-request-or-a-fixed-bug-and-is-tested)).
- **Icons:** one component per icon taking `class`:
  ```svelte
  <script lang="ts">let { class: klass = 'h-6 w-6' } = $props();</script>
  <svg viewBox="0 0 24 24" class={klass} fill="none" stroke="currentColor" stroke-width="2"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
  ```
  Paths are in [icons.svg.md](icons.svg.md).

## Data modules

```ts
// src/lib/data/location.ts
import location from './location.json';
const { lat, lng, address, mapsLink } = location;
const target = lat != null && lng != null ? `${lat},${lng}` : address;
export const LOCATION = location;
export const mapsOpenUrl = mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(target)}`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(target)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(target)}&z=16&output=embed`;
```

Converting the JSON files back to `.ts` modules (with comments for the client, like the current
`instituteData.js`) is worth doing if someone non-technical will edit them: JSON allows no comments.

## SEO

`src/lib/components/Seo.svelte` (rendered once from `+page.svelte`):

```svelte
<script lang="ts">
  import institute from '$lib/data/institute.json';
  import hero from '$lib/data/hero-image.json';
  import { SITE_URL, structuredData } from '$lib/seo';

  const title = 'Computer & Digital Marketing Courses in Dehradun | Digitrum';
  const description = 'Digitrum, Dehradun: computer, CCC, DCA, ADCA, digital marketing, AI tools, Power BI, Tally with GST, Python, Java & C++ courses. Free demo class.';
  const shareImg = SITE_URL + hero.SHARE_IMG_PATH.replace(/^\//, '');
  const jsonLd = JSON.stringify(structuredData()).replace(/</g, '\\u003c');
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={SITE_URL} />
  <link rel="preload" as="image" href={hero.HERO_IMG} imagesrcset={hero.HERO_SRCSET} imagesizes={hero.HERO_SIZES} fetchpriority="high" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={institute.name} />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:url" content={SITE_URL} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={shareImg} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>
```

`src/lib/seo.ts`: `SITE_URL = institute.website.replace(/\/$/, '') + '/'`, plus `postalAddress()` and
`structuredData()` copied from [06-seo.md](06-seo.md). Check the output against
[`data/structured-data.json`](data/structured-data.json).

`src/routes/robots.txt/+server.ts`:

```ts
import { SITE_URL } from '$lib/seo';
export const prerender = true;
export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain' },
  });
```

`src/routes/sitemap.xml/+server.ts`:

```ts
import { SITE_URL } from '$lib/seo';
export const prerender = true;
export const GET = () =>
  new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      `  <url>\n    <loc>${SITE_URL}</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>\n` +
      '</urlset>\n',
    { headers: { 'Content-Type': 'application/xml' } }
  );
```

## Tests

- Unit: port `src/__tests__/*.test.*` to `@testing-library/svelte` (`render(Component, { props })`).
  Keep the jsdom shims from `src/test/setup.js` (a stub `IntersectionObserver` and
  `Element.prototype.scrollIntoView = vi.fn()`). The data tests port almost unchanged; update the
  image path check from `public` to `static`.
- E2E: reuse `e2e/site.spec.js`. In `playwright.config`, change `webServer.command` to
  `npm run build && npm run preview -- --port 4173 --strictPort`.
- Full checklist: [08-acceptance-tests.md](08-acceptance-tests.md).

## Build order

1. Scaffold, Tailwind config, `app.css`, fonts, static assets, data files.
2. Icons, Logo, SectionHeading, SkeletonImage.
3. Hero, CoursesGrid, AboutSection + LocationMap, Footer (static page complete).
4. BottomNav, TopNav, scroll spy.
5. BottomSheet, ContactSheet, CourseSheet, wiring in `+page.svelte`.
6. SEO head, robots, sitemap; confirm with `npm run build` that `build/index.html` has the content and tags.
7. Port tests; run the Playwright suite on all three devices.
8. Compare side by side with the React site at 360px, 768px and 1280px.

## Regenerating the JSON

If the React data changes before the rebuild is finished:

```bash
npm run build                          # structured-data.json is read from dist/index.html
node docs/scripts/export-data.mjs .
```
