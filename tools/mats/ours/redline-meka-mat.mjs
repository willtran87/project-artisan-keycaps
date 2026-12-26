// Our own: a night shift of two robot arms at a conveyor belt, setting red caps on slate keyboards.
import { Pic, bands, shades } from '../kit.mjs';
import { keycap, part } from '../bits.mjs';

export const shows = 'Two factory arms on a night shift, setting the red caps on slate keyboards going by on a belt.';

const ink = '#080e11', dark = ['#0e171b', '#141f23', '#1a282e', '#22333a', '#2c4049'], slate = shades('#5a6d78'), red = shades('#c22338'), pale = '#c8d4da', lamp = '#ffd9a0';

/** One length of a robot arm, thicker at its start, with a groove along it. */
const bone = (p, a, b, wa, wb, t) => part(p, (l) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, at = (q, w) => [q[0] + nx * w, q[1] + ny * w];
  l.poly([at(a, wa), at(b, wb), at(b, -wb), at(a, -wa)], t[4]).rim(() => t[6], () => t[2]);
  l.poly([at([a[0] + (b[0] - a[0]) * 0.25, a[1] + (b[1] - a[1]) * 0.25], wa * 0.35), at([a[0] + (b[0] - a[0]) * 0.75, a[1] + (b[1] - a[1]) * 0.75], wb * 0.35), at([a[0] + (b[0] - a[0]) * 0.75, a[1] + (b[1] - a[1]) * 0.75], -wb * 0.35), at([a[0] + (b[0] - a[0]) * 0.25, a[1] + (b[1] - a[1]) * 0.25], -wa * 0.35)], t[2]);
}, ink);
const joint = (p, x, y, r, t = slate) => part(p, (l) => l.oval(x, y, r, r, t[3]).rim(() => t[5], () => t[1]).oval(x, y, r - 3, r - 3, dark[2]).oval(x, y, Math.max(0, r - 5), Math.max(0, r - 5), t[4]), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([dark[0], dark[1], dark[1], dark[2]], (x, y) => y / 80, { soft: 0.6 }));
  // The hall behind: columns, ducts, and a window onto the office where nobody is.
  for (const x of [24, 78, 132, 186, 240]) p.rect(x, 0, 6, 78, dark[2]).rect(x, 0, 1, 78, dark[4]).rect(x + 6, 0, 1, 78, dark[0]);
  p.rect(0, 9, w, 6, dark[3]).rect(0, 9, w, 1, dark[4]).rect(0, 15, w, 1, ink);
  for (let x = 12; x < w; x += 27) p.rect(x, 8, 2, 8, dark[4]).rect(x + 2, 8, 1, 8, dark[1]);
  p.rect(0, 78, w, h, dark[1]).rect(0, 78, w, 1, dark[3]);

  // A dial on the wall, its needle just in the red.
  part(p, (l) => {
    l.oval(130, 36, 20, 20, slate[2]).rim(() => slate[5], () => slate[1]);
    l.oval(130, 36, 17, 17, (x, y) => { const a = (Math.atan2(y - 36, x - 130) + Math.PI * 2.5) % (Math.PI * 2), r = Math.hypot(x - 130, y - 36), hot = a > 0.34 * Math.PI && a < 0.76 * Math.PI; return r > 13.4 && hot ? red[4] : x + y < 152 ? '#e7ecee' : pale; });
    for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.78 + i * 0.18); l.line([[130 + 14 * Math.cos(a), 36 + 14 * Math.sin(a)], [130 + 16.6 * Math.cos(a), 36 + 16.6 * Math.sin(a)]], dark[1]); }
    l.line([[126, 38], [142, 31]], red[2]).line([[126, 37], [142, 30]], red[4]).oval(130, 36, 2, 2, dark[2]).rect(124, 44, 13, 5, dark[2]).rect(126, 45, 3, 3, red[4]).rect(130, 45, 3, 3, red[4]).rect(134, 45, 1, 3, red[5]);
  }, ink);
  // Lamps, one over each arm.
  for (const x of [4, 238]) part(p, (l) => l.rect(x + 7, 0, 2, 17, dark[3]).poly([[x + 4, 16], [x + 13, 16], [x + 18, 24], [x, 24]], red[3]).rect(x + 5, 17, 2, 6, red[5]).rect(x, 24, 18, 2, lamp), ink);

  // The belt from a little above, its rollers under it.
  p.rect(0, 109, w, 6, dark[0]).rect(0, 109, w, 1, slate[1]);
  for (let x = 7; x < w; x += 18) part(p, (l) => l.oval(x, 104, 5, 5, slate[2]).oval(x, 104, 2, 2, dark[1]).dots([[x - 3, 102], [x - 2, 101]], slate[5]), ink);
  part(p, (l) => { l.rect(0, 68, w, 28, dark[1]).rect(0, 68, w, 1, slate[3]).rect(0, 96, w, 4, slate[2]).rect(0, 96, w, 1, slate[5]); for (let x = 3; x < w; x += 12) l.rect(x, 69, 1, 27, dark[3]).rect(x + 4, 98, 2, 1, slate[4]); }, ink);

  // The keyboards. `bare` says which keys are still switches, `hot` which ones have their red cap.
  const ROWS = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]];
  const board = (x, y, red_, bare) => part(p, (l) => {
    l.rect(x, y, 64, 24, slate[3]).rect(x, y, 64, 1, slate[5]).rect(x, y + 22, 64, 2, slate[1]).rect(x + 1, y + 1, 62, 21, dark[0]);
    ROWS.forEach((row, j) => { let at = 0; row.forEach((u, i) => { const a = Math.round(x + 2 + at * 4), b = Math.round(x + 2 + (at + u) * 4) - 1, t = y + 2 + j * 4, k = `${j}.${i}`; at += u; if (bare(k, j)) { l.rect(a, t, b - a, 3, dark[3]).rect((a + b) >> 1, t + 1, 1, 1, red[5]); return; } const c = red_(k, j) ? red : u > 1 && u < 6 ? slate : [0, slate[3], slate[4], slate[5], slate[6], pale]; l.rect(a, t, b - a, 3, c[3]).rect(a, t, b - a, 2, c[4]).rect(a, t, b - a, 1, c[5]); }); });
  }, ink);
  const spots = ['0.0', '2.12', '4.3'];
  board(-34, 70, (k) => spots.includes(k), () => false);
  board(60, 70, (k) => k === '0.0' || k === '4.3', (k) => k === '2.12');
  board(142, 70, (k) => k === '0.0', (k) => k === '2.12' || k === '4.3');
  board(236, 70, () => false, (k, j) => spots.includes(k) || j > 1);

  // The arms, each with a cap in its grip.
  const arm = (x, flip, elbow, wrist, cap) => {
    const X = (d) => x + flip * d;
    part(p, (l) => l.poly([[x - 13, 68], [x - 9, 56], [x + 9, 56], [x + 13, 68]], (u) => (u < x - 4 ? slate[5] : u > x + 5 ? slate[2] : slate[3])).rect(x - 15, 66, 31, 4, slate[2]).rect(x - 15, 66, 31, 1, slate[4]), ink);
    p.curve([[X(-4), 50], [(x + elbow[0]) / 2 - flip * 11, (50 + elbow[1]) / 2 - 8], [elbow[0] - flip * 3, elbow[1] - 7], [elbow[0] + flip * 6, elbow[1] - 6]], red[2], 2);
    bone(p, [x, 50], elbow, 7, 5, slate);
    bone(p, elbow, wrist, 5, 3.4, slate);
    joint(p, x, 50, 10, red); joint(p, elbow[0], elbow[1], 8, red);
    const [a, b] = wrist;
    part(p, (l) => l.rect(a - 1, b, 3, 7, slate[4]).rect(a - 6, b + 6, 13, 3, slate[3]).rect(a - 6, b + 6, 13, 1, slate[5]).rect(a - 7, b + 8, 2, 7, slate[4]).rect(a + 6, b + 8, 2, 7, slate[2]), ink);
    joint(p, a, b, 5);
    keycap(p, a - 5, b + 10, 11, red, ink);
  };
  arm(24, 1, [52, 20], [96, 38]);
  arm(236, -1, [206, 18], [172, 44]);
  return p;
};
