// Our own: mother and daughter rabbit at a moon gate, waiting for the moon to be exactly round.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { cloud, part, petals, stars } from '../bits.mjs';

export const shows = 'A rabbit and her daughter in the round gate of a garden wall, looking up at the full moon.';

const blue = shades('#8a8cb6'), white = '#f0eff6', dim = '#cfcee2', gold = shades('#e8d58f'), wine = shades('#8c2f3d'), ink = '#262544', dusk = ['#2f2f58', '#3d3e6c', '#53558a', '#6f71a2'], rose = '#d99aa6', leaf = shades('#5f7a86');
const { cos, sin, PI, hypot } = Math;
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };
const GX = 168, GY = 58, GR = 43;

/** A rabbit from the side, looking up to the right. `k` is its size. */
function rabbit(p, x, y, k) {
  const at = (a, b) => [x + a * k, y + b * k], S = (list) => smooth(list.map(([a, b]) => at(a, b)), true, 6);
  part(p, (l) => l.oval(...at(-17, -8), 5.4 * k, 5 * k, white), ink);
  part(p, (l) => l.poly(S([[6, -44], [2, -54], [-4, -65], [-9, -67], [-8, -58], [-3, -46], [2, -40]]), dim), ink);
  part(p, (l) => {
    l.poly(S([[-18, -4], [-18, -16], [-11, -27], [0, -34], [10, -37], [17, -28], [18, -14], [18, 0], [-14, 0]]), white);
    on(l, (t) => t.poly(S([[-20, 2], [-19, -6], [-6, -3], [8, -8], [15, -20], [22, -20], [22, 4]]), dim));
  }, ink);
  p.line(smooth([at(3, -1), at(5, -9), at(0, -17), at(-8, -18)]), blue[3]);
  p.line([at(12, -1), at(12, -9)], blue[3]);
  part(p, (l) => { // The head, tipped back, and the near ear.
    l.poly(S([[2, -38], [5, -47], [13, -51], [21, -49], [26, -44], [23, -38], [14, -33], [6, -33]]), white);
    l.poly(S([[10, -48], [9, -58], [4, -70], [-1, -73], [-2, -65], [1, -53], [5, -45]]), white);
    on(l, (t) => t.poly(S([[4, -30], [12, -36], [22, -40], [30, -42], [24, -30]]), dim).poly(S([[7, -50], [6, -58], [2, -67], [0, -68], [1, -60], [4, -51]]), rose));
  }, ink);
  p.rect(...at(15, -46).map(Math.round), k > 0.8 ? 3 : 2, k > 0.8 ? 3 : 2, ink).dot(...at(16, -46).map(Math.round), white).rect(...at(24, -45).map(Math.round), 2, 1, wine[4]);
  p.oval(...at(18, -39.5), 2 * k, 1.2 * k, rose);
  // A red scarf.
  part(p, (l) => l.line(smooth([at(3, -35), at(10, -31), at(17, -33)]), wine[4], 5 * k).line([at(4, -33), at(0, -22)], wine[4], [4 * k, 5 * k]).line([at(3, -31), at(0, -23)], wine[5]), ink);
}

