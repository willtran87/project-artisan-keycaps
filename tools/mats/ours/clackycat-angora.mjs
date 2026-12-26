// Our own: two white angoras at the hairdresser's, and what has come off the first one so far.
import { Pic, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A white angora cat on a salon chair by a heap of its own fluff, and another waiting under the dryer.';

const white = '#fbfafa', pale = '#ecebeb', mist = '#d3cfd2', grey = '#b2b0b1', dark = '#52504e', ink = '#383534', pink = '#f2b8bd', rose = shades('#dd8f99'), steel = shades('#a3a2a5'), sky = '#7fb0c6', amber = '#d9a44e';

/** A lock of long hair: a pointed wisp from (x, y) to (u, v). */
const lock = (l, x, y, u, v, c, wide = 7) => l.curve([[x, y], [(x + u) / 2 + (v - y) * 0.14, (y + v) / 2 - (u - x) * 0.14], [u, v]], c, [wide, wide * 0.75, 1]);
/** Locks all along a line, each hanging the way `to` says. */
const fringe = (l, list, c, wide) => { for (const [x, y, u, v] of list) lock(l, x, y, x + u, y + v, c, wide); };

/** A fluffy white head. `eyes` are two colours, or null when they are shut. */
function head(p, x, y, r, eyes) {
  const T = (u, v) => [x + r * u, y + r * v];
  part(p, (l) => {
    l.poly([T(-1, 0), T(-1.02, -1.25), T(-0.15, -0.62)], white).poly([T(1, 0), T(1.02, -1.25), T(0.15, -0.62)], white);
    l.blob([T(0, -0.78), T(-0.62, -0.62), T(-1, -0.05), T(-0.86, 0.5), T(-0.4, 0.8), T(0, 0.86), T(0.4, 0.8), T(0.86, 0.5), T(1, -0.05), T(0.62, -0.62)], white);
    for (const s of [-1, 1]) for (const [a, b, c, d] of [[0.8, 0.05, 1.28, 0.2], [0.75, 0.3, 1.22, 0.62], [0.55, 0.5, 0.92, 0.98]]) lock(l, ...T(s * a, b), ...T(s * c, d), white, r * 0.42);
  }, ink);
  for (const s of [-1, 1]) {
    p.poly([T(s * 0.86, -0.42), T(s * 0.88, -0.98), T(s * 0.42, -0.62)], pink).line([T(s * 0.66, -0.42), T(s * 0.76, -0.76)], white);
    const [ex, ey] = T(s * 0.44, 0.08);
    if (eyes) p.oval(ex, ey, r * 0.2, r * 0.22, ink).oval(ex, ey, r * 0.2 - 1, r * 0.22 - 1, eyes[(s + 1) / 2]).rect(Math.round(ex), Math.round(ey - r * 0.16), 1, Math.round(r * 0.34), ink).dot(ex - 1, ey - 1, white);
    else p.curve([[ex - r * 0.2, ey], [ex, ey + r * 0.14], [ex + r * 0.2, ey]], ink);
    p.line([T(s * 0.72, 0.36), T(s * 1.42, 0.3)], grey).line([T(s * 0.72, 0.48), T(s * 1.36, 0.6)], grey);
  }
  const [nx, ny] = T(0, 0.34).map(Math.round);
  p.rect(nx - 1, ny, 3, 1, rose[3]).dot(nx, ny + 1, rose[3]).dots([[nx, ny + 2], [nx - 1, ny + 3], [nx - 2, ny + 3], [nx + 1, ny + 3], [nx + 2, ny + 3]], ink);
}

export default (w, h) => {
  // Pink tiles above, a dark skirting, and a checked floor.
  const p = new Pic(w, h, (x, y) => (y % 12 === 0 || (x + (Math.floor(y / 12) % 2) * 10) % 20 === 0 ? '#e9a8af' : pink));
  p.rect(0, 84, w, 6, dark).rect(0, 84, w, 1, white).rect(0, 85, w, 1, grey);
  p.rect(0, 90, w, 25, (x, y) => { const d = (y - 74) / 16, k = Math.floor((x - 130) / (13 * d) + 400) + (y > 104 ? 2 : y > 96 ? 1 : 0); return k % 2 ? pale : grey; });

  // A shelf of bottles, and a mirror with bulbs round it.
  part(p, (l) => { l.rect(6, 36, 56, 3, white).rect(12, 39, 2, 4, steel[2]).rect(54, 39, 2, 4, steel[2]); }, ink);
  for (const [x, n, m, c] of [[9, 7, 15, steel[4]], [19, 6, 11, rose[4]], [28, 8, 17, dark], [39, 6, 12, white], [48, 9, 9, sky]]) part(p, (l) => l.rect(x, 35 - m, n, m, c).rect(x + 2, 31 - m, n - 4, 4, white).rect(x, 35 - m + 4, n, 3, c === white ? rose[4] : white).rect(x + n - 1, 35 - m, 1, m, mix(c, ink, 0.25)), ink);
  part(p, (l) => l.rect(80, 6, 66, 56, rose[5]).rect(84, 10, 58, 48, steel[5]).poly([[92, 10], [106, 10], [84, 44], [84, 24]], '#eeeef1').poly([[112, 10], [117, 10], [84, 58], [84, 51]], '#eeeef1'), ink);
  for (let i = 0; i < 6; i++) for (const [x, y] of [[84 + i * 11, 8], [82, 12 + i * 9], [143, 12 + i * 9]]) p.rect(x, y, 2, 2, '#fff3cf');

  // The fluff so far, with the brush still in it.
  p.oval(42, 109, 40, 3, mix(grey, ink, 0.25));
  part(p, (l) => l.line([[62, 66], [72, 44]], rose[3], 6).line([[60, 65], [70, 44]], rose[5], 1).oval(58, 72, 7, 10, rose[2], 0.4), ink);
  const lumps = [[22, 92, 17], [60, 93, 18], [41, 78, 19], [28, 76, 12], [57, 78, 11], [40, 98, 14], [9, 103, 8], [74, 103, 7]];
  const heap = part(p, (l) => { for (const [x, y, r] of lumps) l.oval(x, y, r, Math.min(r, 109 - y), white); fringe(l, [[14, 80, -9, 2], [18, 70, -7, -4], [30, 62, -5, -7], [46, 62, 6, -5], [66, 76, 9, -3], [76, 90, 8, 1], [6, 96, -5, 2]], white, 7); }, ink);
  heap.each((c, x, y) => (c === ink ? c : y > 102 + 2 * Math.sin(x / 5) ? pale : c)); p.put(heap);
  for (const [x, y, r] of [[22, 88, 7], [58, 90, 8], [41, 76, 9], [40, 98, 6], [27, 74, 4], [58, 76, 4], [73, 102, 3], [9, 102, 3]]) p.curve([[x - r, y + r * 0.4], [x - r * 0.7, y - r * 0.6], [x + r * 0.2, y - r * 0.8], [x + r * 0.8, y], [x + r * 0.2, y + r * 0.7], [x - r * 0.3, y + r * 0.1]], mist);
  for (const [x, y] of [[88, 105], [172, 111], [184, 100]]) part(p, (l) => l.oval(x, y, 3, 1.6, white), grey);

  // The chair.
  p.oval(118, 109, 24, 3, mix(grey, ink, 0.25));
  part(p, (l) => l.rect(113, 92, 9, 14, steel[4]).rect(119, 92, 3, 14, steel[2]).oval(117.5, 107, 17, 2.4, steel[3]).rect(103, 105, 30, 1, steel[6]), ink);
  part(p, (l) => l.blob([[82, 84], [90, 81], [146, 81], [154, 84], [152, 94], [118, 97], [84, 94]], rose[3]).rect(84, 83, 68, 2, rose[5]), ink);

  // The cat: tail first, then a body made of locks, then the ruff.
  const tail = part(p, (l) => { l.curve([[138, 80], [156, 86], [161, 98], [154, 108]], white, [12, 15, 13, 8]); fringe(l, [[158, 84, 11, 1], [162, 90, 11, 6], [163, 97, 9, 9], [158, 103, 4, 10], [152, 98, -6, 11], [150, 92, -8, 9]], white, 7); }, ink);
  for (const [x, y] of [[156, 88], [160, 95], [155, 99]]) p.curve([[x, y - 3], [x + 3, y + 1], [x + 3, y + 5]], mist);
  part(p, (l) => {
    l.blob([[118, 38], [99, 50], [90, 68], [88, 82], [98, 89], [118, 90], [138, 89], [148, 82], [146, 68], [137, 50]], white);
    fringe(l, [[97, 56, -9, 9], [93, 66, -9, 9], [91, 75, -8, 11], [139, 56, 9, 9], [143, 66, 9, 9], [145, 75, 8, 11], [96, 82, -5, 11], [140, 82, 5, 11]], white, 9);
  }, ink);
  part(p, (l) => { l.rect(106, 74, 11, 18, white).rect(120, 74, 11, 18, white).oval(111, 91, 6, 4, white).oval(125.5, 91, 6, 4, white); }, ink);
  p.rect(107, 66, 23, 14, white).dots([[109, 93], [112, 93], [124, 93], [127, 93]], ink);
  for (const [x, y, s] of [[97, 64, -1], [95, 74, -1], [101, 80, -1], [139, 64, 1], [142, 74, 1], [135, 80, 1]]) p.curve([[x, y - 4], [x + s * 1, y], [x + s * 4, y + 4]], mist);
  // The ruff.
  for (const [y, n, wide, c] of [[62, 7, 15, white], [54, 6, 13, white]]) { const l = part(p, (l) => { for (let i = 0; i < n; i++) { const t = (i / (n - 1)) * 2 - 1; lock(l, 118 + t * wide, y - 6, 118 + t * (wide + 6), y + 15 - Math.abs(t) * 7, c, 9); } l.oval(118, y - 6, wide + 2, 8, c); }, mist); }
  head(p, 118, 38, 21, [sky, amber]);

  // The next one, in a cape and curlers under the dryer, asleep.
  p.oval(216, 109, 28, 3, mix(grey, ink, 0.25));
  part(p, (l) => l.rect(247, 14, 4, 94, steel[4]).rect(249, 14, 2, 94, steel[2]).rect(236, 106, 24, 3, steel[3]).rect(228, 12, 24, 4, steel[4]), ink);
  part(p, (l) => l.blob([[186, 62], [194, 56], [236, 56], [244, 62], [242, 102], [188, 102]], rose[3]).rect(194, 102, 4, 6, steel[3]).rect(232, 102, 4, 6, steel[3]).rect(188, 92, 54, 3, rose[2]), ink);
  part(p, (l) => l.oval(200, 94, 6, 4, white).oval(228, 94, 6, 4, white), ink);
  part(p, (l) => l.blob([[215, 54], [200, 62], [193, 80], [190, 92], [214, 96], [239, 92], [236, 80], [229, 62]], steel[5]).each((c, x) => (x > 231 ? steel[3] : c)), ink);
  for (const [x, y] of [[205, 72], [215, 80], [226, 74], [202, 87], [224, 89]]) p.poly([[x - 2, y], [x, y - 2], [x + 2, y], [x, y + 2]], rose[4]);
  head(p, 215, 50, 16, null);
  for (const [x, y] of [[210, 41], [220, 41]]) part(p, (l) => l.rect(x - 3, y - 2, 7, 5, rose[4]).rect(x - 3, y - 2, 7, 1, rose[6]).rect(x - 3, y, 7, 1, rose[2]), ink);
  part(p, (l) => l.blob([[190, 29], [192, 13], [204, 3], [215, 1], [226, 3], [238, 13], [240, 29]], (x, y) => (y > 29 ? null : y > 25 ? steel[2] : x < 200 ? steel[6] : x > 230 ? steel[3] : steel[5])), ink);
  for (let i = 0; i < 5; i++) p.rect(202 + i * 6, 12, 3, 2, steel[2]);
  p.line([[197, 21], [199, 14], [204, 9]], white, 2);
  return p;
};
