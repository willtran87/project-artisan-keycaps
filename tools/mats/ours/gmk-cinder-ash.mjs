// Our own: what is left of a campfire at first light, seen from close by.
import { Pic, bands, hash, mix, noise, shades } from '../kit.mjs';
import { hills, part, pine } from '../bits.mjs';

export const shows = 'A burnt down campfire in pale ash at dawn, its last embers warming a coffee pot and a small grey bird.';

const { PI, abs, cos, floor, hypot, max, round, sin } = Math;
const ash = shades('#c6c6c4'), mist = '#dededc', mid = shades('#aaaaa8'), char = shades('#55524f'), ink = '#262423', white = '#f3f3ef', stone = shades('#918f8c'), fire = ['#ffe08a', '#f9a14a', '#e2652c', '#9c3a24'], tin = shades('#7d8a92');
const HX = 112, HY = 80;

/** A burnt log from its cold end to the hot one. The skin has split into blocks, and the cracks still glow near the middle. */
function log(p, x0, y0, x1, y1, wide, seed) {
  const L = hypot(x1 - x0, y1 - y0), [c, s] = [(x1 - x0) / L, (y1 - y0) / L], up = c > 0 ? 1 : -1, at = (u, v) => [x0 + u * c - v * s * up, y0 + u * s + v * c * up], half = wide / 2;
  part(p, (l) => {
    l.poly([at(0, -half), at(L * 0.5, -half * 1.04), at(L * 0.9, -half * 0.8), at(L, -half * 0.2), at(L * 0.97, half * 0.7), at(L * 0.5, half), at(0, half)], char[2]);
    l.each((k, x, y) => {
      const u = (x - x0) * c + (y - y0) * s, v = (-(x - x0) * s + (y - y0) * c) * up + (noise(u / 6, 1, 1, seed) - 0.5) * 3.4, deep = max(0, v + half), row = floor(deep / (wide / 4)), hot = 1 - hypot((x - HX) / 72, (y - HY) / 56), a = u + row * 5.3 + noise(u / 7, row * 2.7, 1, seed) * 11 + deep * 0.35, n = 11 + row, crack = a % n < 1.1 || (deep % (wide / 4) < 1 && noise(u / 5, row, 9, seed) > 0.3);
      if (crack) return hot > 0.72 ? fire[0] : hot > 0.56 ? fire[1] : hot > 0.4 ? fire[2] : hot > 0.27 ? fire[3] : char[0];
      if (hot > 0.42 && row === 0 && hash(floor(a / n), row, seed, 2) < 0.75) return white;
      if (hot > 0.55 && row === 1 && hash(floor(a / n), row, seed, 3) < 0.4) return ash[4];
      return row === 0 ? char[4] : row === 1 ? char[3] : row === 2 ? char[2] : char[1];
    });
    // The sawn end, with its rings.
    l.oval(...at(0, 0), wide * 0.22, half, char[4], Math.atan2(s, c)).oval(...at(0, 0), wide * 0.13, half * 0.62, char[2], Math.atan2(s, c)).oval(...at(0, 0), wide * 0.06, half * 0.3, char[5], Math.atan2(s, c));
  }, ink);
}
/** A stone of the ring. */
const rock = (p, x, y, rx, ry, seed) => part(p, (l) => { l.blob(Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 2 * PI, k = 0.88 + 0.22 * hash(i, seed, 4, 4); return [x + rx * k * cos(a), y + ry * k * sin(a)]; }), stone[4]); l.each((c, i, j) => { const t = ((i - x) / rx) * 0.5 + (j - y) / ry; return t < -0.5 ? ash[5] : t < -0.05 ? stone[5] : t > 0.55 ? stone[2] : c; }); }, ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([ash[4], mix(ash[4], mist, 0.5), mist, '#e8e8e4', mist], (x, y) => y / 62, { soft: 0.6 }));
  // Morning mist, with hills and bare trees standing in it.
  hills(p, 34, 9, 44, mix(ash[4], mist, 0.35), 3); hills(p, 44, 6, 36, ash[4], 8);
  for (let x = 4; x < w; x += 7) { const n = 14 + 12 * hash(x, 1, 1, 1); pine(p, x, 58, n, Array(7).fill(mix(mid[4], ash[4], 0.55))); }
  for (const [x, y, n] of [[34, 62, 44], [66, 60, 34], [178, 60, 40], [212, 63, 50], [246, 62, 44]]) { p.curve([[x, y], [x + 1, y - n * 0.5], [x - 1, y - n]], mid[4], [4, 1]); for (const [t, a] of [[0.4, 1], [0.52, -1], [0.66, 1], [0.78, -1], [0.88, 1]]) p.curve([[x, y - n * t], [x + a * n * 0.1, y - n * (t + 0.05)], [x + a * n * 0.2, y - n * (t + 0.17)]], mid[4], [2, 1]); }
  // The ground, grey with old ash.
  for (let x = 0; x < w; x++) { const y = round(58 + 1.6 * sin(x / 19) + sin(x / 7)); for (let j = y; j < h; j++) p.dot(x, j, bands([mist, ash[4], ash[4], mid[4], mid[4]], (i, k) => (k - 56) / 62, { soft: 0.7 })); }
  for (let i = 0; i < 40; i++) { const x = round(hash(i, 1, 3, 3) * w), y = 64 + round(hash(i, 2, 3, 3) * 48); p.rect(x, y, 4 + (i % 5), 1, y > 88 ? mid[3] : mid[4]); }
  for (const [x, y] of [[8, 74], [18, 82], [236, 70], [250, 78], [150, 63], [84, 62]]) for (const d of [-3, 0, 3]) p.line([[x + d * 0.4, y], [x + d, y - 6 + abs(d) * 0.5]], mid[3]);

  // A stump at the left, burnt long before.
  part(p, (l) => l.poly([[-6, 88], [0, 58], [4, 50], [9, 56], [14, 46], [20, 54], [26, 52], [28, 64], [36, 88]], char[2]).each((c, x, y) => (x < 4 + (y - 50) * 0.02 ? char[4] : (x + round(2 * sin(y / 6))) % 7 === 0 ? char[0] : x > 22 + (y - 50) * 0.2 ? char[1] : x < 12 ? char[3] : c)), ink);

  // Stones at the back, the bed of ash, and a glow where the logs meet.
  for (const [x, y, a, b] of [[62, 68, 10, 6], [84, 63, 11, 6], [108, 61, 11, 6], [132, 62, 11, 6], [154, 66, 10, 6], [170, 73, 9, 7]]) rock(p, x, y, a, b, x);
  part(p, (l) => l.oval(HX, 86, 66, 21, bands(['#f7c98a', '#ecd9bd', white, mist, ash[4]], (x, y) => hypot((x - HX) / 70, (y - 82) / 24), { soft: 0.6 })), mid[2]);
  for (let i = 0; i < 26; i++) { const a = hash(i, 1, 6, 6) * 2 * PI, d = 0.3 + 0.62 * hash(i, 2, 6, 6), x = round(HX + 62 * d * cos(a)), y = round(87 + 18 * d * sin(a)); p.rect(x, y, 5, 1, mid[4]).rect(x + 1, y - 1, 3, 1, white); }

  // The logs, leaning in from three sides, and the embers under them.
  log(p, 170, 56, 116, 80, 17, 3);
  for (const [x, y, r] of [[104, 86, 5], [116, 89, 6], [128, 86, 5], [110, 80, 6], [122, 81, 5], [95, 90, 4], [136, 92, 4]]) part(p, (l) => l.blob([[x - r, y], [x - r * 0.4, y - r * 0.8], [x + r * 0.7, y - r * 0.7], [x + r, y + r * 0.2], [x, y + r * 0.7]], fire[2]).each((c, i, j) => ((i - x) * 0.4 + j - y < -r * 0.2 ? fire[1] : (i - x) * 0.4 + j - y > r * 0.45 ? fire[3] : c)).rect(x - 1, y - 2, 3, 2, fire[0]), ink);
  log(p, 40, 62, 108, 79, 20, 7);
  log(p, 74, 107, 118, 86, 18, 5);
  for (const [x, y, r] of [[128, 98, 5], [140, 100, 4], [152, 94, 4], [60, 90, 4]]) part(p, (l) => l.blob([[x - r, y], [x - r * 0.4, y - r * 0.8], [x + r * 0.7, y - r * 0.7], [x + r, y + r * 0.2], [x, y + r * 0.7]], char[2]).each((c, i, j) => ((i - x) * 0.4 + j - y < -r * 0.2 ? char[4] : c)).line([[x - 1, y - 1], [x + r * 0.5, y + 1]], fire[2]), ink);

  // Smoke: one ribbon that takes its time.
  const ribbon = (pts, a) => { const l = p.layer().curve(pts, white, a); l.each((c, x, y) => (l.has(x + 2, y) ? c : ash[4])); p.put(l); };
  ribbon([[112, 74], [104, 62], [118, 50], [110, 36], [96, 24], [106, 10], [100, -4]], [2, 4, 6, 8, 9, 10]); ribbon([[122, 76], [130, 64], [122, 54], [136, 42], [130, 30], [140, 18]], [1, 3, 4, 3, 1]);

  // Stones in front.
  for (const [x, y, a, b] of [[44, 90, 9, 8], [52, 102, 11, 8], [156, 104, 13, 8], [176, 94, 11, 9], [132, 110, 13, 8], [106, 113, 14, 7], [80, 113, 13, 7]]) rock(p, x, y, a, b, x + 1);

  // The pot, still warm, on a flat stone, and a mug beside it.
  p.oval(218, 107, 36, 4, mid[2]); rock(p, 214, 100, 30, 9, 12);
  part(p, (l) => l.curve([[230, 62], [243, 64], [243, 80], [232, 86]], ink, 4), null);
  part(p, (l) => { l.curve([[203, 78], [192, 74], [188, 64]], tin[4], [8, 4]).poly([[204, 58], [228, 58], [236, 94], [196, 94]], tin[4]).each((c, x, y) => { const m = 216, k = (x - m) / (12 + (y - 58) * 0.22); return x < 200 && y < 82 ? (y < 70 ? '#a3adb3' : c) : k < -0.62 ? '#a3adb3' : k < -0.4 ? white : k > 0.72 ? tin[2] : k > 0.35 ? tin[3] : c; }).rect(196, 91, 40, 3, tin[2]).poly([[203, 58], [207, 52], [225, 52], [229, 58]], '#a3adb3').rect(219, 53, 8, 5, tin[3]).rect(203, 57, 26, 2, white).oval(216, 49, 3, 2.4, char[3]); }, ink);
  for (const [x, y] of [[208, 70], [222, 66], [214, 82], [226, 80], [206, 88], [219, 74]]) p.rect(x, y, 2, 1, white);
  p.curve([[187, 58], [184, 52], [189, 46], [185, 40]], white, 2);
  part(p, (l) => l.ring(253, 97, 3.4, 3.6, white, 0, 2).rect(238, 90, 14, 14, white).rect(248, 90, 4, 14, ash[3]).rect(238, 90, 14, 2, tin[4]).rect(238, 102, 14, 2, ash[3]), ink);

  // The bird, who takes the warm end of the coldest log.
  part(p, (l) => l.blob([[52, 48], [54, 40], [61, 35], [69, 36], [73, 42], [73, 50], [68, 56], [58, 56]], mid[3]).each((c, x, y) => (x > 64 && y > 43 ? white : y < 39 ? mid[4] : c)).poly([[54, 48], [44, 45], [43, 49], [54, 53]], mid[2]).blob([[55, 47], [62, 44], [66, 49], [60, 54], [55, 52]], mid[2]), ink);
  p.rect(68, 40, 2, 2, ink).dot(68, 40, white).poly([[74, 41], [78, 43], [74, 45]], ink).line([[62, 57], [62, 61]], ink).line([[67, 57], [67, 62]], ink);
  // Sparks that have not given up.
  for (const [x, y, k] of [[96, 58, 1], [126, 48, 2], [146, 44, 2], [90, 40, 2], [118, 28, 3], [152, 60, 1], [84, 76, 1]]) p.rect(x, y, 2, 1, fire[k]);
  return p;
};
