// Our own: marshmallows over a fire by a mountain lake, and who came to look at them.
import { Pic, bands, hash, mix, noise } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A fox and two owls watching marshmallows toast over a fire, beside a mountain lake in the moonlight.';

const { hypot, max, min, round, sin } = Math;
const night = ['#070b22', '#0d1333', '#141a42', '#1b2152', '#22326f', '#2d4991', '#4a6bb5', '#7f9bd4', '#b9c9ea'], white = '#ffffff', gold = '#e0b64a', pale = '#fbe7a6', ember = '#d9772f', coal = '#8f3f2a', ink = night[0], rust = ['#5c2a24', '#8f4427', '#bf6a2f', '#dd8f42', '#f2b662'];

/** A snowy peak in moonlight that comes from the left. */
function peak(p, x, top, foot, left, right, c, seed) {
  for (let y = top; y < foot; y++) {
    const d = y - top, t = d / (foot - top), jag = (s) => (noise(d / 5, seed * 3 + s, seed) - 0.5) * 7 * min(1, t * 5), a = round(x - left * t ** 1.1 + jag(1)), b = round(x + right * t ** 1.1 + jag(2)), spine = x + 4 * sin(d / 7 + seed) * min(1, t * 3) + d * 0.1;
    for (let u = a; u <= b; u++) { const lit = u < spine, q = lit ? (u - x) + d * left / (foot - top) : (x - u) + d * right / (foot - top), rib = noise(q / 4, d / 15, seed + (lit ? 1 : 2)); p.dot(u, y, lit ? (rib > 0.55 + t * 0.1 ? c[1] : c[0]) : rib > 0.6 ? c[2] : c[3]); }
  }
}
/** A fir as a plain dark shape. */
const fir = (p, x, foot, high, c, lit) => { const n = max(3, round(high / 6)); for (let i = 0; i < n; i++) { const y = foot - high + i * high / n, r = 1 + (i + 1) / n * high * 0.22, d = high / n * 1.5; p.poly([[x + 0.5, y], [x + r, y + d], [x, y + d - 1], [x - r, y + d]], (u) => (lit && u < x - r * 0.3 ? lit : c)); } };

