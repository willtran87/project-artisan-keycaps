// Our own: a darkroom late in the evening, greys all over but for one red lamp.
import { Pic, mix } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A darkroom with an enlarger, trays, prints drying on a line, and a photographer under a red lamp.';

const g = ['#0a0a0a', '#1b1b1c', '#262727', '#2f3030', '#434444', '#5c5c5c', '#747474', '#8c8c8c', '#ababab', '#cfcfcd', '#ecebe7'], red = ['#3a1f1d', '#5a2925', '#8c3a32', '#d2574a', '#f3a08e'];

/** The pictures on the line. Each is drawn in a frame of 22 x 17 from its top left corner. */
const SHOTS = [
  (l, x, y) => l.rect(x, y, 22, 17, g[8]).oval(x + 16, y + 4, 2, 2, g[10]).poly([[x, y + 17], [x + 9, y + 4], [x + 19, y + 17]], g[4]).poly([[x + 6, y + 8], [x + 9, y + 4], [x + 12, y + 8], [x + 9, y + 10]], g[10]).poly([[x + 11, y + 17], [x + 18, y + 9], [x + 22, y + 13], [x + 22, y + 17]], g[2]),
  (l, x, y) => l.rect(x, y, 22, 17, g[5]).rect(x, y + 13, 22, 4, g[7]).oval(x + 11, y + 9, 6, 5, g[1]).poly([[x + 5, y + 8], [x + 5, y + 1], [x + 10, y + 5]], g[1]).poly([[x + 17, y + 8], [x + 17, y + 1], [x + 12, y + 5]], g[1]).rect(x + 7, y + 8, 2, 2, g[10]).rect(x + 13, y + 8, 2, 2, g[10]).rect(x + 10, y + 11, 2, 1, g[7]),
  (l, x, y) => l.rect(x, y, 22, 17, g[9]).rect(x, y + 12, 22, 5, g[5]).poly([[x + 11, y + 1], [x + 11, y + 10], [x + 4, y + 10]], g[3]).poly([[x + 13, y + 3], [x + 13, y + 10], [x + 18, y + 10]], g[6]).poly([[x + 3, y + 11], [x + 19, y + 11], [x + 16, y + 14], [x + 6, y + 14]], g[1]).rect(x + 2, y + 15, 7, 1, g[8]),
  (l, x, y) => l.rect(x, y, 22, 17, g[2]).poly([[x + 6, y + 3], [x + 16, y + 3], [x + 19, y + 14], [x + 3, y + 14]], g[6]).rect(x + 6, y + 3, 10, 6, g[9]).rect(x + 7, y + 4, 8, 4, g[8]),
  (l, x, y) => l.rect(x, y, 22, 17, g[7]).rect(x, y + 14, 22, 3, g[3]).ring(x + 6, y + 11, 4, 4, g[1]).ring(x + 16, y + 11, 4, 4, g[1]).line([[x + 6, y + 11], [x + 9, y + 5], [x + 15, y + 5], [x + 16, y + 11]], g[1]).line([[x + 9, y + 5], [x + 11, y + 11], [x + 15, y + 5]], g[1]).rect(x + 7, y + 3, 4, 1, g[1]).line([[x + 15, y + 5], [x + 14, y + 2], [x + 17, y + 2]], g[1]),
];

