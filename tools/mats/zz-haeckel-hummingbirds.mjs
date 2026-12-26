// After Ernst Haeckel's Trochilidae, from Art Forms in Nature.
import { Pic, bands, mix, shades, smooth } from './kit.mjs';

const green = shades('#46a04e'), lime = shades('#c3cc4c'), red = shades('#d8432f'), brown = shades('#a5805a'), cream = shades('#f3ead4'), black = shades('#48505c'), amber = shades('#e0a542'), teal = shades('#3f93ac'), pink = shades('#f2aa9c'), olive = shades('#8fa862');
const ink = '#1d2527', sky = '#dfe9d6', deep = '#3c4a34', { PI, atan2, cos, hypot, min, sin } = Math;

/** A fern frond: leaflets on both sides of a curved stalk, every three dots, shorter towards its tip. */
function fern(p, points, long, c) {
  const path = smooth(points, false, 24); let [px, py] = path[0], gone = 0;
  path.forEach(([x, y], i) => { gone += hypot(x - px, y - py); const t = atan2(y - py, x - px); [px, py] = [x, y]; if (gone < 3) return; gone = 0; const q = long * min(1, 1.2 - i / path.length); for (const s of [-1, 1]) p.line([[x, y], [x + q * cos(t + s), y + q * sin(t + s)]], c, [1, 2, 1]); });
  p.curve(points, c);
}
/** A broad leaf from its foot to its tip, with veins. */
function leaf(p, points, wide, c, edge) {
  const l = p.layer(), path = smooth(points), n = path.length - 1;
  l.curve(points, c[4], [1.5, wide, wide * 0.8, 1]); l.rim(() => c[5], () => c[3]);
  const on = l.layer().put(l), v = l.layer();
  for (let i = 3; i < n; i += 5) { const [x, y] = path[i], t = atan2(path[i + 1][1] - y, path[i + 1][0] - x); for (const s of [-1, 1]) v.line([[x, y], [x + wide * 0.6 * cos(t + s * 0.8), y + wide * 0.6 * sin(t + s * 0.8)]], c[3]); }
  v.curve(points, c[3]); l.put(v, 0, 0, { only: (x, y) => on.has(x, y) }); l.outline(edge);
  p.put(l);
}
/** An open flower with five petals. */
function flower(p, x, y, r) {
  const l = p.layer(); for (let k = 0; k < 5; k++) { const t = k * 1.257 - 1.57; l.oval(x + r * cos(t), y + r * sin(t), r * 0.6, r * 0.6, pink[k % 2 ? 4 : 5]); }
  l.outline(red[2]); l.oval(x, y, 1, 1, amber[4]); p.put(l);
}

/** One long feather, or a whole narrow wing: a blade from (x, y) in a direction, with darker barbs along it. */
function blade(p, x, y, t, long, wide, c, bend = 0, tip = null) {
  const l = p.layer(), at = (k, s = 0) => [x + long * k * cos(t) - (bend * sin(k * PI) + s) * sin(t), y + long * k * sin(t) + (bend * sin(k * PI) + s) * cos(t)], line = [at(0), at(0.35), at(0.7), at(1)];
  l.curve(line, c[4], [wide * 0.7, wide, wide * 0.9, 1.4]); l.rim(() => c[5], null);
  if (tip) l.each((k, u, v) => ((u - x) * cos(t) + (v - y) * sin(t) > long * 0.78 ? tip : k));
  const on = l.layer().put(l), m = l.layer().curve([at(0.1), at(0.5), at(0.95)], c[2]);
  l.put(m, 0, 0, { only: (u, v) => on.has(u, v) && on.get(u, v) !== tip }); l.outline(ink); p.put(l);
}

/** A hummingbird at (x, y), heading `t`. `side` is 1 when its belly is on its right hand. Directions of wings, tail and bill are on the page, not on the bird. */
function hummer(p, { x, y, t, z = 1, side = 1, coat, hood, throat, belly, far = [], near = [], tail = [], bill, beak = ink, crest }) {
  const at = ([a, b]) => [x + (a * cos(t) - b * side * sin(t)) * z, y + (a * sin(t) + b * side * cos(t)) * z], spot = (l, u, v, rx, ry, c) => l.oval(...at([u, v]), rx * z, ry * z, c, t);
  for (const [d, long, c, bend = 0] of far) blade(p, ...at([2, -1]), d, long, 4.4, c, bend);
  for (const [d, long, c, wide = 3, bend = 0, tip] of tail) blade(p, ...at([-7, 0]), d, long, wide, c, bend, tip);
  { const [d, long, bend = 0] = bill, [u, v] = at([9, 0]), b = p.layer(); b.curve([[u, v], [u + long * 0.6 * cos(d) - bend * sin(d), v + long * 0.6 * sin(d) + bend * cos(d)], [u + (long + 3) * cos(d), v + (long + 3) * sin(d)]], beak); p.put(b); }
  if (crest) crest(p, at);
  const l = p.layer();
  l.blob([[7.6, -3.2], [10.4, -2.4], [11.6, 0], [10.4, 2.4], [7.6, 3.4], [4, 3.6], [0, 4.6], [-5, 3], [-9, 0.8], [-9, -0.8], [-5, -2], [0, -3.2], [4.4, -2.6]].map(at), coat[4]); l.rim(() => coat[5], () => coat[2]);
  const on = l.layer().put(l), m = l.layer();
  if (belly) spot(m, 0, 3.4, 6, 1.6, belly[4]);
  if (throat) spot(m, 8, 2.8, 4.4, 2.1, throat[4]);
  if (hood) spot(m, 9.4, -1.6, 4, 2.9, hood[4]);
  l.put(m, 0, 0, { only: (u, v) => on.has(u, v) }); l.outline(ink); p.put(l);
  p.dot(...at([8.8, -0.6]), hood === black ? cream[5] : ink);
  for (const [d, long, c, bend = 0] of near) blade(p, ...at([2, 0]), d, long, 4.8, c, bend);
}

