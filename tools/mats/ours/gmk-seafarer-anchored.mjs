// Our own: one very large anchor on the sea floor, and the octopus who has moved in.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An octopus asleep on a big anchor, far under its ship, and a hermit crab that lives in a keycap.';

const sea = ['#050c14', '#08121c', '#0d1e2c', '#142c3c', '#1d3a4c', '#2c5266', '#47748a', '#86aebb'], ink = '#03080e', skin = shades('#a8604f'), gold = shades('#c39a55'), sand = shades('#33505c');
const { sin, cos, exp, atan2, hypot, round, floor } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([sea[4], sea[3], sea[3], sea[2], sea[2], sea[1]], (x, y) => y / 104, { soft: 0.6 }));
  // Moonlight coming down, and the underside of the waves.
  for (const [x, a, b] of [[20, 16, 30], [52, 9, 18], [98, 18, 34], [142, 8, 16]]) p.poly([[x, -1], [x + a, -1], [x + a + 26, 80], [x - b + 40, 80]], (u, v) => (v < 54 || (u + v) % 2 ? mix(p.get(u, v), sea[5], 0.28) : null));
  for (let x = 0; x < w; x++) { const y = round(3 + 1.6 * sin(x / 6) + 1.2 * sin(x / 13 + 1)); for (let j = 0; j <= y; j++) p.dot(x, j, j === y ? sea[7] : j === y - 1 ? sea[6] : sea[5]); }
  for (let i = 0; i < 26; i++) { const x = i * 10 + (i % 3) * 3, y = 8 + (i % 4) * 2; p.curve([[x, y], [x + 3, y - 1], [x + 7, y]], i % 2 ? sea[5] : sea[6]); }

  // The ship they belong to, from below.
  part(p, (l) => {
    l.blob([[150, -8], [150, 3], [158, 12], [178, 19], [222, 19], [246, 10], [262, -4], [262, -12], [200, -12]], sea[3]);
    l.each((c, x, y) => (y < 5 ? sea[5] : y < 7 ? sea[7] : y < 11 ? sea[4] : c));
    l.rect(166, 15, 62, 2, sea[2]).poly([[147, 6], [156, 6], [156, 22], [149, 22]], sea[4]).rect(156, 14, 6, 2, sea[5]).oval(158, 11, 1.4, 4, gold[4]).oval(158, 19, 1.4, 4, gold[3]);
  }, ink);
  for (let x = 172; x < 232; x += 6) p.dot(x, 12, sea[6]);

  // Fish that swim as one.
  for (const [x, y] of [[156, 38], [164, 34], [166, 41], [173, 37], [175, 44], [181, 33], [183, 40], [190, 37], [192, 44], [199, 41], [172, 30], [189, 30]]) p.dots([[x, y], [x + 1, y], [x + 2, y], [x + 3, y], [x + 1, y - 1], [x + 2, y - 1], [x + 2, y + 1], [x + 5, y - 1], [x + 5, y + 1], [x + 4, y]], sea[5]).dot(x + 1, y - 1, sea[7]);

  // Hills of sand, far to near.
  const bed = (x, k) => 88 + k * 9 + 4 * sin(x / 21 + k * 2) + 2 * sin(x / 8 + k) - 10 * exp(-(((x - 246) / 26) ** 2)) - 5 * exp(-(((x - 6) / 24) ** 2));
  for (let k = 0; k < 3; k++) for (let x = 0; x < w; x++) { const y = round(bed(x, k)); for (let j = y; j < h; j++) p.dot(x, j, [sea[2], sea[3], sand[2]][k]); p.dot(x, y, [sea[3], sea[4], sand[4]][k]); }
  for (let i = 0; i < 30; i++) { const x = floor(hash(i, 1, 5, 2) * 250), y = 111 - floor(hash(i, 2, 5, 2) * 5); p.curve([[x, y], [x + 4, y - 1], [x + 9, y]], i % 2 ? sand[3] : sand[1]); }

  // The anchor, in its own measures: u across, v up the shank, leaning to the right.
  const X = 82, Y = 95, A = 0.36, at = (u, v) => [X + u * cos(A) - v * sin(A), Y + u * sin(A) + v * cos(A)], P = (l, pts, c) => l.poly(pts.map(([u, v]) => at(u, v)), c);
  p.oval(84, 107, 50, 5, sand[1]);
  part(p, (l) => {
    l.ring(...at(0, -80), 7, 7, sea[5], 0, 4);
    P(l, [[-4.5, 2], [-3, -73], [3, -73], [4.5, 2]], sea[5]);
    const arc = [[-39, -22], [-30, -6], [-15, 6], [0, 11], [15, 6], [30, -6], [39, -22], [33, -23], [24, -10], [11, -2], [0, 0], [-11, -2], [-24, -10], [-33, -23]];
    P(l, arc, sea[5]);
    for (const s of [-1, 1]) P(l, [[s * 38, -39], [s * 24, -19], [s * 47, -13]], sea[5]);
    l.line([at(-23, -61), at(23, -61)], sea[5], 5); for (const s of [-1, 1]) l.oval(...at(s * 24, -61), 3.6, 3.6, sea[5]);
    l.rim(() => sea[7], () => sea[4]).rim(() => sea[6], () => sea[4]);
  }, ink);
  p.line([at(-1, -4), at(-0.5, -54)], sea[6]);
  for (const [u, v] of [[27, -8], [31, -13], [6, 5], [11, 3], [1, -68], [-14, 3]]) { const [x, y] = at(u, v); p.oval(x, y, 1.4, 1.2, sea[7]).dot(x, y, sea[3]); }

  // Its chain: down in a long bow, and up to the ship.
  const ring = at(0, -84), chain = []; for (let i = 0; i <= 200; i++) { const t = i / 200, x = ring[0] + (236 - ring[0]) * t; chain.push([x, 14 + 128 * t * (1 - t) * 1.9 * (1 - 0.25 * t) + (ring[1] - 14) * (1 - t) - 0]); }
  let gone = 0, n = 0;
  chain.slice(1).forEach(([x, y], i) => {
    const d = hypot(x - chain[i][0], y - chain[i][1]); gone += d; if (gone < 6) return; gone = 0; n++;
    const a = atan2(y - chain[i][1], x - chain[i][0]);
    part(p, (l) => (n % 2 ? l.ring(x, y, 4, 2.6, sea[6], a, 1.6) : l.line([[x - 3.5 * cos(a), y - 3.5 * sin(a)], [x + 3.5 * cos(a), y + 3.5 * sin(a)]], sea[7], 2)), ink);
  });

  // The octopus: arms behind, a soft bag of a body, arms in front.
  const arm = (pts, wide = [8, 6, 3, 1]) => { const l = part(p, (k) => k.curve(pts, skin[4], wide).rim(() => skin[5], () => skin[3]), ink); return l; };
  arm([[52, 76], [36, 84], [22, 80], [13, 86], [16, 93], [22, 91]]);
  arm([[56, 78], [44, 92], [28, 95], [24, 104], [33, 108], [38, 103]]);
  const body = part(p, (l) => l.blob([[52, 78], [44, 68], [34, 58], [30, 44], [38, 33], [51, 32], [61, 41], [64, 54], [70, 62], [73, 72], [66, 80]], skin[4]), ink);
  body.each((c, x, y) => (c === ink ? c : hypot(x - 42, y - 42) < 8 ? skin[5] : x - y * 0.45 > 35 || y > 74 ? skin[3] : c)); p.put(body);
  for (const [x, y, r] of [[52, 40, 2], [57, 48, 1.6], [47, 51, 1.6], [40, 53, 1.2]]) p.oval(x, y, r, r, skin[2]);
  p.curve([[46, 63], [49, 66], [54, 64]], ink).curve([[60, 61], [64, 63], [68, 59]], ink).rect(45, 60, 7, 1, skin[2]).rect(60, 57, 6, 1, skin[2]);
  arm([[68, 72], [82, 66], [97, 70], [106, 64], [102, 56], [95, 58]]);
  arm([[70, 76], [84, 80], [96, 78], [112, 84], [124, 78], [122, 70], [116, 72]]);
  arm([[62, 78], [68, 90], [82, 92], [92, 101], [106, 102], [110, 96]]);
  for (const [x, y] of [[76, 71], [82, 69], [88, 70], [94, 72], [80, 82], [87, 82], [94, 81], [101, 83], [108, 85], [72, 92], [79, 93], [86, 98], [93, 103], [30, 96], [37, 95], [26, 83], [32, 85]]) p.rect(x, y, 2, 1, skin[6]);
  // It snores.
  for (const [x, y, r] of [[73, 51, 1.4], [77, 43, 2.2], [74, 32, 3]]) p.ring(x, y, r, r, sea[6]);

  // Weed, and rocks on the right.
  part(p, (l) => l.blob([[226, 118], [228, 100], [238, 92], [252, 88], [266, 92], [266, 118]], (x, y) => (x - y * 0.6 < 180 ? sea[5] : sea[4])).blob([[206, 118], [210, 108], [219, 104], [229, 108], [232, 118]], (x, y) => (x < 219 ? sea[5] : sea[4])), ink);
  for (const [x, y, n, c] of [[4, 112, 34, 4], [10, 114, 46, 5], [16, 114, 26, 4], [132, 108, 22, 4], [138, 109, 30, 5], [240, 92, 34, 5], [247, 90, 46, 4], [254, 92, 30, 5]]) { p.curve([[x, y], [x + 3, y - n * 0.35], [x - 2, y - n * 0.7], [x + 3, y - n]], sea[c], [3, 2, 1]); for (let j = 6; j < n - 4; j += 6) p.line([[x + 1, y - j], [x + (j % 12 ? 5 : -4), y - j - 3]], sea[c]); }

  // The hermit crab, out for a walk with its house on.
  p.oval(182, 108, 19, 2, sand[1]);
  for (const pts of [[[168, 101], [163, 104], [161, 108]], [[175, 102], [173, 108]], [[190, 103], [193, 108]], [[197, 102], [201, 107]]]) part(p, (l) => l.line(pts, skin[4], 2), ink);
  part(p, (l) => l.line([[166, 95], [164, 89]], skin[4]).line([[171, 94], [171, 88]], skin[4]).oval(168, 99, 6, 5, skin[4]).oval(166, 97, 3, 2, skin[5]).rect(163, 87, 3, 3, '#e6f0ee').rect(170, 86, 3, 3, '#e6f0ee').rect(163, 88, 1, 1, ink).rect(170, 87, 1, 1, ink), ink);
  p.line([[163, 101], [166, 102]], ink);
  part(p, (l) => l.line([[163, 100], [157, 97]], skin[4], 3).blob([[159, 98], [153, 97], [149, 91], [150, 85], [153, 90], [156, 90], [158, 85], [161, 90], [161, 95]], skin[5]).each((c, x, y) => (c === skin[5] && x > 157 ? skin[4] : c)), ink);
  part(p, (l) => l.blob([[163, 107], [157, 107], [153, 104], [158, 104], [155, 101], [161, 101], [165, 104]], skin[4]), ink);
  const cap = (pts) => pts.map(([x, y]) => [x + 6, y]);
  part(p, (l) => l.poly(cap([[173, 84], [190, 84], [196, 104], [168, 104]]), gold[3]).poly(cap([[173, 84], [190, 84], [191, 95], [172, 95]]), gold[5]).poly(cap([[175, 85], [188, 85], [189, 93], [174, 93]]), gold[4]).poly(cap([[190, 84], [196, 104], [189, 104], [189, 95]]), gold[2]).rect(183, 87, 1, 5, gold[1]).rect(183, 87, 3, 1, gold[1]).rect(183, 89, 3, 1, gold[1]).rect(183, 91, 3, 1, gold[1]), ink);
  return p;
};
