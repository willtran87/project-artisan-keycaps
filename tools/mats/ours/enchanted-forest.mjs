// Our own: deep in the wood by night, with a snail on its way home. It is home already.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A snail with a lit window in its shell crosses a log over a forest stream, among tall lilac mushrooms.';

const { abs, round, sin } = Math;
const green = shades('#5a9078'), sage = shades('#8db490'), blue = shades('#1c3a98'), lilac = shades('#c9aed8'), sky = shades('#78a8e4'), ink = '#0d1a3e', night = '#14285e', warm = '#ffe39a', glow = '#e6f3ff', bark = [ink, '#1a2a5c', '#26407a', '#345a92', '#4b7bb0'];

/** A mushroom: stem from (x, y) up to its cap at (cx, cy), the cap `r` wide each way. */
function mushroom(p, x, y, cx, cy, r, tone, spots) {
  part(p, (l) => l.curve([[x, y], [x + (cx - x) * 0.2, y - (y - cy) * 0.5], [cx, cy]], lilac[6], [r / 3.2, r / 4.6, r / 4]).each((c, i, j) => { const m = x + (cx - x) * ((y - j) / (y - cy)) ** 1.4; return i > m + r * 0.03 ? tone[4] : c; }), ink);
  // The gills under the cap shine, and light the stem.
  part(p, (l) => {
    l.oval(cx, cy, r * 0.94, r * 0.24, glow);
    for (let i = -6; i <= 6; i++) l.line([[cx + i * r * 0.05, cy - r * 0.2], [cx + i * r * 0.15, cy + r * 0.26]], (a, b) => (l.has(a, b) ? tone[5] : null));
    const cap = l.layer().blob([[cx - r, cy], [cx - r * 0.86, cy - r * 0.42], [cx - r * 0.35, cy - r * 0.78], [cx + r * 0.3, cy - r * 0.78], [cx + r * 0.86, cy - r * 0.42], [cx + r, cy], [cx + r * 0.5, cy - r * 0.1], [cx - r * 0.5, cy - r * 0.1]], tone[4]);
    cap.each((c, i, j) => { const u = (i - cx) / r, v = (j - cy) / r; return u * 0.5 + v > 0.02 ? tone[2] : u * 0.6 + v > -0.22 ? tone[3] : u * 0.5 + v < -0.72 ? tone[6] : c; });
    for (const [a, b, k] of spots) cap.oval(cx + a * r, cy + b * r, k * r, k * r * 0.65, (i, j) => (cap.has(i, j) ? tone[6] : null));
    l.put(cap);
  }, ink);
}
const SPOTS = [[-0.5, -0.42, 0.13], [-0.02, -0.56, 0.17], [0.46, -0.36, 0.12], [-0.72, -0.16, 0.08], [0.12, -0.24, 0.08]];

