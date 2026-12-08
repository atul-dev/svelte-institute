// Turns source photos into the site's image files.
//   node scripts/process-photos.mjs <folder>
// The folder holds hero.jpg and <course-id>.jpg (any format sharp reads, any size).
// Writes static/images/hero-{640,1080,1600,2000}.webp, static/images/og.jpg and
// static/images/courses/<id>.webp (800×500). Missing files are skipped.
import sharp from 'sharp';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = process.argv[2];
if (!src) throw new Error('usage: node scripts/process-photos.mjs <folder>');
const courses = JSON.parse(readFileSync('src/lib/data/courses.json', 'utf8'));
const institute = JSON.parse(readFileSync('src/lib/data/institute.json', 'utf8'));
const find = (name) => ['jpg', 'jpeg', 'png', 'webp'].map((e) => join(src, `${name}.${e}`)).find(existsSync);

for (const c of courses) {
  const f = find(c.id);
  if (!f) { console.warn('skip', c.id); continue; }
  await sharp(f).rotate().resize(800, 500, { fit: 'cover', position: sharp.strategy.attention })
    .webp({ quality: 76 }).toFile(`static${c.img}`);
  console.log('course', c.id);
}

const hero = find('hero');
if (hero) {
  for (const w of [640, 1080, 1600, 2000]) {
    await sharp(hero).rotate().resize(w, Math.round(w * 0.6667), { fit: 'cover', position: 'centre' })
      .webp({ quality: w > 1080 ? 72 : 76 }).toFile(`static/images/hero-${w}.webp`);
  }
  // Link preview: the photo under an ink gradient, with the logo and headline
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const F = "'Bricolage Grotesque', 'DejaVu Sans', sans-serif";
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0E1530" stop-opacity=".96"/><stop offset=".55" stop-color="#0E1530" stop-opacity=".82"/><stop offset="1" stop-color="#0E1530" stop-opacity=".15"/></linearGradient>
    <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366F1"/><stop offset="1" stop-color="#3730A3"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#o)"/>
    <g transform="translate(80 80) scale(1.75)"><rect width="48" height="48" rx="14" fill="url(#mk)"/>
      <path d="M20.5 13.5H15.5V34.5H23A10.5 10.5 0 0 0 30.4 16.6" fill="none" stroke="#fff" stroke-width="5.5" stroke-linejoin="round"/>
      <rect x="22.25" y="10.75" width="5.5" height="5.5" rx="1.4" fill="#FBBF24"/><rect x="31" y="7" width="4.5" height="4.5" rx="1.2" fill="#FCD34D"/></g>
    <text x="185" y="140" font-family="${F}" font-weight="800" font-size="60" fill="#fff">${esc(institute.shortName)}<tspan fill="#FBBF24">.</tspan></text>
    <text x="80" y="320" font-family="${F}" font-weight="800" font-size="66" fill="#fff">Learn calmly.</text>
    <text x="80" y="395" font-family="${F}" font-weight="800" font-size="66" fill="#A5B4FC">Grow confidently.</text>
    <text x="80" y="460" font-family="${F}" font-size="28" fill="#CBD5E1">${esc(institute.tagline)}</text>
    <rect x="80" y="505" width="520" height="62" rx="31" fill="#FBBF24"/>
    <text x="340" y="545" text-anchor="middle" font-family="${F}" font-weight="700" font-size="26" fill="#0E1530">${esc(institute.phoneDisplay)} · Free demo</text>
  </svg>`;
  await sharp(hero).rotate().resize(1200, 630, { fit: 'cover' })
    .composite([{ input: Buffer.from(overlay) }]).jpeg({ quality: 82, mozjpeg: true }).toFile('static/images/og.jpg');
  console.log('hero + og');
}
