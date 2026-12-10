// Brand artwork shared by the image scripts. Source of truth: static/brand/*.svg
// (vector traces of docs/brand/*-original.jpg). Navy #012360, orange #F77601.
import { readFileSync } from 'node:fs';

const parse = (file) => {
  const s = readFileSync(file, 'utf8');
  const [x, y, w, h] = s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const paths = [...s.matchAll(/<path data-c="(\w+)" fill="[^"]+" d="([^"]+)"/g)].map((m) => ({ c: m[1], d: m[2] }));
  return { x, y, w, h, paths };
};
export const MARK = parse('static/brand/digitrum-mark.svg');
export const WORDMARK = parse('static/brand/digitrum-wordmark.svg');
export const NAVY = '#012360';
export const ORANGE = '#F77601';

/** Nested <svg> placing the artwork at (x, y) with the given height; navy becomes white when dark. */
export function place(art, x, y, height, dark = false) {
  const width = (art.w / art.h) * height;
  const body = art.paths.map((p) => `<path fill="${p.c === 'navy' ? (dark ? '#fff' : NAVY) : ORANGE}" d="${p.d}"/>`).join('');
  return { svg: `<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${art.x} ${art.y} ${art.w} ${art.h}">${body}</svg>`, width };
}
