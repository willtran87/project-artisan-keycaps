// Our own: the queen of the cold place below, at her door with something hot.
import { Pic, bands, hash, noise, shades, smooth } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'A queen at her glowing palace gate below the earth, serving hot soup to ghosts who come by reed boat.';

const ink = '#120d0f', rock = ['#1b1616', '#251c20', '#32262d', '#43323c'], brick = shades('#7d3936'), rose = '#f0726e', peach = '#f5ac8f', cream = '#fde3c8', coal = '#b5433f', blue = shades('#3a3fc4'), ice = '#a9b1f2', frost = '#dfe3ff', gold = '#e0a04c', reed = shades('#a8764c'), skin = '#a9604a';

/** One of the dead: a cold blue sheet of a person. `warm` ones have been to the door already. */
function ghost(p, x, y, k, { warm = false, flip = 1, mug = false } = {}) {
  part(p, (l) => {
    l.blob([[x - 6 * k, y], [x - 6 * k, y - 13 * k], [x - 3 * k, y - 20 * k], [x + 3 * k, y - 20 * k], [x + 6 * k, y - 13 * k], [x + 6 * k, y]], ice);
    l.each((c, u, v) => (v > y - 1 - (Math.floor(u / 2) % 2) * 2 ? null : u > x + 2 * k ? '#7e87e0' : v < y - 16 * k ? frost : c));
    if (warm) l.rect(x - 6 * k, y - 10 * k, 12 * k, 3, rose).rect(x + flip * 2, y - 10 * k, 3, 8 * k, rose).rect(x + flip * 2, y - 4 * k, 3, 1, peach);
    if (mug) l.rect(x + flip * 6, y - 9 * k, 5, 4, peach).rect(x + flip * 3, y - 8 * k, 4, 2, ice);
  }, blue[1]);
  for (const s of [-2, 1]) p.rect(x + s * k + flip, y - 15 * k, 1, 2, blue[0]);
  p.rect(x + flip - 1, y - 12 * k, 2, 1, blue[0]);
}

/** A stone lion sitting up, with a scarf somebody knitted. */
function lion(p, x, y, flip) {
  const at = (pts) => pts.map(([a, b]) => [x + flip * a, y + b]);
  part(p, (l) => l.rect(x - 14, y, 29, 7, brick[2]).rect(x - 14, y, 29, 1, brick[5]), ink);
  part(p, (l) => l.line(at([[-9, -2], [-16, -4], [-17, -12], [-14, -18]]), brick[4], 2).oval(x - flip * 14, y - 20, 2.6, 3.4, brick[2]), ink);
  part(p, (l) => l.blob(at([[-11, 0], [-12, -9], [-8, -20], [8, -20], [12, -9], [11, 0]]), brick[3]), ink);
  part(p, (l) => l.poly(at([[-7, -18], [7, -18], [8, 0], [-8, 0]]), brick[4]).rect(x, y - 14, 1, 14, ink).rect(x - 7, y - 3, 6, 3, brick[5]).rect(x + 2, y - 3, 6, 3, brick[5]).dots([[x - 5, y - 1], [x - 3, y - 1], [x + 4, y - 1], [x + 6, y - 1]], ink), brick[1]);
  // The mane is a ring of curls, the way they used to carve one.
  part(p, (l) => { for (const [r, n, s, c] of [[12, 13, 3.6, brick[2]], [8, 9, 3, brick[3]]]) for (let i = 0; i < n; i++) { const t = (i / n) * 2 * Math.PI + 0.25, u = x + r * Math.sin(t), v = y - 29 - r * Math.cos(t); l.oval(u, v, s, s, c).line([[u - 1, v - 1], [u + 1, v - 1], [u + 1, v + 1]], r > 10 ? brick[4] : brick[2]); } }, ink);
  part(p, (l) => { for (const e of [-6, 6]) l.oval(x + e, y - 36, 2.4, 2.4, brick[5]).dot(x + e, y - 36, brick[2]); l.blob([[x - 7, y - 31], [x - 5, y - 37], [x + 5, y - 37], [x + 7, y - 31], [x + 6, y - 24], [x, y - 21], [x - 6, y - 24]], brick[5]).oval(x, y - 26, 4, 3, '#d59a86'); }, brick[1]);
  p.rect(x - 5, y - 33, 3, 1, brick[1]).rect(x + 3, y - 33, 3, 1, brick[1]).rect(x - 4, y - 32, 2, 2, ink).rect(x + 3, y - 32, 2, 2, ink).rect(x - 1, y - 29, 3, 2, ink).dot(x, y - 27, ink).dots([[x - 1, y - 26], [x + 1, y - 26], [x - 2, y - 26], [x + 2, y - 26], [x - 3, y - 27], [x + 3, y - 27]], ink);
  part(p, (l) => l.line([[x - 10, y - 18], [x, y - 14], [x + 10, y - 18]], blue[4], 5).line(at([[4, -14], [5, -4]]), blue[4], 4).each((c, u, v) => ((u + v) % 6 < 2 ? frost : c)), ink);
}

