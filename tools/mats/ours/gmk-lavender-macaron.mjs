// Our own: macarons in a shop window at night, set out like a small theatre, and a mouse in the front row.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A shop window at night made up as a theatre, with a tower of macarons and a mouse who got in.';

const { floor, round, sin, cos, PI, hypot, max } = Math;
const night = shades('#34235b'), pale = shades('#b9b6d7'), violet = shades('#8173b5'), orchid = shades('#a55ca4'), berry = shades('#c43c69'), cream = shades('#f1dfe6'), gold = shades('#dba862'), ink = '#170d30', white = '#fbf5fa', glow = '#ffe3a6';

/** A macaron from the side, `w` wide, standing on (x, foot): shell, frilled foot, filling, foot, shell. */
function macaron(p, x, foot, w, tone, fill) {
  const high = round(w * 0.66), r = w / 2, y0 = foot - high, a = round(high * 0.4), f = max(1, round(high * 0.1)), g = max(1, round(high * 0.14)), y1 = y0 + a, y2 = y1 + f, y3 = y2 + g, y4 = y3 + f;
  part(p, (l) => {
    // Shells: the upper is a dome, the lower a dish.
    for (let j = 0; j < a; j++) { const k = r * Math.sqrt(1 - ((a - j - 0.4) / (a + 0.6)) ** 2.4); l.rect(round(x - k), y0 + j, round(k * 2), 1, (i) => (i > x + k * 0.55 ? tone[3] : i > x - k * 0.45 && j < a * 0.36 ? tone[5] : tone[4])); }
    for (let j = y4; j < foot; j++) { const t = (j - y4) / (foot - y4), k = r * Math.sqrt(1 - (t * 0.86) ** 3); l.rect(round(x - k), j, round(k * 2), 1, (i) => (t > 0.6 || i > x + k * 0.6 ? tone[2] : tone[3])); }
    // The two frilled feet, and what is between them.
    const wide = round(w * 0.98); for (let i = 0; i < wide; i++) { const X = round(x - wide / 2) + i, b = i % 3; l.rect(X, y1, 1, f, b === 1 ? tone[6] : tone[5]).rect(X, y3, 1, f, b === 2 ? tone[3] : tone[4]); }
    l.rect(round(x - r * 0.9), y2, round(r * 1.8), g, fill[4]).rect(round(x - r * 0.9), y2 + g - 1, round(r * 1.8), 1, fill[g > 1 ? 2 : 4]);
    if (w > 18) l.curve([[x - r * 0.72, y1 - a * 0.28], [x - r * 0.56, y0 + a * 0.44], [x - r * 0.24, y0 + a * 0.2]], white, w > 26 ? 2 : 1).rect(round(x - r * 0.1), round(y0 + a * 0.18), 2, 1, white); else l.rect(round(x - r * 0.5), y0 + round(a * 0.4), 2, 1, white);
  }, ink);
}
/** One that stands on its edge, its face to us. */
const wheel = (p, x, y, r, tone, fill) => { part(p, (l) => l.oval(x + r * 0.42, y, r * 0.94, r, tone[2]), ink); p.oval(x + r * 0.28, y, r * 0.96, r - 0.6, fill[4]); part(p, (l) => l.oval(x, y, r, r, tone[6]).oval(x, y, r - 1.6, r - 1.6, tone[4]).oval(x - r * 0.12, y - r * 0.14, r * 0.68, r * 0.66, tone[5]).curve([[x - r * 0.6, y - r * 0.05], [x - r * 0.46, y - r * 0.44], [x - r * 0.1, y - r * 0.6]], white, 2), ink); };

