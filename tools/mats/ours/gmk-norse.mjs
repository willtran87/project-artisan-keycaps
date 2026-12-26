// Our own: the serpent that lies round the whole world has come up to look at a boat.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A longship in a night fjord, and a huge sea serpent looking over the stern while the crew look ahead.';

const sea = shades('#2c4a50'), haze = shades('#48656a'), ink = '#081519', deep = '#0e1e23', night = '#14272d', snow = '#b9cdca', frost = '#8aa5a6', mint = shades('#5f9a8c'), skin = shades('#477a70'), belly = '#a9bfa2', lamp = '#f0c070', wood = shades('#75533e'), sail = shades('#8c4038'), cloth = '#d3cdb8';

export default (w, h) => {
  const p = new Pic(w, h, bands([deep, night, '#1a3239', '#213e45', sea[4]], (x, y) => y / 66, { soft: 0.5 }));
  stars(p, 110, [haze[4], snow, haze[3]], 5, (x, y) => y < 50);
  // Northern lights: folded curtains, brightest along the hem.
  for (const [y0, a, l, s, c] of [[30, 6, 17, 0, ['#1f4a4c', '#2b625d', mint[4]]], [20, 5, 23, 2, ['#1c4146', '#265651', mint[3]]]]) for (let x = 60; x < 214; x++) { const y = y0 + a * Math.sin(x / l + s) + 3 * Math.sin(x / 7 + s) - (x - 137) * 0.05, long = 17 + 5 * Math.sin(x / 5.3 + s) + 4 * Math.sin(x / 2.1), edge = Math.min(1, (x - 58) / 14, (215 - x) / 14); for (let j = 0; j < long * edge; j++) p.dot(x, y - j, j < 1.5 ? c[2] : j < 6 ? c[1] : j < 12 || (x + Math.round(y - j)) % 2 ? c[0] : null); }

  // The walls of the fjord, with snow lying on the ledges.
  const wall = (pts, c, seed) => { const l = part(p, (q) => q.poly(pts, c[1]), null); l.each((v, x, y) => { const f = Math.floor(x / 5 + 3 * Math.sin(y / 13 + seed)), k = hash(f, seed, 3, 3); return k < 0.33 ? c[0] : k > 0.76 ? c[2] : v; }); p.put(l); for (let i = 0; i < 40; i++) { const x = Math.floor(hash(i, 1, seed, 8) * w), y = Math.floor(hash(i, 2, seed, 8) * 60), n = 3 + Math.floor(hash(i, 3, seed, 8) * 7); for (let k = 0; k < n; k++) if (l.has(x + k, y) && l.has(x + k, y - 2)) p.dot(x + k, y + (k >> 1), c[3]); } for (let x = 0; x < w; x++) for (let y = 0; y < 66; y++) if (l.has(x, y)) { const n = 2 + Math.floor(hash(x >> 1, seed, 9, 1) * 5); for (let k = 0; k < n; k++) if (l.has(x, y + k)) p.dot(x, y + k, c[4]); break; } };
  wall([[62, 68], [70, 54], [82, 48], [94, 38], [104, 46], [114, 44], [128, 56], [138, 68]], ['#213e45', '#294a51', '#305359', haze[3], haze[4]], 2);
  wall([[134, 68], [146, 55], [160, 50], [170, 40], [182, 47], [194, 42], [214, 68]], ['#213e45', '#294a51', '#305359', haze[3], haze[4]], 5);
  wall([[-2, 68], [-2, 2], [10, 6], [20, 16], [34, 20], [42, 32], [54, 38], [60, 52], [72, 58], [80, 68]], [deep, night, '#1a3239', haze[4], frost], 7);
  wall([[262, 68], [262, -2], [248, 4], [240, 14], [228, 18], [222, 32], [210, 38], [204, 50], [192, 58], [186, 68]], [deep, night, '#1a3239', haze[4], frost], 9);
  // A waterfall, and one farm with somebody at home.
  p.rect(237, 24, 3, 42, frost).rect(238, 26, 1, 40, snow); for (let x = 230; x < 248; x += 2) p.rect(x, 65 - (x % 3), 1, 2, snow);
  p.rect(208, 60, 9, 5, ink).poly([[206, 60], [212, 55], [219, 60]], mint[1]).rect(211, 61, 2, 2, lamp).curve([[214, 55], [216, 51], [214, 47], [217, 43]], haze[4]);

  // The water, and what the sky leaves on it.
  p.rect(0, 67, w, h, bands(['#294a51', '#213e45', '#1a3239', night, deep], (x, y) => (y - 67) / 48, { soft: 0.6 })).rect(0, 67, w, 1, haze[4]);
  for (let i = 0; i < 80; i++) { const y = 69 + Math.floor(hash(i, 1, 4, 6) * 44), x = Math.floor(hash(i, 2, 4, 6) * w), n = 4 + Math.floor((y - 60) * 0.22 * hash(i, 3, 4, 6)); p.rect(x, y, n, 1, Math.abs(x - 134) < 62 && i % 2 ? mint[2] : i % 3 ? sea[4] : haze[3]); }

  // The serpent, wherever it comes out of the water.
  const coil = (pts, wide, foot, c = skin) => {
    const l = p.layer(), at = smooth(pts, false, 12), n = at.length;
    const side = (i, d) => { const [a, b] = at[Math.min(n - 1, i + 1)], [u, v] = at[Math.max(0, i - 1)], k = Math.hypot(a - u, b - v) || 1; return [at[i][0] + ((b - v) / k) * d, at[i][1] - ((a - u) / k) * d]; }, r = (i) => { const t = (i / (n - 1)) * (wide.length - 1), j = Math.min(wide.length - 2, Math.floor(t)); return (wide[j] + (wide[j + 1] - wide[j]) * (t - j)) / 2; };
    for (let i = 3; i < n - 3; i += 7) l.poly([side(i - 3, r(i) - 1), side(i - 2, r(i) + 5), side(i + 3, r(i) - 1)], c[2]);
    for (let i = 0; i < n; i++) l.oval(at[i][0], at[i][1], r(i), r(i), c[3]); l.outline(ink);
    for (let i = 0; i < n; i++) { const R = r(i); l.line([side(i, -R + 0.6), side(i, -R * 0.45)], i % 4 < 1 ? mint[2] : belly); l.line([side(i, R * 0.62), side(i, R - 0.5)], c[4]); if (i % 5 === 0) for (const k of [0.3, -0.1]) l.dots([side(i + (k > 0 ? 0 : 2 < n - i ? 2 : 0), R * k)], c[5]); }
    l.outline(ink, { inside: false }); p.put(l, 0, 0, { only: (x, y) => y < foot(x) });
  };
  const line = (y) => (x) => y + Math.sin(x / 3);
  coil([[196, 104], [200, 80], [214, 68], [229, 76], [234, 104]], [15, 17, 17, 16, 15], line(88));
  coil([[238, 106], [243, 88], [252, 81], [262, 88], [268, 104]], [11, 12, 12, 12, 11], line(94));
  for (const [a, b, y] of [[186, 244, 88], [230, 262, 94]]) for (let x = a; x < b; x++) { const v = Math.round(y + Math.sin(x / 3)); p.dot(x, v, x % 5 ? frost : snow).dot(x, v + 1, haze[4]).dot(x, v + 3, x % 3 ? sea[4] : null); }

  // The ship. Mast and sail first.
  part(p, (l) => l.line([[130, 14], [130, 82]], wood[3], 3).line([[92, 20], [168, 20]], wood[4], 3), ink);
  const canvas = part(p, (l) => l.poly([...smooth([[94, 22], [98, 40], [96, 62]]), ...smooth([[96, 62], [130, 66], [162, 61]]), ...smooth([[162, 61], [172, 42], [166, 22]])], cloth), ink);
  canvas.each((c, x, y) => { if (c === ink) return c; const bend = 4 * Math.sin(((y - 22) / 40) * Math.PI), k = Math.floor((x - 94 - bend) / 9), low = y > 56; return k % 2 ? (low ? haze[1] : x < 104 + bend ? haze[4] : haze[3]) : low || x > 158 ? frost : cloth; }); p.put(canvas);
  p.line([[130, 14], [72, 78]], ink).line([[130, 14], [186, 72]], ink).line([[96, 62], [88, 82]], ink).line([[162, 61], [172, 80]], ink);
  part(p, (l) => l.poly([[131, 8], [146, 10], [140, 13], [131, 13]], sail[4]).rect(129, 7, 2, 8, wood[4]), ink);

  // The crew, every one of them looking the wrong way.
  for (const [i, x] of [92, 104, 116, 142, 154, 166].entries()) part(p, (l) => l.blob([[x - 5, 90], [x - 5, 80], [x, 76], [x + 5, 80], [x + 5, 90]], [haze[4], sail[3], mint[3], haze[3], mint[3], sail[3]][i]).oval(x + 1, 73, 3.4, 4, '#d6a988').blob([[x - 3, 74], [x - 3, 69], [x + 1, 67], [x + 5, 70], [x + 1, 71], [x - 1, 77]], i % 3 === 1 ? '#b8864a' : i % 3 ? frost : wood[2]), ink).dot(x + 3, 73, ink) && p.dot(x + 3, 73, ink);
  part(p, (l) => l.blob([[72, 88], [72, 72], [77, 66], [83, 70], [84, 88]], mint[4]).oval(79, 62, 3.6, 4.4, '#d6a988').blob([[74, 64], [75, 57], [80, 55], [84, 58], [79, 60], [77, 68]], '#b8864a').poly([[80, 65], [84, 64], [82, 71]], '#b8864a').line([[80, 72], [74, 78], [66, 78]], mint[4], 3), ink); p.dot(81, 61, ink);

  // The hull: planks that overlap, shields along the rail, and a carved head on the prow.
  p.oval(130, 107, 64, 3, ink);
  const top = smooth([[52, 58], [58, 72], [72, 82], [100, 87], [134, 88], [164, 86], [184, 78], [196, 60], [200, 44]]), hull = part(p, (l) => l.poly([...top, ...smooth([[204, 46], [201, 66], [190, 88], [172, 102], [134, 106], [92, 104], [68, 94], [54, 78], [48, 58]])], wood[3]), ink);
  hull.each((c, x, y) => { if (c === ink) return c; const t = top.reduce((b, q) => (Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b))[1], d = y - t; return x < 56 || x > 194 ? (x > 196 ? wood[2] : wood[4]) : d < 2 ? wood[5] : d % 4 === 3 ? wood[1] : d > 12 ? wood[2] : c; }); p.put(hull);
  part(p, (l) => l.line(smooth([[202, 48], [203, 38], [198, 30], [202, 23], [210, 22]]), wood[4], [5, 5, 5, 6, 5]).poly([[204, 18], [214, 20], [221, 25], [212, 26], [218, 30], [208, 30], [202, 26]], wood[4]).poly([[204, 20], [198, 14], [207, 17]], wood[4]).line([[200, 34], [195, 33]], wood[4], 2).line([[199, 28], [194, 26]], wood[4], 2), ink); p.rect(208, 21, 2, 2, lamp).dot(209, 21, ink).line([[213, 27], [218, 26]], cloth).curve([[202, 45], [201, 38], [197, 31]], wood[6]);
  part(p, (l) => l.line(smooth([[50, 60], [47, 50], [51, 42], [58, 41], [59, 47], [55, 48]]), wood[4], [4, 4, 4, 3, 2]), ink); p.curve([[49, 58], [46, 50], [50, 43]], wood[6]);
  for (let i = 0; i < 9; i++) { const x = 82 + i * 12, y = Math.round(top.reduce((b, q) => (Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b))[1]) + 3, c = [sail[4], cloth, mint[3], '#c79a4f'][i % 4], d = [cloth, sail[4], cloth, wood[1]][i % 4]; part(p, (l) => l.oval(x, y, 5, 5, c).each((v, a, b) => { const q = Math.hypot(a - x, b - y); return i % 2 ? (q > 2.4 && q < 3.8 ? d : v) : (a - x) * (b - y) > 0 ? d : v; }).oval(x, y, 1.5, 1.5, snow), ink); }
  part(p, (l) => l.line([[68, 76], [60, 112]], wood[4], 3).poly([[58, 94], [66, 96], [62, 113], [54, 111]], wood[4]), ink);
  part(p, (l) => l.rect(186, 62, 6, 8, lamp).rect(187, 60, 4, 2, wood[1]).rect(186, 70, 6, 2, wood[1]), ink); p.rect(188, 64, 2, 4, '#fff3d0');
  // Foam along the side and at the bow.
  for (let x = 46; x < 206; x++) { const y = Math.round(104 + 1.4 * Math.sin(x / 4) - (x > 186 ? (x - 186) * 0.35 : 0) - (x < 60 ? (60 - x) * 0.4 : 0)); p.dot(x, y, snow).dot(x, y + 1, frost).dot(x, y + 2, x % 3 ? haze[4] : null); for (let j = y + 3; j < y + 7; j++) if (hull.has(x, j)) p.dot(x, j, night); }

  // Its neck and head, over the stern. It means well.
  coil([[14, 118], [6, 92], [4, 66], [8, 44], [18, 30], [32, 25]], [22, 22, 20, 18, 16, 15], line(106));
  part(p, (l) => { l.poly([[16, 20], [6, 8], [24, 14]], skin[2]).poly([[24, 17], [20, 2], [32, 14]], skin[2]).blob([[16, 30], [18, 18], [28, 12], [40, 14], [48, 20], [60, 24], [64, 30], [60, 36], [46, 39], [32, 40], [20, 38]], skin[3]); }, ink);
  p.blob([[20, 20], [28, 14], [39, 16], [46, 21], [36, 20], [26, 22]], skin[5]).curve([[62, 32], [52, 34], [42, 34], [36, 31]], ink).blob([[24, 36], [38, 36], [56, 36], [46, 39], [32, 39]], belly).dot(59, 27, ink).dot(56, 26, ink);
  p.oval(38, 23, 5, 5, ink).oval(38, 23, 4, 4, lamp).rect(39, 20, 2, 6, ink).rect(36, 20, 2, 2, '#fff3d0').curve([[32, 18], [37, 16], [43, 18]], ink);
  p.curve([[60, 34], [68, 38], [70, 46], [76, 48]], skin[5]).curve([[54, 37], [58, 44], [56, 50]], skin[5]);
  for (let x = 0; x < 34; x++) { const v = Math.round(106 + Math.sin(x / 3)); p.dot(x, v, x % 5 ? frost : snow).dot(x, v + 1, haze[4]); }
  return p;
};
