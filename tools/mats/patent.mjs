// What the three patent mats share: the pale blue paper, two inks and the small letters that number the parts.
import { Pic } from './kit.mjs';

export const paper = '#dfe9ee', ink = '#1f5461', mid = '#6f97a1', tint = '#a9c6d0', faint = '#c6d8df';

/** Squared paper, as wide as the mat. */
export const sheet = (w, h) => new Pic(w, h, (x, y) => (x % 25 === 4 || y % 25 === 7 ? '#c9d9e1' : x % 5 === 4 || y % 5 === 2 ? '#d4e1e8' : paper));

// Three dots across and five down.
const LETTERS = { 0: 'xxx x.x x.x x.x xxx', 1: '.x. xx. .x. .x. xxx', 2: 'xxx ..x xxx x.. xxx', 3: 'xxx ..x .xx ..x xxx', 4: 'x.x x.x xxx ..x ..x', 5: 'xxx x.. xxx ..x xxx', 6: 'xxx x.. xxx x.x xxx', 7: 'xxx ..x ..x .x. .x.', 8: 'xxx x.x xxx x.x xxx', 9: 'xxx x.x xxx ..x xxx',
  A: 'xxx x.x xxx x.x x.x', B: 'xx. x.x xx. x.x xx.', C: 'xxx x.. x.. x.. xxx', D: 'xx. x.x x.x x.x xx.', E: 'xxx x.. xx. x.. xxx', F: 'xxx x.. xx. x.. x..', G: 'xxx x.. x.x x.x xxx', I: 'x x x x x', O: 'xxx x.x x.x x.x xxx', R: 'xx. x.x xx. x.x x.x', '.': '. . . . x', ' ': '.. .. .. .. ..' };
export function say(pic, words, x, y, c = ink) {
  for (const l of String(words)) { const rows = LETTERS[l].split(' '); rows.forEach((r, j) => [...r].forEach((d, i) => { if (d === 'x') pic.dot(x + i, y + j, c); })); x += rows[0].length + 1; }
  return x;
}

/** A shape filled with a paint and a line round it. */
export function part(pic, points, fill, line = ink) { if (fill) pic.poly(points, fill); return line ? pic.line([...points, points[0]], line) : pic; }
/** The slanted lines that say a part is cut through. `every` is how far they are apart, `way` 1 or -1 which way they lean. */
export const cut = (fill, line, every = 4, way = 1, wide = 1) => (x, y) => ((((x + way * y) % every) + every) % every < wide ? line : fill);
/** An arrow from one dot to the next. */
export function arrow(pic, [x0, y0], [x1, y1], c = ink) {
  pic.line([[x0, y0], [x1, y1]], c);
  // Straight up or down, the head has to be the same on both sides.
  if (Math.round(x0) === Math.round(x1)) { const x = Math.round(x1), y = Math.round(y1), s = Math.sign(y1 - y0); for (const i of [1, 2]) { pic.dot(x - i, y - s * i, c); pic.dot(x + i, y - s * i, c); } pic.dot(x - 1, y - s * 2, c); pic.dot(x + 1, y - s * 2, c); return pic; }
  const d = Math.hypot(x1 - x0, y1 - y0), u = (x1 - x0) / d, v = (y1 - y0) / d;
  for (const s of [1, -1]) pic.line([[x1, y1], [x1 - u * 2.4 - v * s * 1.6, y1 - v * 2.4 + u * s * 1.6]], c);
  return pic;
}
