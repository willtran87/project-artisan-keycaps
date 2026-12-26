// Our own: the stern bear and the cheerful dog, sharing a hot spring at night.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { glints, part, stars } from '../bits.mjs';

export const shows = 'A stern bear and a happy small dog up to their chests in a hot spring at night, a towel on each head.';

const night = '#151515', fur = shades('#24343f'), tan = shades('#b9826a'), cream = '#d6ccb7', milk = '#efe7d5', ink = '#080b0e', slate = shades('#3a4b55'), glow = '#f0c078', wood = shades('#7d5748');
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

export default (w, h) => {
  const p = new Pic(w, h, bands([night, night, '#171c20', '#1a232a'], (x, y) => y / 66, { soft: 0.6 }));
  stars(p, 46, [cream, milk, slate[4]], 11, (x, y) => y < 34);
  // A thin moon.
  p.oval(98, 22, 11, 11, cream).oval(103, 19, 10, 10, night);
  // The wood behind, one row of points after another.
  for (const [y, c, s] of [[44, '#1b252c', 1], [54, '#12191e', 2]]) for (let x = -4; x < w + 6; x += 9) { const top = y - 12 - hash(x, s, 3, 3) * 16; p.poly([[x, top], [x + 8, 72], [x - 8, 72]], c); }

  // A bamboo fence, tied twice.
  for (let x = 0; x < w; x += 7) { const top = 52 + (x % 3); p.rect(x, top, 6, 26, fur[4]).rect(x, top, 2, 26, slate[4]).rect(x + 5, top, 2, 26, ink).rect(x, top, 6, 1, slate[5]).rect(x, 66 + (x % 5), 6, 1, fur[1]); }
  for (const y of [57, 70]) { p.rect(0, y, w, 3, tan[1]).rect(0, y, w, 1, tan[2]); for (let x = 3; x < w; x += 14) p.rect(x, y - 1, 2, 5, ink); }

  // The water: dark, with the lamp and the steam in it.
  p.rect(0, 80, w, 40, bands([slate[3], fur[4], slate[2], fur[3]], (x, y) => (y - 80) / 35, { soft: 0.7 }));
  glints(p, 84, 113, [slate[4], slate[5], fur[2]], 6, { n: 70 });

  // Stones round the far edge.
  const stone = (x, y, a, b, k = 0) => part(p, (l) => { l.blob([[x - a, y + b * 0.5], [x - a * 0.8, y - b * 0.5], [x - a * 0.2, y - b], [x + a * 0.6, y - b * 0.7], [x + a, y + b * 0.2], [x + a * 0.8, y + b], [x - a * 0.7, y + b]], slate[2 + k]); on(l, (t) => t.blob([[x - a, y], [x - a * 0.7, y - b], [x + a * 0.3, y - b * 1.1], [x + a * 0.2, y - b * 0.4], [x - a * 0.5, y - b * 0.1]], slate[4 + k]).blob([[x - a, y + b], [x, y + b * 0.5], [x + a, y], [x + a, y + b * 1.3], [x - a, y + b * 1.3]], fur[2])); }, ink);
  for (const [x, a, b] of [[6, 18, 10], [36, 15, 8], [66, 17, 9], [96, 14, 7], [126, 17, 8], [212, 14, 7], [240, 18, 11], [262, 14, 9]]) stone(x, 80 - b * 0.3, a, b);

  // A stone lamp on the left, the only light there is.
  part(p, (l) => {
    l.rect(24, 58, 9, 18, slate[3]).rect(24, 58, 3, 18, slate[5]).rect(18, 74, 21, 4, slate[3]).rect(18, 74, 21, 1, slate[5]).rect(17, 54, 23, 4, slate[3]).rect(17, 54, 23, 1, slate[5]);
    l.rect(20, 41, 17, 13, slate[2]).rect(23, 43, 11, 10, glow).rect(26, 45, 5, 8, milk).rect(28, 43, 1, 10, slate[1]).rect(23, 47, 11, 1, slate[1]);
    l.poly([[10, 42], [18, 35], [22, 31], [35, 31], [39, 35], [47, 42]], slate[3]).poly([[10, 42], [18, 35], [22, 31], [27, 31], [24, 42]], slate[5]).rect(26, 27, 5, 4, slate[4]);
  }, ink);
  for (const [y, n] of [[86, 14], [88, 10], [90, 16], [93, 8], [96, 12], [99, 6]]) p.rect(28 - n / 2 + (y % 4), y, n, 1, y % 4 ? glow : tan[4]);

  // The bear: shoulders, then the head.
  part(p, (l) => { l.blob([[130, 100], [134, 82], [148, 72], [168, 68], [188, 72], [202, 82], [206, 100]], fur[4]); on(l, (t) => t.blob([[186, 66], [212, 72], [214, 104], [184, 104], [194, 86]], fur[3]).blob([[126, 100], [130, 82], [148, 70], [152, 72], [138, 84], [135, 100]], slate[4])); }, ink);
  part(p, (l) => {
    l.oval(143, 30, 9, 9, fur[4]).oval(193, 30, 9, 9, fur[3]).oval(143, 31, 5, 5, tan[2]).oval(193, 31, 5, 5, tan[1]);
    l.blob([[134, 52], [138, 36], [152, 27], [168, 25], [184, 27], [198, 36], [202, 52], [198, 68], [184, 79], [168, 82], [152, 79], [138, 68]], fur[4]);
    on(l, (t) => t.blob([[190, 28], [212, 36], [210, 74], [178, 86], [192, 68], [195, 50]], fur[3]).blob([[128, 60], [134, 36], [152, 24], [158, 27], [142, 38], [138, 56]], slate[4]));
    // A muzzle that gives nothing away.
    l.blob([[150, 66], [153, 57], [162, 52], [174, 52], [183, 57], [186, 66], [181, 75], [168, 78], [155, 75]], tan[4]);
    on(l, (t) => t.blob([[150, 72], [168, 74], [180, 68], [186, 58], [192, 66], [184, 80], [160, 82]], tan[3]).blob([[153, 62], [158, 55], [166, 53], [168, 55], [158, 60]], tan[5]));
  }, ink);
  part(p, (l) => l.blob([[161, 56], [168, 54], [175, 56], [173, 61], [168, 63], [163, 61]], ink), ink); p.rect(164, 56, 4, 1, slate[5]);
  p.rect(168, 63, 1, 5, ink).line([[159, 71], [163, 69], [168, 68], [173, 69], [177, 71]], ink);
  // Small eyes under heavy brows.
  p.line([[146, 44], [160, 49]], ink, 3).line([[190, 44], [176, 49]], ink, 3);
  for (const x of [153, 180]) p.rect(x, 50, 4, 3, ink).rect(x + 1, 50, 2, 2, cream);

  // Its towel, folded square.
  part(p, (l) => { l.poly([[148, 21], [186, 20], [189, 29], [146, 30]], cream).poly([[148, 21], [186, 20], [186, 23], [148, 24]], milk).poly([[172, 21], [176, 21], [178, 30], [174, 30]], tan[4]).poly([[180, 21], [186, 20], [189, 29], [183, 30]], '#b3a892'); }, ink);

  // The dog: half the size, twice as pleased.
  part(p, (l) => { l.blob([[82, 104], [85, 90], [94, 84], [108, 84], [117, 90], [120, 104]], tan[4]); on(l, (t) => t.blob([[92, 106], [94, 92], [101, 88], [108, 92], [110, 106]], cream).blob([[110, 84], [122, 88], [122, 106], [112, 106]], tan[3])); }, ink);
  part(p, (l) => {
    l.poly([[82, 70], [81, 53], [94, 61]], tan[4]).poly([[108, 61], [121, 53], [120, 70]], tan[3]);
    l.blob([[79, 75], [83, 64], [93, 59], [109, 59], [119, 64], [123, 75], [119, 85], [110, 90], [92, 90], [83, 85]], tan[4]);
    on(l, (t) => t.blob([[74, 80], [84, 77], [93, 78], [101, 72], [109, 78], [118, 77], [128, 80], [120, 94], [82, 94]], cream).rect(118, 60, 8, 16, tan[3]));
    l.poly([[84, 65], [84, 58], [89, 62]], tan[2]).poly([[113, 62], [118, 58], [118, 65]], tan[2]).rect(89, 66, 4, 2, cream).rect(109, 66, 4, 2, cream);
  }, ink);
  for (const x of [88, 109]) p.oval(x + 2, 73, 2.6, 3, ink).rect(x + 1, 71, 2, 2, milk).dot(x + 3, 75, slate[5]);
  p.rect(99, 76, 5, 3, ink).rect(100, 76, 2, 1, slate[5]).rect(101, 79, 1, 2, ink).curve([[95, 80], [98, 83], [101, 81], [104, 83], [107, 80]], ink); part(p, (l) => l.blob([[99, 84], [104, 84], [104, 88], [101, 90], [99, 88]], '#c8655c'), ink);
  part(p, (l) => l.poly([[90, 55], [112, 55], [114, 61], [88, 61]], cream).rect(90, 55, 22, 2, milk).rect(104, 55, 3, 7, tan[3]), ink);

  // The water over their fronts, and the rings round them.
  const top = (x) => 97 + Math.round(1.4 * Math.sin(x / 9));
  for (let x = 74; x < 214; x++) for (let y = top(x); y < h; y++) if (p.get(x, y)) p.dot(x, y, y === top(x) ? slate[5] : (y > 104 ? fur[3] : slate[2]));
  for (const [cx, r] of [[101, 24], [101, 32], [168, 44], [168, 54]]) p.ring(cx, 100, r, r * 0.24, (x, y) => (y > 98 && Math.sin(x / 5 + y) > -0.6 ? slate[4] : null));
  glints(p, 101, 113, [slate[4], tan[2]], 9, { n: 24, x0: 80, x1: 206 });

  // A wooden tub that floats, with a small jug in it.
  p.oval(230, 107, 17, 3, fur[1]);
  part(p, (l) => l.poly([[216, 94], [246, 94], [243, 107], [219, 107]], wood[3]).each((c, x) => ((x - 216) % 6 === 0 ? wood[1] : x < 226 ? wood[4] : c)).rect(216, 98, 31, 2, cream).oval(231, 94, 15, 3, wood[1]).blob([[227, 95], [226, 88], [229, 84], [229, 80], [234, 80], [234, 84], [237, 88], [236, 95]], cream).rect(234, 86, 3, 9, '#b3a892'), ink);
  // Near stones.
  stone(10, 110, 24, 12, 1); stone(46, 114, 18, 8, 1); stone(258, 112, 16, 9, 1);

  // Steam.
  for (const [x, y, s] of [[70, 74, 1], [128, 60, -1], [216, 66, 1], [240, 60, -1], [62, 50, -1]]) p.curve([[x, y], [x + 5 * s, y - 9], [x - 3 * s, y - 18], [x + 4 * s, y - 27]], slate[4], [1, 3, 3, 1]);
  return p;
};
