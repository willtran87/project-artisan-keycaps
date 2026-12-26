// Our own: a walk through a wood where every tree is one leaf.
import { Pic, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A hiker and a dog walk through a wood where every single tree is one enormous leaf.';

const cream = '#fbfbee', ink = '#1b2150', skin = '#f3c3a5';
const mint = ['#3d8f78', '#5cae8d', '#7fcba6', '#b4e3c8'], navy = ['#1f2860', '#2e3a80', '#4555a4', '#8391cf'], pink = ['#9c4468', '#bd5a7b', '#d9748c', '#f0a9b3'], purple = ['#4c2c62', '#5f3876', '#76488c', '#a57fb8'], sun = ['#b9772f', '#d89a3f', '#f2bf62', '#fbe0a2'];
const { cos, sin, PI, round } = Math;

/** Every leaf stands on its stalk at (x, y) and is measured from there: v goes up, and `a` leans it. */
const frame = (x, y, k, a) => (u, v) => [x + (u * cos(a) + v * sin(a)) * k, y - (v * cos(a) - u * sin(a)) * k];
/** Fill a leaf from half its outline: light on the left of the rib, dark on the right. */
function halves(l, at, half, t) { l.poly([at(0, 0), ...half.map(([u, v]) => at(-u, v))], t[2]).poly([at(0, 0), ...half.map(([u, v]) => at(u, v))], t[1]); }
const LEAVES = {
  maple: (l, at, t) => {
    halves(l, at, [[0.05, 0.02], [0.34, -0.04], [0.31, 0.07], [0.66, 0.16], [0.56, 0.26], [0.72, 0.36], [1, 0.62], [0.83, 0.65], [0.86, 0.84], [0.62, 0.76], [0.55, 0.86], [0.32, 0.6], [0.4, 1.06], [0.25, 1], [0, 1.4]], t);
    for (const s of [-1, 1]) for (const [u, v] of [[0.82, 0.7], [0.5, 0.15]]) l.line([at(0, 0.02), at(s * u, v)], s < 0 ? t[3] : t[2]);
    for (const s of [-1, 1]) for (const [v, u, d] of [[0.62, 0.2, 0.22], [0.9, 0.16, 0.2]]) l.line([at(0, v), at(s * u, v + d)], s < 0 ? t[3] : t[2]);
    l.line([at(0, 0), at(0, 1.28)], t[3]);
  },
  oak: (l, at, t) => {
    halves(l, at, Array.from({ length: 60 }, (_, i) => { const v = i / 59; return [0.46 * sin(PI * v ** 1.25) ** 0.7 * (0.78 + 0.26 * cos(2 * PI * (v * 4.4 + 0.42))) + 0.02, v * 1.75]; }), t);
    for (const v of [0.24, 0.62, 1.02, 1.36]) for (const s of [-1, 1]) l.line([at(0, v), at(s * (v > 1.2 ? 0.22 : 0.32), v + 0.24)], s < 0 ? t[3] : t[2]);
    l.line([at(0, 0), at(0, 1.62)], t[3]);
  },
  ginkgo: (l, at, t) => {
    halves(l, at, Array.from({ length: 30 }, (_, i) => { const a = 1.22 * (1 - i / 29), r = 1.12 + 0.05 * sin(i * 1.5) - (i > 26 ? (i - 26) * 0.12 : 0) - 0.1 * (a / 1.22) ** 4; return [sin(a) * r, cos(a) * r]; }), t);
    for (let i = -4; i <= 4; i++) if (i) l.line([at(sin(i * 0.26) * 0.3, cos(i * 0.26) * 0.3), at(sin(i * 0.26) * 0.98, cos(i * 0.26) * 0.98)], i < 0 ? t[3] : t[2]);
  },
  chestnut: (l, at, t) => {
    for (const [a, n] of [[-1.95, 0.6], [1.95, 0.6], [-1.3, 0.92], [1.3, 0.92], [-0.66, 1.12], [0.66, 1.12], [0, 1.25]]) {
      const to = (u, v) => at(u * cos(a) + v * sin(a), v * cos(a) - u * sin(a)), half = [[0.03, 0.1], [0.12, 0.4], [0.2, 0.68], [0.17, 0.84], [0, 1]].map(([u, v]) => [u * 1.05, v * n]);
      const m = l.layer(); m.poly([to(0, 0), ...half.map(([u, v]) => to(-u, v))], t[2]).poly([to(0, 0), ...half.map(([u, v]) => to(u, v))], t[1]).outline(ink); l.put(m);
      l.line([to(0, 0.06), to(0, n * 0.92)], t[3]); for (const v of [0.42, 0.66]) for (const s of [-1, 1]) l.line([to(0, v * n), to(s * 0.12, (v + 0.12) * n)], s < 0 ? t[3] : t[2]);
    }
  },
  beech: (l, at, t) => {
    halves(l, at, Array.from({ length: 24 }, (_, i) => { const v = i / 23; return [0.5 * sin(PI * v ** 0.85) + (i % 3 === 1 && i < 21 ? 0.035 : 0), v * 1.5]; }), t);
    for (let i = 1; i < 6; i++) for (const s of [-1, 1]) l.line([at(0, i * 0.22), at(s * 0.4 * sin(PI * (i / 6.4) ** 0.85 + 0.12), i * 0.22 + 0.24)], s < 0 ? t[3] : t[2]);
    l.line([at(0, 0), at(0, 1.42)], t[3]);
  },
};
/** One tree: a stalk out of the ground and its leaf. */
function tree(p, kind, x, foot, y, k, a, t, edge = ink) {
  if (edge) part(p, (l) => l.line(smooth([[x - sin(a) * 12, foot], [x - sin(a) * 4, (foot + y) / 2 + 4], [x, y - 2]]), t[1], [6, 4, 3]).line(smooth([[x - 1 - sin(a) * 12, foot], [x - 1 - sin(a) * 4, (foot + y) / 2 + 4], [x - 1, y]]), t[3], 1), edge); else p.line([[x, foot], [x, y]], t[1], 2);
  part(p, (l) => LEAVES[kind](l, frame(x, y, k, a), t), edge);
}
/** A fern: one long rib that bends over, with fingers on both sides that get shorter. */
function fern(p, pts, big, t) {
  const path = smooth(pts, false, 10), n = path.length;
  part(p, (l) => { for (let i = 8; i < n - 1; i += 3) { const [x, y] = path[i], a = Math.atan2(path[i + 1][1] - y, path[i + 1][0] - x), r = big * (1 - (i / n) ** 1.6) + 2; for (const s of [-1, 1]) l.line([[x, y], [x + cos(a + s * 1.15) * r * 0.6, y + sin(a + s * 1.15) * r * 0.6], [x + cos(a + s * 0.95) * r, y + sin(a + s * 0.95) * r]], s < 0 ? t[2] : t[1], [2, 3, 1]); } l.line(path, t[0], [3, 2, 1]); }, ink);
  p.line(path.slice(0, -4), t[3]);
}

export default (w, h) => {
  const p = new Pic(w, h, cream);
  // The wood further off, in the palest shades, and a low sun behind it.
  p.oval(140, 52, 25, 25, '#fbe9c4');
  const F = [['maple', 6, 50, 26, 0.1, 0], ['beech', 44, 56, 26, -0.1, 1], ['oak', 86, 58, 26, 0.05, 2], ['ginkgo', 116, 44, 24, -0.08, 0], ['maple', 176, 48, 25, 0.06, 1], ['beech', 206, 54, 28, 0.1, 0], ['oak', 238, 56, 27, -0.06, 2]], faint = [['#cdebd9', '#dcf1e2', '#e6f5e8', '#cdebd9'], ['#f3cfd2', '#f8dedd', '#fae8e3', '#f3cfd2'], ['#d9cbe2', '#e4d9e9', '#ece4ee', '#d9cbe2']];
  for (const [kind, x, y, k, a, c] of F) tree(p, kind, x, 92, y, k, a, faint[c], null);
  // The ground: a far rise, then the slope with the path over it.
  const top = (x) => 88 + 3.5 * sin(x / 31 + 0.6) + 1.6 * sin(x / 12);
  for (let x = 0; x < w; x++) { const y0 = round(80 + 4 * sin(x / 24 + 2.4)), y1 = round(top(x)); for (let y = y0; y < h; y++) p.dot(x, y, mint[3]); for (let y = y1; y < h; y++) p.dot(x, y, y === y1 ? mint[3] : y > y1 + 17 ? mint[0] : mint[1]); }
  part(p, (l) => l.poly([...smooth([[-6, 104], [40, 99], [96, 97], [150, 98], [200, 94], [240, 95], [268, 91]]), ...smooth([[268, 98], [240, 104], [200, 104], [150, 109], [96, 108], [40, 111], [-6, 118]])], '#f6ecc9').rim(() => '#fffdf2', () => '#e2cf9c'), mint[0]);
  for (let i = 0; i < 26; i++) { const x = round(4 + i * 10 + hash(i, 1, 3, 3) * 6), y = round(103 + 3 * sin(i) - x * 0.02); p.rect(x, y, 3, 1, '#e2cf9c'); }

  // The trees that stand by the path.
  tree(p, 'oak', 98, 94, 72, 38, -0.06, purple);
  tree(p, 'chestnut', 206, 94, 52, 38, 0.04, navy);
  tree(p, 'maple', 55, 97, 60, 38, 0.05, pink);
  tree(p, 'ginkgo', 160, 95, 55, 37, 0.05, sun);
  tree(p, 'beech', 247, 98, 66, 40, 0.08, pink);
  fern(p, [[2, 112], [6, 76], [14, 40], [30, 14], [50, 12]], 21, mint);
  fern(p, [[262, 104], [252, 88], [236, 76], [222, 80]], 11, mint);

  // Clover and a few toadstools beside them.
  const clover = (x, y, k, t) => { p.line([[x, y + k * 3.4], [x, y]], ink, 3).line([[x, y + k * 3.2], [x, y]], t[2]); for (const [a, c] of [[0.35, t[1]], [2.79, t[2]], [-1.57, t[2]]]) { const u = x + cos(a) * k * 1.25, v = y + sin(a) * k * 1.25, m = [-sin(a) * k * 0.45, cos(a) * k * 0.45]; part(p, (l) => l.oval(u + m[0], v + m[1], k * 0.72, k * 0.72, c).oval(u - m[0], v - m[1], k * 0.72, k * 0.72, c).line([[x, y], [u, v]], t[3]), ink); } };
  for (const [x, y, k, t] of [[31, 87, 4, mint], [77, 84, 5, mint], [183, 83, 5, mint], [228, 86, 4, purple]]) clover(x, y, k, t);
  for (const [x, y] of [[138, 93], [143, 95]]) part(p, (l) => l.rect(x, y - 3, 2, 5, cream).oval(x + 0.5, y - 4, 4, 2, pink[2]).rect(x - 2, y - 5, 2, 1, cream).rect(x + 2, y - 4, 1, 1, cream), ink);

  // The two who are out for a walk.
  p.oval(124, 106, 11, 1.4, '#e2cf9c').oval(158, 106, 8, 1.2, '#e2cf9c');
  part(p, (l) => l.line([[122, 95], [117, 105]], navy[1], 4).line([[125, 95], [129, 105]], navy[2], 4).rect(114, 104, 6, 2, sun[0]).rect(127, 104, 6, 2, sun[0]), ink);
  part(p, (l) => l.rect(107, 79, 11, 15, sun[2]).rect(107, 88, 11, 6, sun[1]).rect(109, 89, 7, 1, sun[3]).rect(106, 75, 13, 4, purple[2]).rect(106, 75, 13, 1, purple[3]).rect(109, 75, 1, 4, cream).rect(115, 75, 1, 4, cream), ink);
  part(p, (l) => l.blob([[118, 82], [122, 79], [127, 80], [129, 87], [128, 96], [118, 96]], pink[2]).rect(119, 80, 2, 14, sun[1]), ink);
  p.line([[139, 78], [136, 106]], ink, 2); part(p, (l) => l.line([[125, 84], [130, 89], [136, 87]], pink[1], 3).rect(136, 86, 3, 3, skin), ink);
  part(p, (l) => l.rect(119, 70, 9, 9, skin).rect(119, 71, 3, 8, purple[1]).rect(128, 74, 1, 2, skin), ink);
  part(p, (l) => l.poly([[117, 65], [120, 63], [126, 63], [129, 65], [129, 68], [117, 68]], navy[2]).rect(114, 68, 18, 2, navy[2]).rect(117, 67, 12, 1, pink[2]), ink);
  p.dot(125, 74, ink).rect(125, 77, 2, 1, pink[0]);
  part(p, (l) => l.rect(153, 94, 12, 6, cream).rect(154, 100, 2, 6, cream).rect(158, 100, 2, 5, '#e2cf9c').rect(162, 100, 2, 6, cream).rect(163, 88, 7, 7, cream).rect(170, 91, 3, 3, cream).poly([[163, 86], [166, 86], [166, 92], [163, 92]], purple[1]).line([[152, 95], [149, 90]], cream, 2).rect(155, 94, 5, 3, purple[2]), ink);
  p.dot(168, 90, ink).rect(172, 91, 1, 1, ink);
  // What the dog found.
  part(p, (l) => LEAVES.maple(l, frame(172, 95, 8, 1.3), sun), ink);

  // Loose leaves in the air.
  for (const [x, y, k, a, kind, t] of [[84, 14, 7, 0.9, 'beech', mint], [136, 10, 7, -0.8, 'maple', pink], [182, 12, 6, 0.7, 'ginkgo', sun], [128, 48, 6, 1.1, 'beech', purple], [231, 14, 6, -0.9, 'oak', mint]]) part(p, (l) => l.poly([[x, y], frame(x, y, k, a)(-0.5, 0.7), frame(x, y, k, a)(0, 1.6)], t[2]).poly([[x, y], frame(x, y, k, a)(0.5, 0.7), frame(x, y, k, a)(0, 1.6)], t[1]).line([frame(x, y, k, a)(0, -0.5), frame(x, y, k, a)(0, 1.2)], t[3]), ink);
  return p;
};
