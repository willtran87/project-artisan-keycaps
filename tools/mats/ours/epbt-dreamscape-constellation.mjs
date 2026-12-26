// Our own: a record with the night on it, played above the clouds while the sun comes up.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { cloud, part } from '../bits.mjs';

export const shows = 'A record player above the clouds at sunrise, playing a disc that has the star signs drawn in its grooves.';

const pink = '#e8bee3', blue = '#bac8ea', lilac = '#b8a9d4', rose = '#f2c1c4', white = '#f9f6f9', dusk = shades('#7d6fae'), ink = '#443a6b', vinyl = ['#50457c', '#5a4e88', '#655996', '#7568a6'], coral = shades('#e99aa6'), peach = '#fbdcc8', gold = '#f6d58e';
const { PI, cos, sin, hypot, atan2 } = Math;
const cx = 112, cy = 70, R = 90, flat = 0.345;

/** Signs of our own on the disc, as if it were seen from straight above, and which dots to join. */
const SIGNS = [
  [[[-78, -14], [-66, -34], [-48, -44], [-40, -24], [-56, -10], [-30, -8]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [3, 5]]],
  [[[-14, -62], [2, -80], [18, -64], [10, -44], [-8, -44], [30, -74]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [2, 5]]],
  [[[44, -52], [60, -40], [74, -22], [62, -10], [44, -20], [38, -36]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 1]]],
  [[[-72, 14], [-58, 30], [-40, 22], [-34, 44], [-52, 54], [-20, 58]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1], [3, 5]]],
  [[[-2, 74], [12, 56], [30, 62], [44, 48], [32, 38], [54, 60]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1], [3, 5]]],
];

