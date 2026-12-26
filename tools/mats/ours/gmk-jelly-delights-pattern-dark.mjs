// Our own: a dark pantry with three moulded jellies on stands, and one of them will not keep still.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Three wobbling jellies on glass stands in a dark pantry, with raspberries and white strawberries below.';

const { PI, cos, round, sin } = Math;
const brown = shades('#574646'), red = shades('#ba4754'), pink = shades('#c4a6a9'), pale = shades('#cbc8c8'), ink = '#2a1a1f', white = '#f6f0ec', cream = shades('#e9dcd2'), leaf = shades('#6f7d4f'), glass = shades('#a9b3b8');

/** One tier of a moulded jelly: a ring of round-topped ribs, the outer ones first. `lean(y)` pushes a row sideways. */
function tier(l, cx, y0, y1, r, n, tone, lean) {
  for (const i of Array.from({ length: n }, (_, k) => k).sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2))) {
    const a = ((i + 0.5) / n - 0.5) * PI * 0.94, x = cx + r * sin(a) * 0.86, half = Math.max(2.2, (r * PI * 0.56 * cos(a)) / n + 1), foot = y1 + round(3 * cos(a)), top = y0 - round(1.5 * cos(a));
    for (let y = top; y <= foot; y++) {
      const k = Math.min(1, (y - top + 0.6) / (half * 1.1)), w = half * Math.sqrt(1 - (1 - k) ** 2), m = x + lean(y);
      for (let u = Math.ceil(m - w); u <= m + w; u++) { const t = (u - m) / half, low = (y - top) / (foot - top); l.dot(u, y, t > 0.72 ? tone[2] : t > 0.3 ? (low > 0.66 ? tone[4] : tone[3]) : t < -0.62 ? tone[3] : low > 0.8 ? tone[5] : tone[4]); }
    }
    if (half > 2.6) l.line([[x - half * 0.35 + lean(top + 4), top + 3], [x - half * 0.35 + lean(top + 8), round(top + (foot - top) * 0.45)]], i < n * 0.55 ? white : tone[6]);
  }
}
/** A raspberry: a dark heart of beads, each with its own light. */
const raspberry = (p, x, y) => { part(p, (l) => { l.blob([[x - 5, y - 3], [x, y - 5], [x + 5, y - 3], [x + 4, y + 3], [x, y + 6], [x - 4, y + 3]], red[2]); for (let r = 0; r < 4; r++) for (let k = -2; k < 3; k++) { const u = x + k * 3 - (r % 2 ? 2 : 0), v = y - 4 + r * 3; if (l.has(u, v) && l.has(u + 1, v + 1)) l.rect(u, v, 2, 2, u > x + 1 ? red[3] : red[4]).dot(u, v, u > x + 1 ? red[5] : red[6]); } }, ink); };
/** A white strawberry lying on its side or standing up. */
const strawberry = (p, x, y, s = 1) => { part(p, (l) => l.blob([[x - 6, y - 3], [x, y - 5], [x + 6, y - 3], [x + 4, y + 3], [x, y + 8], [x - 4, y + 3]], (i) => (i > x + 2 ? pink[5] : white)), ink); p.dots([[x - 3, y - 1], [x + 1, y - 1], [x - 1, y + 2], [x + 3, y + 1], [x, y + 5]], red[4]); part(p, (l) => l.line([[x - 5, y - 4], [x, y - 5], [x + 5, y - 4]], leaf[4], 2).line([[x, y - 5], [x + s, y - 8]], leaf[3]), ink); };

