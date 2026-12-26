// Our own: felt, while it is still on the sheep. There is room for a mouse.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A big grey sheep lying in the grass on a misty moor, with a mouse asleep in the wool on its back.';

const G = ['#1c1d20', '#2d2e31', '#3e4145', '#505459', '#64696d', '#787c80', '#8c8d91', '#a4a5a8', '#bcbdbf', '#d3d4d4', '#e6e6e4'], grass = ['#363d39', '#465049', '#58645b', '#6c796d'], red = shades('#b8574e'), gold = '#dfae4c', pink = '#d9a09a', heather = ['#6f6280', '#8b7c9b'];

export default (w, h) => {
  const p = new Pic(w, h, bands([G[8], G[9], G[9], G[10]], (x, y) => y / 34, { soft: 0.6 }));
  // The moor in the mist, a wall over the hill, and the rest of the flock.
  hills(p, 26, 11, 46, G[8], 5);
  hills(p, 36, 8, 36, (x, y, top) => (y - top > 9 ? G[8] : y - top > 6 && (x + y) % 2 ? G[8] : G[7]), 12);
  const ridge = (x) => Math.round(49 + 5 * Math.sin(x / 31 + 0.6) + 2 * Math.sin(x / 13));
  for (let x = 0; x < w; x++) { p.rect(x, ridge(x), 1, h, G[6]); const r = (x * 7) % 5; p.rect(x, ridge(x) - 5, 1, 6, x % 6 === 0 ? G[4] : G[5]).dot(x, ridge(x) - 5, r ? G[7] : G[4]).dot(x, ridge(x) - 2, (x + 3) % 6 ? G[5] : G[4]).dot(x, ridge(x) - 3, G[4]); }
  const far = (x, y, d) => part(p, (l) => l.oval(x, y, 5, 3, G[9]).rect(x - 3, y + 3, 1, 3, G[2]).rect(x + 3, y + 3, 1, 3, G[2]).rect(x + d * 6 - 1, y - 3, 3, 4, G[2]).rect(x - 3, y + 1, 7, 2, G[7]), G[4]);
  far(16, 36, -1); far(33, 42, 1); far(184, 31, -1); far(192, 42, 1);
  hills(p, 62, 4, 40, (x, y, top) => (y === top ? grass[3] : bands([grass[2], grass[2], grass[1]], (a, b) => (b - 58) / 30, { soft: 0.6 })(x, y)), 3);
  for (let i = 0; i < 46; i++) { const x = Math.floor(hash(i, 1, 2, 5) * w), y = 65 + Math.floor(hash(i, 2, 2, 5) * 20); p.dots([[x, y], [x + 1, y - 1], [x + 1, y - 2], [x + 3, y], [x + 3, y - 1]], i % 3 ? grass[1] : grass[3]); }

  // The sheep. First its shape, then curls of wool laid on it row by row, light above and dark below.
  p.oval(108, 79, 78, 5, grass[0]);
  part(p, (l) => l.line([[78, 77], [58, 80], [46, 80]], G[1], [7, 6, 5]).line([[142, 78], [160, 81], [170, 81]], G[1], [7, 6, 5]).rect(43, 80, 5, 3, G[0]).rect(168, 81, 5, 3, G[0]), G[0]);
  const shape = p.layer().blob([[42, 66], [44, 46], [58, 28], [82, 18], [112, 15], [142, 20], [164, 33], [176, 52], [174, 70], [156, 79], [104, 81], [58, 79]], G[5]);
  part(p, (l) => {
    for (let y = 17, r = 0; y < 78; y += 7, r++) for (let x = 36 + (r % 2) * 6; x < 184; x += 12) {
      const a = Math.round(x + (hash(x, r, 1, 2) - 0.5) * 5), b = Math.round(y + (hash(x, r, 2, 2) - 0.5) * 2); if (!shape.has(a, b)) continue;
      const lit = ((a - 40) / 140) * 1.9 + ((b - 14) / 66) * 4.2 + (hash(x, r, 3, 2) - 0.5) * 0.5, k = Math.max(4, Math.min(9, Math.round(9.3 - lit)));
      l.oval(a, b, 8, 7, G[k - 1]).oval(a, b + 1, 7, 6, G[k]).curve([[a - 6, b - 1], [a - 3.4, b - 4], [a + 1.6, b - 4.4]], G[Math.min(10, k + 1)]).curve([[a + 3, b - 1], [a + 2, b + 1.6], [a - 1, b + 1.4], [a - 1.4, b - 0.6]], G[k - 1]);
      
    }
  }, G[1]);

  // Its face: long, dark and patient. Ears out to the sides, a woolly fringe, a tag.
  part(p, (l) => l.blob([[34, 42], [24, 39], [15, 43], [18, 49], [28, 49], [36, 47]], G[2]).blob([[60, 42], [70, 38], [79, 42], [76, 48], [66, 49], [58, 47]], G[2]).blob([[31, 44], [24, 42], [19, 44], [26, 46]], pink).blob([[63, 44], [70, 41], [75, 43], [68, 46]], pink), G[0]);
  const face = part(p, (l) => l.blob([[33, 40], [47, 34], [61, 40], [60, 54], [55, 67], [47, 71], [39, 67], [34, 54]], G[2]), G[0]);
  face.each((c, x, y) => (c !== G[2] ? c : x > 55 - (y > 58 ? (y - 58) * 0.4 : 0) ? G[1] : x < 41 + (y > 56 ? (y - 56) * 0.4 : 0) && x > 35 ? G[3] : c)); p.put(face);
  part(p, (l) => { for (const [x, y, r] of [[37, 37, 5], [57, 37, 5], [43, 33, 6], [52, 33, 6], [47, 38, 5]]) l.oval(x, y, r, r * 0.8, G[8]).oval(x + 1, y + 1, r * 0.6, r * 0.45, G[7]).curve([[x - r + 1, y - 1], [x - 1, y - r * 0.7], [x + 2, y - r * 0.6]], G[10]); }, G[1]);
  p.line([[37, 50], [40, 52], [44, 51]], G[0]).line([[50, 51], [54, 52], [57, 50]], G[0]).line([[37, 49], [40, 51], [44, 50]], G[6]).line([[50, 50], [54, 51], [57, 49]], G[6]);
  p.rect(43, 63, 3, 2, G[0]).rect(49, 63, 3, 2, G[0]).curve([[42, 67], [45, 68], [47, 66], [50, 68], [53, 67]], G[0]).rect(47, 64, 1, 3, G[0]);
  part(p, (l) => l.rect(71, 45, 5, 5, gold).rect(72, 47, 3, 1, G[2]), G[0]);
  // A stalk it has not finished.
  p.curve([[50, 68], [58, 70], [66, 67]], grass[3]).dots([[66, 66], [67, 66], [67, 65], [68, 65]], gold);

  // The mouse, tucked in under a bit of felt.
  part(p, (l) => l.oval(119, 17, 13, 3, G[7]), null);
  part(p, (l) => l.curve([[133, 15], [140, 13], [143, 17], [149, 16]], pink, 1), null);
  part(p, (l) => l.blob([[108, 15], [111, 9], [119, 6], [129, 8], [135, 16], [122, 18]], G[8]).oval(107, 12, 5, 4, G[9]).poly([[103, 11], [98, 15], [105, 16]], G[9]).oval(108, 7, 3, 3, G[8]).oval(112, 7, 3, 3, G[9]).oval(112, 7, 1, 1, pink), G[1]);
  part(p, (l) => l.blob([[116, 17], [115, 9], [122, 5], [131, 7], [137, 14], [136, 18]], red[4]).line([[116, 10], [122, 6], [130, 7]], red[6]).line([[120, 17], [121, 9]], red[2]).line([[127, 17], [128, 8]], red[2]).line([[116, 13], [135, 13]], red[3]), G[1]);
  p.line([[104, 12], [106, 12]], G[0]).dot(98, 15, pink);
  for (const [x, y, n] of [[92, 5, 4], [84, 1, 3]]) p.rect(x, y, n, 1, G[4]).rect(x, y + n - 1, n, 1, G[4]).line([[x + n - 1, y], [x, y + n - 1]], G[4]);

  // Heather and long grass in front.
  for (const [x, n] of [[4, 5], [22, 4], [92, 4], [122, 5], [184, 6]]) for (let i = 0; i < n; i++) { const a = x + i * 3, t = 76 + ((i * 5) % 4) - (i % 2) * 3; p.curve([[a, 87], [a + 1, t + 4], [a + (i % 2 ? 2 : -1), t]], grass[0]); p.rect(a + (i % 2 ? 2 : -1), t - 2, 2, 5, heather[i % 2]).dot(a + (i % 2 ? 1 : 0), t, heather[1]); }
  return p;
};
