// Our own: a lagoon from straight above, with a manta that is a good deal bigger than the boat.
import { Pic, bands, hash, mix, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A great manta seen from high above, gliding over pale sand towards somebody in a very small rowing boat.';

const ink = '#0a1a26', night = '#0f2433', navy = '#1b3848', slate = '#2f5564', steel = '#4d7986', water = '#7aa6b0', soft = '#98bcc5', pale = '#b9d2d8', foam = '#d6e6e9', white = '#f0f4f4', sand = '#efe4cf', dune = '#dcc9a8', wood = '#a8694a', red = '#c8604e', straw = '#eac37e';
const { PI, cos, floor, hypot, round, sin } = Math;
/** Turn and move points: `a` is how far to the right of straight up. */
const set = (cx, cy, a, k = 1) => ([u, v]) => [cx + k * (u * cos(a) + v * sin(a)), cy + k * (u * sin(a) - v * cos(a))];
const both = (half) => [...half, ...half.slice().reverse().map(([u, v]) => [-u, v])];

/** The net of light that small waves throw on a shallow floor. */
const net = (x, y) => {
  const X = x + 3 * sin(y / 9), Y = y * 1.35 + 3 * sin(x / 13); let a = 1e9, b = 1e9;
  for (let j = floor(Y / 15) - 1; j <= floor(Y / 15) + 1; j++) for (let i = floor(X / 17) - 1; i <= floor(X / 17) + 1; i++) { const d = hypot(X - (i + hash(i, j, 3, 1)) * 17, Y - (j + hash(i, j, 3, 2)) * 15); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
  return b - a;
};

export default (w, h) => {
  const land = (x, y) => hypot((x - 246) / 1.25, y - 104) + 5 * noise(x / 14, y / 14, 2, 1), p = new Pic(w, h, bands([pale, pale, soft, soft, water, water], (x, y) => (land(x, y) - 44) / 190, { soft: 0.6 }));
  p.each((c, x, y) => { const n = net(x, y), k = noise(x / 12, y / 9, 5, 1); return k > 0.36 && n < (k > 0.62 ? 2 : 1.1) ? (c === water ? soft : foam) : c; });
  // Coral heads on the left, dark from up here, with a paler top.
  for (const [x, y, r, k] of [[8, 10, 15, 1], [30, 4, 10, 2], [2, 36, 9, 3], [14, 104, 17, 4], [40, 112, 12, 5], [4, 80, 8, 6], [128, 112, 11, 7], [150, 4, 9, 8], [108, 2, 7, 9]]) {
    const ring = (q, m) => smooth(Array.from({ length: 9 }, (_, i) => [x + q * (0.8 + 0.4 * hash(i, k, 1, 1)) * cos((i / 9) * 2 * PI) * 1.2, y + q * (0.8 + 0.4 * hash(i, k, 1, 1)) * sin((i / 9) * 2 * PI) + m]), true);
    p.poly(ring(r, 3), steel).poly(ring(r, 0), slate).poly(ring(r * 0.72, -1), steel);
    for (let i = 0; i < r; i++) { const a = hash(i, k, 2, 1) * 6.3, d = hash(i, k, 3, 1) * r * 0.75; p.oval(x + cos(a) * d * 1.2, y + sin(a) * d, 1.4, 1, i % 3 ? slate : water); }
  }

  // The island: wet sand, dry sand, a line of foam round it.
  for (let y = 0; y < h; y++) for (let x = 150; x < w; x++) { const d = land(x, y); if (d < 42) p.dot(x, y, d > 40 ? white : d > 37.5 ? foam : d > 34 ? dune : sand); }
  for (const [x, y] of [[222, 96], [232, 82], [214, 108], [252, 76]]) p.curve([[x, y], [x + 4, y - 1], [x + 8, y + 1]], dune);

  // The manta: its shadow on the sand, then itself.
  const wing = [[4.5, 21], [7, 25], [7, 31], [10, 33], [12, 28], [12, 21], [20, 18], [34, 15], [48, 8], [58, -3], [63, -16], [52, -11], [40, -11], [28, -15], [17, -22], [9, -30], [4, -33]], at = set(90, 57, 0.95, 0.93);
  const shape = (f) => smooth(both(wing).map(f), true, 5), under = set(99, 69, 0.95, 0.93), dim = (c) => mix(c, slate, 0.55);
  const cast = p.layer().poly(shape(under), ink).line([[0, -30], [2, -50], [-2, -72]].map(under), ink, 2);
  p.each((c, x, y) => (cast.has(x, y) ? ([foam, soft, water, pale].includes(c) ? (c === foam || (c === soft && net(x, y) < 1.1) ? water : steel) : c) : c));
  part(p, (l) => l.curve([[0, -28], [3, -50], [-1, -76]].map(at), night, [4, 2, 1]), ink);
  const ray = part(p, (l) => l.poly(shape(at), night), ink);
  const back = p.layer().poly(shape(set(90, 57, 0.95, 0.8)), ink), inner = p.layer().poly(smooth(both([[5, 18], [14, 16], [30, 9], [40, 1], [28, -5], [14, -14], [5, -24]]).map(at), true, 5), ink);
  p.each((c, x, y) => (!ray.has(x, y) || c === ink ? c : inner.has(x, y) ? slate : back.has(x, y) ? navy : night));
  // Two white marks on its shoulders, the line of its back, and folds along the wings.
  for (const s of [-1, 1]) { p.poly(smooth([[7, 13], [16, 14], [30, 10], [37, 3], [28, 5], [18, 8], [10, 5]].map(([u, v]) => at([u * s, v])), true, 5), white); p.poly(smooth([[9, 8], [18, 9.5], [27, 6.5], [18, 8], [10, 5]].map(([u, v]) => at([u * s, v])), true, 5), pale); for (const [a, b, c] of [[[16, -4], [24, -4], [34, -8]], [[12, -11], [19, -12], [26, -14]], [[40, 4], [46, 0], [52, -7]]]) p.curve([a, b, c].map(([u, v]) => at([u * s, v])), night); const [x, y] = at([s * 13, 20]).map(round); p.rect(x, y, 2, 2, pale); }
  p.curve([[0, 15], [0, -8], [0, -28]].map(at), steel).poly([[0, -17], [2.4, -25], [-2.4, -25]].map(at), night);
  // Some fish that travel with it.
  for (const [u, v] of [[26, -26], [34, -22], [20, -33], [40, -28], [28, -36], [-20, -34], [-28, -30]]) { const [x, y] = at([u, v]), [a, b] = at([u, v - 5]); p.line([[x, y], [a, b]], navy, [3, 1]); }

  // The boat, its shadow, and somebody holding on to a hat.
  const hull = [[0, 19], [5, 13], [8, 4], [8, -8], [6, -15], [0, -16]], b = set(196, 34, -0.75), d = set(202, 43, -0.75);
  p.poly(smooth(both(hull).map(d), true, 5), water);
  for (const s of [-1, 1]) part(p, (l) => l.line([[s * 5, 0], [s * 20, -6]].map(b), wood, 1.6).line([[s * 19, -6], [s * 26, -9]].map(b), straw, 3.6), ink);
  part(p, (l) => l.poly(smooth(both(hull).map(b), true, 5), red).poly(smooth(both(hull.map(([u, v]) => [u * 0.72, v * 0.8])).map(b), true, 5), wood), ink);
  p.line(smooth(hull.map(([u, v]) => [-u * 0.9, v * 0.92]).map(b), false, 5), white);
  for (const v of [8, -1, -10]) p.line([[-5.5, v], [5.5, v]].map(b), straw, 2.4);
  const [mx, my] = b([-1, 1]);
  part(p, (l) => l.oval(mx, my, 6, 5, white).line([[mx - 4, my + 2], [mx - 10, my + 4]], '#e9b796', 2.4).line([[mx + 3, my - 3], [mx + 4, my - 9]], '#e9b796', 2.4), ink);
  part(p, (l) => l.oval(mx, my - 1, 5, 4.6, straw).oval(mx, my - 1.4, 2.2, 2, sand).ring(mx, my - 1.2, 3, 2.7, red), ink);

  // Palms from above.
  const palm = (x, y, r, k) => { p.oval(x + 5, y + 5, r * 0.8, r * 0.6, dune); part(p, (l) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI + k, q = r * (0.85 + 0.3 * hash(i, k * 10, 1, 1)), tip = [x + q * cos(a), y + q * sin(a)], m = [x + q * 0.55 * cos(a - 0.12), y + q * 0.55 * sin(a - 0.12)]; l.curve([[x, y], m, tip], sin(a) + cos(a) > 0.4 ? slate : steel, [3, 5, 1]); } }, ink); for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI + k; p.curve([[x, y], [x + r * 0.5 * cos(a - 0.12), y + r * 0.5 * sin(a - 0.12)], [x + r * 0.85 * cos(a), y + r * 0.85 * sin(a)]], sin(a) + cos(a) > 0.4 ? steel : soft); } p.oval(x, y, 1.6, 1.6, wood); };
  palm(250, 108, 17, 0.2); palm(232, 100, 13, 0.7); palm(256, 88, 12, 0.4);
  return p;
};
