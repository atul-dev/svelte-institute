// Regenerates docs/data/*.json from src/data/*.js.
// Run from the repo root:  npm run build && node docs/scripts/export-data.mjs .
// (structured-data.json is read from dist/index.html, so build first.)
import { writeFileSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const root = process.argv[2];
const { INSTITUTE, FEATURES, COURSES } = await import(pathToFileURL(`${root}/src/data/instituteData.js`));
const hero = await import(pathToFileURL(`${root}/src/data/heroImage.js`));
// locationData.js imports without an extension, so read its LOCATION values from source
const src = readFileSync(`${root}/src/data/locationData.js`, 'utf8');
const mapsLink = src.match(/mapsLink:\s*'([^']+)'/)[1];
const lat = Number(src.match(/lat:\s*([\d.]+)/)[1]);
const lng = Number(src.match(/lng:\s*([\d.]+)/)[1]);
const target = `${lat},${lng}`;
const location = {
  address: INSTITUTE.address, mapsLink, lat, lng, showMap: true,
  derived: {
    mapsOpenUrl: mapsLink,
    mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(target)}`,
    mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(target)}&z=16&output=embed`,
  },
};
const w = (f, d) => writeFileSync(`${root}/docs/data/${f}`, JSON.stringify(d, null, 2) + '\n');
w('institute.json', INSTITUTE);
w('features.json', FEATURES);
w('courses.json', COURSES);
w('location.json', location);
w('hero-image.json', { HERO_IMG: hero.HERO_IMG, HERO_SRCSET: hero.HERO_SRCSET, HERO_SIZES: hero.HERO_SIZES, SHARE_IMG_PATH: hero.SHARE_IMG_PATH });
console.log('ok', COURSES.length, 'courses');
const built = readFileSync(`${root}/dist/index.html`, 'utf8').match(/<script type="application\/ld\+json">(.*?)<\/script>/);
if (built) w('structured-data.json', JSON.parse(built[1]));
else console.warn('dist/index.html not found or has no JSON-LD: run npm run build first');
