// Our own: a castle on a pillar of rock above the clouds, its long bridge, and the dragon who rents the tower.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A castle on a pillar of rock above the clouds, a long arched bridge, and a dragon asleep on a tower.';

const sky = ['#7fa9d3', '#9dc0e0', '#b7d1e8', '#d3dff0', '#eee4ee'], rock = shades('#5b67b5'), wall = ['#7d78b0', '#a39cc9', '#c4bcd8', '#e2dcea', '#f7f3f7'], pink = shades('#d1669c'), roof = shades('#e08a72'), ink = '#262a5c', light = '#ffe3a0', mist = ['#a9b9dd', '#c4cfe9', '#e0e5f4', '#fbfafd'], jade = shades('#6fae9f');
const { sin, floor, round } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands(sky, (x, y) => y / 88 + 0.0004 * (x - 130), { soft: 0.6 }));
  // The moon by day, thin cloud, and rock pillars a long way off.
  p.oval(150, 17, 10, 10, mist[3]).oval(154, 14, 9, 9, (x, y) => (Math.hypot(x - 150, y - 17) < 11 ? sky[1] : null));
  for (const [x, y, n] of [[108, 30, 44], [122, 33, 50], [176, 9, 40], [186, 12, 52], [2, 14, 30], [226, 40, 34]]) p.rect(x, y, n, 1, mist[2]).rect(x + 5, y + 1, n - 12, 1, mist[3]);
  for (const [x, top, a, c] of [[134, 50, 9, 0], [152, 40, 13, 1], [172, 56, 8, 0], [190, 46, 11, 1], [118, 62, 8, 0]]) { p.poly([[x - a * 0.7, top + 3], [x - a * 0.2, top], [x + a * 0.5, top + 1], [x + a * 0.8, top + 6], [x + a, 110], [x - a, 110]], mist[c ? 0 : 1]).poly([[x + a * 0.2, top + 1], [x + a * 0.5, top + 1], [x + a * 0.8, top + 6], [x + a, 110], [x + a * 0.3, 110]], c ? '#97a9d3' : mist[0]); p.rect(x - a * 0.6, top + 2, a * 1.1, 2, jade[5]); }

  // Clouds in banks: the far one now, the near ones when the rock stands in them.
  const bank = (y, high, long, tones, seed) => { for (let x = 0; x < w; x++) { let top = 200; for (let i = -1; i < w / long + 1; i++) { const c = (i + 0.5 + 0.5 * hash(i, seed, 1, 1)) * long, r = long * (0.55 + 0.35 * hash(i, seed, 2, 1)), d = (x - c) / r; if (Math.abs(d) < 1) top = Math.min(top, y - high * Math.sqrt(1 - d * d) * (0.6 + 0.6 * hash(i, seed, 3, 1))); } top = round(Math.min(top, y)); for (let j = top; j < h; j++) p.dot(x, j, j < top + 2 ? tones[0] : j < top + 5 + 2 * sin(x / 5) ? tones[1] : tones[2]); } };
  bank(90, 9, 22, [mist[3], mist[2], mist[1]], 3);

  // Rock: a pillar for the castle, a cliff at the right edge, each cut into faces that get darker to the right.
  const cliff = (pts, base, faces) => part(p, (l) => { l.poly(pts, base); for (const [c, ...q] of faces) l.poly(q, (x, y) => (l.has(x, y) ? rock[c] : null)); }, ink);
  cliff([[8, 66], [22, 60], [60, 58], [104, 59], [121, 62], [116, 74], [119, 84], [108, 96], [110, 118], [18, 118], [22, 98], [12, 86], [15, 76]], rock[5], [
    [4, [34, 58], [60, 56], [58, 72], [49, 84], [53, 118], [30, 118], [34, 98], [29, 80]], [3, [58, 56], [80, 56], [84, 74], [75, 90], [79, 118], [52, 118], [49, 84], [58, 72]],
    [2, [80, 56], [101, 56], [97, 76], [105, 90], [99, 118], [78, 118], [75, 90], [84, 74]], [1, [101, 56], [124, 60], [122, 118], [98, 118], [105, 90], [97, 76]],
    [6, [8, 66], [22, 62], [28, 70], [16, 77]], [6, [14, 87], [25, 84], [31, 95], [21, 100]], [5, [40, 80], [48, 84], [50, 97], [38, 92]], [4, [60, 66], [76, 64], [80, 72], [64, 77]], [2, [56, 88], [72, 88], [74, 100], [58, 98]], [3, [84, 78], [95, 76], [100, 88], [88, 94]], [2, [102, 66], [114, 64], [112, 75], [101, 77]],
  ]);
  cliff([[212, 60], [230, 57], [262, 54], [262, 118], [226, 118], [228, 100], [218, 88], [221, 76]], rock[4], [
    [3, [234, 52], [251, 52], [246, 74], [251, 92], [244, 118], [236, 118], [239, 92], [231, 74]], [2, [251, 50], [264, 50], [264, 118], [244, 118], [251, 92], [246, 74]], [5, [216, 87], [228, 84], [236, 98], [228, 106]], [5, [212, 60], [226, 58], [229, 68], [220, 72]], [4, [240, 78], [246, 76], [250, 90], [241, 90]], [1, [252, 84], [264, 80], [264, 100], [254, 96]],
  ]);

  // The bridge, four tall arches, with somebody bringing the vegetables.
  part(p, (l) => { l.poly([[112, 62], [216, 60], [216, 118], [112, 118]], wall[2]).rect(112, 60, 104, 3, wall[3]); for (const x of [119, 143, 167, 191]) { for (let u = x; u < x + 19; u++) for (let y = 66; y < h; y++) if (y > 78 || Math.hypot(u - x - 9, y - 78) < 9.6) l.px[y * w + u] = null; } for (let x = 112; x < 216; x++) for (let y = 66; y < 118; y++) if (l.has(x, y) && (!l.has(x + 1, y) || !l.has(x + 2, y))) l.dot(x, y, wall[1]); }, ink);
  for (let x = 114; x < 214; x += 7) part(p, (l) => l.rect(x, 57, 4, 3, wall[3]), ink); p.line([[112, 65], [215, 65]], wall[1]);
  for (const x of [139, 163, 187]) p.rect(x, 82, 2, 1, wall[1]).rect(x - 1, 92, 2, 1, wall[1]).rect(x + 1, 74, 2, 1, wall[1]);

  // The castle. A tower: x is its middle, foot and top its height, r half its width; a roof, or battlements.
  const tower = (x, foot, top, r, cone, flag) => {
    part(p, (l) => l.rect(x - r, top, r * 2, foot - top, (u) => (u < x - r * 0.35 ? wall[4] : u < x + r * 0.4 ? wall[3] : wall[1])).rect(x - r - 1, top, r * 2 + 2, 3, (u) => (u < x + r * 0.4 ? wall[3] : wall[1])), ink);
    if (cone) { part(p, (l) => l.poly([[x - r - 3, top], [x, top - cone], [x + r + 2, top]], (u, y) => (u > x + (top - y) * 0.1 + r * 0.2 ? roof[2] : u < x - r * 0.45 + (top - y) * 0.12 ? roof[5] : roof[4])), ink); if (flag) part(p, (l) => l.rect(x - 1, top - cone - 7, 1, 8, ink).poly([[x, top - cone - 7], [x + 9, top - cone - 5], [x, top - cone - 2]], pink[4])); }
    else for (let u = x - r - 1; u < x + r; u += 5) part(p, (l) => l.rect(u, top - 3, 3, 3, u < x + r * 0.4 ? wall[4] : wall[2]), ink);
  };
  const slit = (x, y, on = true) => p.rect(x - 1, y, 4, 6, ink).rect(x, y - 1, 2, 1, ink).rect(x, y + 1, 2, 4, on ? light : rock[2]);
  tower(80, 50, 32, 5, 0); tower(32, 56, 30, 7, 17, true); slit(79, 39); slit(31, 38);
  // The keep, with a steep roof.
  part(p, (l) => l.rect(40, 33, 32, 28, (u) => (u < 62 ? wall[3] : wall[2])).poly([[37, 33], [44, 19], [68, 19], [75, 33]], (u, y) => (y < 21 ? roof[5] : (y + (floor(u / 3) % 2)) % 4 === 0 ? roof[3] : roof[4])), ink);
  for (const x of [45, 54, 63]) slit(x, 37); for (const x of [49, 59]) part(p, (l) => l.poly([[x - 3, 30], [x, 25], [x + 3, 30]], roof[5]).rect(x - 2, 29, 5, 4, wall[4]).rect(x, 30, 1, 2, ink), ink);
  // The curtain wall and the gate to the bridge.
  part(p, (l) => l.rect(18, 50, 96, 13, (u) => (u < 80 ? wall[3] : wall[2])).rect(18, 50, 96, 1, wall[4]), ink); for (let x = 19; x < 112; x += 6) part(p, (l) => l.rect(x, 47, 3, 3, wall[4]), ink);
  for (const [x, y] of [[40, 55], [47, 58], [66, 54], [72, 58], [84, 55], [29, 59]]) p.rect(x, y, 4, 1, wall[1]).rect(x + 2, y + 2, 4, 1, wall[1]);
  tower(16, 68, 42, 7, 14); slit(15, 49);
  tower(108, 64, 40, 8, 0); part(p, (l) => l.rect(104, 52, 8, 12, ink).oval(107.5, 52, 3.6, 4, ink)); p.rect(105, 58, 6, 5, light).rect(107, 50, 1, 13, wall[1]).rect(104, 54, 8, 1, wall[1]);
  for (const x of [54, 90]) part(p, (l) => l.poly([[x - 3, 51], [x + 4, 51], [x + 4, 61], [x + 0.5, 58], [x - 3, 61]], pink[4]).rect(x - 3, 51, 7, 1, pink[5]).rect(x, 54, 2, 2, light), ink);

  // The tall tower and its tenant: a tail round the wall, a body on top, its head on the roof next door.
  tower(96, 52, 24, 8, 0); slit(95, 43);
  part(p, (l) => l.curve([[87, 45], [83, 41], [92, 38], [101, 37], [108, 32], [107, 25]], jade[3], [2, 4, 5, 6, 6]), ink); part(p, (l) => l.poly([[88, 48], [81, 47], [85, 41]], pink[4]), ink);
  part(p, (l) => l.blob([[81, 24], [82, 15], [90, 9], [101, 9], [109, 15], [111, 24], [106, 30], [98, 26], [88, 26]], jade[4]).each((c, x, y) => (x > 105 || y > 22 ? jade[3] : c)), ink);
  part(p, (l) => l.curve([[88, 20], [82, 16], [75, 16], [70, 17]], jade[4], [10, 8, 7]).blob([[55, 18], [56, 12], [63, 10], [71, 10], [76, 14], [74, 20], [64, 22]], jade[4]).each((c, x, y) => (y > 18 ? jade[5] : c)), ink);
  for (const x of [66, 74]) part(p, (l) => l.curve([[x, 11], [x + 2, 8], [x + 6, 6]], light, [4, 3, 1]), ink);
  part(p, (l) => l.poly([[84, 19], [89, 4], [98, 5], [107, 11], [102, 13], [98, 12], [95, 16], [90, 14]], pink[4]).line([[89, 5], [94, 15]], pink[2]).line([[90, 5], [102, 12]], pink[2]).line([[88, 5], [84, 18]], pink[5]), ink);
  p.line([[62, 15], [64, 16], [66, 15]], ink).dot(57, 14, ink).line([[55, 18], [61, 18]], jade[2]);
  for (const [x, y, r] of [[52, 9, 1.4], [48, 4, 2.2]]) p.ring(x, y, r, r, mist[3]);

  // The far end: a gatehouse, a tree in flower, and petals on the wind.
  tower(222, 62, 38, 7, 13); slit(221, 44); part(p, (l) => l.rect(218, 53, 7, 9, ink)); p.rect(219, 57, 5, 5, light);
  part(p, (l) => l.curve([[246, 58], [244, 48], [249, 38], [246, 26]], rock[1], [6, 5, 4, 2]).curve([[248, 42], [256, 34]], rock[1], 3).curve([[246, 44], [238, 36]], rock[1], 3), ink);
  part(p, (l) => { for (const [x, y, r] of [[236, 32, 8], [245, 21, 10], [256, 27, 9], [250, 34, 8]]) l.oval(x, y, r, r * 0.8, pink[4]); const was = l.layer().put(l); l.each((c, x, y) => (!was.has(x + 4, y + 5) ? pink[3] : !was.has(x - 4, y - 3) || (x * 5 + y * 3) % 23 === 0 ? pink[5] : c)); }, ink);
  part(p, (l) => l.rect(200, 53, 9, 5, roof[3]).rect(200, 53, 9, 1, roof[5]).oval(202, 52, 1.6, 1.6, jade[5]).oval(206, 52, 1.6, 1.6, light), ink); part(p, (l) => l.oval(204, 58, 2, 2, wall[4]), ink);
  part(p, (l) => l.rect(186, 51, 9, 4, wall[1]).rect(186, 54, 2, 5, wall[1]).rect(193, 54, 2, 5, wall[1]).rect(182, 47, 5, 4, wall[1]).rect(185, 43, 1, 4, wall[2]).rect(187, 44, 1, 3, wall[2]), ink); p.dot(183, 48, ink).line([[195, 53], [199, 55]], ink);
  part(p, (l) => l.rect(174, 51, 5, 8, pink[3]).oval(176, 47, 2.4, 2.6, '#f2c8b0').rect(172, 44, 9, 2, light).rect(174, 42, 5, 2, light).rect(174, 47, 1, 2, ink), ink); p.line([[179, 53], [182, 51]], ink);
  for (let i = 0; i < 16; i++) { const x = 214 - hash(i, 1, 4, 4) * 84, y = 22 + hash(i, 2, 4, 4) * 30; p.dot(x, y, pink[4]).dot(x + 1, y, pink[5]); }

  // Water falling off the rock into the clouds.
  p.poly([[38, 63], [45, 63], [47, 112], [36, 112]], mist[2]).rect(39, 63, 2, 40, mist[3]).rect(43, 66, 1, 40, mist[0]).rect(37, 80, 1, 24, mist[0]); part(p, (l) => l.rect(36, 60, 11, 3, ink).rect(38, 61, 7, 2, rock[0]));
  for (const [x, y, r] of [[8, 66, 5], [60, 64, 4], [98, 66, 5], [252, 58, 5], [234, 60, 4]]) part(p, (l) => l.oval(x, y, r * 1.6, r * 0.7, jade[4]).oval(x - 2, y - 1, r, r * 0.4, jade[5]), ink);
  bank(105, 10, 26, [mist[3], mist[2], mist[1]], 7);
  bank(114, 9, 34, [mist[3], mist[3], mist[2]], 12);
  return p;
};
