// Our own: the toy and stationery shop across from a school in South Korea, some years ago.
import { Pic, bands, hash, mix } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Two children at a tiny arcade machine outside a toy and stationery shop, late in the afternoon.';

const cream = '#f3ead9', beige = ['#8d8478', '#a59c8f', '#bcb5a8', '#d6cfc1', '#e6dfd1'], pink = ['#6f4a5c', '#94697c', '#b98897', '#d6a9b3', '#eccbcb'], plum = ['#3a2438', '#53345a', '#744c76', '#966997', '#b991b6'], brown = ['#4c2f2a', '#6b4337', '#865948', '#a97a60', '#c9a07d'], mag = ['#6b2350', '#a53b76', '#cf5f95', '#f09bbc'], gold = '#f6c873', glow = '#ffe9b5', ink = '#2a1a2b', blue = '#8fb3bd', green = '#7e9b78';

const STAR = (x, y, r, turn = -Math.PI / 2, k = 0.5) => Array.from({ length: 10 }, (_, i) => { const a = turn + (i * Math.PI) / 5, d = i % 2 ? r * k : r; return [x + d * Math.cos(a), y + d * Math.sin(a)]; });

export default (w, h) => {
  const p = new Pic(w, h, bands(['#b991b6', pink[3], pink[4], '#f5dcc4', glow], (x, y) => y / 58, { soft: 0.6 }));
  // The hill behind, with houses all the way up it.
  p.blob([[180, 90], [186, 52], [204, 40], [226, 34], [250, 24], [280, 26], [280, 100]], pink[2]);
  for (const [x, y, b, c] of [[196, 46, 11, 0], [209, 41, 10, 1], [222, 37, 11, 2], [236, 31, 10, 0], [248, 27, 12, 1], [203, 54, 12, 2], [218, 49, 11, 0], [232, 44, 12, 1], [247, 40, 13, 2], [212, 62, 13, 1], [228, 57, 12, 2], [243, 53, 15, 0]]) p.rect(x, y, b, 11, beige[3]).rect(x + b - 4, y, 4, 11, pink[3]).poly([[x - 1, y + 1], [x + 2, y - 3], [x + b - 2, y - 3], [x + b + 1, y + 1]], [mag[0], plum[2], brown[2]][c]).rect(x + 2, y + 4, 3, 3, c === 1 ? glow : plum[2]);

  // The street.
  p.rect(0, 92, w, h, bands([beige[2], beige[2], beige[1], beige[0]], (x, y) => (y - 92) / 24, { soft: 0.6 })).rect(0, 92, w, 1, beige[3]);
  p.rect(0, 91, 200, 3, beige[3]).rect(0, 94, 200, 1, beige[0]);
  for (const [x, y, b] of [[18, 101, 14], [66, 108, 20], [118, 112, 16], [226, 100, 18], [206, 110, 22], [160, 105, 10]]) p.rect(x, y, b, 1, beige[0]);

  // The shop: tiles, a sign with pictures on it for those who cannot read yet, a striped awning.
  part(p, (l) => l.rect(8, 18, 176, 74, brown[3]).each((c, x, y) => (y % 5 === 0 || (x + (y % 10 < 5 ? 0 : 4)) % 8 === 0 ? brown[2] : c)).rect(178, 18, 6, 74, brown[2]), ink);
  part(p, (l) => l.rect(2, 13, 188, 4, plum[2]).rect(2, 13, 188, 1, plum[4]), ink);
  part(p, (l) => l.rect(14, 19, 164, 17, cream).rect(14, 34, 164, 2, pink[3]).rect(14, 19, 164, 1, '#ffffff'), ink);
  p.poly(STAR(29, 28, 7), mag[1]).poly(STAR(28, 27, 4), mag[2]);
  part(p, (l) => l.rect(43, 23, 9, 10, blue).rect(43, 23, 2, 10, mag[1]).rect(46, 25, 5, 1, cream).rect(46, 27, 5, 1, cream).rect(46, 29, 3, 1, cream), ink);
  part(p, (l) => l.poly([[62, 25], [74, 25], [70, 30], [68, 33], [66, 30]], mag[2]).rect(62, 25, 12, 2, gold).rect(67, 22, 2, 3, plum[3]), ink);
  part(p, (l) => l.poly([[88, 22], [93, 27], [88, 32], [83, 27]], plum[3]).poly([[88, 22], [93, 27], [88, 27]], gold).poly([[88, 27], [88, 32], [83, 27]], gold), ink); p.curve([[89, 33], [94, 31], [98, 33], [102, 30]], ink).dots([[95, 30], [99, 31]], mag[1]);
  part(p, (l) => l.poly([[109, 29], [126, 22], [119, 33], [116, 29]], '#ffffff').poly([[116, 29], [126, 22], [119, 33]], beige[3]), ink);
  part(p, (l) => l.line([[142, 31], [153, 23]], gold, 3).line([[141, 32], [142, 31]], ink).line([[153, 23], [155, 22]], mag[2], 3), ink);
  part(p, (l) => l.oval(167, 27, 5, 5, blue).oval(166, 26, 2, 2, cream), ink);
  // Shop window on the left, open door in the middle.
  part(p, (l) => l.rect(16, 46, 68, 40, plum[0]).rect(18, 48, 64, 36, bands([brown[3], brown[4], glow], (x, y) => (y - 48) / 36, { soft: 0.5 })), ink);
  for (const y of [59, 71, 83]) p.rect(18, y, 64, 2, brown[1]).rect(18, y, 64, 1, brown[3]);
  for (let i = 0; i < 15; i++) { const x = 19 + i * 4, c = [mag[1], blue, plum[3], cream, green, gold][Math.floor(hash(i, 1, 1, 1) * 6)], n = 5 + Math.floor(hash(i, 2, 1, 1) * 4); if (i < 8) p.rect(x, 59 - n, 3, n, c).rect(x, 59 - n, 1, n, mix(c, '#ffffff', 0.4)).rect(x + 2, 59 - n, 1, n, ink); }
  part(p, (l) => l.poly(STAR(64, 54, 5, -1.4), gold), ink); part(p, (l) => l.oval(75, 55, 3, 3, mag[2]).oval(73, 51, 1, 1, mag[2]).oval(77, 51, 1, 1, mag[2]), ink);
  part(p, (l) => l.rect(21, 65, 13, 5, blue).rect(23, 62, 8, 3, blue).rect(25, 63, 4, 2, cream), ink); p.oval(24, 70, 1, 1, ink).oval(31, 70, 1, 1, ink);
  part(p, (l) => l.rect(40, 62, 9, 8, green).rect(42, 60, 5, 2, gold).rect(42, 64, 2, 2, cream).rect(46, 64, 2, 2, cream), ink); part(p, (l) => l.rect(56, 63, 8, 7, mag[1]).rect(56, 63, 8, 2, mag[3]), ink); part(p, (l) => l.rect(70, 61, 8, 9, plum[3]).rect(72, 63, 4, 3, cream), ink);
  for (let i = 0; i < 8; i++) part(p, (l) => l.rect(20 + i * 8, 77, 5, 5, [cream, mag[3], blue, gold][i % 4]).rect(20 + i * 8, 77, 5, 1, mag[1]), ink);
  for (const x of [38, 61]) p.line([[x, 49], [x - 12, 82]], (u, v) => ((u + v) % 3 ? cream : null));
  part(p, (l) => l.rect(92, 44, 32, 48, brown[0]).rect(95, 47, 26, 45, bands([glow, gold, brown[3], brown[2], brown[1]], (x, y) => (y - 47) / 44 + Math.abs(x - 108) * 0.012, { soft: 0.6 })), ink);
  part(p, (l) => l.poly([[104, 50], [112, 50], [115, 55], [101, 55]], mag[1]), ink); p.rect(107, 47, 2, 3, ink).rect(105, 56, 6, 2, '#ffffff');
  for (const [x, y, c] of [[97, 68, blue], [97, 75, mag[1]], [97, 82, green], [114, 70, gold], [114, 78, plum[3]]]) p.rect(x, y, 6, 6, c).rect(x, y, 6, 1, cream).rect(x, y + 6, 6, 1, brown[0]);
  // Awning.
  part(p, (l) => { for (let i = 0; i < 17; i++) { const a = 10 + i * 10.2, b = a + 10.2, m = 97, s = (v) => m + (v - m) * 1.05, c = i % 2 ? cream : mag[1]; l.poly([[a, 37], [b, 37], [s(b), 48], [s(a), 48]], c).oval((s(a) + s(b)) / 2, 48, 4.6, 3, c).rect(s(a), 47, 10, 1, i % 2 ? beige[2] : mag[0]); } }, ink);
  p.poly([[14, 53], [184, 53], [184, 55], [14, 55]], (x, y) => (x > 124 ? brown[1] : null));

  // The machines that give you a ball for a coin.
  for (const [x, y, c, d] of [[10, 86, mag[1], blue], [27, 86, plum[3], gold], [44, 86, blue, mag[2]]]) part(p, (l) => { l.rect(x, y - 2, 14, 18, c).rect(x, y - 2, 3, 18, mix(c, '#ffffff', 0.35)).rect(x + 11, y - 2, 3, 18, mix(c, ink, 0.3)).rect(x + 4, y + 3, 5, 5, cream).rect(x + 6, y + 4, 1, 3, ink).rect(x + 4, y + 10, 6, 4, ink); l.rect(x + 1, y - 17, 12, 15, '#dfe6e0'); for (const [i, [a, b]] of [[3, 13], [7, 13], [11, 13], [5, 9], [9, 9], [3, 6], [11, 6]].entries()) l.oval(x + a, y - 17 + b, 1.2, 1.2, [d, gold, mag[2], plum[3]][i % 4]); l.rect(x + 2, y - 16, 1, 6, '#ffffff').rect(x, y - 20, 14, 3, c).rect(x, y - 20, 14, 1, mix(c, '#ffffff', 0.35)); }, ink);

  // The arcade machine, made for people of eight.
  p.oval(152, 106, 34, 4, beige[0]);
  part(p, (l) => l.poly([[132, 54], [170, 54], [170, 60], [167, 62], [167, 78], [172, 82], [172, 105], [132, 105]], plum[3]).rect(164, 62, 3, 16, plum[2]).poly([[166, 82], [172, 82], [172, 105], [166, 105]], plum[2]).rect(132, 54, 38, 6, mag[1]).rect(132, 54, 38, 1, mag[3]).rect(135, 62, 29, 17, ink).poly([[131, 80], [172, 80], [174, 85], [129, 85]], beige[3]).rect(129, 85, 45, 2, beige[1]), ink);
  p.poly(STAR(151, 57, 3), glow).rect(136, 57, 8, 1, mag[3]).rect(158, 57, 8, 1, mag[3]);
  p.rect(137, 63, 25, 15, '#4d5c94').rect(137, 74, 25, 4, green).rect(141, 70, 7, 1, gold).rect(153, 68, 6, 1, gold).poly(STAR(157, 65.5, 2.6), glow).rect(143, 66, 3, 4, mag[3]).rect(138, 64, 1, 1, cream).rect(149, 64, 1, 1, cream);
  // Two children on stools. One plays and one knows better.
  for (const [x, hair, top, arm] of [[142, ink, mag[2], 1], [163, brown[1], blue, 0]]) {
    part(p, (l) => l.rect(x - 6, 100, 13, 3, mag[1]).rect(x - 6, 100, 13, 1, mag[3]).rect(x - 5, 103, 2, 8, beige[1]).rect(x + 4, 103, 2, 8, beige[0]), ink);
    part(p, (l) => { l.blob([[x - 6, 100], [x - 6, 90], [x - 3, 86], [x + 4, 86], [x + 7, 90], [x + 7, 100]], (u) => (u > x + 3 ? mix(top, ink, 0.25) : top)); if (arm) l.line([[x - 5, 90], [x - 8, 86]], top, 3).line([[x + 6, 90], [x + 8, 86]], top, 3); else l.line([[x - 5, 90], [x - 9, 82]], top, 3).rect(x - 11, 79, 2, 3, brown[4]); }, ink);
    part(p, (l) => l.oval(x, 79, 6, 6, hair).rect(x - 2, 84, 5, 3, brown[4]).rect(x - 5, 77, 1, 3, mix(hair, '#ffffff', 0.3)), ink);
  }
  part(p, (l) => l.rect(139, 90, 7, 9, gold).rect(139, 90, 7, 1, glow).rect(141, 94, 3, 3, brown[3]), ink);

  // A street lamp and its wires, a bicycle against the wall, and a cat that owns the corner.
  p.curve([[204, 10], [226, 17], [262, 12]], ink).curve([[204, 14], [230, 23], [262, 19]], ink).curve([[-2, 4], [90, 10], [204, 8]], ink).curve([[-2, 0], [100, 6], [204, 5]], plum[1]);
  part(p, (l) => l.rect(202, 0, 5, 104, beige[1]).rect(202, 0, 2, 104, beige[3]).rect(196, 7, 17, 2, brown[1]).rect(207, 16, 7, 10, beige[2]).rect(201, 66, 7, 14, gold).rect(201, 70, 7, 3, ink), ink);
  for (const x of [219, 246]) p.ring(x, 98, 8, 8, ink, 0, 2).ring(x, 98, 6, 6, beige[3]).line([[x - 5, 98], [x + 5, 98]], beige[3]).line([[x, 93], [x, 103]], beige[3]).oval(x, 98, 1, 1, ink);
  p.line([[219, 98], [226, 84], [242, 84], [231, 99], [219, 98]], mag[1], 2).line([[226, 84], [231, 99]], mag[1], 2).line([[246, 98], [241, 78]], mag[1], 2).line([[226, 85], [224, 79]], ink, 2).rect(220, 77, 9, 3, ink).line([[241, 78], [236, 76]], ink, 2);
  part(p, (l) => l.poly([[243, 77], [257, 77], [255, 87], [245, 87]], brown[3]).rect(243, 77, 14, 1, brown[4]).each((c, x, y) => (y > 78 && (x + y) % 4 === 0 ? brown[1] : c)), ink);
  part(p, (l) => l.rect(247, 69, 5, 8, cream).rect(252, 71, 3, 6, blue), ink);
  part(p, (l) => l.blob([[186, 109], [186, 101], [190, 97], [195, 98], [198, 104], [198, 110]], gold).oval(189, 95, 4, 3.4, gold).poly([[185, 94], [185, 89], [189, 92]], gold).poly([[190, 92], [193, 89], [193, 94]], gold).line([[197, 108], [203, 108], [205, 104]], gold, 2).rect(189, 103, 3, 7, cream), ink);
  p.dots([[187, 95], [191, 95]], ink).dot(189, 96, mag[1]).line([[195, 100], [197, 102]], brown[3]).line([[195, 103], [198, 105]], brown[3]);
  return p;
};
