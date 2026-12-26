// Our own: the pageant. A keyboard with a sash is on the turntable, and the judges have made up their minds.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A keyboard in a sash and crown wins the pageant, though one of the three judges is not convinced.';

const ink = '#0f140f', night = '#1a211a', dark = '#273128', leaf = shades('#576a58'), sage = shades('#adb48d'), lime = shades('#bde791'), pale = '#e6f7c8', gold = shades('#d9b45a'), coral = shades('#d9705a'), skin = ['#c98f68', '#8a5a3e', '#e2b48c'];

/** A keyboard standing up on its long edge and facing us, `k` dots to a key. */
function board(p, x, y, k, body, cap, accent) {
  part(p, (l) => {
    const w = 15 * k + 4, h = 5 * k + 4;
    l.rect(x, y, w, h, body[3]).rect(x, y, w, 1, body[5]).rect(x, y + h - 2, w, 2, body[2]);
    [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25], [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]].forEach((row, j) => { let at = 0; row.forEach((u, i) => { const a = Math.round(x + 2 + at * k), b = Math.round(x + 2 + (at + u) * k) - 1, t = y + 2 + j * k, c = (j === 0 && i === 0) || (j === 2 && i === row.length - 1) ? accent : u > 1 && u < 6 ? shadesOf(cap) : cap; l.rect(a, t, b - a, k - 1, c[2]).rect(a, t, b - a, Math.max(1, k - 2), c[4]).rect(a, t, b - a, 1, c[5]); at += u; }); });
  }, ink);
}
const shadesOf = (c) => [c[0], c[0], c[1], c[2], c[3], c[4], c[5]];

