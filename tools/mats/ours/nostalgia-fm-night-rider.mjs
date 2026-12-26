// Our own: a motorbike at a lookout over the bay, with the radio still on.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { glints, part, stars } from '../bits.mjs';

export const shows = 'A teal motorbike parked above a bay at sundown, a helmet on its seat and a radio playing by the wheel.';

const ink = '#0f0c10', plum = shades('#4e324c'), red = '#f54c5a', deep = '#a83350', cream = '#faebd7', teal = shades('#2f9c94'), dusk = '#7a3a54', coal = '#241a27', gold = '#f7b98a', steel = shades('#8d7f8e');

/** A palm as a dark shape. */
function palm(p, x, y, lean, high, c) {
  const tx = x + lean, ty = y - high;
  p.curve([[x, y], [x + lean * 0.3, y - high * 0.5], [tx, ty]], c, [4, 2]).oval(tx, ty + 1, 2, 2, c);
  // Each leaf is a sickle: up from the crown, over, and hanging at the tip.
  for (const [a, b] of [[-20, 9], [-18, -1], [-10, -9], [9, -10], [18, -2], [20, 9], [-9, 13], [10, 14]]) p.poly(smooth([[tx, ty], [tx + a * 0.45, ty + b * 0.5 - 6], [tx + a, ty + b], [tx + a * 0.55, ty + b * 0.55 - 1]], true), c);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([ink, coal, plum[2], plum[4], dusk, deep, red], (x, y) => y / 70, { soft: 0.6 }));
  stars(p, 60, [plum[6], cream, plum[5]], 5, (x, y) => y < 26);
  // The sun, cut into slices towards its foot.
  p.oval(164, 46, 31, 31, (x, y) => ([38, 43, 44, 49, 50, 51].includes(y) || (y > 54 && y < 58) ? null : bands([cream, cream, gold, gold, red], (a, b) => (b - 14) / 56, { soft: 0.6 })(x, y)));
  // The far shore, two rows of blocks with a few windows lit.
  for (const [row, c, lit, base] of [[0, '#5e2f4c', dusk, 9], [1, plum[2], gold, 5]]) for (let x = -4, i = 0; x < w; i++) {
    const wide = 6 + Math.floor(hash(i, row, 2, 9) * 9), high = base + Math.floor(hash(i, row, 3, 9) * (row ? 9 : 13));
    p.rect(x, 67 - high, wide, high, c); if (i % 4 === 1) p.rect(x + 3, 63 - high, 1, 4, c);
    for (let k = 0; k < wide * high / 19; k++) { const u = x + 1 + 2 * Math.floor(hash(i, k, row, 4) * (wide / 2 - 0.5)), v = 69 - high + 2 * Math.floor(hash(i, k, row, 6) * (high / 2 - 1)); p.rect(u, v, 1, 1, lit); }
    x += wide + (row ? Math.floor(hash(i, 1, 4, 4) * 5) : 0);
  }
  // The bay.
  p.rect(0, 67, w, 22, bands([deep, dusk, plum[4], plum[2]], (x, y) => (y - 67) / 18, { soft: 0.6 }));
  for (let y = 68; y < 86; y += 2) { const n = 30 - Math.abs(y - 70) * 1.1 - (y % 4) * 3; p.rect(Math.round(164 - n + (y % 6)), y, Math.round(n * 2 - (y % 5) * 2), 1, y < 76 ? gold : red); }
  glints(p, 69, 86, [teal[3], red, teal[4]], 6, { n: 70, where: (x) => Math.abs(x - 164) > 30 });

  palm(p, 7, 92, 9, 62, ink); palm(p, 22, 92, 22, 46, ink);

  // The barrier at the edge, and the ground.
  p.rect(0, 88, w, 27, bands([plum[3], plum[2], plum[1]], (x, y) => (y - 86) / 30, { soft: 0.5 })).rect(0, 88, w, 1, plum[5]);
  for (let x = 6; x < w; x += 34) p.rect(x, 78, 4, 13, ink).rect(x + 1, 78, 1, 12, steel[2]);
  p.rect(0, 77, w, 1, ink).rect(0, 78, w, 6, steel[3]).rect(0, 78, w, 1, cream).rect(0, 81, w, 1, steel[2]).rect(0, 84, w, 1, ink);
  p.rect(0, 109, w, 2, plum[4]); for (let x = 12; x < w; x += 44) p.rect(x, 109, 20, 2, gold);

  // The motorbike. Wheels first.
  p.oval(74, 106, 54, 3, ink);
  for (const x of [38, 108]) part(p, (l) => { l.oval(x, 92, 13, 13, coal).ring(x, 92, 12, 12, plum[3]).oval(x, 92, 9, 9, steel[4]).oval(x, 92, 7, 7, plum[1]); for (let k = 0; k < 5; k++) { const a = k * 1.2566 + 0.3; l.line([[x, 92], [x + 8 * Math.cos(a), 92 + 8 * Math.sin(a)]], steel[5], 2); } l.oval(x, 92, 3, 3, steel[3]).oval(x, 92, 1, 1, cream); }, ink);
  part(p, (l) => l.line([[66, 90], [38, 92]], steel[3], 4).line([[66, 89], [38, 91]], steel[5], 1), ink);
  part(p, (l) => l.line([[95, 62], [108, 92]], steel[4], 3).line([[94, 62], [107, 92]], cream, 1).poly([[97, 79], [109, 77], [119, 82], [116, 84], [108, 81], [99, 84]], teal[4]), ink);
  // Engine, pipes and footrest.
  part(p, (l) => l.poly([[58, 74], [88, 74], [92, 84], [86, 99], [62, 99], [56, 86]], plum[2]).rect(66, 77, 18, 12, steel[3]).rect(66, 79, 18, 1, plum[1]).rect(66, 82, 18, 1, plum[1]).rect(66, 85, 18, 1, plum[1]).oval(70, 93, 5, 5, steel[4]).oval(70, 93, 2, 2, steel[2]).line([[60, 75], [56, 88]], steel[5]), ink);
  part(p, (l) => l.curve([[86, 80], [90, 92], [82, 100], [60, 100], [46, 97]], steel[5], 2).line([[50, 98], [24, 93]], steel[4], 5).line([[50, 96], [24, 91]], cream, 1).rect(22, 91, 2, 4, plum[1]), ink);
  // Tail, seat, tank and fairing.
  part(p, (l) => l.poly([[24, 66], [30, 65], [58, 72], [62, 80], [44, 77]], teal[3]).poly([[24, 66], [30, 65], [58, 72], [58, 75], [40, 71]], teal[5]).rect(23, 67, 4, 3, red), ink);
  part(p, (l) => l.blob([[34, 66], [44, 68], [56, 69], [64, 66], [66, 73], [52, 75], [38, 71]], coal).line([[36, 67], [48, 70], [58, 70]], plum[4]), ink);
  part(p, (l) => l.blob([[62, 70], [66, 61], [76, 57], [88, 60], [92, 69], [86, 76], [70, 77]], teal[4]).each((c, x, y) => (y > 71 ? teal[2] : y < 62 + Math.abs(x - 76) * 0.18 ? teal[6] : c)).line([[64, 70], [92, 67]], cream, 2), ink);
  part(p, (l) => l.blob([[86, 60], [94, 54], [106, 58], [114, 66], [110, 72], [104, 78], [96, 90], [84, 92], [88, 78]], teal[4]).each((c, x, y) => (x - (y - 60) * -0.3 < 92 || y > 80 ? teal[2] : y < 62 ? teal[5] : c)).line([[88, 76], [112, 67]], cream, 2).poly([[108, 61], [115, 66], [111, 70], [107, 68]], '#fff6d8'), ink);
  part(p, (l) => l.poly([[90, 57], [90, 45], [95, 46], [105, 57]], dusk).line([[91, 47], [91, 55]], gold).line([[94, 48], [102, 56]], red), ink);
  p.line([[84, 57], [91, 55]], ink, 2).line([[80, 56], [86, 57]], coal, 3).rect(84, 47, 6, 4, ink).rect(85, 48, 4, 2, steel[5]).line([[88, 51], [90, 55]], ink);
  // The helmet on the seat.
  part(p, (l) => l.blob([[37, 66], [35, 57], [40, 50], [49, 49], [56, 54], [57, 61], [55, 67]], cream).each((c, x, y) => (y > 63 ? steel[5] : x < 43 - (y - 50) * 0.2 && y > 52 ? '#d9c4b8' : c)).poly([[47, 54], [57, 54], [58, 61], [48, 61]], ink).line([[49, 56], [54, 56]], teal[5]).line([[45, 49], [41, 57], [42, 66]], red, 2), ink);

  // The radio, playing to nobody.
  p.oval(150, 107, 21, 2, ink);
  part(p, (l) => { l.rect(133, 87, 34, 19, red).rect(133, 87, 34, 2, gold).rect(133, 103, 34, 3, deep).rect(139, 83, 22, 1, steel[4]).rect(138, 83, 1, 4, steel[4]).rect(161, 83, 1, 4, steel[4]); for (const x of [140, 159]) l.oval(x, 97, 5, 5, ink).ring(x, 97, 4, 4, steel[4]).oval(x, 97, 1, 1, cream); l.rect(147, 95, 6, 6, plum[1]).rect(148, 97, 1, 2, cream).rect(151, 97, 1, 2, cream).rect(137, 90, 20, 2, ink).rect(138, 90, 6, 1, teal[6]).rect(149, 90, 1, 2, cream); }, ink);
  p.line([[163, 83], [173, 68]], steel[5]).dot(173, 67, cream);
  for (const [x, y] of [[181, 72], [192, 60]]) p.stamp(x, y, `
    ...ooo..
    ...oiioo
    ...oioiio
    ...oi.ooo
    oooio...
    oiiio...
    oiiio...
    ooooo...`, { i: cream, o: ink });

  // A drinks machine that lights its own corner.
  p.poly([[208, 107], [252, 107], [264, 115], [196, 115]], (x, y) => (y === 109 || y === 110 ? teal[4] : teal[2]));
  part(p, (l) => {
    l.rect(212, 34, 36, 72, cream).rect(242, 34, 6, 72, '#c9a9a0').rect(212, 34, 36, 2, '#fffaf0').rect(212, 100, 36, 6, plum[2]);
    l.rect(215, 39, 25, 34, teal[1]).rect(216, 40, 23, 32, teal[5]);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) l.rect(217 + k * 4.4, 42 + r * 10, 3, 6, [red, ink, cream, dusk, deep][(k + r * 2) % 5]).rect(217 + k * 4.4, 42 + r * 10, 3, 1, steel[5]).rect(216, 49 + r * 10, 23, 1, teal[2]);
    l.rect(215, 77, 25, 7, red).rect(215, 77, 25, 1, gold).rect(233, 86, 6, 6, plum[2]).rect(235, 87, 2, 1, teal[6]).rect(216, 91, 14, 7, ink).rect(217, 92, 12, 1, plum[3]);
  }, ink);
  return p;
};
