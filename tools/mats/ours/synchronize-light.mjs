// Our own: a rowing eight on a grey morning, all in time but for one, who has a reason.
import { Pic, bands, hash, mix } from '../kit.mjs';
import { glints, hills, part } from '../bits.mjs';

export const shows = 'Eight rowers on a misty river, seven in perfect time and one with a duck sitting on the oar.';

const ink = '#1f1f21', g = ['#2e2e2e', '#474748', '#6d6d6d', '#8f8f90', '#aaaaab', '#c4c4c4', '#d8d8d8', '#ebebeb', '#f8f8f7'], skin = ['#94857d', '#bfb0a7'], gold = ['#a9812f', '#e0b64a'], line = 72;
const { floor, round, sin } = Math;

/** One of the crew, sitting at x and looking left. `lost` is the one who has stopped. */
function rower(p, x, y, lost) {
  // Legs first, then the back and the arms, then the head.
  part(p, (l) => l.line([[x + 1, y - 2], [x - 6, y - 7], [x - 12, y - 1]], skin[0], [5, 4, 3]).line([[x + 3, y - 2], [x - 1, y - 4]], g[0], 5), ink);
  if (lost) {
    part(p, (l) => l.line([[x + 2, y - 3], [x + 3, y - 14]], g[7], [8, 8]).rect(x + 5, y - 15, 2, 13, g[5]), ink);
    part(p, (l) => l.line([[x + 1, y - 14], [x + 6, y - 9], [x + 11, y - 12]], skin[1], 3), ink);
    part(p, (l) => l.oval(x + 4, y - 21, 4, 4, skin[1]).poly([[x - 1, y - 21], [x, y - 26], [x + 7, y - 26], [x + 9, y - 22]], gold[1]).line([[x + 7, y - 22], [x + 11, y - 22]], gold[0]).rect(x, y - 22, 3, 4, gold[0]), ink).dot(x + 6, y - 20, ink).rect(x + 6, y - 18, 2, 1, ink);
    p.rect(x + 5, y - 21, 1, 2, ink).rect(x + 5, y - 18, 2, 1, skin[0]);
  } else {
    part(p, (l) => l.line([[x + 3, y - 3], [x + 6, y - 14]], g[7], [8, 8]).line([[x + 6, y - 3], [x + 9, y - 13]], g[5], 2).line([[x, y - 8], [x + 8, y - 6]], g[0], 1), ink);
    part(p, (l) => l.line([[x + 4, y - 14], [x - 3, y - 12], [x - 9, y - 10]], skin[1], 3), ink);
    part(p, (l) => l.oval(x + 6, y - 21, 4, 4, skin[1]).rect(x + 7, y - 22, 4, 5, g[1]).poly([[x + 1, y - 22], [x + 3, y - 26], [x + 9, y - 26], [x + 11, y - 22]], g[7]).line([[x - 1, y - 22], [x + 3, y - 22]], g[5]), ink);
    p.rect(x + 4, y - 21, 1, 2, ink);
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([g[5], g[6], g[6], g[7], g[7]], (x, y) => y / 46, { soft: 0.6 }));
  p.oval(46, 20, 12, 12, g[8]);
  // The far bank, paler the further it is.
  hills(p, 34, 7, 30, mix(g[6], g[5], 0.6), 3);
  const crown = (x, y, r, c) => { for (const [a, b, k] of [[0, 0, 1], [-0.8, 0.3, 0.7], [0.8, 0.35, 0.72], [0.1, -0.5, 0.7]]) p.oval(x + a * r, y + b * r, r * k, r * k * 0.9, c); p.rect(x, y, 2, 42 - y + 6, c); };
  for (const [x, y, r] of [[8, 30, 8], [72, 33, 6], [90, 30, 8], [106, 34, 6]]) crown(x, y, r, g[5]);
  // An old bridge, half gone in the mist, with somebody looking down from it.
  for (let x = 124; x < w; x++) { const t = (x - 124) % 46, top = 21 - round(4 * sin(((x - 124) / 180) * Math.PI)), a = (t - 23) / 17; for (let y = top; y < 47; y++) if (Math.abs(a) > 1 || y < 45 - 17 * Math.sqrt(1 - a * a)) p.dot(x, y, y === top ? g[6] : y === top + 4 ? g[3] : Math.abs(a) <= 1.13 && y > 27 ? g[3] : (y % 5 === 0 || (x + (floor(y / 5) % 2) * 5) % 11 === 0) && hash(floor(x / 11), floor(y / 5), 2, 2) > 0.5 ? g[3] : g[4]); }
  for (const x of [172, 180]) p.rect(x, 13, 5, 6, g[2]).rect(x + 1, 9, 3, 4, g[2]).rect(x - 1, 17, 7, 2, g[2]);
  part(p, (l) => l.oval(176, 6, 9, 4, g[3]).each((c, i, j) => (j > 6 ? null : c)).rect(176, 6, 1, 9, g[2]));
  crown(122, 27, 10, g[4]);
  hills(p, 46, 3, 26, g[4], 9);
  // Mist along the water.
  for (const [x, y, n] of [[-5, 41, 70], [40, 44, 90], [118, 40, 60], [150, 44, 110], [96, 38, 34]]) p.rect(x + 3, y, n - 6, 1, g[7]).rect(x, y + 1, n, 2, g[7]).rect(x + 5, y + 3, n - 12, 1, g[7]);

  // The river.
  p.rect(0, 48, w, h - 48, bands([g[7], g[6], g[6], g[5], g[5], g[4], g[3]], (x, y) => (y - 48) / 66, { soft: 0.6 }));
  glints(p, 51, 112, [g[8], g[7], g[4]], 6, { n: 90 });

  // The boat and its crew, on a layer, so that the water can have them too.
  const crew = p.layer(), seat = (i) => 47 + i * 23;
  part(crew, (l) => l.blob([[4, 65], [30, 64], [130, 64], [226, 64], [254, 65], [228, 70], [130, 73], [34, 71]], (x, y) => (y < 66 ? g[8] : y > 70 ? g[0] : g[1])), ink);
  for (let i = 7; i >= 0; i--) rower(crew, seat(i), 66, i === 7);
  // The cox, small and loud.
  part(crew, (l) => l.line([[20, 64], [20, 56]], g[2], 7).line([[21, 57], [29, 54]], g[2], 3), ink);
  part(crew, (l) => l.oval(20, 49, 4, 4, skin[1]).poly([[15, 49], [16, 44], [23, 44], [25, 47]], g[7]).line([[23, 47], [27, 47]], g[5]), ink).rect(22, 49, 1, 2, ink);
  part(crew, (l) => l.poly([[27, 51], [34, 47], [34, 56], [27, 53]], g[7]).rect(33, 47, 2, 9, g[5]), ink);
  part(crew, (l) => l.rect(2, 65, 253, 1, g[8]).rect(8, 66, 243, 2, g[2]), null);
  // What the river makes of it.
  for (let y = line; y < 100; y++) for (let x = 0; x < w; x++) { const from = line - round((y - line) * 1.25) - 1, c = crew.get(x + round(1.4 * sin(y * 1.3) + sin(y * 0.5 + x / 26)), from); if (c && (y + floor(x / 37)) % 5 > 0) p.dot(x, y, from > 62 ? g[2] : c === gold[1] ? gold[0] : c === g[7] ? g[6] : g[3]); }
  p.put(crew);
  p.rect(6, line, 246, 1, g[2]);

  // The oars: seven the same.
  for (let i = 0; i < 8; i++) {
    const x = seat(i); if (i === 7) continue;
    for (const k of [1, 2]) p.ring(x - 11 + (k - 1) * 5, 95 + k * 2, 5 - k, 1.4, g[k === 1 ? 7 : 6]);
    part(p, (l) => l.line([[x - 9, 56], [x - 19, 84]], g[7], 1).line([[x - 8, 56], [x - 18, 84]], g[4], 1).line([[x - 19, 83], [x - 22, 92]], g[0], 4).line([[x - 20, 84], [x - 23, 91]], g[2], 1), ink);
    p.line([[x - 30, 94], [x - 16, 94]], g[8]).line([[x - 27, 96], [x - 19, 96]], g[7]).dots([[x - 28, 90], [x - 30, 87], [x - 15, 90]], g[8]);
  }
  // And one with a passenger.
  const x = seat(7);
  part(p, (l) => l.line([[x + 9, 54], [x + 33, 42]], g[7], 1).line([[x + 9, 55], [x + 33, 43]], g[4], 1).line([[x + 32, 43], [x + 42, 39]], g[0], 4).line([[x + 33, 42], [x + 41, 38]], g[2], 1), ink);
  part(p, (l) => l.blob([[x + 29, 32], [x + 36, 34], [x + 44, 29], [x + 45, 34], [x + 40, 39], [x + 32, 39]], g[3]).line([[x + 35, 35], [x + 41, 34]], g[6]).rect(x + 28, 25, 6, 6, g[1]).rect(x + 29, 31, 5, 2, g[8]).rect(x + 25, 28, 4, 2, gold[1]), ink);
  p.rect(x + 30, 26, 1, 2, g[8]).dots([[x + 28, 49], [x + 35, 48], [x + 36, 52], [x + 30, 55]], g[8]);

  // Reeds close by, and the rest of the ducks.
  for (const [x0, n, seed] of [[-2, 13, 1], [214, 17, 2]]) for (let i = 0; i < n; i++) { const a = x0 + i * 2.9, high = 12 + hash(i, seed, 3, 3) * (seed === 2 ? 14 + i * 0.7 : 24 - i * 1.3), lean = (hash(i, seed, 4, 4) - 0.5) * 9; p.curve([[a, 116], [a + lean * 0.3, 116 - high * 0.6], [a + lean, 116 - high]], i % 3 ? g[0] : g[1], [2.4, 1]); if (i % 4 === 1) p.rect(round(a + lean), round(116 - high) - 5, 2, 6, ink); }
  for (const [a, b] of [[74, 107], [97, 104], [120, 108]]) { part(p, (l) => l.oval(a, b, 5, 2.4, g[2]).line([[a - 2, b], [a + 3, b - 1]], g[6]).rect(a - 7, b - 6, 4, 5, g[1]).rect(a - 7, b - 2, 4, 1, g[8]).rect(a - 9, b - 4, 2, 1, gold[1]).line([[a + 4, b - 1], [a + 6, b - 3]], g[1]), ink); p.rect(a - 6, b + 4, 13, 1, g[7]); }
  return p;
};
