// Brand artwork shared by the image scripts. Source of truth: static/brand/*.svg
// (vector traces of docs/brand/*-original.jpg), recoloured via COLORS below.
import { readFileSync } from 'node:fs';

const parse = (file) => {
  const s = readFileSync(file, 'utf8');
  const [x, y, w, h] = s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const paths = [...s.matchAll(/<path data-c="(\w+)" fill="[^"]+" d="([^"]+)"/g)].map((m) => ({ c: m[1], d: m[2] }));
  return { x, y, w, h, paths };
};
export const MARK = parse('static/brand/digitrum-mark.svg');
export const WORDMARK = parse('static/brand/digitrum-wordmark.svg');
// Logo colours, recoloured to the site palette. 'navy' / 'orange' name the two traced layers.
export const COLORS = {
  light: { mark: { navy: 'url(#dg)', orange: '#F59E0B' }, word: { navy: '#0E1530', orange: '#4F46E5' } },
  dark: { mark: { navy: '#fff', orange: '#FBBF24' }, word: { navy: '#fff', orange: '#A5B4FC' } },
};
const GRAD = '<defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366F1"/><stop offset="1" stop-color="#3730A3"/></linearGradient></defs>';

/** Nested <svg> placing the artwork at (x, y) with the given height. */
export function place(art, x, y, height, dark = false) {
  const width = (art.w / art.h) * height;
  const c = COLORS[dark ? 'dark' : 'light'][art === WORDMARK ? 'word' : 'mark'];
  const body = art.paths.map((p) => `<path fill="${c[p.c]}" d="${p.d}"/>`).join('');
  return { svg: `<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${art.x} ${art.y} ${art.w} ${art.h}">${GRAD}${body}</svg>`, width };
}
