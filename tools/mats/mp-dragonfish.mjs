// After the Spitzer telescope's picture of the Dragonfish Nebula.
import { Pic, hash, noise, shades, smooth } from './kit.mjs';

const red = shades('#dc3f2c'), fire = shades('#f58a45');
const night = '#0e0c1a', sea = '#0b1d29', wine = '#25101f', plum = '#431524';
// From empty space to the hottest gas.
const tones = [night, wine, plum, red[1], '#8f1f28', red[3], red[4], '#ee6238', fire[4], fire[5], '#ffe2a8', '#fffbe6'];
const { floor, hypot, max, min, round, sin } = Math;

// Dim gas far behind: lines to follow, how wide it is there and how bright, in steps of `tones`. Those under nought are holes.
const dim = [
  [[[-10, 16], [30, 24], [70, 30], [110, 40], [142, 48]], 42, 3.5], [[[-6, 70], [40, 66], [60, 80], [84, 96]], 30, 2], [[[132, 66], [140, 92], [150, 116]], 22, 2.8], [[[222, -4], [226, 40], [230, 70], [226, 96], [206, 118], [190, 130]], 24, 3.2], [[[242, 80], [250, 104], [256, 124]], 24, 2.4], [[[150, 14], [168, 30], [162, 50]], 14, 2], [[[70, 118], [94, 110], [112, 122]], 14, 1.9], [[[176, 54], [188, 74]], 12, 1.8], [[[168, 90], [174, 104], [166, 116]], 12, 1.8], [[[184, 4], [198, 14]], 12, 1.8], [[[252, 58], [264, 70]], 9, 1.8],
  [[[84, 73], [96, 74], [106, 72]], 11, -7], [[[98, 66], [110, 72], [118, 84]], 11, -5], [[[96, 96], [116, 98], [126, 112]], 16, -3], [[[104, 28], [105, 36]], 7, -3], [[[62, 48], [74, 46]], 10, -2], [[[4, 118], [50, 120]], 18, -3], [[[26, 74], [36, 78]], 8, -2], [[[214, 72], [212, 88]], 8, -2.4],
];
// Bright gas: threads made of small puffs. The line, how wide, and its tones from the rim to the core.
const threads = [
  // The great cloud at the top.
  [[[40, 2], [50, 10], [60, 9], [72, 6], [84, 12], [92, 22]], 11, 4, 5], [[[46, 22], [58, 28], [70, 24], [82, 18], [90, 8]], 10, 4, 5], [[[52, 38], [64, 33], [78, 33], [86, 26], [87, 16]], 9, 4, 6], [[[79, 12], [82, 24], [87, 32], [96, 38], [103, 44]], 6, 4, 6], [[[48, 15], [54, 17], [60, 15]], 5, 5, 7], [[[68, 18], [74, 17], [79, 18]], 5, 5, 7],
  // The back of the fish.
  [[[99, 19], [108, 24], [113, 32], [121, 38], [131, 39], [140, 43], [148, 40], [153, 32]], 9, 4, 7], [[[149, 38], [151, 46], [146, 53], [139, 58]], 8, 4, 6], [[[122, 40], [129, 46], [133, 55]], 5, 4, 5], [[[101, 32], [101, 42], [94, 48], [88, 47]], 4, 4, 5],
  // The upper jaw with its teeth, and the lower one with its own.
  [[[68, 62], [80, 58], [88, 60], [95, 55], [103, 51], [112, 55], [122, 54], [131, 58], [140, 62]], 10, 4, 7], [[[80, 58], [81, 63], [83, 69]], 5, 5, 6], [[[88, 58], [90, 65], [93, 73]], 5, 5, 7], [[[99, 53], [99, 59], [101, 66]], 5, 5, 6], [[[108, 53], [109, 62], [112, 72]], 6, 5, 7],
  [[[60, 87], [74, 91], [86, 90], [97, 87], [106, 82], [112, 78]], 7, 4, 7], [[[82, 90], [81, 85], [82, 79]], 4, 5, 6], [[[91, 89], [90, 84], [91, 79]], 4, 5, 6], [[[102, 84], [100, 80], [101, 75]], 4, 5, 6], [[[111, 62], [120, 70], [127, 78], [136, 84]], 7, 4, 6],
  // What the right heart has torn off.
  [[[138, 72], [147, 76], [153, 69], [152, 61]], 5, 4, 6], [[[131, 70], [129, 82], [132, 92], [140, 101]], 6, 4, 6], [[[140, 76], [142, 88], [147, 98], [156, 109]], 5, 4, 6], [[[142, 70], [152, 80], [158, 92]], 4, 3, 4], [[[141, 112], [142, 119], [146, 127]], 5, 4, 5], [[[154, 42], [160, 50], [168, 45]], 5, 4, 5],
  // The little cloud at the left, and scraps.
  [[[9, 49], [16, 54], [21, 59], [28, 65]], 9, 4, 8], [[[11, 61], [18, 58], [29, 53]], 5, 4, 6], [[[12, 82], [18, 87], [21, 96]], 5, 3, 4], [[[-2, 28], [12, 34], [28, 32], [42, 38]], 8, 3, 4], [[[-2, 10], [16, 13], [34, 8]], 8, 3, 4], [[[56, 99], [66, 95], [74, 90]], 4, 4, 5], [[[78, 91], [85, 99], [88, 109]], 5, 3, 4], [[[90, 102], [92, 114], [98, 126]], 7, 3, 5],
  // The ridge at the right.
  [[[224, -4], [221, 12], [226, 28], [224, 44], [230, 56]], 9, 3, 4], [[[226, 52], [234, 57], [241, 65]], 8, 4, 7], [[[233, 62], [230, 74], [225, 88]], 9, 4, 5], [[[242, 62], [243, 76], [234, 90]], 6, 3, 4], [[[204, 37], [210, 32], [216, 29]], 7, 4, 7], [[[212, 98], [214, 88], [224, 84], [234, 90], [236, 100]], 5, 4, 5],
  [[[208, 103], [204, 110], [210, 117], [217, 114], [219, 106], [213, 102], [207, 104]], 6, 5, 8], [[[207, 113], [200, 120], [192, 128]], 8, 4, 8], [[[220, 102], [220, 114], [223, 127]], 5, 4, 5], [[[233, 101], [235, 108], [243, 110]], 7, 5, 9], [[[228, 99], [240, 100], [252, 96]], 7, 3, 4], [[[242, 114], [252, 118], [264, 114]], 8, 3, 4],
];
// The hot hearts: middle, size to the left, right, top and bottom, and the tones.
const hearts = [[67, 75, 19, 9, 13, 13, 5, 11], [72, 64, 4, 4, 5, 4, 7, 9], [137, 65, 10, 8, 10, 9, 6, 11], [141, 111, 5, 5, 5, 5, 6, 10], [223, 95, 10, 9, 9, 9, 5, 9]];

