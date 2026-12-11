// Rebuilds the horizontal logo files static/brand/digitrum-logo.svg (light backgrounds)
// and digitrum-logo-white.svg (dark backgrounds) from the traces and colours in brand.mjs.
//   node scripts/brand-lockups.mjs
import { writeFileSync } from 'node:fs';
import { MARK, WORDMARK, place } from './brand.mjs';

for (const [file, dark] of [['digitrum-logo.svg', false], ['digitrum-logo-white.svg', true]]) {
  const m = place(MARK, 0, 0, 120, dark);
  const w = place(WORDMARK, m.width + 32, 41, 38, dark);
  const width = Math.ceil(m.width + 32 + w.width);
  writeFileSync(`static/brand/${file}`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 120">${m.svg}${w.svg}</svg>\n`);
}
console.log('digitrum-logo.svg + digitrum-logo-white.svg');
