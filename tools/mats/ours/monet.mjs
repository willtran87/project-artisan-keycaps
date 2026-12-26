// Our own: the painter has gone to lunch, and the geese are looking after the picture.
import { Pic, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An easel left by a river at sunset, with haystacks, poplars, and geese who have walked through the paint.';

const ink = '#1f3554', blue = shades('#5496c8'), deep = shades('#3f6f9c'), sea = shades('#6fae9c'), green = shades('#4c8a55'), peach = shades('#f0b27c'), cream = '#fbe9c8', white = '#fdf6e8', rose = '#e58f86', wood = shades('#a8734a');

export default (w, h) => {
  // Everything far off is made of short level strokes, a few colours to each place.
  const p = new Pic(w, h, blue[4]);
  const strokes = (y0, y1, long, pick, seed) => { for (let y = y0; y < y1; y++) for (let x = -Math.floor(hash(y, seed, 3, 1) * long); x < w;) { const n = Math.round(long * (0.5 + hash(x + 50, y, seed, 1))), c = pick(x + n / 2, y, hash(x + 50, y, seed, 2)); for (let i = 0; i < n; i++) p.dot(x + i, y + (i > n * 0.6 ? 0 : 0), c); x += n; } };
  const sun = [178, 45];
  strokes(0, 58, 15, (x, y, r) => { const d = Math.hypot((x - sun[0]) * 0.42, (y - sun[1]) * 1.05) + r * 11; return d < 13 ? cream : d < 22 ? '#f8d3a0' : d < 32 ? peach[4] : d < 41 ? '#e9b9a4' : d < 52 ? '#a9bcd0' : d < 66 ? '#7fb0d3' : blue[4]; }, 5);
  p.oval(sun[0], sun[1], 7, 7, white).ring(sun[0], sun[1], 8, 8, cream);
  // The far bank.
  for (let x = 0; x < w; x++) { const y = 54 - Math.round(3 * Math.sin(x / 31) + 2 * Math.sin(x / 11)); for (let j = y; j < 60; j++) p.dot(x, j, (x * 3 + j * 5) % 11 < 4 ? '#8b9fc0' : '#7a8fb5'); }
  // The river and what the sky does in it.
  strokes(60, 84, 11, (x, y, r) => { const d = Math.abs(x - sun[0]) * 0.5 - (84 - y) * 0.05 + r * 26; return d < 13 ? cream : d < 24 ? peach[4] : d < 36 ? '#a9bcd0' : r < 0.35 ? sea[4] : r < 0.7 ? blue[4] : blue[3]; }, 8);

  // Poplars along a bend, tall and close at the right.
  for (const [x, y, n] of [[122, 61, 25], [134, 62, 30], [147, 63, 36], [204, 68, 50], [224, 71, 60], [247, 75, 70]]) {
    const l = p.layer(), r = n * 0.115;
    l.rect(x, y - n * 0.3, Math.max(1, n / 24), n * 0.32, ink);
    for (let j = 0; j < n * 0.86; j++) { const t = j / (n * 0.86), wide = r * (0.12 + 1.25 * Math.sin(Math.PI * (0.03 + t * 0.84)) ** 0.8) + (hash(x, j >> 1, 2, 2) - 0.5) * 2.4; for (let i = -Math.ceil(wide); i <= wide; i++) { const k = i / r + hash(i + 40, j >> 1, x, 3) * 1.1; l.dot(x + i, y - n + j, k < 0.05 ? (n > 40 ? sea[5] : sea[4]) : k < 0.75 ? green[4] : k < 1.15 ? green[3] : deep[2]); } }
    p.put(l);
    for (let j = 1; j < 84 - y; j += 2) { const k = Math.round(r * (1 - j / 40)); p.rect(x - k + (j % 4), y + j, k * 2, 1, j % 3 ? green[3] : deep[3]); }
  }

  // The meadow on this side, dabbed in short upright strokes.
  const bank = (x) => 82 - 5 * Math.sin((x - 20) / 58) - (x > 200 ? (x - 200) * 0.03 : 0) + Math.sin(x / 7);
  for (let x = 0; x < w; x++) for (let y = Math.round(bank(x)); y < h; y++) { const r = hash(x >> 1, (y + (x % 3)) >> 2, 3, 3) + (y - 82) / 90; p.dot(x, y, r < 0.28 ? '#b9bf6e' : r < 0.55 ? sea[4] : r < 1 ? green[4] : green[3]); }
  for (let i = 0; i < 70; i++) { const x = Math.floor(hash(i, 1, 7, 7) * w), y = 86 + Math.floor(hash(i, 2, 7, 7) * 27); p.rect(x, y, 2, 1, i % 3 ? (i % 2 ? rose : white) : peach[5]).dot(x, y + 1, green[2]); }

  // Two haystacks, warm where the sun gets round them and blue where it does not.
  const stack = (x, y, r) => {
    p.poly([[x - r, y - 2], [x + r * 0.8, y - 2], [x - r * 0.5, y + r * 0.45], [x - r * 2.3, y + r * 0.5]], (a, b) => ((a + b * 2) % 5 ? deep[3] : blue[4]));
    const l = part(p, (q) => q.poly([[x - r * 0.9, y], [x - r, y - r * 0.5], ...smooth([[x - r * 1.14, y - r * 0.5], [x - r * 1.02, y - r * 0.86], [x - r * 0.62, y - r * 1.3], [x - r * 0.2, y - r * 1.62], [x + r * 0.06, y - r * 1.8], [x + r * 0.28, y - r * 1.6], [x + r * 0.68, y - r * 1.26], [x + r * 1.04, y - r * 0.84], [x + r * 1.14, y - r * 0.5]]), [x + r, y - r * 0.5], [x + r * 0.9, y]], peach[4]), ink);
    l.each((c, a, b) => { if (c === ink) return c; const roof = b < y - r * 0.5, t = (a - x) / r + (hash(a >> 1, b >> 1, 4, 4) - 0.5) * 0.5; return roof ? (t > 0.45 ? cream : t > 0.1 ? peach[5] : t > -0.35 ? rose : t > -0.7 ? '#a77fa0' : deep[4]) : t > 0.55 ? peach[4] : t > 0.1 ? wood[4] : t > -0.4 ? '#8a6f92' : deep[3]; });
    l.line([[x - r, y - r * 0.5], [x + r, y - r * 0.5]], ink); p.put(l);
    // Loose straw along the edge of its hat.
    for (let a = -r; a < r; a += 3) p.rect(x + a, y - r * 0.5 + 1, 1, r > 20 ? 2 + (Math.round(a + r) % 2) : 1, a > 0 ? peach[5] : '#a77fa0');
  };
  stack(104, 88, 11);
  stack(30, 98, 25);

  // The easel, with the same afternoon on it, nearly done.
  const leg = (a, b) => part(p, (l) => l.line([a, b], wood[4], 2.6), ink);
  leg([165, 40], [164, 108]); leg([150, 46], [139, 113]); leg([180, 46], [192, 113]);
  part(p, (l) => l.rect(140, 83, 50, 3, wood[4]).rect(140, 83, 50, 1, wood[6]), ink);
  part(p, (l) => l.rect(143, 51, 44, 32, white), ink);
  p.rect(145, 53, 40, 28, (x, y) => (y < 64 ? (hash(x >> 2, y, 1, 9) < 0.4 ? '#a9bcd0' : y < 58 ? blue[4] : peach[5]) : y < 70 ? (hash(x >> 2, y, 1, 9) < 0.5 ? blue[4] : cream) : hash(x >> 1, y >> 1, 1, 9) < 0.5 ? green[4] : sea[4]));
  p.oval(172, 60, 2, 2, white).poly([[149, 76], [149, 70], [147, 70], [154, 63], [161, 70], [159, 70], [159, 76]], (x) => (x > 154 ? peach[4] : '#a77fa0'));
  for (const x of [166, 178, 182]) p.oval(x, 65, 1, 6, green[3]);
  p.rect(163, 76, 21, 5, white).rect(165, 77, 3, 1, green[4]);
  // His straw hat on top of it.
  part(p, (l) => l.oval(168, 48, 13, 3, peach[5], 0.12).blob([[160, 47], [161, 40], [167, 38], [174, 40], [176, 48]], peach[5]).poly([[160, 45], [176, 46], [176, 49], [160, 48]], deep[3]).oval(172, 43, 2, 2, peach[4]), ink);

  // A stool, and the paint box open on the grass.
  part(p, (l) => l.line([[205, 98], [217, 112]], wood[3], 2).line([[217, 98], [205, 112]], wood[4], 2).poly([[202, 93], [220, 93], [221, 98], [201, 98]], rose).rect(203, 93, 16, 1, white), ink);
  part(p, (l) => l.poly([[104, 104], [132, 104], [135, 112], [101, 112]], wood[4]).rect(104, 96, 28, 8, wood[3]).rect(104, 96, 28, 1, wood[5]), ink);
  [[107, blue[4]], [112, white], [117, rose], [122, peach[4]], [127, green[4]]].forEach(([x, c]) => p.rect(x, 105, 3, 5, c).rect(x, 105, 1, 5, mix(c, white, 0.5)).rect(x + 1, 110, 1, 1, ink));

  // Three geese. One reads the picture, one is on her way, one has been at the blue.
  const goose = (x, y, f, neck) => { part(p, (l) => {
    const X = (a) => x + a * f;
    l.line([[X(-1), y + 5], [X(-1), y + 11]], peach[3], 1).line([[X(3), y + 5], [X(3), y + 11]], peach[3], 1).rect(Math.min(X(-1), X(1)), y + 11, 3, 1, peach[3]).rect(Math.min(X(3), X(5)), y + 11, 3, 1, peach[3]);
    l.blob([[X(-13), y - 4], [X(-6), y - 5], [X(4), y - 6], [X(9), y - 2], [X(7), y + 4], [X(0), y + 6], [X(-7), y + 4]], white);
    l.line(smooth(neck.map(([a, b]) => [X(a), y + b])), white, [5, 3.4, 3.4]);
    const [a, b] = neck.at(-1); l.oval(X(a), y + b, 3, 2.4, white).poly([[X(a + 2), y + b - 1], [X(a + 7), y + b + 1], [X(a + 2), y + b + 2]], peach[3]);
    l.each((c, u, v) => (c === white && (v > y + 2 || (v > y - 2 && (u - x) * f < 1 && (u - x) * f > -7 && v < y + 1 && (u + v) % 3 === 0)) ? '#b9cbe0' : c));
  }, ink); p.dot(x + (neck.at(-1)[0] + 1) * f, y + neck.at(-1)[1] - 1, ink); };
  for (const [x, y] of [[146, 107], [153, 111], [171, 107], [179, 111], [225, 112], [232, 110]]) p.dots([[x, y], [x + 1, y], [x + 2, y], [x + 1, y - 1], [x + 1, y + 1], [x + 3, y - 1], [x + 3, y + 1]], ink).dots([[x, y], [x + 1, y], [x + 2, y - 1], [x + 2, y], [x + 2, y + 1]], blue[5]);
  goose(208, 82, -1, [[6, -3], [11, -10], [9, -17], [12, -21]]);
  goose(245, 97, -1, [[6, -3], [10, -9], [8, -16], [11, -20]]);
  goose(77, 98, 1, [[6, -2], [13, -4], [18, 1], [22, 6]]);
  return p;
};
