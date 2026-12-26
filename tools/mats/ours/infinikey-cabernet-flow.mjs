// Our own: a valley of vines at dusk, where the river has turned out to be red.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { glints, hills, part } from '../bits.mjs';

export const shows = 'Barrels drifting down a river of red wine between rows of vines at dusk, with heavy grapes hanging in front.';

const { PI, atan2, cos, floor, round, sin } = Math;
const dark = '#1e080e', maroon = shades('#67373c'), deep = shades('#4a1620'), green = shades('#4b523d'), mauve = shades('#8a7478'), wine = shades('#8f2a3f'), glow = '#f2c48f', rose = '#d9a09a', wood = shades('#9a6a4c'), grape = shades('#6d3354');

/** A slope under vines: rows that run together at (vx, vy), green on wine-red earth. */
const rows = (vx, vy, n, a, b, c) => (x, y) => { const t = (atan2(x - vx, y - vy) / PI) * n + 100, f = t - floor(t), near = (y - vy) > 26; return f < 0.16 ? c : f < 0.52 ? (near && (y + floor(t) * 3) % 5 === 0 ? b : a) : f < 0.62 ? b : maroon[f > 0.82 ? 2 : 1]; };
/** A bunch of grapes hanging from (x, y): `wide` grapes across the top. */
function bunch(p, x, y, wide, r) {
  part(p, (l) => {
    const list = [];
    for (let j = 0; j < wide + 2; j++) { const n = Math.max(1, wide - Math.max(0, j - 1) + (j ? 0 : -1)); for (let i = 0; i < n; i++) list.push([x + (i - (n - 1) / 2) * r * 1.75 + (j % 3 === 1 ? 1 : 0), y + r + j * r * 1.45]); }
    for (const [u, v] of list.reverse()) { const side = (u - x) / (wide * r); l.oval(u, v, r, r, dark).oval(u, v, r - 1, r - 1, grape[side > 0.35 ? 1 : 2]).oval(u - 1, v - 1, r - 2, r - 2, grape[side > 0.35 ? 2 : side < -0.3 ? 4 : 3]).rect(u - r * 0.5, v - r * 0.55, 2, 1, grape[side > 0.35 ? 4 : 6]).dot(u + r * 0.4, v + r * 0.5, wine[3]); }
  }, dark);
}
/** A vine leaf with five points, `s` its size, turned by `turn`. */
function leaf(p, x, y, s, turn, c = green) {
  const at = (a, d) => [x + s * d * cos(a + turn), y + s * d * sin(a + turn)], tip = [[0, 0.3], [0.35, 0.75], [0.62, 0.5], [1.05, 0.95], [1.3, 0.55], [1.57, 1.15], [1.84, 0.55], [2.09, 0.95], [2.52, 0.5], [2.79, 0.75], [3.14, 0.3], [4.2, 0.35], [4.71, 0.12], [5.2, 0.35]];
  part(p, (l) => { l.poly(tip.map(([a, d]) => at(a, d)), c[4]).each((k, i, j) => ((i - x) * cos(turn) + (j - y) * sin(turn) > 1 ? c[3] : k)); for (const a of [0.45, 1.05, 1.57, 2.09, 2.7]) l.line([[x, y], at(a, 0.7)], c[5]); }, dark);
}

