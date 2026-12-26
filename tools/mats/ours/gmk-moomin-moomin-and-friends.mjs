// Our own: a quiet northern valley by the sea, with nobody from the books in it.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'A pale northern valley with birches, a lighthouse, and a goat on the turf roof that puzzles two sheep.';

const { round, sin } = Math;
const air = shades('#b8bdc3'), sky = '#dae1e9', grey = shades('#969799'), rose = shades('#cba398'), hay = shades('#d4cd9f'), ink = '#45474f', white = '#f8f7f2', cream = '#f1ece0', warm = '#ffe9a8', moss = shades('#b3b594');

/** A hill or shore from a smooth line of points down to the foot of the picture. */
const land = (p, pts, c) => { const top = []; for (const [x, y] of smooth(pts, false, 40)) if (x >= -1 && x <= p.w) top[round(x)] ??= y; for (let x = 0; x < p.w; x++) if ((top[x] ??= top[x - 1]) !== undefined) for (let j = round(top[x]); j < p.h; j++) p.dot(x, j, typeof c === 'function' ? c(x, j, round(top[x])) : c); return p; };

/** A birch from (x, y) up to (x + lean, top). */
function birch(p, x, y, top, wide, lean) {
  const at = (t) => [x + lean * t * t, y + (top - y) * t];
  part(p, (l) => { l.line(smooth([at(0), at(0.3), at(0.6), at(1)]), white, [wide * 1.25, wide, wide * 0.8, wide * 0.6]); for (const [a, s, n] of [[0.52, 1, 16], [0.64, -1, 15], [0.76, 1, 14], [0.86, -1, 12]]) { const [u, v] = at(a); l.curve([[u, v], [u + s * n * 0.5, v - n * 0.45], [u + s * n, v - n * 0.5]], cream, [2.4, 1]); } }, ink);
  for (let j = 0; j < 26; j++) { const t = 0.02 + j * 0.037, [u, v] = at(t), s = hash(j, x, 1, 1) < 0.5 ? -1 : 1, r = (wide * (1.2 - t * 0.6)) / 2; p.line([[u + s * r, v], [u + s * r * (0.1 - hash(j, x, 2, 1) * 0.6), v]], ink); if (j % 5 === 2) p.rect(round(u) - 1, round(v), 2, 2, ink); }
  for (let v = top; v < y; v++) { const t = (v - y) / (top - y), u = round(x + lean * t * t + (wide * (1.2 - t * 0.6)) / 2 - 1); if (p.get(u, v) === white) p.dot(u, v, air[4]); }
}
/** Leaves in a loose bunch that hangs. */
const leaves = (p, x, y, n, seed) => { const l = p.layer(); for (let i = 0; i < n; i++) { const a = x + (hash(i, 1, seed, 8) - 0.5) * n * 1.5, b = y + (hash(i, 2, seed, 8) - 0.5) * n * 0.75; l.oval(a, b, 3.4, 2.2, hay[2]); } l.each((c, i, j) => (l.has(i, j + 3) && l.has(i + 2, j + 1) ? hay[4] : c)); for (let i = 0; i < n; i++) { const a = round(x + (hash(i, 3, seed, 8) - 0.6) * n * 1.3), b = round(y + (hash(i, 4, seed, 8) - 0.65) * n * 0.6); if (l.has(a, b) && l.has(a + 2, b)) l.dots([[a, b], [a + 1, b], [a + 1, b - 1]], hay[6]); } p.put(l); };