/** Patches of one tone smaller than `least` dots go to the tone that touches them most. */
function tidy(map, w, at, least) {
  const out = map.slice(), seen = new Uint8Array(map.length);
  for (let i = 0; i < map.length; i++) {
    if (seen[i]) continue;
    const set = [i], beside = new Map(); seen[i] = 1;
    for (let n = 0; n < set.length; n++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = at((set[n] % w) + a, floor(set[n] / w) + b); if (map[j] !== map[i]) beside.set(map[j], (beside.get(map[j]) ?? 0) + 1); else if (!seen[j]) { seen[j] = 1; set.push(j); } }
    if (set.length < least && beside.size) { const to = [...beside].sort((a, b) => b[1] - a[1])[0][0]; for (const j of set) out[j] = to; }
  }
  return out;
}

export default (w, h) => {
  const map = new Uint8Array(w * h), at = (x, y) => max(0, min(h - 1, y)) * w + max(0, min(w - 1, x));
  // The dim gas, bent a little so that no edge runs straight.
  const all = dim.map(([line, r, s]) => [smooth(line, false, 6), r, s]), bend = (x, y, z) => 12 * (noise((x + y) / 17, (x - y + 300) / 17, z, 4) - 0.5) + 7 * (noise((x + y * 0.6) / 8, (y - x * 0.6 + 300) / 8, z, 9) - 0.5);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x + bend(x, y, 1), v = y + bend(x, y, 6); let sum = 0.4; for (const [line, r, s] of all) { let d = 1e9; for (const [q, t] of line) d = min(d, (q - u) ** 2 + (t - v) ** 2); if (d < r * r) sum += s * (1 - d / (r * r)); } map[y * w + x] = max(0, min(3, floor(sum))); }
  // The bright gas on top, tone by tone, so that threads that meet run into each other.
  const puff = (x, y, r, k) => { for (let j = floor(y - r); j <= y + r + 1; j++) for (let i = floor(x - r); i <= x + r + 1; i++) if (i >= 0 && j >= 0 && i < w && j < h && hypot(i - x, j - y) <= r) map[j * w + i] = max(map[j * w + i], k); };
  for (let k = 3; k < 12; k++) {
    threads.forEach(([line, wide, from, to], n) => {
      if (k < from || k > to) return;
      const path = smooth(line, false, 14), t = (k - from) / (to - from + 1), size = wide * (0.95 - 0.65 * t); let gone = 9;
      path.forEach(([x, y], i) => {
        if (i) gone += hypot(x - path[i - 1][0], y - path[i - 1][1]);
        // It thins at both ends, and swells and breaks along the way.
        const f = i / (path.length - 1), swell = min(1, 0.25 + 4 * min(f, 1 - f)) * (k === from ? 1 : max(0, 2 * noise(i / 9, n * 3.3, k, 5) - 0.35));
        if (size * swell > 1.4) puff(x - t, y - t, size * swell * 0.4, k);
        if (gone < size * 0.45) return; gone = 0;
        const r = size * swell * (0.3 + 0.45 * hash(i, n, k, 5)); if (r > 1.2) puff(x - t + (hash(i, n, k, 6) - 0.5) * size * 0.9, y - t + (hash(i, n, k, 7) - 0.5) * size * 0.9, r, k);
      });
    });
    hearts.forEach(([x, y, left, right, top, bottom, from, to], n) => {
      if (k < from || k > to) return;
      const f = 1 - (k - from) / (to - from + 1);
      for (let j = -20; j <= 20; j++) for (let i = -24; i <= 24; i++) { const a = Math.atan2(j, i), wave = 1 + 0.13 * sin(a * 5 + n * 2) + 0.09 * sin(a * 9 + 1 + k); if (hypot(i / (i < 0 ? left : right), j / (j < 0 ? top : bottom)) <= f * wave && x + i >= 0 && x + i < w && y + j >= 0 && y + j < h) map[(y + j) * w + x + i] = max(map[(y + j) * w + x + i], k); }
    });
  }
  // Everything is torn a little, and patches too small to be a shape are taken out.
  const tear = (x, y, z) => round(4.4 * (noise((x + y) / 9, (x - y + 300) / 9, z, 3) - 0.5) + 2.6 * (noise((x + y * 0.5) / 4, (y - x * 0.5 + 300) / 4, z, 2) - 0.5));
  let gas = map.map((_, i) => { const x = i % w, y = floor(i / w); return map[at(x + tear(x, y, 1), y + tear(x, y, 5))]; });
  for (let n = 0; n < 2; n++) gas = tidy(gas, w, at, 7);
  const cold = [[256, 28, 20, 28], [20, 124, 36, 15], [112, 102, 10, 15], [196, 44, 12, 17], [190, 92, 11, 14], [30, 78, 10, 5]];
  const p = new Pic(w, h, (x, y) => (cold.some(([a, b, c, d]) => hypot((x + bend(x, y, 2) - a) / c, (y + bend(x, y, 4) - b) / d) < 1) ? sea : night));
  // A lit rim where a bright cloud stands against a much darker one, up and to the left.
  p.all((x, y) => { const k = gas[at(x, y)], up = min(gas[at(x - 1, y)], gas[at(x, y - 1)]); return k ? tones[k > 4 && k < 9 && up < k - 1 ? k + 1 : k] : null; });
  // The hottest spots in the smaller knots.
  for (const [x, y, k] of [[140, 111, 11], [16, 53, 10], [21, 60, 10], [211, 114, 10], [216, 106, 10], [235, 104, 11], [203, 117, 10], [55, 16, 9], [72, 16, 9], [210, 32, 9], [72, 63, 11], [233, 57, 9]]) p.oval(x, y, 1.8, 1.2, tones[k - 1]).rect(x - 1, y, 2, 1, tones[k]);

  // Stars: many small ones, thinner over the bright gas, then bigger ones, then a few with a cross.
  for (let i = 0; i < 420; i++) { const x = floor(hash(i, 1, 0, 2) * w), y = floor(hash(i, 2, 0, 2) * h), c = hash(i, 3, 0, 2), k = gas[at(x, y)]; if (k < 3 || (k < 6 && c > 0.62)) p.dot(x, y, c > 0.9 ? '#fff4e0' : c > 0.8 ? '#ffc890' : c > 0.45 ? '#a6d8ea' : '#4f8296'); }
  for (let i = 0; i < 46; i++) { const x = floor(hash(i, 1, 0, 8) * w), y = floor(hash(i, 2, 0, 8) * h); if (gas[at(x, y)] < 6) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], i % 4 ? '#5f9cb8' : '#d08a5a').dot(x, y, '#ffffff'); }
  for (const [x, y, n, kind] of [[42, 31, 4, 2], [174, 58, 5, 1], [150, 8, 4, 2], [187, 91, 4, 0], [256, 87, 5, 2], [244, 32, 4, 1], [218, 68, 4, 0], [12, 27, 3, 0], [115, 95, 4, 1], [14, 77, 3, 0], [198, 26, 3, 0], [259, 58, 3, 0], [170, 20, 3, 0], [34, 106, 4, 0], [118, 12, 3, 0], [252, 112, 3, 0], [166, 108, 3, 1]]) {
    const [outer, inner] = [['#4f8fb0', '#bfe6f4'], ['#c8662e', '#ffc470'], ['#7d5cb8', '#d4bdf4']][kind];
    for (let k = n; k > 0; k--) p.dots([[x - k, y], [x + k, y], [x, y - k], [x, y + k]], k > n / 2 ? outer : inner); p.dots([[x - 1, y - 1], [x + 1, y - 1], [x - 1, y + 1], [x + 1, y + 1]], outer).dot(x, y, '#ffffff');
  }
  return p;
};
