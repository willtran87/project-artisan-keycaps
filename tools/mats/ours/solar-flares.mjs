// Our own: the minutes when the Moon is in the way and the flares can be seen from a desert.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'A total eclipse over a desert, loops of fire round the dark disc, and a crowd with cardboard glasses.';

const orange = '#c8782d', brown = '#8a4418', amber = '#f0b65c', cream = '#fbe6ae', ink = '#1f1512', rock = shades(brown), sand = shades(orange), hide = shades('#dfae6c'), white = '#fffaf0', fire = '#e2532a', dusk = ['#2c1a16', '#3d2219', '#54301d', '#703d1f', '#8a4f24', '#a9632a', orange, '#dc9444', amber, cream, white];
const { PI, cos, sin, hypot, abs } = Math;

export default (w, h) => {
  const cx = 150, cy = 42, R = 25;
  // The sky: dark high up, light all round the horizon, as it is in an eclipse.
  const p = new Pic(w, h, bands(dusk.slice(0, 9), (x, y) => (y / 96) ** 1.35, { soft: 0.5 }));
  stars(p, 40, [amber, cream, sand[2]], 9, (x, y) => y < 50 && hypot(x - cx, y - cy) > 60);
  // The corona: straight rays in steps of light, long at the sides. It only ever makes the sky brighter.
  const glow = (k, long, c) => { const l = p.layer(); l.oval(cx, cy, R + k, R + k, c); for (let i = 0; i < 44; i++) { const a = (i / 44) * 2 * PI + 0.05, n = R + k + long * (0.35 + 0.5 * abs(cos(a)) ** 2 + 0.75 * hash(i, 3, 2, 1) ** 2), q = 0.085; l.poly([[cx + (R + k - 1) * cos(a - q), cy + (R + k - 1) * sin(a - q)], [cx + n * cos(a), cy + n * sin(a)], [cx + (R + k - 1) * cos(a + q), cy + (R + k - 1) * sin(a + q)]], c); } const lift = dusk.indexOf(c); p.put(l, 0, 0, { only: (x, y) => dusk.indexOf(p.get(x, y)) < lift }); };
  glow(26, 52, dusk[3]); glow(19, 42, dusk[4]); glow(13, 34, dusk[5]); glow(9, 26, dusk[6]); glow(6, 18, dusk[8]); glow(3.4, 11, cream); glow(1.6, 4, white);
  // Flares: loops that stand on the edge, and tongues that lean.
  const spot = (deg, r) => [cx + r * cos((deg / 180) * PI), cy + r * sin((deg / 180) * PI)];
  for (const [a, b, high] of [[-62, -30, 17], [152, 178, 13], [58, 76, 9]]) for (const [k, c, wide] of [[1, fire, 3], [0.62, '#b93a22', 1]]) p.curve([spot(a, R - 1), spot(a + (b - a) * 0.12, R + high * 0.7 * k), spot((a + b) / 2, R + high * k), spot(b - (b - a) * 0.12, R + high * 0.7 * k), spot(b, R - 1)], c, wide);
  for (const [a, lean, high] of [[-118, -16, 15], [20, 12, 11], [-168, 8, 9], [112, -12, 10]]) p.curve([spot(a, R - 1), spot(a + lean * 0.3, R + high * 0.6), spot(a + lean, R + high)], fire, [5, 3, 1]);
  part(p, (l) => l.oval(cx, cy, R, R, ink).oval(cx + 3, cy + 3, R - 5, R - 5, '#2a1b17'), null);
  // Far tables of rock, and the desert in the last of the light.
  const mesa = (points, c, side, x1) => part(p, (l) => l.poly(points, (x, y) => (x > x1(y) ? side : (y + ((x >> 3) & 1)) % 7 === 0 ? mix(c, side, 0.5) : c)), null);
  mesa([[62, 90], [68, 80], [74, 79], [76, 70], [104, 70], [106, 78], [116, 81], [122, 90]], '#a4602f', '#8f4f27', (y) => 94 + (y - 70) * 0.5);
  mesa([[176, 90], [182, 82], [190, 81], [191, 76], [204, 76], [206, 82], [214, 90]], '#a4602f', '#8f4f27', (y) => 198 + (y - 76) * 0.4);
  hills(p, 90, 3, 60, (x, y, top) => (y === top ? cream : bands([sand[5], sand[4], sand[4], sand[3]], (u, v) => (v - 88) / 34, { soft: 0.5 })(x, y)), 3);
  // Near rocks at both ends: an arch on the left, a tower on the right.
  part(p, (l) => l.blob([[-14, 112], [-8, 40], [6, 34], [26, 36], [42, 46], [52, 62], [55, 84], [60, 110], [44, 111], [43, 88], [38, 70], [28, 62], [19, 66], [17, 84], [20, 112]], (x, y) => { const k = (y + Math.round(2 * sin(x / 7))) % 13; return k < 2 ? rock[1] : x > 45 || (y > 60 && x > 10 && x < 20) ? rock[2] : k > 9 ? rock[4] : rock[3]; }), ink);
  part(p, (l) => l.poly([[240, 112], [244, 84], [242, 66], [247, 52], [250, 50], [270, 48], [270, 112]], (x, y) => { const k = (y + Math.round(2 * sin(x / 6))) % 12; return k < 2 ? rock[1] : x > 258 ? rock[2] : k > 8 ? rock[4] : rock[3]; }), ink);
  // The near dune.
  hills(p, 109, 4, 90, (x, y, top) => (y === top ? ink : y < top + 2 ? sand[5] : (y * 2 + Math.round(3 * sin(x / 9))) % 11 < 2 ? sand[3] : sand[4]), 12);

  // People who look up, each with a strip of card before the eyes. `s` is the way they face.
  const person = (x, y, s, coat, hair, tall = 0, sit = false) => {
    const X = (n, wide) => (s > 0 ? x + n : x - n - wide + 1), foot = sit ? y : y - 9 - tall;
    p.oval(x, y, 7, 1, sand[2]);
    part(p, (l) => { if (sit) l.rect(X(-3, 12), y - 4, 12, 4, rock[1]); else l.rect(X(-3, 3), foot, 3, 9 + tall, rock[1]).rect(X(1, 3), foot, 3, 9 + tall, rock[1]); l.rect(X(-4, 8), foot - 11, 8, 12, coat[4]).rect(x + 1, foot - 11, 3, 12, coat[2]).rect(X(-4, 7), foot - 19, 7, 8, '#d99a68').rect(X(-4, 7), foot - 20, 7, 3, hair).rect(X(-5, 3), foot - 19, 3, 6, hair).rect(X(-1, 5), foot - 17, 5, 2, white).dot(X(2, 1), foot - 17, ink).dot(X(2, 1), foot - 16, ink); }, ink);
  };
  const red = shades(fire), pale = shades('#e9cf98'), plum = shades('#8c5a4a');
  person(118, 116, 1, pale, ink, 2);
  person(132, 118, 1, red, rock[2], -3);
  person(171, 116, -1, plum, sand[2], 1);
  person(153, 120, -1, pale, rock[1], 0, true);
  // A telescope that throws the picture on a sheet of paper, which is the safe way.
  part(p, (l) => l.line([[86, 119], [92, 102]], pale[4], 2).line([[99, 119], [92, 102]], pale[3], 2).line([[80, 107], [105, 88]], pale[5], 6).line([[80, 108], [105, 89]], pale[3], 2).line([[102, 86], [108, 93]], red[4], 3), ink);
  part(p, (l) => l.poly([[62, 106], [73, 102], [77, 114], [66, 118]], white).oval(69.6, 110, 2.6, 2.6, ink).ring(69.6, 110, 3.6, 3.6, amber), ink);

  // The camel has been given a pair as well.
  p.oval(214, 119, 24, 2, sand[2]);
  part(p, (l) => { for (const x of [204, 229]) l.line([[x, 96], [x + 1, 106], [x, 118]], hide[2], [5, 3, 3]); }, ink);
  part(p, (l) => { for (const x of [209, 224]) l.line([[x, 96], [x - 1, 106], [x, 119]], hide[4], [6, 4, 3]); l.blob([[199, 92], [204, 83], [211, 80], [217, 71], [223, 79], [231, 84], [235, 92], [230, 101], [216, 103], [204, 101]], hide[4]).line([[204, 93], [195, 96], [189, 88], [189, 76]], hide[4], [12, 9, 7, 6]).blob([[192, 78], [188, 80], [180, 75], [175, 70], [177, 66], [184, 67], [190, 69], [194, 73]], hide[5]).rect(190, 65, 3, 5, hide[3]); }, ink);
  p.poly([[205, 99], [231, 97], [228, 101], [216, 103], [206, 101]], hide[3]).curve([[235, 90], [238, 97], [237, 103]], ink).rect(236, 103, 3, 4, rock[1]);
  part(p, (l) => l.poly([[209, 80], [226, 80], [229, 95], [208, 96]], (x, y) => (y % 5 === 0 ? pale[5] : x > 222 ? red[2] : red[4])), ink);
  part(p, (l) => l.poly([[178, 65], [190, 69], [189, 73], [177, 69]], white).rect(181, 68, 3, 2, ink).rect(185, 70, 2, 2, ink), ink);
  p.line([[177, 73], [181, 75]], ink);
  return p;
};
