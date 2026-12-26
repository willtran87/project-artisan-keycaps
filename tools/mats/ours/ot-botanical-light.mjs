// Our own: a white iron glasshouse from the lawn, early, with the jungle kept inside.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { cloud, hills, part } from '../bits.mjs';

export const shows = 'A white iron glasshouse with palms inside, and a gardener wheeling one more plant across the lawn.';

const ink = '#1d3b45', mint = '#d3e9e9', white = '#f6fbf8', teal = shades('#568489'), pale = shades('#9abdbd'), clay = shades('#c98768'), peach = '#f2b79c', straw = '#ecd9a4', lawn = ['#a9cbc2', '#93bab2', '#7fa9a4', '#6c9796'];

/** One palm leaf from (x, y): it goes (dx, dy) and hangs down by `droop`. Its lower edge is cut into fingers. */
function frond(l, x, y, dx, dy, droop, c, spine, long = 6) {
  const at = (t) => [x + dx * t, y + dy * t + droop * t * t], n = Math.ceil(Math.abs(dx));
  for (let i = 0; i <= n; i++) { const t = i / n, [a, b] = at(t), r = long * Math.sin(Math.PI * Math.min(1, t * 0.82 + 0.16)); l.rect(Math.round(a), Math.round(b), 1, Math.max(1, Math.round(i % 3 === 1 ? r * 0.45 : r)), c); }
  l.line(Array.from({ length: 12 }, (_, i) => at(i / 11)), spine);
}
const palm = (l, x, foot, high, wide, c) => {
  l.curve([[x, foot], [x + 1, foot - high * 0.5], [x, foot - high]], c[1], 3);
  for (let y = foot - 2; y > foot - high; y -= 4) l.rect(x - 1, y, 3, 1, c[0]);
  for (const [dx, dy, d] of [[-1, -0.1, 0.75], [1, -0.1, 0.75], [-0.95, -0.55, 0.65], [0.95, -0.55, 0.65], [-0.55, -0.9, 0.55], [0.55, -0.9, 0.55]]) frond(l, x, foot - high, dx * wide, dy * wide, d * wide, dy < -0.6 ? c[4] : dy < -0.3 ? c[3] : c[2], dy < -0.3 ? c[5] : c[4], wide / 3.2);
};

