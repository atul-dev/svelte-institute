# 8. Acceptance tests

What the rebuild must do, taken from the current suites (`src/__tests__/*` with Vitest + Testing
Library, `e2e/site.spec.js` with Playwright + axe). Port these to the Svelte project
(`@testing-library/svelte` for components; the Playwright file can be reused almost unchanged
because it only uses roles, labels and text).

Playwright runs against the **production build** (`build` then `preview` on port 4173) in three
browsers: iPhone 14 (WebKit), Pixel 7 (Chromium), Desktop Chrome. First run on a new machine:
`npx playwright install chromium webkit`.

## Data

- [ ] `name` is "Digitrum Computer & Digital Marketing Academy" and starts with `shortName`; nothing says "EduCrum".
- [ ] `phoneE164` matches `^\+\d{10,15}$`; `whatsappNumber` matches `^\d{10,15}$`; `phoneE164` without `+` = `whatsappNumber` = digits of `phoneDisplay`.
- [ ] `instagramHandle` (case-insensitive) = `@` + the URL path; URL is `https://`.
- [ ] Address longer than 10 chars; at least one hours row, each with `day` and `time`.
- [ ] `whatsappDefaultMessage` contains `shortName`.
- [ ] Courses: not empty; unique `id`s and titles; every course has non-empty string `id, title, category, emoji, desc, duration, schedule, img`; `id` matches `^[a-z0-9-]+$`.
- [ ] No `fee` property; no `₹` or `Rs.`/`Rs 5` pattern in any course.
- [ ] `img` matches `^/images/courses/[a-z0-9-]+\.(webp|jpe?g|png|avif)$` and the file exists in `static/`.
- [ ] Every course: `overview` > 50 chars, `level` set, `syllabus`/`suitableFor`/`outcomes` are arrays of ≥ 2 unique items.
- [ ] Features: non-empty, unique; excludes "AI-enabled learning in every course" and "Small batches of max 12 students".
- [ ] Ids include `ccc, dca, adca, python, java, cpp`; exactly 3 `Programming` courses; no `Kids` category.
- [ ] Maps: `LOCATION.address` = institute address; lat/lng valid; directions = `https://www.google.com/maps/dir/?api=1&destination=<encoded lat,lng>`; embed contains `q=<encoded lat,lng>` and `output=embed`; open URL = `mapsLink`, a `https://maps.app.goo.gl/` link.

## Page basics

- [ ] Title is exactly `Computer & Digital Marketing Courses in Dehradun | Digitrum`; description mentions Digitrum; `<html lang="en">`.
- [ ] Body text never contains "EduCrum" or `₹`.
- [ ] No image requests to other origins (Google Maps iframe excepted).
- [ ] No JS errors or console errors (Maps iframe noise excepted); no 4xx/5xx same-site requests.
- [ ] Each section renders once; exactly one `<h1>`.

## Hero

- [ ] Logo link named with the full academy name; its visible text is `DDigitrum.`; no word "Institute".
- [ ] `<h1>` contains "Computer & Digital Marketing Courses in Dehradun"; `<h1>` and "Enquire / Join now" are in the first screen.
- [ ] Hero image (alt starts "Students learning together") covers the whole `#home` box (same top, ≥ full width and height), and its wrapper is `absolute`.
- [ ] Hero image ends up with `opacity-100` and `naturalWidth > 0`.
- [ ] The visible "Enquire" button and the logo are the topmost elements at their centre point (not covered), and Enquire opens the dialog.
- [ ] Both Enquire buttons call `onContact`. "See courses" is a link to `#courses`; clicking it puts "What we teach" in view and the URL ends `#courses`.

## SkeletonImage

- [ ] Shimmer until load; then image goes from `opacity-0` to `opacity-100`.
- [ ] `eager` images are `opacity-100` from the start, `loading="eager"`, `fetchpriority="high"`; default is `loading="lazy"`.
- [ ] On error, the image is replaced by the emoji tile.

## Courses

- [ ] All courses shown by default; one chip per category plus "All"; chips use `aria-pressed`.
- [ ] "Programming" shows exactly 3 cards and "Showing 3 of 11 courses"; "All" restores all.
- [ ] Every card shows duration and schedule and no price.
- [ ] All card images load (none fall back to emoji).
- [ ] Desktop: the first three "Join now" buttons have the same top position.
- [ ] Clicking the card photo (not the title), the title, or "View details" opens that course; "Join now" opens the contact sheet with that title and **no** details dialog.

## Course details sheet

- [ ] Renders nothing with no course.
- [ ] Dialog named `{title} course details`; shows overview, "What you'll learn", "Who it's for", "After this course".
- [ ] Long content scrolls inside the sheet; "Enquire about this course" stays in view.
- [ ] Enquire closes the details and opens the contact sheet with `Enquiring about {title}`.

## Contact sheet

- [ ] Renders nothing when closed; unmounts after the 300ms slide-out.
- [ ] WhatsApp link `https://wa.me/<digits>?text=…`; text contains `"{title}"` when opened from a course; special characters (`& " # +`) survive encoding.
- [ ] Call link is `tel:+<digits>`; Instagram link points to `instagramUrl`.
- [ ] A general enquiry after a course enquiry shows "We reply within minutes", not the old course.
- [ ] Closes on Escape, the X button and a click on the backdrop (at 10,10).
- [ ] `body` has `overflow: hidden` while open and not after closing.
- [ ] External links have `target="_blank"` and `rel` containing `noreferrer`.

## Bottom nav (phones)

- [ ] `nav[aria-label=Primary]` visible on phones, hidden on desktop.
- [ ] About / Home scroll to their sections and get `aria-current="page"` (via the scroll spy).
- [ ] Contact opens the dialog.
- [ ] Scrolled to the very bottom, the copyright line ends above the bar.

## Top nav (desktop)

- [ ] `nav[aria-label=Main]` visible on desktop, hidden on phones.
- [ ] Links to `#home`, `#courses`, `#about`; current one has `aria-current="page"`.
- [ ] After clicking About and waiting for the scroll, "A calm place to learn" is below the 72px bar.
- [ ] Hovering Courses shows one list item per course; clicking one opens its details dialog.
- [ ] The contact dialog is centred horizontally and its bottom is > 10px above the viewport bottom.
- [ ] The header has a `tel:` link named `+91 87440 75807`.

## Location and footer

- [ ] Iframe titled `Map showing …` with `output=embed`; "Get directions" → `google.com/maps/dir/?api=1&destination=30.26…`; "Open in Maps" → `maps.app.goo.gl`.
- [ ] Footer shows the name, the current year, a WhatsApp link and an Instagram link.

## Responsive and accessibility

- [ ] No horizontal overflow at 320, 360, 390, 440, 768, 1280px.
- [ ] On phones every visible `button` and `.tap-target` is ≥ 44×44px (the card-title buttons with `data-card-link` are exempt, since the whole card is their hit area).
- [ ] axe: no serious/critical violations, with the contact sheet closed and open.
- [ ] Every `target="_blank"` link has `rel` with `noreferrer`; every `<img>` has an `alt` attribute.
