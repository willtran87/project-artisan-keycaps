// Our own: somebody has to come at dawn and keep the best place under the cherry trees free.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, petals } from '../bits.mjs';

export const shows = 'One sleeper keeps a big picnic mat free for ten under the cherry trees, and a crow has seen the lunch.';

const taupe = shades('#978986'), dusty = '#b698a9', leaf = shades('#436c35'), lime = '#8ca44a', ink = '#293736', dark = '#1b2627', cream = '#f3ebdf', skin = '#ecc4a4', teal = shades('#4f7f83');
const bloom = ['#7f647c', dusty, '#d3b3c0', '#e9cfd6', '#f9ebec'], grass = [leaf[3], '#5b8240', '#76953f', lime, '#a5ba5e'];

/** One round clump of blossom, lit from the top left, with a crumbly edge between its tones. */
function puff(l, x, y, r, tones, seed = 1) {
  const bumps = Math.round(r * 0.8) + 4;
  for (let j = Math.floor(y - r - 1); j <= y + r + 1; j++) for (let i = Math.floor(x - r * 1.25 - 1); i <= x + r * 1.25 + 1; i++) {
    const u = (i - x) / (r * 1.2), v = (j - y) / r, d = Math.hypot(u, v), rim = 0.9 + 0.12 * Math.abs(Math.sin(Math.atan2(v, u) * bumps * 0.5 + seed));
    if (d > rim) continue;
    const cell = hash(Math.floor((i + (j >> 1) % 2) / 2), j >> 1, seed, 3) - 0.5, t = 0.55 - u * 0.28 - v * 0.52 + cell * 0.3 - d * d * 0.12;
    l.dot(i, j, tones[Math.max(0, Math.min(4, Math.floor(t * 5)))]);
  }
}
const crown = (p, list, tones, edge) => part(p, (l) => list.forEach(([x, y, r], i) => puff(l, x, y, r, tones, i + x)), edge);

