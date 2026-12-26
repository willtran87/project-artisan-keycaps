// Our own: a detective, late, and the only clue in the case.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A detective in a dark office at night, studying a single red keycap under a magnifying glass.';

const g = ['#0b0b12', '#11111a', '#1d1d27', '#2c2c37', '#44454c', '#6e6f70', '#96978f', '#bfc0b8', '#e2e3dc', '#f7f7f0'], ink = '#07070c', red = ['#6b1420', '#a32230', '#d8404a', '#f08a88'];
const { min, round } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([g[2], g[3], g[3], g[2]], (x, y) => y / 86, { soft: 0.3 }));
  // The wall behind him, with the light of the blind across it.
  for (let i = 0; i < 9; i++) p.poly([[-4, 4 + i * 9], [98 - i * 2, 14 + i * 9], [97 - i * 2, 18 + i * 9], [-4, 8 + i * 9]], i > 0 && i < 8 ? g[5] : g[4]);
  p.rect(0, 74, 112, 8, g[1]).rect(0, 74, 112, 1, g[4]);

  // The window: rain, a town with its lamps on, and a blind let half down.
  part(p, (l) => l.rect(150, 4, 104, 66, g[4]).rect(150, 4, 104, 1, g[6]).rect(150, 4, 1, 66, g[6]), ink);
  const out = p.layer().rect(154, 8, 96, 58, bands([g[2], g[3], g[4], g[5]], (x, y) => (y - 8) / 60, { soft: 0.6 }));
  out.oval(226, 26, 9, 9, g[8]).oval(223, 23, 3, 2, g[7]).oval(229, 29, 2, 2, g[7]);
  for (const [x, y, n] of [[154, 40, 14], [170, 30, 12], [183, 46, 17], [201, 36, 11], [213, 48, 18], [232, 41, 10], [243, 50, 8]]) { out.rect(x, y, n, 40, g[1]).rect(x, y, n, 1, g[4]); for (let j = y + 4; j < 66; j += 4) for (let i = x + 2; i < x + n - 2; i += 3) if (hash(i, j, 5, 5) > 0.62) out.rect(i, j, 1, 2, g[8]); }
  out.poly([[172, 30], [176, 22], [180, 30]], g[1]).rect(176, 17, 1, 6, g[1]).poly([[204, 28], [210, 28], [210, 36], [204, 36]], g[1]).line([[205, 36], [203, 40]], g[1]).poly([[203, 28], [207, 24], [211, 28]], g[1]);
  for (let i = 0; i < 34; i++) { const x = 156 + hash(i, 1, 3, 1) * 94, y = 34 + hash(i, 2, 3, 1) * 26; out.line([[x, y], [x - 2, y + 5]], g[6]); }
  p.put(out).rect(201, 8, 2, 58, g[4]).rect(201, 8, 1, 58, g[6]);
  for (let y = 8; y < 33; y += 5) part(p, (l) => l.rect(153, y, 98, 3, g[7]).rect(153, y, 98, 1, g[9]), g[2]);
  p.line([[164, 8], [164, 36]], g[2]).line([[240, 8], [240, 50]], g[2]).rect(239, 50, 3, 4, g[7]);
  part(p, (l) => l.rect(146, 69, 112, 4, g[5]).rect(146, 69, 112, 1, g[7]), ink);
  // A plant on the sill that nobody waters.
  part(p, (l) => l.poly([[166, 58], [178, 58], [176, 69], [168, 69]], g[5]).rect(165, 57, 14, 2, g[6]), ink);
  p.curve([[171, 57], [169, 48], [162, 46], [160, 54]], ink, 2).curve([[173, 57], [175, 46], [181, 47], [183, 54]], ink, 2).curve([[172, 57], [172, 48], [175, 40]], ink, 2);

  // The lamp's light, before the things that stand in it.
  const lit = (x, y, by) => { const c = g.indexOf(p.get(x, y)); return c < 0 || c > 6 ? null : g[c + by]; }, was = p.layer().put(p);
  p.poly([[119, 45], [140, 37], [176, 86], [70, 86]], (x, y) => ((x + y) % 2 ? lit(x, y, 1) : null)).put(was, 0, 0, { only: (x, y) => y < 40 });
  p.poly([[121, 45], [139, 38], [166, 86], [80, 86]], (x, y) => g[min(9, g.indexOf(was.get(x, y)) + 1)]).poly([[124, 44], [136, 39], [152, 86], [94, 86]], (x, y) => g[min(9, g.indexOf(was.get(x, y)) + 2)]);

  // The desk.
  part(p, (l) => l.rect(60, 86, 206, 6, g[5]).rect(60, 86, 206, 1, g[8]).rect(66, 92, 200, 26, g[3]).rect(66, 92, 200, 2, g[2]).rect(196, 96, 56, 10, g[4]).rect(196, 109, 56, 10, g[4]).rect(220, 100, 8, 2, g[8]).rect(220, 113, 8, 2, g[8]).rect(74, 97, 110, 20, g[2]), ink);
  p.rect(82, 86, 84, 1, g[9]).rect(76, 87, 96, 2, g[7]);

  // The detective: coat, collar, a face with the light from below, and the hat.
  part(p, (l) => l.blob([[4, 118], [6, 84], [16, 66], [34, 58], [52, 62], [62, 74], [68, 92], [68, 118]], g[1]).each((c, x, y) => (x > 52 + (y - 62) * 0.24 ? g[4] : x > 46 + (y - 62) * 0.22 ? g[3] : (y > 72 && x < 11) ? g[2] : c)), ink);
  part(p, (l) => l.poly([[34, 62], [28, 48], [38, 50], [50, 62], [46, 76]], g[3]).poly([[46, 76], [50, 62], [56, 58], [60, 66], [54, 80]], g[4]).line([[29, 49], [38, 51], [49, 62]], g[5]), ink);
  part(p, (l) => l.poly([[48, 66], [54, 64], [55, 76], [51, 78]], g[8]).poly([[51, 65], [54, 65], [54, 78], [51, 74]], red[1]), ink);
  part(p, (l) => l.blob([[36, 34], [58, 34], [60, 40], [65, 45], [61, 48], [61, 53], [55, 59], [46, 58], [38, 50]], g[6]).each((c, x, y) => (x + (y - 40) * 0.5 > 57 ? g[8] : x + (y - 40) * 0.3 > 51 ? g[7] : x < 44 ? g[4] : c)), ink);
  p.rect(37, 42, 4, 5, g[5]).rect(38, 43, 2, 3, g[4]).rect(55, 42, 3, 2, ink).line([[53, 40], [59, 40]], ink).line([[56, 53], [61, 52]], ink).rect(47, 52, 6, 4, g[5]);
  part(p, (l) => l.poly([[24, 38], [30, 33], [60, 31], [72, 36], [70, 39], [48, 37], [34, 41]], g[3]).line([[26, 38], [32, 34], [60, 32], [71, 36]], g[5]).blob([[33, 33], [34, 20], [41, 15], [47, 18], [53, 16], [58, 22], [59, 32], [46, 35]], g[2]).poly([[33, 28], [59, 26], [60, 32], [33, 34]], g[7]).line([[36, 20], [41, 16]], g[5]).line([[46, 19], [49, 25]], g[1]), ink);

  // His arm, the glass, and the clue under it.
  part(p, (l) => l.line([[24, 82], [42, 98], [66, 84]], g[2], [15, 14, 9]).each((c, x, y) => (x > 44 && x + y < 142 ? g[4] : c)).line([[62, 80], [68, 89]], g[5], 3), ink);
  part(p, (l) => l.line([[73, 80], [84, 71]], g[4], 4), ink);
  part(p, (l) => l.blob([[66, 80], [72, 75], [79, 76], [80, 81], [74, 86], [68, 87]], g[7]).line([[74, 76], [78, 80]], g[5]).line([[72, 78], [75, 83]], g[5]), ink);
  part(p, (l) => l.oval(99, 62, 17, 16, g[8]).oval(99, 62, 14, 13, g[4]).oval(99, 63, 13, 11, g[5]), ink);
  part(p, (l) => { l.poly([[92, 54], [106, 54], [110, 71], [88, 71]], red[1]).poly([[92, 63], [106, 63], [110, 71], [88, 71]], red[2]).rect(92, 53, 15, 10, red[3]).rect(94, 55, 11, 7, red[2]); }, ink);
  p.line([[88, 56], [92, 51]], g[9], 2).line([[87, 60], [87, 62]], g[9]);
  part(p, (l) => l.poly([[97, 80], [101, 80], [103, 85], [95, 85]], red[2]).rect(97, 80, 5, 2, red[3]), ink);
  p.line([[104, 84], [110, 82]], g[8]); part(p, (l) => l.poly([[110, 80], [118, 82], [116, 86], [109, 84]], g[8]).line([[112, 82], [115, 83]], g[5]), ink);

  // The lamp, bent over the desk.
  part(p, (l) => l.line([[150, 84], [156, 60], [136, 34]], g[5], 2).oval(156, 60, 2, 2, g[7]).rect(141, 82, 19, 4, g[4]).rect(141, 82, 19, 1, g[6]), ink);
  part(p, (l) => l.poly([[118, 45], [124, 30], [132, 25], [138, 28], [140, 37]], g[4]).poly([[118, 45], [124, 30], [130, 27], [124, 43]], g[6]).line([[119, 46], [141, 38]], g[9], 2), ink);

  // The keyboard with a gap in it, a telephone, a mug and the file.
  part(p, (l) => { l.poly([[172, 78], [226, 78], [232, 86], [168, 86]], g[2]).rect(168, 85, 64, 1, g[4]); for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) if (i || j) l.rect(round(173 + i * 4.4 - j * 1 + i * j * 0.16), 79 + j * 2, 3, 1, (i + j) % 5 ? g[7] : g[5]); }, ink);
  p.rect(172, 78, 4, 2, g[0]);
  part(p, (l) => l.poly([[236, 72], [252, 72], [258, 86], [231, 86]], g[2]).oval(244, 79, 5, 4, g[6]).oval(244, 79, 2, 1.6, g[2]).blob([[230, 68], [233, 63], [244, 64], [255, 63], [259, 68], [254, 71], [250, 68], [239, 68], [234, 71]], g[3]).line([[234, 65], [254, 65]], g[5]), ink);
  return p;
};
