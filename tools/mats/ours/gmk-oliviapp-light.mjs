// Our own: black ironwork like lace on a pink house, and its shadow on the wall behind it.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, round_ } from '../bits.mjs';

export const shows = 'A pink house with balconies of black iron lace, a rose by the door, and a pigeon minding a parcel.';

const ink = '#2f2c2c', coal = '#45403f', stone = '#746d69', shade = '#bba7a4', shadow = '#c9afaa', wall = '#dcc3be', light = '#e8d3cd', pale = '#f3e6e0', white = '#fdf7f2', glass = ['#5b5a60', '#716f75', '#918c90'], rose = shades('#c8707a'), gold = shades('#c98f74'), leaf = shades('#6f7f6a');
const { cos, sin, PI, round } = Math;

/** A curl of iron from (x, y): `s` is which way it turns, `v` 1 for down and -1 for up. */
const scroll = (l, x, y, r, s, v, c) => l.line(Array.from({ length: 26 }, (_, i) => { const t = i / 25, k = r * (1 - 0.78 * t), a = -PI / 2 + t * 1.5 * 2 * PI; return [x + s * k * cos(a), y + v * k * sin(a)]; }), c);
/** A quarter of one panel of the railing: a curl in the corner, and petals round the middle. */
const LACE = `
.kkk......
k...k...kk
k.k.k..k..
k.kk...k..
.k.....k..
..kkkk..k.
.k....kk.k
k.......kk`;
/** A railing of `n` panels, each 21 dots wide and 25 high. */
function railing(p, x, y, n, c) {
  const l = p.layer(), wide = n * 21;
  l.rect(x - 1, y, wide + 3, 2, c).rect(x - 1, y + 4, wide + 3, 1, c).rect(x - 1, y + 23, wide + 3, 2, c);
  for (let i = 0; i <= n; i++) l.rect(x + i * 21, y, 1, 25, c);
  for (let i = 0; i < n; i++) {
    const q = new Pic(10, 8).stamp(0, 0, LACE, { k: c }), u = x + i * 21 + 1;
    l.put(q, u, y + 6).put(q, u + 10, y + 6, { flip: true }).put(q, u, y + 14, { over: true }).put(q, u + 10, y + 14, { flip: true, over: true });
    for (let k = 3; k < 20; k += 3) l.rect(x + i * 21 + k, y + 2, 1, 2, c);
  }
  p.put(l);
}
/** Roses: a green cloud with flowers on it, small ones and full ones. */
function roses(p, spots, seed) {
  part(p, (l) => { for (const [x, y, r] of spots) for (let i = 0; i < 7; i++) { const a = hash(i, x, seed, 1) * 2 * PI, d = r * hash(i, y, seed, 2); l.oval(x + cos(a) * d, y + sin(a) * d * 0.8, 3, 2, leaf[i % 3 ? (i % 2 ? 4 : 3) : 5], a); } }, ink);
  for (const [x, y, r] of spots) for (let i = 0; i < Math.max(1, round(r / 2.4)); i++) { const a = i * 2.4 + x, d = i ? r * 0.72 : 0, u = round(x + cos(a) * d), v = round(y + sin(a) * d * 0.8); p.oval(u, v, 2.4, 2.2, rose[3]).oval(u - 0.4, v - 0.4, 1.6, 1.4, rose[5]).dot(u, v, rose[2]).dot(u - 1, v - 1, rose[6]); }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([light, wall, wall], (x, y) => (x + y * 1.6) / 380, { soft: 0.6 }));
  // The street floor has joints like stone; a moulding runs above it.
  for (let y = 78; y < 104; y += 8) p.rect(0, y, w, 1, shadow);
  for (let y = 70, k = 0; y < 104; y += 8, k++) for (let x = (k % 2) * 13 + 4; x < w; x += 26) p.rect(x, y, 1, 8, shadow);
  // French windows upstairs, with shutters.
  const tall = (x, y, n, high, rail) => {
    p.rect(x - 9, y + 3, n + 24, high, shadow);
    for (const u of [x - 10, x + n + 2]) part(p, (l) => { l.rect(u, y + 1, 8, high - 1, stone).rect(u, y + 1, 1, high - 1, shade); for (let v = y + 4; v < y + high - 2; v += 3) l.rect(u + 2, v, 5, 1, coal); }, ink);
    part(p, (l) => l.rect(x - 1, y - 2, n + 2, high + 2, white).rect(x + 1, y, n - 2, high, (a, b) => (a - x + (b - y) * 0.5 < n * 0.5 ? glass[1] : glass[0])), ink);
    part(p, (l) => l.rect(x - 4, y - 5, n + 8, 3, pale).rect(x - 4, y - 3, n + 8, 1, shade), ink);
    for (const s of [0, 1]) for (let v = y; v < y + high; v++) { const k = round(5 + 2 * sin((v - y) / 9)); for (let i = 0; i < k; i++) p.dot(s ? x + n - 2 - i : x + 1 + i, v, i % 3 === 2 && v < rail ? shade : pale); if (v >= rail) p.rect(x + 1, v, n - 2, 1, pale); }
    p.rect(x + round(n / 2) - 1, y, 2, high, white).rect(x + 1, y + 17, n - 2, 1, white).rect(x + 1, y + 34, n - 2, 1, white);
  };
  tall(22, 10, 22, 54, 38); tall(74, 10, 22, 54, 38); tall(212, 8, 22, 44, 26);

  // The long balcony: shadow first, then the slab on its brackets, then the lace.
  p.rect(0, 70, 122, 3, shadow); part(p, (l) => l.rect(2, 64, 114, 5, pale).rect(2, 64, 114, 1, white).rect(2, 67, 114, 2, shade), ink);
  for (const x of [12, 59, 106]) { part(p, (l) => l.line(smooth([[x, 69], [x, 82], [x - 1, 85]]), ink, 2), null); scroll(p, x + 5, 74, 4.4, 1, 1, ink); scroll(p, x - 5, 74, 4.4, -1, 1, ink); }
  railing(p, 6, 39, 5, ink);
  roses(p, [[10, 38, 6], [30, 40, 5], [58, 37, 7], [68, 40, 5], [104, 39, 6]], 3);
  // The small one over the lamp side.
  part(p, (l) => l.rect(197, 52, 52, 4, pale).rect(197, 52, 52, 1, white).rect(197, 55, 52, 1, shade), ink);
  railing(p, 202, 27, 2, ink);

  // A window below the balcony, with a box of flowers.
  part(p, (l) => l.rect(24, 80, 40, 20, white).rect(26, 82, 36, 18, (x, y) => (x + y < 125 ? glass[2] : glass[1])), ink);
  for (let x = 26; x < 62; x++) p.rect(x, 82, 1, 4 + (x % 6 < 3 ? 2 : 1), x % 6 === 5 ? shade : pale);
  p.rect(43, 82, 2, 18, white);
  roses(p, [[28, 96, 4], [37, 95, 5], [47, 96, 4], [57, 95, 5]], 5);
  part(p, (l) => l.rect(21, 99, 46, 6, coal).rect(21, 99, 46, 1, stone), ink);

  // The door: black, with iron flowers over its glass, under a round light.
  part(p, (l) => l.rect(165, 46, 32, 60, pale).oval(181, 46, 16, 14, pale).rect(193, 46, 4, 60, shade), ink);
  part(p, (l) => l.oval(181, 47, 12, 10, (x, y) => (y > 46 ? null : glass[2])), ink);
  for (let i = 1; i < 6; i++) p.line([[181, 46], [181 - cos((i / 6) * PI) * 12, 46 - sin((i / 6) * PI) * 10]], ink); p.oval(181, 46, 3, 3, ink);
  part(p, (l) => l.rect(169, 49, 24, 56, coal).rect(169, 49, 24, 1, stone).rect(171, 52, 8, 30, glass[2]).rect(183, 52, 8, 30, glass[1]).rect(180, 49, 1, 56, ink).rect(171, 86, 8, 15, ink).rect(172, 87, 7, 14, coal).rect(183, 86, 8, 15, ink).rect(184, 87, 7, 14, coal), ink);
  for (const x of [175, 187]) { for (const y of [57, 67, 77]) { p.ring(x, y, 3, 4, ink); p.line([[x, y - 4], [x, y + 4]], ink).line([[x - 3, y], [x + 3, y]], ink); } }
  p.rect(178, 83, 1, 4, gold[5]).rect(182, 83, 1, 4, gold[5]).rect(171, 103, 20, 2, gold[3]);

  // The rose that has been growing up beside it for longer than anybody has lived here.
  part(p, (l) => l.curve([[205, 107], [203, 92], [207, 78], [201, 66], [204, 54], [194, 40], [180, 31], [162, 34]], leaf[2], [4, 3, 3, 2]).curve([[206, 78], [214, 70], [226, 68], [240, 62]], leaf[2], 2), ink);
  roses(p, [[205, 92, 5], [207, 80, 6], [200, 68, 5], [204, 56, 5], [197, 43, 7], [186, 33, 7], [173, 32, 6], [162, 36, 6], [218, 69, 6], [231, 66, 6], [243, 61, 5]], 8);

  // A lamp on a curled arm.
  part(p, (l) => l.line([[147, 40], [147, 62]], ink, 2), null);
  p.line([[147, 44], [134, 44]], ink); scroll(p, 142, 49, 4, -1, 1, ink); scroll(p, 141, 40, 3, 1, -1, ink);
  p.oval(133, 60, 5, 8, shadow);
  part(p, (l) => l.poly([[127, 49], [140, 49], [138, 61], [129, 61]], (x) => (x < 131 ? white : x > 136 ? '#e9c9a0' : '#fbe7c0')).rect(128, 61, 11, 2, coal).poly([[125, 49], [133, 44], [142, 49]], coal).rect(133, 49, 1, 12, coal), ink);

  // Pavement and steps.
  p.rect(0, 106, w, 9, shade).rect(0, 106, w, 1, ink).rect(0, 107, w, 1, light);
  for (let x = 12; x < w; x += 31) p.line([[x, 108], [x - 5, 114]], '#a08c89'); p.rect(0, 111, w, 1, '#a08c89');
  part(p, (l) => l.rect(160, 105, 42, 3, pale).rect(160, 107, 42, 1, shade).rect(156, 108, 50, 4, pale).rect(156, 111, 50, 1, shade), ink);

  // The bicycle against the wall, its shadow, and the basket.
  const wheel = (x, y, c) => { p.ring(x, y, 11, 11, c, 0, 2); if (c === ink) { p.ring(x, y, 9.4, 9.4, gold[4]); for (const [a, b] of round_(x, y, 8.5, 8, 0.2)) p.line([[x, y], [a, b]], stone); p.oval(x, y, 1, 1, ink); } };
  wheel(100, 98, shadow); wheel(138, 98, shadow); wheel(96, 98, ink); wheel(134, 98, ink);
  for (const [k, wide] of [[ink, 4], [gold[5], 2]]) p.line([[96, 98], [107, 80], [127, 80]], k, wide).line([[107, 80], [113, 98], [96, 98]], k, wide).line([[113, 98], [128, 83]], k, wide).line([[134, 98], [126, 74]], k, wide);
  p.line([[107, 80], [105, 75]], ink, 2).line([[126, 74], [120, 71], [116, 74]], ink, 2); part(p, (l) => l.blob([[98, 73], [104, 72], [111, 74], [106, 77], [100, 76]], coal), ink); p.oval(113, 98, 3, 3, ink).dot(113, 98, gold[5]).line([[113, 98], [117, 103], [120, 103]], ink);
  part(p, (l) => l.line([[138, 77], [150, 60]], gold[6], 4).line([[140, 72], [142, 73]], gold[4]).line([[143, 68], [145, 69]], gold[4]).line([[146, 64], [148, 65]], gold[4]), ink);
  roses(p, [[133, 74, 4], [140, 76, 3]], 9);
  part(p, (l) => l.poly([[127, 77], [147, 77], [144, 88], [130, 88]], (x, y) => ((x >> 1) + (y >> 1)) % 2 ? gold[4] : gold[5]).rect(126, 76, 22, 2, gold[6]), ink);

  // The parcel, with a keycap on its label, and its guard.
  part(p, (l) => l.rect(208, 97, 28, 14, gold[5]).rect(208, 97, 28, 1, gold[6]).rect(231, 98, 5, 13, gold[3]).rect(219, 97, 4, 14, pale).rect(211, 101, 6, 6, white), ink);
  p.rect(212, 102, 4, 4, rose[4]).rect(213, 102, 2, 2, rose[6]);
  part(p, (l) => l.blob([[213, 92], [217, 87], [221, 87], [229, 90], [237, 94], [229, 96], [219, 97], [214, 96]], stone).oval(215, 85, 3, 3, coal).poly([[212, 85], [208, 87], [212, 87]], gold[5]).blob([[220, 90], [228, 91], [233, 94], [224, 95]], shade).line([[223, 91], [226, 95]], coal).line([[227, 91], [230, 95]], coal).rect(214, 88, 4, 2, '#8d7f98'), ink);
  p.dot(214, 84, '#f0b36a');
  return p;
};
