// Generates local placeholder images for every path the site uses, so the site
// builds and passes its tests without remote images. Swap any file in
// static/images/ for a real photo (same name and size) and it just works.
//   npm run images            → only writes files that are missing
//   npm run images -- --force → overwrites everything
import sharp from 'sharp';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';

const force = process.argv.includes('--force');
const courses = JSON.parse(readFileSync('src/lib/data/courses.json', 'utf8'));
const institute = JSON.parse(readFileSync('src/lib/data/institute.json', 'utf8'));
mkdirSync('static/images/courses', { recursive: true });

const palettes = {
  Computer: ['#e0f2fe', '#7dd3fc', '#0369a1'],
  'Digital & AI': ['#ede9fe', '#c4b5fd', '#6d28d9'],
  Accounting: ['#d1fae5', '#6ee7b7', '#047857'],
  Programming: ['#fef3c7', '#fcd34d', '#92400e'],
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function write(path, svg, fmt, w, h) {
  if (!force && existsSync(path)) return;
  let img = sharp(Buffer.from(svg)).resize(w, h);
  img = fmt === 'jpg' ? img.jpeg({ quality: 82, mozjpeg: true }) : fmt === 'png' ? img.png() : img.webp({ quality: 78 });
  await img.toFile(path);
  console.log('wrote', path);
}

// Hero: calm, light abstract scene (photo goes on the right on desktop)
const hero = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 1600 1000">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dbeafe"/><stop offset=".55" stop-color="#e0f2fe"/><stop offset="1" stop-color="#f5f5f4"/></linearGradient>
    <radialGradient id="a" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#60a5fa" stop-opacity=".55"/><stop offset="1" stop-color="#60a5fa" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fcd34d" stop-opacity=".45"/><stop offset="1" stop-color="#fcd34d" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#bg)"/>
  <circle cx="1150" cy="330" r="420" fill="url(#a)"/>
  <circle cx="1380" cy="760" r="340" fill="url(#b)"/>
  <g fill="#1e3a8a" fill-opacity=".14">
    <rect x="900" y="560" width="520" height="300" rx="28"/>
    <rect x="960" y="380" width="400" height="230" rx="18"/>
  </g>
  <rect x="985" y="405" width="350" height="180" rx="10" fill="#fff" fill-opacity=".7"/>
</svg>`;

const course = (c) => {
  const [bg, mid, fg] = palettes[c.category] ?? ['#f5f5f4', '#d6d3d1', '#57534e'];
  const label = c.title.replace(/\s*\(.*\)$/, '');
  const size = Math.min(56, Math.floor(1050 / label.length));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#g)"/>
  <circle cx="680" cy="90" r="170" fill="#fff" fill-opacity=".35"/>
  <circle cx="90" cy="460" r="140" fill="#fff" fill-opacity=".25"/>
  <text x="400" y="270" text-anchor="middle" font-family="DejaVu Serif, Georgia, serif" font-weight="700" font-size="${size}" fill="${fg}">${esc(label)}</text>
  <text x="400" y="330" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="24" fill="${fg}" fill-opacity=".75">${esc(c.category)}</text>
</svg>`;
};

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eff6ff"/><stop offset="1" stop-color="#bfdbfe"/></linearGradient>
  <linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="160" cy="200" r="60" fill="url(#m)"/>
  <text x="160" y="222" text-anchor="middle" font-family="DejaVu Serif, serif" font-weight="700" font-size="62" fill="#fff">D</text>
  <text x="245" y="225" font-family="DejaVu Serif, serif" font-weight="700" font-size="72" fill="#0f172a">${esc(institute.shortName)}<tspan fill="#2563eb">.</tspan></text>
  <text x="100" y="360" font-family="DejaVu Serif, serif" font-weight="700" font-size="54" fill="#0f172a">Learn calmly. Grow confidently.</text>
  <text x="100" y="430" font-family="DejaVu Sans, sans-serif" font-size="30" fill="#334155">${esc(institute.tagline)}</text>
  <text x="100" y="530" font-family="DejaVu Sans, sans-serif" font-weight="700" font-size="30" fill="#1d4ed8">${esc(institute.phoneDisplay)} · Free demo class</text>
</svg>`;

const touch = readFileSync('static/favicon.svg', 'utf8');

for (const w of [640, 1080, 1600, 2000]) await write(`static/images/hero-${w}.webp`, hero(w, Math.round(w * 0.625)), 'webp', w, Math.round(w * 0.625));
for (const c of courses) await write(`static/${c.img.replace(/^\//, '')}`, course(c), 'webp', 800, 500);
await write('static/images/og.jpg', og, 'jpg', 1200, 630);
// iOS draws its own rounded corners, so fill the square
await write('static/apple-touch-icon.png', touch.replace('<circle cx="32" cy="32" r="32"', '<rect width="64" height="64"'), 'png', 180, 180);