export default (w, h) => {
  // The air, thickening into undergrowth.
  const p = new Pic(w, h, bands([sky, sky, sky, mix(sky, olive[5], 0.4), mix(sky, olive[5], 0.8), olive[4], olive[3], olive[2], deep, deep], (x, y) => y / h, { soft: 0.6 }));
  const behind = p.layer(), one = p.layer(), pale = mix(sky, olive[5], 0.45);

  // Leaves behind: pale ferns above, broad ones below.
  for (const [pts, long] of [[[[160, 34], [146, 26], [130, 22], [112, 24]], 8], [[[82, 62], [80, 48], [84, 36], [80, 26]], 7], [[[116, 58], [118, 44], [112, 34], [114, 26]], 6]]) fern(behind, pts, long, pale);
  fern(behind, [[150, 60], [154, 50], [150, 40], [144, 34]], 7, olive[5]);
  for (const [pts, wide] of [[[[100, 104], [98, 94], [104, 86], [114, 82]], 10], [[[130, 118], [126, 106], [130, 96], [128, 84]], 12], [[[148, 118], [150, 104], [146, 92], [150, 82]], 11], [[[80, 96], [78, 88], [84, 82], [92, 80]], 9]]) leaf(behind, pts, wide, olive, deep);

  // Flowers, where the birds drink.
  for (const [x, y, r] of [[117, 68, 3.2], [112, 74, 2.8], [79, 47, 3], [120, 56, 2.6]]) flower(one, x, y, r);

  // On the right, the ruby crest between two fans of spotted white feathers.
  { const l = one.layer(); l.blob([[127, 58], [134, 55], [141, 59], [148, 55], [157, 56], [155, 62], [146, 65], [135, 65], [129, 62]], cream[4]); l.rim(null, () => cream[2]); l.outline(ink); for (const [x, y] of [[130, 59], [133, 62], [134, 58], [137, 62], [147, 62], [148, 58], [151, 61], [153, 58]]) l.rect(x, y, 1, 2, green[2]); one.put(l); }
  { const l = one.layer(); l.blob([[137, 56], [135, 51], [137, 47], [142, 46], [147, 48], [148, 52], [145, 56]], red[4]); l.rim(() => red[5], () => red[2]); for (const x of [137, 141, 145]) l.line([[141, 55], [x, 48]], red[2]); l.outline(ink); one.put(l); }
  hummer(one, { x: 142, y: 63, t: -1.8, side: -1, z: 0.9, coat: green, throat: lime, bill: [-2.95, 7] });
  one.dot(141, 55, green[4]).rect(140, 56, 2, 2, ink).dot(140, 56, cream[5]);

  // The comet, with its great forked tail in red and black.
  hummer(one, { x: 129, y: 40, t: 2.35, side: 1, z: 0.9, coat: red, hood: green, throat: green, far: [[-1.75, 17, amber, -1]], bill: [2.2, 8], tail: [[-1.3, 25, red, 4], [-0.55, 26, red, 4]], near: [[0.12, 16, amber, -2]] });
  for (const [x, y, a, b] of [[138, 18, -2, 0.4], [136, 25, -2, 0.4], [146, 26, 0.8, 1.6], [151, 23, 0.8, 1.6]]) one.line([[x - a, y - b], [x + a, y + b]], ink, 2);

  // The rufous one, with two long wires for a tail.
  one.curve([[101, 45], [91, 36], [77, 26]], ink).curve([[102, 44], [94, 34], [80, 21]], ink); one.oval(77, 26, 1.8, 0.7, ink, 0.8).oval(80, 21, 1.8, 0.7, ink, 0.8);
  hummer(one, { x: 104, y: 49, t: 0.55, z: 0.9, coat: amber, hood: red, belly: green, far: [[-0.5, 15, brown, 1]], bill: [0.55, 8], near: [[-2.85, 17, brown, -1]] });

  // The red one with a black hood and a throat like a lime.
  hummer(one, { x: 104, y: 31, t: -0.12, z: 0.95, coat: red, hood: black, throat: lime, far: [[-0.95, 15, brown, 1]], bill: [-0.2, 8], tail: [[-2.65, 13, amber, 3.4], [2.75, 12, amber, 3.4], [3.05, 14, olive, 3.4]], near: [[-2.2, 17, brown, -1]] });

  // The long one on the left, with a tail tipped in white, and a bent bill.
  hummer(one, { x: 95, y: 67, t: -0.55, z: 0.95, coat: green, hood: red, throat: amber, belly: amber, far: [[-1.75, 13, black, 1]], bill: [0.25, 10, -2], tail: [[2.95, 15, red, 4.4, 0, cream[5]], [2.05, 15, red, 4.4, 0, cream[5]], [2.5, 17, green, 5, 0, cream[5]]], near: [[1.0, 15, brown, 1]] });

  // The black-headed one, with a scarlet tail.
  hummer(one, { x: 131, y: 71, t: -2.25, side: -1, z: 1.05, coat: green, hood: black, throat: lime, belly: cream, bill: [2.9, 7], tail: [[1.75, 15, red, 4], [1.25, 15, red, 4]], near: [[0.6, 19, brown, -1]] });

  // The nest, and the one that sits by it.
  { const l = one.layer(); l.oval(145, 110, 9, 4, brown[4]); for (let x = 137; x < 154; x += 3) l.line([[x, 109], [x + 2, 114]], brown[2]); l.outline(ink); one.put(l); one.oval(145, 107, 7, 1.6, ink).oval(142, 107, 1.8, 1.6, cream[5]).oval(147.4, 107, 1.8, 1.6, cream[5]); }
  hummer(one, { x: 142, y: 97, t: -2.95, side: -1, z: 0.8, coat: green, throat: lime, belly: lime, bill: [2.95, 6], beak: black[5], far: [[-1.2, 11, black, 1]], near: [[-0.45, 15, black, 1]] });

  // The big green one below, with its tail spread out like a fan.
  for (const [d, long, c] of [[-2.2, 19, green], [2.76, 20, green], [-2.47, 22, cream], [3.03, 22, cream], [-2.98, 23, green], [-2.74, 23, cream]]) blade(one, 97, 105, d, long, 4, c);
  { const l = one.layer(), m = one.layer();
    l.blob([[92, 103], [98, 101], [106, 101], [111, 98], [113.6, 95], [114, 90.6], [117, 87.6], [121, 87.6], [123.6, 90], [123, 94], [121, 98], [120.4, 103], [115, 108], [105, 110], [96, 108]], green[4]); l.rim(() => green[5], () => green[2]);
    m.curve([[121, 96], [120, 102], [114, 107], [107, 109]], cream[4], [3, 4.4, 3, 1]); for (const [x, y] of [[111, 101], [113, 104], [109, 104], [114, 99], [116, 95]]) m.line([[x, y], [x + 1, y + 1]], lime[4]);
    const on = l.layer().put(l); l.put(m, 0, 0, { only: (x, y) => on.has(x, y) }); l.outline(ink);
    for (const [x, y] of [[120, 99], [118, 102], [116, 105]]) l.dot(x, y, green[2]);
    one.curve([[122, 90], [127, 88], [131, 85]], black[5]); one.put(l); one.dot(120, 90, ink); one.dot(120, 89, cream[5]); blade(one, 115, 90, 2.75, 10, 4, teal); blade(one, 110, 102, 3.0, 19, 5, green, -1); }

  // Above on the left: the emerald one diving down, with a ruby throat.
  hummer(one, { x: 97, y: 9, t: 2.5, side: -1, z: 0.9, coat: green, throat: red, far: [[-2.1, 15, brown, -1]], bill: [2.6, 7], tail: [[-0.95, 11, green, 3], [-1.25, 11, green, 3]], near: [[0.18, 17, brown, -2]] });

  // Above on the right: the horned one with a black beard and a white breast.
  hummer(one, { x: 125, y: 12, t: -2.2, side: -1, z: 0.95, coat: green, hood: teal, throat: black, belly: cream, far: [[-0.45, 24, cream, 1]], bill: [-2.95, 7], tail: [[0.9, 7, brown, 3.4]], near: [[0.1, 22, brown, -2]], crest: (q, at) => { blade(q, ...at([9, -2]), -0.5, 6, 3, amber); blade(q, ...at([9, -1]), -1.3, 5, 3, red); } });

  // The same plate three times over.
  for (const l of [behind, one]) for (const d of [-81, 81, 0]) p.put(l, d, 0);
  return p;
};
