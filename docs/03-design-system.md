# 3. Design system

Calm, light and friendly: warm off-white background, a single blue accent, a serif display face for
headings and a rounded sans for body text. Everything uses Tailwind's default palette.

## Colour

| Role | Tailwind | Hex |
|---|---|---|
| Page background | `stone-50` | `#fafaf9` (also `theme-color`) |
| Surface (cards, sheets, footer) | `white` | `#ffffff` |
| Borders | `stone-200`, `stone-300` | `#e7e5e4`, `#d6d3d1` |
| Body text | `slate-700` | `#334155` |
| Headings | `slate-900` | `#0f172a` |
| Muted text | `stone-500`, `stone-600` | `#78716c`, `#57534e` |
| Accent / primary button | `blue-600` (hover `blue-700`) | `#2563eb` / `#1d4ed8` |
| Accent tint | `blue-50`, `blue-100`, `blue-200` | `#eff6ff`, `#dbeafe`, `#bfdbfe` |
| Accent text | `blue-600`, `blue-700` | |
| Icons in meta rows | `blue-500` | `#3b82f6` |
| Inactive nav icon | `stone-400` | `#a8a29e` |
| Backdrop | `slate-900/40` + `backdrop-blur-[2px]` | |
| Selection | bg `blue-100`, text `blue-900` | |
| Focus ring | 2px solid `blue-500`, offset 2px | |
| WhatsApp | `#25D366` (icon bg), `#1faa53` (footer icon), `#25D366/10` (footer bg) | |
| Instagram | gradient `to-tr from-amber-400 via-rose-500 to-purple-600`; footer `rose-50` bg + `rose-500` icon | |

### Category badges

| Category | Classes |
|---|---|
| Computer | `bg-sky-100 text-sky-700` |
| Digital & AI | `bg-violet-100 text-violet-700` |
| Accounting | `bg-emerald-100 text-emerald-700` |
| Programming | `bg-amber-100 text-amber-800` |
| (any other) | `bg-stone-100 text-stone-600` |

## Typography

