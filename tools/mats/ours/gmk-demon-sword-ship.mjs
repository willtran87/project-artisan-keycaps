// Our own: a warship head on under a red moon, and a buoy that has seen it all before.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'A battleship coming straight at you under a red moon, and a gull asleep on a bell buoy.';

const night = ['#04101e', '#061a2e', '#0a2240', '#0d2a4a', '#163a60', '#23507c', '#4a7a9e'], ink = '#030a14', steel = shades('#4a4f66'), red = shades('#a8323c'), hot = '#ff6a5c', foam = '#c3d3de';

export default (w, h) => {
  const p = new Pic(w, h, bands([night[1], night[1], night[2], night[3], night[4]], (x, y) => y / 76, { soft: 0.6 }));
  const cx = 176, sea = 74;
  stars(p, 70, ['#5f7f9c', '#c3d3de', '#38587a'], 5, (x, y) => y < 52 && Math.hypot(x - cx, y - 40) > 42);
  // The moon, with thin cloud across it.
  p.oval(cx, 40, 37, 37, (x, y) => (Math.hypot(x - cx + 8, y - 32) < 27 ? red[4] : red[3]));
  for (const [x, y, rx, ry] of [[164, 25, 7, 5], [192, 30, 5, 3], [150, 44, 5, 6], [200, 50, 6, 4], [146, 28, 3, 2]]) p.oval(x, y, rx, ry, red[2]);
  for (const [x, y, n] of [[112, 50, 44], [122, 53, 30], [198, 49, 44], [206, 46, 34], [30, 22, 60], [44, 25, 58], [14, 28, 34], [216, 14, 44], [226, 17, 34]]) p.rect(x, y, n, 2, night[2]).rect(x + 5, y - 1, n - 16, 1, night[2]).rect(x + 3, y + 2, n - 9, 1, night[3]);
  // Two searchlights.
  for (const [a, b] of [[[96, -1], [66, -1]], [[262, 8], [262, 32]]]) p.poly([[cx + (a[0] < cx ? -10 : 10), 33], a, b, [cx + (a[0] < cx ? -10 : 10), 36]], (x, y) => ((x + y) % 2 ? null : mix(p.get(x, y), '#8fb0c4', 0.45)));
  // The coast behind, with a few people still up.
  hills(p, 69, 6, 34, night[0], 6);
  for (const x of [8, 13, 24, 31, 70, 77, 92, 101, 236, 243]) p.rect(x, 71 + (x % 2), 1, 1, '#e8a05a');

  // The sea, in rows of swell that get bigger towards us.
  p.rect(0, sea, w, h, bands([night[3], night[2], night[1]], (x, y) => (y - sea) / 42, { soft: 0.6 }));
  p.rect(0, sea, w, 1, night[5]);
  for (let r = 0; r < 7; r++) { const y0 = sea + 3 + r * r * 0.75 + r * 1.2, long = 12 + r * 5; for (let x = -((r * 17) % long); x < w; x += long) p.curve([[x, y0 + 1.5], [x + long * 0.3, y0 - r * 0.25], [x + long * 0.62, y0 + 1.5]], r % 2 ? night[4] : night[5]); }
  for (let y = sea + 2; y < h; y += 3) { const n = 5 + ((y * 7) % 11); p.rect(cx - n - 14 + ((y * 5) % 9), y, n, 1, red[3]).rect(cx + 14 + ((y * 3) % 7), y + 1, n, 1, red[2]); }

  // Bridge tower, back to front.
  const mir = (l, pts, a, b) => { l.poly(pts.map(([x, y]) => [cx - x, y]), a); l.poly(pts.map(([x, y]) => [cx + x, y]), b); };
  part(p, (l) => {
    l.rect(cx - 1, 1, 2, 16, steel[2]).rect(cx - 9, 5, 18, 1, steel[2]).rect(cx - 13, 9, 26, 1, steel[2]);
    l.rect(cx - 5, 12, 10, 5, steel[3]).rect(cx - 15, 14, 30, 2, steel[3]).rect(cx - 17, 13, 3, 4, steel[2]).rect(cx + 14, 13, 3, 4, steel[2]);
    mir(l, [[0, 17], [6, 17], [8, 27], [12, 28], [12, 32], [9, 33], [11, 47], [0, 47]], steel[4], steel[2]);
    l.rect(cx - 12, 28, 24, 2, steel[5]).rect(cx - 6, 17, 12, 1, steel[5]).rect(cx - 9, 36, 18, 1, steel[1]);
    l.rect(cx - 14, 31, 5, 6, steel[4]).rect(cx + 9, 31, 5, 6, steel[3]);
  }, ink);
  p.rect(cx - 5, 20, 10, 2, hot).rect(cx - 7, 25, 3, 1, hot).rect(cx + 4, 25, 3, 1, hot).rect(cx - 9, 31, 18, 1, ink).rect(cx - 13, 33, 3, 3, foam).rect(cx + 10, 33, 3, 3, foam).rect(cx - 1, 0, 2, 2, hot);
  // Two turrets, one looking over the other.
  for (const [y, k] of [[36, 12], [43, 17]]) {
    part(p, (l) => { mir(l, [[0, y], [k - 3, y], [k, y + 4], [k, y + 9], [0, y + 9]], steel[4], steel[2]); l.rect(cx - k + 3, y, k * 2 - 6, 1, steel[5]); }, ink);
    for (const x of [-k * 0.55, 0, k * 0.55]) part(p, (l) => l.oval(cx + x - 0.5, y + 4.5, 2, 2, steel[5]).rect(Math.round(cx + x) - 1, y + 4, 2, 2, ink), ink);
  }
  // The hull, with its sharp stem, the anchors and the wave it pushes.
  part(p, (l) => {
    mir(l, [[0, 48], [9, 50], [24, 55], [30, 56], [27, 68], [20, 80], [15, 93], [0, 97]], steel[3], steel[1]);
    l.poly([[cx, 48], [cx - 9, 50], [cx - 30, 56], [cx - 29, 59], [cx - 8, 54], [cx, 52]], steel[5]).poly([[cx, 48], [cx + 9, 50], [cx + 30, 56], [cx + 29, 59], [cx + 8, 54], [cx, 52]], steel[3]);
    l.poly([[cx - 21, 82], [cx, 86], [cx, 98], [cx - 18, 94]], red[2]).poly([[cx + 21, 82], [cx, 86], [cx, 98], [cx + 18, 94]], red[1]);
    l.poly([[cx - 2, 50], [cx + 1, 50], [cx + 1, 97], [cx - 1, 97]], steel[5]);
  }, ink);
  for (const s of [-1, 1]) p.rect(cx + s * 14 - 2, 62, 4, 3, ink).rect(cx + s * 14 - (s > 0 ? 1 : 0), 64, 1, 6, steel[6]).curve([[cx + s * 14 - 4, 68], [cx + s * 14, 72], [cx + s * 14 + 4, 68]], steel[6]);
  part(p, (l) => { for (const s of [-1, 1]) l.blob([[cx + s, 90], [cx + s * 10, 86], [cx + s * 22, 85], [cx + s * 34, 92], [cx + s * 46, 101], [cx + s * 30, 99], [cx + s * 14, 101], [cx + s, 104]], s < 0 ? foam : '#8fa9bd'); }, night[1]);
  for (const s of [-1, 1]) p.curve([[cx + s * 5, 95], [cx + s * 16, 91], [cx + s * 26, 95], [cx + s * 36, 98]], s < 0 ? '#8fa9bd' : '#5d7f9a').curve([[cx + s * 24, 106], [cx + s * 44, 107], [cx + s * 64, 112]], '#8fa9bd').curve([[cx + s * 12, 109], [cx + s * 30, 112], [cx + s * 44, 116]], '#5d7f9a');

  // The buoy, leaning, with its lamp, its bell and its lodger.
  const t = (x, y) => [50 + x + y / 6, 97 + y - x / 6], P = (l, pts, c) => l.poly(pts.map(([x, y]) => t(x, y)), c);
  p.oval(52, 104, 34, 4, night[0]);
  part(p, (l) => {
    l.line([t(-15, -6), t(-6, -46)], steel[5], 3).line([t(15, -6), t(6, -46)], steel[3], 3).line([t(-12, -20), t(12, -20)], steel[4], 2);
    P(l, [[-10, -50], [10, -50], [8, -44], [-8, -44]], steel[4]); P(l, [[-10, -50], [10, -50], [10, -48], [-10, -48]], steel[5]);
    l.line([t(0, -43), t(0, -39)], steel[5], 2); P(l, [[-3, -39], [3, -39], [5, -32], [8, -27], [-8, -27], [-5, -32]], '#c98a4b'); P(l, [[1, -39], [3, -39], [5, -32], [8, -27], [2, -27]], '#8d5a34'); l.oval(...t(0, -25), 1.5, 1.5, steel[6]);
  }, ink);
  part(p, (l) => l.blob([[35, 48], [35, 39], [41, 35], [47, 38], [48, 46]], (x, y) => (x < 40 && y < 44 ? '#ffd0b0' : hot)).rect(39, 32, 4, 2, steel[4]), ink);
  p.rect(41, 36, 1, 11, red[2]);
  for (const [a, b] of [[[30, 40], [25, 39]], [[31, 34], [27, 31]], [[36, 29], [34, 25]], [[46, 29], [48, 25]], [[52, 34], [56, 31]], [[53, 40], [58, 39]]]) p.line([a, b], red[4]);
  part(p, (l) => { P(l, [[-26, -8], [26, -8], [22, 7], [-22, 7]], red[4]); P(l, [[6, -8], [26, -8], [22, 7], [6, 7]], red[3]); P(l, [[-26, -8], [26, -8], [26, -5], [-26, -5]], red[5]); P(l, [[-24, -1], [24, -1], [23, 2], [-23, 2]], foam); }, ink);
  for (const [x, y, n] of [[20, 106, 14], [38, 109, 24], [66, 103, 14], [14, 111, 12], [72, 107, 12]]) p.rect(x, y, n, 1, foam);
  p.stamp(58, 78, `
....iiii.........
..iiwwwwii.......
..iwwwwwwwiiii...
.iwwiiwwwwsssgii.
.iwwwoowwsssssggi
.iwwwwwwwwssssgi.
..iiwwwwwwwwwii..
....iiioiioii....
......oooo.......`, { i: ink, w: foam, s: '#8fa9bd', g: steel[2], o: '#e8a05a' });
  return p;
};
