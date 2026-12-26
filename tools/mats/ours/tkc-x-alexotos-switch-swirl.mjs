// Our own: an ice cream bar at night where the cups are switch housings and the wafer is the stem.
import { Pic, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Swirls of ice cream in switch housings on a night bar, each with a stem on top and a machine pouring one more.';

const ink = '#14141d', wall = '#2f303a', tile = '#383a47', groove = '#25262f', blue = shades('#2e4f97'), red = shades('#f0412c'), purple = shades('#5a3a8c'), grey = shades('#8d979c'), white = '#eef1f0', gold = shades('#d9a441'), glass = '#6d7f96';

/** Soft ice in two flavours, coil on coil. `r` is its width at the foot over two, `n` the number of coils. */
function swirl(p, cx, foot, r, high, n, a, b) {
  const wide = (t) => r * (1 - t) ** 0.72 * (1 - 0.1 * Math.cos(t * n * 2 * Math.PI));
  part(p, (l) => {
    for (let y = Math.floor(foot - high); y <= foot; y++) {
      const t = (foot - y) / high, w = wide(Math.min(0.98, t)), lean = Math.sin(t * 2.6) * t * 2;
      for (let x = Math.ceil(cx + lean - w); x <= cx + lean + w; x++) {
        const u = (x - cx - lean) / Math.max(1, w), v = t * n + u * 0.34 + 0.12 * u * u, k = Math.floor(v), f = v - k, c = k % 2 ? a : b;
        l.dot(x, y, f < 0.13 ? c[1] : f < 0.38 ? c[u > 0.3 ? 2 : 3] : u > 0.62 ? c[2] : f > 0.72 && u < 0.2 && u > -0.75 ? c[6] : u > 0.2 ? c[3] : c[4]);
      }
    }
  }, ink);
}

/** The bottom of a switch from the front, standing on its post and its two pins. `x` is its middle, `y` its rim. */
function housing(p, x, y, n, c) {
  part(p, (l) => {
    l.rect(x - 2, y + n * 0.5, 5, n * 0.24, c[2]).rect(x - n * 0.3, y + n * 0.5, 2, n * 0.24, gold[4]).rect(x + n * 0.24, y + n * 0.5, 2, n * 0.24, gold[3]);
    l.poly([[x - n / 2 + 2, y + 2], [x + n / 2 - 1, y + 2], [x + n / 2 - 3, y + n * 0.52], [x - n / 2 + 4, y + n * 0.52]], (u, v) => (u > x + n * 0.26 ? c[2] : u < x - n * 0.34 ? c[5] : v > y + n * 0.42 ? c[3] : c[4]));
    l.rect(x - n / 2, y, n + 1, 3, c[5]).rect(x - n / 2, y, n + 1, 1, c[6]).rect(x + n * 0.3, y + 1, n * 0.2, 2, c[3]);
    l.rect(x - n * 0.2, y + 5, n * 0.4, n * 0.2, c[2]).rect(x - n * 0.2 + 1, y + 6, n * 0.4 - 2, 1, c[1]);
  }, ink);
}

/** A stem: a slider with its cross on top. */
const stem = (p, x, y, c) => part(p, (l) => l.rect(x, y + 6, 13, 7, c[4]).rect(x, y + 6, 13, 1, c[6]).rect(x + 9, y + 7, 4, 6, c[2]).rect(x + 4, y, 5, 6, c[5]).rect(x + 7, y, 2, 6, c[3]).rect(x + 2, y + 2, 9, 2, c[5]).rect(x + 9, y + 2, 2, 2, c[3]), ink);

/** A spring, standing or leaning. */
const spring = (p, x, y, n, lean, c) => { for (let i = 0; i < n; i++) p.line([[x + i * lean, y - i * 3], [x + 5 + i * lean, y - i * 3 - 1]], c[5]).line([[x + 5 + (i + 0.4) * lean, y - i * 3 - 2], [x + (i + 0.7) * lean, y - i * 3 - 2]], c[2]); };

export default (w, h) => {
  const p = new Pic(w, h, (x, y) => (x % 16 === 7 || y % 12 === 4 ? groove : (((x - 7) >> 4) * 5 + ((y - 4) / 12 | 0) * 3) % 7 < 2 ? tile : wall));
  // A neon swirl on the wall, and the light it throws.
  p.oval(120, 22, 34, 23, (x, y) => mix(p.get(x, y), red[4], (x - 120) ** 2 / 24 ** 2 + (y - 22) ** 2 / 17 ** 2 < 1 ? 0.24 : (x + y) % 2 ? 0.12 : 0));
  const coil = Array.from({ length: 70 }, (_, i) => { const a = i * 0.23, r = 1 + i * 0.21; return [120 + r * Math.cos(a) * 1.35, 21 + r * Math.sin(a)]; });
  p.line(coil.map(([x, y]) => [x + 1, y + 2]), groove, 2).line(coil, red[3], 4).line(coil, red[5], 2.4).line(coil, '#ffe3d8');
  // The bar: a top with a bright edge, and panels under it.
  p.rect(0, 86, w, h, blue[2]).rect(0, 86, w, 13, grey[3]).rect(0, 86, w, 1, grey[5]).rect(0, 96, w, 3, grey[2]).rect(0, 99, w, 1, ink);
  for (let x = 4; x < w; x += 32) p.rect(x, 103, 28, 12, blue[1]).rect(x + 1, 104, 27, 11, blue[3]);
  for (const [x, n] of [[27, 48], [96, 46], [182, 46]]) p.rect(x, 93, n, 2, grey[2]);

  // A jar of spare stems on the left, and a glass of springs for straws.
  part(p, (l) => { l.rect(2, 62, 17, 31, glass).rect(3, 58, 15, 4, grey[2]).rect(3, 58, 15, 1, grey[4]); for (const [x, y, c] of [[4, 84, red], [11, 85, blue], [6, 76, purple], [12, 77, red], [4, 69, blue], [11, 70, purple]]) l.rect(x, y + 3, 6, 5, c[4]).rect(x + 4, y + 3, 2, 5, c[2]).rect(x + 2, y, 2, 3, c[5]); l.rect(3, 63, 1, 28, white); }, ink);
  spring(p, 160, 72, 11, 0.2, grey); spring(p, 166, 72, 8, 0.9, gold);
  part(p, (l) => l.poly([[158, 68], [175, 68], [173, 93], [160, 93]], glass).rect(158, 68, 17, 1, white).rect(161, 71, 1, 19, white).rect(170, 70, 2, 22, blue[4]), ink);

  // The tall one, for somebody who is hungry.
  swirl(p, 50, 64, 23, 52, 5, red, blue); housing(p, 50, 61, 44, grey); stem(p, 45, 3, purple);

  // The long one: three scoops in a boat, with half a banana at each end.
  part(p, (l) => l.poly(smooth([[83, 70], [88, 62], [96, 60], [96, 66], [90, 72], [87, 78]]), '#e8cf7a').line([[85, 71], [89, 64], [96, 61]], '#f7ecc0'), ink);
  part(p, (l) => l.poly(smooth([[155, 70], [150, 62], [142, 60], [142, 66], [148, 72], [151, 78]]), '#e8cf7a').line([[153, 71], [149, 64], [142, 61]], gold[3]), ink);
  for (const [x, a, b, c] of [[100, purple, red, blue], [138, blue, grey, red], [119, red, grey, purple]]) { const up = x === 119 ? 5 : 0; swirl(p, x, 79, 12, 26 + up, 3, a, b); part(p, (l) => l.rect(x - 3, 52 - up, 8, 4, c[4]).rect(x + 3, 52 - up, 2, 4, c[2]).rect(x, 48 - up, 2, 4, c[5]).rect(x - 1, 49 - up, 4, 1, c[5]), ink); }
  part(p, (l) => l.poly([[80, 75], [157, 75], [148, 87], [89, 87]], glass).rect(80, 75, 77, 1, white).rect(112, 87, 14, 4, glass).rect(104, 91, 30, 2, glass).line([[86, 78], [93, 85]], white).line([[90, 78], [96, 84]], white).poly([[144, 77], [153, 77], [146, 86], [137, 86]], blue[4]).rect(104, 91, 30, 1, grey[5]), ink);

  // The machine, pouring.
  part(p, (l) => {
    l.poly([[180, 24], [181, 18], [185, 14], [192, 12], [221, 12], [228, 14], [231, 18], [232, 24]], grey[4]).rect(188, 13, 34, 1, grey[6]).rect(180, 22, 53, 26, grey[4]).rect(180, 48, 53, 44, grey[2]).rect(224, 20, 9, 28, grey[3]).rect(180, 22, 3, 26, grey[5]).rect(184, 52, 45, 37, wall);
    l.rect(180, 34, 53, 2, red[4]).rect(180, 36, 53, 1, red[2]).rect(188, 20, 24, 9, ink).rect(189, 21, 22, 7, blue[1]).poly([[191, 27], [195, 22], [199, 27]], red[5]).rect(202, 22, 7, 1, blue[5]).rect(202, 24, 5, 1, blue[5]).rect(202, 26, 6, 1, blue[5]).oval(219, 24, 2, 2, red[5]).rect(180, 88, 53, 4, grey[4]).rect(180, 88, 53, 1, grey[6]);
  }, ink);
  for (const [x, c] of [[192, red], [220, blue]]) part(p, (l) => l.rect(x - 1, 34, 3, 9, grey[5]).oval(x, 32, 3, 3, c[4]).dot(x - 1, 31, c[6]), ink);
  part(p, (l) => l.poly([[199, 44], [214, 44], [211, 52], [202, 52]], grey[3]).rect(199, 44, 15, 1, grey[6]), ink);
  swirl(p, 206, 75, 14, 17, 2, purple, grey);
  part(p, (l) => l.line(smooth([[207, 53], [205, 56], [208, 59], [206, 62]]), purple[4], 5).line(smooth([[206, 53], [204, 56], [207, 59], [205, 62]]), purple[6]), ink);
  housing(p, 206, 72, 28, red);

  // Seats along the front, and clean cups in a pile.
  for (const x of [28, 96, 164, 232]) part(p, (l) => l.oval(x, 113, 15, 4, red[3]).oval(x, 111, 15, 4, red[4]).line([[x - 11, 109], [x + 4, 108]], red[6]), ink);
  for (let i = 0; i < 4; i++) part(p, (l) => l.poly([[239, 93 - i * 10], [257, 93 - i * 10], [254, 82 - i * 10], [242, 82 - i * 10]], i % 2 ? grey[3] : grey[4]).rect(238, 91 - i * 10, 20, 2, grey[5]).rect(251, 83 - i * 10, 3, 8, grey[2]), ink);
  part(p, (l) => l.rect(246, 48, 4, 4, grey[3]).rect(242, 49, 1, 3, gold[4]).rect(253, 49, 1, 3, gold[3]), ink);
  return p;
};