export default (w, h) => {
  const p = new Pic(w, h, bands(['#c6e0e2', mint, '#e0f0ec', '#edf5ec'], (x, y) => y / 74, { soft: 0.5 }));
  cloud(p, 178, 20, 54, [white, '#e6f3f1'], null, 4);
  cloud(p, 14, 32, 40, [white, '#e6f3f1'], null, 7);
  cloud(p, 242, 34, 34, [white, '#e6f3f1'], null, 2);
  hills(p, 62, 10, 22, '#bfd9d6', 3);
  hills(p, 72, 8, 15, '#abcbc8', 8);
  p.rect(0, 86, w, 40, bands(lawn, (x, y) => (y - 86) / 30, { soft: 0.5 }));

  // The house is three parts. Each is a shape of glass, what grows behind it, and white bars over that.
  const dome = { cx: 92, y0: 12, y1: 44, r: 40 }, glass = bands([pale[6], '#cfe6e4', '#bcd8d7'], (x, y) => (y - 12) / 74, { soft: 0.5 });
  const half = (y) => (y >= dome.y1 ? dome.r : dome.r * Math.sqrt(Math.max(0, 1 - ((dome.y1 - y) / (dome.y1 - dome.y0)) ** 2)));
  const wing = (x0, x1, peak, eave, draw, bars) => {
    const g = p.layer(), r = eave - peak, side = (y) => (y >= eave ? 0 : r * 0.9 * (1 - Math.sqrt(Math.max(0, 1 - ((eave - y) / r) ** 2))));
    for (let y = peak; y < 84; y++) for (let x = Math.ceil(x0 + side(y)); x <= x1 - side(y); x++) g.dot(x, y, glass);
    const green = p.layer(); draw(green); g.put(green, 0, 0, { only: (x, y) => g.has(x, y) });
    for (let x = x0; x <= x1; x += bars) g.line([[x, 84], [x, eave]], white).line(Array.from({ length: 9 }, (_, i) => { const y = eave - (r * i) / 8, m = (x0 + x1) / 2; return [m + (x - m) * (1 - side(y) / ((x1 - x0) / 2)), y]; }), white);
    g.rect(x0, eave, x1 - x0 + 1, 2, white).rect(x0, eave + 2, x1 - x0 + 1, 1, pale[3]).rect(x0, 69, x1 - x0 + 1, 1, white);
    g.outline(ink); p.put(g);
    // A row of small iron points on the ridge.
    for (let x = Math.ceil(x0 + side(peak)) + 1; x < x1 - side(peak); x += 4) p.rect(x, peak - 3, 1, 2, ink);
  };
  wing(-20, 54, 42, 56, (l) => {
    for (const [x, r, c] of [[4, 11, 2], [22, 9, 3], [40, 12, 2]]) { l.rect(x, 70, 2, 14, teal[1]).oval(x, 66, r, r * 0.8, teal[c]).oval(x - 2, 63, r * 0.7, r * 0.5, teal[c + 1]); for (let i = 0; i < 7; i++) l.rect(x - r * 0.7 + hash(i, x, 1, 1) * r * 1.4, 60 + hash(i, x, 2, 1) * 11, 2, 2, peach); }
  }, 7);
  wing(130, 232, 42, 56, (l) => {
    // Hanging baskets, tree ferns, a cactus and big plain leaves.
    for (const x of [143, 171, 199]) { l.rect(x, 50, 1, 6, ink); for (let i = -4; i <= 4; i++) l.curve([[x, 58], [x + i * 1.2, 57], [x + i * 1.7, 64 + (i * i) % 5]], i % 2 ? teal[3] : teal[4]); l.rect(x - 3, 57, 7, 2, clay[4]); }
    for (const x of [152, 184]) for (const [dx, dy, d] of [[-11, -7, 9], [11, -7, 9], [-7, -11, 8], [7, -11, 8]]) frond(l, x, 78, dx, dy, d, dy < -8 ? teal[3] : teal[2], teal[5], 4);
    l.blob([[210, 86], [210, 66], [214, 60], [218, 66], [218, 86]], teal[2]).line([[206, 68], [206, 74], [211, 76]], teal[2], 3).line([[222, 64], [222, 71], [217, 73]], teal[2], 3).line([[212, 64], [212, 84]], teal[4]).line([[216, 64], [216, 84]], teal[1]).rect(213, 58, 3, 2, peach);
    for (const x of [136, 166, 200, 228]) for (const s of [-1, 1]) l.oval(x + s * 4, 78, 3, 7, s < 0 ? teal[4] : teal[1], s * 0.45);
  }, 7);

  // The dome, over the wings.
  const g = p.layer();
  for (let y = dome.y0; y < 84; y++) for (let x = 52; x <= 132; x++) if (Math.abs(x - dome.cx) <= half(y)) g.dot(x, y, glass);
  const jungle = p.layer();
  palm(jungle, 74, 88, 50, 24, teal); palm(jungle, 114, 88, 57, 19, [teal[0], teal[0], teal[1], teal[2], teal[3], teal[4]]);
  for (const [x, s, k] of [[60, -1, 1], [66, 1, 0.8], [96, -1, 0.9], [124, 1, 1], [118, -1, 0.8]]) jungle.oval(x, 80 - 5 * k, 4 * k, 10 * k, s < 0 ? teal[4] : teal[2], s * 0.4).line([[x + s * 3 * k, 90], [x - s * 3 * k, 68]], teal[5]);
  g.put(jungle, 0, 0, { only: (x, y) => g.has(x, y) });
  for (let k = -4; k <= 4; k++) g.line(Array.from({ length: 74 }, (_, i) => [dome.cx + half(12 + i) * Math.sin((k / 4) * (Math.PI / 2) * 0.96), Math.min(83, 12 + i)]), white);
  for (const y of [22, 32]) g.rect(dome.cx - Math.floor(half(y)), y, 2 * Math.floor(half(y)) + 1, 1, white);
  g.rect(52, 44, 81, 3, white).rect(52, 47, 81, 1, pale[3]).rect(52, 66, 81, 1, white);
  g.outline(ink); p.put(g);
  // The lantern on top, and light on the glass.
  part(p, (l) => l.rect(86, 7, 13, 6, pale[5]).rect(86, 7, 13, 1, white).rect(89, 7, 1, 6, white).rect(92, 7, 1, 6, white).rect(95, 7, 1, 6, white).poly([[85, 8], [92.5, 4], [100, 8]], teal[3]).rect(92, 1, 1, 4, ink), ink);
  for (const [x, y, n] of [[64, 35, 8], [68, 36, 5], [150, 52, 5], [214, 62, 6], [218, 62, 4], [10, 62, 5]]) p.line([[x, y], [x + n * 0.7, y - n]], white);

  // The low wall, the door and its steps.
  part(p, (l) => { l.rect(-2, 84, 236, 6, pale[4]).rect(-2, 84, 236, 1, white).rect(-2, 88, 236, 2, pale[2]); for (let x = 3; x < 232; x += 9) l.rect(x, 85, 1, 3, pale[2]); }, ink);
  p.poly([[84, 92], [101, 92], [126, 115], [70, 115]], bands([straw, '#e4cf9c', '#d9c293'], (x, y) => (y - 92) / 24, { soft: 0.6 })).line([[84, 92], [70, 115]], lawn[3]).line([[101, 92], [126, 115]], lawn[3]);
  part(p, (l) => { l.rect(83, 58, 19, 32, white).rect(85, 60, 7, 18, teal[2]).rect(93, 60, 7, 18, teal[1]).rect(85, 80, 7, 9, pale[4]).rect(93, 80, 7, 9, pale[3]).line([[86, 72], [90, 62]], pale[5]).rect(91, 74, 1, 3, '#c9a45c').rect(80, 90, 25, 2, white).rect(80, 92, 25, 1, pale[2]); l.poly([[82, 58], [92.5, 52], [103, 58]], white); }, ink);

  // Clipped bushes along the wall, each in its pot.
  for (const [x, r] of [[16, 7], [44, 7], [142, 7], [170, 7]]) {
    p.oval(x + 2, 101, 7, 1.6, lawn[3]);
    part(p, (l) => l.poly([[x - 5, 93], [x + 5, 93], [x + 4, 101], [x - 4, 101]], (u) => (u > x + 1 ? clay[2] : clay[4])).rect(x - 6, 91, 12, 2, clay[5]), ink);
    part(p, (l) => l.poly([[x, 70], [x + r - 1, 91], [x - r + 1, 91]], (u, v) => (u > x + 1 ? teal[2] : (u + v * 2) % 7 === 0 ? teal[5] : teal[4])), ink);
  }

  // The gardener and the barrow.
  p.oval(226, 110, 30, 2, lawn[3]);
  part(p, (l) => {
    l.poly([[213, 91], [246, 91], [240, 102], [219, 102]], teal[3]).rect(213, 91, 34, 2, teal[5]).poly([[236, 93], [246, 93], [240, 102], [234, 102]], teal[2]);
    l.line([[214, 93], [200, 90]], clay[2], 2).line([[222, 102], [218, 109]], clay[2], 2);
  }, ink);
  part(p, (l) => l.oval(241, 105, 5, 5, ink).oval(241, 105, 3, 3, pale[4]).rect(241, 101, 1, 9, ink).rect(237, 105, 9, 1, ink), ink);
  part(p, (l) => { l.poly([[223, 82], [237, 82], [235, 91], [225, 91]], (u) => (u > 231 ? clay[2] : clay[4])).rect(222, 81, 16, 2, clay[5]); }, ink);
  part(p, (l) => { for (const [dx, dy, d] of [[-14, -8, 13], [14, -8, 13], [-10, -15, 12], [10, -15, 12], [-3, -19, 6], [5, -18, 6]]) frond(l, 230, 80, dx, dy, d, dy < -12 ? teal[4] : teal[2], teal[6], 5); }, ink);
  part(p, (l) => {
    l.rect(188, 97, 4, 12, '#3b606b').rect(194, 97, 4, 11, '#2f505b').rect(186, 108, 6, 2, clay[1]).rect(193, 108, 6, 2, clay[1]);
    l.poly([[187, 82], [197, 82], [199, 98], [187, 98]], white).rect(188, 88, 9, 11, '#3b606b').rect(189, 82, 1, 7, '#3b606b').rect(195, 82, 1, 7, '#3b606b');
    l.line([[194, 85], [201, 90]], peach, 2).rect(190, 75, 7, 7, peach).rect(190, 75, 2, 5, clay[1]).dot(195, 78, ink);
  }, ink);
  part(p, (l) => l.rect(184, 73, 17, 2, straw).rect(188, 69, 9, 4, straw).rect(188, 72, 9, 1, clay[4]), ink);

  // On the grass at the front: a can, spare pots, and daisies nobody planted.
  part(p, (l) => l.rect(28, 99, 13, 11, teal[4]).rect(28, 99, 3, 11, teal[5]).rect(38, 99, 3, 11, teal[2]).line([[41, 107], [49, 98]], teal[3], 2).line([[47, 96], [51, 100]], teal[5], 2).ring(31, 99, 6, 5, ink), ink);
  part(p, (l) => l.rect(28, 99, 13, 11, teal[4]).rect(28, 99, 3, 11, teal[5]).rect(38, 99, 3, 11, teal[2]).rect(28, 99, 13, 1, white), ink);
  for (let i = 0; i < 70; i++) { const x = Math.floor(hash(i, 1, 5, 1) * w), y = 103 + Math.floor(hash(i, 2, 5, 1) * 10); if ((x > 60 && x < 132) || (x > 20 && x < 56) || (x > 180 && y < 112)) continue; if (i % 3) p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], lawn[3]); else p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], white).dot(x, y, straw); }
  return p;
};
