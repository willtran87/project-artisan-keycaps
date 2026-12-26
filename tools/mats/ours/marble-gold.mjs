// Our own: a marble elephant that is half out of its block and already making itself useful.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A white marble elephant, half out of its block, holds a lantern for the sculptor at night.';

const navy = ['#081423', '#0a1c32', '#0d2744', '#153657', '#23496d', '#3b658a'], gold = shades('#d9b66e'), pale = '#e5c98a', ink = '#0b0b0d', coal = ['#0b0b0d', '#15161b', '#20222a', '#30333d'], stone = ['#6f6f78', '#9a9894', '#c4beb0', '#ded8c9', '#f4efe2', '#fffdf6'], skin = '#c98f6b';

/** A vein: a gold line with a thinner one that leaves it. Only where `on` has something. */
function vein(p, on, points, c, wide = 1) { const l = p.layer().line(smooth(points), c, wide); p.put(l, 0, 0, { only: (x, y) => on.has(x, y) && p.get(x, y) !== ink }); }

export default (w, h) => {
  const p = new Pic(w, h, bands([navy[0], navy[1], navy[2], navy[2], navy[3]], (x, y) => y / 86, { soft: 0.6 }));
  stars(p, 60, [stone[2], pale, navy[5]], 6, (x, y) => y < 52);
  p.oval(28, 20, 11, 11, (x, y) => (Math.hypot(x - 33.4, y - 16.6) > 10.4 ? pale : null));
  // The quarry behind, cut into steps, with a crane on top.
  for (const [pts, c, e] of [[[[0, 50], [30, 50], [30, 58], [62, 58], [62, 66], [108, 66], [108, 74], [260, 74], [260, 90], [0, 90]], navy[3], navy[4]], [[[0, 66], [18, 66], [18, 74], [52, 74], [52, 82], [260, 82], [260, 92], [0, 92]], navy[2], navy[4]]]) { const l = p.layer().poly(pts, c); l.each((v, x, y) => (!l.has(x, y - 1) ? e : (x + Math.floor(y / 8) * 7) % 23 === 0 ? navy[1] : v)); p.put(l); }
  p.line([[56, 58], [56, 24]], navy[4], 2).line([[40, 32], [92, 22]], navy[4]).line([[56, 24], [92, 22]], navy[5]).line([[88, 23], [88, 34]], navy[5]).rect(85, 34, 7, 5, navy[5]);
  // The lantern lights up the air round it.
  const lx = 64, ly = 47;
  p.each((c, x, y) => { const d = Math.hypot(x - lx, y - ly) + ((x + y) % 2 ? 1.5 : -1.5); return d < 15 ? '#6e6350' : d < 25 ? '#3d4754' : d < 37 ? navy[3] === c ? navy[4] : navy[3] : c; });

  // The yard: slabs of black marble with gold in them.
  p.rect(0, 90, w, h, coal[1]).rect(0, 90, w, 1, coal[3]);
  const yard = p.layer().rect(0, 91, w, h, ink === coal[0] ? coal[1] : coal[1]);
  for (const [a, b] of [[20, -26], [74, 48], [128, 122], [182, 196], [236, 270]]) p.line([[a, 91], [b, 115]], coal[3]);
  p.line([[0, 101], [260, 101]], coal[3]);
  for (const v of [[[0, 96], [14, 98], [26, 95], [44, 99], [60, 96]], [[50, 112], [66, 108], [78, 111], [92, 107]], [[170, 113], [186, 108], [204, 112], [226, 108], [262, 112]], [[200, 97], [222, 94], [240, 98], [262, 95]], [[204, 112], [210, 116]], [[26, 95], [32, 92]]]) vein(p, yard, v, gold[2]);
  p.poly([[52, 104], [84, 104], [110, 112], [40, 112]], (x, y) => ((x + y) % 2 ? coal[3] : null));

  // A black block on the left with a mouse on it, finished last week.
  p.oval(28, 110, 30, 3, coal[0]);
  const block = part(p, (l) => l.poly([[4, 70], [10, 66], [48, 66], [48, 104], [42, 109], [4, 109]], coal[1]).poly([[4, 70], [10, 66], [48, 66], [42, 70]], coal[3]).poly([[42, 70], [48, 66], [48, 104], [42, 109]], coal[2]), navy[5]);
  for (const v of [[[4, 80], [14, 84], [22, 79], [32, 88], [42, 86], [48, 80]], [[22, 79], [20, 72], [26, 66]], [[32, 88], [30, 98], [36, 109]], [[4, 98], [12, 95], [18, 101], [30, 98]]]) vein(p, block, v, pale);
  part(p, (l) => l.line([[36, 63], [43, 64], [47, 59], [44, 54]], stone[2]).blob([[13, 63], [18, 54], [28, 51], [37, 57], [38, 65], [15, 65]], (x, y) => (x + y > 94 ? stone[2] : stone[4])).oval(20, 51, 3, 3, stone[4]).oval(26, 50, 3, 3, stone[3]), ink);
  p.rect(18, 58, 2, 2, ink).dot(12, 63, gold[3]).line([[27, 65], [30, 61], [35, 62]], stone[1]).oval(20, 51, 1, 1, stone[2]);

  // The big block, rough on the outside.
  p.oval(198, 107, 54, 4, coal[0]);
  const rough = part(p, (l) => l.poly([[164, 15], [184, 11], [212, 14], [238, 9], [246, 34], [243, 62], [248, 88], [244, 107], [158, 107], [156, 60], [160, 40]], (x, y) => (x > 226 + 3 * Math.sin(y / 6) ? stone[1] : y > 88 + 3 * Math.sin(x / 7) ? stone[2] : stone[3])).poly([[164, 15], [184, 11], [212, 14], [238, 9], [236, 17], [210, 21], [186, 18], [166, 22]], stone[5]), ink);
  for (let i = 0; i < 38; i++) { const x = 178 + Math.floor(hash(i, 1, 6, 6) * 46), y = 28 + Math.floor(hash(i, 2, 6, 6) * 72); p.line([[x, y], [x + 3, y + 4]], i % 3 ? stone[1] : stone[5]); }
  for (const v of [[[244, 30], [228, 38], [218, 34], [204, 46], [190, 44], [178, 56]], [[218, 34], [212, 22], [216, 12]], [[204, 46], [208, 62], [200, 74], [206, 90], [198, 107]], [[208, 62], [226, 68], [246, 64]], [[206, 90], [222, 96], [244, 92]]]) vein(p, rough, v, v.length > 5 ? gold[3] : pale, v.length > 5 ? 2 : 1);

  // The elephant. The far leg first, then the body, the near leg, the head and the ear.
  const tone = (x, y, edge) => (edge > 0.7 ? stone[2] : stone[4]);
  part(p, (l) => l.poly([[126, 62], [144, 62], [142, 104], [124, 104], [125, 90]], (x, y) => (x > 136 ? stone[1] : stone[2])), ink);
  const body = part(p, (l) => l.blob([[188, 24], [168, 19], [148, 20], [136, 30], [132, 52], [136, 74], [152, 82], [178, 84], [194, 74], [186, 58], [194, 42]], (x, y) => (y > 72 + 4 * Math.sin(x / 9) ? stone[2] : y > 60 + 4 * Math.sin(x / 8) ? stone[3] : y < 26 ? stone[5] : stone[4])), null);
  p.line(smooth([[166, 19], [148, 20], [136, 30]]), ink).line(smooth([[136, 74], [148, 82], [158, 83]]), ink);
  const leg = part(p, (l) => l.poly([[146, 64], [170, 64], [168, 92], [170, 106], [146, 106], [147, 92]], (x, y) => (x > 163 ? stone[2] : x < 151 ? stone[5] : stone[4])), ink);
  p.rect(147, 62, 23, 6, (x, y) => (x > 163 ? stone[2] : stone[3]));
  for (const x of [148, 154, 160]) p.rect(x, 102, 4, 4, stone[2]).rect(x, 102, 4, 1, ink); for (const x of [126, 132]) p.rect(x, 100, 4, 4, stone[1]).rect(x, 100, 4, 1, ink);
  const head = part(p, (l) => {
    l.curve([[116, 40], [108, 58], [96, 68], [84, 62], [78, 46], [66, 34]], stone[4], [22, 17, 13, 11, 8, 5]);
    l.blob([[148, 32], [140, 19], [126, 14], [113, 20], [107, 34], [109, 50], [118, 60], [134, 60], [146, 48]], stone[4]);
    l.each((c, x, y) => (y > 52 && x > 112 ? stone[2] : !l.has(x + 2, y + 3) && x < 116 ? stone[2] : !l.has(x - 1, y - 2) ? stone[5] : c));
  }, ink);
  for (const [x, y, a, b] of [[104, 50, 111, 55], [99, 55, 105, 62], [92, 59, 95, 66], [84, 53, 90, 54], [80, 46, 86, 44], [75, 40, 80, 37]]) p.line([[x, y], [a, b]], stone[2]);
  part(p, (l) => l.curve([[118, 52], [110, 61], [100, 62], [93, 56]], pale, [6, 4, 2]).curve([[118, 51], [110, 59], [101, 60]], gold[6]), ink);
  const ear = part(p, (l) => l.blob([[134, 24], [148, 24], [160, 36], [160, 54], [150, 70], [142, 62], [134, 50], [131, 36]], (x, y) => (x + y < 172 ? stone[4] : x > 154 || y > 60 ? stone[2] : stone[3])), ink);
  p.curve([[138, 29], [148, 30], [155, 40], [153, 54]], stone[1]).curve([[140, 48], [146, 56], [149, 64]], stone[1]);
  p.rect(119, 34, 3, 3, ink).dot(119, 34, stone[5]).line([[116, 31], [120, 29], [124, 31]], stone[1]).line([[117, 39], [122, 40]], stone[1]);
  for (const [on, v] of [[body, [[178, 56], [170, 50], [172, 36], [162, 26], [160, 18]]], [body, [[190, 44], [178, 46], [171, 42]]], [ear, [[160, 48], [150, 44], [144, 36], [134, 34]]], [ear, [[150, 44], [146, 54]]], [head, [[134, 14], [130, 24], [124, 24], [112, 27]]], [leg, [[170, 80], [160, 84], [156, 94], [147, 97]]]]) vein(p, on, v, pale);

  // The lantern on the end of the trunk.
  p.line([[64, 32], [64, 39]], ink);
  part(p, (l) => l.rect(60, 39, 9, 2, gold[2]).rect(59, 41, 11, 12, gold[6]).rect(61, 43, 7, 9, '#fff6d8').rect(59, 53, 11, 2, gold[2]).rect(59, 41, 1, 12, gold[3]).rect(69, 41, 1, 12, gold[3]).blob([[62, 51], [64, 44], [67, 51]], gold[4]), ink);

  // The sculptor, on both knees, busy with a toe.
  part(p, (l) => l.poly([[82, 101], [102, 98], [106, 104], [106, 109], [80, 109], [78, 104]], navy[3]).rect(76, 104, 7, 5, coal[3]).poly([[87, 86], [100, 86], [104, 103], [86, 103]], navy[4]).poly([[95, 88], [100, 88], [106, 106], [95, 106]], gold[4]).rect(98, 96, 5, 1, gold[2]), ink);
  part(p, (l) => l.oval(97, 81, 5, 5, skin).rect(92, 74, 9, 4, stone[4]).rect(91, 77, 11, 1, stone[2]).rect(91, 79, 3, 4, coal[3]).dot(102, 82, skin), ink); p.dot(99, 81, ink).rect(98, 84, 3, 2, coal[3]);
  part(p, (l) => l.line([[98, 90], [106, 95], [113, 95]], navy[5], [5, 4, 3]).oval(114, 95, 2, 2, skin).line([[116, 95], [122, 98]], stone[1], 2), ink);
  part(p, (l) => l.line([[90, 89], [82, 93], [76, 88]], navy[5], [5, 4, 3]).line([[76, 88], [76, 79]], gold[1], 2).rect(70, 75, 12, 5, stone[1]).rect(70, 75, 12, 1, stone[3]).oval(76, 87, 2, 2, skin), ink);
  // Chips on the ground, and a ladder nobody has put away.
  for (const [x, y, n] of [[108, 107, 4], [116, 109, 3], [128, 110, 5], [138, 108, 3], [178, 111, 5], [102, 112, 3], [148, 111, 4], [190, 110, 3]]) part(p, (l) => l.poly([[x, y + 2], [x + n * 0.4, y - n * 0.5], [x + n, y], [x + n, y + 2]], stone[3]), ink);
  part(p, (l) => { l.line([[238, 112], [250, 28]], gold[2], 2).line([[250, 113], [260, 28]], gold[2], 2); for (let i = 0; i < 9; i++) l.line([[240 + i * 1.3, 104 - i * 9], [251 + i * 1.2, 105 - i * 9]], gold[3]); }, ink);
  return p;
};