export default (w, h) => {
  const p = new Pic(w, h, (x, y) => (noise(x / 17, y / 9, 3) > 0.6 ? rock[1] : rock[0]));
  // The cave, further and further back.
  const wall = (y0, high, c, seed) => { for (let x = 100; x < w; x++) { const t = Math.round(y0 - high * noise(x / 15, seed, seed) - (x > 210 ? (x - 210) * 0.5 : 0)); for (let y = t; y < 90; y++) p.dot(x, y, noise(x / 6, y / 4, seed + 1) > 0.64 ? rock[Math.min(3, c + 1)] : rock[c]); } };
  p.oval(168, 60, 62, 40, bands(['#2b2f95', '#222570', '#1a1b4c', rock[1]], (x, y) => Math.hypot((x - 168) / 62, (y - 60) / 40), { soft: 0.7 }));
  wall(74, 26, 1, 3); wall(84, 22, 2, 6);
  // The road down, by way of six smaller gates.
  const road = smooth([[262, 26], [236, 30], [214, 36], [226, 46], [246, 54], [226, 64], [196, 66], [168, 72], [140, 80]]);
  p.line(road, ink, 5).line(road, rock[3], 3);
  for (const [x, y, k] of [[246, 30, 1], [218, 37, 1.1], [242, 54, 1.3], [210, 66, 1.5], [171, 73, 1.8]]) part(p, (l) => { l.rect(x - 5 * k, y - 11 * k, 10 * k + 1, 11 * k, brick[2]).rect(x - 5 * k, y - 11 * k, 10 * k + 1, 1, brick[5]).rect(x - 2 * k, y - 7 * k, 4 * k + 1, 7 * k, peach).rect(x - k, y - 4 * k, 2 * k + 1, 4 * k, cream); for (const s of [-5, -1, 3]) l.rect(x + s * k, y - 13 * k, 2 * k, 2 * k, brick[3]); }, ink);
  for (const [x, y] of [[258, 26], [230, 31], [222, 45], [230, 50], [228, 63], [194, 66], [185, 68]]) p.rect(x, y - 3, 2, 4, ice).dot(x, y - 4, frost);

  // The river, cold on the right and lit on the left.
  p.rect(0, 84, w, h, bands([blue[4], blue[3], blue[2], '#1c1f6b', '#15164a'], (x, y) => (y - 84) / 30, { soft: 0.7 })).rect(100, 84, w, 1, ice);
  glints(p, 86, 113, [blue[5], blue[4], ice], 7, { n: 60, x0: 118 });

  // The palace.
  const course = (tone) => (x, y) => (y % 5 === 0 || (x + (Math.floor(y / 5) % 2) * 5) % 10 === 0 ? tone[2] : tone[3]);
  part(p, (l) => l.rect(24, 18, 78, 72, course(brick)), ink);
  for (const x of [26, 38, 50, 62, 74, 86]) part(p, (l) => l.rect(x, 14, 8, 4, brick[4]).rect(x + 2, 11, 4, 3, brick[4]).rect(x, 14, 8, 1, brick[5]).rect(x + 2, 11, 4, 1, brick[5]), ink);
  for (const x of [-4, 92]) {
    part(p, (l) => l.rect(x, 12, 32, 78, course(brick)).rect(x, 12, 5, 78, brick[4]).rect(x + 27, 12, 5, 78, brick[2]), ink);
    for (const s of [0, 12, 24]) part(p, (l) => l.rect(x + s, 8, 8, 4, brick[4]).rect(x + s + 2, 5, 4, 3, brick[4]).rect(x + s, 8, 8, 1, brick[5]).rect(x + s + 2, 5, 4, 1, brick[5]), ink);
    part(p, (l) => l.rect(x, 18, 32, 11, blue[3]).rect(x, 18, 32, 1, gold).rect(x, 28, 32, 1, gold), ink);
    for (const s of [6, 16, 26]) p.dots([[x + s - 2, 23], [x + s + 2, 23], [x + s, 21], [x + s, 25], [x + s - 1, 22], [x + s + 1, 22], [x + s - 1, 24], [x + s + 1, 24]], cream).dot(x + s, 23, gold);
    part(p, (l) => l.rect(x + 11, 37, 10, 13, peach).oval(x + 15.5, 37, 5, 5, peach).rect(x + 13, 40, 6, 10, cream).rect(x + 15, 32, 1, 18, brick[1]).rect(x + 11, 42, 10, 1, brick[1]), ink);
  }
  // The arch and what comes out of it.
  const gate = part(p, (l) => l.oval(63, 47, 25, 23, blue[3]).rect(38, 47, 51, 43, blue[3]), ink);
  gate.each((c, x, y) => (c === ink ? c : Math.floor((Math.atan2(y - 47, x - 63) * 9 + 60)) % 3 === 0 && y < 50 ? gold : y >= 50 && y % 6 < 2 ? gold : c));
  p.put(gate);
  const hall = part(p, (l) => l.oval(63, 48, 19, 18, rose).rect(44, 48, 39, 42, rose), ink);
  p.put(p.layer().all(bands([cream, cream, peach, peach, rose, coal], (x, y) => Math.hypot((x - 63) / 21, (y - 62) / 34), { soft: 0.6 })), 0, 0, { only: (x, y) => hall.get(x, y) === rose });
  for (const x of [49, 76]) p.rect(x, 42, 2, 40, coal).rect(x - 1, 41, 4, 2, coal);

  // The steps, down into the water.
  for (const [i, [x, n]] of [[30, 68], [24, 84], [18, 102]].entries()) part(p, (l) => l.rect(x - 24, 88 + i * 7, n + 34, 7, [peach, rose, coal][i]).rect(x - 24, 88 + i * 7, n + 34, 1, [cream, peach, rose][i]).rect(x - 24, 92 + i * 7, n + 34, 3, [rose, coal, brick[2]][i]), ink);
  for (let i = 0; i < 26; i++) { const y = 110 + (i % 5), x = 2 + hash(i, 3, 3, 3) * 112; p.rect(x, y, 4 + (i % 4) * 2, 1, i % 2 ? rose : coal); }

  lion(p, 16, 88, 1); lion(p, 110, 88, -1);

  // The queen: horned crown, flounced robe, tray.
  part(p, (l) => {
    l.blob([[54, 50], [57, 40], [63, 38], [69, 40], [72, 50], [70, 58], [56, 58]], ink);
    l.poly([[56, 56], [70, 56], [73, 70], [77, 94], [49, 94], [53, 70]], cream);
    l.each((c, x, y) => { if (c !== cream) return c; const k = (y - 58 + Math.abs(x - 63) * 0.25) % 6; return y < 59 ? rose : k < 1 ? coal : (x % 3 === 0 && k > 3) ? peach : x > 70 ? peach : c; });
    l.oval(63, 47, 5, 6, skin).rect(61, 52, 5, 4, skin);
    l.poly([[56, 42], [70, 42], [68, 35], [58, 35]], gold).line([[57, 41], [52, 37], [54, 32]], gold, [2, 1]).line([[69, 41], [74, 37], [72, 32]], gold, [2, 1]).line([[58, 37], [55, 33], [57, 29]], gold).line([[68, 37], [71, 33], [69, 29]], gold).oval(63, 32, 2, 2, rose);
  }, ink);
  p.rect(60, 46, 2, 1, ink).rect(65, 46, 2, 1, ink).dot(63, 48, brick[2]).rect(62, 50, 3, 1, brick[1]).rect(58, 55, 10, 1, gold).rect(59, 57, 8, 1, blue[4]);
  part(p, (l) => l.line([[56, 60], [51, 69], [58, 74]], skin, 3).line([[70, 60], [75, 69], [68, 74]], skin, 3).rect(48, 74, 31, 2, gold), ink);
  for (const x of [50, 60, 70]) { part(p, (l) => l.rect(x, 69, 7, 4, blue[4]).rect(x, 69, 7, 1, peach), ink); p.curve([[x + 2, 66], [x + 4, 63], [x + 2, 60]], x === 60 ? cream : cream); }

  // Those who have had theirs, and one who is about to.
  ghost(p, 37, 101, 1, { warm: true, mug: true }); ghost(p, 90, 101, 1, { flip: -1, mug: true });

  // The next boat.
  p.oval(188, 105, 42, 3, '#0f103a');
  ghost(p, 170, 96, 1, { flip: -1 }); ghost(p, 184, 97, 1.1, { flip: -1 }); ghost(p, 200, 97, 1, { flip: -1 });
  part(p, (l) => l.line([[222, 48], [214, 112]], reed[3], 2), ink);
  part(p, (l) => l.blob([[212, 98], [213, 80], [217, 72], [223, 73], [226, 82], [226, 98]], rock[3]).each((c, x) => (x > 221 ? rock[2] : c)).oval(218, 72, 4, 5, rock[3]).rect(214, 71, 4, 4, ice).line([[222, 80], [218, 83]], rock[3], 3), ink);
  p.dot(215, 72, blue[0]).oval(217, 83, 1.4, 1.4, ice);
  const boat = part(p, (l) => l.line(smooth([[156, 97], [146, 88], [143, 76], [149, 71], [153, 76]]), reed[4], [9, 6, 4, 3, 2]).line(smooth([[226, 97], [237, 88], [240, 76], [234, 71], [230, 76]]), reed[4], [9, 6, 4, 3, 2]).blob([[148, 90], [166, 95], [190, 96], [214, 95], [234, 90], [228, 102], [210, 106], [172, 106], [154, 102]], reed[4]), ink);
  boat.each((c, x, y) => (c === ink ? c : x > 150 && x < 232 && x % 9 === 0 ? coal : y > 101 ? reed[2] : (y + Math.round((x - 190) ** 2 * 0.002)) % 3 === 0 ? reed[2] : c));
  p.put(boat);
  part(p, (l) => l.line([[146, 78], [146, 82]], ink).rect(143, 82, 7, 8, gold).rect(145, 83, 3, 6, cream), ink);
  p.line([[150, 107], [170, 109]], ice).line([[214, 109], [236, 106]], ice).line([[176, 111], [206, 111]], blue[5]);

  // Teeth of the roof.
  for (let i = 0; i < 24; i++) { const x = 118 + i * 6.4 + hash(i, 1, 9, 1) * 4, n = 6 + hash(i, 2, 9, 1) * 18, r = 2 + n * 0.16; part(p, (l) => l.poly([[x - r, -2], [x + r, -2], [x + 0.6, n], [x - 0.4, n]], (u) => (u < x - r * 0.2 ? rock[3] : rock[2])), ink); }
  return p;
};