export default (w, h) => {
  const p = new Pic(w, h, bands([mix(blue[4], sky[4], 0.35), mix(blue[4], sky[4], 0.2), blue[4], '#19337f', night], (x, y) => ((x - 176) / 150) ** 2 + ((y - 44) / 80) ** 2, { soft: 0.5 }));
  // Trunks, three ranks deep, the far ones pale with mist.
  const trunk = (x, wide, c, lit, foot) => p.poly([[x - wide * 0.5, -1], [x + wide * 0.5, -1], [x + wide * 0.55, foot - 8], [x + wide, foot], [x - wide, foot], [x - wide * 0.55, foot - 8]], (i) => (lit && (x < 176 ? i > x + wide * 0.2 : i < x - wide * 0.2) ? lit : c));
  for (const [x, n] of [[92, 5], [108, 4], [124, 3], [140, 5], [156, 3], [196, 4], [208, 3]]) trunk(x, n, mix(blue[4], sky[4], 0.08), null, 66);
  for (const [x, n] of [[68, 9], [101, 7], [131, 8], [218, 9]]) trunk(x, n, night, '#1f4590', 72);
  // The bank behind, and light on it.
  const land = (y0, c) => { for (let x = 0; x < w; x++) { const y = round(y0 + 3 * sin(x / 17) + 2 * sin(x / 7 + 1)); for (let j = y; j < h; j++) p.dot(x, j, j === y ? c[0] : c[1]); } };
  land(64, [green[3], green[1]]); land(72, [green[4], green[2]]);
  // The stream comes down between the banks, over three stones, and towards us.
  p.poly([[166, 46], [186, 46], [188, 66], [186, 76], [192, 98], [204, 116], [82, 116], [96, 98], [142, 84], [166, 74]], bands([sky[5], sky[4], sky[3], mix(blue[4], sky[4], 0.4), blue[4]], (x, y) => (y - 50) / 62 + abs(x - 176) / 260, { soft: 0.5 }));
  for (let i = 1; i < 7; i++) p.line([[166 + i * 2.8, 47], [166 + i * 3, 65 + (i % 3)]], i % 2 ? glow : sky[4]);
  for (const [x, y, n] of [[164, 67, 26], [160, 70, 10], [176, 71, 14], [150, 81, 12], [168, 79, 16], [106, 103, 14], [150, 104, 16], [174, 108, 10], [126, 111, 14], [180, 100, 8]]) p.rect(x, y, n, 1, glow);
  part(p, (l) => l.blob([[153, 52], [158, 43], [167, 45], [168, 56], [166, 70], [153, 69]], bark[3]).blob([[185, 45], [195, 42], [201, 52], [199, 68], [187, 70], [185, 58]], bark[2]).each((c, x, y) => (y < 48 ? bark[4] : c)), ink);
  p.blob([[152, 48], [158, 40], [168, 43], [168, 47], [160, 48], [155, 54]], green[4]).blob([[184, 45], [195, 39], [202, 50], [196, 48], [188, 48]], green[4]);

  // Two great trees close by, one at each side, with roots and moss.
  part(p, (l) => l.blob([[-14, -10], [15, -10], [18, 24], [16, 58], [24, 82], [44, 96], [20, 96], [8, 104], [-20, 104]], bark[1]), ink);
  part(p, (l) => l.blob([[276, -10], [243, -10], [240, 26], [243, 56], [234, 80], [212, 95], [236, 96], [252, 104], [280, 104]], bark[1]), ink);
  for (const [a, s] of [[[[13, 0], [14, 30], [11, 60], [18, 84], [32, 94]], 2], [[[6, 0], [8, 26], [5, 58], [8, 86]], 1], [[[-1, 10], [1, 50], [-2, 80]], 1]]) p.curve(a, bark[s === 2 ? 3 : 2], s).curve(a.map(([x, y]) => [260 - x + 1 - (y > 70 ? 6 : 0), y + 1]), bark[s === 2 ? 3 : 2], s);
  p.curve([[16, 14], [17, 34], [16, 58], [23, 80], [40, 94]], bark[4]).curve([[241, 14], [240, 34], [242, 56], [234, 79], [217, 93]], bark[4]);
  // Somebody lives in the left one too.
  part(p, (l) => l.oval(6, 52, 5, 6, '#050d24'), bark[3]);
  p.rect(3, 51, 2, 2, warm).rect(8, 51, 2, 2, warm);
  // Boughs with leaves hang over the top.
  for (let i = 0; i < 78; i++) { const x = hash(i, 1, 3, 3) * w, d = abs(x - 150) / 130, y = -2 + hash(i, 2, 3, 3) * (5 + d * d * 27); p.oval(x, y, 7, 4, [ink, '#17406a', green[1], green[2]][i % 4]); }
  for (let i = 0; i < 26; i++) { const x = hash(i, 3, 3, 3) * w, d = abs(x - 150) / 130, y = hash(i, 4, 3, 3) * (4 + d * d * 26); p.dots([[x, y], [x + 1, y], [x + 2, y + 1], [x + 4, y], [x + 5, y - 1]], green[4]); }

  // Mushrooms: big ones at both sides, small ones between.
  mushroom(p, 72, 92, 74, 64, 11, sky, SPOTS);
  mushroom(p, 206, 90, 210, 52, 14, sky, SPOTS);
  mushroom(p, 60, 100, 48, 42, 25, lilac, SPOTS);
  mushroom(p, 226, 104, 233, 68, 17, lilac, SPOTS);

  // The near bank, dark, with ferns.
  part(p, (l) => l.blob([[-10, 98], [30, 92], [70, 94], [98, 98], [104, 106], [92, 122], [-10, 124]], green[3]).each((c, x, y) => (y > 104 + 3 * sin(x / 9) ? green[2] : c)), ink);
  part(p, (l) => l.blob([[270, 98], [238, 93], [204, 94], [184, 99], [182, 107], [196, 122], [270, 124]], green[3]).each((c, x, y) => (y > 104 + 3 * sin(x / 9) ? green[2] : c)), ink);
  const fern = (x, y, n, c) => { for (const [a, k] of [[0.1, 1.15], [-0.55, 1], [0.6, 1], [-1.1, 0.85], [1.15, 0.85]]) part(p, (l) => { const at = (t) => [x + sin(a) * n * k * t * 1.15, y - n * k * (1.6 * t - (0.5 + abs(a) * 0.62) * t * t)], way = a < 0 ? -1 : 1; for (let t = 0.2; t < 1; t += 3 / (n * k)) { const [u, v] = at(t), z = 1 + 4.6 * (1 - t) ** 0.7; l.poly([[u - 1, v - 1], [u + 2, v], [u + z * 0.5, v + z], [u - 1, v + 2]], c[3]).poly([[u, v - 1], [u + 2, v + 1], [u - z * 0.2, v - z + 1], [u - 1, v]], c[4]); } l.line([0, 0.2, 0.4, 0.6, 0.8, 1].map(at), way < 0 ? c[5] : c[4], [2, 1.2]); }, ink); };
  fern(20, 113, 23, sage); fern(243, 113, 22, sage); fern(222, 117, 13, green); fern(48, 117, 13, green);

  // The log across the stream, and the snail on it.
  part(p, (l) => { l.poly([[70, 92], [73, 89], [200, 86], [202, 97], [76, 101], [71, 98]], bark[2]).oval(201, 91.5, 4, 5.5, bark[4]); l.each((c, x, y) => (c === bark[4] ? c : y < 91 - (x - 78) * 0.02 ? green[5] : y < 93 - (x - 78) * 0.02 + sin(x / 3) ? green[3] : y > 97 ? bark[1] : c)); l.oval(201, 91.5, 2, 3, bark[2]).oval(201, 91.5, 0.6, 1.2, bark[4]); }, ink);
  part(p, (l) => l.blob([[78, 88], [92, 82], [120, 80], [136, 79], [139, 68], [145, 64], [152, 67], [152, 76], [146, 86], [134, 89]], sage[5]).each((c, x, y) => (y > 85 ? sage[3] : y > 82 ? sage[4] : c)).line([[143, 65], [141, 54]], sage[5], 2).line([[149, 65], [153, 55]], sage[5], 2).oval(141, 52, 2, 2, glow).oval(153, 53, 2, 2, glow), ink);
  p.rect(141, 52, 2, 2, ink).rect(153, 53, 2, 2, ink).line([[146, 77], [149, 77], [151, 75]], ink).rect(144, 73, 2, 1, lilac[4]);
  const shell = part(p, (l) => l.oval(109, 64, 21, 20, lilac[4]), ink);
  // How far each dot is through its coil: 0 on the outer side, 1 on the inner.
  shell.each((c, x, y) => { if (c === ink) return c; const u = x - 109, v = (y - 64) * 1.05, f = ((Math.log(23 / Math.hypot(u, v)) / 0.105 - Math.atan2(v, u) - 1.1 + 40 * Math.PI) / (2 * Math.PI)) % 1, light = u * 0.6 + v; return f < 0.14 ? lilac[1] : light < -11 && f > 0.2 && f < 0.5 ? lilac[6] : light > 9 ? (f > 0.7 ? lilac[2] : lilac[3]) : f > 0.76 ? lilac[3] : lilac[5]; }); p.put(shell);
  // A round window with somebody's light on, and a chimney.
  part(p, (l) => l.oval(109, 64, 6, 6, warm).rect(109, 58, 1, 13, lilac[1]).rect(103, 64, 13, 1, lilac[1]), ink);
  part(p, (l) => l.rect(116, 38, 5, 9, sky[3]).rect(115, 37, 7, 2, sky[5]), ink);
  for (const [x, y, r] of [[122, 32, 2], [126, 26, 2.6], [123, 18, 3.4]]) p.oval(x, y, r, r * 0.8, sky[5]);

  // Fireflies, each with its own small light.
  for (const [x, y] of [[90, 36], [82, 22], [176, 30], [160, 60], [28, 74], [150, 38], [164, 24], [226, 34], [62, 78], [196, 22], [242, 84]]) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], sage[4]).dot(x, y, warm);
  return p;
};
