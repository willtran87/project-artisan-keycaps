// Our own: a coast of basalt columns, with one yellow coat on it.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'Basalt columns stepping into a calm grey sea by moonlight, with an angler in yellow and a seal.';

const s = ['#1a1c22', '#272a31', '#35373f', '#474c56', '#5d626c', '#7a808b', '#9da3ad', '#c6cad1', '#eceef0'], yellow = shades('#e2b714'), ink = s[0], skin = '#d8b49a';

/** One six-sided column: `a` half its width, `b` half the depth of its top. Lit from the left. */
function column(p, x, y, high, a, b, wet, seed) {
  const top = y - high, t = hash(seed, 3, 4, 4), up = t < 0.25 ? s[6] : t < 0.8 ? s[5] : s[4], q = a / 2;
  p.poly([[x - a, top], [x - q, top + b], [x - q, y + b], [x - a, y]], s[4]).poly([[x - q, top + b], [x + q, top + b], [x + q, y + b], [x - q, y + b]], s[3]).poly([[x + q, top + b], [x + a, top], [x + a, y], [x + q, y + b]], s[2]);
  p.poly([[x - a, top], [x - q, top - b], [x + q, top - b], [x + a, top], [x + q, top + b], [x - q, top + b]], up);
  // Its edges, and the cracks that go round it every so often.
  p.line([[x - a, y], [x - a, top], [x - q, top - b], [x + q, top - b], [x + a, top], [x + a, y]], s[1]).line([[x - a + 1, top], [x - q, top + b], [x + q, top + b], [x + a - 1, top]], s[7]).line([[x - q, top + b + 1], [x - q, y + b]], s[5]).line([[x + q, top + b + 1], [x + q, y + b]], s[1]);
  for (let k = 9 + t * 9; k < high; k += 10 + hash(seed, k, 1, 1) * 8) p.line([[x - a + 1, top + k], [x - q, top + b + k], [x + q, top + b + k], [x + a - 1, top + k]], s[1]);
  if (wet) p.line([[x - a - 1, y + 1], [x - q, y + b + 1], [x + q, y + b + 1], [x + a + 1, y + 1]], s[8]);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([s[1], s[2], s[2], s[3], s[3], s[4]], (x, y) => y / 54 + 0.0005 * (90 - x), { soft: 0.6 }));
  // The moon in long thin clouds.
  p.each((c, x, y) => { const d = Math.hypot(x - 74, y - 20) + ((x + y) % 2 ? 1 : -1); return d < 18 ? s[4] : d < 28 && c !== s[4] ? s[3] : c; }).oval(74, 20, 10, 10, s[8]);
  for (const [x, y, r] of [[70, 17, 2], [78, 22, 2.6], [74, 26, 1.4]]) p.oval(x, y, r, r * 0.8, s[7]);
  for (const [x, y, n, c] of [[40, 27, 34, s[2]], [92, 24, 26, s[2]], [18, 13, 26, s[3]], [128, 14, 32, s[3]], [110, 36, 40, s[4]], [22, 40, 30, s[4]], [170, 28, 30, s[4]]]) p.oval(x, y, n, 1.8, c).oval(x + n * 0.2, y - 2, n * 0.5, 1.6, c);

  // The sea, and the road the moon makes on it.
  p.rect(0, 54, w, h, bands([s[4], s[3], s[3], s[2], s[2], s[1]], (x, y) => (y - 54) / 62, { soft: 0.6 })).rect(0, 54, w, 1, s[5]);
  glints(p, 57, 112, [s[4], s[5], s[1]], 5, { n: 70, x1: 200 });
  for (let i = 0; i < 40; i++) { const y = 56 + i * 1.42, n = 4 + i * 0.3 + hash(i, 1, 2, 3) * 7, x = 74 + (hash(i, 2, 2, 3) - 0.5) * (6 + i * 0.55); p.rect(x - n / 2, y, n, 1, i % 3 ? s[7] : s[8]); }

  // An island far out, made of the same stuff.
  part(p, (l) => { for (let x = 6; x < 44; x += 3) { const n = 15 - Math.abs(x - 23) * 0.5 + (hash(x, 1, 8, 8) * 5 | 0); l.rect(x, 55 - n, 3, n, (u) => (u === x ? s[3] : s[2])).rect(x, 55 - n, 3, 1, s[4]); } l.rect(20, 48, 6, 7, s[1]); });
  p.rect(4, 55, 42, 1, s[6]);

  // The coast, row after row, from the cliff on the right down into the water.
  const a = 9, b = 4, rows = [];
  for (let r = 0; r < 8; r++) for (let odd = 0; odd < 2; odd++) for (let i = -1; i < 11; i++) {
    const x = i * a * 3 + odd * a * 1.5, y = 62 + r * b * 2 + odd * b, n = hash(i * 2 + odd, r, 6, 2);
    let high = Math.min(60 - r * 2, (x - 126 - r * 7) * 0.58 + n * 10); if (x < 60 && r > 4) high = Math.max(high, (40 - x - (7 - r) * 14) * 0.45 + n * 5);
    if (Math.abs(x - 162) < 6 && r === 5) high = 22;
    if (high > 3) rows.push([x, y, Math.round(high / 3) * 3, r * 40 + i * 2 + odd]);
  }
  for (const [x, y, high, seed] of rows) column(p, x, y, high, a, b, high < 24, seed);

  // The angler on the first column with a view, and a lantern on the next.
  part(p, (l) => l.line([[136, 45], [128, 46], [126, 55]], s[3], [6, 5, 5]).rect(121, 54, 7, 4, yellow[3]).rect(121, 54, 7, 1, yellow[5]), ink);
  part(p, (l) => l.blob([[129, 31], [134, 27], [141, 30], [145, 40], [144, 49], [130, 49], [130, 42]], (x, y) => (x > 140 ? yellow[2] : x < 133 ? yellow[5] : yellow[4])), ink);
  part(p, (l) => l.oval(133, 23, 4.4, 4.6, skin).poly([[126, 21], [130, 15], [137, 15], [141, 24], [144, 28], [137, 24], [129, 21]], (x, y) => (x > 136 ? yellow[3] : yellow[5])), ink);
  p.rect(130, 23, 1, 2, ink).line([[129, 27], [131, 27]], ink).rect(133, 26, 4, 2, s[4]);
  p.line([[127, 40], [116, 30], [104, 21], [95, 16]], ink, [2.4, 1]).line([[95, 16], [95, 82]], s[6]);
  part(p, (l) => l.line([[138, 33], [132, 41], [125, 38]], yellow[4], [5, 5, 4]).oval(125, 38, 1.6, 1.6, skin), ink);
  part(p, (l) => l.rect(147, 34, 7, 9, yellow[6]).rect(149, 36, 3, 6, '#fff6cf').rect(146, 43, 9, 2, s[2]).rect(146, 32, 9, 2, s[2]).rect(150, 29, 1, 3, s[5]), ink);
  // A bucket, still empty.
  part(p, (l) => l.poly([[157, 32], [167, 32], [165, 40], [159, 40]], (x) => (x < 160 ? s[7] : s[5])).rect(157, 32, 10, 1, s[8]), ink);

  // The float, and the seal that would like a word.
  p.rect(94, 82, 3, 2, yellow[5]).rect(94, 84, 3, 1, s[8]).line([[90, 86], [100, 86]], s[6]);
  part(p, (l) => l.blob([[104, 91], [103, 82], [106, 76], [112, 74], [118, 78], [120, 85], [121, 91]], (x, y) => (x < 108 ? s[6] : x < 116 ? s[5] : s[4])), ink);
  p.rect(107, 79, 2, 2, ink).rect(114, 79, 2, 2, ink).dot(107, 79, s[8]).dot(114, 79, s[8]).oval(110, 84, 3, 2, s[7]).rect(110, 82, 2, 1, ink).dots([[105, 84], [104, 85], [116, 84], [117, 85]], s[8]);
  p.rect(98, 92, 28, 1, s[8]).rect(94, 94, 14, 1, s[6]).rect(112, 95, 18, 1, s[6]).rect(103, 91, 19, 1, s[2]);

  // Two birds who have seen it all before.
  for (const [x, y, d] of [[13, 105, 1], [29, 108, -1]]) { part(p, (l) => l.blob([[x - 3, y], [x - 4, y - 6], [x - 2, y - 12], [x + 2, y - 12], [x + 4, y - 6], [x + 3, y]], ink).oval(x + d, y - 4, 2.4, 3.6, s[8]).rect(x - 2 + d, y - 12, 4, 4, s[8]).rect(x - 2, y - 14, 5, 2, ink), s[1]); p.rect(d > 0 ? x + 4 : x - 6, y - 11, 3, 2, yellow[4]).dot(x + d, y - 11, ink).rect(x - 2, y + 1, 2, 1, yellow[4]).rect(x + 1, y + 1, 2, 1, yellow[4]); }
  return p;
};
