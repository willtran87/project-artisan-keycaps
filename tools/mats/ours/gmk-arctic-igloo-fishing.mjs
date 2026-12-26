// Our own: the igloo from the inside, with the fishing hole in the floor and the fish going elsewhere.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Inside a lamplit igloo, a seal comes up through the fishing hole with the only fish of the day.';

const ice = ['#5b5f94', '#7379ab', '#8f98c5', '#aeb4d4', '#c9cde3', '#e4e4f0', '#ffffff'], plum = shades('#5c4e67'), ink = '#2a2236', warm = ['#f3d9c4', '#ffe7bd', '#fff4d8'], flame = '#ffc85e', red = shades('#cf6650'), teal = shades('#4d8f95'), skin = ['#e0a684', '#c58666'], fur = shades('#a5846c');
const { sin, hypot, atan2, floor, round, abs, PI } = Math;

export default (w, h) => {
  const lampX = 154, lampY = 80, p = new Pic(w, h, ice[2]);
  // The wall: rings of blocks round the top of the dome, each block one colour, warm near the lamp.
  const top = -46, ringOf = (x, y) => (hypot((x - 130) * 0.62, y - top) - 40) / 14.5;
  p.all((x, y) => {
    const t = ringOf(x, y), k = floor(t), a = atan2((x - 130) * 0.62, y - top) / PI + 0.5, n = 13 + k * 2, b = a * n + (k % 2) * 0.5, i = floor(b), f = t - k, g = b - i, thin = 0.075 * (n / 13);
    const far = hypot(((i + 0.5 - (k % 2) * 0.5) / n - 0.5) * 340 - 24, (k - 4) * 15 - 10) + hash(i, k, 7, 3) * 26;
    const c = far < 30 ? 6 : far < 48 ? 5 : far < 74 ? 4 : far < 106 ? 3 : 2, tone = far < 30 ? warm[1] : far < 48 ? warm[0] : ice[c];
    return f < 0.08 || g < thin ? (far < 48 ? ice[3] : ice[Math.max(0, c - 2)]) : f < 0.17 ? (far < 48 ? warm[2] : ice[Math.min(6, c + 1)]) : tone;
  });

  // The way out: a round tunnel, the night in it, and somebody who smelled the fish.
  part(p, (l) => l.blob([[196, 90], [197, 56], [208, 38], [226, 33], [244, 39], [254, 57], [255, 90]], (x, y) => { const t = (atan2(y - 86, x - 226) / PI) * 11 + 11.5; return t - floor(t) < 0.09 ? ice[1] : floor(t) % 2 ? ice[4] : ice[3]; }).blob([[203, 90], [204, 60], [212, 46], [226, 41], [240, 47], [247, 60], [248, 90]], plum[1]), ink);
  const out = p.layer().blob([[208, 90], [209, 62], [216, 51], [226, 47], [236, 51], [243, 62], [244, 90]], '#3a3a68'); p.put(out);
  stars(p, 260, [ice[6], ice[6], ice[2]], 9, (x, y) => out.has(x, y) && out.has(x + 2, y - 2) && y < 66);
  for (let x = 206; x < 246; x++) for (let y = round(72 + 3 * sin(x / 7)); y < 90; y++) if (out.has(x, y)) p.dot(x, y, y < 76 ? ice[3] : ice[2]);
  part(p, (l) => {
    l.poly([[214, 62], [215, 49], [223, 57]], ice[1]).poly([[229, 57], [237, 49], [238, 62]], ice[1]);
    l.blob([[212, 94], [212, 68], [217, 58], [226, 55], [235, 58], [240, 68], [240, 94]], ice[1]).blob([[215, 74], [218, 66], [224, 68], [226, 60], [228, 68], [234, 66], [237, 74], [232, 82], [226, 85], [220, 82]], ice[6]).blob([[218, 94], [221, 84], [226, 86], [231, 84], [234, 94]], ice[6]);
  }, ink);
  p.poly([[216, 60], [217, 54], [220, 58]], plum[4]).poly([[232, 58], [236, 54], [236, 60]], plum[4]).rect(219, 69, 3, 3, ink).rect(231, 69, 3, 3, ink).dot(219, 69, ice[6]).dot(231, 69, ice[6]).oval(226, 76, 2.4, 1.6, ink).rect(226, 78, 1, 2, ink).rect(222, 80, 9, 1, ink).rect(225, 81, 4, 4, red[5]).rect(227, 82, 1, 3, red[3]);

  // The floor.
  p.poly([[-1, 90], [40, 86], [200, 86], [w, 90], [w, h], [-1, h]], bands([ice[5], ice[4], ice[3]], (x, y) => (y - 86) / 32 + 0.0016 * abs(x - lampX), { soft: 0.6 })).line([[0, 90], [40, 86], [200, 86], [w, 90]], ice[1]);
  for (const [x, y, n] of [[12, 108, 16], [128, 110, 22], [60, 112, 12], [196, 108, 20], [232, 100, 16], [150, 102, 10]]) p.rect(x, y, n, 1, ice[3]).rect(x + 3, y + 1, n - 7, 1, ice[6]);

  // A line across the top with the washing on it.
  const line = (x) => 11 + 11 * sin(((x + 4) / 208) * PI); p.line(Array.from({ length: 53 }, (_, i) => [i * 4, line(i * 4)]), ink);
  const hang = (x, art) => p.stamp(x, round(line(x + 4)), art, { i: ink, r: red[4], d: red[2], t: teal[4], s: teal[2], w: ice[6], g: ice[4], y: flame });
  const SOCK = `
.yiiiy..
irrrrdi.
iwwwwgi.
irrrrdi.
iwwwwgi.
irrrrdii
irrrrrddi
.irrrrddi
..iiiiii.`, MITT = `
.yiiiiy..
.iwwwgi..
.itttsii.
itttttsti
ittttssti
ittttssi.
ittttsi..
.iiiii...`;
  for (const [x, a] of [[6, SOCK], [18, SOCK], [52, MITT], [64, MITT], [100, SOCK], [112, SOCK], [172, SOCK]]) hang(x, a);

  // The bench of snow, with furs, and the rod's owner.
  part(p, (l) => l.poly([[-2, 80], [52, 80], [56, 100], [-2, 104]], ice[4]).rect(-2, 80, 54, 2, ice[6]), ink);
  part(p, (l) => l.blob([[-4, 76], [24, 74], [50, 76], [56, 84], [50, 91], [40, 87], [30, 92], [18, 87], [6, 93], [-4, 88]], fur[4]).each((c, x, y) => (y > 85 ? fur[3] : (x + y * 2) % 11 === 0 ? fur[2] : c)), ink);
  part(p, (l) => l.line([[36, 77], [54, 78], [56, 96]], plum[3], [9, 8, 7]).poly([[52, 95], [60, 95], [65, 101], [52, 101]], fur[5]), ink);
  part(p, (l) => l.blob([[22, 80], [20, 64], [25, 53], [36, 51], [44, 56], [46, 70], [46, 80]], red[4]).each((c, x) => (x > 41 ? red[3] : c)).rect(21, 72, 26, 2, ice[6]).rect(21, 76, 26, 2, ice[6]), ink);
  for (let x = 23; x < 46; x += 4) p.rect(x, 67, 2, 2, ice[6]);
  part(p, (l) => l.oval(35, 41, 9, 9, skin[0]).rect(27, 33, 4, 14, plum[2]).poly([[25, 38], [44, 36], [44, 32], [38, 26], [30, 27], [25, 32]], teal[4]).rect(25, 36, 20, 4, ice[6]).blob([[26, 39], [32, 39], [32, 50], [27, 50]], teal[3]).oval(34, 24, 3, 3, ice[6]), ink);
  p.rect(37, 41, 2, 3, ink).rect(42, 41, 2, 3, ink).rect(36, 39, 3, 1, plum[1]).rect(42, 39, 3, 1, plum[1]).oval(41, 48, 1, 1, ink).rect(35, 45, 2, 1, red[5]);
  p.line([[56, 69], [104, 40]], ink, 2).line([[56, 68], [104, 39]], fur[5]);
  part(p, (l) => l.line([[36, 58], [45, 68], [55, 68]], red[4], [7, 6, 5]).oval(57, 68, 3, 3, teal[4]), ink);
  part(p, (l) => l.rect(4, 68, 13, 10, teal[3]).rect(4, 68, 4, 10, teal[4]).rect(3, 67, 15, 2, teal[5]).ring(10, 67, 6, 6, ink).rect(5, 67, 11, 1, plum[1]), ink);

  // The hole, the seal, and the fish at the other end of the line.
  p.oval(98, 103, 32, 8, ice[6]).oval(98, 102, 29, 6.4, ice[1]).oval(98, 103, 27, 5, '#33406f'); p.rect(74, 103, 10, 1, ice[2]).rect(114, 104, 8, 1, ice[2]);
  part(p, (l) => {
    l.blob([[81, 106], [80, 94], [82, 82], [86, 73], [93, 68], [105, 68], [112, 73], [116, 82], [118, 94], [117, 106]], plum[5]).each((c, x, y) => (x > 110 ? plum[4] : x + y < 162 ? plum[6] : c));
    for (const [x, y] of [[90, 98], [97, 100], [104, 97], [109, 101], [86, 102]]) l.rect(x, y, 3, 2, plum[4]);
  }, ink);
  p.rect(83, 105, 34, 2, '#33406f').rect(79, 104, 40, 1, ice[4]);
  for (const x of [88, 108]) p.oval(x, 77, 2.4, 3, ink).rect(x - 1, 75, 2, 2, ice[6]);
  p.oval(94, 85, 5, 4, ice[4]).oval(103, 85, 5, 4, ice[4]).rect(96, 80, 6, 2, ink).rect(97, 82, 4, 1, ink);
  for (const [a, b] of [[[88, 83], [77, 80]], [[88, 85], [77, 85]], [[109, 83], [120, 80]], [[109, 85], [120, 85]]]) p.line([a, b], ice[6]);
  part(p, (l) => l.blob([[78, 91], [86, 86], [100, 86], [112, 90], [100, 95], [86, 95]], red[4]).each((c, x, y) => (y > 92 ? warm[1] : y < 88 ? red[5] : c)).poly([[110, 90], [120, 84], [118, 91], [121, 97]], red[3]).poly([[92, 87], [98, 82], [102, 87]], red[3]), ink);
  p.rect(82, 89, 2, 2, ink).line([[87, 87], [89, 91], [87, 94]], red[2]).line([[94, 90], [96, 90]], warm[1]).line([[100, 89], [102, 89]], warm[1]).line([[104, 40], [79, 64], [79, 90]], ice[6]);

  // The lamp, a pot of soup over it, and the cook, who saw it all.
  p.line([[lampX, 27], [lampX, 58]], ink).line([[lampX, 50], [lampX - 9, 60]], ink).line([[lampX, 50], [lampX + 9, 60]], ink);
  part(p, (l) => l.blob([[143, 60], [165, 60], [166, 68], [161, 74], [147, 74], [142, 68]], plum[3]).rect(142, 59, 25, 2, plum[5]).rect(145, 63, 2, 7, plum[5]), ink);
  for (const [x, y] of [[149, 55], [159, 53]]) p.curve([[x, y], [x + 2, y - 4], [x - 1, y - 9], [x + 2, y - 14]], ice[6]);
  part(p, (l) => l.blob([[138, 90], [170, 90], [166, 97], [160, 99], [148, 99], [142, 97]], plum[4]).rect(138, 89, 33, 2, plum[6]).rect(147, 99, 14, 2, plum[2]), ink);
  for (const [x, k] of [[145, 7], [150, 9], [155, 10], [160, 8], [165, 6]]) p.poly([[x - 2, 89], [x + 2, 89], [x, 89 - k]], flame).rect(x, 87, 1, 2, ice[6]);
  part(p, (l) => l.blob([[172, 104], [172, 84], [177, 71], [186, 69], [194, 74], [198, 88], [199, 104]], teal[4]).each((c, x, y) => (x > 191 ? teal[3] : c)).rect(172, 98, 27, 2, ice[6]).rect(172, 102, 27, 1, ice[6]), ink);
  part(p, (l) => l.oval(183, 58, 9, 10, skin[1]).blob([[176, 52], [180, 47], [188, 47], [194, 54], [194, 66], [189, 68], [188, 56], [182, 53]], ink).line([[191, 64], [193, 74], [191, 80]], ink, 4).rect(189, 79, 5, 2, red[4]), ink);
  p.rect(176, 57, 2, 3, ink).rect(182, 57, 2, 3, ink).rect(177, 64, 5, 1, ink).rect(182, 63, 1, 1, ink).rect(184, 62, 2, 1, red[5]).rect(180, 50, 9, 1, plum[4]);
  p.line([[172, 84], [160, 62]], ink, 2).line([[171, 83], [160, 62]], fur[5]);
  part(p, (l) => l.line([[186, 80], [178, 88], [171, 82]], teal[4], [7, 6, 5]).oval(171, 82, 2.6, 2.6, skin[1]), ink);
  return p;
};
