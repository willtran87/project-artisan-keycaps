// Our own: a duck out in the rain, sharing its umbrella with somebody slower.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A yellow duck in rubber boots holding its umbrella over a snail on a wet blue street.';

const sky = shades('#82aee8'), deep = shades('#4472cc'), duck = shades('#f9e07a'), red = shades('#ee6a2c'), ink = '#22242c', white = '#f2f6fb', shine = '#ffe9a0';
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

export default (w, h) => {
  const p = new Pic(w, h, bands([deep[4], sky[3], sky[4], sky[4], sky[5]], (x, y) => y / 70, { soft: 0.6 }));
  // Rain clouds, one behind the other.
  for (const [y, c, s] of [[13, sky[3], 1], [7, deep[4], 5], [2, deep[3], 9]]) for (let x = -6; x < w + 14; x += 17) p.oval(x + hash(x, 1, s, 1) * 8, y, 12 + hash(x, 2, s, 1) * 5, 6 + hash(x, 3, s, 1) * 4, c);

  // A row of narrow houses over the road, no two alike.
  const tone = [deep[4], sky[3], mix(deep[3], sky[3], 0.4), sky[4], deep[4], mix(sky[3], sky[4], 0.5), deep[4], sky[3], mix(deep[3], sky[3], 0.4)];
  tone.forEach((c, i) => {
    const x = i * 30 - 6, top = 32 + Math.floor(hash(i, 1, 2, 2) * 14), dark = mix(c, deep[1], 0.35), pale = mix(c, white, 0.3);
    p.rect(x, top, 29, 90 - top, c).rect(x + 28, top - 2, 2, 90 - top, dark);
    if (i % 3 === 0) p.poly([[x - 1, top], [x + 14, top - 14], [x + 30, top]], dark); else if (i % 3 === 1) p.rect(x, top - 4, 29, 4, dark).rect(x + 6, top - 10, 6, 8, dark); else for (let k = 0; k < 4; k++) p.rect(x + k * 3, top - 3 - k * 3, 29 - k * 6, 3, dark);
    for (let j = 0; j < 3; j++) for (let k = 0; k < 2; k++) { const lit = hash(i, j * 2 + k, 7, 3) > 0.62, a = x + 5 + k * 12, b = top + 6 + j * 13; if (b < 74) p.rect(a - 1, b - 1, 9, 10, pale).rect(a, b, 7, 8, lit ? shine : dark).rect(a + 3, b, 1, 8, pale); }
  });

  // The pavement: a kerb, then wet stones that shine.
  p.rect(0, 84, w, 40, bands([deep[4], deep[4], deep[3], deep[3]], (x, y) => (y - 84) / 31, { soft: 0.6 })).rect(0, 83, w, 1, ink).rect(0, 84, w, 2, sky[5]).rect(0, 86, w, 1, deep[2]);
  for (let j = 0, y = 91; y < h; y += 5 + j, j++) { p.rect(0, y, w, 1, deep[2]); for (let x = (j % 2) * 14 - 4; x < w; x += 28) p.line([[x, y], [x - 3, y + 5 + j]], deep[2]); }

  // A lamp on the left, on already, and its light in the wet.
  part(p, (l) => l.rect(30, 34, 3, 56, deep[1]).rect(30, 34, 1, 56, deep[3]).rect(27, 86, 9, 5, deep[1]).rect(24, 32, 15, 3, deep[1]).poly([[25, 32], [27, 17], [36, 17], [38, 32]], shine).rect(29, 18, 2, 14, white).poly([[24, 17], [31, 10], [39, 17]], deep[1]).rect(31, 17, 1, 15, deep[2]), ink);
  // Puddles with rings in them.
  const puddle = (x, y, a, b, c = sky[4]) => p.oval(x, y, a, b, c).ring(x, y, a, b, sky[5]);
  puddle(34, 102, 30, 6); puddle(226, 105, 30, 7); puddle(112, 109, 26, 4);
  for (const [y, n] of [[98, 7], [100, 5], [102, 8], [104, 4]]) p.rect(31 - n / 2, y, n, 1, shine);
  for (const [x, y, r] of [[52, 102, 6], [14, 104, 4], [214, 104, 7], [242, 107, 5], [98, 109, 5]]) p.ring(x, y, r, r * 0.35, white);

  // A paper boat that found a puddle.
  part(p, (l) => l.poly([[214, 92], [250, 92], [243, 102], [221, 102]], white).poly([[222, 92], [232, 80], [242, 92]], white).poly([[232, 80], [242, 92], [232, 92]], sky[6]).poly([[232, 92], [250, 92], [243, 102], [232, 102]], sky[6]).line([[214, 92], [250, 92]], sky[4]), ink);
  p.rect(220, 104, 26, 1, white).rect(224, 106, 16, 1, sky[6]);

  // The rain, all at one slant, behind the two.
  for (let i = 0; i < 120; i++) { const x = hash(i, 1, 3, 5) * (w + 20), y = 16 + hash(i, 2, 3, 5) * 76, n = 4 + (i % 3) * 2; p.line([[x, y], [x - n * 0.5, y + n]], i % 3 ? sky[6] : white); }

  // It is dry under the umbrella.
  p.oval(140, 101, 50, 4, deep[2]);
  // The snail, with a house of its own that is no help today.
  part(p, (l) => { l.blob([[80, 101], [92, 95], [116, 95], [122, 99], [124, 102], [82, 103]], sky[6]).line(smooth([[88, 99], [82, 92], [83, 84]]), sky[6], [8, 7, 7]).line([[81, 82], [77, 75]], sky[6]).line([[85, 81], [86, 74]], sky[6]); l.rect(76, 73, 2, 2, ink).rect(86, 72, 2, 2, ink); l.each((c, x, y) => (y > 100 ? sky[5] : c)); }, ink);
  p.curve([[78, 88], [80, 90], [83, 89]], ink).rect(84, 86, 3, 1, red[5]);
  part(p, (l) => { l.oval(106, 86, 14, 13, red[4]).rim(() => red[6], () => red[2]); }, ink);
  p.line(Array.from({ length: 46 }, (_, i) => { const a = 0.6 + i * 0.27, r = 12.4 - i * 0.26; return [106 + r * Math.cos(a), 86 + r * 0.94 * Math.sin(a)]; }), red[1]);

  // The duck. Boots, tail, body.
  for (const x of [160, 178]) part(p, (l) => l.rect(x, 90, 9, 10, red[3]).blob([[x - 7, 101], [x - 6, 96], [x + 1, 95], [x + 9, 95], [x + 9, 101]], red[3]).rect(x, 89, 9, 2, red[5]).rect(x - 7, 100, 17, 2, red[1]).rect(x - 4, 96, 3, 1, red[6]), ink);
  const body = part(p, (l) => {
    l.blob([[146, 74], [150, 62], [160, 57], [180, 62], [196, 66], [210, 58], [209, 72], [201, 85], [186, 92], [164, 92], [151, 86]], duck[4]);
    on(l, (t) => t.blob([[148, 82], [164, 86], [186, 84], [204, 72], [214, 62], [212, 84], [192, 98], [160, 98]], duck[3]));
  }, ink);
  // Head and bill.
  part(p, (l) => { l.poly([[142, 45], [130, 47], [125, 51], [130, 54], [143, 55]], red[4]).line([[127, 52], [142, 52]], red[1]).rect(134, 46, 6, 1, red[6]); }, ink);
  part(p, (l) => { l.oval(156, 45, 16, 16, duck[4]).poly([[146, 55], [170, 55], [174, 68], [146, 70]], duck[4]); on(l, (t) => t.blob([[150, 62], [164, 60], [171, 50], [172, 38], [180, 44], [178, 66], [160, 72]], duck[3])); l.line(smooth([[156, 30], [159, 24], [164, 25]]), duck[4], [3, 2, 1]).line(smooth([[153, 30], [152, 25], [149, 23]]), duck[4], [2, 2, 1]); }, ink);
  p.rect(168, 60, 9, 12, (x, y) => (body.has(x, y) && p.get(x, y) === ink ? duck[3] : null)).rect(150, 58, 18, 12, (x, y) => (p.get(x, y) === ink ? duck[4] : null));
  p.rect(149, 40, 3, 6, ink).rect(148, 41, 5, 4, ink).rect(149, 41, 1, 2, white).oval(157, 51, 3, 1.4, red[6]);

  // The umbrella: its stick, then the cloth with a rim of drops.
  p.line([[134, 20], [134, 80]], ink, 3).line([[134, 20], [134, 78]], sky[6]).line(smooth([[134, 78], [134, 83], [138, 84], [139, 80]]), ink, 3).line(smooth([[134, 78], [134, 83], [138, 84], [139, 80]]), red[3]);
  part(p, (l) => {
    const dome = Array.from({ length: 41 }, (_, i) => { const a = Math.PI * (1 + i / 40); return [134 + 62 * Math.cos(a), 32 + 26 * Math.sin(a)]; }), scallop = [];
    for (let i = 5; i > 0; i--) for (let k = 0; k < 8; k++) { const t = k / 8, x = 72 + (i - t) * 24.8; scallop.push([x, 32 - 4 * Math.sin(Math.PI * t)]); }
    l.poly([...dome, ...scallop], red[4]);
    const seam = (x) => Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * (Math.PI / 2); return [134 + (x - 134) * Math.sin(a), 4 + 32 * (1 - Math.cos(a))]; });
    on(l, (t) => { for (const [a, b, c] of [[60, 97, red[5]], [122, 146, red[5]], [146, 171, red[3]], [171, 208, red[2]]]) t.poly([...seam(a), ...seam(b).reverse()], c); });
    l.rect(133, 1, 3, 6, red[1]);
  }, ink);
  for (const x of [72, 97, 122, 146, 171, 196]) p.rect(x, 34, 1, 3, white);
  // The wing that holds it.
  part(p, (l) => { l.blob([[129, 72], [133, 67], [142, 66], [156, 66], [172, 69], [180, 76], [168, 82], [150, 80], [137, 78], [130, 76]], duck[5]); on(l, (t) => t.blob([[142, 78], [158, 77], [176, 73], [184, 78], [166, 86], [146, 84]], duck[4])); }, ink);
  p.line([[168, 77], [174, 76]], duck[2]).line([[162, 79], [168, 79]], duck[2]);
  return p;
};
