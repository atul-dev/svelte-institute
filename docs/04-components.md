# 4. Components

Each component in `src/components/`, with what it renders, its props and its states. Tailwind
classes are quoted where the exact look matters; copy them as-is into Svelte (`className` → `class`).

Component tree:

```
App
├── TopNav            (desktop)   → Logo
├── main
│   ├── Hero                       → SkeletonImage, Logo
│   ├── CoursesGrid                → SectionHeading, SkeletonImage
│   ├── AboutSection               → SectionHeading, LocationMap
│   └── Footer
├── BottomNav         (phones)
├── CourseSheet                    → BottomSheet
└── ContactSheet                   → BottomSheet
```

---

## Logo

Props: `class` (extra classes).

`<a href="#home" aria-label="{name}">` pill, `flex h-12 items-center gap-2.5 rounded-full pl-1.5 pr-5`.
Inside (both `aria-hidden`): a monogram circle with the first letter of `shortName`, and the word
`shortName` + blue `.`. See [design system → Logo](03-design-system.md#logo).

## SectionHeading

Props: `eyebrow?`, `title`, `subtitle?`.

```html
<div class="mb-6 space-y-2">
  <p class="text-fluid-xs font-bold uppercase tracking-[0.2em] text-blue-600">{eyebrow}</p>
  <h2 class="font-display text-fluid-xl font-semibold text-slate-900">{title}</h2>
  <p class="text-fluid-sm text-stone-500">{subtitle}</p>
</div>
```

## SkeletonImage

Image with a loading shimmer and an emoji fallback.

Props: `src`, `srcset?`, `sizes?`, `alt=''`, `emoji='🎓'`, `class=''` (on the wrapper),
`imgClass=''`, `eager=false`.

States: `loaded`, `failed`.

- Wrapper: `relative overflow-hidden bg-stone-200/70 {class}`.
- While `!loaded && !failed`: an absolute `bg-stone-200` layer with the shimmer strip and the emoji
  centred at `opacity-60`.
- If `failed`: replace the `<img>` with an absolute tile `bg-gradient-to-br from-stone-100 to-stone-200 text-4xl`
  showing the emoji (`aria-hidden`).
- Otherwise `<img>`: `h-full w-full object-cover`, `loading` = eager ? `eager` : `lazy`,
  `fetchpriority="high"` when eager, `decoding="async"`. Lazy images fade in
  (`transition-opacity duration-700 ease-out`, opacity 0 → 1 when loaded). Eager images are always
  `opacity-100`.
- **Cached-image check:** after mount (and whenever `src` changes), if `img.complete` is already
  true, set `loaded` (if `naturalWidth > 0`) or `failed`. Without this a cached image can load
  before the handler is attached and stay invisible. In Svelte, do this in an `$effect`, or
  attach `onload`/`onerror` directly on the element (Svelte attaches them before the `src` is set
  in most cases, but keep the check: it is cheap and tested).

## Hero (`<section id="home" class="relative">`)

Props: `onContact()`.

Layers, back to front:

1. `<div class="absolute inset-0">` containing `SkeletonImage eager` with the hero `src`/`srcset`/`sizes`,
   `class="h-full w-full"`, emoji 🎓. **The wrapper owns the absolute positioning**: putting
   `absolute` on SkeletonImage itself was overridden by its `relative` and caused the mobile gap bug.
2. Phones only (`md:hidden`), `aria-hidden`:
   - `absolute inset-0 bg-gradient-to-b from-transparent from-15% via-white/75 via-55% to-stone-50 to-90%`
   - `absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/80 to-transparent` (behind the brand row)
3. Desktop only (`hidden md:block`), `aria-hidden`:
   - `absolute inset-0 bg-gradient-to-r from-stone-50 from-25% via-white/80 via-50% to-transparent`
   - `absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-stone-50`
4. Phone brand row: `absolute inset-x-0 top-0 z-10 pt-safe md:hidden` → inner
   `mx-auto flex max-w-md items-center justify-between px-5 py-4` with the Logo (frosted) and an
   **Enquire** pill button (`h-11 rounded-full border border-blue-200 bg-white/80 px-4 text-fluid-xs font-bold text-blue-700 backdrop-blur`).
5. Content: `relative mx-auto flex min-h-[100svh] max-w-md flex-col justify-end px-5 pb-14 pt-safe`
   and on desktop `md:min-h-[min(88vh,760px)] md:max-w-5xl md:justify-center md:pb-20 md:pt-28`.
   Inner `md:max-w-xl` holds: badge, `<h1>`, paragraph, and a 2-column button grid
   (`mt-6 grid grid-cols-2 gap-3 md:mt-8 md:max-w-md`).

So on phones the photo shows clearly at the top and the text sits at the bottom of a full-height
first screen; on desktop the text is on the left and the photo shows on the right.

## CoursesGrid (`<section id="courses">`)

Props: `onEnquire(title)`, `onDetails(course)`.

State: `filter = 'All'`.
Derived: `categories = ['All', ...unique(COURSES.map(c => c.category))]`,
`visible = filter === 'All' ? COURSES : COURSES.filter(c => c.category === filter)`.

- Section: `mx-auto max-w-md px-5 py-14 md:max-w-5xl`.
- Chips row: `-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0` (scrolls sideways on
  phones, bleeding to the screen edge). Each chip is a `<button aria-pressed>`, `min-h-[44px] rounded-full border px-4 text-fluid-xs font-bold`;
  active `border-blue-600 bg-blue-600 text-white shadow-sm`, inactive `border-stone-300 bg-white text-stone-600 hover:border-blue-300`.
- Grid: `grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3`.
- Card `<article>`: `relative flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-md`.
  - SkeletonImage, `aspect-[16/10] shrink-0`.
  - Body `flex flex-1 flex-col gap-3 p-5`:
    - category badge (colour per category)
    - row: emoji (`aria-hidden`, outside the heading so search engines read a clean title) +
      `<h3 class="font-display text-fluid-lg font-semibold">` containing a `<button data-card-link>` with the title
    - desc (`text-fluid-xs text-stone-500`)
    - meta row: calendar icon + duration, clock icon + schedule (icons `h-3.5 w-3.5 text-blue-500`)
    - buttons `relative z-10 mt-auto grid grid-cols-2 gap-3`: **View details** (outline) and **Join now** (blue)
  - **Whole card is clickable:** the title button has
    `after:absolute after:inset-0 after:content-['']`, stretching its hit area over the card. Focus
    ring is drawn on that `::after` (`after:focus-visible:rounded-3xl after:focus-visible:ring-2 after:focus-visible:ring-blue-500`).
    The two buttons are lifted above it with `relative z-10`. `mt-auto` keeps the buttons aligned
    along the bottom across a row.
  - Title and View details → `onDetails(course)`. Join now → `onEnquire(course.title)`.
- Footer line: `Showing {visible.length} of {COURSES.length} courses`.

## AboutSection (`<section id="about">`)

Props: `onContact()`.

- Section: `mx-auto max-w-md px-5 py-14 md:max-w-5xl`; inner `grid items-start gap-8 md:grid-cols-2 md:gap-10`.
- Left: SectionHeading + feature list (`space-y-3`), each item a 32px `bg-blue-50 text-blue-600` circle with a check icon + text.
- Right: "Visit us" card `space-y-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm`:
  - Address row: 40px blue-tint circle with map-pin icon; **Address** label; address as an
    underlined link (`underline decoration-stone-300 underline-offset-2`) to `mapsOpenUrl`.
  - LocationMap
  - Timings row: clock circle; **Timings**; list of `day … time` justified between.
  - Instagram row (whole row is a link, 44px min): gradient circle with Instagram icon, **Instagram**, handle.
- Below, full width: demo CTA box `mt-10 rounded-3xl bg-gradient-to-br from-sky-50 via-blue-50 to-stone-50 p-6 text-center ring-1 ring-blue-100`
  with `<h3>`, sub-line and a centred blue **Book a free demo** button → `onContact()`.

## LocationMap

No props; reads `location.json`.

- If `showMap`: `<iframe title="Map showing {address}" src={mapsEmbedUrl} loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen class="block h-48 w-full border-0">`
  inside `overflow-hidden rounded-2xl border border-stone-200 bg-stone-100`.
- 2-column buttons: **Get directions** (blue, pin icon) → `mapsDirectionsUrl`; **Open in Maps** (outline, arrow) → `mapsOpenUrl`. Both new tab.

## Footer

Props: `onDetails(course)`.

- `<footer class="border-t border-stone-200 bg-white px-5 pb-32 pt-10 text-center md:pb-10 md:pt-14 md:text-left">`.
  `pb-32` leaves room for the phone bottom bar.
- Inner `mx-auto max-w-5xl md:grid md:grid-cols-[1.3fr_1fr_1fr] md:gap-10`:
  1. Name, tagline line, two 44px round icon links (WhatsApp general message, Instagram)
  2. `hidden md:block` `<nav aria-label="Courses">`: list of course-title buttons → `onDetails`
  3. `hidden md:block`: "Visit or call", address link, phone link, hours
- Copyright line, separated by a top border on desktop.

## BottomNav (phones)

Props: `activeId`, `onNavigate(id)`, `onContact()`.

- `<nav aria-label="Primary" class="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/90 pb-safe backdrop-blur-lg md:hidden">`
- `mx-auto grid max-w-md grid-cols-4`. Items: home (HomeIcon), courses (BookOpenIcon), about (InfoIcon), contact (MessageIcon).
- Each is a `<button aria-label={label}>`, `relative flex min-h-[56px] flex-col items-center justify-center gap-1`:
  - top indicator bar `absolute top-1.5 h-1 w-8 rounded-full`, `bg-blue-600` when active
  - icon `h-6 w-6`, `text-blue-600` active / `text-stone-400`
  - label `text-[11px] font-bold`, `text-blue-600` / `text-stone-500`
- Active = `id === activeId` (never for contact). Active gets `aria-current="page"`.
- Contact gets `aria-haspopup="dialog"` and calls `onContact()`; the others call `onNavigate(id)`.

## TopNav (desktop, ≥768px)

Props: `activeId`, `onContact()`, `onDetails(course)`.

- `<header class="fixed inset-x-0 top-0 z-40 hidden border-b backdrop-blur-lg transition md:block">`
  - not scrolled: `border-transparent bg-white/70`
  - scrolled (`window.scrollY > 8`, passive scroll listener, checked once on mount): `border-stone-200 bg-white/90 shadow-sm`
- Inner `mx-auto flex h-[72px] max-w-5xl items-center gap-6 px-5`: Logo (`-ml-1.5`), nav, right side.
- `<nav aria-label="Main">` links are `<a href="#id">` (links, not buttons, so tests can tell them
  apart from the bottom bar's buttons). `h-10 rounded-full px-4 text-sm font-bold`; active
  `bg-blue-50 text-blue-700` + `aria-current="page"`; inactive `text-slate-600 hover:bg-stone-100 hover:text-slate-900`.
- **Courses dropdown:** the Courses link has a chevron and is wrapped in `group relative`. The panel
  (`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3`) is `invisible opacity-0` and becomes
  visible on `group-hover` **or** `group-focus-within` (keyboard). Panel: `rounded-3xl border bg-white p-3 shadow-xl`,
  a 2-column list of course buttons (emoji, bold title, `category · duration`), then **See all courses →**.
  Clicking a course blurs the active element (so the focus-within menu closes) then calls `onDetails(course)`.
  "See all courses" also blurs.
- Right side (`ml-auto`): phone link with icon, visible from `lg` up; **Enquire** button
  (`h-11 rounded-full bg-blue-600 px-5 text-sm font-bold text-white`, `aria-haspopup="dialog"`) → `onContact()`.

## BottomSheet (shared modal)

Props: `open`, `onClose()`, `label`, children, optional `footer`.

- Not rendered at all when closed and fully animated out.
- Structure:
  ```html
  <div class="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={label}>
    <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-300 {shown ? 'opacity-100' : 'opacity-0'}" onclick={onClose}></div>
    <div class="pointer-events-none absolute inset-0 flex items-end justify-center md:items-center md:p-6">
      <div class="pointer-events-auto flex max-h-[90svh] w-full max-w-md flex-col rounded-t-3xl border-t border-stone-200 bg-white shadow-2xl
                  transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]
                  md:max-h-[85vh] md:max-w-xl md:rounded-3xl md:border
                  {shown ? 'translate-y-0 md:opacity-100' : 'translate-y-full md:translate-y-6 md:opacity-0'}">
        <div class="overflow-y-auto overscroll-contain p-5 md:p-7 {footer ? '' : 'pb-safe'}">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone-300 md:hidden" aria-hidden="true"></div> <!-- grab handle -->
          {children}
        </div>
        {#if footer}
          <div class="border-t border-stone-200 bg-white px-5 pt-3 pb-safe md:rounded-b-3xl md:px-7 md:pb-5">{footer}</div>
        {/if}
      </div>
    </div>
  </div>
  ```
- `pointer-events-none` on the positioner lets clicks beside the panel reach the backdrop (tap outside to close).
- The body scrolls inside the panel; the footer stays pinned.
- Behaviour (open/close timing, Escape, scroll lock) is in [05-behaviour.md](05-behaviour.md#bottomsheet-lifecycle).

## ContactSheet

Props: `open`, `course` (title string, may be empty), `onClose()`.

- `BottomSheet label="Contact options"`.
- Header row: `<h2>Get in touch</h2>` + sub-line; 44px round close button `bg-stone-100`.
- Three option rows (`<a>`, `min-h-[56px] rounded-2xl bg-stone-50 px-3 ring-1 ring-stone-200/70`),
  each a 44px coloured icon circle + bold title + muted sub-line: WhatsApp (`#25D366`, new tab),
  Call (`blue-600`, `tel:` link, same tab), Instagram (gradient, new tab).
- Bottom line with clock icon: first hours row.

## CourseSheet

Props: `course` (object or `null`), `onClose()`, `onEnquire(title)`.

- `open = Boolean(course)`. Keeps the **last shown course** in local state so the content doesn't
  vanish while the sheet slides out. Renders nothing until a course has been shown once.
- `BottomSheet label="{title} course details"` with a footer (Enquire button + small line).
- Header: category eyebrow, `<h2 class="font-display text-fluid-xl">` title, close button.
- `<img class="mt-4 aspect-[16/9] w-full rounded-2xl bg-stone-200 object-cover" decoding="async">` (plain img, no skeleton).
- Pills row: duration, schedule (`bg-stone-100`), level (`bg-blue-50 font-semibold text-blue-700`, only if present).
- Overview paragraph (`overview ?? desc`).
- Three `DetailList`s, each skipped when empty: `<section class="mt-6">` with an `<h3>` and a list.
  "What you'll learn" uses 6px blue dots; the other two use 20px blue-tint circles with a check.