export default (w, h) => {
  const p = new Pic(w, h, night);
  // The back of the stage: curtains in folds, darker away from the middle.
  for (let x = 0; x < w; x++) { const f = Math.sin(x / 2.6 + Math.sin(x / 17) * 2), c = f > 0.55 ? leaf[3] : f > -0.35 ? leaf[2] : leaf[1]; p.rect(x, 0, 1, 80, Math.abs(x - 130) > 96 ? (f > 0.55 ? leaf[2] : f > -0.35 ? leaf[1] : dark) : c); }
  // Three beams from lamps on a rail, the middle one for the winner.
  const up = (c) => ({ [dark]: leaf[1], [leaf[1]]: leaf[2], [leaf[2]]: leaf[3], [leaf[3]]: leaf[4] })[c] ?? c, bright = (c) => mix(up(c), lime[5], 0.3);
  const beam = (x, a, b, lit) => p.poly([[x - 3, 9], [x + 3, 9], [b, 74], [a, 74]], (u, v) => lit(p.get(u, v), u, v));
  beam(52, 8, 70, up); beam(208, 190, 252, up); beam(130, 78, 182, (c, x, y) => (y < 42 || (y < 48 && (x + y) % 2) ? bright(c) : mix(up(c), lime[5], 0.18)));
  p.rect(0, 3, w, 2, ink).rect(0, 4, w, 1, leaf[3]);
  for (let x = 26; x < w; x += 26) part(p, (l) => l.rect(x - 1, 3, 2, 3, leaf[4]).poly([[x - 3, 5], [x + 4, 5], [x + 5, 10], [x - 4, 10]], dark).rect(x - 3, 10, 7, 1, [52, 130, 208].includes(x) ? pale : leaf[3]), ink);

  // Fan palms in tubs, behind the rivals.
  for (const [x, y, n] of [[24, 58, 1], [236, 58, -1]]) for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.02 + i * 0.12), r = 34 - Math.abs(i - 4) * 1.5, tip = [x + n * r * Math.cos(a), y + r * Math.sin(a)], side = [-Math.sin(a) * 4, Math.cos(a) * 4]; part(p, (l) => l.poly([[x, y], [tip[0] * 0.75 + x * 0.25 + side[0], tip[1] * 0.75 + y * 0.25 + side[1]], tip, [tip[0] * 0.75 + x * 0.25 - side[0], tip[1] * 0.75 + y * 0.25 - side[1]]], i % 2 ? leaf[3] : leaf[4]).line([[x, y], tip], leaf[1]), ink); }

  // The floor of the stage and its front edge with footlights.
  p.rect(0, 74, w, h, bands([leaf[4], leaf[3], leaf[2]], (x, y) => (y - 74) / 20 + Math.abs(x - 130) / 420, { soft: 0.7 })).rect(0, 74, w, 1, leaf[1]);
  for (let i = -9; i < 10; i++) p.line([[130 + i * 15, 75], [130 + i * 21, 93]], leaf[2]);
  p.rect(0, 93, w, h, dark).rect(0, 93, w, 2, sage[4]).rect(0, 95, w, 1, ink);
  for (let x = 13; x < w; x += 26) p.rect(x - 2, 90, 5, 3, ink).rect(x - 1, 90, 3, 1, pale);

  // The rivals, each on a plinth: one with an orchid, one with a bow tie.
  for (const [x, c, cap] of [[13, coral, shades('#e6dcc4')], [198, sage, leaf]]) {
    part(p, (l) => l.rect(x + 4, 75, 41, 8, sage[3]).rect(x + 4, 75, 41, 1, sage[5]).rect(x + 38, 76, 7, 7, sage[2]).rect(x + 1, 83, 47, 4, sage[4]).rect(x + 1, 86, 47, 1, sage[2]), ink);
    board(p, x, 55, 3, c, cap, gold);
  }
  const petal = '#e9b3cf', white = '#f7f0dc';
  const orchid = (x, y) => part(p, (l) => l.oval(x - 4, y - 1, 3, 2.4, petal).oval(x + 4, y - 1, 3, 2.4, petal).oval(x, y - 4, 2, 2.6, white).oval(x - 3, y + 3, 1.6, 2, white).oval(x + 3, y + 3, 1.6, 2, white).rect(x - 1, y, 3, 3, '#a63f7c').dot(x, y, gold[5]), ink);
  orchid(19, 54);
  part(p, (l) => l.poly([[215, 71], [222, 74], [215, 78]], coral[4]).poly([[230, 71], [223, 74], [230, 78]], coral[3]).rect(221, 73, 3, 4, coral[5]), ink);

  // The turntable, and the winner on it.
  part(p, (l) => l.oval(130, 84, 50, 6, sage[2]).rect(80, 80, 101, 4, sage[2]).oval(130, 80, 50, 6, sage[5]).oval(130, 80, 46, 4, lime[5]), ink);
  for (let i = 0; i < 13; i++) { const a = Math.PI * (0.06 + i * 0.0735); p.rect(Math.round(129 + 48 * Math.cos(a)), Math.round(82 + 6 * Math.sin(a)), 2, 2, pale); }
  p.oval(130, 78, 38, 2, sage[4]);
  part(p, (l) => l.poly([[106, 72], [111, 72], [109, 79], [103, 79]], gold[3]).poly([[149, 72], [154, 72], [157, 79], [151, 79]], gold[2]), ink);
  board(p, 91, 43, 5, leaf, lime, gold);
  // Its sash, its rosette and its crown.
  const sash = p.layer().poly([[95, 42], [111, 42], [167, 72], [151, 72]], (x, y) => { const d = y - 42 - (x - 95) * 30 / 56; return d > -1.6 || d < -7 ? white : coral[4]; });
  p.put(sash, 0, 0, { only: (x, y) => x > 90 && x < 170 && y > 42 && y < 72 });
  part(p, (l) => l.poly([[152, 72], [157, 72], [155, 83], [152, 80], [149, 82]], coral[3]).poly([[158, 72], [163, 72], [166, 82], [162, 80], [159, 83]], coral[4]).oval(157, 69, 6, 6, gold[4]).oval(157, 69, 4, 4, white).rect(156, 67, 3, 4, coral[4]), ink);
  part(p, (l) => l.poly([[121, 42], [119, 32], [125, 37], [130, 29], [136, 37], [142, 32], [140, 42]], gold[4]).rect(121, 40, 20, 2, gold[3]).rect(121, 38, 20, 1, gold[6]).rect(129, 36, 3, 3, coral[4]).rect(129, 27, 3, 3, pale).rect(118, 30, 3, 3, pale).rect(141, 30, 3, 3, pale), ink);
  for (const [x, y] of [[86, 36], [176, 40], [103, 27], [164, 24], [181, 62], [79, 58]]) p.line([[x - 2, y], [x + 2, y]], lime[6]).line([[x, y - 2], [x, y + 2]], lime[6]).dot(x, y, white);

  // Heads in the dark in front of the stage, with the light on their hair.
  part(p, (l) => { for (let i = 0; i < 15; i++) { const x = 5 + i * 18 + hash(i, 1, 2, 2) * 6, y = 104 + hash(i, 2, 2, 2) * 5; l.oval(x, y, 5, 6, dark).blob([[x - 11, 122], [x - 9, y + 9], [x, y + 5], [x + 9, y + 9], [x + 11, 122]], dark); } l.rim(() => leaf[4]); }, ink);

  // The three judges, their backs to us and their scores up.
  const TEN = ['010 111', '110 101', '010 101', '010 101', '111 111'], THREE = ['1110', '0010', '0110', '0010', '1110'];
  [[72, 90, -1, TEN], [128, 144, 1, TEN], [186, 170, -1, THREE]].forEach(([x], i) => {
    const px = x + 17, top = [coral, gold, lime][i], hair = ['#2b2321', '#6b4a35', '#2b2321'][i], digits = i === 2 ? THREE : TEN, y = 99;
    part(p, (l) => l.line([[x + 9, 112], [px - 1, 103]], top[3], [7, 5]).oval(px - 1, 101, 2.6, 2.6, skin[i]).rect(px - 1, 90, 2, 12, gold[3]), ink);
    part(p, (l) => l.oval(px, 86, 8, 8, white).ring(px, 86, 7, 7, top[4]), ink);
    digits.forEach((row, j) => [...row].forEach((c, k) => c === '1' && p.dot(px - (i === 2 ? 1 : 3) + k, 84 + j, ink)));
    part(p, (l) => l.blob([[x - 17, 124], [x - 14, y + 12], [x - 6, y + 8], [x + 6, y + 8], [x + 14, y + 12], [x + 17, 124]], top[4]).each((c, u) => (u > x + 9 ? top[3] : c)).rect(x - 3, y + 5, 7, 5, skin[i]).blob([[x - 7, y], [x - 5, y - 7], [x, y - 9], [x + 6, y - 7], [x + 8, y], [x + 5, y + 6], [x, y + 8], [x - 5, y + 6]], hair).curve([[x - 5, y - 4], [x - 2, y - 7], [x + 2, y - 7]], leaf[4]), ink);
  });
  return p;
};
