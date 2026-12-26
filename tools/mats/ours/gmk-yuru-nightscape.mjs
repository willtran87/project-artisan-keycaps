// Our own: the night seen from inside the tent, which is the sensible side.
import { Pic, bands, noise } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Looking out of a tent at falling stars over snowy mountains, with warm socks and a stove by the door.';

const { hypot, max, min, round, sin } = Math;
const black = '#111013', night = ['#111013', '#1a1522', '#231b2f', '#33264a', '#4a3364', '#724a8a', '#9a72b0'], snow = ['#c9c9d6', '#e9e8f0', '#9b97b4', '#6e6790'], lamp = ['#f6dc9a', '#e2a65a', '#a8655a'];

/** A snowy peak. `c` is lit, lit rib, shaded rib, shaded. */
function peak(p, x, top, foot, left, right, c, seed) {
  for (let y = top; y < foot; y++) {
    const d = y - top, t = d / (foot - top), jag = (s) => (noise(d / 5, seed * 3 + s, seed) - 0.5) * 7 * min(1, t * 5), a = round(x - left * t ** 1.1 + jag(1)), b = round(x + right * t ** 1.1 + jag(2)), spine = x + 4 * sin(d / 7 + seed) * min(1, t * 3) + d * 0.1;
    for (let u = a; u <= b; u++) { const lit = u < spine, q = lit ? (u - x) + d * left / (foot - top) : (x - u) + d * right / (foot - top), rib = noise(q / 4, d / 15, seed + (lit ? 1 : 2)); p.dot(u, y, lit ? (rib > 0.55 ? c[1] : c[0]) : rib > 0.58 ? c[2] : c[3]); }
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night[0], night[1], night[2], night[3], night[4], night[5]], (x, y) => (y - 4) / 74, { soft: 0.5 }));
  stars(p, 200, [snow[0], snow[1], snow[3]], 11, (x, y) => y < 60);
  // Falling stars, all from the same corner of the sky.
  for (const [x, y, n] of [[88, 34, 22], [104, 17, 15], [150, 13, 24], [184, 40, 14], [74, 50, 11]]) { p.line([[x, y], [x + n, y - n * 0.6]], night[5]).line([[x, y], [x + n * 0.55, y - n * 0.33]], snow[0]).line([[x, y], [x + 2, y - 1]], '#ffffff', 2); }
  peak(p, 86, 46, 84, 36, 40, [night[6], night[5], night[4], night[3]], 3);
  peak(p, 196, 50, 84, 44, 40, [night[6], night[5], night[4], night[3]], 9);
  peak(p, 146, 27, 86, 56, 44, [snow[1], snow[0], snow[2], snow[3]], 6);
  // Snow in front of them, firs, and the neighbours' tent with its light on.
  for (let x = 0; x < w; x++) { const y = round(80 + 2.5 * sin(x / 17) + 1.5 * sin(x / 6)); for (let j = y; j < h; j++) p.dot(x, j, j - y < 2 ? snow[0] : j - y < 9 || (j - y < 12 && (x + j) % 2) ? snow[2] : snow[3]); }
  for (const [x, y, n] of [[66, 83, 24], [74, 84, 17], [82, 82, 12], [186, 82, 13], [193, 84, 22], [201, 83, 28], [172, 80, 9]]) { const k = round(n / 5); for (let i = 0; i < k; i++) { const t = y - n + i * n / k, r = 1 + (i + 1) / k * n * 0.26; p.poly([[x + 0.5, t], [x + r + 1, t + n / k * 1.5], [x - r, t + n / k * 1.5]], (u) => (u > x ? night[1] : night[2])).line([[x, t + 1], [x - r * 0.8, t + n / k * 1.3]], snow[2]); } }
  part(p, (l) => l.blob([[129, 91], [131, 83], [137, 79], [144, 83], [146, 91]], lamp[1]).each((c, x) => (x > 141 ? lamp[2] : x < 134 ? lamp[0] : c)).poly([[137, 83], [141, 91], [134, 91]], lamp[0]), night[1]);
  p.rect(125, 92, 26, 1, lamp[2]).rect(131, 94, 14, 1, snow[2]);

  // The stove outside the door, with a pot on it.
  part(p, (l) => l.rect(160, 100, 22, 3, snow[3]).line([[163, 103], [159, 108]], snow[2]).line([[179, 103], [183, 108]], snow[2]).rect(166, 95, 10, 5, night[4]).rect(166, 95, 10, 1, lamp[1]), black);
  part(p, (l) => l.rect(159, 82, 24, 12, night[6]).rect(159, 82, 5, 12, snow[2]).rect(178, 82, 5, 12, night[5]).rect(157, 80, 28, 3, snow[0]).rect(169, 77, 4, 3, night[2]), black);
  part(p, (l) => l.line([[185, 86], [193, 83]], night[3], 2), black);
  p.curve([[164, 77], [161, 71], [166, 66], [163, 59]], snow[1]).curve([[178, 76], [181, 69], [177, 63]], snow[0]);

  // The tent round us: cloth with the lantern's light on it, seams, and a door rolled to both sides.
  const door = [[56, 118], [57, 78], [66, 42], [86, 14], [112, -4], [150, -4], [178, 14], [198, 42], [207, 78], [208, 118]], lx = 27, ly = 36, warm = ['#e2a65a', '#bd7a5e', '#93566a', night[5], night[4], night[3], night[2]], hole = p.layer().poly(door, black), cloth = p.layer();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!hole.has(x, y)) { const d = hypot(x - lx, (y - ly) * 1.1), k = d < 17 ? 0 : d < 27 ? 1 : d < 42 ? 2 : d < 72 ? 3 : d < 150 ? 4 : d < 212 ? 5 : 6, edge = [17, 27, 42, 72, 150, 212, 999][k]; cloth.dot(x, y, warm[edge - d < 2.4 && (x + y) % 2 ? k + 1 : k]); }
  p.put(cloth);
  for (const c of [[[62, -2], [30, 40], [8, 118]], [[202, -2], [232, 44], [252, 118]]]) p.curve(c, night[2]).curve(c.map(([x, y]) => [x + 1, y]), night[6]);
  for (let y = 4; y < 112; y += 8) for (const s of [0, 1]) { const x = s ? 206 + (y / 112) ** 1.2 * 44 : 58 - (y / 112) ** 0.9 * 50; p.rect(round(x) + (s ? 3 : -3), y, 2, 1, night[2]); }
  // The rolled cloth on each side of the door, and its ties.
  for (const s of [0, 1]) {
    const at = (list) => list.map(([x, y]) => [s ? 264 - x : x, y]);
    part(p, (l) => l.curve(at([[112, -4], [86, 14], [66, 42], [57, 78], [56, 100]]), s ? night[4] : night[5], [5, 7, 9, 9, 8]).curve(at([[108, -3], [83, 14], [63, 42], [54, 78], [53, 100]]), s ? night[5] : night[6], [1.6, 2.4, 2.4, 2]), black);
    for (const [x, y] of at([[76, 25], [59, 64]])) part(p, (l) => l.rect(x - 5, y, 11, 2, lamp[1]).line([[x, y + 2], [x - 3, y + 8]], lamp[1]).line([[x, y + 2], [x + 3, y + 7]], lamp[2]), black);
  }

  // The floor, and a rug on it.
  part(p, (l) => l.blob([[-20, 104], [40, 103], [130, 106], [220, 103], [280, 104], [280, 140], [-20, 140]], night[3]).each((c, x, y) => (y < 106 + (x % 2) && x < 120 ? night[5] : x > 190 ? night[2] : c)), black);

  // The lantern on its string.
  p.line([[27, 0], [27, 20]], black);
  part(p, (l) => l.ring(27, 24, 5, 5, night[2]).rect(21, 27, 13, 3, night[6]).rect(20, 44, 15, 4, night[6]).rect(30, 27, 4, 3, night[4]).rect(30, 44, 5, 4, night[4]).rect(21, 30, 13, 14, lamp[0]).rect(25, 33, 5, 9, '#ffffff').rect(23, 30, 1, 14, night[3]).rect(31, 30, 1, 14, night[3]), black);

  // Books, a flask, and a cup of something.
  const book = (x, y, n, c, d) => part(p, (l) => l.rect(x, y, n, 5, c).rect(x, y, n, 1, d).rect(x + n - 3, y + 1, 3, 3, snow[0]), black);
  book(4, 106, 34, night[5], night[6]); book(7, 100, 29, lamp[2], lamp[1]); book(5, 94, 27, snow[3], snow[2]);
  part(p, (l) => l.rect(12, 85, 10, 8, snow[1]).rect(12, 85, 3, 8, '#ffffff').rect(19, 85, 3, 8, snow[0]).ring(23, 88, 2, 2, snow[0]), black);
  p.curve([[15, 82], [17, 78], [14, 74], [17, 69]], lamp[0]);
  part(p, (l) => l.rect(43, 86, 10, 24, night[6]).rect(43, 86, 3, 24, snow[2]).rect(50, 86, 3, 24, night[4]).rect(44, 80, 8, 6, snow[0]).rect(43, 92, 10, 2, lamp[1]), black);

  // Two feet in thick socks. One of them has had enough of its sock.
  const sock = (x, y, s) => {
    const l = part(p, (q) => q.blob([[x - 6, y + 40], [x - 6, y + 27], [x - 9 + s * 3, y + 13], [x - 8 + s * 6, y + 4], [x + s * 8, y], [x + 8 + s * 6, y + 4], [x + 9 + s * 3, y + 13], [x + 6, y + 27], [x + 6, y + 40]], snow[1]), black);
    l.each((c, u, v) => { if (c === black) return c; const m = x + s * max(0, 27 - (v - y)) * 0.3, k = v - y + round(((u - m) / 5) ** 2 * 0.7), dark = u > m + 4; return k < 7 ? (dark ? night[5] : night[6]) : k % 8 < 3 ? (dark ? lamp[2] : lamp[1]) : dark ? snow[0] : u < m - 5 ? '#ffffff' : c; });
    p.put(l);
  };
  sock(88, 72, -1); sock(107, 72, 1);
  part(p, (l) => l.oval(116, 74, 3.2, 3.2, '#e8b99a').rect(114, 72, 3, 2, '#f7dccb'), black);
  part(p, (l) => l.blob([[70, 120], [73, 106], [84, 103], [98, 105], [112, 103], [123, 106], [126, 120]], night[5]).each((c, x, y) => (y < 107 ? night[6] : (x - 98) % 13 === 0 ? night[4] : x > 118 ? night[4] : c)).rect(97, 105, 2, 12, lamp[1]), black);

  // The dog has the good blanket.
  part(p, (l) => l.blob([[206, 108], [214, 102], [238, 100], [262, 102], [266, 116], [206, 116]], lamp[2]).each((c, x, y) => ((x + y) % 9 < 2 ? lamp[1] : c)), black);
  const dog = part(p, (l) => l.blob([[216, 104], [214, 94], [222, 84], [236, 79], [250, 82], [258, 92], [257, 104], [246, 109], [226, 109]], snow[1]), black);
  dog.each((c, x, y) => (c === black ? c : x > 248 + (y - 90) * -0.1 || y > 103 ? snow[2] : x > 240 || y > 99 ? snow[0] : c)); p.put(dog);
  for (const [x, y] of [[230, 86], [237, 84], [244, 87], [236, 91], [246, 94]]) p.line([[x, y], [x + 3, y + 1]], snow[2]);
  p.curve([[242, 89], [237, 97], [241, 106]], snow[3]);
  part(p, (l) => l.blob([[213, 99], [218, 93], [226, 92], [232, 97], [233, 105], [227, 109], [216, 109], [207, 109], [203, 106], [206, 102]], snow[1]).each((c, x, y) => (y > 106 ? snow[0] : c)), black);
  part(p, (l) => l.blob([[222, 94], [228, 91], [235, 96], [236, 105], [231, 109], [227, 103]], night[6]).each((c, x) => (x > 231 ? night[5] : c)), black);
  p.curve([[214, 101], [217, 103], [220, 101]], black).rect(203, 103, 3, 3, black).line([[206, 107], [213, 107]], snow[3]);
  return p;
};
