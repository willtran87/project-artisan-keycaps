// Our own: a boat shed at dusk. One of them builds the boat, and the other one builds it smaller.
import { Pic, bands, hash, mix, smooth } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'An old boat builder planing a plank at dusk, a wooden boat on its stocks, and a child making a small one.';

const k = ['#071f2a', '#0b3344', '#104559', '#135169', '#235f77', '#356b81', '#4f8096', '#6c94a4', '#a4bfc7', '#dde8e6'], lamp = '#f6cf84', glow = '#fdeebf', amber = '#b88a50', skin = '#d6a684', ink = k[0];

export default (w, h) => {
  const p = new Pic(w, h, k[2]);
  // The bay outside the big doors.
  p.rect(60, 12, 140, 44, bands([k[4], k[5], k[6], k[7], k[8]], (x, y) => (y - 12) / 42, { soft: 0.5 }));
  for (const [x, y, n] of [[72, 24, 40], [84, 27, 22], [138, 19, 44], [150, 22, 20], [120, 36, 34]]) p.rect(x, y, n, 2, k[8]).rect(x + 4, y + 2, n - 10, 1, k[7]);
  for (let x = 60; x < 200; x++) { const a = Math.round(52 - 13 * Math.exp(-(((x - 78) / 20) ** 2)) - 7 * Math.exp(-(((x - 120) / 22) ** 2))), b = Math.round(55 - 9 * Math.exp(-(((x - 188) / 22) ** 2))); p.rect(x, a, 1, 56 - a, k[6]).rect(x, b, 1, 56 - b, k[5]); }
  p.rect(60, 55, 140, 36, bands([k[7], k[6], k[5], k[4]], (x, y) => (y - 55) / 34, { soft: 0.6 }));
  glints(p, 57, 80, [k[8], k[9], k[4]], 4, { n: 46, x0: 60, x1: 192, where: (x) => x > 61 && x < 198 });
  // The last one they built, on its way out.
  part(p, (l) => l.poly([[88, 53], [110, 53], [106, 58], [91, 58]], k[3]).poly([[99, 31], [99, 51], [86, 51]], k[9]).poly([[101, 34], [110, 51], [101, 51]], k[8]).rect(100, 29, 1, 24, k[1]), k[1]);

  // The shed: boards, posts, a beam and the rafters.
  for (const [a, b] of [[0, 60], [200, w]]) for (let x = a; x < b; x += 8) p.rect(x, 0, 8, 92, (x / 8) % 2 ? k[2] : k[1]).rect(x, 0, 1, 92, ink).dot(x + 4, 20 + (x % 5), ink).dot(x + 4, 70 + (x % 7), ink);
  p.rect(0, 0, w, 12, k[1]); for (let x = -8; x < w; x += 26) p.poly([[x, 0], [x + 6, 0], [x + 14, 12], [x + 8, 12]], k[2]).line([[x, 0], [x + 8, 12]], k[4]);
  part(p, (l) => l.rect(-2, 11, 264, 6, k[3]).rect(-2, 11, 264, 1, k[5]).rect(58, 17, 6, 76, k[3]).rect(58, 17, 1, 76, k[5]).rect(196, 17, 6, 76, k[3]).rect(196, 17, 1, 76, k[5]).poly([[64, 17], [76, 17], [64, 29]], k[3]).poly([[196, 17], [184, 17], [196, 29]], k[3]), ink);
  // The floor.
  p.rect(0, 91, w, 24, k[3]).rect(0, 91, w, 1, k[5]); for (const [y, c] of [[96, k[2]], [102, k[2]], [109, k[1]]]) p.rect(0, y, w, 1, c); for (let i = 0; i < 16; i++) { const j = i % 4; p.rect(Math.round(hash(i, 1, 7, 2) * w), [92, 97, 103, 110][j], 1, [4, 5, 6, 5][j], k[2]); }

  // Tools on the left wall: a saw, a set square, mallets and a rope.
  part(p, (l) => l.poly([[4, 24], [30, 27], [30, 31], [4, 34]], k[8]).poly([[30, 24], [38, 25], [39, 33], [30, 34]], k[6]).rect(33, 28, 3, 3, k[1]), ink); for (let x = 5; x < 29; x += 3) p.dot(x, 34, k[8]);
  part(p, (l) => l.line([[44, 22], [44, 38], [54, 38]], k[7], 2), ink);
  for (const [x, n] of [[8, 13], [15, 10], [22, 14]]) part(p, (l) => l.rect(x, 41, 2, n, k[8]).rect(x - 1, 41 + n - 4, 4, 6, k[5]), ink);
  p.rect(4, 40, 24, 1, k[5]);
  part(p, (l) => l.ring(49, 50, 6, 7, k[7], 0, 2).ring(49, 51, 4, 5, k[6]), null);

  // The boat on its blocks: the planks go up from the keel, and the last rows are still to come.
  p.poly([[74, 97], [190, 97], [206, 103], [92, 103]], k[1]);
  const sheer = (x) => 63 - 9 * ((x - 128) / 60) ** 2 * (x > 128 ? 2 : 1.1), keel = (x) => (x < 90 ? 90 - (90 - x) * 1.35 : x > 158 ? 91 - 0.0235 * (x - 158) ** 2 : 91), rows = 7, done = (x) => (x < 122 ? 2 : x < 146 ? 1 : 0);
  for (const x of [84, 108, 134, 158]) part(p, (l) => l.rect(x, 90, 9, 8, k[5]).rect(x, 90, 9, 1, k[7]).rect(x, 94, 9, 1, k[2]), ink);
  part(p, (l) => { for (let x = 74; x < 196; x++) { const a = Math.round(sheer(x)), b = Math.round(keel(x)); if (b > a) l.rect(x, a, 1, b - a, (u, v) => { const r = Math.floor(((v - a) / (b - a)) * rows); return r < done(x) ? k[1] : r === rows - 1 ? k[5] : r > 3 ? k[6] : r > 1 ? k[7] : k[8]; }); } }, ink);
  for (let r = 1; r < rows; r++) p.line(Array.from({ length: 61 }, (_, i) => { const x = 74 + i * 2; return [x, sheer(x) + ((keel(x) - sheer(x)) * r) / rows]; }).filter(([x]) => keel(x) - sheer(x) > (r % 2 ? 24 : 13) && r >= done(x)), k[3]);
  for (let x = 80; x < 146; x += 8) p.rect(x, Math.round(sheer(x)) - 3, 2, Math.round((keel(x) - sheer(x)) * (done(x) / rows)) + 3, k[7]).rect(x + 2, Math.round(sheer(x)) - 3, 1, Math.round((keel(x) - sheer(x)) * (done(x) / rows)) + 3, k[4]).rect(x - 1, Math.round(sheer(x)) - 4, 4, 1, k[9]);
  part(p, (l) => l.line(smooth([[162, 92], [178, 83], [190, 65], [197, 40]]), k[7], [3, 4, 4, 5]).line(smooth([[74, 66], [78, 78], [88, 91]]), k[7], 3).line([[86, 92], [164, 92]], k[5], 3), ink);
  for (const x of [120, 143]) part(p, (l) => l.rect(x, 61, 3, 12, k[4]).rect(x - 3, 61, 9, 2, k[8]).rect(x - 3, 70, 9, 2, k[8]), ink);
  for (const [a, b] of [[[102, 100], [112, 78]], [[178, 100], [170, 74]]]) p.line([a, b], ink, 4).line([a, b], k[6], 2);

  // The old builder at the bench, planing. The shavings go everywhere.
  part(p, (l) => l.rect(4, 80, 66, 5, k[5]).rect(4, 80, 66, 1, k[7]).rect(9, 85, 5, 19, k[4]).rect(58, 85, 5, 19, k[4]).rect(14, 95, 44, 3, k[3]), ink);
  part(p, (l) => l.rect(24, 76, 52, 4, k[8]).rect(24, 76, 52, 1, k[9]), ink);
  part(p, (l) => l.rect(16, 82, 6, 22, k[2]).rect(25, 82, 6, 22, k[2]).rect(14, 102, 9, 4, k[1]).rect(24, 102, 9, 4, k[1]), ink);
  part(p, (l) => l.blob([[13, 86], [14, 66], [20, 57], [29, 56], [34, 62], [33, 76], [34, 87], [24, 89]], k[5]).each((c, x) => (x < 17 ? k[6] : c)).poly([[27, 64], [35, 63], [34, 88], [25, 88]], k[8]), ink);
  part(p, (l) => l.line([[23, 62], [33, 70], [46, 72]], k[6], 5).oval(48, 72, 2, 2, skin), ink);
  part(p, (l) => l.oval(32, 50, 6, 6, skin).blob([[25, 53], [24, 45], [30, 42], [37, 43], [38, 46], [31, 47], [29, 53]], k[9]).blob([[30, 54], [38, 53], [38, 59], [33, 61]], k[9]), ink); p.rect(35, 49, 1, 2, ink).rect(38, 51, 1, 1, skin);
  part(p, (l) => l.rect(43, 73, 15, 4, amber).rect(43, 73, 15, 1, lamp).rect(49, 70, 2, 4, k[9]).rect(55, 71, 2, 3, amber), ink);
  for (const [x, y] of [[54, 68], [61, 72], [68, 89], [50, 101], [40, 107], [62, 107], [74, 109], [34, 100], [84, 107]]) p.line([[x, y], [x + 1, y - 2], [x + 4, y - 2], [x + 5, y], [x + 3, y + 1]], k[9]);

  // The lamp on the right, with its light on the wall.
  p.oval(226, 47, 30, 28, (x, y) => (y > 17 && (x < 196 || x > 201) && x > 201 ? mix(p.get(x, y), '#e08a4c', Math.hypot((x - 226) / 30, (y - 47) / 28) < 0.62 ? 0.36 : 0.2) : null));
  // Shelves with half models of old boats, and pots of paint.
  for (const y of [38, 58]) p.rect(208, y, 50, 2, k[5]).rect(208, y + 2, 50, 1, ink);
  for (const [x, y, c] of [[240, 33, k[7]], [212, 53, k[8]], [238, 53, k[6]]]) part(p, (l) => l.poly([[x - 2, y - 2], [x + 6, y], [x + 13, y - 1], [x + 17, y - 4], [x + 13, y + 4], [x + 1, y + 4]], c), ink);
  part(p, (l) => l.rect(206, 32, 6, 6, k[8]).rect(207, 33, 4, 2, amber), ink);
  p.rect(225, 17, 1, 10, ink); part(p, (l) => l.rect(221, 27, 9, 2, k[4]).rect(222, 29, 7, 9, lamp).rect(224, 31, 3, 6, glow).rect(221, 38, 9, 2, k[4]), ink);

  // The child on a box, with a boat of the same lines on a stool.
  p.oval(232, 106, 26, 3, k[1]);
  part(p, (l) => l.rect(231, 88, 20, 17, k[5]).rect(231, 88, 20, 1, k[7]).rect(231, 93, 20, 1, k[3]).rect(231, 99, 20, 1, k[3]), ink);
  part(p, (l) => l.rect(203, 88, 21, 3, k[7]).line([[206, 91], [204, 105]], k[6], 2).line([[221, 91], [223, 105]], k[6], 2), ink);
  part(p, (l) => l.poly([[202, 81], [208, 83], [217, 83], [224, 78], [220, 88], [206, 88]], lamp).line([[204, 85], [221, 84]], amber).line([[202, 81], [208, 83], [217, 83], [224, 78]], glow), ink);
  part(p, (l) => l.line([[240, 88], [229, 89], [228, 103]], k[3], 5).rect(222, 102, 8, 3, k[1]), ink);
  part(p, (l) => l.blob([[234, 90], [234, 76], [239, 71], [246, 72], [250, 80], [250, 90]], k[8]).each((c, x) => (x > 245 ? k[7] : c)).line([[240, 77], [231, 82], [224, 79]], k[8], 4).oval(223, 78, 1.6, 1.6, skin), ink);
  part(p, (l) => l.oval(239, 65, 6, 6, skin).blob([[234, 61], [238, 57], [245, 58], [248, 64], [246, 71], [242, 70], [242, 63]], k[2]), ink); p.rect(235, 65, 1, 2, ink).rect(236, 68, 2, 1, amber).rect(233, 66, 1, 1, skin);
  return p;
};
