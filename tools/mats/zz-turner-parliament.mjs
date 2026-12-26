// After Turner's The Burning of the Houses of Lords and Commons.
import { Pic, bands } from './kit.mjs';

const fire = ['#5a1f2a', '#8f2f26', '#c9481f', '#ea7a22', '#f8ad32', '#ffd95e', '#fff4c0'], sky = ['#4a646a', '#64807e', '#86a093', '#b3bd9c', '#e0d8a8'], dusk = ['#5d6468', '#7b7674', '#97857a', '#b39880'], river = ['#2f454d', '#435c62', '#5f7a78', '#8aa094'], dark = ['#1c1826', '#322a34', '#4d3a3a', '#71492f'];
const { abs, round } = Math;

/** Lay a shape down with a thin dithered seam round it, so flat colours run into each other. */
const seam = (p, l, c) => { l.outline((x, y) => ((x + y) & 1 ? c : null)); p.put(l); };
/** A tongue of flame or smoke: fat at its root and drawn out to a tip. */
const tongue = (l, points, c, wide) => l.curve(points, c, [wide, wide * 0.95, wide * 0.6, 1]);

/** People seen from behind with the fire on their right side: h hat or hair, c coat, d its shade, f lit face, L lit edge. */
const folk = [`
..hhhh...
..hhhh...
..hhhh...
.hhhhhh..
..hhhf...
..hhhf...
...hf....
.dccccL..
dcccccLL.
dccccccL.
dccccccL.
dccccccL.
dccccccL.
dccccccL.
dccccccL.`, `
...hhh...
..hhhhf..
..hhhff..
..hhhff..
...hf....
.dccccL..
dcccccLL.
dccccccL.
dccccccL.
dccccccL.
dccccccL.
dccccccL.
dccccccL.`, `
.........
..HHHH...
.HHHHHf..
.HHHHff..
..HHHf...
..dccL...
.dccccL..
dcccccL..
dccccccL.
dccccccL.
dccccccL.
dcccccccL
dcccccccL`];

