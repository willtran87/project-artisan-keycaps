// Our own: a band of pumpkins on a hay wagon, playing to a field of pumpkins.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'Two scarecrows with pumpkin heads and a crow play loud music on a hay wagon to a field of pumpkins.';

const orange = ['#5a1710', '#93260f', '#c23c14', '#e4541c', '#f0713a', '#fb9c5c', '#ffd49a'], brown = ['#150c0a', '#241712', '#3a2a22', '#553c30', '#76574a', '#a08072'], ink = '#150c0a', cream = '#f8e6c4', warm = '#ffdc7c', straw = ['#a8742c', '#d9a348', '#f3cf7a'], denim = shades('#5f6d7a'), leaf = shades('#6d7038');

/** A pumpkin with its ribs. `face` is 'grin' or 'shout', or nothing for one seen from behind. */
function pumpkin(p, x, y, r, face, c = orange) {
  part(p, (l) => {
    const k = r * 0.8;
    l.rect(x - 1, y - k - r * 0.36, Math.max(2, r / 4), r * 0.5, leaf[2]).dot(x - 1, y - k - r * 0.36, leaf[5]);
    for (const [dx, a, t] of [[0.66, 0.36, 2], [-0.66, 0.36, 3]]) l.oval(x + dx * r, y, a * r, k * 0.86, c[t]);
    for (const [dx, a, t] of [[0.36, 0.38, 3], [-0.36, 0.38, 4]]) l.oval(x + dx * r, y, a * r, k * 0.96, c[t]);
    l.oval(x, y, r * 0.34, k, c[4]).line([[x - r * 0.5, y - k * 0.6], [x - r * 0.6, y - k * 0.1]], c[5]).line([[x - r * 0.12, y - k * 0.8], [x - r * 0.17, y - k * 0.2]], c[5]);
    for (const s of [-1, 1]) l.line([[x + s * r * 0.26, y - k * 0.86], [x + s * r * 0.36, y], [x + s * r * 0.26, y + k * 0.86]], c[2]);
    l.each((v, i, j) => (j > y + k * 0.62 ? (v === c[4] || v === c[5] ? c[3] : c[2]) : v));
    if (face) {
      for (const s of [-1, 1]) l.poly([[x + s * r * 0.62, y + 1], [x + s * r * 0.36, y - r * 0.36], [x + s * r * 0.14, y + 1]], warm);
      if (face === 'grin') l.poly([[x - r * 0.6, y + r * 0.2], [x - r * 0.3, y + r * 0.3], [x - r * 0.1, y + r * 0.22], [x + r * 0.2, y + r * 0.32], [x + r * 0.6, y + r * 0.2], [x + r * 0.36, y + r * 0.56], [x, y + r * 0.44], [x - r * 0.36, y + r * 0.56]], warm);
      else l.oval(x, y + r * 0.4, r * 0.26, r * 0.2, warm);
    }
  }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([orange[2], orange[3], orange[3], orange[4], orange[5], orange[6]], (x, y) => y / 66, { soft: 0.6 }));
  // Clouds like torn paper, a low sun, and the farm a long way off.
  for (const [x, y, n] of [[-6, 9, 70], [96, 14, 58], [196, 8, 74], [40, 22, 40], [226, 24, 50]]) p.poly([[x, y], [x + n * 0.3, y - 3], [x + n * 0.7, y - 1], [x + n, y + 1], [x + n * 0.8, y + 3], [x + n * 0.5, y + 2], [x + n * 0.2, y + 4]], orange[2]);
  p.oval(142, 53, 25, 25, cream);
  hills(p, 66, 7, 48, orange[3], 3); hills(p, 73, 5, 36, orange[2], 7);
  p.poly([[240, 69], [240, 58], [247, 51], [254, 58], [254, 70]], orange[1]).rect(228, 60, 6, 12, orange[1]).oval(230.5, 59, 2.6, 2.6, orange[1]).rect(245, 61, 4, 3, warm);
  part(p, (l) => l.line([[12, 90], [14, 66], [10, 44], [16, 20]], brown[2], [7, 5, 3, 1]).line([[12, 56], [2, 40], [-2, 28]], brown[2], [3, 1]).line([[12, 48], [22, 34], [23, 22]], brown[2], [3, 1]).line([[17, 40], [28, 36]], brown[2]).line([[4, 42], [6, 30]], brown[2]));
  // The field, in furrows that all run to the sun.
  hills(p, 82, 2, 40, brown[3], 5);
  for (let i = -9; i < 16; i++) p.poly([[142 + i * 7, 82], [142 + i * 7 + 3, 82], [142 + i * 32 + 13, 116], [142 + i * 32, 116]], (x, y) => (p.get(x, y) === brown[3] ? brown[2] : null));

  // The wagon.
  part(p, (l) => { l.rect(26, 84, 214, 9, brown[4]).rect(26, 84, 214, 2, brown[5]).rect(26, 91, 214, 2, brown[3]); for (let x = 40; x < 238; x += 17) l.rect(x, 86, 1, 7, brown[2]); }, ink);
  for (const x of [54, 212]) part(p, (l) => { l.oval(x, 98, 12, 12, brown[3]).oval(x, 98, 9, 9, brown[1]); for (let i = 0; i < 4; i++) l.line([[x - 9 * Math.cos(i * 0.785), 98 - 9 * Math.sin(i * 0.785)], [x + 9 * Math.cos(i * 0.785), 98 + 9 * Math.sin(i * 0.785)]], brown[4], 2); l.oval(x, 98, 2.5, 2.5, brown[5]); }, ink);
  for (let i = 0; i < 62; i++) { const x = 27 + hash(i, 1, 4, 4) * 210; p.line([[x, 83], [x + hash(i, 2, 4, 4) * 6 - 3, 88 + hash(i, 3, 4, 4) * 5]], straw[i % 3]); }

  // Two amplifiers, one on the other, with their cable.
  part(p, (l) => { for (const y of [37, 60]) { l.rect(30, y, 29, 23, brown[2]).rect(30, y, 29, 1, brown[4]).rect(33, y + 6, 23, 14, brown[1]).rect(33, y + 2, 9, 2, cream); for (const i of [46, 50, 54]) l.rect(i, y + 2, 2, 2, orange[4]); for (const i of [39, 50]) l.oval(i, y + 13, 5, 5, brown[3]).oval(i, y + 13, 2, 2, brown[1]); l.line([[30, y + 22], [58, y + 22]], ink); } }, ink);
  p.curve([[58, 78], [66, 82], [74, 80], [82, 74]], ink);

  // The guitarist.
  part(p, (l) => l.line([[86, 60], [77, 72], [74, 81]], denim[3], 7).line([[92, 60], [99, 71], [104, 81]], denim[4], 7).rect(76, 70, 4, 2, straw[2]).rect(97, 69, 4, 2, straw[2]).line([[71, 82], [77, 82]], brown[2], 4).line([[102, 82], [109, 82]], brown[2], 4), ink);
  part(p, (l) => l.blob([[78, 44], [84, 41], [94, 41], [101, 45], [101, 62], [97, 66], [79, 65]], orange[1]).each((c, x, y) => ((x + 1) % 6 === 0 ? (y % 6 === 0 ? cream : brown[1]) : y % 6 === 0 ? brown[1] : c)).poly([[86, 41], [93, 41], [94, 64], [87, 64]], cream).line([[90, 47], [90, 58]], '#d8bf98'), ink);
  part(p, (l) => l.poly([[103, 56], [122, 35], [125, 38], [106, 60]], straw[0]).line([[105, 58], [123, 37]], cream).poly([[121, 35], [126, 27], [130, 30], [125, 39]], brown[4]).dots([[122, 31], [124, 28], [129, 34]], cream), ink);
  part(p, (l) => l.blob([[77, 66], [84, 60], [91, 63], [99, 56], [107, 55], [104, 61], [108, 66], [98, 70], [92, 77], [81, 77]], '#3f7f86').each((c, x, y) => (y > 71 ? '#2b5c66' : c)).poly([[88, 66], [100, 61], [101, 66], [91, 71]], cream).line([[87, 71], [106, 58]], ink), ink);
  part(p, (l) => l.line([[79, 47], [72, 57], [84, 64]], orange[1], 6).each((c, x, y) => ((x + y) % 5 === 0 ? brown[1] : c)).line([[84, 63], [90, 67]], straw[1], 3), ink);
  part(p, (l) => l.line([[100, 47], [109, 55], [113, 50]], orange[1], 6).each((c, x, y) => ((x + y) % 5 === 0 ? brown[1] : c)).line([[113, 45], [116, 49]], straw[1], 3), ink);
  part(p, (l) => { for (const [a, b, c] of [[77, 30, 0], [80, 34, 1], [101, 30, 0], [98, 34, 1], [75, 24, 2], [103, 24, 2]]) l.line([[a, b], [a + (a < 90 ? -5 : 5), b + 13]], straw[c], 2); }, ink);
  pumpkin(p, 89, 29, 14, 'grin');

  // The singer, on the microphone.
  part(p, (l) => l.line([[146, 84], [146, 57]], brown[5]).line([[138, 84], [146, 79], [154, 84]], brown[5]).line([[146, 57], [152, 51]], brown[5]).oval(154, 48, 3.4, 3.4, '#b9b0a8').line([[152, 47], [156, 47]], brown[4]).line([[152, 49], [156, 49]], brown[4]), ink);
  part(p, (l) => l.line([[149, 41], [152, 46]], straw[1]).line([[155, 41], [156, 46]], straw[1]).blob([[142, 33], [150, 26], [157, 26], [162, 30], [160, 38], [152, 41], [144, 40], [133, 46], [135, 40]], brown[2]).each((c, x, y) => (y > 37 ? brown[1] : c)).oval(158, 24, 5, 4.6, brown[2]).poly([[162, 20], [173, 17], [163, 24]], straw[1]).poly([[162, 25], [171, 28], [162, 28]], straw[0]).line([[144, 35], [152, 36], [156, 32]], brown[4]).rect(159, 22, 2, 2, cream), ink);
  for (const [x, y] of [[177, 15], [180, 22]]) p.line([[x, y], [x + 6, y + (y - 21) / 3]], ink);

  // The drummer, and the drums.
  part(p, (l) => l.blob([[190, 50], [197, 46], [209, 46], [216, 50], [217, 70], [189, 70]], brown[3]).each((c, x, y) => (y % 5 === 0 ? orange[3] : c)), ink);
  for (const [a, b, d, e, f, g] of [[192, 52, 181, 46, 184, 33], [214, 52, 226, 50, 233, 41]]) { part(p, (l) => l.line([[a, b], [d, e], [f, g]], brown[3], 5).each((c, x, y) => (y % 5 === 0 ? orange[3] : c)).oval(f, g, 2, 2, straw[1]), ink); }
  p.line([[184, 33], [194, 19]], ink, 3).line([[184, 33], [194, 19]], cream).line([[233, 41], [225, 34]], ink, 3).line([[233, 41], [225, 34]], cream);
  part(p, (l) => { for (const [a, b] of [[191, 27], [215, 27]]) l.line([[a, b], [a + (a < 200 ? -4 : 4), b + 13]], straw[1], 2).line([[a + 2, b - 4], [a + (a < 200 ? -3 : 7), b + 8]], straw[2], 1); }, ink);
  pumpkin(p, 203, 31, 13, 'shout');
  part(p, (l) => l.line([[175, 84], [175, 52]], brown[5]).oval(175, 50, 10, 1.6, straw[1], 0.12).line([[166, 48], [174, 49]], straw[2]).line([[232, 84], [232, 56]], brown[5]).oval(232, 55, 9, 1.6, straw[1], -0.12).line([[224, 55], [230, 54]], straw[2]), ink);
  const drum = (x, y, n, m) => part(p, (l) => l.rect(x, y, n, m, orange[2]).rect(x, y, 3, m, orange[4]).rect(x + n - 3, y, 3, m, orange[1]).oval(x + n / 2 - 0.5, y, n / 2 - 0.5, 1.6, cream).rect(x, y + m - 2, n, 1, brown[5]), ink);
  drum(180, 68, 16, 9); drum(214, 66, 16, 18);
  p.line([[188, 78], [184, 84]], ink).line([[188, 78], [192, 84]], ink);
  part(p, (l) => l.oval(204, 72, 13, 12, brown[5]).oval(204, 72, 11, 10, cream).oval(204, 72, 5, 5, orange[4]).oval(204, 72, 2, 2, brown[2]).line([[196, 65], [200, 62]], '#ffffff'), ink);

  // The crowd, all of them from behind. One has come in a woollen hat.
  for (const [x, y, r] of [[96, 100, 8], [122, 99, 7], [146, 101, 8], [172, 100, 8], [28, 102, 9], [240, 101, 9]]) pumpkin(p, x, y, r);
  for (const [x, y, r] of [[8, 109, 15], [72, 110, 13], [109, 112, 12], [134, 113, 11], [160, 112, 13], [190, 112, 14], [225, 111, 15], [256, 112, 12], [42, 112, 16]]) pumpkin(p, x, y, r);
  part(p, (l) => l.blob([[30, 104], [31, 96], [38, 90], [46, 90], [53, 96], [54, 104]], '#3f7f86').rect(29, 101, 27, 4, '#2b5c66').oval(42, 88, 3, 3, cream).each((c, x, y) => (y > 100 && x % 3 === 0 ? '#3f7f86' : c)), ink);
  return p;
};
