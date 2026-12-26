// Our own: the old probe close by, on its way past the last big planet.
import { Pic, bands, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'An old space probe with its big white dish, drifting low over the clouds and thin rings of a blue planet.';

const night = '#04132d', deep = '#07193a', ink = '#020a1a', blue = shades('#27508c'), sky = shades('#5cc4dc'), white = '#effafb', frost = '#c4e8ee', gold = shades('#d6a84e');
const { PI, cos, sin, hypot } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([night, night, deep], (x, y) => (x + y) / 330, { soft: 0.6 }));
  stars(p, 130, [sky[3], white, blue[4]], 21);
  // The sun is only the brightest star by now.
  p.rect(33, 14, 9, 1, sky[4]).rect(37, 10, 1, 9, sky[4]).oval(37, 14, 1.4, 1.4, white);

  // Its moon, with a cracked face.
  part(p, (l) => l.oval(238, 24, 11, 11, (x, y) => { const d = x - 238 + (y - 24) * 1.1; return d > 9 ? blue[3] : d > 2 ? blue[5] : d > -6 ? sky[5] : frost; }).line([[230, 20], [235, 24], [241, 23]], blue[4]).line([[235, 24], [236, 31]], blue[4]).oval(243, 19, 1.4, 1, blue[4]), ink);

  // The planet: a wide curve along the bottom. Air at its edge, then cloud bands that lie at a slant.
  const cx = 158, cy = 330, R = 262, cloud = [sky[4], sky[3], sky[4], sky[3], blue[5], sky[3], blue[5], blue[4], blue[5], blue[4], blue[3], blue[4], blue[3], blue[2]];
  const lie = bands(cloud, (x, y) => (y - 64 + (x - cx) * 0.13 - ((x - cx) ** 2) / 900 + 1.4 * sin(x / 15) + 0.8 * sin(x / 6.1 + 2)) / 62, { soft: 0.35 });
  const globe = p.layer(); globe.all((x, y) => { const d = R - hypot(x - cx, y - cy); return d < -2 ? null : d < -0.5 ? blue[3] : d < 1.2 ? frost : d < 3.4 ? sky[5] : lie(x, y); });
  p.put(globe);
  // The dark storm with its bright clouds, a smaller one, and streaks of high ice.
  for (const [x, y, a, b] of [[208, 95, 21, 7], [66, 106, 8, 3]]) p.oval(x, y, a + 2, b + 1.4, blue[3], 0.08).oval(x, y, a, b, blue[1], 0.08).oval(x + 2, y + 1, a * 0.6, b * 0.5, blue[0], 0.08);
  p.curve([[180, 99], [188, 103], [199, 105], [212, 105]], white, [1, 3, 2, 1]).curve([[190, 108], [200, 109], [208, 109]], frost).curve([[216, 88], [226, 90], [232, 94]], frost);
  for (const [x, y, n] of [[96, 84, 22], [104, 88, 13], [30, 100, 18], [38, 104, 10], [150, 104, 20], [156, 108, 12], [226, 82, 16], [128, 76, 12]]) p.curve([[x, y], [x + n / 2, y - 1.4], [x + n, y - 0.4]], frost);

  // Two thin rings that come round from behind it.
  for (const [k, c] of [[0, blue[5]], [5, sky[4]], [7, blue[4]]]) p.curve([[-6, 70 + k], [40, 56 + k * 0.9], [100, 46 + k * 0.7], [170, 39 + k * 0.6], [262, 37 + k * 0.5]], (x, y) => (globe.has(x, y) ? null : (x >> 2) % 9 === 0 ? null : c));

  // The probe. First what is behind the dish: the long mast, the arm with the cameras, the power units, two whips.
  const mast = (x0, y0, x1, y1, r, n, c) => part(p, (l) => { const d = hypot(x1 - x0, y1 - y0), u = [(y0 - y1) / d * r, (x1 - x0) / d * r], at = (t, s) => [x0 + (x1 - x0) * t + u[0] * s, y0 + (y1 - y0) * t + u[1] * s]; for (let i = 0; i < n; i++) l.line([at(i / n, i % 2 ? 1 : -1), at((i + 1) / n, i % 2 ? -1 : 1)], c[1]); l.line([at(0, -1), at(1, -1)], c[0]).line([at(0, 1), at(1, 1)], c[1]); }, ink);
  p.line([[146, 66], [176, 114]], ink, 3).line([[146, 66], [176, 114]], frost).line([[142, 68], [118, 114]], ink, 3).line([[142, 68], [118, 114]], frost);
  mast(150, 56, 252, 60, 2, 17, [white, sky[4]]);
  part(p, (l) => l.rect(248, 56, 7, 8, sky[4]).rect(248, 56, 7, 2, white), ink);
  mast(152, 62, 194, 80, 2, 7, [white, sky[4]]);
  part(p, (l) => l.rect(188, 72, 13, 12, blue[4]).rect(188, 72, 13, 2, sky[5]).rect(198, 74, 3, 10, blue[2]).rect(200, 74, 8, 5, white).rect(200, 77, 8, 2, sky[4]).rect(207, 74, 2, 5, ink).rect(200, 81, 6, 3, sky[5]).rect(191, 77, 4, 4, gold[4]), ink);
  mast(134, 68, 96, 82, 2, 6, [white, sky[4]]);
  for (let i = 0; i < 3; i++) part(p, (l) => { const x = 91 - i * 10, y = 83 + i * 4; l.rect(x - 4, y - 5, 9, 9, blue[4]).rect(x - 4, y - 5, 9, 2, sky[5]).rect(x - 2, y - 5, 1, 9, blue[2]).rect(x + 1, y - 5, 1, 9, blue[2]).rect(x + 4, y - 5, 1, 9, blue[2]); }, ink);
  // The body: ten sides, some with shutters, and one with a golden record.
  part(p, (l) => l.poly([[120, 58], [136, 44], [152, 42], [163, 52], [160, 68], [147, 78], [130, 76]], blue[4]).poly([[152, 42], [163, 52], [160, 68], [147, 78], [150, 58]], blue[2]).poly([[130, 76], [147, 78], [150, 58], [133, 60]], blue[3]).line([[150, 58], [147, 78]], blue[5]).line([[151, 58], [163, 53]], blue[5]), ink);
  for (let k = 0; k < 4; k++) p.line([[153 + k * 0.2, 62 + k * 3], [159 - k * 0.6, 59 + k * 3]], sky[5]);
  part(p, (l) => l.oval(140, 69, 5, 5, gold[4]).ring(140, 69, 3, 3, gold[2]).dot(140, 69, ink).line([[137, 66], [138, 65]], gold[6]), ink);
  // The dish, looking back at the far away sun, and the horn that hangs in front of it.
  const dx = 122, dy = 46, turn = -PI / 4;
  part(p, (l) => l.oval(dx + 3, dy + 3, 31, 21, sky[3], turn).oval(dx, dy, 31, 20, white, turn), ink);
  p.oval(dx, dy, 28, 17.4, frost, turn).oval(dx + 2, dy + 2, 25, 14, (x, y) => (x - dx + y - dy > 10 ? white : x - dx + y - dy > 0 ? frost : sky[5]), turn).oval(dx + 2.4, dy + 2.4, 7, 4, sky[4], turn).oval(dx + 2.4, dy + 2.4, 3.4, 2, blue[3], turn);
  for (const [x, y] of [[143, 25], [101, 67], [108, 33]]) p.line([[x, y], [104, 27]], ink, 1);
  p.line([[124, 48], [106, 29]], blue[3], 1);
  part(p, (l) => l.oval(104, 27, 6, 3.6, sky[4], turn).oval(103, 26, 5, 2.6, white, turn), ink);
  // It is still calling home.
  for (const [r, c] of [[14, sky[5]], [22, sky[4]], [30, sky[3]], [38, blue[5]]]) p.line(Array.from({ length: 13 }, (_, i) => { const a = PI + 0.72 - 0.42 + (i / 12) * 0.84; return [102 + r * cos(a), 27 + r * 0.9 * sin(a)]; }).map(([x, y]) => [x, y]), c);
  return p;
};
