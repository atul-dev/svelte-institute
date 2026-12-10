// Builds static/favicon.svg and static/apple-touch-icon.png from the brand mark.
//   node scripts/brand-icons.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { MARK, place } from './brand.mjs';

const icon = (size, radius, pad) => {
  const h = (size - pad * 2) * (MARK.h / MARK.w);
  const m = place(MARK, pad, (size - h) / 2, h);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#fff"/>${m.svg}</svg>`;
};
writeFileSync('static/favicon.svg', icon(64, 14, 5));
await sharp(Buffer.from(icon(180, 0, 24))).png().toFile('static/apple-touch-icon.png');
console.log('favicon.svg + apple-touch-icon.png');