export default (w, h) => {
  const p = new Pic(w, h, g[2]);
  // The red lamp hangs over the trays and does what it can.
  const lx = 176, ly = 14;
  p.all((x, y) => { const d = Math.hypot(x - lx, (y - ly) * 1.25) + ((x + y) % 2 ? 2 : -2); return d < 26 ? red[1] : d < 48 ? red[0] : d < 84 ? g[3] : d < 150 ? g[2] : g[1]; });
  // Planks of the wall.
  for (let y = 19; y < 78; y += 19) p.rect(0, y, w, 1, (x) => mix(p.get(x, y), g[0], 0.45));

  // A shelf on the left with bottles, a clock, and a box of paper.
  part(p, (l) => l.rect(66, 58, 42, 2, g[6]), g[0]);
  for (const [x, n, c] of [[69, 13, g[4]], [77, 10, g[7]], [85, 14, g[5]]]) part(p, (l) => l.rect(x, 58 - n, 6, n, c).rect(x, 58 - n, 1, n, mix(c, g[10], 0.4)).rect(x + 2, 55 - n, 2, 3, g[8]).rect(x + 1, 61 - n - 1 + 3, 4, 4, g[9]), g[0]);
  part(p, (l) => l.rect(94, 53, 13, 5, g[3]).rect(94, 53, 13, 1, g[6]).rect(97, 55, 6, 1, g[8]), g[0]);

  // The worktop.
  p.rect(0, 80, w, 4, g[7]).rect(0, 80, w, 1, g[9]).rect(0, 84, w, 1, g[0]).rect(0, 85, w, h, g[3]);
  for (let x = 4; x < w; x += 42) part(p, (l) => l.rect(x, 89, 36, 30, g[4]).rect(x, 89, 36, 1, g[5]).rect(x + 14, 94, 8, 2, g[8]), g[1]);

  // One cupboard has no doors: cameras that were too good to sell, and film in tins.
  part(p, (l) => l.rect(88, 89, 78, 30, g[1]).rect(88, 89, 78, 1, g[5]).rect(88, 105, 78, 2, g[5]).rect(126, 90, 2, 28, g[5]), g[0]);
  const camera = (x, y, c, n) => part(p, (l) => l.rect(x, y, n, 9, c).rect(x, y, n, 3, g[8]).rect(x + 3, y - 2, 5, 2, g[7]).rect(x + n - 5, y - 1, 3, 1, g[9]).oval(x + n / 2, y + 5, 3.4, 3.4, g[9]).oval(x + n / 2, y + 5, 2, 2, g[1]).dot(x + n / 2 - 1, y + 4, g[10]), g[0]);
  camera(92, 95, g[4], 18); camera(131, 95, g[5], 16); camera(94, 111, g[6], 15);
  part(p, (l) => l.rect(114, 94, 9, 11, g[6]).rect(114, 94, 9, 2, g[8]).rect(115, 99, 7, 2, red[2]), g[0]);
  for (const [x, y] of [[151, 101], [151, 97], [159, 101], [115, 115], [133, 115], [133, 111], [142, 115]]) part(p, (l) => l.rect(x, y, 7, 4, g[7]).rect(x, y, 7, 1, g[9]).rect(x + 6, y, 1, 4, g[5]), g[0]);
  // The cat has the stool.
  part(p, (l) => l.line([[21, 101], [16, 118]], g[6], 2).line([[45, 101], [50, 118]], g[5], 2).rect(17, 99, 32, 3, g[7]).rect(17, 99, 32, 1, g[9]), g[0]);
  part(p, (l) => l.blob([[20, 97], [23, 91], [33, 88], [43, 91], [47, 98], [38, 99], [24, 99]], g[1]).poly([[19, 94], [19, 87], [23, 90]], g[1]).poly([[25, 90], [29, 87], [29, 94]], g[1]).oval(24, 94, 5, 4.4, g[1]).line([[46, 97], [51, 100], [51, 107]], g[1], 2), g[7]);
  p.rect(21, 94, 2, 1, g[8]).rect(26, 94, 2, 1, g[8]).dot(24, 96, red[4]);

  // The enlarger, with a cone of light on the paper under it.
  p.poly([[26, 46], [38, 46], [52, 76], [12, 76]], (x, y) => (Math.abs(x - 32) < 3 + (y - 46) * 0.36 ? g[8] : (x + y) % 2 ? g[6] : g[5]));
  part(p, (l) => l.rect(4, 77, 56, 4, g[5]).rect(4, 77, 56, 1, g[8]), g[0]);
  p.rect(17, 75, 30, 2, g[10]).rect(24, 75, 10, 1, g[4]).rect(38, 75, 5, 1, g[6]);
  part(p, (l) => l.rect(53, 6, 4, 71, g[6]).rect(53, 6, 1, 71, g[8]), g[0]);
  part(p, (l) => l.rect(38, 27, 22, 6, g[4]).rect(38, 27, 22, 1, g[6]).oval(60, 30, 3, 3, g[7]), g[0]);
  part(p, (l) => { l.blob([[21, 24], [22, 10], [28, 5], [36, 5], [42, 10], [43, 24]], (x) => (x < 26 ? g[8] : x < 37 ? g[6] : g[4])).rect(19, 23, 26, 4, g[7]).rect(19, 23, 26, 1, g[9]); for (let i = 0; i < 5; i++) l.rect(21 + i, 27 + i * 3, 22 - i * 2, 3, i % 2 ? g[2] : g[4]); l.rect(26, 42, 12, 4, g[7]).rect(28, 46, 8, 1, g[10]); }, g[0]);

  // Three trays, and the tongs.
  for (const [x, c] of [[72, g[4]], [116, g[5]], [160, g[4]]]) part(p, (l) => { l.poly([[x + 3, 71], [x + 37, 71], [x + 40, 80], [x, 80]], g[8]).poly([[x + 5, 73], [x + 35, 73], [x + 37, 77], [x + 3, 77]], c).rect(x, 78, 40, 3, g[6]).rect(x, 78, 40, 1, g[10]); l.rect(x + 7, 74, 6, 1, g[8]).rect(x + 26, 75, 5, 1, g[8]); }, g[0]);
  p.poly([[126, 73], [146, 73], [148, 77], [124, 77]], g[9]).poly([[130, 76], [135, 73], [140, 76]], g[5]).rect(143, 74, 2, 1, g[7]);
  part(p, (l) => l.line([[92, 74], [108, 63]], g[9], 1).line([[93, 76], [109, 65]], g[7], 1), g[0]);

  // The line, and what hangs on it.
  const at = (x) => 9 + 9 * Math.sin((x / 260) * Math.PI) - 3;
  p.line(Array.from({ length: 53 }, (_, i) => [i * 5, at(i * 5)]), g[8]);
  SHOTS.forEach((shot, i) => {
    const x = [62, 92, 122, 194, 226][i], y = Math.round(at(x + 13)) + 2 + (i % 2);
    part(p, (l) => { l.rect(x, y, 26, 22, g[10]).rect(x + 25, y, 1, 22, g[8]).rect(x, y + 21, 26, 1, g[8]); shot(l, x + 2, y + 2); }, g[0]);
    for (const c of [x + 4, x + 20]) part(p, (l) => l.rect(c, y - 3, 2, 6, g[7]), g[0]);
  });

  // The lamp.
  p.rect(lx, 0, 1, 10, g[0]);
  part(p, (l) => l.poly([[lx - 3, 8], [lx + 4, 8], [lx + 9, 16], [lx - 8, 16]], (x) => (x < lx - 2 ? g[6] : g[4])).oval(lx, 18, 6, 3.4, red[3]).rect(lx - 3, 17, 4, 1, red[4]), g[0]);

  // The photographer lifts a print out of the last tray to see who blinked.
  part(p, (l) => l.poly([[208, 80], [209, 58], [214, 50], [232, 49], [240, 56], [243, 80]], g[5]).poly([[214, 80], [215, 60], [220, 56], [230, 56], [234, 62], [235, 80]], g[8]).line([[219, 56], [216, 50]], g[8]).line([[231, 56], [234, 50]], g[8]).rect(219, 68, 10, 7, g[6]), g[0]);
  part(p, (l) => l.line([[213, 56], [204, 66], [194, 61]], g[6], [7, 5, 4]).oval(192, 60, 2, 2, g[9]), g[0]);
  part(p, (l) => l.line([[238, 58], [246, 70], [240, 78]], g[5], [7, 6, 4]).oval(238, 78, 3, 2, g[9]), g[0]);
  part(p, (l) => l.rect(219, 45, 8, 6, g[8]).oval(222, 38, 8, 9, g[9]).blob([[214, 36], [215, 28], [222, 25], [231, 28], [234, 38], [230, 47], [227, 40], [225, 33], [218, 33]], g[1]).oval(235, 32, 4, 4, g[1]), g[0]);
  p.rect(216, 38, 1, 2, g[0]).rect(221, 38, 1, 2, g[0]).ring(216, 39, 2.4, 2.4, g[4]).ring(222, 39, 2.4, 2.4, g[4]).rect(217, 44, 3, 1, g[4]).line([[224, 38], [229, 37]], g[4]).rect(230, 29, 3, 1, g[5]);
  part(p, (l) => { l.rect(170, 41, 25, 21, g[10]).rect(194, 41, 1, 21, g[8]).rect(172, 43, 21, 17, g[7]).rect(172, 43, 21, 5, g[9]); for (const [x, c] of [[178, g[1]], [187, g[4]]]) l.oval(x, 57, 4.6, 2.6, c).oval(x, 50, 3.4, 4, g[10]).rect(x - 3, 46, 7, 2, c === g[1] ? g[4] : g[1]).rect(x - 1, 53, 3, 1, g[4]); l.dot(177, 50, g[0]).dot(180, 50, g[0]).line([[185, 50], [186, 50]], g[4]).line([[188, 50], [189, 50]], g[4]).rect(170, 60, 25, 2, g[10]); }, g[0]);
  part(p, (l) => l.rect(191, 56, 5, 4, g[9]), g[0]);
  p.dot(177, 64, g[10]).rect(178, 67, 1, 2, g[10]);
  return p;
};