export default (w, h) => {
  // Early light, a pond far down the park, and trees along it.
  const p = new Pic(w, h, bands(['#dfe6e2', '#ece8df', '#f5e6dc'], (x, y) => y / 40, { soft: 0.6 }));
  for (let i = 0; i < 30; i++) puff(p, i * 9 + 2, 33 - 4 * hash(i, 1, 6, 1), 6 + 3 * hash(i, 2, 6, 1), i % 4 === 1 ? ['#6d8a63', '#86a074', '#9bb287', '#b0c49a', '#c5d3ae'] : ['#b698a9', '#c9afbc', '#d8c1ca', '#e6d3d8', '#efe1e2'], i);
  p.rect(0, 38, w, h, bands([grass[4], grass[3], grass[3], grass[2], grass[2], grass[1]], (x, y) => (y - 38) / 78, { soft: 0.6 }));
  p.oval(150, 41, 34, 2.4, '#a9c4c4').rect(130, 40, 26, 1, '#dfe6e2').rect(150, 42, 22, 1, '#dfe6e2');
  // The others came later and got the places at the back.
  const group = (x, y, c, folk) => { p.poly([[x + 4, y], [x + 30, y], [x + 34, y + 6], [x, y + 6]], c); folk.forEach((k, i) => p.rect(x + 5 + i * 8, y - 4, 4, 6, k).rect(x + 5 + i * 8, y - 7, 4, 3, skin).rect(x + 5 + i * 8, y - 8, 4, 2, ink)); };
  group(66, 49, teal[5], ['#b8505a', cream, teal[3]]); group(168, 51, '#d3b3c0', [taupe[3], '#d9a441']);

  // Two old trees at the edges and a smaller one further off.
  const trunk = (list) => part(p, (l) => { for (const [pts, wide] of list) l.line(smooth(pts), taupe[1], wide); for (const [pts, wide] of list) l.line(smooth(pts.map(([x, y]) => [x - wide[0] * 0.22, y])), taupe[3], wide.map((n) => Math.max(1, n * 0.35))); }, dark);
  p.oval(122, 58, 16, 2, grass[1]); trunk([[[[122, 57], [123, 46], [119, 34]], [5, 4]]]);
  crown(p, [[106, 20, 10], [134, 18, 11], [120, 13, 12], [112, 28, 9], [130, 28, 9]], bloom, bloom[0]);
  p.oval(24, 84, 34, 5, grass[0]).oval(238, 80, 34, 5, grass[0]);
  trunk([[[[18, 84], [20, 64], [13, 46], [18, 24]], [15, 10, 9]], [[[18, 58], [34, 44], [50, 34]], [8, 5]]]);
  trunk([[[[242, 80], [240, 62], [248, 44], [242, 22]], [15, 10, 9]], [[[242, 58], [228, 44], [212, 36]], [8, 5]]]);
  // Roots, and the grass that grows up against them.
  for (const [x, y, d] of [[18, 86, 1], [242, 82, -1]]) {
    part(p, (l) => l.poly([[x - 7, y - 8], [x + 7, y - 8], [x + 9, y - 2], [x + 15, y + 3], [x + 5, y + 2], [x, y + 5], [x - 5, y + 2], [x - 15, y + 3], [x - 9, y - 2]], taupe[1]), dark);
    p.poly([[x - 7, y - 12], [x + 6, y - 12], [x + 6, y - 4], [x - 7, y - 4]], taupe[1]).poly([[x - 6, y - 14], [x - 3, y - 14], [x - 5, y], [x - 11, y + 2], [x - 7, y - 4]], taupe[3]);
    for (let i = -14; i < 16; i += 5) p.line([[x + i, y + 5], [x + i + 1 + d, y]], grass[3]).line([[x + i + 3, y + 5], [x + i + 2, y + 2]], grass[2]);
  }
  crown(p, [[70, 8, 13], [44, 4, 17], [12, 6, 19], [82, 17, 8], [58, 21, 13], [32, 21, 16], [4, 26, 16], [50, 33, 9], [22, 36, 10]], bloom, ink);
  crown(p, [[176, 6, 12], [198, 5, 16], [226, 4, 18], [256, 8, 18], [184, 17, 9], [206, 21, 14], [234, 23, 16], [260, 28, 14], [218, 35, 9], [246, 38, 9]], bloom, ink);

  // Grass, in tufts.
  for (let i = 0; i < 120; i++) { const x = Math.floor(hash(i, 1, 1, 1) * w), y = 56 + Math.floor(hash(i, 2, 1, 1) * 58); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? grass[0] : grass[4]); }

  // The mat, far too large, with a stripe at each end.
  part(p, (l) => l.poly([[58, 64], [204, 64], [232, 109], [30, 109]], (x, y) => { const t = (x - (58 - (y - 64) * 0.62)) / (146 + (y - 64) * 1.25); return y > 107 ? teal[2] : (t > 0.05 && t < 0.09) || (t > 0.91 && t < 0.95) ? cream : (t + (y - 64) * 0) % 0.125 < 0.0625 ? teal[4] : teal[5]; }), ink);

  // The one who drew the short straw, hat on face, coat under head.
  p.oval(98, 91, 42, 3, teal[3]);
  part(p, (l) => l.blob([[50, 82], [58, 78], [72, 80], [74, 90], [62, 92], [50, 90]], taupe[4]).line([[54, 84], [66, 83]], taupe[2]), ink);
  part(p, (l) => l.line(smooth([[104, 84], [120, 76], [130, 84], [138, 89]]), ink, [9, 7, 6]).rect(134, 87, 8, 4, cream), dark);
  part(p, (l) => l.line(smooth([[104, 87], [122, 87], [136, 80]]), '#3d5052', [9, 7, 6]).poly([[134, 76], [140, 73], [142, 80], [137, 83]], cream), dark);
  part(p, (l) => l.blob([[72, 82], [84, 78], [104, 80], [109, 85], [104, 91], [84, 92], [73, 90]], cream).each((c, x, y) => (y > 88 ? '#d3b3c0' : c)), ink);
  part(p, (l) => l.poly([[82, 80], [74, 71], [66, 78], [70, 84], [78, 84]], cream).line([[76, 76], [74, 82]], '#d3b3c0'), ink);
  part(p, (l) => l.oval(68, 84, 6, 6, skin), ink);
  part(p, (l) => l.oval(67, 81, 11, 3, '#d9b36a').blob([[61, 80], [62, 74], [68, 72], [74, 75], [74, 80]], '#ecce8a').line([[61, 79], [74, 79]], '#b8505a', 2), ink);
  part(p, (l) => l.line(smooth([[88, 82], [94, 86], [90, 90]]), cream, [5, 4, 4]).oval(89, 90, 2, 2, skin), ink);

  // Ten cups that nobody has come for.
  for (const [x, y] of [[82, 68], [100, 68], [118, 68], [136, 68], [154, 68], [70, 101], [92, 101], [114, 101], [136, 101], [158, 101]]) part(p, (l) => l.rect(x, y, 5, 5, cream).rect(x + 3, y, 2, 5, '#d3b3c0').rect(x, y, 5, 1, taupe[3]), ink);

  // Lunch: a lacquer box, open, its lid, and dumplings on sticks.
  p.oval(182, 94, 26, 3, teal[3]);
  part(p, (l) => l.rect(160, 78, 40, 14, '#7c2f3a').rect(160, 78, 40, 1, '#c96a6c').poly([[164, 70], [196, 70], [200, 78], [160, 78]], '#b8505a').poly([[166, 71], [194, 71], [197, 77], [163, 77]], dark), ink);
  p.rect(160, 85, 40, 1, dark).rect(178, 80, 4, 3, '#d9a441').rect(178, 88, 4, 2, '#d9a441');
  for (const [x, c, d] of [[166, cream, ink], [172, cream, ink], [179, '#d9a441', '#ecce8a'], [185, lime, grass[4]], [191, '#e9a5b0', '#f9ebec']]) p.poly([[x, 75], [x + 2, 71], [x + 5, 75]], c).rect(x, 75, 5, 2, c).rect(x + 1, d === ink ? 75 : 73, 2, d === ink ? 2 : 1, d);
  part(p, (l) => l.oval(209, 98, 16, 7, cream).oval(209, 98, 13, 5, '#e9cfd6'), ink);
  for (const [x, y] of [[199, 94], [203, 101]]) { p.rect(x - 4, y, 26, 1, '#a8772f'); for (const [i, c, d] of [[0, '#e9a5b0', '#f9ebec'], [6, cream, '#ffffff'], [12, lime, '#a5ba5e']]) part(p, (l) => l.oval(x + i, y, 2, 2, c).rect(x + i - 1, y - 2, 2, 1, d), ink); }
  part(p, (l) => l.rect(146, 78, 9, 15, '#b8505a').rect(146, 78, 2, 15, '#e08a86').rect(147, 73, 7, 5, taupe[5]).rect(146, 84, 9, 2, cream), ink);
  // The crow, who is only looking.
  part(p, (l) => l.blob([[213, 62], [221, 65], [231, 77], [237, 82], [228, 82], [216, 80], [210, 73]], ink).oval(210, 61, 5, 4.4, ink).poly([[207, 58], [198, 63], [207, 65]], taupe[2]).line([[199, 63], [207, 62]], taupe[4]), dark);
  p.line([[217, 80], [216, 86]], dark).line([[221, 81], [221, 86]], dark).rect(213, 86, 4, 1, dark).rect(218, 86, 4, 1, dark);
  p.line([[214, 69], [226, 78]], teal[3]).line([[216, 67], [225, 74]], teal[3]).line([[207, 58], [211, 57]], teal[3]).rect(208, 60, 2, 2, cream).dot(208, 61, dark);

  // Shoes in a row beside the mat, and a bag on the corner against the wind.
  for (const x of [8, 17]) part(p, (l) => l.blob([[x, 101], [x + 3, 97], [x + 6, 101], [x + 6, 109], [x + 3, 111], [x, 109]], taupe[2]).oval(x + 3, 101, 1.4, 2.4, dark).rect(x + 1, 106, 5, 1, cream), ink);
  part(p, (l) => l.blob([[226, 97], [236, 94], [248, 97], [250, 111], [224, 111]], '#d9a441').rect(224, 103, 27, 2, '#b8505a').curve([[231, 96], [237, 87], [243, 96]], '#a8772f', 2), ink);
  petals(p, 56, [bloom[3], bloom[4], '#d3b3c0'], 7, (x, y) => y > 40);
  return p;
};
