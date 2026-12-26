// Our own: the same launch from the beach, where most people see one.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { glints, part, stars } from '../bits.mjs';

export const shows = 'A rocket curving over the sea at night, watched from a car roof on the beach and ignored by a pelican.';

const ink = '#0b0c1a', navy = ['#111224', '#17182c', '#1c2140', '#213058', '#274674', '#2f5f92'], cream = '#f2ede7', orange = '#d9741f', gold = '#d99a1e', pale = '#ffd98a', blue = shades('#2f7fb8'), sand = shades('#8a6f63'), smoke = ['#4a4560', '#776a7c', '#b09a94', '#dccbb9', cream];

/** The way it went, from the pad to where it is now. */
const way = smooth([[212, 73], [212, 62], [206, 49], [189, 39], [158, 33], [124, 29], [98, 26], [78, 23]], false, 14);
/** Somebody sitting with their back to us. `lit` is the side the light comes from. */
const sitter = (p, x, y, coat, hair, n = 8) => part(p, (l) => l.blob([[x - n * 0.5, y], [x - n * 0.55, y - n * 0.8], [x - 1, y - n - 1], [x + 1, y - n - 1], [x + n * 0.55, y - n * 0.8], [x + n * 0.5, y]], coat[3]).each((c, u) => (u > x + n * 0.24 ? coat[5] : u < x - n * 0.2 ? coat[2] : c)).oval(x, y - n - 4, 3, 3, hair[3]).rect(x + 2, y - n - 5, 1, 3, pale), ink);

