// Our own: an ink bottle has gone over on a white desk, and the locals are making the best of it.
import { Pic, bands, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A spilt ink bottle and the black river from it, with ants on a pen bridge and a beetle in red wellingtons.';

const ink = '#121212', wet = ['#1c1b1e', '#343237', '#5a575e'], grey = ['#6a686c', '#8d8b8e', '#aeacb0', '#c4c3c6', '#d5d4d7', '#e2e1e4', '#ececec', '#fbfbfb'], red = ['#8f1f2a', '#cf3a40', '#f08a80'], glass = ['#b9c4c9', '#d3dde1', '#eef4f5'];
const { cos, hypot, round, sin } = Math;

/** The two banks of a stream through [x, y, how wide], as one shape. */
function stream(points, by = 10) {
  const mid = smooth(points.map(([x, y]) => [x, y]), false, by), wide = smooth(points.map(([, n]) => [n, 0]), false, by), a = [], b = [];
  mid.forEach(([x, y], i) => { const [u, v] = mid[Math.max(0, i - 1)], [s, t] = mid[Math.min(mid.length - 1, i + 1)], d = hypot(s - u, t - v) || 1, n = wide[i][0] / 2; a.push([x - ((t - v) / d) * n * 0.7, y + ((s - u) / d) * n]); b.unshift([x + ((t - v) / d) * n * 0.7, y - ((s - u) / d) * n]); });
  return [...a, ...b];
}

export default (w, h) => {
  // The wall and the desk, all white, with the light coming from the left.
  const p = new Pic(w, h, bands([grey[4], grey[5]], (x, y) => 0.75 - x / 520 + y / 90, { soft: 0.4 }));
  p.rect(0, 27, w, 88, bands([grey[6], grey[7], grey[7], grey[6]], (x, y) => (y - 27) / 88 + (x - 130) / 900, { soft: 0.5 })).rect(0, 26, w, 1, grey[2]).rect(0, 27, w, 1, grey[5]);

  // Far things, in greys: books, a pot of pencils, a sheet of paper.
  p.poly([[92, 34], [142, 34], [138, 48], [84, 48]], grey[3]).poly([[92, 32], [142, 32], [138, 46], [84, 46]], grey[7]).line([[92, 32], [84, 46], [138, 46], [142, 32]], grey[2]);
  for (let i = 0; i < 4; i++) p.rect(95 - i * 2, 35 + i * 3, i === 3 ? 22 : 40, 1, grey[2]);
  const far = (draw) => part(p, draw, grey[0]);
  far((l) => { for (const [x, y, n, c] of [[222, 23, 40, 2], [226, 15, 38, 5], [219, 8, 42, 3]]) l.rect(x, y, n, 8, grey[c]).rect(x, y, n, 1, grey[7]).rect(x, y + 7, n, 1, grey[1]).rect(x + 5, y, 2, 8, grey[1]).rect(x + 9, y, 1, 8, grey[1]); });
  far((l) => l.line([[156, 18], [152, 2]], grey[4], 3).line([[161, 18], [162, -2]], grey[1], 3).line([[166, 18], [172, 4]], grey[6], 3).poly([[151, 12], [171, 12], [169, 33], [153, 33]], (x) => (x < 157 ? grey[7] : x > 165 ? grey[3] : grey[5])).rect(151, 12, 20, 2, grey[7]));

  // The river: its shadow on the desk, the ink, and light along it.
  const run = [[76, 70, 8], [92, 75, 15], [114, 72, 16], [138, 77, 19], [166, 88, 22], [200, 90, 25], [234, 99, 31], [285, 113, 40]];
  p.poly(stream(run).map(([x, y]) => [x, y + 2]), grey[2]);
  const river = part(p, (l) => l.poly(stream(run), wet[0]).oval(66, 73, 13, 4, wet[0]), ink);
  const bend = (k) => smooth(run.map(([x, y, n]) => [x, y + n * k]), false, 14);
  for (const [k, from, to, c] of [[-0.26, 8, 40, wet[2]], [-0.26, 60, 84, wet[2]], [0.02, 20, 34, wet[1]], [0.12, 48, 72, wet[1]], [-0.05, 74, 97, wet[2]], [0.26, 70, 97, wet[1]], [-0.32, 44, 54, grey[7]], [-0.3, 88, 94, grey[7]], [-0.3, 12, 18, grey[7]]]) p.line(bend(k).slice(from, to), c);
  for (const [x, y, r] of [[119, 61, 3], [128, 57, 1.6], [152, 106, 3], [163, 110, 1.6], [172, 60, 1.6]]) p.oval(x, y + 1, r, r * 0.5, grey[2]).oval(x, y, r, r * 0.5, ink);

  // The bottle on its side, still half full, and its cap.
  p.oval(36, 72, 36, 3, grey[2]);
  part(p, (l) => l.blob([[5, 34], [10, 27], [48, 27], [58, 32], [62, 40], [62, 59], [58, 68], [48, 72], [10, 72], [5, 66]], glass[1]).rect(61, 41, 11, 17, glass[1]).rect(71, 38, 5, 23, glass[0]).each((c, x, y) => (y > 51 + 0.6 * sin(x / 5) && x < 71 ? wet[0] : c)), grey[0]);
  part(p, (l) => l.line([[66, 55], [74, 56], [77, 61], [77, 70]], wet[0], [7, 6, 5, 9]), ink);
  p.rect(9, 51, 52, 1, wet[2]).rect(62, 41, 9, 2, glass[2]).rect(71, 39, 2, 14, glass[2]).line([[77, 60], [77, 68]], wet[2]);
  p.curve([[9, 48], [9, 34], [14, 30], [30, 30]], '#ffffff', 2).line([[10, 58], [10, 64], [13, 68]], wet[2]).curve([[54, 33], [57, 40], [57, 48]], glass[2]).line([[36, 30], [40, 30]], '#ffffff');
  // Its label: a feather and a line that says nothing.
  part(p, (l) => l.rect(20, 36, 28, 24, grey[6]).rect(20, 58, 28, 2, grey[3]), grey[0]);
  p.rect(22, 38, 24, 1, red[1]).rect(22, 56, 24, 1, red[1]).line([[27, 53], [40, 42]], ink).poly([[31, 48], [34, 42], [42, 40], [40, 46], [34, 50]], ink).line([[32, 49], [40, 42]], grey[3]);
  part(p, (l) => l.rect(98, 50, 13, 11, wet[1]).oval(98, 55, 3, 5.4, wet[2]).rect(100, 50, 11, 2, wet[2]), ink); for (const x of [103, 106, 109]) p.rect(x, 52, 1, 9, ink);

  // A bowl of sugar, which is what all this is about.
  p.oval(202, 47, 17, 2, grey[3]);
  const cube = (x, y) => part(p, (l) => l.rect(x, y, 5, 5, grey[7]).rect(x + 4, y + 1, 1, 4, grey[3]).rect(x, y + 4, 5, 1, grey[4]), grey[0]);
  for (const [x, y] of [[192, 29], [199, 27], [206, 29], [196, 24], [203, 23]]) cube(x, y);
  part(p, (l) => l.blob([[186, 33], [217, 33], [214, 42], [207, 46], [196, 46], [189, 42]], (x) => (x < 193 ? grey[7] : x > 208 ? grey[3] : grey[5])).rect(186, 33, 31, 2, grey[7]).rect(191, 38, 22, 1, red[1]), ink);

  // The pen that fell across the river, and is a bridge now.
  const A = [118, 105], B = [186, 50], D = hypot(B[0] - A[0], B[1] - A[1]), on = (t, off = 0) => [A[0] + (B[0] - A[0]) * t + ((B[1] - A[1]) / D) * off, A[1] + (B[1] - A[1]) * t - ((B[0] - A[0]) / D) * off], slab = (l, t0, t1, n, c, m = n) => l.poly([on(t0, n), on(t1, m), on(t1, -m), on(t0, -n)], c);
  p.poly([on(0.1, -4), on(0.98, -5), on(0.98, -8), on(0.1, -6)], (x, y) => (river.has(x, y) ? ink : grey[2]));
  part(p, (l) => { slab(l, 0.14, 0.24, 3, wet[1], 4); slab(l, 0.24, 0.6, 5, grey[4]); slab(l, 0.6, 0.96, 6, grey[3]); slab(l, 0.96, 1, 5, grey[1], 3); slab(l, 0.58, 0.62, 6, red[1]); l.poly([on(-0.03), on(0.06, 3.6), on(0.15, 3), on(0.15, -3), on(0.06, -3.6)], grey[2]); }, ink);
  for (const [a, b, o, c] of [[0.25, 0.57, 3.4, grey[7]], [0.63, 0.95, 4.4, grey[7]], [0.25, 0.57, -3.4, grey[1]], [0.63, 0.95, -4.4, grey[1]], [0.25, 0.57, -2.4, grey[2]], [0.63, 0.95, -3.4, grey[1]]]) p.line([on(a, o), on(b, o)], c);
  p.line([on(-0.02), on(0.08)], ink).dot(...on(0.09), ink).line([on(0.68, -1), on(0.9, -1)], ink, 2);

  // Ants: over with nothing, back with a lump each.
  const ant = (x, y, load, s = 1) => { x = round(x); y = round(y); p.rect(x - 4, y - 3, 3, 3, ink).rect(x - 1, y - 2, 2, 1, ink).rect(x + 1, y - 3, 2, 2, ink).rect(x + 3, y - 4, 2, 2, ink).dots([[x - 3, y], [x - 1, y - 1], [x, y], [x + 2, y - 1], [x + 3, y], [s > 0 ? x + 5 : x + 5, y - 5], [x + 3, y - 5]], ink); if (load) cube(x - 2, y - 9); };
  const back = (x, y, load) => { x = round(x); y = round(y); p.rect(x + 2, y - 3, 3, 3, ink).rect(x, y - 2, 2, 1, ink).rect(x - 2, y - 3, 2, 2, ink).rect(x - 4, y - 4, 2, 2, ink).dots([[x + 3, y], [x + 1, y - 1], [x, y], [x - 2, y - 1], [x - 3, y], [x - 5, y - 5], [x - 3, y - 5]], ink); if (load) cube(x - 2, y - 9); };
  for (const [t, load] of [[0.32, 1], [0.52, 1], [0.76, 1], [0.95, 0]]) back(...on(t, load ? 5 : 6), load);
  back(108, 109, 1); back(90, 112, 0); back(20, 112, 1);

  // A beetle on the near bank, dressed for it.
  p.oval(58, 106, 24, 2, grey[3]);
  const boot = (x, y, c = red) => part(p, (l) => l.rect(x, y, 4, 6, c[1]).rect(x, y + 4, 7, 3, c[1]).rect(x, y, 4, 1, c[2]).rect(x, y + 6, 7, 1, c[0]), ink);
  for (const [x, y] of [[46, 97], [58, 98], [71, 97]]) { p.line([[x + 1, y - 7], [x + 2, y]], ink, 2); boot(x, y - 1, [red[0], red[0], red[1]]); }
  p.curve([[78, 82], [82, 76], [88, 77]], ink).curve([[82, 83], [88, 79], [93, 82]], ink).rect(88, 76, 2, 2, ink).rect(93, 81, 2, 2, ink);
  part(p, (l) => l.oval(80, 88, 7, 6, wet[1]).oval(78, 85, 3, 1.4, wet[2]), ink);
  part(p, (l) => l.blob([[32, 92], [34, 83], [43, 76], [56, 74], [67, 77], [73, 84], [74, 92], [66, 96], [42, 96]], (x, y) => (y > 91 ? wet[0] : x > 65 ? wet[2] : wet[1])).blob([[40, 82], [48, 77], [57, 77], [54, 80], [46, 82]], wet[2]), ink);
  p.curve([[64, 77], [67, 85], [66, 95]], ink).curve([[35, 87], [46, 86], [57, 87], [66, 88]], ink).line([[44, 79], [50, 77]], grey[7]).line([[70, 82], [71, 86]], grey[2]);
  for (const [x, y] of [[84, 87], [79, 87]]) p.rect(x, y - 1, 3, 4, grey[7]).rect(x + 1, y, 2, 2, ink);
  p.line([[80, 92], [83, 93], [85, 92]], grey[3]);
  for (const [x, y] of [[38, 99], [52, 100], [65, 99]]) { p.line([[x + 3, y - 5], [x + 2, y]], ink, 2); boot(x, y); }

  // A boat made of the shopping list, and its captain.
  p.line([[204, 101], [243, 101]], grey[7]).line([[209, 103], [238, 103]], wet[2]).line([[198, 99], [203, 100]], grey[7]).line([[244, 100], [250, 98]], grey[7]);
  part(p, (l) => l.poly([[222, 63], [235, 88], [209, 88]], grey[7]).poly([[222, 63], [235, 88], [222, 88]], grey[4]), ink);
  part(p, (l) => l.oval(240, 82, 5, 5, red[1]).each((c, x, y) => (y > 84 ? null : c)).rect(243, 80, 4, 4, ink).rect(238, 77, 1, 8, ink).dots([[236, 80], [241, 79], [235, 83]], ink), ink).dot(245, 81, grey[7]);
  p.dot(245, 81, grey[7]).line([[246, 79], [248, 77]], ink);
  part(p, (l) => l.poly([[198, 82], [216, 88], [230, 88], [250, 82], [240, 100], [207, 100]], grey[7]).poly([[230, 88], [250, 82], [240, 100], [228, 100]], grey[4]).line([[203, 91], [214, 93]], grey[2]).line([[205, 95], [220, 97]], grey[2]), ink);
  p.line([[216, 88], [230, 88]], grey[1]).line([[222, 64], [222, 87]], grey[2]);
  return p;
};
