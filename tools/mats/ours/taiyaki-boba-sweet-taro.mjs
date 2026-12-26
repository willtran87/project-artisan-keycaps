// Our own: fish-shaped cakes that swim after all, in a deep purple sea of taro milk tea.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Fish-shaped cakes swimming through a sea of taro tea, past pearls, straws and an ice cream jellyfish.';

const { floor, round, sin, cos, PI } = Math;
const navy = '#1e1630', ink = '#120c22', taro = shades('#7468b0'), teal = shades('#2fa8b8'), gold = shades('#f2c81c'), cake = shades('#ee8a2e'), milk = '#f1e8f4', pearl = shades('#43305c');

/** A fish cake, `r` half its length, swimming the way `dir` says (1 is right). `tone` is shades(). */
function fish(p, cx, cy, r, dir, tone, edge, { tilt = 0, bite = false } = {}) {
  const at = (x, y) => [cx + dir * (x * cos(tilt) - y * sin(tilt)) * r, cy + (y * cos(tilt) + x * sin(tilt)) * r], big = r > 20;
  const l = part(p, (l) => {
    l.blob([at(-0.5, -0.06), at(-0.72, -0.3), at(-1, -0.44), at(-0.94, -0.12), at(-0.86, 0.02), at(-0.96, 0.2), at(-1, 0.46), at(-0.7, 0.32), at(-0.5, 0.12)], tone[4]);
    l.blob([at(-0.3, -0.36), at(-0.12, -0.62), at(0.18, -0.66), at(0.34, -0.42)], tone[4]).blob([at(-0.1, 0.4), at(-0.12, 0.62), at(0.1, 0.64), at(0.22, 0.42)], tone[4]);
    l.blob([at(-0.62, 0.02), at(-0.36, -0.36), at(0.06, -0.52), at(0.48, -0.44), at(0.78, -0.2), at(0.9, 0.06), at(0.74, 0.3), at(0.42, 0.46), at(0, 0.48), at(-0.38, 0.32)], tone[4]);
    // Somebody has had a bite of the tail: the filling shows.
    if (bite) { const holes = [[-1.05, -0.42, 0.22], [-0.86, -0.4, 0.13], [-1.02, -0.14, 0.12]].map(([a, b, c]) => [...at(a, b), c * r]), deep = (x, y) => Math.min(...holes.map(([a, b, c]) => Math.hypot(x - a, y - b) - c)); const was = l.layer().put(l); was.each((c, x, y) => { const d = deep(x, y), rim = !was.has(x, y - 2) || !was.has(x + 2 * dir, y); if (d < 0) l.px[y * l.w + x] = null; else if (d < 5 && !rim) l.dot(x, y, d < 2.2 ? bite[5] : bite[4]); return c; }); }
  }, edge);
  // Baked darker underneath, paler where the light falls.
  const under = l.px.slice(); l.each((c, x, y) => { if (c === edge) return c; const low = !under[(y + round(r * 0.16)) * l.w + x] || under[(y + round(r * 0.16)) * l.w + x] === edge, up = under[(y - round(r * 0.13)) * l.w + x] === edge || !under[(y - round(r * 0.13)) * l.w + x]; return bite && (c === bite[5] || c === bite[4]) ? c : low ? tone[3] : up ? tone[5] : c; });
  const only = (q) => p.put(q, 0, 0, { only: (x, y) => l.has(x, y) && l.get(x, y) !== edge });
  p.put(l);
  const m = p.layer();
  // Scales pressed by the iron, ribs on the tail and the fins, the gill, the eye, the mouth.
  const n = big ? 5 : 3, s = 0.92 / n;
  for (let i = 0; i < n; i++) for (let j = -2; j <= 2; j++) { const x = 0.16 - i * s + (j % 2 ? s / 2 : 0), y = j * s * 0.95, w = Math.abs(y) / (0.44 - Math.max(0, -x) * 0.45); if (w < 0.92 && x > -0.52) m.curve([at(x + s * 0.35, y - s * 0.5), at(x - s * 0.18, y), at(x + s * 0.35, y + s * 0.5)], tone[2]); }
  for (const [a, b] of [[-0.34, -0.4], [-0.02, -0.06], [0.3, 0.36]]) m.line([at(-0.68, a * 0.6), at(-0.93, b * 0.95)], tone[2]);
  if (big) { for (const a of [-0.06, 0.08, 0.2]) m.line([at(a - 0.03, -0.62), at(a + 0.02, -0.5)], tone[2]); for (const a of [0, 0.1]) m.line([at(a, 0.6), at(a + 0.04, 0.5)], tone[2]); }
  m.curve([at(0.38, -0.42), at(0.26, -0.12), at(0.26, 0.16), at(0.38, 0.42)], tone[1], big ? 2 : 1);
  if (big) m.curve([at(0.3, 0.1), at(0.06, 0.16), at(0.02, 0.32), at(0.2, 0.26)], tone[1]);
  m.curve([at(0.94, 0.14), at(0.78, 0.17), at(0.7, 0.12)], tone[1], 1);
  // The flat rim that the iron leaves, and where it was hottest.
  if (big) { const e = l.layer().put(l); for (let k = 0; k < 3; k++) { const f = e.layer().put(e); f.each((c, x, y) => { if (![[1, 0], [-1, 0], [0, 1], [0, -1]].every(([i, j]) => f.has(x + i, y + j))) e.px[y * e.w + x] = null; return c; }); } e.outline(tone[3], { inside: true }); e.each((c, x, y) => { if (c === tone[3] && l.get(x, y) !== tone[3] && !m.has(x, y)) p.dot(x, y, tone[3]); return c; }); }
  only(m);
  const [ex, ey] = at(0.58, -0.12); if (big) p.oval(ex, ey, r * 0.1, r * 0.1, tone[1]).oval(ex, ey, r * 0.065, r * 0.065, milk).oval(ex + dir, ey, r * 0.035, r * 0.035, ink); else p.rect(ex - 1, ey - 1, 2, 2, ink);
  if (big) { const q = p.layer().curve([at(-0.2, -0.36), at(0.05, -0.44), at(0.3, -0.38)], tone[6], 2); only(q); }
  return l;
}
/** A tapioca pearl with a shine on it. */
const ball = (p, x, y, r, tone = pearl) => part(p, (l) => l.oval(x, y, r, r, tone[3]).oval(x - r * 0.2, y - r * 0.2, r * 0.65, r * 0.65, tone[4]).oval(x - r * 0.4, y - r * 0.45, Math.max(0.4, r * 0.24), Math.max(0.4, r * 0.2), milk), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([taro[4], taro[3], taro[2], '#3a2f66', '#2b2150', navy], (x, y) => (y + 5 * sin(x / 40)) / h, { soft: 0.6 }));
  // Milk foam on top, with waves in it, and light coming down.
  for (const [x, a] of [[36, 18], [92, 12], [150, 22], [214, 16]]) p.poly([[x, 0], [x + a, 0], [x + a - 26, 80], [x - 44, 80]], (u, v) => (v < 52 || (u + v) % 2 ? mix(p.get(u, v), taro[5], 0.2) : null));
  for (let x = 0; x < w; x++) { const y = round(6 + 2.4 * sin(x / 9) + 1.5 * sin(x / 23 + 1)); p.rect(x, 0, 1, y, milk).rect(x, y, 1, 2, taro[6]).dot(x, y + 2, taro[5]); }
  // Far straws, like pipes, and a far shoal.
  for (const [x, c] of [[58, teal], [170, gold]]) for (let y = 0; y < 104; y++) p.rect(x, y, 5, 1, mix((y >> 3) % 2 ? c[3] : taro[4], '#2b2150', 0.6));
  for (const [x, y] of [[156, 16], [182, 15], [172, 24], [158, 29], [146, 70], [157, 65]]) p.stamp(x, y, '....fff.....\n..ffffff..ff\n.fefffffffff\nfffffffffff.\n.fffffffffff\n..ffffff..ff\n....fff.....', { f: taro[2], e: taro[4] });

  // The sea floor: pearls in heaps, and sand of brown sugar.
  for (let x = 0; x < w; x++) { const y = round(101 - 9 * Math.exp(-(((x - 12) / 30) ** 2)) - 11 * Math.exp(-(((x - 250) / 34) ** 2)) + 2 * sin(x / 11)); for (let j = y; j < h; j++) p.dot(x, j, j === y ? taro[4] : j < y + 5 ? taro[2] : taro[1]); }
  // Straws stand on it like coral, cut at a slant.
  for (const [x, foot, n, c, d] of [[6, 100, 58, gold, 7], [16, 104, 38, teal, 7], [236, 98, 52, teal, 7], [247, 102, 70, cake, 7]]) part(p, (l) => { for (let y = foot - n; y < foot; y++) l.rect(x, y, d, 1, floor((y + x) / 6) % 2 ? c[4] : milk).rect(x + d - 2, y, 2, 1, floor((y + x) / 6) % 2 ? c[2] : taro[6]); l.oval(x + d / 2 - 0.5, foot - n, d / 2, 2, navy).ring(x + d / 2 - 0.5, foot - n, d / 2, 2, c[5]); }, ink);
  // Taro, cut in half, with its purple flecks.
  for (const [cx, cy, rx, ry] of [[40, 104, 15, 9], [212, 106, 17, 10]]) {
    part(p, (l) => l.oval(cx + 3, cy, rx, ry, cake[1]).oval(cx - 1, cy, rx - 1, ry - 1, milk).ring(cx - 1, cy, rx - 2, ry - 2, taro[6]), ink);
    for (let i = 0; i < 16; i++) { const a = i * 2.4, d = 0.75 * Math.sqrt((i + 0.5) / 16); p.line([[cx - 1 + rx * d * cos(a), cy + ry * d * sin(a)], [cx + rx * d * cos(a), cy + ry * d * sin(a) - 1]], taro[4]); }
  }
  for (const [x, y, r] of [[76, 108, 7], [90, 111, 6], [64, 112, 5], [150, 111, 6], [164, 107, 7], [178, 111, 6], [123, 112, 5], [6, 109, 6], [250, 110, 7]]) ball(p, x, y, r);

  // A jellyfish made of a scoop of ice cream, with strings of small pearls.
  for (const [k, x] of [119, 125, 132, 139, 145].entries()) { const n = k % 2 ? 34 : 26, s = Array.from({ length: n }, (_, j) => [x + 2.4 * sin(j / 4.2 + k), 35 + j]); p.line(s, ink, 3).line(s, k % 2 ? taro[5] : taro[6]); ball(p, ...s.at(-1), 2.2); }
  part(p, (l) => { l.oval(132, 28, 17, 14, taro[5]).each((c, x, y) => (y > 33 ? null : c)); for (let y = 34; y < 60; y++) l.rect(100, y, 64, 1, null); for (let y = 34; y < 50; y++) for (let x = 100; x < 164; x++) l.px[y * w + x] = null; for (let i = 0; i < 6; i++) l.oval(117 + i * 6, 34, 3.4, 3, taro[5]); l.each((c, x, y) => (Math.hypot(x - 126, (y - 22) * 1.2) > 17 ? taro[4] : c)); l.oval(124, 20, 4, 2, milk, -0.5); }, ink);
  for (const [x, y, c] of [[121, 27, gold[4]], [130, 24, teal[5]], [138, 21, cake[5]], [140, 29, gold[4]], [128, 31, cake[5]], [133, 17, gold[4]], [146, 26, teal[5]]]) p.line([[x, y], [x + 2, y + (x % 2 ? 1 : -1)]], c);
  part(p, (l) => l.oval(134, 13, 3, 3, '#d8405a').dot(133, 12, milk), ink); p.curve([[134, 9], [136, 6], [140, 5]], ink);

  // The shoal: two large ones that meet, and two small ones who keep up.
  const crust = shades('#e39a45');
  fish(p, 64, 57, 38, 1, crust, ink, { tilt: -0.1, bite: gold });
  fish(p, 198, 62, 34, -1, cake, ink, { tilt: 0.12, bite: shades('#8a3a48') });
  fish(p, 132, 86, 19, 1, crust, ink, { tilt: -0.06 });
  fish(p, 218, 22, 15, -1, crust, ink, { tilt: 0.1 });
  for (const [x, y, r] of [[108, 45, 3], [113, 36, 2], [109, 28, 1.6], [155, 58, 3], [151, 49, 2], [156, 41, 1.6], [160, 82, 2.4], [198, 14, 1.8], [24, 22, 3], [32, 14, 2], [92, 18, 2.4]]) ball(p, x, y, r);
  return p;
};
