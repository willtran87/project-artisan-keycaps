// Our own: the club holds its meeting outside. Everybody brought one.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { cloud, part, petals } from '../bits.mjs';

export const shows = 'A rabbit, a hamster and a frog at a picnic under pink trees, each with a small keyboard of its own.';

const mint = shades('#9bd6d0'), teal = shades('#25bdb0'), pink = shades('#f18ebb'), sun = shades('#fcdc93'), white = '#ffffff', ink = '#1d4f5c', cream = '#fdf3e4', blush = '#f7b9cf', shade = '#d5e8ec', wood = shades('#b98a78');
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

/** A small keyboard lying on the cloth, seen from its front edge: four rows, the near ones wider. */
function board(p, x, y, n, [body, cap, extra]) {
  part(p, (l) => {
    l.poly([[x - n * 0.45, y - 12], [x + n * 0.45, y - 12], [x + n / 2, y], [x - n / 2, y]], body[5]).rect(x - n / 2, y, n + 1, 3, body[2]);
    for (let j = 0; j < 4; j++) { const half = n * (0.42 + j * 0.012), k = 10, top = y - 11 + j * 3; for (let i = 0; i < k; i++) { const a = Math.round(x - half + (i * half * 2) / k), b = Math.round(x - half + ((i + 1) * half * 2) / k); if (j === 3 && i > 2 && i < 7) { l.rect(a, top, b - a + (i < 6 ? 1 : -1), 2, cap[5]); continue; } l.rect(a, top, b - a - 1, 2, (i === 0 && j === 0) || (i === 9 && j === 2) ? extra : (i + j) % 7 === 3 ? cap[4] : white); } }
  }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([mint[4], mint[5], mint[5], '#e3f5ee'], (x, y) => y / 62, { soft: 0.6 }));
  cloud(p, 70, 24, 44, [white, '#e3f5ee'], null, 3); cloud(p, 182, 30, 56, [white, '#e3f5ee'], null, 7);
  // Round hills, then the meadow.
  for (const [x, r, c] of [[20, 60, '#b9e4d8'], [120, 70, '#aadfd3'], [225, 64, '#b9e4d8'], [70, 46, mint[4]], [178, 50, mint[4]]]) p.oval(x, 84, r, r * 0.55, c);
  p.rect(0, 66, w, 60, bands([teal[5], teal[5], teal[4], teal[4]], (x, y) => (y - 66) / 49, { soft: 0.6 }));
  for (let x = 0; x < w; x += 4) p.rect(x, 65, 2, 1, teal[5]);
  for (let i = 0; i < 60; i++) { const x = Math.floor(hash(i, 1, 6, 1) * w), y = 70 + Math.floor(hash(i, 2, 6, 1) * 43); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? teal[3] : mint[5]); }

  // A tree at each side, in flower.
  for (const [x, f] of [[6, 1], [254, -1]]) {
    part(p, (l) => l.line(smooth([[x, 96], [x + f * 2, 70], [x - f * 2, 40], [x + f * 8, 14]]), wood[3], [12, 9, 7, 5]).each((c, a) => (a < x - 1 ? wood[4] : c)), ink);
    part(p, (l) => { for (const [a, b, r] of [[-8, 24, 15], [8, 12, 15], [22, 20, 11], [2, 28, 14], [-4, 6, 14], [20, 6, 12]]) l.oval(x + f * a, b, r, r * 0.8, pink[4]); const was = l.layer().put(l); l.each((c, a, b) => (!was.has(a + 3, b + 5) || !was.has(a, b + 6) ? pink[3] : c)); for (let i = 0; i < 26; i++) { const a = x + f * (hash(i, 1, 9, x) * 42 - 14), b = 2 + hash(i, 2, 9, x) * 30; if (l.has(a | 0, b | 0) && l.has((a | 0) + 3, (b | 0) + 3)) l.dots([[a, b], [a + 1, b], [a + 2, b], [a + 1, b - 1]], i % 4 ? pink[6] : white); } }, ink);
  }
  // Flags from tree to tree.
  const rope = Array.from({ length: 57 }, (_, i) => [30 + i * 3.6, 15 + 13 * Math.sin((i / 56) * Math.PI)]);
  for (let i = 3; i < 54; i += 5) { const [x, y] = rope[i]; part(p, (l) => l.poly([[x - 5, y + 1], [x + 6, y + 1], [x + 0.5, y + 12]], [pink[4], white, sun[4], teal[4]][((i - 3) / 5) % 4]).rect(x - 5, y + 1, 11, 1, [pink[6], mint[5], sun[6], teal[6]][((i - 3) / 5) % 4]), ink); }
  p.line(rope, ink);

  // The cloth: pink and white checks that get larger towards us.
  part(p, (l) => l.poly([[34, 82], [226, 82], [250, 116], [10, 116]], (x, y) => { const t = (y - 82) / 34, u = (x - 130) / (96 + 24 * t), a = Math.floor((u + 1) * 8), b = Math.floor(5 * t ** 0.8); return (a & 1) === (b & 1) ? pink[4] : (a & 1) || (b & 1) ? '#f9c3da' : white; }), ink);

  // The rabbit, one ear down.
  p.oval(58, 87, 21, 3, '#d9739f');
  part(p, (l) => { l.blob([[42, 87], [42, 74], [50, 64], [66, 64], [74, 74], [75, 87]], white); on(l, (t) => t.blob([[66, 60], [80, 64], [78, 92], [62, 92], [70, 78]], shade)); }, ink);
  part(p, (l) => {
    l.line(smooth([[52, 46], [48, 34], [50, 22]]), white, [9, 10, 6]).line(smooth([[66, 46], [70, 34], [79, 33], [84, 42]]), white, [9, 9, 9, 6]);
    l.line(smooth([[52, 42], [50, 34], [51, 26]]), blush, [4, 4, 2]);
    l.blob([[41, 56], [44, 47], [52, 43], [66, 43], [74, 47], [77, 56], [73, 65], [66, 69], [52, 69], [45, 65]], white); on(l, (t) => t.blob([[72, 44], [84, 48], [80, 72], [58, 72], [70, 64]], shade));
  }, ink);
  p.rect(50, 53, 3, 5, ink).dot(51, 54, white).rect(65, 53, 3, 5, ink).dot(66, 54, white).rect(58, 58, 3, 1, pink[3]).dot(59, 59, pink[3]).line([[57, 61], [59, 60], [61, 61]], ink).oval(47, 60, 2, 1, blush).oval(70, 60, 2, 1, blush);
  p.rect(58, 62, 3, 2, white).rect(59, 62, 1, 2, shade);

  // The hamster, both cheeks full.
  p.oval(130, 88, 23, 3, '#d9739f');
  part(p, (l) => { l.blob([[110, 88], [109, 74], [118, 62], [142, 62], [151, 74], [150, 88]], sun[4]); on(l, (t) => t.blob([[118, 92], [118, 76], [130, 70], [142, 76], [142, 92]], cream).blob([[144, 62], [156, 70], [154, 92], [144, 92], [147, 78]], sun[3])); }, ink);
  part(p, (l) => {
    l.oval(115, 47, 5, 5, sun[4]).oval(145, 47, 5, 5, sun[3]).oval(115, 48, 2, 2, blush).oval(145, 48, 2, 2, blush);
    l.blob([[107, 64], [111, 53], [120, 46], [140, 46], [149, 53], [153, 64], [148, 73], [130, 75], [112, 73]], sun[4]);
    on(l, (t) => t.blob([[104, 66], [112, 59], [122, 60], [130, 54], [138, 60], [148, 59], [156, 66], [150, 78], [110, 78]], cream).blob([[124, 44], [136, 44], [132, 54], [128, 54]], sun[3]));
  }, ink);
  p.rect(119, 56, 3, 5, ink).dot(120, 57, white).rect(138, 56, 3, 5, ink).dot(139, 57, white).rect(129, 61, 3, 2, pink[3]).line([[127, 65], [130, 63], [133, 65]], ink).rect(129, 65, 3, 3, white).rect(130, 65, 1, 3, shade).oval(112, 66, 3, 2, blush).oval(148, 66, 3, 2, blush);

  // The frog, very pleased.
  p.oval(202, 87, 23, 3, '#d9739f');
  part(p, (l) => { l.blob([[184, 88], [183, 74], [192, 64], [212, 64], [221, 74], [220, 88]], teal[4]); on(l, (t) => t.blob([[191, 92], [191, 76], [202, 70], [213, 76], [213, 92]], '#e3f5ee')); l.oval(182, 85, 6, 4, teal[4]).oval(222, 85, 6, 4, teal[3]); }, ink);
  part(p, (l) => {
    l.oval(189, 48, 7, 7, teal[4]).oval(215, 48, 7, 7, teal[4]).blob([[180, 60], [185, 51], [194, 48], [210, 48], [219, 51], [224, 60], [219, 69], [202, 72], [185, 69]], teal[4]);
    on(l, (t) => t.blob([[218, 48], [230, 54], [224, 76], [200, 76], [218, 66]], teal[3]).blob([[186, 74], [190, 67], [202, 66], [214, 67], [218, 74]], '#e3f5ee')); l.rim((c) => (c === teal[4] ? teal[5] : c));
    l.oval(189, 48, 4, 4, white).oval(215, 48, 4, 4, white);
  }, ink);
  p.rect(188, 46, 4, 5, ink).dot(189, 47, white).rect(214, 46, 4, 5, ink).dot(215, 47, white).curve([[188, 60], [194, 64], [202, 65], [210, 64], [216, 60]], ink).oval(199, 51, 2, 1, teal[2]).oval(205, 53, 1.4, 1, teal[2]).oval(184, 65, 1.4, 1, teal[2]).dot(200, 57, ink).dot(204, 57, ink);

  // Three keyboards, and paws on them.
  board(p, 59, 101, 48, [pink, pink, sun[4]]); board(p, 130, 104, 54, [teal, mint, pink[4]]); board(p, 202, 101, 48, [sun, sun, teal[4]]);
  for (const [x, c, y] of [[46, white, 88], [72, white, 88], [114, sun[4], 90], [146, sun[3], 90], [188, teal[5], 88], [216, teal[4], 88]]) part(p, (l) => l.oval(x, y, 4, 3, c), ink);
  // Something to eat: a cake with a cherry, and tea.
  part(p, (l) => l.poly([[90, 90], [100, 90], [98, 98], [92, 98]], sun[3]).oval(95, 88, 6, 4, pink[5]).oval(94, 86, 3, 2, white).rect(94, 82, 3, 3, '#e2456f'), ink);
  part(p, (l) => { l.ring(176, 95, 3, 3, white, 0, 2).rect(163, 89, 11, 10, white).rect(171, 89, 3, 10, shade).rect(163, 89, 11, 2, sun[3]).rect(163, 94, 11, 1, teal[4]); }, ink);
  petals(p, 34, [pink[5], white, pink[6]], 8, (x, y) => (x < 38 || x > 228 || y < 40) && y > 24);
  return p;
};
