# 2. Content

All copy on the page. Values in `{braces}` come from [`data/institute.json`](data/institute.json)
(e.g. `{city}` = `Dehradun`, `{shortName}` = `Digitrum`). Course content is in
[`data/courses.json`](data/courses.json) and is not repeated here.

## Institute facts

| Field | Value |
|---|---|
| name | Digitrum Computer & Digital Marketing Academy |
| shortName | Digitrum |
| tagline | Computer, digital marketing & AI courses in Dehradun |
| city | Dehradun |
| website | https://www.digitrum.in |
| phoneDisplay | +91 87440 75807 |
| phoneE164 (for `tel:`) | +918744075807 |
| whatsappNumber (for `wa.me`) | 918744075807 |
| whatsappDefaultMessage | Hi Digitrum! I'd like to know more about your courses. |
| instagramUrl / handle | https://instagram.com/Digitrum.institute · @Digitrum.institute |
| address | 727J+4R3, New Canal Rd, Mothrowala, Dehradun, Uttarakhand 248121 |
| hours | Mon – Fri: 11:00 AM – 6:00 PM · Saturday, Sunday: Closed |

## Courses (11)

| id | Title | Category | Emoji | Duration |
|---|---|---|---|---|
| computer-basic-to-advance | Computer Basic to Advance | Computer | 💻 | 3 months |
| ccc | CCC (Course on Computer Concepts) | Computer | 📝 | 3 months |
| dca | DCA (Diploma in Computer Applications) | Computer | 🎓 | 6 months |
| adca | ADCA (Advanced Diploma in Computer Applications) | Computer | 🏅 | 12 months |
| digital-marketing | Digital Marketing | Digital & AI | 📈 | 3 months |
| ai-tools-prompt-engineering | AI Tools & Prompt Engineering | Digital & AI | 🤖 | 2 months |
| power-bi-data-analytics | Power BI & Data Analytics | Digital & AI | 📊 | 3 months |
| tally-prime-gst | Tally Prime with GST | Accounting | 🧾 | 3 months |
| python | Python Programming | Programming | 🐍 | 3 months |
| java | Java Programming | Programming | ☕ | 3 months |
| cpp | C++ Programming | Programming | ⚙️ | 3 months |

All have `schedule: "Morning & evening batches"`. Order in the array is the display order.

### Course object shape

```ts
type Course = {
  id: string;          // kebab-case, unique; also the image file name
  title: string;       // unique
  category: string;    // filter chips are built from these, in first-seen order
  emoji: string;       // shown next to the title and as the image fallback
  desc: string;        // one line on the card
  duration: string;
  schedule: string;
  img: string;         // "/images/courses/<id>.webp"
  level: string;       // details sheet pill
  overview: string;    // details sheet paragraph (> 50 chars)
  syllabus: string[];  // "What you'll learn"
  suitableFor: string[]; // "Who it's for"
  outcomes: string[];  // "After this course"
};
```

## Features ("Why Digitrum")

1. Certified & authorized training centre
2. Patient, experienced faculty
3. Morning & evening timings
4. Certificate on completion
5. Free demo class before joining

## Copy by section

### Phone brand row (hero, phones only)
- Logo, then a button: **Enquire**

### Hero (`#home`)
- Badge (with a small blue dot): **Admissions open · New batch starts Monday**
- `<h1>`, two parts:
  - small line (sans, blue): **Computer & Digital Marketing Courses in {city}**
  - display line: **Learn calmly.** `<br>` **Grow confidently.**
- Paragraph: **Small-batch computer, digital marketing & AI courses in {city} — patient teaching,
  practical skills, and a quiet space that helps you focus.**
- Buttons: **Enquire / Join now** (primary) · **See courses →** (link to `#courses`)
- Image alt: `Students learning together at {name}`

### Courses (`#courses`)
- Eyebrow: **Courses** · Title: **What we teach** · Subtitle: **Small batches and a free demo class for every course.**
- Chips: **All**, then each category: Computer, Digital & AI, Accounting, Programming
- Card: category badge, emoji + title, desc, 📅 duration, 🕒 schedule, buttons **View details** · **Join now**
- Card image alt: `{course.title} course at {name}, {city}`
- "View details" `aria-label`: `View details: {course.title}`
- Below grid: **Showing {visible} of {total} courses**

### About (`#about`)
- Eyebrow: **Why {shortName}** · Title: **A calm place to learn** · Subtitle: **We keep batches small
  and teaching practical — so every student gets real attention.**
- Feature list with check icons
- Card heading **Visit us**
  - **Address** → address text, linked to the Maps listing
  - Map iframe, title `Map showing {address}`
  - Buttons: **Get directions** (pin icon) · **Open in Maps →**
  - **Timings** → hours rows (day left, time right, bold)
  - **Instagram** → `{instagramHandle}`
- Demo CTA box: **Not sure which course fits you?** / **Take a free demo class — no pressure, just
  learning.** / button **Book a free demo**

### Footer
- **{name}** (display font)
- **Computer, digital marketing & AI courses in {city} · Small batches, big confidence**
- Round icon links: WhatsApp (`aria-label="WhatsApp"`), Instagram (`aria-label="Instagram"`)
- Desktop only, column 2 heading **Courses**: every course title as a button opening its details
- Desktop only, column 3 heading **Visit or call**: address (Maps link), phone (`tel:` link), hours as `Day: **time**`
- Bottom line: **© {current year} {name} · All rights reserved**

### Bottom nav (phones)
Home · Courses · About · Contact

### Top nav (desktop)
Logo · Home · Courses ▾ · About · (≥1024px) 📞 {phoneDisplay} · **Enquire**
- Courses dropdown: every course as emoji + **title** + `{category} · {duration}`, then **See all courses →**

### Contact sheet
- Heading **Get in touch**
- Sub-line: **We reply within minutes during working hours.** or, when opened from a course,
  **Enquiring about {course title}** (title bold)
- Close button `aria-label="Close contact sheet"`
- Options:
  - **Chat on WhatsApp** / Fastest reply · usually in minutes
  - **Call us** / {phoneDisplay}
  - **Instagram** / {instagramHandle} · student work & updates
- Footer line with clock icon: `{hours[0].day} · {hours[0].time}`
- Dialog `aria-label="Contact options"`

### Course details sheet
- Eyebrow: `{category}` · `<h2>` `{title}` · close button `aria-label="Close course details"`
- 16:9 image, then pills: 📅 duration, 🕒 schedule, level (blue pill)
- Overview paragraph
- **What you'll learn** (dot bullets) · **Who it's for** (check bullets) · **After this course** (check bullets)
- Sticky footer: button **Enquire about this course**, small line **Free demo class · Certificate on completion**
- Dialog `aria-label="{title} course details"`

## WhatsApp messages

- General: `{whatsappDefaultMessage}`
- From a course: `Hi {shortName}! I'd like to join the "{course title}" course. Please share the details.`

## Page `<title>` and description

- Title: `Computer & Digital Marketing Courses in Dehradun | Digitrum`
- Description: `Digitrum, Dehradun: computer, CCC, DCA, ADCA, digital marketing, AI tools, Power BI, Tally with GST, Python, Java & C++ courses. Free demo class.`
