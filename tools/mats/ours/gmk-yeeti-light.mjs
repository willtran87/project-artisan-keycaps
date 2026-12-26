// Our own: a yeti on the chairlift. The seat is for two, and in a way there are two on it.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, peak, pine } from '../bits.mjs';

export const shows = 'A big yeti with skis and a mug on a chairlift, and a small skier holding on at the end of the seat.';

const b = ['#042a5c', '#074691', '#2f66a6', '#5085b9', '#69a5d3', '#94c0e0', '#bcd9ea', '#d5e6ef', '#e4eef2', '#ffffff'], ink = '#06264f', red = shades('#e0705a'), sun = '#f6c667', skin = '#f0c4a4';
const { sin, round, PI } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([b[7], b[8], b[8], b[9]], (x, y) => y / 90, { soft: 0.6 }));
  // Mountains, paler the further off.
  const far = [b[6], b[6], b[6], b[7], '#c9e0ec'], near = [b[5], b[5], '#a8cbe4', b[6], b[6]];
  peak(p, 34, 84, 120, 62, far, [b[9], b[7]], { seed: 5, cap: 0.42 });
  peak(p, 228, 88, 150, 74, far, [b[9], b[7]], { seed: 7, cap: 0.4 });
  peak(p, 166, 92, 110, 48, near, [b[9], b[6]], { seed: 9, cap: 0.42 });
  peak(p, 92, 94, 96, 40, near, [b[9], b[6]], { seed: 4, cap: 0.42 });
  // The piste, and the firs beside it.
  const snow = (x) => 92 + 5 * sin(x / 40 + 0.6) - x * 0.03;
  for (let x = 0; x < w; x++) for (let y = round(snow(x)); y < h; y++) p.dot(x, y, y < snow(x) + 1 ? b[6] : y > snow(x) + 15 ? b[8] : b[9]);
  for (const [x, y, n] of [[6, 100, 30], [22, 102, 38], [40, 98, 24], [136, 97, 20], [150, 99, 28], [168, 97, 22], [246, 96, 34], [230, 95, 24]]) pine(p, x, y, n, [b[1], b[2], b[3], b[3], b[4]], { edge: ink, snow: b[9] });
  for (const d of [0, 5]) p.curve([[196 + d, 91], [182 + d, 97], [198 + d, 103], [176 + d, 109], [186 + d, 117]], b[5]);
  for (let i = 0; i < 14; i++) { const x = 4 + ((i * 53) % 250), y = 106 + (i * 5) % 8; p.rect(x, y, 6 + (i % 4) * 2, 1, b[7]); }

  // The cable and its pylon.
  const wire = (x) => 13 - x * 0.03 + 5 * sin((x / 205) * PI);
  part(p, (l) => l.poly([[202, 6], [209, 6], [213, 104], [198, 104]], b[3]).poly([[206, 6], [209, 6], [213, 104], [207, 104]], b[2]).rect(190, 3, 31, 5, b[3]).rect(190, 3, 31, 1, b[5]), ink);
  for (let y = 16; y < 98; y += 12) p.line([[202, y], [210, y + 6]], b[1]);
  for (const x of [193, 199, 212, 218]) part(p, (l) => l.oval(x, 10, 2, 2, b[6]), ink);
  p.line(Array.from({ length: 66 }, (_, i) => [i * 4, i * 4 < 205 ? wire(i * 4) : 7 - (i * 4 - 205) * 0.02]), ink, 1).line(Array.from({ length: 66 }, (_, i) => [i * 4, (i * 4 < 205 ? wire(i * 4) : 7 - (i * 4 - 205) * 0.02) + 1]), b[2], 1);

  // Other chairs: one with nobody, one with two hares who have done this before.
  const chair = (x, y0, y, n) => { part(p, (l) => l.line([[x, y0], [x, y - 14], [x - n, y - 10], [x - n, y + 6]], b[3], 2).line([[x, y - 14], [x + n, y - 10], [x + n, y + 6]], b[3], 2), ink); part(p, (l) => l.rect(x - n, y - 6, n * 2, 5, b[4]).rect(x - n, y - 6, n * 2, 1, b[6]).rect(x - n - 1, y + 4, n * 2 + 3, 4, b[2]).rect(x - n - 1, y + 4, n * 2 + 3, 1, b[4]), ink); };
  chair(170, wire(170), 46, 11);
  const hare = (x, y, c) => part(p, (l) => l.oval(x, y - 6, 4, 6, b[9]).oval(x, y - 14, 4, 4, b[9]).rect(x - 3, y - 25, 2, 8, b[9]).rect(x + 2, y - 25, 2, 8, b[9]).rect(x - 3, y - 11, 7, 2, c).rect(x - 3, y - 1, 3, 4, b[7]).rect(x + 1, y - 1, 3, 4, b[7]).rect(x - 2, y - 15, 1, 2, ink).rect(x + 2, y - 15, 1, 2, ink).dot(x, y - 13, red[4]), ink);
  chair(240, 7, 48, 13); hare(234, 52, red[4]); hare(246, 52, b[2]);

  // The big one. First the chair, which is not happy.
  part(p, (l) => l.line([[92, wire(92)], [92, 22], [57, 30], [54, 78]], b[3], 3).line([[92, 22], [128, 30], [131, 74]], b[3], 3).rect(88, round(wire(92)) - 2, 9, 5, b[2]), ink);
  part(p, (l) => l.poly([[52, 48], [133, 46], [133, 60], [52, 62]], b[4]).line([[52, 48], [133, 46]], b[6]), ink);
  part(p, (l) => l.poly([[49, 80], [136, 72], [138, 78], [50, 87]], b[2]).line([[50, 80], [136, 72]], b[4], 2), ink);
  // Fur: a blob with tufts along its edge.
  const fur = (pts, tone = [b[9], b[7], b[6]], cut = 0) => part(p, (l) => { l.blob(pts, tone[0]); const was = l.layer().put(l); for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i], [u, v] = pts[(i + 1) % pts.length], mx = (x + u) / 2, my = (y + v) / 2; if (v > y || cut) l.poly([[mx - 2, my - 2], [mx + 3, my - 1], [mx + (u > x ? 2 : 3), my + 3]], tone[0]); } l.each((c, x, y) => (!was.has(x + 5, y + 4) ? tone[1] : c)); l.each((c, x, y) => (!was.has(x + 1, y + 2) ? tone[2] : c)); }, ink);
  // Legs, boots and skis.
  const ski = (x, y) => part(p, (l) => l.poly([[x - 20, y - 1], [x + 20, y + 3], [x + 26, y - 1], [x + 28, y + 1], [x + 21, y + 7], [x - 20, y + 2]], red[4]).line([[x - 20, y - 1], [x + 20, y + 3], [x + 26, y - 1]], red[5]), ink);
  ski(107, 101); ski(77, 104);
  for (const [x, y] of [[76, 82], [106, 80]]) { fur([[x - 9, y - 8], [x + 9, y - 8], [x + 9, y + 10], [x + 6, y + 15], [x - 7, y + 15], [x - 10, y + 6]]); part(p, (l) => l.blob([[x - 7, y + 12], [x + 6, y + 12], [x + 12, y + 18], [x + 11, y + 22], [x - 8, y + 22]], b[2]).rect(x - 7, y + 14, 12, 2, b[4]), ink); }
  // Body, scarf, head.
  fur([[64, 50], [74, 40], [92, 37], [110, 40], [119, 50], [122, 66], [116, 80], [92, 84], [66, 81], [61, 66]]);
  for (const [x, y] of [[80, 66], [92, 71], [102, 64], [84, 76], [106, 75], [74, 72]]) p.line([[x, y], [x + 2, y + 2]], b[6]).line([[x + 2, y + 2], [x + 4, y]], b[6]);
  fur([[72, 36], [70, 22], [77, 11], [92, 7], [106, 11], [113, 22], [112, 37], [104, 47], [80, 47]], undefined, 1);
  part(p, (l) => l.blob([[78, 32], [77, 24], [83, 19], [92, 22], [101, 19], [107, 24], [106, 32], [100, 40], [92, 42], [84, 40]], b[4]).each((c, x, y) => (x + y * 0.8 > 128 ? b[3] : c)), ink);
  p.oval(85, 28, 2.4, 3, ink).oval(99, 28, 2.4, 3, ink).rect(84, 26, 1, 1, b[9]).rect(98, 26, 1, 1, b[9]).rect(90, 30, 5, 2, b[1]).curve([[85, 35], [89, 38], [96, 38], [100, 35]], ink).rect(88, 37, 2, 2, b[9]).rect(95, 37, 2, 2, b[9]);
  p.rect(81, 33, 3, 1, red[5]).rect(102, 33, 3, 1, red[5]);
  part(p, (l) => l.blob([[72, 44], [92, 48], [112, 43], [114, 49], [92, 55], [70, 50]], b[1]).blob([[100, 50], [108, 49], [110, 66], [102, 67]], b[1]).rect(102, 60, 8, 2, b[4]).rect(76, 46, 3, 5, b[4]).rect(88, 48, 3, 6, b[4]), ink);
  for (const x of [102, 105, 108]) p.rect(x, 66, 1, 3, ink);
  // One arm along the back of the seat, one with a mug.
  fur([[66, 50], [73, 56], [72, 66], [66, 74], [58, 72], [56, 62]]);
  part(p, (l) => l.rect(48, 56, 13, 14, red[4]).rect(48, 56, 3, 14, red[5]).rect(58, 56, 3, 14, red[3]).rect(48, 56, 13, 2, b[9]).rect(50, 54, 4, 2, b[9]).rect(55, 53, 4, 3, b[8]).rect(51, 62, 7, 1, b[9]), ink);
  part(p, (l) => l.oval(64, 64, 4, 5, b[4]).rect(60, 61, 3, 2, b[4]).rect(59, 65, 4, 2, b[4]), ink);
  for (const x of [51, 57]) p.curve([[x, 50], [x + 2, 46], [x - 1, 42], [x + 1, 37]], b[5]);
  fur([[112, 46], [122, 47], [134, 45], [139, 49], [134, 55], [120, 58], [112, 56]]);

  // The other passenger.
  part(p, (l) => l.line([[129, 72], [138, 73], [140, 82]], b[1], 4).line([[131, 74], [146, 85]], sun, 2).rect(138, 81, 5, 3, ink), ink);
  part(p, (l) => l.blob([[125, 74], [125, 65], [129, 61], [135, 62], [137, 74]], sun).line([[134, 65], [140, 58]], sun, 3).oval(131, 57, 4, 4, skin).poly([[126, 56], [127, 51], [131, 48], [135, 51], [136, 56]], red[4]).rect(126, 54, 11, 2, b[9]).oval(131, 47, 1.5, 1.5, b[9]), ink);
  p.rect(130, 57, 1, 2, ink).rect(134, 57, 1, 2, ink).rect(131, 60, 2, 1, ink);
  for (let i = 0; i < 46; i++) { const x = hash(i, 1, 2, 6) * w, y = hash(i, 2, 2, 6) * 90; if ([b[7], b[8]].includes(p.get(round(x), round(y)))) p.rect(x, y, 1 + (i % 3 === 0), 1 + (i % 3 === 0), b[9]); }
  return p;
};