export default (w, h) => {
  const p = new Pic(w, h, bands([night[1], night[2], night[3], night[4], night[5]], (x, y) => y / 62, { soft: 0.5 }));
  stars(p, 120, [night[7], white, night[6]], 5, (x, y) => y < 44);
  const shore = 60, snow = [white, night[8], night[6], night[5]];
  peak(p, 92, 26, shore, 40, 36, [night[7], night[6], night[5], night[4]], 3);
  peak(p, 214, 30, shore, 44, 50, [night[7], night[6], night[5], night[4]], 8);
  peak(p, 146, 9, shore, 52, 50, snow, 6);
  p.rect(0, shore - 7, w, 8, night[2]);
  for (let x = 0; x < w; x += 4) fir(p, x + round(hash(x, 1, 1, 1) * 2), shore + 1, 7 + hash(x, 2, 1, 1) * 9, night[2]);
  // The lake, with the range upside down in it and moonlight lying across.
  const above = p.px.slice();
  for (let y = shore + 1; y < 92; y++) for (let x = 0; x < w; x++) { const from = shore - round((y - shore) * 1.5), c = above[max(0, from) * w + max(0, min(w - 1, x + round(sin(y * 1.8) * 1.5)))]; p.dot(x, y, c === white || c === night[8] ? night[6] : c === night[7] || c === night[6] ? night[5] : night[y > 76 ? 2 : 3]); }
  for (let i = 0; i < 46; i++) { const y = shore + 2 + (i % 15) * 2, n = 3 + hash(i, 2, 4, 1) * (4 + (y - shore) * 0.5); p.rect(round(112 + (hash(i, 1, 4, 1) - 0.5) * (18 + (y - shore) * 1.4) - n / 2), y, round(n), 1, i % 3 ? night[8] : white); }

  // The clearing. Firelight lies on it in rings.
  const fx = 178, fy = 98;
  const ground = part(p, (l) => l.blob([[-14, 88], [28, 86], [70, 91], [112, 88], [150, 84], [196, 82], [240, 80], [274, 82], [274, 130], [-14, 130]], (x, y) => { const d = hypot((x - fx) / 2.5, y - fy) + (noise(x / 5, y / 3, 3) - 0.5) * 3; return d < 9 ? '#a5673a' : d < 14 ? '#6f4a47' : d < 20 ? '#453a58' : d < 28 ? night[4] : d < 36 ? night[3] : night[2]; }), ink);
  for (let i = 0; i < 80; i++) { const x = round(hash(i, 1, 7, 1) * w), y = 90 + round(hash(i, 2, 7, 1) * 24), c = p.get(x, y); if (ground.has(x, y - 3)) p.dots([[x, y], [x + 1, y - 1], [x + 1, y - 2], [x + 3, y]], hypot((x - fx) / 2.5, y - fy) < 22 ? '#8a5a43' : night[4]); }

  // The fire: logs, three flames one inside another, a ring of stones.
  for (const [x, y] of [[158, 101], [165, 105], [175, 107], [186, 107], [195, 104], [200, 100]]) part(p, (l) => l.oval(x, y, 4, 3, night[5]).oval(x + (x < fx ? 1 : -1), y - 1, 2, 1, '#a5673a'), ink);
  part(p, (l) => l.line([[163, 101], [192, 95]], rust[1], 4).line([[164, 95], [194, 102]], rust[2], 4).oval(163, 95, 1.6, 1.6, rust[4]).oval(163, 101, 1.6, 1.6, rust[3]), ink);
  part(p, (l) => l.blob([[165, 99], [163, 88], [168, 80], [169, 86], [174, 72], [179, 60], [181, 72], [187, 80], [189, 76], [193, 88], [190, 99]], ember).blob([[169, 99], [168, 90], [173, 82], [178, 71], [181, 81], [187, 90], [186, 99]], gold).blob([[173, 99], [173, 92], [178, 82], [182, 91], [182, 99]], pale), coal);
  for (const [x, y] of [[172, 62], [186, 66], [183, 54], [175, 50], [191, 58], [180, 44]]) p.dot(x, y, y < 56 ? ember : gold);

  // Two sticks in the ground, two marshmallows on each. One of them is done, and then some.
  const mallow = (x, y, c, d) => part(p, (l) => l.oval(x, y, 4, 3.4, c).oval(x - 1, y - 1, 2, 1.4, d).rect(x - 2, y + 3, 5, 1, mix(c, rust[2], 0.5)), ink);
  p.line([[138, 106], [146, 82], [163, 66]], rust[1], 2).line([[138, 105], [145, 81]], rust[3]);
  mallow(155, 74, white, white); mallow(164, 66, pale, white);
  p.line([[212, 107], [208, 84], [195, 68]], rust[1], 2).line([[211, 104], [207, 83]], rust[3]);
  mallow(202, 75, '#f1d9a8', white); mallow(194, 67, rust[0], rust[1]);

  // The fox, who has not blinked for an hour.
  p.oval(236, 109, 18, 2, night[1]);
  part(p, (l) => l.blob([[240, 107], [252, 109], [261, 101], [262, 84], [255, 76], [252, 86], [249, 97]], rust[2]).each((c, x, y) => (y < 85 ? white : x > 257 ? rust[1] : c)), ink);
  part(p, (l) => l.blob([[226, 72], [222, 84], [222, 107], [248, 107], [252, 98], [248, 84], [238, 70]], rust[3]).each((c, x, y) => (x < 226 + (y - 70) * 0.05 ? rust[4] : x > 243 ? rust[1] : x > 236 ? rust[2] : c)), ink);
  p.blob([[223, 74], [231, 76], [230, 88], [225, 92], [222, 86]], '#f4e6d2');
  part(p, (l) => l.rect(223, 90, 4, 18, rust[3]).rect(229, 91, 4, 17, rust[2]).rect(222, 104, 5, 4, night[1]).rect(228, 104, 5, 4, night[1]), ink);
  p.curve([[238, 107], [236, 99], [240, 92], [246, 92]], rust[0]);
  part(p, (l) => l.poly([[222, 57], [219, 44], [229, 52]], rust[3]).poly([[233, 52], [241, 43], [241, 58]], rust[2]), ink);
  p.poly([[223, 54], [221, 48], [226, 52]], ink).poly([[236, 53], [239, 47], [239, 55]], ink);
  part(p, (l) => l.blob([[219, 60], [223, 52], [232, 50], [241, 53], [244, 62], [239, 70], [229, 74], [221, 73], [212, 71], [211, 68], [216, 65]], rust[3]).each((c, x, y) => (y > 64 + max(0, x - 228) * 0.35 && y > 60 ? '#f4e6d2' : x > 238 ? rust[2] : c)), ink);
  p.rect(210, 67, 3, 3, ink).rect(221, 61, 2, 3, ink).rect(231, 61, 3, 3, ink).dot(221, 61, pale).dot(231, 61, pale).line([[214, 72], [219, 72]], ink);

  // The old tree, and the owls who think the smoke is a bit much.
  part(p, (l) => l.poly([[-2, -2], [18, -2], [17, 30], [21, 70], [27, 96], [36, 104], [-2, 104]], night[3]).line([[14, 40], [40, 47], [66, 45], [92, 50]], night[3], [9, 6, 5, 2]).line([[60, 46], [76, 38]], night[3], [3, 1]), ink);
  p.curve([[15, -1], [14, 30], [18, 70], [25, 96]], night[5], 2).line([[20, 38], [40, 44], [64, 43]], night[5]);
  for (const c of [[[3, 4], [5, 30], [2, 60]], [[9, 10], [8, 40], [12, 74], [11, 98]], [[5, 70], [6, 100]]]) p.curve(c, night[1]);
  part(p, (l) => l.oval(8, 52, 4, 6, night[0]), night[4]);
  const owl = (x, y, tone, look) => {
    part(p, (l) => {
      l.blob([[x - 8, y - 6], [x - 8, y - 18], [x - 9, y - 27], [x - 4, y - 24], [x + 4, y - 24], [x + 9, y - 27], [x + 8, y - 18], [x + 8, y - 6], [x + 3, y], [x - 3, y]], tone[1]);
      l.each((c, u, v) => (u > x + 5 ? tone[0] : u < x - 5 ? tone[2] : c)).blob([[x - 4, y - 12], [x + 4, y - 12], [x + 4, y - 4], [x, y - 1], [x - 4, y - 4]], tone[3]);
      for (const [a, b] of [[-3, -9], [1, -9], [-1, -7], [3, -7], [-3, -5], [1, -5]]) l.rect(x + a, y + b, 1, 1, tone[0]);
    }, ink);
    for (const s of [-4, 4]) p.oval(x + s, y - 17, 3.4, 3.4, tone[3]).oval(x + s, y - 17, 2.2, 2.2, gold).rect(x + s + look, y - 17, 2, 2, ink);
    p.poly([[x - 1, y - 15], [x + 1, y - 15], [x, y - 11]], ember).rect(x - 4, y, 3, 2, gold).rect(x + 2, y, 3, 2, gold);
  };
  owl(38, 43, [night[4], night[5], night[6], night[7]], 0);
  owl(62, 42, ['#3a3552', '#5a4e6b', '#7f7290', '#b7a9bd'], 1);

  // What the campers left when they went to look at the lake: a rucksack, a bag of marshmallows and a mug.
  part(p, (l) => l.rect(51, 95, 5, 12, night[5]).rect(75, 95, 5, 12, night[4]).rect(51, 95, 5, 2, night[7]).rect(75, 95, 5, 2, night[6]), ink);
  part(p, (l) => l.blob([[55, 109], [54, 94], [58, 85], [73, 85], [77, 94], [76, 109]], night[6]).each((c, x) => (x > 72 ? night[5] : x < 58 ? night[7] : c)), ink);
  part(p, (l) => l.rect(58, 99, 15, 9, night[5]).rect(58, 99, 15, 2, night[7]), night[4]);
  part(p, (l) => l.blob([[54, 93], [56, 85], [64, 82], [74, 85], [77, 93], [66, 95]], night[7]).each((c, x, y) => (x > 71 || y > 92 ? night[6] : x < 60 ? night[8] : c)), ink);
  p.rect(60, 90, 2, 9, rust[2]).rect(70, 90, 2, 9, rust[2]).rect(59, 95, 4, 3, gold).rect(69, 95, 4, 3, gold);
  part(p, (l) => l.rect(52, 75, 27, 8, gold).rect(52, 75, 27, 2, pale).rect(52, 81, 27, 2, ember).oval(53, 79, 3, 4, pale).rect(60, 75, 2, 8, rust[2]).rect(70, 75, 2, 8, rust[2]), ink);
  p.ring(53, 79, 1.4, 2, ember);
  part(p, (l) => l.poly([[86, 97], [100, 97], [102, 109], [84, 109]], night[8]).poly([[86, 97], [91, 97], [89, 109], [84, 109]], white).rect(88, 101, 11, 4, gold), ink);
  for (const [x, y] of [[89, 95], [95, 94], [107, 108]]) part(p, (l) => l.oval(x, y, 2.6, 2, white), ink);
  part(p, (l) => l.rect(118, 100, 8, 8, gold).rect(118, 100, 8, 1, pale).rect(124, 101, 2, 7, ember).ring(127, 104, 2, 2, ember), ink);
  return p;
};
