// Our own: the islands from above, with the seaplane over them.
import { Pic, hash, mix, shades } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'A brown seaplane seen from above, its shadow on the reef, thatched huts on stilts and two whales.';

const cream = '#e6e2d9', blue = ['#4d739f', '#6690bf', '#87aed7', '#a9bfd8', '#c5dbe4', '#edf4f2'], sage = shades('#8aa39a'), sand = ['#b9a88c', '#d6cab2', cream, '#f6f2e8'], brown = shades('#8a6a48'), dark = '#5b4631', ink = '#33281f', coral = shades('#d98468');
const { sin, cos, PI, round } = Math;

export default (w, h) => {
  const p = new Pic(w, h, blue[2]);
  // Deeper water in large soft patches, and swell on it.
  for (const pts of [[[126, -6], [170, -6], [160, 14], [146, 26], [132, 16]], [[182, 78], [214, 74], [262, 64], [266, 84], [228, 90], [196, 88]], [[84, 104], [104, 98], [122, 108], [128, 120], [82, 120]]]) p.blob(pts, blue[1]);
  for (let i = 0; i < 64; i++) { const x = round(hash(i, 1, 3, 8) * w), y = round(hash(i, 2, 3, 8) * h); p.curve([[x, y], [x + 3, y - 1], [x + 6, y], [x + 9, y - 1]], i % 3 ? blue[3] : blue[1]); }

  // An island from above: reef, surf, sand, green. `k` shrinks the ring of points towards the middle.
  const ring = (cx, cy, rx, ry, seed, k) => Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI, r = 0.8 + 0.38 * hash(i, seed, 4, 4); return [cx + (rx * r + k) * cos(a), cy + (ry * r + k) * sin(a)]; });
  const isle = (cx, cy, rx, ry, seed) => { for (const [k, c] of [[12, blue[3]], [7, blue[4]], [3, blue[5]], [1.5, sand[1]], [0, sand[2]], [-2, sand[3]]]) p.blob(ring(cx, cy, rx, ry, seed, k), c); };
  const wood = (cx, cy, rx, ry, seed) => part(p, (l) => l.blob(ring(cx, cy, rx, ry, seed, 0), sage[4]).each((c, x, y) => ((x - cx) / rx + (y - cy) / ry < -0.55 ? sage[5] : (x - cx) / rx + (y - cy) / ry > 0.6 ? sage[3] : c)), sage[2]);
  isle(38, 96, 40, 22, 3); wood(34, 98, 27, 14, 5);
  isle(26, 12, 17, 9, 8); wood(26, 11, 9, 5, 2);
  isle(246, 106, 24, 14, 6); wood(250, 108, 15, 9, 4);
  isle(148, 109, 11, 5, 9);
  // The atoll: a broken ring round its own lagoon.
  const R = (a) => 1 + 0.1 * sin(a * 3 + 1) + 0.06 * sin(a * 5);
  for (const [wide, c] of [[34, blue[3]], [26, blue[4]], [19, blue[5]], [15, sand[2]], [11, sand[3]], [7, sage[4]]]) {
    p.line(Array.from({ length: 80 }, (_, i) => { const a = -2.55 + (i / 79) * 4.5; return [204 + 38 * R(a) * cos(a), 40 + 24 * R(a) * sin(a)]; }), c, [wide * 0.4, wide, wide, wide * 0.5]);
    if (c === blue[4]) p.oval(202, 40, 28, 15, blue[4]).oval(200, 40, 21, 10, blue[3]).oval(198, 40, 13, 6, blue[2]);
  }
  p.line(Array.from({ length: 60 }, (_, i) => { const a = -2.2 + (i / 59) * 3.8; return [203 + 38 * R(a) * cos(a), 39 + 24 * R(a) * sin(a)]; }), sage[5], [1, 3, 3, 1]);

  // Palms from above, each with a shadow.
  const palm = (x, y, r, turn = 0) => {
    p.oval(x + 2, y + 2, r * 0.7, r * 0.6, sage[2]);
    part(p, (l) => { for (let k = 0; k < 6; k++) { const t = turn + (k / 6) * 2 * PI, d = (n, u) => [x + n * r * cos(t + u), y + n * r * sin(t + u)]; l.curve([[x, y], d(0.6, 0), d(1, 0.4)], sin(t) + cos(t) < 0.3 ? sage[6] : sage[5], [2, 2.6, 1]); } }, sage[1]);
    p.rect(x, y, 2, 2, sand[2]);
  };
  for (const [x, y, r] of [[16, 95, 9], [36, 94, 8], [54, 102, 8], [30, 110, 8], [22, 9, 7], [34, 14, 6], [244, 106, 9], [257, 101, 8], [235, 23, 7], [242, 40, 8], [233, 55, 7], [213, 65, 7], [212, 13, 7], [190, 15, 6], [148, 107, 6]]) palm(x, y, r, x * 0.7);
  // Sunshades and towels on the beach.
  for (const [x, y] of [[66, 88], [73, 97], [229, 99]]) { p.oval(x + 2, y + 2, 4, 4, sand[0]); part(p, (l) => l.oval(x, y, 4, 4, sand[3]).each((c, a, b) => ((round((Math.atan2(b - y, a - x) / PI) * 4) & 1) ? coral[4] : c)), coral[1]); }
  p.rect(62, 98, 3, 6, coral[4]).rect(62, 98, 3, 1, sand[3]).rect(58, 81, 6, 3, blue[1]).rect(58, 81, 1, 3, sand[3]);

  // Huts on stilts along a jetty in the lagoon.
  p.rect(180, 40, 48, 2, blue[1]).rect(180, 38, 48, 2, brown[5]);
  for (const [x, y] of [[214, 30], [200, 29], [186, 30], [207, 48], [193, 48]]) { p.rect(x - 1, 37, 2, y < 38 ? -1 : 6, brown[4]); p.rect(x - 1, Math.min(y, 38), 2, Math.abs(y - 38), brown[4]); p.rect(x - 3, y - 2, 9, 8, blue[1]); part(p, (l) => l.rect(x - 4, y - 4, 9, 8, brown[5]).poly([[x - 4, y - 4], [x + 5, y - 4], [x + 0.5, y]], brown[6]).poly([[x + 5, y - 4], [x + 5, y + 4], [x + 0.5, y]], brown[4]).poly([[x - 4, y + 4], [x + 5, y + 4], [x + 0.5, y]], brown[3]), ink); }

  // Two whales going the other way.
  const whale = (x, y, k, a) => {
    const T = ([u, v]) => [x + k * (u * cos(a) - v * sin(a)), y + k * (u * sin(a) + v * cos(a))];
    part(p, (l) => { for (const s of [-1, 1]) l.poly([[7, 4 * s], [2, 10 * s], [0, 10 * s], [2, 4 * s]].map(T), blue[0]).poly([[-17, 0], [-21, 7 * s], [-24, 6 * s], [-22, 0]].map(T), blue[0]); l.blob([[18, 0], [15, -5], [6, -6.5], [-5, -3.6], [-13, -1.2], [-21, -0.6], [-21, 0.6], [-13, 1.2], [-5, 3.6], [6, 6.5], [15, 5]].map(T), blue[0]); }, '#36567c');
    p.line([[13, 3], [-6, 2]].map(T), blue[1]).line([[15, -1], [8, -1]].map(T), '#36567c');
  };
  whale(182, 88, 1, 2.9); whale(204, 102, 0.6, 2.95); p.dots([[176, 86], [174, 84], [178, 83], [175, 81], [172, 82], [179, 80]], blue[5]);
  // A small sail near the first island.
  p.line([[64, 27], [50, 33]], blue[5]).line([[64, 29], [54, 36]], blue[4]); part(p, (l) => l.oval(68, 26, 5, 2, brown[5], -0.4).poly([[67, 26], [73, 15], [75, 24]], sand[3]), dark);

  // The way they came.
  const way = [[24, 26], [36, 48], [58, 62], [84, 58]]; let i = 0;
  for (let t = 0; t < 1; t += 0.012) { const a = (1 - t) ** 3, b = 3 * t * (1 - t) ** 2, c = 3 * t * t * (1 - t), d = t ** 3, at = (j) => a * way[0][j] + b * way[1][j] + c * way[2][j] + d * way[3][j]; if (i++ % 8 < 4) p.rect(at(0), at(1), 2, 2, sand[3]); }

  // The seaplane in its own measures: u forward, v to its right.
  const plane = (l, X, Y, one) => {
    const A = -0.3, T = ([u, v]) => [X + u * cos(A) - v * sin(A), Y + u * sin(A) + v * cos(A)], P = (pts, c) => l.poly(pts.map(T), one ?? c), B = (pts, c) => l.blob(pts.map(T), one ?? c), L = (pts, c, wide) => l.line(pts.map(T), one ?? c, wide);
    for (const s of [-1, 1]) { B([[24, s * 15], [19, s * 12], [-8, s * 12.5], [-14, s * 15], [-8, s * 17.5], [19, s * 18]], sand[2]); L([[16, s * 15], [-9, s * 15]], sand[0], 1); }
    if (!one) { const m = l.layer().put(l); m.outline(ink); l.put(m); }
    return { P, B, L, T };
  };
  const shade = p.layer(); { const { P, B } = plane(shade, 128, 72, '#000000'); B([[31, 0], [26, -5], [-10, -4], [-34, -2], [-34, 2], [-10, 4], [26, 5]]); P([[15, -44], [3, -44], [1, 0], [3, 44], [15, 44], [18, 0]]); P([[-26, -14], [-34, -14], [-33, 14], [-26, 14]]); }
  shade.each((c, x, y) => mix(p.get(x, y), blue[0], 0.55)); const few = [blue[0], '#3f628c', sage[2], sand[0]]; p.put(shade.each((c, x, y) => { const v = p.get(x, y); return blue.slice(0, 2).includes(v) ? few[1] : sand.includes(v) ? few[3] : sage.includes(v) ? few[2] : few[0]; }));
  part(p, (l) => {
    const { P, B, L, T } = plane(l, 104, 48);
    const tail = l.layer(); tail.poly([[-26, -14], [-34, -12], [-35, 0], [-34, 12], [-26, 14], [-23, 0]].map(T), brown[4]).outline(ink); l.put(tail);
    const wing = l.layer(); wing.blob([[17, -40], [12, -45], [5, -43], [2, -20], [1, 0], [2, 20], [5, 43], [12, 45], [17, 40], [19, 0]].map(T), brown[4]).outline(ink); l.put(wing);
    for (const s of [-1, 1]) { P([[17, s * 33], [4, s * 33], [4, s * 28], [17, s * 28]], sand[2]); P([[17, s * 26], [4, s * 26], [4, s * 24], [17, s * 24]], coral[4]); L([[5, s * 7], [6, s * 22]], brown[2], 1); L([[6, s * 34], [7, s * 41]], brown[2], 1); }
    L([[17, -38], [18, -8]], brown[6], 1); L([[17, 38], [18, 8]], brown[6], 1);
    const body = l.layer(); body.blob([[33, 0], [29, -5], [14, -6], [-10, -4], [-36, -1.5], [-36, 1.5], [-10, 4], [14, 6], [29, 5]].map(T), brown[5]).outline(ink); l.put(body);
    B([[28, 3], [12, 5], [-10, 3], [-34, 1], [-10, 1]], brown[4]); P([[27, -5], [23, -6], [23, 6], [27, 5]], coral[4]);
    P([[16, -4], [10, -4], [10, 4], [16, 4], [18, 0]], blue[5]); P([[16, 1], [10, 1], [10, 4], [16, 4]], blue[3]); L([[13, -4], [13, 4]], ink, 1); L([[-22, 0], [-37, 0]], coral[3], 2);
    L([[34, -11], [35, 0], [34, 11]], sand[3], 1); B([[37, 0], [34, -2], [32, 0], [34, 2]], dark);
  }, ink);

  // One cloud below us, one very near.
  for (const [x, y, k] of [[8, 58, 1], [252, 2, 1.2]]) { part(p, (l) => { for (const [a, b, r] of [[-14, 2, 7], [-5, -2, 9], [6, 0, 9], [15, 3, 6]]) l.oval(x + a * k, y + b * k, r * k, r * 0.75 * k, sand[3]); l.each((c, u, v) => (!l.has(u, v + 3) || !l.has(u + 2, v + 2) ? blue[4] : c)); }, blue[3]); }
  glints(p, 60, 112, [blue[5]], 4, { n: 14, where: (x, y) => p.get(x, y) === blue[2] });
  return p;
};
