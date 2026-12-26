// Our own: tea and dumplings on a bench in a spring meadow, one portion already on its way.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { glints, hills, part, petals } from '../bits.mjs';

export const shows = 'Dumplings in three colours on sticks, a bowl of green tea, and a sparrow walking off with a portion.';

const { PI, cos, round, sin } = Math;
const moss = shades('#697753'), beige = shades('#e2d7ba'), rose = shades('#cd676a'), sand = shades('#c4b89c'), ink = '#2b2a22', blush = shades('#eab0ac'), white = '#fbf6e8', leaf = shades('#a3b27a'), wood = shades('#8d6a4b'), tea = shades('#8fa455'), iron = shades('#4d5148');

/** A dumpling: soft, round, lit from the top left. */
const ball = (l, x, y, r, c) => l.oval(x, y, r, r, c[4]).each((k, i, j) => (k === c[4] && (i - x + 1.5) ** 2 + (j - y + 1.5) ** 2 > (r + 0.2) ** 2 ? c[3] : k)).oval(x - r * 0.3, y - r * 0.35, r * 0.4, r * 0.3, c[6]);
/** Pink, white and green on a stick, from (x, y) along `turn`; the stick shows at the far end. */
function skewer(p, x, y, r, turn) {
  const at = (d) => [x + d * cos(turn), y + d * sin(turn)];
  part(p, (l) => l.line([at(-r - 2), at(r * 8.2)], beige[5], 2).line([at(r * 5), at(r * 8.2)].map(([a, b]) => [a, b + 1]), wood[4]), ink);
  [blush, beige, leaf].forEach((c, i) => part(p, (l) => ball(l, ...at(i * r * 1.86), r, c), ink));
}