export default (w, h) => {
  const p = new Pic(w, h, bands([pale[5], pale[4], violet[5], violet[4], violet[3], violet[2]], (x, y) => hypot((x - 130) / 130, (y - 46) / 84) * 0.98, { soft: 0.6 }));
  // Stars and a moon of gold paper on strings.
  for (const [x, y, r] of [[62, 26, 5], [84, 14, 4], [92, 42, 4], [176, 16, 4], [172, 44, 4], [196, 30, 5]]) { p.line([[x, 0], [x, y - r]], violet[3]); part(p, (l) => l.poly(Array.from({ length: 10 }, (_, i) => [x + (i % 2 ? r * 0.5 : r) * sin(i * PI / 5), y - (i % 2 ? r * 0.5 : r) * cos(i * PI / 5)]), (a) => (a > x ? gold[3] : gold[5])), gold[1]); }
  // Three steps, covered in cloth, each with a gold edge.
  for (const [y, a, b, c] of [[66, 74, 186, violet[5]], [81, 46, 214, violet[4]], [97, 0, 260, violet[3]]]) { p.rect(a, y, b - a, 40, c).rect(a, y, b - a, 3, pale[6]).rect(a, y + 3, b - a, 1, gold[4]).rect(a, y + 4, b - a, 1, violet[2]); for (let x = a + 6; x < b; x += 11) p.rect(x, y + 6, 1, 14, violet[2]); if (a) p.rect(a - 1, y, 1, 40, ink).rect(b, y, 1, 40, ink); }

  // The tower on its stand.
  p.rect(98, 67, 64, 1, violet[4]);
  part(p, (l) => l.poly([[124, 61], [136, 61], [142, 67], [118, 67]], gold[3]).rect(92, 58, 76, 3, gold[4]).rect(92, 58, 76, 1, gold[6]), ink);
  const mix4 = [[orchid, cream], [pale, berry], [berry, cream], [violet, cream], [cream, berry]];
  for (let j = 0; j < 5; j++) { const n = 5 - j; for (let i = 0; i < n; i++) macaron(p, 130 + (i - (n - 1) / 2) * 14, 57 - j * 9, 13, ...mix4[(i * 2 + j * 3) % 5]); }

  // The middle step: a pair on the left, two that lean on each other on the right.
  macaron(p, 64, 82, 28, pale, orchid); macaron(p, 92, 82, 24, berry, cream);
  wheel(p, 194, 68, 14, orchid, cream); macaron(p, 168, 82, 23, cream, berry);
  // The front row.
  macaron(p, 46, 99, 34, orchid, cream); macaron(p, 84, 99, 30, violet, berry);
  macaron(p, 216, 99, 36, berry, cream); macaron(p, 176, 99, 30, pale, violet);
  // One that somebody has started on, and that somebody.
  const l = p.layer(); macaron(l, 138, 99, 32, cream, berry);
  l.layer().put(l).each((c, x, y) => { const d = Math.min(hypot(x - 120, y - 82) - 7, hypot(x - 119, y - 90) - 5.5); if (d < 0) l.px[y * w + x] = null; else if (d < 1.2) l.px[y * w + x] = ink; else if (d < 3.4 && c !== ink) l.px[y * w + x] = y > 88 && y < 91 ? berry[4] : gold[6]; return c; });
  p.put(l);
  for (const [x, y] of [[120, 98], [124, 96], [127, 98], [117, 97]]) p.rect(x, y, 2, 1, cream[4]);
  p.curve([[103, 97], [96, 95], [94, 99], [101, 101], [98, 104]], ink, 3).curve([[103, 97], [96, 95], [94, 99], [101, 101], [98, 104]], berry[6]);
  part(p, (q) => q.oval(108, 91, 7, 7.6, pale[4]).oval(110, 93, 4, 5, pale[6]).oval(106, 99, 4, 1.6, berry[6]), ink);
  part(p, (q) => q.oval(103, 74, 4.4, 4.4, pale[4]).oval(103, 74, 2.6, 2.6, berry[6]).oval(114, 73, 4.4, 4.4, pale[4]).oval(114, 73, 2.6, 2.6, berry[6]), ink);
  part(p, (q) => q.blob([[101, 80], [105, 75], [112, 75], [117, 80], [120, 84], [115, 86], [106, 86]], pale[4]).rect(118, 83, 3, 2, berry[5]), ink);
  p.rect(108, 79, 2, 2, ink).rect(114, 79, 2, 2, ink).dot(108, 79, white).dot(114, 79, white).rect(107, 83, 2, 1, berry[6]).line([[112, 84], [116, 84]], ink);
  part(p, (q) => q.oval(117, 90, 2.6, 2, cream[4]).oval(114, 91, 1.6, 1.4, pale[4]), ink);

  // Velvet curtains, tied back with gold rope.
  const fold = (x) => berry[[3, 4, 5, 4, 3, 2, 1][((floor(x) % 7) + 7) % 7]];
  for (const s of [1, -1]) {
    const X = (x) => (s > 0 ? x : 259 - x), edge = (y) => (y < 66 ? 40 - 26 * sin(Math.min(1, y / 66) * PI / 2) ** 2.2 : 14 + 13 * Math.min(1, (y - 66) / 16));
    part(p, (q) => { for (let y = 0; y < 106; y++) for (let x = 0; x < edge(y); x++) q.dot(X(x), y, mix(fold((x / edge(y)) * (y < 66 ? 28 : 21) + (s > 0 ? 0 : 3)), orchid[2], 0.35)); }, ink);
    part(p, (q) => q.curve([[X(-2), 61], [X(7), 65], [X(15), 64]], gold[4], 4).curve([[X(-2), 60], [X(7), 64], [X(14), 63]], gold[6]).oval(X(9), 69, 2, 2, gold[5]).poly([[X(8), 71], [X(10), 71], [X(12), 80], [X(6), 80]], gold[4]).line([[X(8), 74], [X(7.6), 80]], gold[2]).line([[X(10), 74], [X(10.4), 80]], gold[2]), ink);
  }
  part(p, (q) => { for (let i = 0; i < 9; i++) { const x = 14.5 + i * 29; q.oval(x, 0, 15, 9.5, (a, b) => (b < 0 ? null : mix(hypot((a - x) / 15, b / 9.5) > 0.74 ? berry[2] : hypot((a - x) / 15, b / 9.5) > 0.4 ? berry[4] : berry[3], orchid[2], 0.35))); } }, ink);
  for (let i = 0; i < 9; i++) for (let a = -13; a <= 13; a += 2) p.rect(round(14.5 + i * 29 + a), round(9 * Math.sqrt(1 - (a / 15) ** 2)), 1, 3, a % 4 ? gold[4] : gold[6]);
  // The sill with its row of lamps, and the glass.
  part(p, (q) => q.rect(0, 107, 260, 10, night[4]).rect(0, 107, 260, 1, violet[4]), ink);
  for (let x = 8; x < w; x += 16) part(p, (q) => q.oval(x + 2, 110, 3, 3, glow).dot(x + 1, 108, white).rect(x - 1, 113, 7, 2, gold[3]), ink);
  return p;
};
