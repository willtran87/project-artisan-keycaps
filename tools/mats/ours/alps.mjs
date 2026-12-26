// Our own: the other Alps, with cable cars that look a good deal like switches.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, pine, stars } from '../bits.mjs';

export const shows = 'Cable cars built like old keyboard switches, each in its own colour, climb past snowy peaks at night.';

const { round, sin } = Math;
const grey = shades('#515151'), snow = shades('#d9d6cc'), ink = '#111112', night = ['#1a1a1b', '#242426', '#2f2f32', '#3c3b3e', '#4b4849'], warm = '#ffd98a', lamp = '#f0a95a';
const pink = shades('#c05a78'), blue = shades('#5b86b8'), cream = shades('#d8c79a'), orange = shades('#d07a45'), green = shades('#6c9a78'), yellow = shades('#d9b04a');

/** A car: the coloured slider hangs from the cable, and people sit in the housing. `n` is its width. */
function car(p, x, y, n, tone, hang) {
  const k = n / 40, r = (l, a, b, w, h, c) => l.rect(round(x + a * k), round(y + b * k), Math.max(1, round(w * k)), Math.max(1, round(h * k)), c), at = (a, b) => [x + a * k, y + b * k];
  part(p, (l) => { r(l, 18.5, -hang / k, 3, hang / k, grey[4]); r(l, 15, -hang / k - 1.5, 10, 3, grey[5]); }, ink);
  part(p, (l) => { r(l, 12, 30, 2.4, 9, cream[4]); r(l, 26, 30, 2.4, 7, cream[4]); }, ink);
  part(p, (l) => {
    // The slider, wide and flat, in the mat's own colours.
    r(l, 10, 0, 20, 9, tone[4]); r(l, 10, 0, 20, 2, tone[6]); r(l, 26, 0, 4, 9, tone[2]); r(l, 14, 3, 9, 1.2, tone[2]);
    // Upper housing, with sloping shoulders and a clip on each side.
    l.poly([at(5, 8), at(35, 8), at(39, 13), at(39, 18), at(1, 18), at(1, 13)], grey[3]).poly([at(5, 8), at(35, 8), at(36, 9.6), at(4, 9.6)], grey[5]).poly([at(33, 8), at(35, 8), at(39, 13), at(39, 18), at(34, 18)], grey[2]);
    // Lower housing: the cabin.
    r(l, 1, 17, 38, 15, snow[4]); r(l, 1, 17, 38, 1.4, snow[6]); r(l, 34, 17, 5, 15, snow[2]); r(l, 1, 27, 38, 2, tone[4]); r(l, 1, 30, 38, 2, snow[2]); r(l, -1, 13, 3, 8, grey[4]); r(l, 38, 13, 3, 8, grey[2]);
  }, ink);
  for (const a of [5, 14, 23]) { const l = p; r(l, a - 1, 18.6, 9, 8, ink); r(l, a, 19.6, 7, 6, warm); if (n > 24) { r(l, a, 19.6, 7, 1.2, lamp); } }
}

