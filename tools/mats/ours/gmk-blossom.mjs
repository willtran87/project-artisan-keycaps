// Our own: a canal in the old town, seen from the next bridge, with a carpet of petals on the water.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, petals } from '../bits.mjs';

export const shows = 'A small boat cuts through a carpet of petals on a canal, with a red bridge and trees in flower.';

const sky = '#c4c2cc', lilac = '#aa8dc4', red = shades('#963436'), pink = '#e8c4c4', bark = shades('#70545b'), ink = '#38263a', stone = shades('#8d8798'), water = ['#54496f', '#6d5f8b', '#8877a8', '#a595bf'], white = '#fdf3f0', skin = '#f0cdb8';
const bloom = ['#8a6a9c', lilac, '#d2a9c6', pink, '#f8e2df'], back = ['#978fac', '#b8a0c8', '#cdb2cf', '#dcc3d3', '#e6d3da'];
const VX = 130, VY = 50;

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
const trunk = (p, list, edge) => part(p, (l) => { for (const [pts, wide] of list) l.line(smooth(pts), bark[2], wide); for (const [pts, wide] of list) l.line(smooth(pts.map(([x, y]) => [x - wide[0] * 0.25, y])), bark[4], wide.map((n) => Math.max(1, n * 0.3))); }, edge);