export default (w, h) => {
  // A pale sky, far hills, and the river with a line of cherry trees along it.
  const p = new Pic(w, h, bands([beige[4], beige[5], white, beige[5]], (x, y) => y / 46, { soft: 0.6 }));
  hills(p, 34, 8, 50, sand[4], 3); hills(p, 41, 6, 36, leaf[4], 9);
  for (let i = 0; i < 15; i++) { const x = 4 + i * 18 + (i % 3) * 4, y = 44 + (i % 2), r = 8 + (i * 3) % 4; p.rect(x, y, 2, 8, wood[1]).oval(x, y - 4, r, r * 0.7, blush[3]).oval(x - 1, y - 6, r - 2, r * 0.5, blush[4]).oval(x - 3, y - 7, r * 0.5, r * 0.3, blush[5]); }
  hills(p, 51, 2, 40, moss[5], 4);
  p.rect(0, 53, w, 9, bands([sand[5], beige[5], sand[5]], (x, y) => (y - 53) / 9, { soft: 0.6 })); glints(p, 54, 61, [white, blush[4], sand[4]], 6, { n: 60 });
  hills(p, 62, 2, 50, (x, y, t) => (y === t ? moss[6] : bands([moss[5], moss[4], moss[3]], () => (y - 60) / 24, { soft: 0.6 })(x, y)), 7);
  for (let i = 0; i < 60; i++) { const x = round(hash(i, 1, 2, 6) * w), y = 65 + round(hash(i, 2, 2, 6) * 14); if (i % 4) p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1]], i % 2 ? moss[2] : moss[6]); else p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], white).dot(x, y, tea[5]); }

  // The paper parasol that stands by the bench.
  part(p, (l) => l.rect(231, 20, 4, 64, wood[3]).rect(231, 20, 1, 64, wood[5]), ink);
  const [ux, uy] = [233, 38];
  part(p, (l) => {
    for (let i = 0; i < 8; i++) { const a = PI + (i * PI) / 8, b = a + PI / 8, e = (t) => [ux + 47 * cos(t), uy + 30 * sin(t) + 3 * cos(t) * cos(t)]; l.poly([[ux, uy - 31], e(a), e(b)], rose[[5, 4, 5, 4, 3, 4, 3, 2][i]]); const m = e((a + b) / 2); l.oval(m[0], m[1] - 1, 1, 1, rose[2]); }
    l.poly([[ux - 47, uy + 3], [ux - 34, uy - 18], [ux, uy - 32], [ux + 34, uy - 18], [ux + 47, uy + 3], [ux + 30, uy], [ux + 12, uy + 3], [ux, uy], [ux - 12, uy + 3], [ux - 30, uy]], (x, y) => { const t = Math.atan2(x - ux, y - uy + 60) * 9; return Math.abs(t - round(t)) < 0.09 ? beige[4] : x < ux - 14 ? rose[5] : x > ux + 16 ? rose[3] : rose[4]; });
    l.each((c, x, y) => (Math.hypot((x - ux) / 1.35, y - uy - 4) > 31.5 && Math.hypot((x - ux) / 1.35, y - uy - 4) < 33.5 ? white : c)).rect(ux - 3, uy - 35, 6, 4, wood[2]);
  }, ink);

  // The bough on the left with its blossom.
  part(p, (l) => l.curve([[-4, 34], [22, 22], [48, 18], [76, 8], [112, 5], [132, -3]], wood[2], [8, 6, 5, 4, 3, 2]).curve([[40, 19], [56, 28], [76, 30]], wood[2], [3, 2, 1]).curve([[84, 7], [96, 16], [112, 18]], wood[2], [3, 2, 1]), ink);
  p.curve([[-2, 31], [22, 20], [48, 16], [74, 7]], wood[4]);
  for (const [x, y, s] of [[8, 16, 4], [20, 30, 5], [30, 12, 5], [46, 27, 4], [55, 9, 5], [66, 22, 4], [78, 32, 5], [82, 2, 4], [94, 9, 4], [104, 20, 5], [114, 9, 4], [126, 2, 5], [40, 4, 4], [12, 3, 4], [60, 31, 3], [2, 42, 4], [68, 1, 4]]) part(p, (l) => { for (let i = 0; i < 5; i++) l.oval(x + s * 0.8 * sin(i * 1.257), y - s * 0.8 * cos(i * 1.257), s * 0.55, s * 0.55, (i + x) % 3 ? blush[5] : blush[6]); l.oval(x, y, 1, 1, rose[4]); }, blush[2]);

  // The bench under its red cloth.
  p.rect(0, 82, w, h, bands([rose[5], rose[4], rose[4], rose[3]], (x, y) => (y - 82) / 26, { soft: 0.6 })).rect(0, 81, w, 1, ink).rect(0, 82, w, 1, rose[6]);
  p.rect(0, 107, w, 1, rose[1]).rect(0, 108, w, 7, rose[2]);
  for (let x = 0; x < w; x += 26) p.poly([[x + 13, 108], [x + 18, 111], [x + 13, 114], [x + 8, 111]], rose[4]);

  // A leaf-green plate, and a heap of three.
  p.oval(68, 101, 52, 4, rose[2]);
  part(p, (l) => l.oval(64, 95, 52, 7, moss[2]).oval(64, 93, 52, 7, moss[5]).oval(64, 92, 45, 5, moss[4]), ink);
  skewer(p, 40, 78, 8.6, 0); skewer(p, 29, 87, 8.6, 0.02); skewer(p, 36, 66, 8.6, 0.09);

  // Tea in a rough bowl, and the kettle it came from.
  p.oval(135, 100, 18, 3, rose[2]);
  part(p, (l) => l.rect(125, 97, 15, 3, sand[2]).poly([[117, 82], [149, 82], [147, 91], [141, 97], [125, 97], [119, 91]], (x, y) => (y > 91 + 2 * sin(x / 3) ? sand[3] : x < 123 ? beige[6] : x > 142 ? sand[3] : beige[4])).oval(133, 82, 16, 4, sand[3]).oval(133, 82, 14, 3, tea[4]).oval(130, 81, 6, 1, tea[6]), ink);
  for (const k of [0, 1]) p.line(Array.from({ length: 17 }, (_, i) => [129 + k * 8 + 2 * sin(i / 2.6 + k * 2), 76 - i]), white);
  p.oval(170, 92, 20, 3, rose[2]);
  part(p, (l) => l.ring(166, 70, 12, 11, iron[2], 0, 2), ink);
  part(p, (l) => l.poly([[152, 82], [143, 76], [146, 73], [156, 77]], iron[3]).oval(167, 83, 15, 10, iron[3]).each((c, x, y) => (y < 78 && x < 170 ? iron[5] : x > 175 ? iron[1] : (x + (y % 4 < 2 ? 0 : 2)) % 4 === 0 && y % 2 && y > 78 ? iron[2] : c)).oval(167, 74, 8, 2, iron[4]).rect(165, 70, 4, 3, iron[5]), ink);

  // The sparrow, pulling hard.
  p.oval(226, 104, 20, 2, rose[2]);
  p.line([[150, 107], [170, 106]], rose[2]).line([[158, 105], [172, 104]], rose[2]);
  skewer(p, 178, 99, 5.4, -0.56);
  part(p, (l) => l.poly([[238, 88], [255, 78], [257, 82], [242, 95]], wood[2]).line([[240, 90], [255, 81]], wood[4]), ink);
  part(p, (l) => l.line([[227, 100], [225, 105], [221, 106]], wood[1]).line([[234, 100], [234, 105], [230, 106]], wood[1]), null);
  const bird = part(p, (l) => l.blob([[217, 86], [221, 79], [230, 76], [240, 82], [245, 91], [238, 100], [226, 102], [218, 96]], beige[5]), ink);
  bird.each((c, x, y) => (c === ink ? c : x + (y - 90) * 0.4 > 231 ? (y < 95 ? wood[4] : beige[4]) : y > 97 ? beige[4] : c)); p.put(bird);
  part(p, (l) => l.blob([[230, 82], [240, 84], [246, 92], [238, 95], [231, 91]], wood[3]).line([[232, 87], [240, 89]], white).line([[233, 91], [241, 93]], wood[1]), ink);
  part(p, (l) => l.oval(221, 77, 9, 8, beige[5]).each((c, x, y) => (y < 75 + (x - 221) * 0.12 ? wood[3] : c)), ink);
  p.rect(224, 79, 3, 2, wood[1]).rect(216, 75, 3, 3, ink).dot(216, 75, white).rect(213, 82, 4, 3, ink);
  part(p, (l) => l.poly([[212, 76], [206, 79], [207, 82], [213, 80]], iron[2]).line([[211, 77], [207, 79]], iron[4]), ink);
  petals(p, 44, [blush[5], blush[6], white], 8, (x, y) => y < 80 || (y > 100 && y < 112));
  return p;
};
