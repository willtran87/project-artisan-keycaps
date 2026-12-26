// Our own: a laboratory after hours. The sample has left its tank and found the computer.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Something plum has left its cracked laboratory tank, crossed the bench and moved into the computer.';

const {  } = Math;
const dark = shades('#503449'), wall = shades('#3a2b3e'), plum = shades('#93496a'), rose = shades('#b98491'), ink = '#1a0f1e', pale = '#f0d3d2', steel = shades('#8d7f95'), mint = shades('#8fd0b4');

/** A limb of it: thick at one end, thin at the other, wet on top. */
function limb(p, points, a, b, tone = plum) {
  const up = (d) => points.map(([x, y]) => [x - d * 0.5, y - d]);
  part(p, (l) => l.curve(points, tone[2], [a, b]).curve(up(a * 0.08), tone[3], [a * 0.72, b * 0.7]).curve(up(a * 0.17), tone[4], [a * 0.42, b * 0.4]).curve(up(a * 0.27), tone[5], [a * 0.14, 0.5]), ink);
}
/** One of its cells, with a kernel in it. */
function cell(p, x, y, r, tone = rose) {
  part(p, (l) => l.oval(x, y, r, r * 0.92, tone[3]).oval(x - r * 0.14, y - r * 0.16, r * 0.78, r * 0.7, tone[4]).oval(x - r * 0.3, y - r * 0.4, r * 0.38, r * 0.26, tone[6]), ink);
  p.oval(x + r * 0.2, y + r * 0.22, r * 0.34, r * 0.3, plum[2]).dot(x + r * 0.1, y + r * 0.1, plum[5]);
}
/** An eye on the end of something. */
const eye = (p, x, y, r, dx = 0) => { part(p, (l) => l.oval(x, y, r, r, pale).each((c, i, j) => (i - x + j - y > r * 0.8 ? rose[4] : c)), ink); p.oval(x + dx, y + r * 0.1, r * 0.45, r * 0.55, ink).dot(x + dx - 1, y - 1, pale); };

