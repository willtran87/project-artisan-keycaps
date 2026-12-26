// Our own: supper in the rain, in a city that never turns its signs off.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A noodle bar in a wet alley full of pink neon, with a night train on the bridge above it.';

const ink = '#08080f', night = ['#0e0e1d', '#191429', '#2a1631', '#3b1733', '#4e1732', '#6b1c3e'], pink = ['#8c2249', '#b8275a', '#e32b64', '#ff6a94', '#ffb3c4'], warm = '#ffe9dc', blue = '#4fc4d6', teal = '#1f5a6e';

export default (w, h) => {
  const p = new Pic(w, h, bands([night[0], night[0], night[1], night[2], night[3], night[4]], (x, y) => y / 92, { soft: 0.6 }));
  // Tower blocks far off, only lit windows and edges.
  for (let i = 0, x = -6; x < w; i++) { const a = 13 + Math.floor(hash(i, 1, 9, 4) * 14), top = 2 + Math.floor(hash(i, 2, 9, 4) * 26), c = night[i % 2 ? 1 : 2]; p.rect(x, top, a, 90, c).rect(x, top, 1, 90, night[3]).rect(x, top, a, 1, night[4]); for (let y = top + 3; y < 88; y += 4) for (let u = x + 3; u < x + a - 2; u += 3) if (hash(u, y, 9, 1) > 0.55) p.rect(u, y, 2, 1, hash(u, y, 2, 1) > 0.75 ? pink[1] : night[4]); x += a; }

  // The bridge, and the last train.
  part(p, (l) => l.rect(-2, 10, 170, 14, night[5]).rect(-2, 10, 170, 2, pink[1]).rect(-2, 20, 170, 2, pink[0]).blob([[160, 10], [172, 11], [182, 18], [183, 23], [160, 24], [150, 18]], night[5]).line([[160, 10], [171, 11], [181, 18]], pink[2]), ink);
  for (let x = 2; x < 158; x += 9) if (x % 45 !== 38) p.rect(x, 13, 7, 6, warm).rect(x, 13, 7, 1, pink[4]).rect(x, 18, 7, 1, pink[3]); else p.rect(x, 13, 6, 9, night[2]).rect(x + 1, 14, 2, 5, pink[4]).rect(x + 4, 14, 1, 5, pink[4]);
  for (const x of [14, 25, 50, 70, 88, 104, 133, 149]) p.rect(x, 15, 3, 4, night[4]).rect(x, 14, 2, 2, night[2]);
  p.poly([[168, 13], [172, 14], [178, 19], [168, 19]], warm).rect(180, 20, 3, 2, blue);
  p.poly([[184, 19], [260, 14], [260, 27], [184, 22]], (x, y) => ((x + y) % 2 ? night[5] : null));
  part(p, (l) => l.rect(-2, 25, 264, 6, night[2]).rect(-2, 25, 264, 1, pink[0]).rect(-2, 30, 264, 1, night[1]).rect(166, 31, 9, 64, night[2]).rect(166, 31, 2, 64, night[4]), ink);
  for (let x = 3; x < w; x += 12) p.line([[x, 30], [x + 6, 26]], night[4]).line([[x + 6, 26], [x + 12, 30]], night[4]);

  // The wall behind the bar, and the wet road.
  part(p, (l) => l.rect(-2, 33, 124, 62, night[1]).rect(119, 33, 2, 62, night[3]), ink);
  p.rect(0, 94, w, h, bands([night[2], night[1], night[1], night[0]], (x, y) => (y - 94) / 21, { soft: 0.7 })).rect(0, 94, w, 1, night[5]);
  // A tall sign, and round and square ones: strokes only.
  const sign = (x, y, a, b, c, on) => { part(p, (l) => l.rect(x, y, a, b, night[2]).rect(x, y, a, 1, c).rect(x, y + b - 1, a, 1, c).rect(x, y, 1, b, c).rect(x + a - 1, y, 1, b, c), ink); on(x, y); };
  sign(128, 36, 13, 41, pink[3], (x, y) => { for (const [i, j, a, b] of [[3, 4, 7, 1], [6, 3, 1, 7], [3, 9, 3, 1], [9, 7, 1, 3], [3, 14, 7, 1], [3, 17, 7, 1], [4, 14, 1, 6], [8, 17, 2, 3], [3, 24, 2, 5], [7, 23, 3, 1], [7, 26, 3, 1], [9, 23, 1, 7], [3, 34, 7, 1], [6, 32, 1, 5]]) p.rect(x + i, y + j, a, b, pink[4]); });
  sign(206, 35, 48, 13, blue, (x, y) => { p.ring(x + 12, y + 6, 6, 3, '#a9ecf0').line([[x + 18, y + 6], [x + 22, y + 3], [x + 22, y + 9], [x + 18, y + 6]], '#a9ecf0').rect(x + 8, y + 5, 2, 1, warm).line([[x + 13, y + 4], [x + 14, y + 6], [x + 13, y + 8]], blue); for (const k of [0, 1, 2]) p.curve([[x + 27, y + 3 + k * 3], [x + 30, y + 2 + k * 3], [x + 34, y + 4 + k * 3], [x + 38, y + 2 + k * 3], [x + 42, y + 3 + k * 3]], k === 1 ? pink[3] : blue); });
  part(p, (l) => l.oval(189, 47, 9, 9, night[2]).ring(189, 47, 8, 8, pink[2], 0, 2), ink); p.poly([[183, 47], [196, 47], [193, 52], [186, 52]], pink[4]).rect(187, 52, 5, 1, pink[4]).rect(184, 48, 11, 1, pink[1]).line([[190, 46], [196, 40]], warm).line([[187, 46], [194, 40]], warm).line([[185, 45], [186, 43], [185, 41]], pink[3]);

  // The bar: a lit kitchen, a cook, steam, and cloths hanging at the front.
  part(p, (l) => l.rect(6, 47, 106, 48, pink[0]).rect(10, 52, 98, 26, pink[3]), ink);
  p.rect(10, 52, 98, 26, bands([pink[4], pink[4], pink[3], pink[3]], (x, y) => (y - 52) / 26, { soft: 0.5 }));
  for (const y of [59, 66]) p.rect(70, y, 36, 1, pink[0]); for (let i = 0; i < 9; i++) p.rect(71 + i * 4, i % 4 === 1 ? 61 : 62, 3, i % 4 === 1 ? 5 : 4, [pink[1], warm, pink[0], blue][(i * 3) % 4]).rect(71 + i * 4, 56, 3, 3, [warm, pink[1], pink[0]][i % 3]);
  part(p, (l) => l.blob([[44, 80], [46, 68], [52, 65], [60, 65], [65, 68], [67, 80]], warm).oval(56, 60, 4, 5, '#e8a48c').rect(51, 54, 11, 4, pink[2]).rect(51, 57, 11, 1, warm).line([[64, 69], [69, 73]], warm, 3), ink); p.dot(54, 61, ink).dot(58, 61, ink).rect(55, 64, 3, 1, pink[0]);
  part(p, (l) => l.rect(22, 70, 18, 9, night[5]).rect(22, 70, 18, 1, pink[3]).rect(20, 72, 2, 2, night[4]), ink);
  for (const [x, y] of [[26, 68], [32, 67], [37, 68]]) p.curve([[x, y], [x + 2, y - 4], [x - 1, y - 8], [x + 1, y - 13]], warm, [2, 1]);
  part(p, (l) => l.rect(3, 78, 112, 4, pink[1]).rect(3, 78, 112, 1, pink[4]).rect(6, 82, 106, 13, night[4]), ink); for (let x = 12; x < 112; x += 8) p.rect(x, 83, 1, 11, night[2]);
  part(p, (l) => { l.poly([[4, 41], [114, 41], [119, 48], [-1, 48]], (x) => (Math.floor((x + 2) / 8) % 2 ? pink[2] : night[4])); for (let i = 0; i < 6; i++) l.rect(12 + i * 17, 49, 14, 8, pink[2]).rect(12 + i * 17, 49, 14, 1, pink[0]); }, ink);
  for (let i = 0; i < 6; i++) p.rect(18 + i * 17, 51, 2, 4, warm).rect(17 + i * 17, 52, 4, 2, warm);
  // Two paper lanterns, and three people who have found the best seats.
  for (const x of [1, 113]) part(p, (l) => l.oval(x + 3, 60, 4, 6, pink[2]).rect(x + 1, 53, 5, 1, night[5]).rect(x + 1, 66, 5, 1, night[5]).rect(x, 57, 7, 1, pink[3]).rect(x, 61, 7, 1, pink[3]).rect(x + 1, 58, 2, 3, warm), ink);
  for (const [x, coat, hair, k] of [[24, night[2], night[1], 0], [48, teal, night[0], 1], [88, night[5], pink[4], 2]]) {
    part(p, (l) => l.rect(x - 1, 96, 3, 8, night[4]).rect(x - 5, 103, 11, 2, night[3]).rect(x - 6, 94, 13, 3, pink[0]), ink);
    part(p, (l) => l.blob([[x - 8, 95], [x - 8, 83], [x - 4, 78], [x + 5, 78], [x + 9, 83], [x + 9, 95]], coat).rect(x - 3, 74, 7, 5, coat).oval(x + 0.5, 71, 5, 5, hair), ink);
    p.line([[x - 7, 84], [x - 4, 79]], pink[3]).line([[x - 4, 69], [x - 1, 66]], k === 2 ? warm : pink[1]).line([[x + 0.5, 82], [x + 0.5, 93]], k === 1 ? night[1] : ink);
  }
  p.rect(82, 71, 2, 4, night[2]).rect(93, 71, 2, 4, night[2]).line([[83, 70], [86, 65]], night[2]).line([[86, 65], [91, 65]], night[2]).line([[91, 65], [94, 70]], night[2]);

  // Two drink machines, and a cat that sleeps on the warm one.
  for (const [x, c, d] of [[204, pink, warm], [229, [teal, teal, '#2f8ea3', blue, '#a9ecf0'], '#d7fbf6']]) {
    part(p, (l) => l.rect(x, 55, 22, 43, c[2]).rect(x, 55, 22, 2, c[3]).rect(x + 20, 57, 2, 41, c[0]).rect(x + 2, 59, 17, 22, d), ink);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) p.rect(x + 3 + i * 4, 61 + j * 7, 3, 4, [pink[2], blue, night[4], pink[0], teal][(i * 2 + j * 3 + (x % 5)) % 5]).rect(x + 3 + i * 4, 66 + j * 7, 3, 1, c[1]);
    p.rect(x + 3, 88, 15, 5, ink).rect(x + 4, 89, 5, 3, night[4]).rect(x + 14, 83, 4, 3, c[4]);
  }
  part(p, (l) => l.blob([[207, 54], [207, 49], [214, 48], [221, 49], [223, 54]], warm).oval(209, 50, 3, 3, warm).poly([[206, 49], [206, 44], [209, 47]], warm).poly([[209, 47], [212, 44], [213, 50]], warm).line([[222, 54], [225, 57], [225, 62]], warm, 2), ink); p.rect(207, 51, 2, 1, ink).rect(210, 51, 2, 1, ink).oval(217, 50, 3, 1, pink[3]).rect(224, 59, 2, 1, pink[3]);

  // Somebody on the way home under an umbrella.
  part(p, (l) => l.rect(149, 91, 3, 12, night[1]).rect(154, 91, 3, 12, night[1]).rect(148, 102, 4, 2, pink[0]).rect(153, 102, 4, 2, pink[0]).blob([[146, 94], [147, 80], [150, 76], [156, 76], [159, 80], [160, 94]], pink[1]).rect(156, 79, 3, 16, pink[0]).oval(153, 73, 4, 4, night[2]).rect(149, 75, 8, 2, pink[4]), ink); p.rect(147, 86, 5, 7, night[4]).rect(147, 86, 5, 1, pink[3]);
  p.rect(160, 58, 1, 28, warm);
  part(p, (l) => l.blob([[142, 70], [146, 62], [154, 57], [164, 57], [173, 62], [178, 70], [172, 68], [166, 70], [160, 68], [153, 70], [148, 68]], (x) => (x < 150 ? pink[4] : x < 163 ? pink[3] : pink[2])).line([[160, 57], [153, 69]], pink[1]).line([[160, 57], [167, 69]], pink[0]), ink); p.rect(160, 54, 1, 3, warm);

  // All of it once more in the road, in broken lines, and the rain.
  for (const [x, a, c, d] of [[8, 104, pink[1], pink[0]], [131, 9, pink[3], pink[0]], [146, 14, pink[1], night[5]], [184, 11, pink[2], pink[0]], [205, 19, pink[3], pink[1]], [230, 19, blue, teal]]) for (let y = 99; y < h; y += 2) for (let i = 0; i < a; i += 9) { const o = hash(x + i, y, 6, 2), n = 3 + Math.floor(o * 7); for (let k = 0; k < n; k++) if (x + i + k < x + a && [night[0], night[1], night[2]].includes(p.get(x + i + k, y))) p.dot(x + i + k, y, y < 106 ? c : d); }
  for (let i = 0; i < 74; i++) { const x = hash(i, 1, 5, 5) * w, y = hash(i, 2, 5, 5) * 104; p.line([[x, y], [x - 1, y + 3]], (a, b) => (night.includes(p.get(a, b)) ? (i % 3 ? pink[0] : pink[4]) : null)); }
  return p;
};