export default (w, h) => {
  const p = new Pic(w, h, bands(night, (x, y) => (y + 6) / 84, { soft: 0.5 }));
  stars(p, 46, [snow[3], snow[6], grey[5]], 5, (x, y) => y < 52);
  // A mountain: a lit side, a side in shadow, and ribs of rock that run down from its spine.
  const berg = (x, top, left, right, [lit, dim, rib, deep], seed) => {
    const high = 92 - top, rag = (t, s) => (hash(round(t * 9), s, seed, 1) - 0.5) * 7 * Math.min(1, t * 3), ts = Array.from({ length: 10 }, (_, i) => i / 9), spine = (t) => [x + right * 0.16 * t + 5 * sin(t * 9 + seed) * Math.min(1, t * 3), top + high * t];
    const L = ts.map((t) => [x - left * t ** 1.1 + rag(t, 1), top + high * t]), R = ts.map((t) => [x + right * t ** 1.1 + rag(t, 2), top + high * t]), S = ts.map(spine);
    const l = p.layer().poly([...L, ...R.slice().reverse()], lit).poly([...S, ...R.slice().reverse()], dim), side = l.layer().put(l);
    for (let i = 0; i < 7; i++) { const t = 0.1 + i * 0.12, [a, c] = spine(t), n = (0.55 + 0.45 * hash(i, 1, seed, 3)) * high * 0.42, on = (d) => (u, v) => (side.get(u, v) === d ? (d === lit ? rib : deep) : null);
      l.poly([[a - 2 - i, c + 2], [a - left * 0.012 * n - 3, c + n * 0.7], [a - left * 0.02 * n, c + n], [a - left * 0.012 * n - 8, c + n * 0.62], [a - 5 - i, c + 5]], on(lit));
      l.poly([[a + 2, c - 2], [a + right * 0.014 * n + 6, c + n * 0.6], [a + right * 0.022 * n + 3, c + n], [a + right * 0.012 * n, c + n * 0.7]], on(dim)); }
    p.put(l);
  };
  const far = ['#6d6a69', '#565354', '#565354', '#454345'], near = [snow[5], grey[6], grey[4], grey[3]];
  berg(72, 30, 60, 54, far, 2); berg(178, 34, 46, 60, far, 5); berg(236, 26, 40, 60, far, 3);
  berg(104, 46, 44, 50, near, 4); berg(14, 26, 60, 62, near, 1); berg(196, 48, 48, 50, near, 6); berg(140, 14, 64, 62, near, 9);
  p.line([[140, 13], [140, 8]], ink).rect(141, 7, 5, 3, pink[4]);
  // Mist in the valley, and a village with its lights on.
  for (let x = 0; x < w; x++) { const y = round(84 + 3 * sin(x / 19) + 2 * sin(x / 7)); for (let j = y - 5; j < h; j++) if (j >= y || (x + j) & 1) p.dot(x, j, j < y + 6 ? grey[4] : grey[3]); }
  for (const [x, y] of [[112, 97], [124, 93], [137, 96], [150, 93], [161, 97]]) part(p, (l) => l.rect(x, y, 8, 6, grey[2]).poly([[x - 2, y], [x + 4, y - 5], [x + 10, y]], snow[5]).rect(x + 2, y + 2, 2, 2, warm).rect(x + 5, y + 2, 1, 2, lamp), ink);
  part(p, (l) => l.rect(130, 84, 5, 13, grey[3]).poly([[129, 84], [132.5, 74], [136, 84]], pink[3]).rect(132, 87, 1, 3, warm), ink);

  // The top station on its crag, at the right.
  part(p, (l) => l.blob([[206, 120], [212, 92], [208, 78], [218, 62], [226, 56], [264, 54], [270, 120]], grey[2]).each((c, x, y) => (y < 60 + 3 * hash(x >> 2, 1, 1, 9) ? snow[6] : hash((x + y) >> 3, y >> 3, 2, 9) < 0.3 ? grey[3] : hash((x - y) >> 3, y >> 2, 2, 8) < 0.16 ? snow[4] : c)), ink);
  part(p, (l) => { l.rect(224, 34, 40, 22, grey[3]).poly([[218, 36], [228, 24], [266, 24], [266, 36]], grey[4]).poly([[222, 30], [228, 23], [266, 23], [266, 28], [230, 28]], snow[6]).rect(224, 36, 40, 2, grey[1]).rect(224, 40, 10, 12, ink).rect(224, 52, 40, 4, grey[2]); for (const x of [238, 248, 258]) l.rect(x, 41, 7, 8, warm).rect(x + 3, 41, 1, 8, grey[1]); }, ink);

  // The cables, all meeting in the dark door of the station.
  p.line(smooth([[-4, 3], [60, 13], [130, 26], [226, 42]]), snow[3]).line(smooth([[-4, 66], [60, 62], [130, 55], [226, 45]]), snow[3]);
  part(p, (l) => l.poly([[193, 38], [198, 38], [202, 96], [189, 96]], grey[4]).poly([[196, 38], [198, 38], [202, 96], [197, 96]], grey[2]).rect(188, 36, 16, 3, grey[5]).rect(188, 46, 16, 3, grey[5]), ink);
  car(p, 208, 51, 11, yellow, 5);
  car(p, 166, 42, 15, orange, 8);
  car(p, 148, 62, 17, green, 9);
  car(p, 98, 33, 25, blue, 12);
  car(p, 72, 76, 30, cream, 14);
  car(p, 12, 26, 50, pink, 20);

  // Firs in front, with snow on them.
  const leaf = ['#161a1a', '#1f2625', '#2a3331', '#36413e', '#42504c'];
  for (const [x, y, n] of [[4, 120, 34], [20, 122, 26], [34, 119, 20], [112, 122, 16], [126, 121, 20], [172, 121, 24], [186, 120, 32], [203, 122, 40], [224, 121, 30], [240, 120, 44], [256, 122, 34], [54, 122, 14]]) pine(p, x, y, n, leaf, { edge: ink, snow: snow[5] });
  return p;
};
