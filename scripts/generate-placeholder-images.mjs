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
  Computer: ['#E0F2FE', '#BAE6FD', '#0369A1'],
  'Digital & AI': ['#EDE9FE', '#C4B5FD', '#5B21B6'],
  Accounting: ['#D1FAE5', '#A7F3D0', '#047857'],
  Programming: ['#FEF3C7', '#FDE68A', '#92400E'],
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = "'Bricolage Grotesque', 'DejaVu Sans', sans-serif";

async function write(path, svg, fmt, w, h) {
  if (!force && existsSync(path)) return;
  let img = sharp(Buffer.from(svg)).resize(w, h);
  img = fmt === 'jpg' ? img.jpeg({ quality: 84, mozjpeg: true }) : fmt === 'png' ? img.png() : img.webp({ quality: 80 });
  await img.toFile(path);
  console.log('wrote', path);
}

// The brand mark (keep in sync with src/lib/components/LogoMark.svelte)
const mark = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s / 48})">
  <rect width="48" height="48" rx="14" fill="url(#mk)"/>
  <path d="M20.5 13.5H15.5V34.5H23A10.5 10.5 0 0 0 30.4 16.6" fill="none" stroke="#fff" stroke-width="5.5" stroke-linejoin="round"/>
  <rect x="22.25" y="10.75" width="5.5" height="5.5" rx="1.4" fill="#FBBF24"/>
  <rect x="31" y="7" width="4.5" height="4.5" rx="1.2" fill="#FCD34D"/></g>`;
const markGrad = '<linearGradient id="mk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366F1"/><stop offset="1" stop-color="#3730A3"/></linearGradient>';

// Pixel scatter, the brand texture
const pixels = (seed, n, w, h, color, max = 0.5) => {
  let r = seed;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: n }, () => {
    const s = 8 + rnd() * 22;
    return `<rect x="${(rnd() * w).toFixed(0)}" y="${(rnd() * h).toFixed(0)}" width="${s.toFixed(0)}" height="${s.toFixed(0)}" rx="${(s / 4).toFixed(1)}" fill="${color}" opacity="${(0.15 + rnd() * max).toFixed(2)}"/>`;
  }).join('');
};

// Hero: an illustrated "study desk" scene in brand colours
const hero = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 1600 1000">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4F46E5"/><stop offset="1" stop-color="#1E1B4B"/></linearGradient>
    <radialGradient id="glow" cx=".7" cy=".3" r=".6"><stop offset="0" stop-color="#818CF8" stop-opacity=".7"/><stop offset="1" stop-color="#818CF8" stop-opacity="0"/></radialGradient>
    <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEF2FF"/></linearGradient>
    ${markGrad}
  </defs>
  <rect width="1600" height="1000" fill="url(#bg)"/>
  <rect width="1600" height="1000" fill="url(#glow)"/>
  ${pixels(7, 40, 1600, 1000, '#A5B4FC', 0.35)}
  <!-- laptop -->
  <rect x="420" y="250" width="760" height="470" rx="28" fill="#0E1530"/>
  <rect x="446" y="276" width="708" height="418" rx="14" fill="url(#scr)"/>
  <rect x="340" y="720" width="920" height="40" rx="20" fill="#C7D2FE"/>
  <!-- screen content: chart + code -->
  <rect x="486" y="316" width="300" height="24" rx="12" fill="#0E1530" opacity=".85"/>
  <rect x="486" y="356" width="200" height="16" rx="8" fill="#94A3B8"/>
  <g fill="#6366F1">
    <rect x="496" y="540" width="48" height="110" rx="10"/><rect x="566" y="490" width="48" height="160" rx="10"/>
    <rect x="636" y="440" width="48" height="210" rx="10" fill="#FBBF24"/><rect x="706" y="400" width="48" height="250" rx="10"/>
  </g>
  <rect x="830" y="316" width="284" height="334" rx="18" fill="#0E1530"/>
  <g>
    <rect x="860" y="350" width="120" height="14" rx="7" fill="#FBBF24"/><rect x="990" y="350" width="90" height="14" rx="7" fill="#818CF8"/>
    <rect x="884" y="386" width="170" height="14" rx="7" fill="#A5B4FC"/><rect x="884" y="422" width="110" height="14" rx="7" fill="#6EE7B7"/>
    <rect x="860" y="458" width="150" height="14" rx="7" fill="#818CF8"/><rect x="884" y="494" width="190" height="14" rx="7" fill="#A5B4FC"/>
    <rect x="884" y="530" width="90" height="14" rx="7" fill="#FBBF24"/><rect x="860" y="566" width="130" height="14" rx="7" fill="#6EE7B7"/>
  </g>
  <!-- floating cards -->
  <g transform="rotate(-8 300 330)"><rect x="170" y="250" width="260" height="160" rx="24" fill="#fff"/>
    <circle cx="225" cy="305" r="28" fill="#FEF3C7"/><text x="225" y="316" font-size="32" text-anchor="middle" font-family="${FONT}" font-weight="800" fill="#B45309">A+</text>
    <rect x="270" y="290" width="120" height="14" rx="7" fill="#0E1530"/><rect x="270" y="316" width="80" height="12" rx="6" fill="#94A3B8"/>
    <rect x="200" y="360" width="200" height="14" rx="7" fill="#E0E7FF"/><rect x="200" y="360" width="150" height="14" rx="7" fill="#6366F1"/></g>
  <g transform="rotate(6 1330 560)"><rect x="1210" y="470" width="250" height="190" rx="24" fill="#fff"/>
    ${mark(1240, 500, 64)}
    <rect x="1320" y="512" width="110" height="14" rx="7" fill="#0E1530"/><rect x="1320" y="538" width="70" height="12" rx="6" fill="#94A3B8"/>
    <rect x="1240" y="600" width="190" height="34" rx="17" fill="#FBBF24"/></g>
  <circle cx="1380" cy="240" r="70" fill="#FBBF24"/>
  <path d="M1350 240l20 20 40-40" fill="none" stroke="#0E1530" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const course = (c) => {
  const [bg, mid, fg] = palettes[c.category] ?? ['#F5F5F4', '#E7E5E4', '#44403C'];
  const label = c.title.replace(/\s*\(.*\)$/, '');
  const size = Math.min(64, Math.floor(980 / label.length));
  const seed = [...c.id].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${mid}"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#g)"/>
  ${pixels(seed, 22, 800, 500, fg, 0.18)}
  <circle cx="690" cy="80" r="180" fill="#fff" fill-opacity=".35"/>
  <rect x="300" y="120" width="200" height="130" rx="26" fill="#fff" fill-opacity=".75"/>
  <rect x="330" y="150" width="90" height="14" rx="7" fill="${fg}" opacity=".8"/>
  <rect x="330" y="176" width="140" height="12" rx="6" fill="${fg}" opacity=".35"/>
  <rect x="330" y="200" width="110" height="12" rx="6" fill="${fg}" opacity=".35"/>
  <text x="400" y="340" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="${size}" letter-spacing="-1" fill="${fg}">${esc(label)}</text>
  <text x="400" y="385" text-anchor="middle" font-family="${FONT}" font-weight="600" font-size="22" letter-spacing="3" fill="${fg}" fill-opacity=".7">${esc(c.category.toUpperCase())}</text>
</svg>`;
};

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>${markGrad}<radialGradient id="glow" cx=".85" cy=".1" r=".7"><stop offset="0" stop-color="#6366F1" stop-opacity=".55"/><stop offset="1" stop-color="#6366F1" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="#0E1530"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  ${pixels(3, 26, 1200, 630, '#A5B4FC', 0.25)}
  ${mark(90, 90, 96)}
  <text x="208" y="158" font-family="${FONT}" font-weight="800" font-size="68" letter-spacing="-2" fill="#fff">${esc(institute.shortName)}<tspan fill="#FBBF24">.</tspan></text>
  <text x="90" y="330" font-family="${FONT}" font-weight="800" font-size="70" letter-spacing="-2" fill="#fff">Learn calmly.</text>
  <text x="90" y="410" font-family="${FONT}" font-weight="800" font-size="70" letter-spacing="-2" fill="#A5B4FC">Grow confidently.</text>
  <text x="90" y="480" font-family="${FONT}" font-size="30" fill="#CBD5E1">${esc(institute.tagline)}</text>
  <rect x="90" y="518" width="520" height="62" rx="31" fill="#FBBF24"/>
  <text x="350" y="558" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="26" fill="#0E1530">${esc(institute.phoneDisplay)} · Free demo</text>
</svg>`;

const touch = readFileSync('static/favicon.svg', 'utf8');

for (const w of [640, 1080, 1600, 2000]) await write(`static/images/hero-${w}.webp`, hero(w, Math.round(w * 0.625)), 'webp', w, Math.round(w * 0.625));
for (const c of courses) await write(`static/${c.img.replace(/^\//, '')}`, course(c), 'webp', 800, 500);
await write('static/images/og.jpg', og, 'jpg', 1200, 630);
// iOS draws its own rounded corners, so fill the square
await write('static/apple-touch-icon.png', touch.replace('rx="14"', 'rx="0"'), 'png', 180, 180);
