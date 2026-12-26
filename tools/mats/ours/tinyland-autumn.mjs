// Our own: farmland in autumn seen from the air, with a balloon over it, and half a barn roof painted purple so far.
import { Pic, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A striped balloon over small autumn fields, a river and an orchard, and a barn roof being painted purple.';

const ink = '#4b2a33', grass = ['#8f7c36', '#a8923d', '#bda649', '#d3bd55', '#dfcd72', '#ebdc92'], water = ['#4d87a8', '#64a3c2', '#7fbdd6', '#a4d5e4', '#dff2f2'], red = shades('#d9534f'), rose = shades('#d3aeb0'), orange = shades('#eda24f'), earth = ['#8a5a45', '#9c6b50', '#b3805d', '#c4946c'], plum = shades('#8d6bb0'), cream = '#fbf0d8', leaf = ['#66702f', '#7f8a3a', '#99a24a'];

/** A tree in the old map style: a round crown lit from the top left, a trunk, and a shadow. */
const tree = (p, x, y, t, r = 7) => {
  p.oval(x + 3, y, r + 1, 2.4, grass[1]);
  part(p, (l) => l.rect(x - 1, y - 4, 3, 5, earth[0]).rect(x - 1, y - 4, 1, 5, earth[2]), ink);
  part(p, (l) => { l.oval(x - r * 0.4, y - r * 0.9, r * 0.65, r * 0.6, t[3]).oval(x + r * 0.45, y - r * 0.9, r * 0.65, r * 0.6, t[3]).oval(x, y - r * 1.5, r * 0.8, r * 0.75, t[4]); l.each((c, u, v) => (u > x + r * 0.5 || v > y - r * 0.55 ? t[2] : c)).oval(x - r * 0.3, y - r * 1.75, r * 0.35, r * 0.28, t[5]).dots([[x + 1, y - r * 1.2], [x + 2, y - r * 1.2], [x - r * 0.6, y - r * 0.9], [x - r * 0.6 + 1, y - r * 0.9 + 1], [x + r * 0.4, y - r * 0.8]], t[1]); }, ink);
};
/** Somebody small. */
const folk = (p, x, y, coat, hat, up = 0) => part(p, (l) => { l.rect(x, y - 8, 4, 2, hat).rect(x, y - 6, 4, 2, '#f0c8a0').rect(x - 1, y - 4, 6, 3, coat).rect(x, y - 1, 1, 1, ink).rect(x + 3, y - 1, 1, 1, ink); if (up) l.rect(x + (up > 0 ? 5 : -2), y - 7, 1, 3, coat); }, ink);

/** Merge the shades that are nearest to each other, the rarer into the commoner, until `n` are left. */
function fewer(p, n) {
  const list = p.colours().map(([c]) => c), rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), to = {};
  while (list.length > n) { let best = [1e9]; list.forEach((a, i) => list.slice(0, i).forEach((b) => { const x = rgb(a), y = rgb(b), d = x.reduce((s, v, k) => s + (v - y[k]) ** 2, 0); if (d < best[0]) best = [d, i, b]; })); to[list[best[1]]] = best[2]; list.splice(best[1], 1); }
  return p.each((c) => { while (to[c]) c = to[c]; return c; });
}

