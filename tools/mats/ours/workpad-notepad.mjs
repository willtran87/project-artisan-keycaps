// Our own: a designer's desk from above, one keycap in the calipers, and a paw that has plans for it.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A desk from above: a notebook of keycap sketches, a red cap in calipers, and a cat about to help.';

const paper = '#f7f9f7', white = shades('#eceeec'), cyan = shades('#4fb4d6'), red = shades('#d0606a'), pale = '#b9dbe6', ink = '#1d3f56', lead = '#4a6478', steel = shades('#a9bcc6'), wood = shades('#e2b98c');
const FONT = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 8: '111101111101111', '.': '000000000000010' };

export default (w, h) => {
  const p = new Pic(w, h, cyan[4]);
  // The desk top: broad boards, seen from right above.
  for (let j = 0; j < 5; j++) { p.rect(0, j * 24 - 3, w, 24, j % 2 ? cyan[4] : '#5dbcdb').rect(0, j * 24 - 3, w, 1, cyan[3]); for (let i = 0; i < 9; i++) { const x = hash(i, j, 1, 1) * w, n = 12 + hash(i, j, 2, 1) * 30; p.rect(Math.round(x), j * 24 + Math.round(hash(i, j, 3, 1) * 18), Math.round(n), 1, i % 3 ? cyan[3] : cyan[5]); } p.rect((j * 97 + 40) % w, j * 24 - 3, 1, 24, cyan[3]); }

  // The notebook, open in the middle, and its shadow.
  p.rect(66, 9, 128, 101, cyan[2]);
  part(p, (l) => l.rect(62, 5, 128, 101, red[3]).rect(64, 7, 61, 97, white[2]).rect(127, 7, 61, 97, white[2]).rect(65, 6, 60, 96, paper).rect(127, 6, 60, 96, paper).rect(119, 6, 6, 96, white[4]).rect(127, 6, 4, 96, white[4]), ink);
  for (let y = 18; y < 100; y += 6) p.rect(66, y, 53, 1, pale).rect(132, y, 54, 1, pale);
  p.rect(74, 6, 1, 96, red[5]).rect(140, 6, 1, 96, red[5]);
  for (let y = 11; y < 100; y += 7) { p.rect(120, y, 3, 3, ink).rect(129, y, 3, 3, ink); part(p, (l) => l.rect(121, y, 10, 2, steel[4]).rect(121, y, 10, 1, steel[6]), ink); }

  // Left page: the cap from a corner, with its measurements.
  const sketch = (pts, c = lead) => p.line(pts, c);
  p.poly([[86, 42], [100, 47], [100, 64], [81, 57]], white[3]).poly([[100, 47], [111, 40], [115, 54], [100, 64]], white[2]);
  sketch([[86, 42], [97, 35], [111, 40], [100, 47], [86, 42]]); sketch([[86, 42], [81, 57], [100, 64], [115, 54], [111, 40]]); sketch([[100, 47], [100, 64]]); sketch([[89, 42], [98, 38], [107, 41]], steel[3]);
  sketch([[79, 61], [98, 68]], red[4]); sketch([[78, 59], [80, 64]], red[4]); sketch([[97, 66], [99, 71]], red[4]);
  sketch([[118, 40], [118, 54]], red[4]); p.rect(116, 40, 3, 1, red[4]).rect(116, 54, 3, 1, red[4]);
  const words = (x, y, list, c) => { let at = x; for (const n of list) { p.rect(at, y, n, 1, c).rect(at + 1, y - 1, Math.max(1, n - 2), 1, c); at += n + 2; } };
  words(78, 16, [9, 5, 12], ink); words(78, 22, [6, 8], lead); words(78, 76, [5, 9, 7, 6], lead); words(78, 82, [10, 4, 9], lead); words(78, 88, [7, 7], lead); words(78, 94, [4, 11, 5], red[3]);

  // Right page: the rows in profile, one ticked and one not, and the stem from below.
  words(144, 16, [7, 10, 6], ink);
  [[144, 33, 0, 11], [155, 31, 1, 11], [166, 30, 3, 11], [177, 28, 5, 9]].forEach(([x, y, tilt, n]) => { p.poly([[x + 2, y], [x + n - 2, y + tilt * 0.6], [x + n, 42], [x, 42]], white[3]); sketch([[x + 2, y], [x + n - 2, y + tilt * 0.6], [x + n - 1, 42], [x, 42], [x + 2, y]]); });
  sketch([[148, 47], [150, 50], [155, 44]], cyan[2]); sketch([[178, 46], [183, 51]], red[4]); sketch([[183, 46], [178, 51]], red[4]);
  p.ring(163, 74, 15, 15, lead).rect(161, 69, 5, 11, white[2]).rect(158, 72, 11, 5, white[2]); sketch([[161, 69], [165, 69], [165, 72], [168, 72], [168, 76], [165, 76], [165, 79], [161, 79], [161, 76], [158, 76], [158, 72], [161, 72], [161, 69]]);
  p.dot(163, 74, red[4]); sketch([[163, 74], [174, 63]], red[4]); words(144, 96, [8, 5, 10], lead);

  // A mug, seen from above, on the ring it left yesterday.
  p.ring(38, 40, 17, 17, cyan[2]).ring(38, 40, 16, 16, cyan[3]);
  p.oval(30, 30, 20, 20, cyan[2]);
  part(p, (l) => l.line([[38, 36], [51, 43]], white[4], 6).oval(27, 26, 18, 18, white[5]), ink);
  p.oval(27, 26, 15, 15, white[2]).oval(28, 27, 14, 14, '#7a4a42').oval(28, 28, 12, 12, '#92604c').line([[18, 25], [20, 20], [25, 17]], '#c79a7a').line([[36, 32], [34, 35]], '#b98a6a').line([[42, 38], [49, 42]], white[6], 2);

  // A set square, and the caps that have had their turn.
  const square = (x, y) => (x + y) % 2 ? null : pale;
  p.poly([[6, 58], [6, 109], [58, 109]], square).poly([[16, 83], [16, 99], [33, 99]], cyan[4]);
  p.line([[5, 56], [5, 110], [60, 110], [5, 56]], ink).line([[16, 82], [16, 99], [34, 99], [16, 82]], ink).line([[6, 59], [56, 109]], paper); for (let x = 10; x < 52; x += 4) p.rect(x, 106, 1, x % 5 ? 3 : 4, ink);
  /** A keycap from right above, `n` dots wide. */
  const cap = (x, y, n, t) => { p.rect(x + 2, y + 3, n + 1, n + 1, cyan[2]); return part(p, (l) => { const a = Math.round(n * 0.17), b = Math.round(n * 0.1), k = n - a * 2; l.rect(x, y, n, n, t[2]).poly([[x, y], [x + a, y + b], [x + a, y + b + k], [x, y + n]], t[4]).poly([[x, y], [x + n, y], [x + n - a, y + b], [x + a, y + b]], t[5]).poly([[x + n, y], [x + n, y + n], [x + n - a, y + b + k], [x + n - a, y + b]], t[3]).rect(x + a, y + b, k, k, t[4]).rect(x + a, y + b, k, 1, t[6]).rect(x + a, y + b, Math.max(1, Math.round(k * 0.18)), k, t[5]).rect(x + a + k - Math.round(k * 0.18), y + b, Math.round(k * 0.18), k, t[3]); }, ink); };
  cap(36, 57, 16, white); cap(49, 80, 12, cyan);

  // The cap that is being measured, in the calipers.
  p.poly([[199, 24], [256, 24], [256, 38], [199, 38]], cyan[2]);
  cap(212, 40, 28, red);
  part(p, (l) => {
    l.rect(196, 17, 70, 9, steel[4]).rect(196, 17, 70, 1, steel[6]).rect(196, 25, 70, 1, steel[2]).poly([[200, 17], [211, 17], [211, 62], [207, 58], [200, 34]], steel[4]).rect(200, 17, 1, 17, steel[6]).poly([[202, 17], [208, 17], [208, 6]], steel[4]);
    l.rect(241, 12, 21, 18, ink).poly([[241, 28], [252, 28], [252, 34], [246, 58], [241, 62]], steel[3]).poly([[244, 12], [250, 12], [244, 5]], steel[3]).rect(243, 14, 17, 9, '#cfe6d8');
  }, ink);
  for (let x = 213; x < 240; x += 3) p.rect(x, 21, 1, (x - 213) % 15 ? 2 : 4, ink);
  [...'18.2'].forEach((c, i) => [...FONT[c]].forEach((v, k) => v === '1' && p.dot([244, 248, 251, 255][i] + (k % 3), 16 + Math.floor(k / 3), ink)));
  p.rect(244, 26, 3, 2, red[4]).rect(249, 26, 3, 2, steel[5]);

  // A pencil across the page, with shavings.
  p.line([[96, 111], [146, 87]], cyan[2], 4);
  part(p, (l) => l.line([[92, 108], [138, 86]], red[4], 5).line([[91, 106], [137, 84]], red[5]).line([[93, 110], [139, 88]], red[2]).line([[88, 110], [92, 108]], steel[5], 5).line([[84, 112], [87, 110]], red[6], 5).poly([[136, 83], [140, 90], [147, 82]], wood[5]).poly([[143, 82], [144, 85], [148, 81]], ink), ink);
  for (const [x, y] of [[199, 84], [206, 92], [196, 97]]) part(p, (l) => l.oval(x, y, 3.4, 2.4, wood[5]).rect(x - 3, y + 1, 6, 1, red[4]).dot(x, y, wood[2]), ink);
  // The paw.
  p.poly([[224, 88], [246, 82], [262, 100], [262, 118], [236, 118]], cyan[2]);
  part(p, (l) => { l.poly([[222, 78], [240, 74], [262, 98], [262, 118], [240, 118]], white[5]).oval(229, 76, 10, 7, white[5]).oval(220, 74, 4, 5, white[5]).oval(227, 71, 4, 5, white[5]).oval(234, 71, 4, 4.4, white[5]); l.each((c, x, y) => (y > 92 + (262 - x) * 0.5 ? white[3] : x > 248 - (y - 84) * -0.2 && y < 118 ? '#93a9b5' : c)); }, ink);
  p.line([[223, 72], [223, 77]], ink).line([[231, 69], [231, 75]], ink); for (const [x, y] of [[219, 68], [227, 65], [234, 66]]) p.rect(x, y - 1, 1, 2, ink);
  return p;
};