export default (w, h) => {
  // Seven colours of morning.
  const p = new Pic(w, h, bands([blue, '#bcbce2', lilac, '#cfb3dd', pink, rose, peach], (x, y) => y / 47, { soft: 0.6 }));
  // The sun behind far clouds.
  p.oval(196, 34, 21, 21, '#f8d3cf').oval(196, 34, 17, 17, '#fceadb');
  for (const [x, y, n, k] of [[30, 34, 60, 3], [92, 30, 50, 5], [160, 37, 64, 7], [236, 34, 58, 9]]) cloud(p, x, y, n, ['#fdf3ee', white, '#eed3e6'], null, k);
  for (let i = 0; i < 9; i++) cloud(p, 6 + i * 32, 45 + (i % 3) * 2, 50, [white, '#f1dcec', '#dcc4e2'], null, i + 2);
  for (const [x, y] of [[12, 9], [58, 5], [101, 12], [140, 6], [236, 10]]) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], '#dfe3f4').dot(x, y, '#ffffff');

  p.rect(0, 44, w, h, (x, y) => (y > 46 || p.get(x, y) === peach || p.get(x, y) === rose ? '#dcc4e2' : null));
  // The box it stands in.
  part(p, (l) => l.poly([[16, 37], [244, 37], [257, 103], [3, 103]], bands(['#f4e6f2', '#ecd6ea', '#e3c8e4'], (x, y) => (y - 37) / 66, { soft: 0.5 })).rect(3, 103, 255, 12, lilac).rect(3, 103, 255, 2, white).rect(3, 111, 255, 4, dusk[4]), ink);
  // The disc on its plate.
  p.oval(cx + 2, cy + 5, R + 5, (R + 5) * flat, '#cbb0d6');
  part(p, (l) => l.oval(cx, cy + 3, R + 3, (R + 3) * flat, dusk[4]).oval(cx, cy + 1, R + 3, (R + 3) * flat, white), ink);
  part(p, (l) => l.oval(cx, cy, R, R * flat, (x, y) => {
    const u = x - cx, v = (y - cy) / flat, r = hypot(u, v), a = Math.abs(sin(atan2(v, u) - 0.62)), shine = a < 0.16 ? 1 : 0;
    if (r > R - 3) return vinyl[2];
    return Math.floor(r / 5) % 4 === 0 ? vinyl[1 + shine] : vinyl[shine * 2];
  }), ink);
  const on = ([u, v]) => [Math.round(cx + u), Math.round(cy + v * flat)];
  for (const [dots, joins] of SIGNS) {
    for (const [a, b] of joins) p.line([on(dots[a]), on(dots[b])], blue);
    dots.forEach((d, i) => { const [x, y] = on(d); if (i % 2) p.rect(x, y, 2, 1, white); else p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], white).dot(x, y, gold); });
  }
  for (let i = 0; i < 60; i++) { const r = 34 + hash(i, 1, 3, 3) * 54, a = hash(i, 2, 3, 3) * 2 * PI; p.dot(cx + r * cos(a), cy + r * flat * sin(a), i % 3 ? '#9a8fc4' : pink); }
  // Its label is another sunrise.
  part(p, (l) => l.oval(cx, cy, 27, 27 * flat, (x, y) => (y > cy + 5 ? lilac : y > cy + 2 ? pink : y > cy - 1 ? coral[5] : (x - cx) ** 2 + ((y - cy + 1) * 2.2) ** 2 < 130 ? gold : peach)), ink);
  part(p, (l) => l.rect(cx, cy - 4, 2, 5, white).dot(cx + 1, cy, lilac), ink);

  // The arm: its foot, the weight at the back, a long bend, and the head with the needle.
  p.oval(228, 62, 15, 6, '#cbb0d6');
  part(p, (l) => l.oval(226, 60, 14, 6, dusk[4]).oval(226, 57, 14, 6, white).oval(226, 57, 9, 3.6, lilac), ink);
  part(p, (l) => l.rect(222, 46, 8, 11, dusk[5]).rect(222, 46, 3, 11, blue).rect(222, 46, 8, 1, white), ink);
  p.curve([[224, 53], [212, 64], [205, 78], [186, 90]], '#4a3f74', 2);
  part(p, (l) => l.line([[226, 47], [237, 41]], dusk[5], 3).line([[233, 43], [239, 40]], coral[4], 7).line([[232, 40], [237, 37]], coral[6], 1).curve([[226, 47], [210, 58], [201, 72], [182, 83]], white, 3).curve([[227, 49], [212, 59], [203, 73], [184, 84]], blue, 1), ink);
  part(p, (l) => l.poly([[184, 79], [189, 85], [176, 92], [170, 87]], coral[4]).line([[184, 79], [170, 87]], coral[6]).line([[186, 82], [192, 78]], coral[2]).rect(173, 91, 2, 3, white), ink);
  // Buttons, a dial, and a slide for the speed.
  part(p, (l) => l.oval(232, 93, 9, 5, dusk[4]).oval(232, 90, 9, 5, white).oval(232, 90, 5, 2.6, pink).line([[232, 90], [237, 87]], ink), ink);
  part(p, (l) => l.poly([[14, 87], [24, 87], [22, 95], [11, 95]], coral[4]).line([[14, 87], [24, 87]], coral[6]).line([[11, 95], [22, 95]], coral[2]), ink);
  part(p, (l) => l.poly([[240, 66], [244, 66], [247, 82], [243, 82]], dusk[4]).rect(240, 72, 7, 4, white), ink);

  // What it plays comes out as stars, and goes up where the night has just been.
  const star = (x, y, r, c) => part(p, (l) => l.poly(Array.from({ length: 8 }, (_, i) => { const a = -PI / 2 + (i / 8) * 2 * PI, q = i % 2 ? r * 0.36 : r; return [x + q * cos(a), y + q * sin(a)]; }), (u) => (u > x ? c : white)), r > 4 ? ink : null);
  for (const [x, y, r, c] of [[165, 78, 5, gold], [153, 62, 6, coral[5]], [160, 43, 7, gold], [146, 27, 6, blue], [157, 12, 5, gold], [143, 5, 3, coral[5]]]) star(x, y, r, c);
  // The clouds have come as far as the corners.
  for (const [x, y, n, k] of [[8, 116, 62, 4], [44, 118, 40, 6], [250, 116, 52, 8], [214, 118, 36, 3]]) cloud(p, x, y, n, [white, '#f6e2ee', '#e6cbe4'], ink, k);
  return p;
};