export default (w, h) => {
  const glow = (x, y) => Math.max(0, 1 - Math.hypot((x - 212) * 0.6, y - 74) / 46);
  const p = new Pic(w, h, bands([...navy.slice(0, 5), '#4d5478', '#8f6a68', '#c98a52'], (x, y) => 0.05 + (y / 74) * 0.5 + glow(x, y) ** 1.6 * 0.5, { soft: 0.6 }));
  stars(p, 100, ['#a9b8d8', cream, '#5c7bab'], 21, (x, y) => y < 60 && glow(x, y) < 0.15);

  // Smoke: old and wide at the pad, thin and bright behind the rocket.
  const trail = p.layer(), n = way.length;
  for (const [k, dx, dy, c] of [[1, 0, 0, 0], [0.86, -0.1, -0.12, 1], [0.66, -0.16, -0.24, 2], [0.4, -0.2, -0.36, 3]]) way.forEach(([x, y], i) => { const t = i / n, r = 1.4 + 7.4 * (1 - t) ** 1.2 * (0.7 + 0.6 * hash(Math.floor(i / 3), 2, 3, 1)) + (i % 6 < 3 ? 0.8 : 0); if (i % 2 === 0 || r < 3) trail.oval(x + r * dx * 2, y + r * dy * 2, r * k, r * k, smoke[Math.min(4, c + (t > 0.78 - k * 0.45 ? 1 : 0))]); });
  p.put(trail.outline(navy[2]));
  for (const [i, c, r] of [[0, orange, 5], [2, gold, 5], [5, pale, 3.4]]) p.oval(way[i][0], way[i][1], r + 2, r, c);
  // Far away: the pad, its tower, and the low coast.
  p.rect(150, 72, 110, 3, navy[0]).rect(170, 71, 24, 1, navy[0]).rect(228, 70, 32, 2, navy[0]).rect(221, 52, 3, 20, navy[0]).rect(219, 52, 7, 1, navy[0]).rect(217, 58, 4, 1, navy[0]).rect(217, 64, 4, 1, navy[0]).rect(236, 64, 9, 7, navy[0]).rect(238, 66, 1, 1, pale).rect(242, 66, 1, 1, pale).dot(222, 51, orange);

  // The sea, with the fire in it.
  p.rect(0, 75, w, h, bands([navy[4], navy[3], navy[4], blue[2]], (x, y) => (y - 75) / 20, { soft: 0.6 }));
  glints(p, 76, 92, [blue[3], navy[5], blue[4]], 6, { n: 90 });
  for (let y = 75; y < 93; y++) { const r = 3 + (y - 75) * 0.9 + 3 * hash(y, 2, 2, 2), x = 212 + 3 * Math.sin(y * 1.7); p.rect(x - r, y, r * 2, 1, y % 3 ? gold : orange); if (y % 2) p.rect(x - r * 0.5, y, r, 1, pale); if (y % 3 === 0) p.rect(x - r - 9, y, 5, 1, orange).rect(x + r + 4, y, 6, 1, orange); }
  for (let y = 78; y < 92; y += 3) p.rect(56 + 5 * Math.sin(y), y, 12 + (y % 5), 1, y % 2 ? pale : gold);

  // The beach.
  const edge = (x) => 92 + 2.4 * Math.sin(x / 19) + 1.2 * Math.sin(x / 7 + 1);
  for (let x = 0; x < w; x++) { const y = Math.round(edge(x)); p.rect(x, y, 1, 2, cream).rect(x, y + 2, 1, 2, sand[2]).rect(x, y + 4, 1, h, (u, v) => bands([sand[4], sand[3], sand[3], sand[2]], (a, b) => (b - 95) / 21 + (130 - a) / 900, { soft: 0.6 })(u, v)); }
  for (let i = 0; i < 44; i++) { const x = hash(i, 1, 8, 1) * w, y = 100 + hash(i, 2, 8, 1) * 14; p.rect(x, y, 3, 1, sand[1]).rect(x + 3, y - 1, 1, 1, sand[5]); }

  // The rocket itself, nose to the left. (u, v) runs along it and across it.
  const a = Math.PI + 0.12, R = (u, v) => [54 + u * Math.cos(a) - v * Math.sin(a), 19 + u * Math.sin(a) + v * Math.cos(a)], shape = (l, pts, c) => l.poly(pts.map(([u, v]) => R(u, v)), c);
  for (const [long, r, c] of [[34, 6.5, orange], [27, 5, gold], [19, 3.6, pale], [11, 2.4, '#ffffff']]) p.blob([R(-10, r * 0.7), R(-15, r), R(-10 - long * 0.6, r * 0.6), R(-10 - long, 0), R(-10 - long * 0.6, -r * 0.6), R(-15, -r), R(-10, -r * 0.7)], c);
  part(p, (l) => {
    shape(l, [[-9, 3], [-2, 4], [-9, 11], [-14, 11]], orange); shape(l, [[-9, -3], [-2, -4], [-9, -11], [-14, -11]], shades(orange)[2]);
    shape(l, [[-12, 3], [-12, -3], [-8, -4], [-8, 4]], '#776a7c');
    l.poly(smooth([R(-9, 4.5), R(0, 5.6), R(12, 5), R(21, 2.4), R(26, 0), R(21, -2.4), R(12, -5), R(0, -5.6), R(-9, -4.5)], true), (x, y) => { const v = -(x - 54) * Math.sin(a) + (y - 19) * Math.cos(a); return v > 1.6 ? cream : v > -2 ? '#dccbb9' : '#a08d92'; });
    l.each((c, x, y) => { const u = (x - 54) * Math.cos(a) + (y - 19) * Math.sin(a); return u > 16 ? (c === cream ? gold : c === '#dccbb9' ? orange : shades(orange)[2]) : u > -6 && u < -3 ? (c === '#a08d92' ? blue[2] : blue[4]) : c; });
  }, ink);
  part(p, (l) => l.oval(...R(9, 0.6), 2, 2, blue[5]).dot(...R(10, 1.6), '#ffffff'), ink);

  // The car: long, blue, and with wood on its side.
  p.oval(52, 109, 46, 3, sand[1]);
  part(p, (l) => {
    l.blob([[12, 92], [16, 80], [24, 78], [62, 78], [69, 81], [76, 90], [92, 92], [96, 97], [95, 106], [10, 106]], blue[3]);
    l.each((c, x, y) => (y < 81 ? blue[5] : y > 103 ? blue[1] : y === 92 ? blue[5] : c)).poly([[14, 94], [74, 94], [72, 102], [14, 102]], sand[4]).rect(14, 98, 60, 1, sand[3]).rect(13, 93, 62, 1, sand[6]).rect(13, 102, 60, 1, sand[6]);
    l.poly([[17, 91], [20, 83], [32, 83], [32, 91]], navy[1]).rect(35, 83, 14, 8, navy[1]).poly([[52, 83], [62, 83], [69, 91], [52, 91]], navy[1]);
    l.line([[26, 90], [30, 84]], blue[4]).line([[43, 90], [47, 84]], blue[4]).line([[62, 90], [59, 84]], gold).line([[64, 90], [61, 84]], gold);
    l.rect(50, 83, 1, 21, blue[1]).rect(33, 83, 1, 21, blue[1]).rect(46, 95, 3, 1, cream).rect(93, 94, 3, 4, pale).rect(8, 102, 6, 2, '#b09a94').rect(92, 102, 6, 2, '#dccbb9').rect(11, 94, 2, 4, '#b5432c');
  }, ink);
  for (const x of [26, 80]) part(p, (l) => l.oval(x, 105, 6, 6, '#1c1d30').oval(x, 105, 3, 3, '#b09a94').oval(x, 105, 1, 1, '#4a4560'), ink);
  // Three on the roof, and the dog.
  const coat = { red: shades('#b5552e'), teal: shades('#38647e'), sun: [0, 0, '#a8741c', gold, gold, '#e8bd55'] }, hair = shades('#3b2b3a');
  part(p, (l) => l.rect(18, 75, 48, 3, sand[5]).rect(18, 77, 48, 1, sand[2]), ink);
  sitter(p, 27, 76, coat.red, hair, 9); sitter(p, 39, 76, coat.sun, shades(orange), 9); sitter(p, 50, 76, coat.teal, hair, 6);
  part(p, (l) => l.line([[41, 67], [47, 59]], coat.sun[5], 2), ink);
  part(p, (l) => l.blob([[57, 76], [58, 69], [61, 66], [64, 70], [65, 76]], sand[5]).oval(60, 64, 3, 2.6, sand[5]).rect(62, 63, 2, 4, sand[2]).rect(56, 64, 2, 2, sand[4]), ink);

  // Two in chairs, and a small one with a rocket of her own.
  for (const [x, c, k] of [[132, coat.teal, sand], [150, coat.red, blue]]) { sitter(p, x, 97, c, k === sand ? [0, 0, 0, smoke[1]] : hair, 8); part(p, (l) => l.line([[x - 5, 109], [x + 5, 100]], sand[1]).line([[x + 5, 109], [x - 5, 100]], sand[1]).rect(x - 5, 91, 11, 10, k === sand ? shades(gold)[3] : blue[3]).rect(x - 5, 94, 11, 2, cream).rect(x - 5, 98, 11, 1, cream), ink); }
  part(p, (l) => l.poly([[112, 96], [117, 96], [119, 105], [110, 105]], shades(gold)[4]).rect(111, 105, 2, 5, hair[3]).rect(116, 105, 2, 5, hair[3]).oval(114, 91, 3, 3, hair[3]).rect(116, 90, 2, 3, sand[6]).line([[111, 97], [106, 90]], sand[6], 2), ink);
  part(p, (l) => l.poly([[101, 88], [104, 81], [107, 88]], cream).rect(102, 88, 5, 2, orange).poly([[103, 82], [104, 80], [106, 82]], orange), ink);

  // The pelican on its post. It has seen hundreds.
  part(p, (l) => l.rect(229, 92, 9, 24, sand[2]).rect(229, 92, 3, 24, sand[3]).rect(229, 92, 9, 2, sand[5]).rect(234, 97, 1, 14, sand[1]), ink);
  part(p, (l) => l.rect(231, 86, 2, 6, orange).rect(235, 86, 2, 6, orange).rect(231, 91, 4, 1, orange).rect(235, 91, 4, 1, orange).blob([[216, 88], [221, 78], [230, 73], [240, 75], [243, 81], [238, 87], [228, 89]], smoke[3]).each((c, x, y) => (y > 84 ? smoke[1] : c)).blob([[214, 89], [220, 79], [230, 77], [237, 80], [231, 86], [222, 88]], smoke[2]), ink);
  p.line([[219, 86], [229, 82]], smoke[0]).line([[222, 88], [232, 84]], smoke[0]);
  part(p, (l) => l.curve([[238, 78], [243, 73], [240, 66], [236, 62], [238, 56]], cream, [6, 5, 4, 4]).oval(240, 56, 4, 3.4, cream).blob([[243, 57], [256, 65], [252, 68], [246, 66], [242, 61]], gold).line([[243, 55], [257, 64]], orange, 2), ink);
  p.rect(241, 55, 1, 2, ink).rect(238, 53, 3, 1, pale);
  return p;
};
