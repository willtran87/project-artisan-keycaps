// Our own: a greenhouse of triangles on the ice, under southern lights, with penguins at the glass.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'A greenhouse built of triangles on the polar ice, lit from inside, and penguins looking in at the plants.';

const ink = '#1a1e26', grey = ['#262b34', '#363c46', '#4c5259', '#616670', '#777b84', '#90939e', '#b0b4bd', '#d3d7dd', '#eef1f3'], cyan = ['#2c5f68', '#4a8a90', '#6fb3b4', '#92d2d1', '#c4ece8'], orange = '#e2895a';
const { floor, hypot, round, sin, sqrt } = Math;

/** The triangles of a round house that face us: `n` cuts to a side of an icosahedron. Each is [three corners, which way it faces]. */
function panes(n, turn, tip) {
  const g = (1 + sqrt(5)) / 2, V = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]];
  const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const spin = ([x, y, z]) => { const [a, b] = [x * Math.cos(turn) + z * sin(turn), z * Math.cos(turn) - x * sin(turn)]; const d = hypot(x, y, z); return [a / d, (y * Math.cos(tip) - b * sin(tip)) / d, (b * Math.cos(tip) + y * sin(tip)) / d]; }, out = [];
  for (const f of F) {
    const [a, b, c] = f.map((i) => V[i]), at = (i, j) => spin([0, 1, 2].map((k) => a[k] + ((b[k] - a[k]) * i + (c[k] - a[k]) * j) / n));
    for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { out.push([at(i, j), at(i + 1, j), at(i, j + 1)]); if (i + j < n - 1) out.push([at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]); }
  }
  return out.map((t) => [t, [0, 1, 2].map((k) => (t[0][k] + t[1][k] + t[2][k]) / 3)]).filter(([, m]) => m[2] > 0.02);
}

/** A round house standing at `foot`. `inside` draws what grows in it. */
function dome(p, cx, foot, r, n, turn, inside) {
  const l = p.layer(), all = panes(n, turn, 0.18), flat = (v) => [cx + v[0] * r, foot - 0.16 * r - v[1] * r];
  all.forEach(([t, m], i) => { const light = -m[0] * 0.5 + m[1] * 0.75 + m[2] * 0.25, odd = hash(i, n, 3, 1); l.poly(t.map(flat), m[1] < 0.12 ? cyan[odd > 0.6 ? 4 : 3] : m[1] < 0.42 ? cyan[odd > 0.75 ? 4 : odd > 0.3 ? 3 : 2] : light > 0.78 ? grey[odd > 0.5 ? 7 : 6] : light > 0.5 ? grey[odd > 0.7 ? 6 : 5] : light > 0.2 ? grey[odd > 0.6 ? 5 : 4] : grey[3]); });
  const glass = l.layer().put(l), plants = l.layer(); inside?.(plants); l.put(plants, 0, 0, { only: (x, y) => glass.has(x, y) && y > foot - r * 0.86 });
  for (const [t] of all) l.line([...t.map(flat), flat(t[0])], ink);
  for (let y = round(foot) + 1; y < p.h; y++) for (let x = 0; x < p.w; x++) l.px[y * p.w + x] = null;
  l.outline(ink);
  // A line of light on the bars, on the side of the moon.
  for (const [t, m] of all) if (m[0] < -0.25 && m[1] > 0.2) { const a = flat(t[0]), b = flat(t[1]); if (a[1] < foot && b[1] < foot) l.dot(a[0], a[1], grey[8]); }
  p.put(l);
}

/** A penguin, looking left or right. */
const BIRD = `
...iiii...
..iggggi..
.iggggwii.
.iggggowwo
.igggwwii.
.iggwwwwi.
iggwwwwwi.
iggwwwwwwi
iggwwwwwwi
iggwwwwwwi
iigwwwwwwi
.igwwwwwi.
.iggwwwwi.
..ioo.ooi.`;