export default (w, h) => {
  const p = new Pic(w, h, bands([wall[4], wall[3], wall[3], wall[2]], (x, y) => Math.hypot((x - 200) / 190, (y - 52) / 120), { soft: 0.5 }));
  // Wall panels, a shelf of samples, and pipes.
  for (let x = 20; x < w; x += 46) p.rect(x, 0, 1, 88, wall[1]).rect(x + 1, 0, 1, 88, wall[5]);
  p.rect(0, 58, w, 1, wall[1]).rect(0, 59, w, 1, wall[5]);
  for (const [y, n] of [[3, 5], [11, 3]]) { p.rect(0, y, w, n, steel[2]).rect(0, y, w, 1, steel[4]).rect(0, y + n, w, 1, ink); for (let x = 30 + y * 3; x < w; x += 74) p.rect(x, y - 1, 5, n + 2, steel[3]).rect(x, y - 1, 1, n + 2, steel[5]).rect(x + 5, y - 1, 1, n + 2, ink); }
  part(p, (l) => l.rect(78, 45, 74, 3, steel[3]).rect(78, 45, 74, 1, steel[5]), ink);
  for (const [i, x] of [82, 96, 110, 131].entries()) part(p, (l) => { l.rect(x, 31, 10, 14, dark[4]).rect(x, 30, 10, 3, steel[4]).rect(x + 1, 38 - i % 3, 8, 7 + i % 3, i % 2 ? mint[2] : rose[2]).rect(x + 1, 38 - i % 3, 8, 1, i % 2 ? mint[4] : rose[4]).rect(x + 1, 34, 1, 10, dark[6]); if (i !== 2) l.oval(x + 5, 42, 2, 1.6, i % 2 ? mint[4] : rose[5]); }, ink);
  part(p, (l) => l.rect(122, 41, 6, 4, steel[4]).rect(122, 41, 6, 1, steel[6]), ink);

  // The bench, with drawers under it.
  p.rect(0, 88, w, 6, steel[4]).rect(0, 88, w, 1, steel[6]).rect(0, 93, w, 1, steel[2]).rect(0, 94, w, 21, dark[2]).rect(0, 94, w, 2, ink);
  for (let x = 6; x < w; x += 51) { p.rect(x, 99, 46, 20, dark[3]).rect(x, 99, 46, 1, dark[5]).rect(x, 99, 1, 18, dark[5]).rect(x + 45, 99, 1, 18, ink); part(p, (l) => l.rect(x + 17, 104, 12, 2, steel[4]), ink); }

  // The tank: lid, foot, and glass that did not hold.
  part(p, (l) => l.rect(13, 18, 54, 66, mix(plum[3], wall[3], 0.55)).each((c, x, y) => (y < 30 ? wall[2] : y < 32 ? rose[4] : c)), ink);
  for (const [x, y, r] of [[22, 40, 1.4], [27, 52, 2], [20, 64, 1], [58, 36, 1.6], [31, 35, 1]]) p.ring(x, y, r, r, rose[5]);
  // It, still partly in there.
  const mass = part(p, (l) => l.blob([[16, 83], [15, 68], [24, 57], [30, 44], [42, 40], [52, 48], [62, 50], [65, 62], [65, 83]], plum[3]), ink);
  mass.each((c, x, y) => (c === ink ? c : (x - 40) * 0.5 + (y - 62) > 14 ? plum[2] : (x - 40) * 0.5 + (y - 62) < -9 ? plum[4] : c)); p.put(mass);
  for (const [x, y, r] of [[28, 74, 6], [44, 78, 5], [38, 65, 4], [22, 64, 3], [55, 73, 6]]) cell(p, x, y, r);
  eye(p, 43, 50, 7, 3);
  p.rect(16, 21, 2, 60, steel[4]).rect(19, 21, 1, 60, steel[3]);
  part(p, (l) => l.rect(10, 12, 60, 8, steel[3]).rect(10, 12, 60, 2, steel[5]).rect(10, 18, 60, 2, steel[2]).rect(34, 7, 12, 5, steel[4]), ink);
  part(p, (l) => l.rect(10, 82, 60, 7, steel[3]).rect(10, 82, 60, 1, steel[5]).rect(16, 85, 3, 2, mint[5]).rect(22, 85, 3, 2, plum[5]).rect(28, 85, 3, 2, plum[2]), ink);
  // The hole, its cracks, and the glass on the bench.
  p.line([[67, 36], [61, 40], [63, 45], [55, 41], [50, 34]], pale).line([[61, 40], [57, 33], [59, 27]], pale).line([[66, 80], [61, 77], [57, 81]], pale);
  p.poly([[63, 47], [70, 43], [70, 80], [62, 76], [65, 66], [61, 58]], ink);
  for (const [x, y] of [[76, 86], [84, 90], [92, 86], [80, 91]]) part(p, (l) => l.poly([[x, y], [x + 4, y - 3], [x + 5, y + 1]], steel[6]), ink);

  // The computer: a big grey box that used to be nobody's.
  part(p, (l) => { l.poly([[176, 24], [244, 24], [250, 30], [250, 76], [244, 82], [176, 82], [172, 78], [172, 28]], steel[4]).poly([[240, 24], [245, 24], [250, 30], [250, 76], [244, 82], [240, 82]], steel[2]).rect(176, 24, 64, 2, steel[6]).rect(172, 28, 2, 50, steel[5]).rect(176, 80, 66, 2, steel[2]).poly([[190, 82], [228, 82], [234, 88], [184, 88]], steel[3]); for (let y = 34; y < 70; y += 4) l.rect(243, y, 5, 2, ink); }, ink);
  part(p, (l) => l.blob([[180, 32], [207, 30], [234, 32], [236, 52], [234, 71], [207, 73], [180, 71], [178, 52]], '#1d3a37'), ink);
  // On the screen: an eye in lines of light.
  const lit = (l, c) => (x, y) => (y % 3 === 0 ? mix(c, '#1d3a37', 0.45) : c);
  p.blob([[183, 52], [194, 42], [207, 39], [220, 42], [231, 52], [220, 61], [207, 64], [194, 61]], lit(p, mint[5])).oval(207, 51.5, 10, 10, lit(p, mint[2])).oval(207, 51.5, 2.4, 9, '#0c1c1b').rect(201, 46, 3, 3, pale);
  p.curve([[187, 41], [196, 36], [207, 34], [218, 36], [227, 41]], mint[4]).rect(186, 67, 12, 1, mint[4]).rect(200, 66, 3, 3, mint[5]);
  p.rect(180, 76, 2, 2, mint[5]).rect(185, 76, 2, 2, plum[4]).rect(222, 75, 12, 3, ink).rect(223, 76, 10, 1, steel[5]);

  // Its limbs: over the bench, up the back of the computer and out at the top.
  limb(p, [[256, 88], [258, 60], [250, 34], [232, 18], [216, 20], [210, 13]], 11, 2);
  limb(p, [[66, 56], [84, 46], [104, 58], [118, 74], [136, 66], [146, 50]], 8, 2.4);
  limb(p, [[64, 68], [84, 70], [108, 86], [142, 82], [166, 88], [180, 80], [176, 64], [184, 76]], 15, 3);
  limb(p, [[180, 30], [170, 20], [176, 12], [190, 14], [196, 22]], 6, 2.4);
  limb(p, [[112, 86], [122, 100], [116, 112], [126, 120]], 8, 4);
  limb(p, [[152, 88], [158, 102], [168, 104], [172, 98]], 6, 2);
  limb(p, [[10, 89], [4, 98], [10, 108], [4, 118]], 7, 4);
  limb(p, [[240, 20], [246, 12], [242, 5]], 5, 3);
  for (const [x, y, r] of [[92, 74, 5], [104, 80, 4], [122, 82, 4], [138, 80, 5], [79, 66, 4], [253, 48, 4], [250, 62, 5], [240, 25, 3.4], [156, 84, 3.4], [120, 101, 3]]) cell(p, x, y, r);
  // Eyes on the ends of the ones that are curious.
  eye(p, 147, 47, 5, 2); eye(p, 242, 4, 3.6, -1); eye(p, 172, 97, 3.4, 1);
  // Somebody's tea, from before they ran.
  part(p, (l) => l.ring(233, 83, 2.6, 2.4, pale).rect(234, 78, 11, 10, pale).rect(242, 78, 3, 10, rose[4]).rect(235, 78, 9, 1, plum[2]), ink);
  p.curve([[238, 75], [240, 72], [238, 69]], steel[4]);
  return p;
};