export default (w, h) => {
  // The sky: pale and grey-green on the left, a warm dusk on the right.
  const p = new Pic(w, h, bands([dusk[0], dusk[1], dusk[2], dusk[3]], (x, y) => 0.06 + y / 72 - abs(x - 150) / 420, { soft: 0.3 }));
  const left = p.layer(); left.poly([[-1, -1], [118, -1], [134, 70], [-1, 70]], bands([sky[4], sky[3], sky[2], sky[3], sky[4]], (x, y) => (y + x * 0.24) / 84, { soft: 0.4 })); p.put(left);
  // Grey smoke on the left in long slanting banks, and thin cloud on the right.
  for (const [c, list] of [[sky[1], [[[2, 22], [18, 26], [38, 38], [62, 48], [84, 52], [70, 40], [50, 30], [34, 20], [14, 16]], [[40, 4], [54, 8], [72, 20], [84, 24], [74, 12], [58, 3]], [[0, 52], [18, 54], [36, 62], [16, 62], [0, 60]]]], [sky[0], [[[12, 24], [28, 30], [46, 41], [60, 45], [48, 34], [32, 25]]]]]) for (const b of list) { const l = p.layer(); l.blob(b, c); seam(p, l, c); }
  for (const [x, y, a, b, c] of [[196, 7, 38, 2, 1], [222, 15, 22, 2, 1], [176, 16, 18, 1, 1], [212, 30, 26, 2, 0], [184, 37, 20, 1, 1], [222, 43, 20, 2, 1], [196, 52, 22, 1, 3]]) p.oval(x, y, a, b, dusk[c]);

  // The fire. Each colour is a set of tongues that lean the same way, up and to the left with the wind.
  const blaze = (c, list, wide) => { const l = p.layer(); for (const [points, k = 1] of list) tongue(l, points, c, wide * k); seam(p, l, c); };
  blaze(fire[0], [[[[128, 64], [142, 40], [138, 16], [118, -8]]], [[[126, 62], [128, 30], [112, 8], [84, -6]], 1.2], [[[140, 62], [148, 40], [146, 18], [134, -6]], 0.8]], 30);
  blaze(fire[1], [[[[126, 62], [126, 36], [104, 14], [66, -2]], 1.1], [[[134, 62], [142, 40], [138, 20], [124, 2]], 0.9], [[[112, 58], [92, 34], [70, 18], [44, 8]], 0.8]], 26);
  blaze(fire[2], [[[[124, 62], [118, 36], [94, 16], [58, 2]]], [[[112, 62], [90, 38], [70, 26], [46, 18]], 0.7], [[[134, 62], [140, 46], [134, 28], [122, 14]], 0.7], [[[120, 60], [126, 36], [112, 18], [92, 4]], 0.5]], 22);
  blaze(fire[3], [[[[120, 62], [108, 38], [88, 24], [62, 14]]], [[[106, 62], [88, 44], [72, 36], [54, 32]], 0.7], [[[130, 62], [132, 46], [124, 32], [110, 20]], 0.7]], 18);
  blaze(fire[4], [[[[116, 62], [104, 44], [90, 34], [70, 26]]], [[[104, 64], [90, 52], [78, 46], [64, 44]], 0.8], [[[126, 62], [126, 50], [118, 38], [106, 30]], 0.8]], 14);
  blaze(fire[5], [[[[114, 64], [104, 50], [92, 42], [78, 36]]], [[[102, 66], [92, 58], [84, 54], [72, 53]], 0.8], [[[122, 64], [122, 54], [116, 46], [107, 40]], 0.8]], 11);
  blaze(fire[6], [[[[112, 66], [105, 56], [97, 50], [88, 46]]], [[[120, 66], [119, 58], [114, 52], [109, 48]], 0.7]], 8);
  // Sparks thrown up into the smoke.
  for (const [x, y] of [[60, 20], [68, 9], [80, 14], [92, 8], [104, 12], [116, 9], [126, 18], [138, 24], [142, 36], [50, 25], [44, 12], [98, 3], [130, 6], [146, 28]]) p.rect(x, y, 2, 1, fire[5]);

  // What stands on the bank: roofless walls with fire in their windows, and the Abbey's two towers in the glow.
  const abbey = p.layer();
  for (const x of [158, 166]) abbey.rect(x, 42, 6, 24, dusk[3]).rect(x, 42, 2, 24, fire[6]).rect(x, 40, 1, 3, dusk[3]).rect(x + 5, 40, 1, 3, dusk[3]).rect(x + 3, 47, 1, 5, dusk[1]).rect(x + 3, 55, 1, 5, dusk[1]);
  abbey.poly([[172, 56], [190, 54], [192, 66], [172, 66]], dusk[2]); p.put(abbey.outline(dusk[0]));
  const walls = p.layer();
  walls.poly([[82, 68], [82, 60], [88, 60], [91, 54], [94, 60], [100, 60], [100, 56], [104, 56], [104, 61], [110, 61], [115, 53], [120, 61], [126, 61], [126, 50], [128, 47], [130, 50], [130, 59], [138, 59], [138, 55], [142, 55], [142, 62], [152, 62], [152, 68]], fire[0]);
  for (const x of [85, 90, 95, 101, 107, 112, 117, 122, 133, 140, 146]) walls.rect(x, 63, 2, 4, x > 130 ? fire[4] : fire[6]);
  walls.rect(114, 57, 2, 3, fire[6]).rect(127, 53, 2, 4, fire[5]); p.put(walls.outline(dark[0]));
  p.blob([[-4, 58], [6, 55], [14, 60], [24, 58], [36, 64], [60, 66], [84, 66], [84, 72], [-4, 72]], sky[0]); p.poly([[190, 66], [204, 62], [218, 64], [232, 60], [232, 72], [150, 72], [160, 66]], dusk[0]);

  // The river: bands of dull green, then the blaze upside down in it, broken by the ripples.
  p.rect(0, 70, w, h - 70, bands([river[2], river[1], river[1], river[0]], (x, y) => (y - 72) / 44, { soft: 0.5 }));
  const glow = p.layer();
  for (const [c, points] of [[fire[1], [[74, 70], [152, 70], [150, 86], [142, 100], [134, 116], [78, 116], [70, 92]]], [fire[2], [[80, 70], [146, 70], [142, 86], [134, 100], [128, 116], [84, 116], [77, 92]]], [fire[3], [[84, 70], [134, 70], [130, 86], [122, 100], [118, 116], [88, 116], [82, 92]]], [fire[4], [[88, 70], [126, 70], [122, 88], [116, 116], [92, 116], [87, 92]]], [fire[5], [[94, 70], [121, 70], [117, 90], [112, 116], [97, 116], [93, 92]]], [fire[6], [[101, 70], [115, 70], [112, 92], [109, 116], [102, 116], [100, 92]]]]) glow.blob(points, c);
  for (let y = 72; y < h; y++) { const o = [0, 0, 3, 3, -2, -2, 1, 1, -4, -4, 2, 2][y % 12]; for (let x = 0; x < w; x++) p.dot(x, y, glow.get(x + o, y)); }
  for (const [x, y, n, c] of [[64, 82, 14, 3], [60, 94, 16, 2], [66, 104, 12, 3], [144, 92, 10, 2], [138, 104, 14, 2], [90, 86, 10, 6], [116, 92, 9, 5], [88, 98, 10, 5], [114, 104, 8, 6], [94, 109, 9, 6], [126, 98, 10, 4], [82, 90, 8, 4]]) p.rect(x, y, n, 1, fire[c]).rect(x + 3, y + 1, n - 4, 1, fire[c]);
  // Light on the water at either side.
  for (const [x, y, n] of [[30, 90, 10], [32, 93, 8], [29, 96, 11], [31, 99, 9], [33, 102, 7], [30, 105, 10], [32, 108, 8]]) p.rect(x, y, n, 1, sky[4]);
  for (const [x, y, n] of [[160, 82, 16], [158, 88, 12], [164, 94, 14], [180, 90, 18], [204, 94, 14], [176, 101, 16], [212, 86, 12], [40, 92, 14], [46, 100, 12], [42, 108, 16], [196, 103, 16], [48, 80, 10]]) p.rect(x, y, n, 1, river[3]).rect(x + 4, y + 1, n - 3, 1, river[2]);

  // Westminster Bridge: arch after arch, the ones before the fire full of light.
  const bridge = p.layer();
  bridge.poly([[24, 70], [120, 67], [232, 70], [232, 83], [24, 80]], river[0]);
  const spans = [[34, 6], [49, 6], [64, 7], [80, 7], [97, 8], [115, 8], [134, 8], [154, 9], [175, 9], [197, 10], [220, 10]];
  for (const [x, r] of spans) { bridge.poly([[x - r, 84], [x - r, 78], [x - r * 0.8, 75], [x - r * 0.4, 73], [x + r * 0.4, 73], [x + r * 0.8, 75], [x + r, 78], [x + r, 84]], (u, v) => { const k = abs(x - 108); return k < 20 ? fire[v < 79 ? 6 : 5] : k < 34 ? fire[v < 79 ? 5 : 4] : k < 50 ? fire[v < 79 ? 4 : 3] : k < 70 ? dusk[3] : v < 79 ? dusk[2] : river[2]; }); }
  bridge.outline(dark[0]); p.put(bridge, 0, 0, { only: (x, y) => y < 82 });
  const lit = (x) => (abs(x - 108) < 46 ? fire[4] : abs(x - 108) < 80 ? fire[3] : dusk[3]);
  for (let x = 24; x < w; x++) p.dot(x, x < 120 ? 71 - (x - 24) / 32 : 68 + (x - 120) / 37, lit(x));
  // People packed along it.
  for (let x = 28; x < w; x += 4) { const y = round(x < 120 ? 70 - (x - 24) / 32 : 67 + (x - 120) / 37); p.rect(x, y - 2 - ((x >> 2) % 3 === 0 ? 1 : 0), 2, 3, dark[0]).dot(x + (x < 108 ? 1 : 0), y - 2, lit(x)); }

  // Somebody in the crowd: `c` picks the coat, `side` is where the fire is.
  const coats = [[dark[2], dark[1]], [fire[0], dark[1]], [river[1], river[0]], [dark[3], dark[2]]];
  const watcher = (l, x, y, c, side, kind) => { const one = p.layer(); one.stamp(x - 4, y - (kind ? 2 : 4), folk[kind], { h: dark[1], H: '#c9a27c', f: fire[4], L: fire[3], c: coats[c][0], d: coats[c][1] }, { flip: side < 0 }); l.put(one.outline(dark[0])); };
  const boat = (points, men, side, mast) => { const l = p.layer(); if (mast) l.rect(mast[0], mast[1], 2, mast[2], dark[2]); men.forEach(([x, y], i) => watcher(l, x, y, (i + men.length) % 4, side, [1, 0, 2, 1, 0][(i * 3 + x) % 5])); l.blob(points, dark[1]); const was = p.layer().put(l); l.each((c, x, y) => (c === dark[1] && !was.has(x, y - 1) ? fire[2] : c)); p.put(l.outline(dark[0])); };
  boat([[178, 86], [186, 89], [204, 89], [212, 86], [206, 92], [186, 92]], [[189, 82], [196, 82], [203, 82]], -1);
  boat([[40, 88], [48, 92], [70, 92], [80, 87], [74, 96], [48, 96]], [[50, 85], [58, 84], [66, 85], [73, 83]], 1);
  boat([[142, 104], [152, 109], [172, 110], [184, 106], [176, 116], [150, 116]], [[158, 103], [166, 102], [174, 103]], -1, [150, 86, 22]);

  // The near banks, thick with people, on the left and along the right.
  const bank = (points, rows, side) => { const l = p.layer(); l.blob(points, dark[2]); for (const [x, y, n, gap, c] of rows) for (let i = 0; i < n; i++) watcher(l, x + i * gap, y + ((i * 5) % 3) * 2, (c + i) % 4, side, [1, 0, 1, 2, 0][(i * 2 + c + n) % 5]); p.put(l.outline(dark[0])); };
  bank([[-6, 74], [6, 76], [20, 82], [32, 90], [30, 104], [36, 118], [-6, 118]], [[2, 72, 3, 10, 2], [-1, 84, 4, 10, 3], [4, 96, 4, 10, 1], [-2, 107, 5, 10, 0]], 1);
  bank([[186, 118], [198, 112], [214, 108], [222, 100], [238, 94], [238, 118]], [[225, 90, 1, 10, 3], [216, 100, 2, 11, 2], [194, 108, 5, 10, 1]], -1);
  return p;
};