export default (w, h) => {
  const p = new Pic(w, h, bands([grey[0], grey[1], grey[1], grey[2], grey[3], grey[4], grey[5]], (x, y) => y / 82, { soft: 0.6 }));
  stars(p, 110, [grey[6], grey[8], grey[4]], 8, (x, y) => y < 44);
  // The lights: two curtains, bright along the hem and gone at the top.
  for (const [f, tall] of [[(x) => 40 + 9 * sin(x / 23) - x * 0.05, 30], [(x) => 25 + 6 * sin(x / 17 + 2) + x * 0.04, 20]]) for (let x = 0; x < w; x++) {
    const hem = round(f(x) + 2 * sin(x / 5)), long = tall * (0.7 + 0.5 * hash(floor(x / 3), 1, 5, tall)) * (0.6 + 0.4 * sin(x / 31 + tall));
    for (let k = 0; k < long; k++) { const t = k / long, y = hem - k, c = k < 2 ? cyan[4] : t < 0.25 ? cyan[3] : t < 0.45 ? cyan[2] : t < 0.7 ? cyan[1] : cyan[0]; if (t < 0.7 || (x + y) % 2) p.dot(x, y, c); }
  }
  // Ice far off, flat on top.
  for (const [x, wide, high] of [[-6, 40, 13], [58, 30, 9], [96, 22, 14], [236, 34, 12]]) p.poly([[x, 82], [x + 3, 82 - high], [x + wide - 5, 80 - high], [x + wide, 82]], grey[6]).poly([[x + wide * 0.6, 82], [x + wide * 0.55, 81 - high], [x + wide - 5, 80 - high], [x + wide, 82]], grey[4]).line([[x + 3, 82 - high], [x + wide - 5, 80 - high]], grey[8]);
  p.rect(0, 80, w, 35, bands([grey[5], grey[6], grey[7], grey[7], grey[6]], (x, y) => (y - 80) / 34, { soft: 0.6 }));

  // The small house, a tunnel, and the big one.
  dome(p, 44, 88, 27, 2, 0.35);
  part(p, (l) => l.poly([[66, 88], [66, 76], [70, 73], [122, 73], [126, 76], [126, 90]], (x, y) => (y < 76 ? grey[7] : y < 82 ? grey[5] : grey[4])), ink);
  for (let x = 74; x < 124; x += 9) p.line([[x, 74], [x, 88]], grey[2]).line([[x + 1, 75], [x + 1, 81]], grey[8]);
  dome(p, 180, 95, 61, 3, 0.2, (l) => {
    const leaf = [grey[1], cyan[0], '#3f747a'];
    // A palm, a banana, ferns, tomatoes on sticks.
    l.curve([[186, 96], [184, 76], [189, 58]], leaf[0], [4, 3]);
    for (const [a, b] of [[-20, 6], [-19, -5], [-8, -12], [6, -12], [18, -6], [20, 5]]) l.curve([[189, 58], [189 + a * 0.6, 54 + b * 0.7], [189 + a, 60 + b]], leaf[1], [5, 1]);
    for (const [x, n, s] of [[150, 30, -1], [156, 36, 1], [146, 20, -1], [218, 28, 1], [212, 34, -1], [224, 18, 1]]) { l.curve([[x, 97], [x, 97 - n * 0.6], [x + s * 5, 97 - n]], leaf[1], 1); l.blob([[x, 97 - n * 0.5], [x + s * 6, 92 - n], [x + s * 14, 97 - n], [x + s * 9, 100 - n * 0.7]], leaf[x % 4 ? 2 : 1]); }
    for (const x of [166, 172, 200, 205]) { l.rect(x, 78, 1, 20, leaf[0]); for (let y = 80; y < 95; y += 4) l.rect(x - 2, y, 5, 2, leaf[2]).rect(x + (y % 8 ? 2 : -2), y + 1, 2, 2, orange); }
  });
  // The lock you come in by.
  part(p, (l) => l.blob([[136, 98], [136, 82], [142, 76], [150, 76], [156, 82], [156, 98]], grey[5]).rect(136, 96, 21, 3, grey[4]).rect(136, 82, 2, 14, grey[7]), ink);
  part(p, (l) => l.blob([[140, 97], [140, 85], [146, 80], [152, 85], [152, 97]], cyan[4]).rect(146, 81, 1, 16, cyan[1]), ink).rect(150, 90, 1, 3, ink);

  // Drifts against the foot of it, and the light that falls out of it.
  const drift = (y, high, long, c, seed, a, b) => hills(p, y, high, long, (x, j, top) => (j === top ? grey[8] : c), seed, a, b);
  drift(97, 3, 22, grey[7], 4);
  for (let y = 99; y < 109; y++) for (let x = 134 - (y - 99) * 2; x < 236 + (y - 99); x++) if ((y - 99) / 10 < 0.5 || (x + y) % 2) if (p.get(x, y) === grey[7]) p.dot(x, y, cyan[4]);
  hills(p, 110, 3, 30, (x, y, top) => (y === top ? grey[8] : grey[6]), 11);
  for (const [x, y, n] of [[6, 101, 16], [70, 101, 22], [104, 106, 18], [20, 107, 12], [238, 106, 14]]) p.rect(x, y, n, 1, grey[6]).rect(x + 4, y + 1, n - 7, 1, grey[6]);

  // The snow tractor: a cab, a lamp, and belts.
  p.oval(44, 108, 40, 3, grey[4]);
  part(p, (l) => l.poly([[14, 96], [14, 84], [30, 84], [30, 72], [56, 72], [62, 84], [74, 87], [74, 98]], (x, y) => (y > 93 ? shades(orange)[2] : x > 66 ? shades(orange)[3] : orange)).rect(14, 84, 16, 2, shades(orange)[5]).rect(30, 72, 26, 2, shades(orange)[5]), ink);
  part(p, (l) => l.rect(33, 76, 9, 9, cyan[1]).poly([[46, 76], [54, 76], [58, 85], [46, 85]], cyan[1]), ink).line([[34, 83], [40, 77]], cyan[3]).line([[47, 83], [52, 77]], cyan[3]);
  p.line([[34, 83], [40, 77]], cyan[4]).line([[48, 83], [53, 77]], cyan[4]).rect(16, 88, 12, 1, shades(orange)[2]).rect(16, 90, 12, 1, shades(orange)[2]);
  part(p, (l) => l.blob([[10, 103], [14, 96], [72, 96], [79, 102], [73, 109], [16, 109]], grey[2]), ink);
  for (let x = 13; x < 77; x += 4) p.rect(x, 96, 2, 1, ink).rect(x, 109, 2, 1, ink);
  for (const x of [20, 32, 44, 56, 68]) part(p, (l) => l.oval(x, 103, 4, 4, grey[4]).oval(x - 1, 102, 1, 1, grey[7]), ink);
  part(p, (l) => l.rect(72, 88, 4, 5, '#fff3cf').rect(38, 68, 8, 3, grey[5]).rect(50, 66, 3, 5, '#fff3cf'), ink);
  p.line([[22, 83], [22, 62]], ink).poly([[23, 62], [32, 65], [23, 68]], cyan[3]);

  // Penguins. One of them has the best place.
  const bird = (x, y, flip) => { p.oval(x + 5, y + 14, 6, 1, grey[4]); p.stamp(x, y, BIRD, { i: ink, g: grey[2], w: grey[8], o: orange }, { flip }); };
  bird(104, 86); bird(116, 90); bird(127, 87); bird(226, 90, true); bird(239, 94, true); bird(94, 97); bird(250, 89, true);
  // The small one has come away with a tomato.
  p.stamp(170, 98, '..iii..\n.igggi.\nigwgwgi\niggoggi\nigwwwgi\nigwwwgi\n.iwwwi.\n.oo.oo.', { i: ink, g: grey[4], w: grey[8], o: orange });
  part(p, (l) => l.oval(181, 103, 2, 2, '#e2603f').dot(181, 100, cyan[1]), ink);
  return p;
};
