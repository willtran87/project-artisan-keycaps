// Our own: the evening the colours were switched on, and somebody on the roof who has to hold the aerial.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'A mast sending rings of colour over a valley at night, and somebody on a roof holding up the aerial.';

const ink = '#010810', night = ['#010c15', '#04141f', '#081d2b', '#0d2838', '#143648', '#1e4a5c'], blue = shades('#87d7da'), red = shades('#a8505c'), gold = shades('#c9a91f'), skin = '#d9a98c';

/** Merge the shades that are nearest to each other, the rarer into the commoner, until `n` are left. */
function fewer(p, n) {
  const list = p.colours().map(([c]) => c), rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), to = {};
  while (list.length > n) { let best = [1e9]; list.forEach((a, i) => list.slice(0, i).forEach((b) => { const x = rgb(a), y = rgb(b), d = x.reduce((s, v, k) => s + (v - y[k]) ** 2, 0); if (d < best[0]) best = [d, i, b]; })); to[list[best[1]]] = best[2]; list.splice(best[1], 1); }
  return p.each((c) => { while (to[c]) c = to[c]; return c; });
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night[0], night[1], night[2], night[3]], (x, y) => y / 78, { soft: 0.6 }));
  stars(p, 60, [blue[2], blue[5], night[5]], 6, (x, y) => y < 60);
  // The rings, blue, red and yellow in turn, fainter the further they have gone.
  const mx = 196, my = 17;
  for (let y = 0; y < 90; y++) for (let x = 0; x < w; x++) {
    const r = Math.hypot(x - mx + 0.5, y - my + 0.5), k = Math.floor((r - 9) / 11), f = (r - 9) - k * 11;
    if (k < 0 || f > (k < 4 ? 4 : k < 9 ? 3 : 2) || k > 15) continue;
    const c = [blue, red, gold][k % 3], sky = night[1];
    p.dot(x, y, k < 3 ? c[4] : k < 6 ? c[3] : k < 9 ? c[2] : k < 12 ? mix(c[2], sky, 0.35) : mix(c[2], sky, 0.62));
  }
  hills(p, 66, 11, 48, night[2], 7);
  hills(p, 76, 9, 40, (x, y, top) => (y === top ? night[4] : night[3]), 2);

  // The hill with the mast on it: a lattice, three stays, and a hut with the light on.
  part(p, (l) => l.blob([[116, 122], [138, 94], [164, 80], [196, 74], [228, 79], [252, 90], [276, 96], [276, 122]], bands([night[3], night[2], night[2], night[1]], (x, y) => (y - 74) / 40, { soft: 0.5 })).rim((c, x, y) => (y < 100 ? night[5] : c)), ink);
  for (const [x, y] of [[150, 90], [240, 87], [170, 84]]) p.line([[196, 34], [x, y]], night[4]);
  part(p, (l) => {
    l.line([[196, 24], [186, 78]], blue[5]).line([[196, 24], [206, 78]], blue[3]);
    for (let y = 30; y < 77; y += 8) { const a = (y - 24) * 0.185, b = (y - 16) * 0.185; l.line([[196 - a, y], [196 + b, y + 8]], blue[2]).line([[196 + a, y], [196 - b, y + 8]], blue[2]).line([[196 - a, y], [196 + a, y]], blue[4]); }
    l.rect(196, 9, 1, 18, blue[6]).rect(193, 24, 7, 1, blue[5]).rect(194, 14, 5, 1, blue[5]).rect(194, 19, 5, 1, blue[5]);
  }, ink);
  p.oval(196, 8, 2, 2, red[5]).dot(195, 7, '#ffe3d8').rect(191, 46, 2, 2, red[5]).rect(200, 46, 2, 2, red[5]);
  part(p, (l) => l.rect(214, 70, 22, 13, blue[2]).rect(214, 70, 3, 13, blue[3]).poly([[211, 70], [216, 64], [234, 64], [239, 70]], red[3]).rect(216, 64, 18, 1, red[5]).rect(219, 73, 5, 5, gold[5]).rect(221, 73, 1, 5, ink).rect(228, 74, 5, 9, night[2]), ink);
  p.curve([[230, 84], [226, 90], [234, 95], [236, 101], [222, 107], [214, 118]], night[4], [2, 3, 5, 8]);
  // Sheep, who can take it or leave it.
  for (const [x, y, f] of [[176, 97, 1], [193, 104, -1], [166, 108, 1]]) part(p, (l) => l.rect(x - 3, y + 2, 1, 4, blue[2]).rect(x + 3, y + 2, 1, 4, blue[2]).oval(x, y, 5, 3, blue[5]).each((c, u, v) => (c === blue[5] && v > y + 1 ? blue[3] : (u + v * 2) % 5 === 0 && c === blue[5] ? blue[6] : c)).rect(x + f * 6 - 1, y - 2, 3, 4, night[2]).dot(x + f * 6 + f, y - 1, gold[5]), ink);

  // The village in the valley. Every house has its set on, and every set has a colour.
  const house = (x, y, n, c, roof = red) => {
    part(p, (l) => l.rect(x, y - n * 0.6, n, n * 0.6, night[4]).rect(x, y - n * 0.6, Math.max(1, n >> 3), n * 0.6, night[5]).poly([[x - 1.5, y - n * 0.6], [x + n * 0.2, y - n], [x + n * 0.8, y - n], [x + n + 0.5, y - n * 0.6]], roof[1]).line([[x + n * 0.2, y - n], [x + n * 0.8, y - n]], roof[3]), ink);
    const u = Math.max(2, Math.round(n / 4.5)); p.rect(x + n * 0.18, y - n * 0.42, u, u, c[5]).rect(x + n * 0.6, y - n * 0.42, u, u, c[4]);
    const a = Math.round(x + n * 0.7), t = Math.round(y - n - 7); p.rect(a, t, 1, 8, blue[3]).rect(a - 3, t, 7, 1, blue[3]).rect(a - 2, t + 2, 5, 1, blue[3]);
  };
  house(97, 82, 11, gold); house(116, 80, 10, blue); house(134, 84, 11, red); house(106, 95, 15, blue, gold); house(132, 101, 17, gold); house(252, 103, 16, blue);

  // Our roof, from the garden side: tiles, a chimney, and the wall under it.
  part(p, (l) => l.rect(8, 92, 78, 30, night[4]).rect(8, 92, 3, 30, night[5]).rect(8, 92, 78, 3, night[2]), ink);
  part(p, (l) => l.rect(16, 48, 11, 22, red[2]).rect(16, 48, 3, 22, red[3]).rect(14, 46, 15, 4, red[3]).rect(14, 46, 15, 1, red[5]), ink);
  p.curve([[21, 43], [19, 36], [22, 29], [19, 21], [21, 14]], night[4], [2, 4, 5, 3]);
  part(p, (l) => {
    l.poly([[8, 66], [80, 66], [96, 94], [-6, 94]], red[2]);
    for (let j = 0; j < 7; j++) { const y = 67 + j * 4; l.each((c, x, v) => (v === y + 3 ? red[1] : v >= y && v < y + 3 && (x + (j % 2) * 4) % 8 === 0 ? red[1] : v === y && (x + (j % 2) * 4) % 8 < 4 && x < 60 ? red[3] : c)); }
    l.rect(8, 65, 73, 2, red[4]).rect(8, 65, 73, 1, red[5]);
  }, ink);
  // Two windows. In one is the set they are all looking at, out of the other comes advice.
  part(p, (l) => l.rect(17, 97, 25, 16, gold[5]).rect(29, 97, 1, 16, ink), blue[2]);
  p.rect(20, 103, 8, 7, ink).rect(21, 104, 2, 4, blue[4]).rect(23, 104, 2, 4, red[4]).rect(25, 104, 2, 4, gold[3]).rect(21, 110, 1, 3, ink).rect(26, 110, 1, 3, ink);
  part(p, (l) => l.oval(35, 106, 2, 3, night[2]).rect(32, 109, 7, 4, night[2]));
  part(p, (l) => l.rect(56, 97, 20, 16, gold[5]), blue[2]);
  part(p, (l) => l.rect(62, 105, 9, 8, blue[4]).line([[70, 106], [77, 102], [80, 97]], blue[4], 3).oval(80, 96, 1, 1, skin).oval(66, 101, 3, 4, skin).oval(66, 98, 3, 2, '#5b3a35').oval(63, 97, 2, 2, '#5b3a35').dots([[67, 101], [65, 101]], ink).rect(66, 103, 2, 1, ink), ink);

  // The one who has to stand there.
  part(p, (l) => { l.rect(62, 12, 1, 54, blue[5]); for (const [y, n] of [[14, 15], [18, 13], [22, 11], [26, 9]]) l.rect(63 - n, y, n * 2, 1, blue[5]).rect(63 - n, y, 2, 1, blue[6]); }, ink);
  part(p, (l) => l.line([[50, 50], [45, 58], [44, 64]], night[5], 5).line([[52, 50], [55, 58], [57, 64]], blue[2], 5).rect(41, 63, 6, 3, gold[3]).rect(55, 63, 6, 3, gold[3]), ink);
  part(p, (l) => l.blob([[45, 38], [51, 34], [57, 38], [56, 52], [46, 52]], gold[4]).each((c, x) => (x > 53 ? gold[2] : x < 48 ? gold[5] : c)), ink);
  part(p, (l) => l.line([[55, 39], [59, 36], [62, 32]], gold[3], 4).line([[48, 39], [55, 43], [62, 41]], gold[5], 4).oval(62, 31, 1.6, 1.6, skin).oval(62, 41, 1.6, 1.6, skin), ink);
  part(p, (l) => l.oval(51, 29, 4, 4, skin).blob([[46, 29], [47, 24], [52, 22], [56, 25], [54, 27], [49, 27]], '#5b3a35').dots([[53, 29], [51, 32], [52, 32]], ink), ink);
  return fewer(p, 45);
};
