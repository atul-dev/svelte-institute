# 1. Overview

## Goal

Turn phone visitors (mostly from Google Maps, Instagram and WhatsApp shares) into WhatsApp chats or
phone calls. Every screen has a one-tap way to get in touch.

## Audience

Students after 10th/12th, graduates, job seekers, homemakers, shop owners and working professionals
in and around Dehradun. Most visit on a mid-range Android phone over mobile data, so the site has to
be light, fast and easy to tap.

## Page structure (single page, top to bottom)

```
┌─────────────────────────────────────────────┐
│ TopNav (desktop ≥768px only, fixed)          │
├─────────────────────────────────────────────┤
│ #home     Hero: photo, headline, 2 buttons   │
│ #courses  CoursesGrid: filter chips + cards  │
│ #about    AboutSection: why us, visit card,  │
│           map, timings, Instagram, demo CTA  │
│ footer    Footer                             │
├─────────────────────────────────────────────┤
│ BottomNav (phones <768px only, fixed)        │
└─────────────────────────────────────────────┘
Overlays: CourseSheet (course details), ContactSheet (WhatsApp / call / Instagram)
```

There is no routing. Navigation is in-page anchors (`#home`, `#courses`, `#about`) plus two modal sheets.

## Breakpoints (Tailwind defaults)

| Name | Min width | What changes |
|---|---|---|
| (base) | 0 | Phone layout: content column `max-w-md`, bottom tab bar, sheets slide up from the bottom |
| `sm` | 640px | Course grid becomes 2 columns |
| `md` | 768px | Desktop: top bar replaces bottom bar and the phone brand row, content widens to `max-w-5xl`, About becomes 2 columns, sheets become centred windows, footer gets 3 columns |
| `lg` | 1024px | Course grid becomes 3 columns, phone number appears in the top bar |

## Hard rules (each was a client request or a fixed bug, and is tested)

1. **No prices or fees anywhere.** No `fee` field, no `₹` or `Rs.` in the data or the page.
2. **No old brand name.** The institute was previously called "EduCrum"; that word must never appear.
3. **Logo shows "Digitrum" only**, never "Digitrum Institute". The logo link's accessible name is the full
   academy name.
4. **All images are local.** No hotlinked photos from Unsplash or anywhere else. Course images live at
   `/images/courses/<id>.webp`.
5. **No kids course.** The board lists "Spoken English (for kids)" but it was dropped on purpose.
6. **Removed claims stay removed.** "AI-enabled learning in every course" (on the board) and
   "Small batches of max 12 students" must not be in the features list.
7. **CCC, DCA and ADCA are separate courses**, and so are Python, Java and C++ (the board groups them).
   Exactly 3 courses are in the `Programming` category.
8. **Exactly one `<h1>`** on the page (in the hero).
9. **Phone, WhatsApp and display number are the same number** in three formats.
10. **Tap targets are at least 44×44px** on phones.
11. **No sideways scrolling** at 320, 360, 390, 440, 768 or 1280px wide.
12. **External links open in a new tab** with `rel="noreferrer"`.
13. **The hero photo must stay out of the page flow** (absolutely positioned). An earlier bug left it
    in-flow on mobile and created a blank gap above the headline.
14. **The phone brand row (logo + Enquire) must sit above the hero content** (`z-10`). Otherwise the
    full-height content block covers it and swallows taps.

## What is not in the site

No forms, no analytics, no cookie banner, no backend, no CMS, no i18n (English only, `lang="en"`,
`og:locale` `en_IN`), no dark mode, no client-side router.

## Placeholder values to confirm with the client

- Course `duration` and `schedule` are typical values; the code comment says to replace them with real ones.
- Opening hours are deliberately left out of the JSON-LD until confirmed (see [06-seo.md](06-seo.md)).
- The hero badge "Admissions open · New batch starts Monday" is hard-coded.
