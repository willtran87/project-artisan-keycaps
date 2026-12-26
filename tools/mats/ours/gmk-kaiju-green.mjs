// Our own: a giant beast that knows how to behave at a level crossing.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A giant horned beast waiting politely at a level crossing while the evening train goes by.';

const teal = shades('#386b66'), mid = shades('#51877a'), off = '#dcdad8', orange = shades('#e0603c'), ink = '#0d2224', cream = '#f4efe2', warm = '#ffd98c', haze = ['#a9c6b8', '#c0d3c4', '#dcdad8', '#efdcc4', '#f5cfa8'], far = ['#93b8aa', '#7ba597', '#669084'], road = ['#2b474a', '#37575a', '#456a6b'];

export default (w, h) => {
  const p = new Pic(w, h, bands(haze, (x, y) => y / 66, { soft: 0.6 }));
  for (const [x, y, n] of [[118, 12, 54], [150, 16, 60], [214, 24, 50], [-6, 20, 30], [128, 30, 40]]) p.rect(x, y, n, 2, cream).rect(x + 8, y - 1, n - 20, 1, cream).rect(x + 5, y + 2, n - 14, 1, haze[3]);
  // The town: hills, towers a long way off, then roofs.
  hills(p, 50, 10, 60, far[0], 6);
  for (const [x, y, a] of [[106, 38, 9], [118, 30, 11], [132, 42, 8], [148, 34, 10], [161, 24, 12], [176, 40, 9], [190, 33, 10], [204, 44, 11], [222, 36, 10], [236, 28, 12], [252, 41, 10], [2, 40, 9], [14, 34, 8]]) { p.rect(x, y, a, 50, far[1]); for (let j = y + 3; j < 58; j += 4) for (let i = x + 2; i < x + a - 2; i += 3) if (hash(i, j, 3, 8) > 0.45) p.rect(i, j, 1, 2, hash(i, j, 4, 8) > 0.6 ? warm : far[0]); }
  p.rect(166, 17, 1, 8, far[1]).rect(241, 20, 1, 9, far[1]);
  for (const [x, y, a, c] of [[-4, 60, 24, 0], [104, 58, 24, 1], [126, 62, 22, 0], [150, 58, 26, 1], [178, 62, 24, 0], [202, 57, 24, 1], [228, 61, 34, 0]]) part(p, (l) => { l.rect(x + 2, y, a - 4, 30, c ? off : haze[1]); for (let i = x + 5; i < x + a - 6; i += 7) l.rect(i, y + 3, 4, 4, warm); l.poly([[x, y], [x + 4, y - 7], [x + a - 5, y - 7], [x + a, y]], (u, v) => ((u + v) % 4 ? teal[c ? 3 : 2] : teal[1])); }, ink);
  // Poles and wires.
  for (const [y, d] of [[24, 7], [29, 6]]) for (const [a, b] of [[112, 196], [196, 280]]) p.line(Array.from({ length: 16 }, (_, i) => [a + ((b - a) * i) / 15, y + d * Math.sin((i / 15) * Math.PI)]), teal[2]);
  for (const x of [112, 196]) part(p, (l) => l.rect(x - 1, 18, 3, 70, teal[3]).rect(x - 7, 23, 15, 2, teal[2]).rect(x - 6, 28, 13, 2, teal[2]).rect(x + 2, 34, 5, 8, mid[4]), ink);

  // The ground, and the road that the beast came along.
  p.rect(0, 80, w, 35, teal[4]);
  p.poly([[16, 78], [100, 78], [112, 115], [4, 115]], bands([road[2], road[1], road[0]], (x, y) => (y - 78) / 37, { soft: 0.6 }));
  p.poly([[10, 97], [106, 97], [106, 99], [10, 99]], cream);

  // The beast. Tail, spines, body, then the arms and the head.
  const spine = [[37, 19], [28, 28], [20, 40], [14, 53], [10, 66], [4, 76]];
  part(p, (l) => l.curve([[28, 84], [12, 84], [0, 74], [-6, 58]], teal[3], [20, 14, 9]), ink);
  for (const [i, [x, y]] of spine.entries()) part(p, (l) => l.poly([[x + 6, y - 9], [x - 8 - (i % 2) * 3, y - 8], [x + 1, y + 8]], (u, v) => orange[v > y ? 3 : 5]), ink);
  part(p, (l) => l.blob([[26, 90], [16, 76], [18, 56], [28, 38], [44, 26], [66, 26], [80, 38], [88, 56], [92, 74], [86, 90]], (x, y) => (x < 26 + Math.abs(y - 60) * 0.2 ? teal[5] : x > 80 ? teal[2] : y > 80 ? teal[2] : teal[4])), ink);
  part(p, (l) => l.blob([[58, 34], [74, 38], [83, 54], [87, 74], [82, 90], [52, 90], [47, 72], [50, 50]], (x, y) => (x > 80 ? '#c3b99f' : y % 8 === 0 ? '#a8a68f' : x < 54 ? '#c3b99f' : off)), ink);
  for (const [x, y, r] of [[30, 54, 3], [36, 66, 2.4], [27, 68, 2], [38, 44, 2], [36, 78, 2.6]]) p.oval(x, y, r, r, teal[2]).oval(x - 0.5, y - 0.5, r - 1, r - 1, orange[4]);
  for (const [x, d] of [[36, 0], [76, 1]]) part(p, (l) => { l.blob([[x - 14, 85], [x - 12, 72], [x, 66], [x + 12, 72], [x + 14, 85], [x, 87]], (u) => teal[u < x - 6 && !d ? 5 : u > x + 6 ? 2 : d ? 3 : 4]); for (const k of [-10, -2, 6]) l.poly([[x + k, 86], [x + k + 3, 79], [x + k + 6, 86]], cream); }, ink);
  // A frill of spikes, the head, its horns.
  part(p, (l) => { const c = [52, 24]; for (const [a, r] of [[2.35, 27], [2.75, 30], [3.15, 31], [3.55, 30], [3.95, 28], [4.35, 25]]) l.poly([[c[0] + 15 * Math.cos(a - 0.3), c[1] + 15 * Math.sin(a - 0.3)], [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], [c[0] + 15 * Math.cos(a + 0.3), c[1] + 15 * Math.sin(a + 0.3)]], orange[4]); l.oval(52, 24, 17, 17, (x, y) => (Math.hypot(x - 52, y - 24) > 13 ? orange[3] : orange[2])); }, ink);
  part(p, (l) => l.poly([[60, 10], [60, 0], [69, 8]], cream).poly([[93, 13], [99, 2], [101, 14]], cream), ink);
  part(p, (l) => l.blob([[60, 28], [76, 32], [98, 30], [104, 33], [100, 41], [84, 45], [66, 43], [56, 36]], (x, y) => (y > 39 ? teal[2] : teal[3])), ink);
  part(p, (l) => l.blob([[44, 24], [48, 12], [60, 6], [74, 8], [84, 13], [96, 12], [106, 17], [108, 26], [102, 33], [80, 32], [64, 35], [50, 34]], (x, y) => (y < 13 || x < 50 ? teal[5] : y > 28 ? teal[3] : teal[4])), ink);
  for (const [x, y] of [[74, 33], [82, 33], [90, 33], [98, 33]]) part(p, (l) => l.poly([[x - 2, y], [x, y - 5], [x + 3, y]], cream), ink);
  p.rect(101, 18, 3, 2, ink).line([[58, 30], [62, 27]], teal[2]).line([[60, 33], [65, 30]], teal[2]);
  part(p, (l) => l.oval(73, 18, 6, 6, cream).each((c, x, y) => (y < 17 ? teal[3] : c)), ink); p.rect(74, 19, 4, 4, ink).rect(75, 19, 1, 1, cream);
  // Its hands, folded.
  part(p, (l) => l.line([[44, 48], [52, 60], [66, 61]], teal[4], [13, 11, 9]), ink); p.curve([[39, 46], [44, 56], [52, 63]], teal[5]);
  part(p, (l) => l.line([[84, 50], [84, 60], [72, 62]], teal[3], [9, 9, 8]), ink); part(p, (l) => { for (const y of [58, 62, 66]) l.poly([[66, y - 1], [74, y], [66, y + 2]], cream); }, ink);

  // The track in front of its toes. The road goes over it on planks.
  p.rect(0, 86, w, 8, '#8f9a8e'); for (let x = -3; x < w; x += 7) p.rect(x, 87, 4, 6, '#6b6a5f');
  p.poly([[14, 86], [102, 86], [105, 94], [11, 94]], road[2]);
  p.rect(0, 87, w, 1, off).rect(0, 92, w, 1, off).rect(0, 88, w, 1, ink).rect(0, 93, w, 1, ink);

  // The gate that is down, and the two lamps.
  part(p, (l) => l.rect(14, 73, 92, 3, (x) => (Math.floor(x / 8) % 2 ? '#f2c14b' : ink)), ink); for (let x = 22; x < 104; x += 16) p.rect(x, 77, 1, 3, '#f2c14b');
  const signal = (x, foot, on) => { part(p, (l) => { l.rect(x - 1, foot - 46, 3, 46, (u, v) => (Math.floor(v / 5) % 2 ? '#f2c14b' : ink)); l.line([[x - 8, foot - 50], [x + 9, foot - 40]], '#f2c14b', 3).line([[x - 8, foot - 40], [x + 9, foot - 50]], cream, 3); l.rect(x - 9, foot - 33, 19, 8, road[0]); }, ink); for (const [i, u] of [x - 5, x + 6].entries()) p.oval(u, foot - 29, 2.6, 2.6, i === on ? '#ff5a3c' : '#6e2a22').rect(u - 1, foot - 30, 1, 1, i === on ? cream : '#6e2a22'); };
  signal(112, 88, 1);

  // The train, coming in from the right. Nobody on it has looked up.
  p.rect(126, 90, w, 3, ink);
  part(p, (l) => {
    l.poly([[124, 86], [124, 62], [130, 52], [262, 52], [262, 86]], (x, y) => (y < 56 ? '#c3b99f' : y > 74 && y < 79 ? orange[4] : y > 83 ? teal[2] : y > 78 ? mid[4] : y < 74 && y > 71 ? mid[4] : cream));
    l.poly([[126, 71], [126, 62], [131, 57], [138, 57], [138, 71]], '#1f4546').line([[129, 63], [134, 58]], far[0]).rect(124, 80, 4, 3, warm);
  }, ink);
  for (const x of [130, 158, 218]) p.rect(x + 10, 53, 14, 1, teal[2]);
  const heads = ['#33262a', '#5b4038', '#23363a', '#7a5a42', '#41313c'];
  for (const [i, x] of [146, 163, 198, 215, 250].entries()) { part(p, (l) => l.rect(x, 58, 14, 13, warm), ink); for (const [k, d] of [[0, 3], [1, 9]]) { if ((i + k) % 4 === 3) continue; const u = x + d; p.rect(u - 2, 67, 5, 4, k ? teal[4] : orange[3]).rect(u - 1, 63, 4, 4, '#e8b490').rect(u - 2, 61, 5, 3, heads[(i * 2 + k) % 5]).rect(u + 1, 68, 2, 2, '#bfe6ee'); } }
  for (const x of [181, 233]) { part(p, (l) => l.rect(x, 57, 13, 27, off), ink); p.rect(x + 6, 58, 1, 26, ink).rect(x + 2, 60, 3, 9, warm).rect(x + 8, 60, 3, 9, warm).rect(x, 75, 13, 4, orange[4]).rect(x + 6, 75, 1, 4, ink); }
  for (const x of [136, 150, 206, 222, 254]) part(p, (l) => l.oval(x, 90, 3.4, 3.4, road[2]).oval(x, 90, 1, 1, off), ink);
  part(p, (l) => l.line([[166, 51], [172, 45], [166, 40]], teal[2]).line([[160, 40], [174, 40]], teal[2]), null);

  // The queue on this side: a small van, a scooter, and a cat on the fence.
  p.oval(44, 114, 22, 2, ink);
  part(p, (l) => { l.poly([[29, 113], [29, 100], [33, 89], [55, 89], [59, 100], [59, 113]], (x, y) => (x > 54 ? '#c3b99f' : cream)); l.poly([[33, 99], [36, 91], [52, 91], [55, 99]], '#1f4546').line([[37, 97], [41, 92]], far[0]).rect(30, 102, 3, 5, '#ff5a3c').rect(56, 102, 3, 5, '#ff5a3c').rect(39, 103, 10, 4, warm).rect(29, 109, 31, 3, road[2]).rect(43, 100, 3, 1, ink); }, ink);
  part(p, (l) => { l.rect(80, 106, 3, 9, ink).poly([[76, 107], [77, 101], [86, 101], [87, 107]], orange[4]).rect(80, 104, 3, 2, '#ff5a3c').line([[73, 97], [90, 97]], road[2], 1).poly([[76, 102], [77, 92], [86, 92], [87, 102]], mid[5]).oval(81.5, 87, 5, 5, (x, y) => (x > 84 ? '#c3b99f' : cream)); }, ink);
  part(p, (l) => { l.rect(122, 102, 142, 2, off).rect(122, 108, 142, 2, off); for (let x = 124; x < w; x += 17) l.rect(x, 99, 3, 17, off); }, ink);
  for (let i = 0; i < 26; i++) { const x = 118 + i * 5.6, n = 3 + hash(i, 2, 7, 7) * 6; p.line([[x, 115], [x + 2, 115 - n]], i % 2 ? mid[5] : teal[2]); }
  part(p, (l) => l.blob([[205, 101], [205, 94], [209, 91], [214, 93], [216, 101]], orange[4]).oval(207, 89, 4, 3.4, orange[4]).poly([[203, 88], [204, 83], [207, 87]], orange[4]).poly([[207, 87], [210, 83], [211, 88]], orange[4]).curve([[215, 100], [220, 104], [218, 110]], orange[4], 2), ink); p.dot(205, 89, ink).dot(208, 89, ink).line([[211, 94], [214, 95]], orange[2]).line([[212, 97], [215, 98]], orange[2]);
  return p;
};