export default (w, h) => {
  const p = new Pic(w, h, bands([mix(sky, air[4], 0.45), sky, sky, '#e6e9ec', cream, '#f6ead9'], (x, y) => y / 62, { soft: 0.6 }));
  for (const [x, y, n] of [[150, 13, 58], [176, 20, 70], [120, 27, 40], [204, 33, 44], [60, 8, 36]]) p.rect(x, y, n, 2, '#eef0f1').rect(x + 8, y - 1, n - 20, 1, '#eef0f1').rect(x + 5, y + 2, n - 16, 1, sky);
  // Fells on both sides of the sound, with old snow on them.
  const fell = (pts, c, d, snow, seed) => land(p, pts, (x, y, top) => { const depth = y - top, gully = (x + round(5 * sin(y / 9 + seed)) + y * 0.4) % 17; return depth < 3 + 5 * hash(x >> 2, seed, 1, 1) || (gully < 4 && depth < 26 - 8 * hash(x >> 3, seed, 2, 1)) ? snow : gully > 9 ? d : c; });
  fell([[-10, 26], [10, 20], [34, 9], [52, 22], [70, 17], [96, 34], [118, 46], [140, 58], [150, 64]], '#c3c9d1', '#bac1ca', '#eef1f4', 2);
  fell([[205, 66], [222, 56], [240, 46], [254, 50], [270, 44]], '#ccd2d9', '#c3cad3', '#eef1f4', 5);
  // The sea, and a boat that is in no hurry.
  p.rect(112, 62, 150, 40, bands(['#e4e0d8', sky, '#cdd5de', air[4], air[4]], (x, y) => (y - 62) / 36, { soft: 0.6 })).rect(112, 62, 150, 1, air[4]);
  glints(p, 65, 96, [white, air[3], white], 5, { n: 60, x0: 140, x1: 260 });
  part(p, (l) => l.poly([[172, 64], [172, 49], [162, 64]], white).poly([[174, 64], [174, 52], [180, 64]], cream).poly([[161, 65], [182, 65], [179, 69], [164, 69]], rose[3]), grey[2]);
  p.rect(160, 71, 24, 1, white);

  // The valley: far meadow, near meadow, and a stream that takes the long way down.
  land(p, [[-10, 58], [30, 54], [70, 60], [110, 66], [134, 72], [146, 80], [150, 116]], (x, y, top) => (y < top + 1 ? hay[5] : mix(moss[4], air[5], 0.4)));
  for (let x = 2; x < 104; x += 5) { const y = round(57 + x * 0.09 + 2 * sin(x / 13)), n = 6 + ((x * 7) % 5); p.poly([[x, y - n], [x + 3, y], [x - 3, y]], x % 3 ? '#a3aca9' : '#afb7b3'); }
  land(p, [[-10, 74], [40, 72], [90, 77], [130, 84], [170, 91], [210, 95], [240, 92], [270, 94]], (x, y, top) => (y < top + 1 ? hay[6] : y < top + 12 ? hay[4] : y < top + 14 && (x + y) & 1 ? hay[4] : mix(hay[4], moss[3], 0.45)));
  const brook = smooth([[60, 66], [92, 70], [104, 76], [86, 83], [96, 91], [136, 94], [150, 100], [140, 108], [150, 122]]);
  p.line(brook, grey[4], [2, 5, 8, 10, 15]).line(brook, sky, [1, 3, 6, 8, 13]).line(brook.map(([x, y]) => [x - 1, y - 1]), white, [0.5, 1, 1, 2, 2]);

  // The lighthouse on its rock.
  part(p, (l) => l.blob([[196, 100], [200, 88], [210, 82], [222, 79], [238, 80], [248, 88], [262, 92], [264, 102], [230, 105]], grey[4]).each((c, x, y) => ((x - 226) * 0.3 + y < 84 ? air[5] : (x + y * 2) % 19 < 4 ? grey[3] : (x - 226) * 0.5 + y > 100 ? grey[3] : c)), ink);
  part(p, (l) => l.rect(236, 67, 20, 16, rose[4]).rect(248, 67, 8, 16, rose[3]).poly([[233, 68], [238, 59], [254, 59], [259, 68]], grey[3]).line([[238, 59], [254, 59]], air[5]).rect(241, 73, 5, 5, ink).rect(242, 74, 3, 3, warm).rect(250, 73, 4, 10, ink).rect(250, 55, 3, 5, grey[3]), ink);
  part(p, (l) => l.poly([[216, 40], [230, 40], [234, 82], [212, 82]], white).each((c, x, y) => ((y > 48 && y < 57) || (y > 66 && y < 75) ? (x > 226 ? rose[2] : rose[4]) : x > 226 ? air[4] : c)).rect(221, 43, 3, 4, ink).rect(221, 60, 3, 4, ink).rect(220, 76, 5, 6, ink), ink);
  part(p, (l) => l.rect(218, 26, 11, 11, warm).rect(223, 26, 1, 11, ink).rect(218, 26, 2, 11, '#fff8dc').rect(212, 37, 23, 3, grey[3]).rect(212, 37, 23, 1, air[5]).poly([[215, 26], [219, 19], [228, 19], [232, 26]], rose[3]).line([[219, 19], [217, 23]], rose[5]).rect(223, 14, 1, 5, ink), ink);
  // Its light, on already although it is hardly dark.
  p.poly([[214, 30], [214, 33], [84, -3], [132, -3]], (x, y) => ((x + y) & 1 || x > 178 ? '#fbf3d2' : null));

  // The cabin with grass on its roof, and the goat.
  p.oval(80, 95, 34, 3, moss[2]);
  part(p, (l) => { l.poly([[56, 94], [56, 72], [68, 56], [80, 72], [80, 94]], rose[4]).rect(80, 71, 28, 23, rose[3]); for (let y = 75; y < 94; y += 4) l.rect(56, y, 24, 1, rose[3]).rect(80, y, 28, 1, rose[2]); l.rect(56, 92, 52, 3, grey[3]); }, ink);
  part(p, (l) => l.poly([[68, 53], [98, 53], [113, 73], [82, 73]], moss[4]).poly([[68, 53], [82, 73], [79, 75], [67, 58], [55, 75], [52, 73]], cream).each((c, x, y) => (c === moss[4] && y > 68 ? moss[2] : c === moss[4] && y < 57 ? moss[6] : c === moss[4] && (x * 3 + y * 5) % 11 < 2 ? moss[3] : c)), ink);
  for (let x = 84; x < 112; x += 3) p.line([[x, 73], [x, 74 + (x % 2)]], moss[2]); for (const x of [72, 77, 92, 97]) p.line([[x, 52], [x + 1, 50]], moss[2]);
  part(p, (l) => l.rect(64, 77, 9, 8, warm).rect(68, 77, 1, 8, cream).rect(64, 80, 9, 1, cream), ink);
  part(p, (l) => l.rect(86, 79, 8, 15, grey[3]).rect(86, 79, 1, 15, air[5]).rect(91, 86, 2, 1, warm).rect(98, 80, 7, 6, warm).rect(101, 80, 1, 6, cream), ink);
  part(p, (l) => l.rect(71, 43, 6, 11, grey[4]).rect(75, 43, 2, 11, grey[3]).rect(70, 42, 8, 2, air[5]), ink);
  for (const [x, y, r] of [[75, 37, 2], [78, 31, 3], [84, 26, 3.6], [92, 23, 3]]) p.oval(x, y, r, r * 0.7, cream);
  part(p, (l) => l.blob([[86, 48], [87, 43], [94, 42], [100, 43], [101, 48], [94, 50]], white).rect(87, 48, 2, 6, white).rect(91, 48, 2, 7, air[4]).rect(97, 48, 2, 7, white).rect(100, 47, 1, 7, air[4]).poly([[98, 44], [102, 36], [107, 37], [108, 41], [103, 43], [101, 47]], white).line([[86, 44], [84, 41]], white, 2).line([[103, 36], [101, 32]], grey[3]).line([[105, 36], [104, 32]], grey[3]).rect(105, 42, 2, 3, cream), ink);
  p.dot(105, 39, ink).rect(94, 45, 5, 2, air[5]);

  // Birches close by at the left, their leaves just turning.
  leaves(p, 4, 12, 30, 1); leaves(p, 34, 6, 24, 2);
  birch(p, 12, 112, -4, 9, 6); birch(p, 38, 106, -4, 6, -7);
  leaves(p, 20, 4, 24, 3); leaves(p, 52, 14, 14, 4); leaves(p, 0, 36, 12, 5); leaves(p, 28, 26, 11, 6);

  // Two sheep, looking up at that roof.
  for (const [x, y, s] of [[176, 104, 1], [198, 109, 1.15]]) {
    p.oval(x, y + 1, 13 * s, 2, moss[2]);
    part(p, (l) => { for (const a of [-6, -2, 4, 7]) l.rect(round(x + a * s), y - 6, 2, 7, ink); for (const [a, b, r] of [[-6, -10, 5], [0, -12, 5.4], [6, -10, 5], [-2, -7, 5.6], [4, -7, 5]]) l.oval(x + a * s, y + b * s, r * s, r * 0.85 * s, white); l.each((c, i, j) => (c === white && (i - x) * 0.4 + (j - y) > -5 * s ? air[4] : c)); }, ink);
    part(p, (l) => l.blob([[x - 12 * s, y - 13 * s], [x - 14 * s, y - 19 * s], [x - 9 * s, y - 20 * s], [x - 6 * s, y - 15 * s], [x - 8 * s, y - 11 * s]], grey[2]).oval(x - 6 * s, y - 19 * s, 3, 1.4, grey[2], 0.4), ink);
    p.rect(round(x - 11 * s), round(y - 17 * s), 2, 2, white).dot(round(x - 11 * s), round(y - 17 * s), ink); p.oval(x - 7 * s, y - 20 * s, 2.4, 1.4, white);
  }
  // A dry stone wall, heather, and grass in front.
  part(p, (l) => { for (let i = 0; i < 9; i++) l.oval(52 + i * 8.4, 110 + (i % 2), 4.6, 3.4, i % 3 ? grey[5] : air[4]); for (let i = 0; i < 8; i++) l.oval(56 + i * 8.4, 105 + (i % 3) * 0.6, 4.4, 3, i % 3 ? air[5] : grey[4]); }, ink);
  for (let i = 0; i < 9; i++) p.rect(round(50 + i * 8.4), 112, 5, 1, grey[3]);
  for (let i = 0; i < 30; i++) { const x = round([2, 160, 214][i % 3] + hash(i, 1, 6, 2) * [46, 40, 46][i % 3]), y = 107 + round(hash(i, 2, 6, 2) * 7); p.line([[x, y], [x, y - 3]], moss[2]).rect(x - 1, y - 5, 2, 2, i % 4 ? rose[4] : white).dot(x + 1, y - 3, rose[5]); }
  return p;
};