Fonts from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
```

| Token | Stack | Used for |
|---|---|---|
| `font-sans` (default) | Manrope, ui-sans-serif, system-ui, sans-serif | Body, buttons, labels |
| `font-display` | Fraunces, ui-serif, Georgia, serif | Headings, logo, institute name |

Weights in use: body 400, `font-semibold` (600) for display headings, `font-bold` (700) for buttons and labels.

### Fluid type scale

Custom sizes that scale smoothly with the viewport (`clamp(min, preferred, max)`):

| Class | font-size | line-height |
|---|---|---|
| `text-fluid-xs` | `clamp(0.72rem, 0.66rem + 0.30vw, 0.86rem)` | 1.5 |
| `text-fluid-sm` | `clamp(0.85rem, 0.78rem + 0.35vw, 1.00rem)` | 1.55 |
| `text-fluid-base` | `clamp(1.00rem, 0.92rem + 0.45vw, 1.20rem)` | 1.6 |
| `text-fluid-lg` | `clamp(1.20rem, 1.05rem + 0.75vw, 1.55rem)` | 1.35 |
| `text-fluid-xl` | `clamp(1.50rem, 1.25rem + 1.30vw, 2.10rem)` | 1.2 |
| `text-fluid-2xl` | `clamp(1.90rem, 1.50rem + 2.10vw, 2.90rem)` | 1.12 (defined, unused) |
| `text-fluid-3xl` | `clamp(2.10rem, 1.60rem + 2.60vw, 3.40rem)` | 1.08 |

Where they are used: hero `<h1>` = 3xl; section titles and course sheet title = xl; card titles,
sheet headings, footer name = lg; hero paragraph and "Visit us" = base; buttons and body = sm;
meta text, chips, badges = xs. Desktop nav and footer columns use fixed `text-sm`/`text-xs`.

**Eyebrow style** (section labels, course sheet category): `text-fluid-xs font-bold uppercase tracking-[0.2em] text-blue-600`.

## Shape

| Element | Radius |
|---|---|
| Cards, About card, demo CTA, desktop sheet, dropdown | `rounded-3xl` (1.5rem) |
| Primary/secondary big buttons, contact option rows, map, sheet image | `rounded-2xl` (1rem) |
| Card buttons | `rounded-xl` (0.75rem) |
| Chips, badges, pills, nav links, icon circles, logo | `rounded-full` |
| Phone sheet | `rounded-t-3xl` |

## Shadow

- Cards: `shadow-sm`, hover `shadow-md` + `border-blue-200`
- Primary buttons: `shadow-lg shadow-blue-600/15`
- Logo monogram: `shadow-md shadow-blue-600/30`; desktop Enquire: `shadow-md shadow-blue-600/20`
- Sheets: `shadow-2xl`; dropdown: `shadow-xl`

## Sizing

| Thing | Size |
|---|---|
| Minimum tap target (`.tap-target`) | 44×44px |
| Big buttons (hero, CTA, maps, sheet footer) | `h-12` (48px) |
| Card buttons, close buttons, header Enquire | `h-11` (44px) |
| Bottom nav item | min 56px tall |
| Contact option row | min 56px tall |
| Desktop header | 72px tall |
| Logo pill | 48px tall; monogram 36px circle |
| Content width | phones `max-w-md` (28rem) with `px-5`; desktop `max-w-5xl` (64rem) |
| Section padding | `py-14` |

## Motion

| What | How |
|---|---|
| Press feedback | `active:scale-[0.97]`/`[0.98]`/`95` + `transition` |
| Sheet open/close | 300ms, `cubic-bezier(0.32, 0.72, 0, 1)`. Phones: `translateY(100%)` → `0`. Desktop: `translateY(1.5rem)` + opacity 0 → 0 + opacity 1. Backdrop fades opacity 0 ↔ 1 over 300ms |
| Image fade-in | lazy images go opacity 0 → 1 over 700ms `ease-out` once loaded. Eager (hero) image is never faded, to protect LCP |
| Skeleton shimmer | keyframe `shimmer { 100% { transform: translateX(100%) } }`, `1.4s ease-in-out infinite`, on a `-translate-x-full` strip `bg-gradient-to-r from-transparent via-white/70 to-transparent` |
| Dropdown | opacity + visibility, 150ms |
| Smooth scrolling | `html { scroll-behavior: smooth }` and `scrollIntoView({ behavior: 'smooth' })` |

## Global CSS

```css
html { scroll-behavior: smooth; -webkit-tap-highlight-color: transparent; }
body { background: stone-50; color: slate-700; -webkit-font-smoothing: antialiased; }

/* Keep headings clear of the fixed desktop bar when jumping to a section */
@media (min-width: 768px) {
  section[id] { scroll-margin-top: 72px; }
  section#home { scroll-margin-top: 0; }
}

::selection { background: blue-100; color: blue-900; }
:focus-visible { outline: 2px solid blue-500; outline-offset: 2px; }

.tap-target { min-width: 44px; min-height: 44px; }
.pb-safe { padding-bottom: max(env(safe-area-inset-bottom), 0.75rem); }
.pt-safe { padding-top: env(safe-area-inset-top); }
```

The viewport meta uses `viewport-fit=cover` so the safe-area insets work on iPhones.

## Icons

13 inline SVG icons, lucide-style: `viewBox="0 0 24 24"`, `fill="none" stroke="currentColor"
stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`, `aria-hidden="true"`, sized by a
class (default `h-6 w-6`). WhatsApp is the only filled icon. Markup is in [icons.svg.md](icons.svg.md).
An off-the-shelf alternative is `lucide-svelte` (Home, BookOpen, Info, MessageCircle, Phone, X,
Clock, Calendar, MapPin, ArrowRight, Check, Instagram), but the shapes differ slightly from these
older paths, and lucide has no WhatsApp icon.

## Logo

No image file. A pill containing:
- a 36px circle, `bg-gradient-to-br from-blue-500 to-blue-700`, white Fraunces bold letter **D**
  (first letter of `shortName`)
- the word **Digitrum** in Fraunces bold 1.4rem, `tracking-tight`, `slate-900`, followed by a blue (`blue-600`) **.**

On phones the pill sits on the photo with `bg-white/85 shadow-sm ring-1 ring-white/60 backdrop-blur`.
