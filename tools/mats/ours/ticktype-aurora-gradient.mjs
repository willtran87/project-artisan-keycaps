// Our own: northern lights over a weather hut, and a reindeer who got to the telescope first.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part, peak, stars } from '../bits.mjs';

export const shows = 'A reindeer looks through a telescope at the northern lights while its owner waits by a snowy hut.';

const lilac = shades('#cdb9d8'), sky = shades('#a8cbd8'), snow = '#f4f1f5', ink = '#3b3a63', pink = '#f6cfe0', rose = '#e6b5d6', mint = '#d3f0ee', plum = shades('#8f7ba6'), wood = shades('#a98bb0'), warm = '#ffe3b3', SHADE = '#dcd6ea', DEEP = '#bfc3e0';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#7f82b8', '#8f92c4', '#9fa6d0', '#a8b9d8', sky[4], '#c2dde4'], (x, y) => y / 80, { soft: 0.6 }));
  stars(p, 70, [snow, '#ffffff', '#c3c4e4'], 9, (x, y) => y < 60);
  /** A curtain of light: it hangs up from a bent line, in rays, brightest at its hem. */
  const curtain = (points, high, tones, seed) => {
    const done = new Set();
    for (const [a, b] of smooth(points, false, 110)) {
      const x = Math.round(a), y = Math.round(b), k = `${x},${y}`; if (done.has(k)) continue; done.add(k);
      const long = high * (0.62 + 0.38 * hash(Math.floor(x / 4), seed, 1, 1)) * (0.75 + 0.25 * Math.sin(x / 19 + seed));
      for (let j = 0; j < long; j++) { const t = j / long, c = tones[Math.min(tones.length - 1, Math.floor(t * tones.length + ((x + y - j) % 2 ? 0.3 : -0.3)))] ?? tones[0]; if (t < 0.72 || (x + y - j) % 2) p.dot(x, y - j, c); }
    }
  };
  curtain([[-10, 38], [30, 46], [70, 34], [116, 42], [160, 28], [214, 38], [270, 22]], 34, ['#e0eef3', mint, '#bcdde6', '#a9c4de', '#9db0d6'], 3);
  curtain([[-10, 62], [26, 56], [58, 62], [86, 50], [74, 44], [98, 40], [136, 56], [176, 52], [196, 42], [186, 36], [212, 34], [270, 52]], 30, [snow, pink, rose, lilac[4], '#b7a9d6'], 5);

  // Mountains across the bay, and the ice with the light lying on it.
  const far = ['#6f74a8', '#7f86b6', '#8f97c2', '#9fa8cd', '#aab4d5', '#c3cbe2', snow];
  for (const [x, a, b, s] of [[24, 70, 20, 1], [70, 84, 27, 2], [128, 70, 18, 3], [172, 90, 25, 4], [232, 88, 21, 6]]) peak(p, x, 80, a, b, far, [SHADE, DEEP], { seed: s, cap: 0.6 });
  p.rect(0, 80, w, h, bands([sky[4], '#c2dde4', SHADE], (x, y) => (y - 80) / 24, { soft: 0.6 })).rect(0, 80, w, 1, snow);
  for (let i = 0; i < 40; i++) { const x = Math.round(hash(i, 1, 3, 1) * 250), y = 82 + Math.floor(hash(i, 2, 3, 1) * 14), n = 4 + Math.round(hash(i, 3, 3, 1) * 12); p.rect(x, y, n, 1, [pink, snow, mint, rose][i % 4]); }

  // The shore: deep snow in drifts, shaded on the far side of each.
  const drift = (x) => 95 - 9 * Math.exp(-(((x - 40) / 42) ** 2)) + 5 * Math.exp(-(((x - 118) / 30) ** 2)) - 5 * Math.exp(-(((x - 204) / 40) ** 2)) + 1.5 * Math.sin(x / 11);
  for (let x = 0; x < w; x++) for (let y = Math.round(drift(x)); y < h; y++) { const d = y - Math.round(drift(x)), low = 14 + 5 * Math.sin(x / 17 + 1); p.dot(x, y, d < low ? snow : d < low + 2 ? ((x + y) % 2 ? snow : SHADE) : SHADE); }
  for (const [x, y, n] of [[96, 106, 22], [150, 110, 26], [214, 108, 30], [6, 108, 20], [122, 111, 14]]) p.line([[x, y], [x + n * 0.4, y - 2], [x + n, y - 1]], DEEP);

  // The hut, on short legs, with a load of snow on its roof, a mast and a dish.
  part(p, (l) => { l.line([[70, 50], [70, 12]], plum[3]).line([[70, 13], [58, 46]], plum[4]).line([[70, 13], [82, 60]], plum[4]); for (const [y, n] of [[16, 4], [22, 6], [28, 8]]) l.rect(70 - n, y, n * 2 + 1, 1, plum[3]); l.rect(69, 9, 3, 3, warm); }, ink);
  p.oval(50, 97, 42, 3, DEEP);
  for (const x of [20, 44, 72]) part(p, (l) => l.rect(x, 88, 4, 8, plum[2]), ink);
  part(p, (l) => {
    l.rect(16, 58, 64, 31, wood[4]).rect(68, 58, 12, 31, wood[2]); for (let y = 62; y < 89; y += 4) l.rect(16, y, 52, 1, wood[3]).rect(68, y, 12, 1, wood[1]);
    l.poly([[8, 60], [20, 44], [74, 44], [86, 60]], plum[2]);
  }, ink);
  part(p, (l) => l.blob([[7, 58], [12, 48], [21, 40], [48, 38], [74, 40], [82, 48], [87, 57], [80, 60], [72, 57], [62, 60], [50, 57], [38, 60], [26, 57], [14, 61]], (x, y) => (x > 70 + (y - 40) * 0.6 || y > 55 ? DEEP : y > 51 ? SHADE : snow)), ink);
  part(p, (l) => l.rect(22, 66, 16, 13, plum[1]).rect(23, 67, 14, 11, warm).rect(30, 67, 1, 11, plum[1]).rect(23, 72, 14, 1, plum[1]).rect(21, 79, 18, 2, snow), ink);
  part(p, (l) => l.rect(47, 65, 14, 24, plum[3]).rect(47, 65, 14, 1, plum[5]).rect(50, 68, 8, 7, warm).rect(58, 79, 1, 2, warm), ink);
  part(p, (l) => l.rect(45, 91, 18, 3, wood[4]).rect(45, 91, 18, 1, snow).rect(43, 95, 22, 3, wood[3]).rect(43, 95, 22, 1, snow), ink);
  part(p, (l) => l.rect(24, 36, 3, 6, plum[3]).rect(23, 34, 5, 2, plum[4]), ink);
  for (const [x, y, r] of [[27, 29, 2.4], [31, 23, 3.2], [37, 16, 4]]) p.oval(x, y, r, r * 0.8, SHADE);

  // Its owner with two mugs in hand, being patient about it.
  p.oval(99, 109, 9, 2, DEEP);
  part(p, (l) => l.rect(94, 98, 4, 10, ink).rect(100, 98, 4, 10, ink).blob([[92, 82], [98, 79], [104, 82], [107, 100], [91, 100]], '#c9688f').rect(98, 83, 1, 17, '#a44d78').rect(90, 93, 17, 1, '#a44d78').oval(99, 75, 6, 6, snow).oval(100, 75, 4, 4, '#f1c7b0').rect(101, 74, 1, 2, ink).rect(98, 74, 1, 2, ink).line([[94, 85], [90, 91], [96, 92]], '#dc86a8', 3).line([[104, 85], [109, 91], [112, 90]], '#dc86a8', 3).rect(112, 86, 5, 5, mint).rect(86, 88, 5, 5, mint), ink);
  for (const [x, y] of [[113, 83], [87, 85]]) p.dots([[x, y], [x + 1, y - 1], [x, y - 2], [x + 1, y - 3]], snow);

  // Hoof prints from the left, going nowhere near the queue.
  for (let i = 0; i < 9; i++) p.rect(118 + i * 6, 107 - Math.round(i * 0.7) + (i % 2) * 2, 2, 1, plum[4]);

  // The telescope, and the reindeer.
  part(p, (l) => l.line([[231, 58], [222, 104]], wood[2], 2).line([[231, 58], [241, 104]], wood[2], 2).line([[231, 58], [232, 101]], wood[3], 2), ink);
  const tube = p.layer(); part(tube, (l) => l.poly([[214, 59], [217, 64], [234, 55], [231, 50]], plum[3]).poly([[230, 48], [235, 57], [253, 46], [247, 36]], plum[4]).line([[230, 49], [247, 37]], plum[6]).line([[247, 36], [253, 47]], warm, 2).rect(229, 56, 5, 4, plum[2]).line([[213, 59], [217, 65]], plum[1], 2), ink);
  const fur = shades('#9c7f8f');
  p.oval(186, 106, 26, 2, DEEP);
  part(p, (l) => l.line([[172, 86], [170, 95], [172, 105]], fur[2], [5, 3, 3]).line([[195, 88], [198, 96], [196, 105]], fur[2], [5, 3, 3]), ink);
  part(p, (l) => {
    l.line([[205, 58], [197, 50], [196, 38], [203, 31]], plum[1], 2).line([[196, 44], [188, 38], [189, 32]], plum[1], 2).line([[198, 50], [189, 47]], plum[1], 2).line([[208, 57], [209, 48], [216, 44]], plum[1], 2);
  }, ink);
  part(p, (l) => {
    l.blob([[162, 78], [167, 71], [180, 70], [192, 69], [201, 64], [206, 72], [202, 84], [192, 90], [174, 90], [164, 86]], fur[4]);
    l.line([[168, 86], [165, 95], [167, 105]], fur[4], [7, 4, 3]).line([[200, 84], [204, 95], [202, 105]], fur[4], [7, 4, 3]);
    l.poly([[196, 70], [203, 57], [211, 60], [208, 76], [200, 84]], snow).blob([[202, 60], [205, 55], [211, 56], [218, 64], [219, 69], [214, 71], [207, 68]], fur[4]);
    l.each((c, x, y) => (c === fur[4] && y > 85 && y < 91 && x > 170 && x < 199 ? fur[2] : c === fur[4] && y > 81 && x < 200 && y < 91 ? fur[3] : c)).oval(162, 79, 3, 3, snow).rect(215, 67, 4, 4, fur[2]).poly([[201, 58], [195, 58], [200, 62]], fur[3]);
    for (const x of [165, 200]) l.rect(x, 104, 5, 2, ink);
  }, ink);
  p.put(tube);
  return p;
};