export default (w, h) => {
  // Dusk: wine red above, and one warm band where the sun was.
  const p = new Pic(w, h, bands([deep[2], deep[4], maroon[3], maroon[4], mauve[4], rose, glow], (x, y) => y / 54, { soft: 0.6 }));
  for (const [x, y, n] of [[96, 25, 60], [122, 28, 36], [170, 18, 54], [60, 36, 44], [196, 34, 60], [150, 39, 34]]) p.rect(x - n / 2, y, n, 2, maroon[3]).rect(x - n / 2 + 6, y + 2, n - 14, 1, mauve[5]);
  p.oval(146, 48, 11, 11, '#fbe3b8');
  hills(p, 46, 9, 50, mauve[3], 5);
  hills(p, 53, 7, 36, maroon[4], 2);

  // The house on its hill, with lamps lit.
  hills(p, 58, 8, 58, (x, y, t) => (y === t ? green[5] : rows(96, 26, 60, green[3], green[2], green[4])(x, y)), 11);
  part(p, (l) => { l.rect(82, 42, 34, 14, mauve[5]).rect(106, 42, 10, 14, mauve[4]).rect(76, 34, 9, 22, mauve[5]).rect(82, 34, 3, 22, mauve[4]).rect(113, 36, 8, 20, mauve[4]); l.poly([[80, 42], [86, 36], [112, 36], [118, 42]], deep[4]).poly([[75, 34], [80, 24], [86, 34]], deep[4]).poly([[112, 36], [117, 27], [122, 36]], deep[3]); for (const [x, y] of [[79, 39], [79, 47], [90, 46], [97, 46], [104, 46], [116, 41]]) l.rect(x, y, 3, 4, glow); l.rect(97, 51, 4, 5, deep[2]); }, dark);
  for (const [x, y, n] of [[68, 57, 15], [72, 58, 18], [126, 57, 16], [131, 58, 12]]) p.poly([[x + 0.5, y - n], [x + 3, y - 3], [x + 2, y], [x - 1, y], [x - 2, y - 3]], (i) => (i > x ? green[0] : green[1]));

  // Two near slopes with the river between them.
  hills(p, 66, 6, 70, (x, y, t) => (y === t ? green[6] : rows(200, 34, 44, green[4], green[2], green[5])(x, y)), 7);
  const left = [[-4, 70], [40, 66], [86, 70], [120, 80], [116, 92], [82, 104], [60, 118], [-4, 118]];
  p.poly(smooth(left, true), (x, y) => rows(66, 30, 34, green[4], green[2], green[5])(x, y));
  const west = smooth([[150, 60], [138, 65], [148, 72], [128, 80], [104, 88], [92, 98], [66, 118]]), east = smooth([[153, 60], [146, 65], [162, 72], [166, 80], [160, 89], [176, 100], [204, 118]]);
  const river = p.layer().poly([...west, ...east.slice().reverse()], bands([rose, wine[5], wine[4], wine[4], wine[3]], (x, y) => (y - 60) / 56, { soft: 0.6 }));
  // Banks: a dark edge, and grass along the top of it.
  river.outline(dark); p.put(river);
  p.line(west.map(([x, y]) => [x - 2, y]), green[6]).line(east.map(([x, y]) => [x + 2, y]), green[5]);
  // Ripples, longer the nearer they are.
  const wet = (x, y) => river.has(x, y) && river.get(x, y) !== dark;
  glints(p, 68, 114, [wine[5], wine[2], rose, wine[2]], 4, { n: 90, where: wet, x0: 76, x1: 196 });

  /** A barrel lying in the river. */
  const barrel = (x, y, s) => { p.oval(x + 1, y + 5 * s, 12 * s, 2 * s, wine[2]); part(p, (l) => { l.blob([[x - 10 * s, y - 4 * s], [x, y - 7 * s], [x + 10 * s, y - 4 * s], [x + 10 * s, y + 4 * s], [x, y + 6 * s], [x - 10 * s, y + 4 * s]], wood[4]).each((c, i, j) => (j < y - 4 * s ? wood[5] : j > y + 2 * s ? wood[2] : (j - round(y)) % 3 === 0 ? wood[3] : c)); for (const u of [-6, 5]) l.rect(x + u * s, y - 8 * s, Math.max(1, 2 * s), 16 * s, (i, j) => (l.has(i, j) ? mauve[2] : null)); l.oval(x + 10 * s, y, 2 * s, 4.4 * s, wood[6]).oval(x + 10 * s, y, 1 * s, 3 * s, wood[4]); }, dark); p.line([[x - 13 * s, y + 5 * s], [x - 4 * s, y + 6 * s]], rose).line([[x + 3 * s, y + 6 * s], [x + 13 * s, y + 5 * s]], rose); };
  barrel(152, 74, 0.45); barrel(148, 86, 0.75);
  barrel(112, 102, 1.15);
  // The nearest one carries a lantern, and is used as a boat by a frog.
  part(p, (l) => l.blob([[104, 93], [106, 87], [112, 85], [117, 88], [118, 93]], green[5]).oval(108, 85, 2, 2, green[5]).oval(115, 85, 2, 2, green[5]).line([[104, 93], [118, 93]], green[3]), dark);
  p.dot(108, 85, dark).dot(115, 85, dark).line([[109, 89], [111, 90], [113, 90], [115, 89]], dark);
  part(p, (l) => l.line([[122, 93], [124, 79], [129, 79]], wood[3]).rect(127, 81, 5, 6, glow).rect(127, 80, 5, 1, dark).rect(127, 87, 5, 1, dark), dark);

  // The vine across the front: a stem along the top, leaves, and grapes on both sides.
  part(p, (l) => l.curve([[-4, 14], [26, 8], [60, 10], [96, 3], [140, 6], [184, 2], [222, 9], [264, 5]], wood[2], [5, 3, 2, 2, 3, 5]), dark);
  p.curve([[-4, 12], [26, 6], [60, 8]], wood[4]).curve([[190, 1], [222, 7], [262, 3]], wood[4]);
  p.curve([[96, 4], [104, 12], [98, 18], [106, 22]], green[4]).curve([[160, 4], [154, 14], [162, 18], [156, 24]], green[4]);
  leaf(p, 54, 9, 17, 0.35, green); leaf(p, 6, 34, 18, -0.5, green); leaf(p, 206, 6, 17, 0.2, green); leaf(p, 253, 30, 19, 0.5, green);
  bunch(p, 28, 16, 6, 6); bunch(p, 231, 14, 6, 6);
  leaf(p, 22, 6, 17, 0.2, [green[1], green[2], green[3], green[4], green[5], green[6], green[6]]); leaf(p, 238, 5, 17, -0.25, [green[1], green[2], green[3], green[4], green[5], green[6], green[6]]);
  leaf(p, 122, 3, 11, 0.1, green); leaf(p, 172, 2, 12, -0.3, green); leaf(p, 84, 4, 11, -0.2, green);
  return p;
};