export default (w, h) => {
  const p = new Pic(w, h, bands([sky, '#cfccd4', '#dcd6dc', '#e6d3da'], (x, y) => y / 56, { soft: 0.5 }));
  // Far off, over the bridge: a pagoda and the roofs of the town.
  for (const [x, n, y] of [[96, 16, 45], [110, 12, 47], [140, 14, 46], [152, 16, 44]]) p.poly([[x, y + 3], [x + 3, y], [x + n - 3, y], [x + n, y + 3]], '#978fac').rect(x + 2, y + 3, n - 4, 10, '#b9b2c4');
  for (let i = 0; i < 4; i++) { const y = 40 - i * 7, n = 11 - i * 1.6; p.rect(130 - n * 0.55, y, n * 1.1, 6, '#b9b2c4').poly([[130 - n, y + 1], [130 - n * 0.5, y - 2], [130 + n * 0.5, y - 2], [130 + n, y + 1]], '#978fac'); }
  p.rect(129, 11, 2, 6, '#978fac');

  // The water runs to one point far behind the bridge.
  p.poly([[112, 55], [148, 55], [250, 116], [10, 116]], bands([water[3], water[2], water[2], water[1], water[1], water[0]], (x, y) => (y - 55) / 62, { soft: 0.6 }));

  // Both banks: a wall of cut stone, the path on top, a rail.
  for (const s of [-1, 1]) {
    const X = (x) => VX + s * x;
    p.poly([[X(17), 54], [X(134), 74], [X(134), 64], [X(17), 51]], '#cdb2cf').line([[X(17), 52], [X(134), 66]], '#b8a0c8');
    part(p, (l) => {
      l.poly([[X(17), 54], [X(134), 74], [X(134), 118], [X(106), 118], [X(17), 57]], s < 0 ? stone[3] : stone[4]);
      // The joints: courses towards the far point, and uprights that stand closer together far off.
      for (const t of [0.25, 0.5, 0.75]) l.line([[X(17), 54 + 3 * t], [X(134), 74 + 60 * t]], s < 0 ? stone[2] : stone[3], 1);
      for (let k = 0; k < 9; k++) { const d = 17 + 117 * 0.68 ** k, t0 = 54 + (d - 17) * 0.171, high = 3 + (d - 17) * 0.52; for (let c = 0; c < 4; c++) if ((k + c) % 2) l.line([[X(d), t0 + high * c * 0.25], [X(d), t0 + high * (c + 1) * 0.25]], s < 0 ? stone[2] : stone[3]); }
      l.line([[X(17), 54], [X(134), 74]], stone[6]).line([[X(17), 55], [X(134), 76]], stone[5]);
      l.each((c, x, y) => (y > 55 + (Math.abs(x - VX) - 17) * 0.62 ? '#5f6b6a' : c));
    }, ink);
  }

  // Petals lie on the water in long rafts, and leave a dark lane behind the boat.
  for (let i = 0; i < 120; i++) {
    const t = hash(i, 1, 2, 2) ** 0.7, y = Math.round(58 + t * 56), half = 17 + (y - 57) * 1.5, x = VX + (hash(i, 2, 2, 2) * 2 - 1) * half * 0.94, n = 3 + t * 22 * (0.4 + hash(i, 3, 2, 2) * 0.6);
    if (Math.abs(x - (118 - (y - 60) * 0.2)) < 5 + t * 12) continue;
    for (let k = -n / 2; k < n / 2; k++) { const u = Math.round(x + k); if (Math.abs(u - VX) > half - 1) continue; p.dot(u, y, (u + y * 3) % 7 < 2 ? '#f8e2df' : pink); if (t > 0.3 && Math.abs(k) < n * 0.36) p.dot(u, y + 1, (u + y) % 5 ? '#d2a9c6' : pink); }
  }

  // Trees far off first, both sides, leaning over the water.
  crown(p, [[104, 46, 6], [96, 41, 8], [107, 40, 5]], back); crown(p, [[156, 46, 6], [165, 41, 8], [153, 41, 5]], back);
  trunk(p, [[[[80, 60], [81, 50], [86, 40]], [4, 3]]], bark[1]); trunk(p, [[[[182, 60], [180, 50], [174, 40]], [4, 3]]], bark[1]);
  crown(p, [[70, 30, 11], [86, 26, 11], [78, 38, 9], [94, 34, 9]], bloom, '#8a6a9c'); crown(p, [[190, 30, 11], [174, 26, 11], [184, 39, 9], [167, 35, 8]], bloom, '#8a6a9c');

  // The bridge, and three people who have stopped on it.
  const arch = (x) => 53 - 9 * (1 - ((x - 130) / 34) ** 2);
  for (const [x, c, hair] of [[118, '#6d5f8b', 0], [137, '#e8c4c4', 1], [143, '#5f6b6a', 0]]) part(p, (l) => l.rect(x, arch(x) - 9, 4, 6, c).oval(x + 1.5, arch(x) - 11, 1.4, 1.4, skin).rect(x, arch(x) - 13, 4, hair ? 3 : 2, ink), ink);
  part(p, (l) => l.poly([[128, 32], [131, 26], [137, 23], [143, 26], [146, 32]], red[4]).line([[137, 24], [134, 31]], red[6]).line([[137, 24], [141, 31]], red[6]), ink); p.rect(137, 32, 1, 5, ink);
  part(p, (l) => { for (let x = 96; x <= 164; x++) l.rect(x, arch(x), 1, 4, red[3]).dot(x, arch(x), red[5]).dot(x, arch(x) - 5, red[5]).dot(x, arch(x) - 4, red[3]); for (let x = 96; x <= 164; x += 8.5) l.rect(x, arch(x) - 7, 2, 8, red[4]).rect(x, arch(x) - 8, 2, 1, '#d8b98a'); }, ink);
  for (const x of [112, 146]) p.rect(x, arch(x) + 4, 2, 58 - arch(x) - 3, red[1]);
  for (let y = 60; y < 70; y += 2) p.rect(112 + (y % 4), y, 34 - (y - 58) * 0.8, 1, red[4]);

  // The boat: a man with a pole at the back, a guest under a paper parasol.
  p.poly([[98, 110], [152, 106], [160, 109], [120, 113]], water[0]);
  part(p, (l) => l.blob([[86, 92], [92, 97], [112, 100], [134, 98], [147, 88], [144, 101], [132, 109], [104, 110], [91, 104]], (x, y) => (y > 106 ? bark[1] : y > 103 ? bark[2] : bark[3])).line(smooth([[87, 94], [93, 98], [112, 101], [134, 99], [146, 90]]), bark[5]).line([[98, 104], [138, 103]], bark[2]), ink);
  part(p, (l) => l.poly([[100, 86], [110, 86], [114, 100], [97, 99]], '#6d5f8b').rect(99, 92, 14, 3, red[4]).line([[101, 87], [99, 92]], lilac).oval(105, 82, 3.4, 3.4, skin).oval(105, 80, 4, 2.6, ink).rect(108, 80, 2, 4, ink), ink);
  p.line([[112, 94], [114, 72]], bark[1]);
  part(p, (l) => l.poly([[96, 77], [99, 70], [106, 65], [114, 63], [122, 65], [129, 70], [132, 77], [123, 75], [114, 77], [105, 75]], (x, y) => ((y - 63) < 5 ? '#f8e2df' : y > 72 && y < 75 ? red[4] : red[5])).line([[114, 63], [105, 75]], red[2]).line([[114, 63], [114, 76]], red[2]).line([[114, 63], [123, 75]], red[2]).rect(113, 61, 2, 2, bark[1]), ink);
  part(p, (l) => l.rect(135, 88, 3, 10, '#3f3a5c').rect(139, 87, 3, 9, '#3f3a5c').poly([[134, 77], [142, 77], [143, 89], [133, 89]], stone[2]).rect(133, 85, 10, 2, '#3f3a5c').oval(138, 73, 3, 3, skin), ink);
  part(p, (l) => l.poly([[130, 72], [138, 66], [146, 72]], '#d8b98a').line([[131, 71], [138, 67]], '#f0dcb0'), ink);
  p.dots([[103, 84], [106, 84], [137, 74], [140, 74]], ink);
  p.line([[150, 60], [147, 112]], bark[1], 2).line([[149, 62], [146, 104]], bark[4]); part(p, (l) => l.line([[142, 79], [148, 83]], stone[3], 3).rect(147, 82, 3, 3, skin), ink);

  // Two people out for a walk, who have eyes only for the trees.
  for (const [x, c, hair] of [[196, red[4], 0], [203, '#6d5f8b', 1]]) part(p, (l) => l.rect(x, 53, 5, 7, c).rect(x, 59, 5, 1, '#3f3a5c').rect(x + 1, 60, 1, 5, '#3f3a5c').rect(x + 3, 60, 1, 5, '#3f3a5c').rect(x, 48, 5, 4, skin).rect(x, 47, 5, 2, ink).rect(x + 4, 48, 1, hair ? 6 : 3, ink), ink);
  // The near trees, thick, right at the edges, with their lamps.
  trunk(p, [[[[21, 63], [24, 56], [17, 42], [22, 20]], [12, 9, 7]], [[[22, 54], [38, 40], [56, 32]], [7, 4]]], ink);
  trunk(p, [[[[238, 62], [237, 56], [246, 42], [238, 20]], [13, 9, 7]], [[[239, 54], [226, 40], [208, 34]], [7, 4]]], ink);
  crown(p, [[62, 8, 15], [40, 4, 16], [10, 6, 18], [74, 20, 9], [54, 24, 13], [30, 22, 16], [4, 28, 16], [44, 36, 9], [20, 38, 9]], bloom, ink);
  crown(p, [[192, 4, 13], [214, 6, 17], [248, 4, 18], [182, 14, 9], [200, 21, 12], [264, 24, 14], [224, 24, 15], [246, 27, 13], [210, 34, 9], [230, 40, 8], [256, 40, 9]], bloom, ink);
  // Single flowers where the light falls on them.
  for (const [x, y] of [[36, 10], [52, 5], [18, 24], [44, 20], [66, 14], [6, 12], [26, 14], [58, 26], [192, 12], [212, 18], [224, 8], [240, 16], [204, 4], [252, 26], [232, 28], [246, 6]]) p.dots([[x, y - 1], [x - 1, y], [x + 1, y], [x, y + 1]], white).dot(x, y, red[5]);
  const lamp = (x, y) => { p.rect(x + 3, y - 5, 1, 5, ink); part(p, (l) => l.blob([[x, y + 1], [x + 3.5, y - 1], [x + 7, y + 1], [x + 7, y + 8], [x + 3.5, y + 10], [x, y + 8]], '#f0dcb0').rect(x + 1, y - 1, 6, 1, ink).rect(x + 1, y + 10, 6, 1, ink).rect(x, y + 4, 8, 2, red[4]).rect(x + 6, y + 1, 1, 8, '#d8b98a'), ink); };
  lamp(44, 47); lamp(215, 45); lamp(2, 49);
  petals(p, 44, ['#f8e2df', pink, white], 5, (x, y) => y > 40 && y < 112 && !(x > 84 && x < 154 && y > 60));
  return p;
};