export default (w, h) => {
  // The wall: plaster, with the shade of its roof on it.
  const p = new Pic(w, h, bands([blue[3], blue[4], blue[4], blue[5]], (x, y) => (y - 16) / 80, { soft: 0.6 }));
  p.rect(0, 18, w, 6, blue[2]);
  for (const [x, y, n] of [[16, 70, 12], [70, 84, 16], [104, 38, 9], [226, 76, 12], [236, 34, 8], [92, 68, 7]]) p.line([[x, y], [x + n, y]], blue[3]).line([[x + 3, y + 2], [x + n - 2, y + 2]], blue[3]);

  // What is behind the gate: night, the moon, a pavilion on its pond.
  const l = p.layer(); l.oval(GX, GY, GR, GR, bands([dusk[0], dusk[1], dusk[2], dusk[3]], (x, y) => (y - 14) / 62, { soft: 0.6 }));
  on(l, (t) => {
    stars(t, 90, [white, gold[5], dusk[3]], 3);
    t.oval(186, 36, 19, 19, dusk[2]).oval(186, 36, 15, 15, gold[5]).each((c, x, y) => (c === gold[5] && hypot(x - 183, y - 33) > 16 ? gold[4] : c)).oval(181, 33, 3, 2, gold[4]).oval(191, 40, 4, 3, gold[4]).oval(188, 28, 2, 1.4, gold[4]);
    cloud(t, 206, 54, 26, [blue[4], blue[3]], null, 9);
    for (let x = 120; x < 216; x += 7) t.oval(x, 78, 7, 5 + hash(x, 1, 1, 1) * 7, dusk[1]);
    // The pavilion.
    t.rect(196, 68, 2, 12, wine[3]).rect(202, 68, 2, 12, wine[3]).rect(208, 68, 2, 12, wine[3]).rect(195, 75, 16, 1, wine[4]).poly([[190, 69], [196, 65], [200, 60], [206, 60], [210, 65], [216, 69]], ink).line([[190, 68], [196, 65], [201, 60]], blue[4]).rect(202, 57, 2, 3, ink).rect(199, 70, 2, 3, gold[5]).rect(205, 70, 2, 3, gold[5]);
    t.rect(120, 80, 100, 30, bands([dusk[2], dusk[1], dusk[1]], (x, y) => (y - 80) / 22)); for (const [y, n] of [[82, 16], [84, 10], [87, 18], [90, 8], [93, 14]]) t.rect(188 - n / 2 + (y % 3), y, n, 1, gold[5]); t.rect(120, 80, 100, 1, dusk[3]);
  });
  p.put(l);
  // The gate: a ring of pale stone, cut into blocks.
  part(p, (t) => { t.oval(GX, GY, GR + 8, GR + 8, white); t.each((c, x, y) => { const d = hypot(x - GX, y - GY), a = ((Math.atan2(y - GY, x - GX) + PI) / PI) * 11; return d > GR + 5 ? dim : d < GR + 1.6 ? blue[5] : Math.abs(a - Math.round(a)) * d * 0.28 < 0.5 ? blue[3] : x + y > GX + GY + 30 ? dim : c; }); t.px = t.px.map((c, i) => (hypot((i % w) - GX, Math.floor(i / w) - GY) <= GR ? null : c)); }, ink);

  // The roof along the wall: round ends of tiles, drip by drip.
  p.rect(0, 0, w, 13, dusk[1]).rect(0, 0, w, 3, ink);
  for (let x = -2; x < w; x += 9) { p.rect(x, 3, 5, 11, dusk[2]).rect(x, 3, 2, 11, dusk[3]).rect(x + 5, 3, 1, 11, ink); part(p, (t) => t.oval(x + 2, 14, 3, 3, blue[4]).dot(x + 2, 14, gold[4]), ink); p.poly([[x + 6, 13], [x + 9, 13], [x + 7.5, 17]], dusk[2]); }

  // The court: slabs, and a step up to the gate.
  p.rect(0, 97, w, 30, bands([blue[5], blue[4], blue[3]], (x, y) => (y - 97) / 20, { soft: 0.6 })).rect(0, 96, w, 1, ink);
  for (const y of [102, 109]) p.rect(0, y, w, 1, blue[2]); for (let i = 0; i < 12; i++) p.line([[i * 26 - 10, 97], [i * 27 - 14, 102]], blue[2]).line([[i * 28 - 4, 102], [i * 29 - 9, 109]], blue[2]).line([[i * 30 - 20, 109], [i * 31 - 26, 116]], blue[2]);
  part(p, (t) => t.rect(122, 93, 92, 5, white).rect(118, 98, 100, 6, dim).rect(118, 98, 100, 1, white).rect(204, 93, 10, 5, dim), ink);

  // The two of them.
  p.oval(150, 94, 22, 2, blue[3]).oval(186, 94, 14, 2, blue[3]);
  rabbit(p, 146, 94, 0.94); rabbit(p, 184, 94, 0.56);

  // A plum tree in flower at the left, out of a glazed pot.
  part(p, (t) => { t.line(smooth([[36, 92], [32, 78], [42, 64], [36, 50], [48, 38], [66, 32], [92, 36]]), wine[1], [9, 8, 6, 6, 4, 3, 1]).line(smooth([[36, 52], [26, 42], [12, 38], [4, 30]]), wine[1], [5, 4, 3, 1]).line(smooth([[41, 65], [56, 62], [70, 66], [80, 62]]), wine[1], [5, 3, 2, 1]).line(smooth([[52, 37], [54, 28], [64, 22]]), wine[1], [4, 2, 1]); }, ink);
  p.line(smooth([[32, 88], [30, 78], [39, 64], [34, 50], [46, 37]]), wine[3]);
  for (const [x, y, r] of [[92, 36, 4], [82, 32, 4], [70, 29, 5], [60, 36, 4], [64, 21, 4], [53, 27, 4], [44, 34, 4], [30, 41, 4], [18, 36, 5], [6, 30, 4], [10, 42, 3], [24, 49, 3], [80, 62, 4], [70, 68, 4], [58, 60, 4], [48, 66, 3], [88, 42, 3], [36, 56, 3]]) {
    for (let i = 0; i < 5; i++) { const a = i * 1.257 - 1.57; p.oval(x + r * 0.62 * cos(a), y + r * 0.62 * sin(a), r * 0.48, r * 0.48, r < 4 ? wine[5] : rose); } p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], r < 4 ? wine[3] : wine[4]).dot(x, y, gold[5]);
  }
  part(p, (t) => { t.blob([[18, 90], [54, 90], [52, 104], [44, 110], [28, 110], [20, 104]], white).rect(16, 87, 40, 4, white); on(t, (q) => q.blob([[44, 86], [60, 86], [58, 114], [38, 114], [46, 102]], dim).curve([[20, 97], [26, 94], [31, 98], [37, 94], [43, 98], [49, 94], [54, 97]], blue[2]).curve([[20, 101], [26, 98], [31, 102], [37, 98], [43, 102], [49, 98], [54, 101]], blue[3]).rect(16, 90, 42, 1, blue[3])); }, ink);

  // A red lamp on each side of the gate.
  for (const [x, y] of [[104, 44], [237, 42]]) {
    p.line([[x, 16], [x, y - 12]], ink);
    part(p, (t) => { t.oval(x, y, 11, 9, wine[4]); on(t, (q) => q.oval(x - 1, y, 6, 8, wine[5]).oval(x - 1, y, 2, 8, rose).oval(x + 9, y + 3, 5, 9, wine[3])); t.rect(x - 5, y - 12, 11, 3, gold[4]).rect(x - 5, y + 10, 11, 3, gold[4]); }, ink);
    p.rect(x, y + 14, 1, 9, gold[4]).rect(x - 1, y + 16, 3, 6, wine[5]).rect(x - 1, y + 16, 3, 1, gold[5]);
  }
  // A round table on the right with tea and three cakes.
  part(p, (t) => t.rect(233, 96, 7, 14, blue[3]).rect(227, 109, 19, 3, blue[3]).oval(237, 94, 18, 4, blue[5]).rect(219, 94, 36, 2, blue[3]), ink);
  part(p, (t) => t.oval(229, 87, 5, 5, wine[4]).rect(227, 81, 5, 2, wine[5]).line([[234, 88], [238, 84]], wine[4], 2).rect(226, 85, 2, 2, wine[6]), ink);
  part(p, (t) => t.rect(240, 89, 9, 4, gold[3]).rect(240, 89, 9, 1, gold[5]), ink); part(p, (t) => t.rect(242, 84, 8, 4, gold[3]).rect(242, 84, 8, 1, gold[5]), ink);
  petals(p, 26, [rose, wine[5], rose], 5, (x, y) => (y > 98 && y < 113) || (x < 100 && y > 60));
  return p;
};
