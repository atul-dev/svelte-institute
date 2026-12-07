# 5. Behaviour

## App state

All shared state lives in the root component (`App.jsx`). Nothing is persisted.

| State | Type | Initial | Meaning |
|---|---|---|---|
| `sheetOpen` | boolean | `false` | Contact sheet is open |
| `enquiryCourse` | string | `''` | Course title to prefill the WhatsApp message with; `''` = general enquiry |
| `activeId` | `'home' \| 'courses' \| 'about'` | `'home'` | Section currently on screen, for nav highlighting |
| `detailCourse` | Course \| null | `null` | Course shown in the details sheet |

### Actions

| Action | Effect | Triggered by |
|---|---|---|
| `openContact(title = '')` | `enquiryCourse = title; sheetOpen = true` | Hero Enquire (both), "Book a free demo", BottomNav Contact, TopNav Enquire → no title. Card "Join now" → course title |
| `closeContact()` | `sheetOpen = false` (keeps `enquiryCourse`) | Escape, X button, backdrop |
| `setDetailCourse(course)` | opens details | card title / whole card, "View details", TopNav course menu, footer course list |
| `closeDetails()` | `detailCourse = null` | Escape, X, backdrop |
| `enquireFromDetails(title)` | `detailCourse = null`, then `openContact(title)` | "Enquire about this course" in the details sheet. The details sheet slides out while the contact sheet slides in |
| `scrollToSection(id)` | `document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })` | BottomNav Home / Courses / About |

**Important:** a general enquiry after a course enquiry must **reset** the course (call `openContact()`
with no argument, i.e. `''`). Tested: open via the first "Join now", close, open via "Book a free
demo" → the sheet must say "We reply within minutes…", not "Enquiring about …".

The TopNav and the Hero's "See courses" use plain `href="#id"` anchors (CSS smooth scroll), not `scrollToSection`.

## Scroll spy (nav highlighting)

On mount, observe `#home`, `#courses`, `#about` with one `IntersectionObserver`:

```js
new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) activeId = e.target.id; }),
  { rootMargin: '-45% 0px -50% 0px' }  // a thin band ~45–50% down the viewport
);
```

Disconnect on unmount. Both BottomNav and TopNav read `activeId`.

## Course filter

Local to CoursesGrid. Chips are built from the data, so adding a course with a new category adds a
chip automatically. Selecting a chip sets `aria-pressed="true"` on it. The count line updates.

## BottomSheet lifecycle

Two pieces of state give a mount → animate in → animate out → unmount sequence:

| State | Meaning |
|---|---|
| `mounted` | DOM exists (initialised to `open`) |
| `shown` | "in" classes applied |

- `open` becomes true → `mounted = true`, then after **20ms** `shown = true` (lets the browser paint the
  "out" position first so the transition runs).
- `open` becomes false → `shown = false`, then after **300ms** `mounted = false`.
- Clear the pending timer if `open` flips again before it fires.
- While `open`: add a `keydown` listener (Escape → `onClose()`) and set `document.body.style.overflow = 'hidden'`.
  On close/unmount remove the listener and restore `overflow = ''`.

In Svelte you can replace the two-state dance with `{#if open}` plus `transition:` directives (see
[09-svelte-migration.md](09-svelte-migration.md#bottomsheet)), but keep: the 300ms timing, the
easing, the different phone/desktop motion, Escape, backdrop click, and the scroll lock.

## WhatsApp links

```js
const msg = course
  ? `Hi ${shortName}! I'd like to join the "${course}" course. Please share the details.`
  : whatsappDefaultMessage;
const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
```

Course names contain `&` and `+` (e.g. "Tally Prime with GST", "C++ Programming",
"AI Tools & Prompt Engineering"), so `encodeURIComponent` is required. Tested with a title containing `&` and `+`.

The footer WhatsApp icon always uses the default message.

## Phone link

`tel:{phoneE164}` → `tel:+918744075807`. Same tab.

## Google Maps links

Derived from `location.json` (`lat`, `lng`, `mapsLink`, `address`):

```js
const target = lat != null && lng != null ? `${lat},${lng}` : address;
mapsOpenUrl       = mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(target)}`;
mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(target)}`;
mapsEmbedUrl      = `https://www.google.com/maps?q=${encodeURIComponent(target)}&z=16&output=embed`;  // no API key
```

The current computed values are in `data/location.json` → `derived`.

## External links

Every `target="_blank"` link has `rel="noreferrer"`: WhatsApp, Instagram, Maps (open + directions + address links).

## TopNav scroll state

`scrolled = window.scrollY > 8`, updated by a passive `scroll` listener and once on mount.

## Desktop course menu

Opens on hover or when anything inside it has keyboard focus (`:focus-within`). Picking a course
blurs `document.activeElement` so the menu closes behind the details window.

## Accessibility summary

- Landmarks: `header` (desktop), `main`, `footer`, `nav[aria-label=Main]`, `nav[aria-label=Primary]`, `nav[aria-label=Courses]` (footer).
- Sheets: `role="dialog" aria-modal="true" aria-label=…`; close buttons labelled; Escape closes.
- Current section: `aria-current="page"`. Filter chips: `aria-pressed`. Popup triggers: `aria-haspopup="dialog"`.
- Decorative icons, emoji and gradients: `aria-hidden="true"`.
- All images have alt text (decorative fallbacks are hidden).
- Visible focus ring everywhere (`:focus-visible`).
- axe (Playwright) must report no serious or critical issues, with the contact sheet closed and open.
- Note: the current sheet does not trap focus or return focus to the opener. A rebuild could add that.
