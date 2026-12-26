// Our own: a birch wood in blue snow light, and the one good chair in it is taken.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A birch wood in deep snow at dusk, with a hare in a round armchair and another waiting its turn.';

const teal = shades('#23506a'), cream = '#ece2cc', bark = '#cdbfa3', grey = '#8d9c9c', ink = '#0f2836', white = '#f8f3e6', rust = shades('#b8654a'), snow = ['#f3eee0', '#d3dad6', '#adc0c4', '#86a4ae', '#5f8596'];

/** A hare sitting up. Letters: w white, s shade, g grey, i a line, r the inside of an ear. */
const HARE = `
...ii.ii........
..igiigi........
..iwiiwi........
..iwriwi........
..iwriwi........
..iwwiwi........
...iwwwwi.......
..iwwwwwwi......
.iwwiwwwwwi.....
.iwwwwwwwwwi....
..iwwwwwwswwii..
...iiwwwwswwwwi.
....iwwwwwwwwwwi
....iwwwwwwsswwi
....iwwiwwswwswwi
....iwwiwwwwwswwwi
...iwwwiwwwwwwwiii
...iiiiiiiiiiiii..`;
const key = { w: white, s: snow[2], g: grey, i: ink, r: rust[5] };

/** A birch from the top edge down to its foot. `k` is how far off it is: 0 in front, 1 behind that. */
function birch(p, top, foot, y, wide, k, seed) {
  const tone = k ? [bark, grey, teal[5], teal[3]] : [white, cream, bark, ink], at = (v) => top + ((foot - top) * v) / y, mark = tone[3];
  part(p, (l) => {
    l.poly([[top - wide / 2, -2], [top + wide / 2, -2], [foot + wide / 2, y - 3], [foot + wide / 2 + 2, y + 1], [foot - wide / 2 - 2, y + 1], [foot - wide / 2, y - 3]], (u, v) => { const t = (u - at(v)) / wide + 0.5; return t < 0.24 ? tone[0] : t < 0.62 ? tone[1] : tone[2]; });
    if (!k) l.each((c, u, v) => ((u - at(v)) / wide > 0.36 ? grey : c));
    // Bark: short level cracks from either side, and black eyes where branches were.
    for (let i = 0, v = 3 + hash(seed, 1, 1, 1) * 5; v < y - 4; i++, v += 3 + hash(i, seed, 2, 1) * 5) {
      const n = wide * (0.18 + 0.4 * hash(i, seed, 3, 1)), left = hash(i, seed, 4, 1) < 0.5, x = left ? at(v) - wide / 2 : at(v) + wide / 2 - n;
      for (let u = Math.round(x); u < x + n; u++) if (l.has(u, Math.round(v))) l.dot(u, v, mark);
      if (!k && i % 5 === 2) for (const [a, b, m] of [[-3, 0, 2], [-2, 1, 5], [-1, 2, 4], [0, 3, 2]]) for (let u = 0; u < m; u++) if (l.has(Math.round(at(v)) + a + u, Math.round(v) + b)) l.dot(Math.round(at(v)) + a + u, v + b, mark);
    }
  }, k ? null : ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([teal[2], teal[3], teal[4], '#3c6d84', '#6892a0', '#a3b9b8', '#d9cfb6'], (x, y) => y / 82 + 0.0004 * (x - 130), { soft: 0.6 }));
  // The far wood: thin stems, paler the further they stand.
  for (let i = 0; i < 60; i++) { const x = Math.round(i * 4.4 + hash(i, 1, 5, 1) * 3); p.poly([[x, -1], [x + 1 + (i % 2), -1], [x + 1 + (i % 2), 80], [x, 80]], i % 3 ? '#4d7d91' : '#6892a0'); }
  hills(p, 73, 3, 40, snow[3], 4);
  for (let i = 0; i < 17; i++) { const x = 6 + i * 15.6 + hash(i, 2, 5, 1) * 7; birch(p, x + 2 - hash(i, 3, 5, 1) * 4, x, 76 + hash(i, 4, 5, 1) * 5, 3 + Math.floor(hash(i, 5, 5, 1) * 2), 1, i + 3); }

  // Drifts, each a long wave with its own lit edge.
  const drift = (y, high, long, at) => (x) => y + high * Math.sin(x / long + at) + high * 0.4 * Math.sin(x / (long * 0.37) + at * 2);
  for (const [f, c, edge] of [[drift(82, 2.5, 34, 0.6), snow[2], snow[1]], [drift(90, 3, 41, 2.2), snow[1], snow[0]], [drift(101, 3.4, 37, 4.4), snow[0], white]])
    for (let x = 0; x < w; x++) { const y = Math.round(f(x)); for (let j = y; j < h; j++) p.dot(x, j, j < y + 2 ? edge : j > y + 8 && j < y + 10 ? ((x + j) % 2 ? snow[2] : null) : j >= y + 10 && c !== snow[0] ? snow[2] : c); }

  // Ski tracks that wander off between the trees.
  for (const d of [0, 5]) p.line(smooth([[96 + d * 1.6, 116], [120 + d * 1.3, 104], [156 + d * 0.7, 99], [172 + d * 0.4, 93], [150 + d * 0.3, 87], [139, 82], [146, 78]]), d ? snow[4] : snow[3]);

  // Shadows run to the right of what stands in front.
  for (const [x, y, n, q] of [[16, 101, 13, 40], [226, 104, 15, 34], [196, 95, 8, 30], [112, 94, 8, 26]]) p.poly([[x - n / 2, y], [x + n / 2, y - 1], [x + n / 2 + q, y + 7], [x + q - n / 2, y + 9]], snow[2]);
  p.oval(72, 104, 21, 3, snow[2]);
  birch(p, 113, 111, 94, 7, 0, 21);
  birch(p, 192, 196, 95, 8, 0, 8);
  birch(p, 12, 16, 101, 14, 0, 4);
  birch(p, 230, 226, 105, 16, 0, 12);
  birch(p, 253, 256, 98, 9, 0, 17);
  for (const [a, b, c] of [[[20, 34], [30, 22], [40, 16]], [[221, 30], [208, 18], [204, 6]], [[115, 28], [124, 18], [128, 6]], [[196, 40], [184, 30], [180, 20]]]) { p.curve([a, b, c], ink, [2.4, 1]); p.curve([b, [b[0] + (b[0] - a[0]) * 0.8, b[1] - 1], [b[0] + (b[0] - a[0]) * 1.4, b[1] - 5]], ink); }

  // The armchair: a shell on one foot, with snow on its back.
  part(p, (l) => l.poly([[69, 88], [75, 88], [75, 97], [84, 103], [84, 105], [60, 105], [60, 103], [69, 97]], (x) => (x < 71 ? white : x < 75 ? bark : grey)), ink);
  part(p, (l) => l.blob([[52, 70], [55, 54], [64, 47], [80, 47], [89, 54], [92, 70], [90, 82], [80, 90], [64, 90], [54, 82]], (x) => (x < 60 ? white : x < 84 ? cream : bark)), ink);
  part(p, (l) => l.blob([[58, 71], [60, 57], [67, 51], [77, 51], [84, 57], [86, 71], [83, 80], [61, 80]], (x, y) => (x + y * 0.4 < 88 ? rust[2] : rust[3])).blob([[57, 78], [62, 74], [82, 74], [87, 78], [82, 84], [62, 84]], (x, y) => (y < 77 ? rust[5] : y > 82 ? rust[3] : rust[4])), ink);
  part(p, (l) => l.blob([[58, 50], [63, 44], [72, 42], [81, 44], [86, 50], [79, 48], [72, 49], [65, 48]], (x, y) => (y > 46 ? snow[1] : white)), ink);
  p.stamp(64, 60, HARE, key);
  p.oval(134, 111, 10, 2, snow[2]).stamp(126, 93, HARE, key);
  // Prints from the wood to the chair.
  for (const [x, y] of [[101, 98], [94, 102], [87, 106], [150, 104], [158, 101], [166, 105]]) p.rect(x, y, 2, 1, snow[4]).rect(x + 3, y - 1, 2, 1, snow[4]).rect(x + 1, y + 2, 1, 1, snow[4]);
  return p;
};
