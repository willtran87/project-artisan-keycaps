// Our own: the last quarter of an hour of sun, seen from the roofs.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'City roofs in the last of the sun: a water tower, washing on the line, supper for two, and geese going south.';

const plum = shades('#6e5c8c'), coral = shades('#d98a80'), amber = shades('#eeb070'), navy = shades('#33335a'), pale = '#f6d79a', ink = '#1f1d3d', white = '#fbeccb', wood = shades('#a5645e'), skin = '#e0a283', leaf = shades('#5f7f7c');

export default (w, h) => {
  const p = new Pic(w, h, bands([plum[3], plum[4], '#8f6a90', '#b57a8a', coral[4], '#e59d78', amber[4], pale], (x, y) => y / 78, { soft: 0.5 }));
  // The sun, and thin clouds lit from under.
  p.oval(132, 50, 25, 25, '#f3c384').oval(132, 50, 20, 20, white);
  const streak = (x, y, n, a, b) => { p.rect(x, y, n, 2, a).rect(x + 6, y - 1, n - 18, 1, a).rect(x + 3, y + 2, n - 12, 1, b).rect(x + n, y, 5, 1, a); };
  for (const [x, y, n] of [[6, 12, 46], [30, 19, 60], [176, 9, 58], [206, 16, 62], [92, 30, 44], [150, 38, 50], [40, 36, 34], [214, 33, 40]]) streak(x, y, n, y < 24 ? plum[5] : coral[5], y < 24 ? coral[4] : pale);
  // Geese, on their way somewhere.
  for (const [x, y] of [[66, 14], [76, 10], [86, 6], [78, 19], [90, 22], [102, 25]]) p.dots([[x - 3, y - 1], [x - 2, y], [x - 1, y], [x, y + 1], [x + 1, y], [x + 2, y], [x + 3, y - 1]], ink);

  // Far towers, two rows, the light between them.
  const row = (seed, base, low, high, wide, c, lit) => { for (let x = -5, i = 0; x < w; i++) { const n = wide + Math.floor(hash(i, 1, seed, 1) * wide), y = base - low - Math.floor(hash(i, 2, seed, 1) * high * (Math.abs(x + n / 2 - 132) < 34 ? 0.35 : 1)); p.rect(x, y, n, h - y, c); const t = hash(i, 3, seed, 1); if (t > 0.7) p.rect(x + (n >> 1), y - 7, 1, 7, c); else if (t > 0.45) p.rect(x + 2, y - 3, n - 5, 3, c); else if (t > 0.3) p.poly([[x, y], [x + n / 2, y - 6], [x + n - 1, y]], c); if (lit) for (let j = y + 4; j < base + 20; j += 5) for (let k = x + 2; k < x + n - 2; k += 4) if (hash(k, j, seed, 2) > 0.6) p.rect(k, j, 2, 2, lit); x += n + (hash(i, 4, seed, 1) > 0.6 ? 2 : 0); } };
  row(5, 70, 6, 22, 8, coral[3]);
  row(12, 80, 7, 24, 11, '#8a5f86', amber[4]);
  row(21, 92, 5, 20, 14, plum[2], pale);

  // Three near houses: bricks, lit windows, a ledge that has caught the sun.
  const house = (x, y, n, c) => {
    part(p, (l) => l.rect(x, y, n, 60, c[3]), ink);
    for (let j = y + 9, k = 0; j < h; j += 4, k++) for (let i = x + ((k * 5) % 9); i < x + n - 3; i += 9) p.rect(i, j, 4, 1, c[2]);
    part(p, (l) => l.rect(x - 2, y - 1, n + 4, 5, c[4]).rect(x - 2, y - 1, n + 4, 1, amber[4]).rect(x - 2, y + 3, n + 4, 1, c[2]), ink);
  };
  const pane = (x, y, on, more) => { part(p, (l) => l.rect(x, y, 12, 17, on ? pale : navy[3]).rect(x, y, 12, on ? 3 : 0, white), ink); if (!on) p.line([[x + 2, y + 9], [x + 8, y + 2]], navy[5]); more?.(x, y); p.rect(x, y + 8, 12, 1, ink).rect(x - 1, y + 18, 14, 2, amber[3]); };
  house(92, 92, 82, wood);
  house(-4, 78, 88, plum);
  house(182, 74, 84, navy);
  pane(8, 91, 1, (x, y) => p.rect(x + 7, y + 11, 3, 6, ink).oval(x + 8, y + 9, 1, 2, ink));
  pane(32, 91, 0);
  pane(58, 91, 1, (x, y) => p.rect(x + 1, y + 13, 5, 4, coral[3]).line([[x + 3, y + 13], [x + 2, y + 9]], leaf[2]).line([[x + 3, y + 13], [x + 5, y + 8]], leaf[2]));
  pane(192, 88, 1);
  pane(216, 88, 1, (x, y) => p.rect(x + 1, y + 10, 9, 5, ink).rect(x + 2, y + 11, 7, 3, leaf[5]));
  pane(240, 88, 0);
  for (const x of [102, 126, 150]) part(p, (l) => l.rect(x, 104, 12, 14, x === 126 ? navy[3] : pale), ink);

  // The water tower: legs, a barrel with hoops, a hat.
  part(p, (l) => l.line([[16, 77], [20, 52]], wood[2], 2).line([[46, 77], [42, 52]], wood[2], 2).line([[31, 77], [31, 52]], wood[2], 2).line([[17, 72], [42, 57]], wood[1]).line([[45, 72], [20, 57]], wood[1]).rect(14, 50, 35, 3, wood[2]), ink);
  part(p, (l) => l.rect(16, 24, 31, 26, (x) => (x > 41 ? amber[4] : x > 35 ? wood[5] : x > 22 ? wood[4] : wood[3])), ink);
  for (let x = 20; x < 46; x += 4) p.rect(x, 24, 1, 26, wood[2]);
  for (const y of [29, 37, 45]) p.rect(16, y, 31, 1, ink);
  part(p, (l) => l.poly([[12, 24], [31, 10], [51, 24]], (x) => (x > 38 ? coral[4] : x > 28 ? plum[3] : plum[2])).rect(30, 7, 3, 4, plum[2]), ink);
  part(p, (l) => l.line([[52, 77], [52, 30]], navy[4]).line([[55, 77], [55, 30]], navy[4]), null);
  for (let y = 33; y < 77; y += 4) p.rect(52, y, 4, 1, navy[4]);

  // A pigeon loft, with most of them home.
  part(p, (l) => l.rect(62, 58, 19, 19, amber[3]).rect(62, 58, 19, 1, amber[5]).poly([[59, 58], [64, 52], [84, 52], [84, 58]], plum[2]).rect(64, 61, 6, 5, ink).rect(73, 61, 6, 5, ink).rect(64, 69, 6, 5, ink).rect(73, 69, 6, 5, ink).rect(62, 67, 19, 1, amber[1]), ink);
  const bird = (x, y, flip) => part(p, (l) => l.stamp(x, y, `
.ww....
aiw....
.wwwww.
.wwwwwp
..ww...`, { w: white, a: amber[3], i: ink, p: plum[5] }, { flip }), ink);
  bird(62, 47, true); bird(76, 47, false);
  p.rect(75, 62, 3, 4, white).dot(74, 63, amber[4]).dot(75, 63, ink).rect(66, 70, 3, 4, white).dot(69, 71, amber[4]).dot(68, 71, ink).rect(63, 74, 18, 1, wood[4]);

  // Washing between two poles: a sheet, a shirt, trousers, odd socks.
  p.rect(98, 58, 2, 33, ink).rect(166, 58, 2, 33, ink).rect(94, 58, 10, 1, ink).rect(162, 58, 10, 1, ink);
  p.curve([[99, 60], [132, 64], [167, 60]], ink);
  part(p, (l) => l.poly([[103, 61], [122, 63], [124, 84], [104, 82]], white).poly([[118, 63], [122, 63], [124, 84], [119, 83]], coral[5]).line([[109, 64], [110, 81]], amber[5]), ink);
  part(p, (l) => l.poly([[127, 64], [141, 64], [146, 70], [142, 73], [141, 81], [128, 81], [127, 73], [123, 70]], coral[4]).rect(138, 71, 3, 10, coral[2]).rect(132, 64, 4, 2, ink), ink);
  part(p, (l) => l.rect(148, 63, 9, 4, navy[4]).rect(148, 66, 4, 15, navy[4]).rect(153, 66, 4, 15, navy[3]), ink);
  part(p, (l) => l.rect(160, 62, 3, 6, amber[4]).rect(160, 67, 5, 3, amber[4]), ink);
  // The cat on the warm chimney.
  part(p, (l) => l.rect(170, 78, 11, 14, wood[3]).rect(168, 76, 15, 3, wood[5]), ink);
  p.stamp(170, 61, `
.i...i.....
gii.ii.....
giiiii.....
gigigi.....
giiiii.....
.iiii......
.giiii.....
giiiiii....
giiiiiii...
giiiiiii...
giigiiiii..
giigiiiii..
giigiiiiiii
.iiiiiiiiii
.........ii
.........ii
.........ii
..........i`, { i: ink, g: amber[4] });

  // Supper on the roof on the right, under a string of lamps.
  part(p, (l) => l.rect(236, 40, 28, 33, plum[3]).rect(233, 37, 30, 4, plum[4]).rect(233, 37, 30, 1, amber[4]).rect(236, 41, 1, 32, amber[3]), ink);
  part(p, (l) => l.rect(243, 49, 12, 24, pale).rect(243, 49, 12, 2, white).rect(252, 61, 2, 2, ink), ink);
  p.rect(187, 38, 2, 35, ink);
  const rope = smooth([[188, 40], [211, 48], [234, 39]], false, 10); p.line(rope, ink);
  for (const i of [2, 5, 8, 11, 14, 17]) p.rect(Math.round(rope[i][0]), Math.round(rope[i][1]) + 1, 2, 3, white);
  part(p, (l) => l.rect(203, 60, 19, 2, white).rect(203, 62, 19, 2, coral[4]).rect(211, 64, 2, 9, wood[2]).rect(206, 57, 5, 2, amber[4]).rect(215, 54, 2, 5, leaf[4]).rect(215, 53, 2, 1, amber[3]), ink);
  for (const [x, c, s] of [[196, coral, 1], [225, leaf, -1]]) {
    part(p, (l) => { l.rect(x - (s > 0 ? 3 : -4), 57, 2, 16, wood[3]).rect(x - 1, 66, 7, 2, wood[3]).rect(x, 55, 5, 11, c[4]).rect(s > 0 ? x : x + 3, 55, 2, 11, c[s > 0 ? 3 : 5]).rect(s > 0 ? x + 3 : x - 3, 57, 5, 2, skin).rect(s > 0 ? x + 2 : x - 2, 65, 5, 3, navy[4]).rect(s > 0 ? x + 5 : x - 2, 67, 2, 6, navy[4]).rect(x, 48, 5, 6, skin).rect(x, 47, 5, 3, ink).rect(s > 0 ? x : x + 4, 48, 1, 5, ink); }, ink);
    p.dot(x + (s > 0 ? 4 : 0), 51, ink);
  }
  for (const [x, c] of [[190, coral[5]], [229, amber[5]]]) { part(p, (l) => l.rect(x - (x > 200 ? -2 : 3), 68, 6, 5, wood[4]), ink); const u = x > 200 ? x + 5 : x; part(p, (l) => l.oval(u, 64, 3, 3, leaf[3]).dots([[u - 1, 63], [u + 1, 65], [u + 1, 62]], c), ink); }
  // Aerials.
  p.rect(86, 60, 1, 18, ink).rect(82, 61, 9, 1, ink).rect(83, 64, 7, 1, ink).rect(247, 22, 1, 15, ink).rect(242, 23, 11, 1, ink).rect(243, 26, 9, 1, ink).rect(244, 29, 7, 1, ink);
  return p;
};