export default (w, h) => {
  // The wall of the pantry: panels, and a shelf along the top with jars on it.
  const p = new Pic(w, h, bands([brown[1], brown[2], brown[3], brown[3]], (x, y) => (y - 20) / 60, { soft: 0.5 }));
  for (let x = 6; x < w; x += 31) p.rect(x, 24, 1, 62, brown[1]).rect(x + 1, 24, 1, 62, brown[3]);
  p.rect(0, 19, w, 4, brown[4]).rect(0, 19, w, 1, brown[5]).rect(0, 23, w, 2, brown[0]);
  for (const [i, [x, n, c]] of [[8, 14, red], [27, 11, pink], [43, 16, cream], [92, 12, pale], [110, 15, red], [158, 11, cream], [173, 15, pink], [220, 14, red], [239, 12, pale]].entries()) {
    const y = 18 - (i % 3) * 2 - 9;
    p.rect(x, y, n, 19 - y, c[1]).rect(x, y, 3, 19 - y, c[2]).rect(x + 1, y - 3, n - 2, 3, brown[4]).rect(x + 1, y - 3, n - 2, 1, brown[5]).rect(x + 2, y + 2, 1, 5, c[4]);
  }

  // The table and its cloth, with a scalloped edge.
  p.rect(0, 88, w, h, bands([pale[5], pale[4], pale[4]], (x, y) => (y - 88) / 20, { soft: 0.5 })).rect(0, 87, w, 1, ink);
  p.rect(0, 109, w, 6, brown[1]);
  for (let x = 5; x < w + 8; x += 10) p.oval(x, 108, 4.6, 4, pale[4]).ring(x, 108, 4.6, 4, pink[3]).rect(x - 5, 102, 11, 6, pale[4]).dot(x, 108, pink[3]).dots([[x - 1, 107], [x + 1, 107]], pink[3]);
  p.rect(0, 102, w, 1, pink[3]);

  /** A glass stand with its plate at height y. */
  const stand = (x, y, r) => { p.oval(x + 4, 97, r * 0.6, 3, pale[2]); part(p, (l) => l.rect(x - 2, y, 5, 94 - y, glass[4]).rect(x - 2, y, 1, 94 - y, glass[6]).oval(x, y + 8, 4, 2, glass[5]).oval(x, 95, r * 0.45, 2.4, glass[3]).oval(x, 94, r * 0.4, 1.5, glass[5]).oval(x, y + 1, r, 3.4, glass[3]).oval(x, y, r, 3, glass[5]).oval(x, y - 1, r - 3, 2, glass[4]), ink); };
  /** Cream on top with a raspberry on that. */
  const cap = (x, y) => { part(p, (l) => l.oval(x, y, 9, 3, cream[5]).oval(x, y - 3, 6, 3, white).oval(x + 3, y + 1, 5, 2, cream[4]).oval(x - 1, y - 5, 3, 2, white), ink); raspberry(p, x, y - 11); };

  // The big red one, with fruit set in it.
  stand(60, 80, 40);
  for (const [y0, y1, r, n] of [[56, 76, 34, 9], [41, 55, 23, 7]]) part(p, (l) => tier(l, 60, y0, y1, r, n, red, () => 0), ink);
  for (const [x, y] of [[41, 69], [60, 71], [77, 68]]) p.oval(x, y, 3, 3, red[2]).dots([[x - 2, y - 1], [x, y - 2], [x + 1, y], [x - 1, y + 1]], red[4]);
  cap(60, 41);

  // A low one in stripes of pink and cream.
  stand(137, 84, 31);
  part(p, (l) => { tier(l, 137, 63, 80, 25, 7, pink, () => 0); l.each((c, x, y) => { const k = pink.indexOf(c); return y > 69 && y < 75 && k >= 0 ? cream[k] : c; }); }, ink);
  cap(137, 63);

  // A tall one that is still wobbling.
  const sway = (y) => 5 * sin((82 - y) / 14);
  stand(212, 78, 36);
  for (const [y0, y1, r, n, c] of [[58, 74, 29, 8, red], [43, 57, 20, 6, pink], [31, 42, 12, 5, red]]) part(p, (l) => tier(l, 212, y0, y1, r, n, c, sway), ink);
  for (const [x, s] of [[178, -1], [250, 1]]) for (const k of [0, 4]) p.line([[x + s * k, 41 + k], [x + s * (k + 2), 46 + k / 2], [x + s * (k + 2), 54 - k / 2], [x + s * k, 59 - k]], pink[4]);
  cap(212 + round(sway(30)), 31);

  // Fruit on the cloth.
  for (const [x, y] of [[13, 94], [101, 96], [170, 95], [250, 93]]) { p.oval(x + 2, y + 5, 7, 2, pale[2]); raspberry(p, x, y); }
  for (const [x, y, s] of [[26, 93, 1], [110, 92, -1], [159, 91, 1], [238, 92, -1]]) { p.oval(x + 2, y + 7, 7, 2, pale[2]); strawberry(p, x, y, s); }
  return p;
};