export default (w, h) => {
  const p = new Pic(w, h, grass[3]);
  // Meadow: broad lighter patches, and tufts.
  for (const [x, y, a, b] of [[40, 52, 40, 9], [150, 104, 34, 8], [232, 62, 36, 8], [150, 20, 24, 12]]) p.oval(x, y, a, b, grass[4]);
  for (let i = 0; i < 80; i++) { const x = Math.floor(hash(i, 1, 8, 1) * w), y = Math.floor(hash(i, 2, 8, 1) * h); p.dots([[x, y], [x + 1, y + 1], [x + 2, y]], i % 3 ? grass[2] : leaf[1]); }

  /** A field: its corners, its earth, the way its rows run, and a hedge round it. */
  const field = (pts, a, b, gap, tilt) => part(p, (l) => l.poly(pts, (x, y) => ((Math.floor(y + x * tilt) % gap + gap) % gap < 1 ? b : a)), leaf[0]);
  field([[-4, -4], [58, -4], [50, 34], [-4, 36]], grass[4], grass[2], 3, 0.1);
  field([[-4, 76], [44, 74], [56, 118], [-4, 118]], earth[2], earth[1], 4, -0.08);
  field([[156, 74], [262, 70], [262, 118], [150, 118]], leaf[1], leaf[0], 9, 0);

  // The road, and the river under it.
  const road = [[-6, 58], [40, 55], [80, 60], [118, 62], [160, 60], [210, 63], [266, 57]];
  p.curve(road, earth[1], 9).curve(road, earth[3], 7).curve(road.map(([x, y]) => [x, y - 1]), '#d9b189', 2);
  p.curve([[182, 46], [184, 54], [184, 60]], earth[3], 5);
  const river = [[122, -8], [132, 14], [118, 38], [114, 62], [128, 84], [120, 122]];
  p.curve(river, earth[1], 20).curve(river, water[1], 17).curve(river.map(([x, y]) => [x + 1, y]), water[2], 13);
  for (let i = 0; i < 26; i++) { const x = 104 + hash(i, 3, 8, 1) * 36, y = hash(i, 4, 8, 1) * h; for (let k = 0; k < 4; k++) if (p.get(Math.round(x + k), Math.round(y)) === water[2]) p.dot(x + k, y, i % 3 ? water[3] : water[4]); }
  part(p, (l) => { l.poly([[98, 54], [134, 55], [134, 69], [98, 68]], earth[3]); for (let x = 101; x < 134; x += 4) l.rect(x, 55, 1, 13, earth[1]); l.rect(98, 53, 37, 2, earth[2]).rect(98, 67, 37, 3, earth[1]).rect(98, 67, 37, 1, earth[3]); }, ink);
  // Bales on the stubble, and a horse that has done four furrows and would like a word.
  for (const [x, y] of [[10, 12], [30, 7], [21, 27], [42, 23]]) { p.oval(x + 3, y + 5, 9, 2, grass[1]); part(p, (l) => { l.rect(x - 6, y - 5, 11, 10, grass[4]).rect(x - 6, y - 5, 11, 2, grass[5]).rect(x - 6, y + 3, 11, 2, grass[1]).rect(x - 3, y - 5, 1, 10, grass[2]).rect(x, y - 5, 1, 10, grass[2]).oval(x + 5, y, 4, 5, grass[5]).ring(x + 5, y, 2, 3, grass[1]).rect(x + 5, y, 1, 1, grass[1]); }, ink); }
  part(p, (l) => l.rect(13, 88, 13, 6, earth[0]).rect(13, 88, 13, 2, earth[1]).rect(14, 94, 2, 4, earth[0]).rect(23, 94, 2, 4, earth[0]).poly([[24, 90], [28, 82], [33, 84], [33, 87], [29, 88], [27, 92]], earth[0]).rect(26, 82, 2, 6, ink).line([[13, 89], [10, 95]], ink, 2).rect(18, 87, 5, 2, red[4]), ink);
  p.line([[14, 91], [6, 97]], ink); part(p, (l) => l.rect(2, 95, 6, 3, plum[3]).poly([[5, 98], [9, 98], [7, 102]], water[3]), ink); folk(p, -1, 95, rose[4], cream);

  // The barn. The painter has got to the middle and is thinking it over.
  p.poly([[162, 48], [212, 48], [216, 40], [208, 30]], grass[1]);
  part(p, (l) => { l.rect(160, 31, 46, 17, red[3]).rect(160, 31, 46, 2, red[1]); for (let x = 163; x < 206; x += 4) l.rect(x, 33, 1, 15, red[2]); l.rect(176, 36, 14, 12, red[1]).rect(177, 37, 12, 11, earth[0]).line([[177, 37], [188, 47]], cream).line([[188, 37], [177, 47]], cream).rect(165, 37, 6, 5, cream).rect(166, 38, 4, 3, water[1]).rect(195, 37, 6, 5, cream).rect(196, 38, 4, 3, water[1]); }, ink);
  part(p, (l) => { l.poly([[163, 10], [203, 10], [209, 32], [157, 32]], (x, y) => { const mine = x > 184 + 3 * Math.sin(y * 0.9), t = mine ? plum : orange; return y < 12 ? t[5] : (y - 12) % 5 === 4 ? t[2] : (x + (Math.floor((y - 12) / 5) % 2) * 3) % 6 === 0 ? t[3] : t[4]; }); }, ink);
  part(p, (l) => l.rect(172, 5, 5, 9, rose[3]).rect(172, 5, 2, 9, rose[5]).rect(171, 4, 7, 2, rose[2]), ink);
  p.line([[180, 47], [185, 22]], cream).line([[184, 47], [189, 22]], cream); for (let y = 25; y < 47; y += 4) p.rect(Math.round(181 + (47 - y) * 0.2), y, 4, 1, cream);
  folk(p, 185, 24, water[1], cream, 1); p.rect(191, 15, 1, 5, earth[0]).rect(190, 13, 3, 3, plum[5]);

  // The orchard, with somebody's ladder, and trees by the river.
  for (const [x, y, t] of [[224, 22, red], [246, 20, orange], [234, 38, orange], [256, 38, red], [218, 52, rose]]) tree(p, x, y, t, 8);
  for (const [x, y, t] of [[106, 26, orange], [98, 45, red], [148, 38, rose], [146, 88, red], [143, 108, orange], [70, 112, rose]]) tree(p, x, y, t);
  part(p, (l) => l.rect(241, 47, 8, 4, earth[2]).rect(241, 47, 8, 1, earth[3]).rect(242, 45, 2, 2, red[4]).rect(245, 45, 2, 2, red[4]), ink); folk(p, 234, 50, orange[2], red[2]);

  // Pumpkins in their rows, a cart for them, and a scarecrow with friends.
  for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) { const x = 162 + i * 12 + (j % 2) * 5, y = 80 + j * 9; if ((i > 4 && i < 8 && j > 1) || (i === 3 && j < 2) || hash(i, j, 4, 4) < 0.12) continue; p.dots([[x - 4, y + 1], [x - 5, y], [x + 5, y - 2], [x + 6, y - 1]], leaf[2]); part(p, (l) => l.rect(x - 3, y - 1, 7, 4, orange[4]).rect(x - 2, y - 2, 5, 6, orange[4]).rect(x + 2, y - 1, 2, 4, orange[2]).rect(x - 1, y - 2, 1, 6, orange[3]).rect(x + 1, y - 2, 1, 6, orange[3]).rect(x - 2, y - 1, 1, 2, orange[6]).rect(x, y - 4, 2, 2, leaf[0]), ink); }
  part(p, (l) => l.rect(201, 78, 2, 16, earth[1]).rect(195, 82, 14, 2, earth[1]).rect(197, 82, 10, 7, plum[4]).rect(197, 86, 10, 1, plum[2]).rect(199, 76, 6, 5, grass[5]).poly([[196, 76], [208, 76], [204, 71], [200, 71]], earth[0]).dots([[200, 78], [203, 78]], ink), ink);
  for (const [x, y] of [[195, 79], [209, 79]]) part(p, (l) => l.rect(x - 1, y - 1, 3, 3, ink).dot(x + (x > 200 ? 2 : -2), y, orange[4]));
  part(p, (l) => { l.poly([[222, 96], [250, 96], [248, 107], [224, 107]], earth[2]).rect(222, 96, 28, 2, earth[3]).rect(224, 101, 24, 1, earth[0]); for (const [x, y] of [[226, 94], [232, 93], [238, 94], [244, 93], [235, 90], [241, 89]]) l.oval(x, y, 3, 3, orange[4]).rect(x - 1, y - 2, 1, 4, orange[6]).rect(x, y - 4, 1, 2, leaf[1]).ring(x, y, 3, 3, orange[2]); }, ink);
  for (const x of [228, 244]) part(p, (l) => l.oval(x, 108, 4, 4, earth[0]).oval(x, 108, 2, 2, earth[3]), ink);
  folk(p, 214, 107, red[4], grass[5], 1);

  // The shadow of the balloon, a dog that means to catch it, and sheep who do not.
  p.oval(88, 90, 17, 9, (x, y) => mix(p.get(x, y), '#5e4a3a', 0.35)).rect(86, 101, 5, 3, mix(grass[3], '#5e4a3a', 0.35));
  part(p, (l) => l.rect(66, 91, 7, 3, earth[1]).rect(72, 88, 4, 4, earth[1]).rect(76, 90, 1, 1, ink).rect(72, 88, 1, 3, earth[0]).dot(74, 89, ink).line([[65, 91], [63, 88]], earth[1]).rect(65, 94, 2, 1, earth[1]).rect(73, 94, 2, 1, earth[1]).rect(69, 91, 2, 3, cream), ink);
  for (const [x, y, f] of [[62, 66, 1], [76, 73, -1], [240, 68, -1]]) part(p, (l) => l.rect(x - 3, y + 2, 1, 2, ink).rect(x + 2, y + 2, 1, 2, ink).oval(x, y, 4, 2.4, cream).rect(x - 3, y + 2, 7, 1, rose[4]).rect(x + f * 5 - 1, y - 2, 3, 3, earth[0]), ink);
  folk(p, 116, 63, plum[4], red[4], -1);

  // The balloon, nearest to us, so biggest.
  const X = 80, Y = 25, R = 23;
  part(p, (l) => {
    l.line([[X - 12, Y + 17], [X - 5, Y + 32]], ink).line([[X + 12, Y + 17], [X + 5, Y + 32]], ink).line([[X, Y + 20], [X, Y + 32]], ink);
    l.poly([[X - R, Y - 4], [X + R, Y - 4], [X + 13, Y + 17], [X + 6, Y + 25], [X - 6, Y + 25], [X - 13, Y + 17]], red[4]).oval(X, Y - 4, R, 20, red[4]);
    l.each((c, x, y) => { if (c === ink && y > Y + 25) return c; const k = (x - X) / (y < Y - 4 ? Math.max(1, R * Math.sqrt(Math.max(0.02, 1 - ((y - Y + 4) / 20.4) ** 2))) : y < Y + 17 ? R - (y - Y + 4) * 0.48 : 13 - (y - Y - 17) * 0.87), n = Math.max(0, Math.min(6, Math.floor((Math.asin(Math.max(-1, Math.min(1, k))) / Math.PI + 0.5) * 7))), t = [red, [0, 0, rose[3], rose[4], cream, cream, cream], orange, [0, 0, rose[3], rose[4], cream, cream, cream], red, [0, 0, rose[3], rose[4], cream, cream, cream], orange][n]; return k > 0.62 ? t[2] : k > 0.2 || y > Y + 15 ? t[3] : k < -0.2 && y < Y - 6 ? t[5] : t[4]; });
    l.rect(X - 6, Y + 25, 13, 1, red[1]);
  }, ink);
  folk(p, X - 4, Y + 37, water[1], orange[2], -1); folk(p, X + 2, Y + 37, red[3], cream);
  part(p, (l) => { l.rect(X - 6, Y + 32, 13, 8, earth[2]).rect(X - 6, Y + 32, 13, 1, earth[3]); for (let y = Y + 34; y < Y + 40; y += 2) for (let x = X - 6 + (y % 4 ? 1 : 0); x < X + 7; x += 4) l.rect(x, y, 2, 1, earth[0]); }, ink);
  return fewer(p, 45);
};
