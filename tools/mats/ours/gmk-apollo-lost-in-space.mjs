// Our own: they have a map, a signpost and two opinions.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Two lost astronauts with a huge map under a signpost on a tiny world, their little ship broken down nearby.';

const ink = '#17181c', g = ['#212328', '#292b31', '#32353b', '#3e4147', '#54565b', '#74767b', '#96989c', '#b2b3b6', '#c8c8c8', '#e2e2e3', '#fdfdfd'], amber = '#f3cf86';
const { cos, sin, hypot, max, round } = Math;

/** Somebody in a space suit, by their joints. `limbs` are [far or near, wide, points, size of the glove or boot]. */
function astronaut(p, { limbs, hip, chest, head, look, pack }) {
  const limb = ([, wide, pts, tip], c, low) => { const l = part(p, (l) => l.line(pts, c, wide), ink); l.each((v, x, y) => (v === ink ? v : l.get(x, y + 1) === ink || l.get(x, y + 2) === ink || l.get(x + 1, y) === ink ? low : v)); p.put(l); if (tip) part(p, (l) => l.oval(...pts.at(-1), tip, tip * 0.8, g[4]).oval(pts.at(-1)[0] - 1, pts.at(-1)[1] - 1, tip * 0.4, tip * 0.3, g[6]), ink); };
  limbs.filter((l) => l[0] === 'far').forEach((l) => limb(l, g[7], g[6]));
  if (pack) part(p, (l) => l.line(pack, g[6], 10).each((c, x) => (x < pack[0][0] - 2 ? g[8] : c)), ink);
  const body = part(p, (l) => l.line([hip, chest], g[10], [13, 15]), ink);
  body.each((c, x, y) => (c === ink ? c : body.get(x + 1, y) === ink || body.get(x + 3, y) === ink || body.get(x, y + 2) === ink ? g[8] : c)); p.put(body);
  p.rect(chest[0] - 3, chest[1] + 1, 7, 5, g[4]).rect(chest[0] - 2, chest[1] + 2, 2, 1, g[10]).rect(chest[0] + 1, chest[1] + 2, 1, 1, amber).rect(chest[0] - 2, chest[1] + 4, 4, 1, g[6]);
  const bowl = part(p, (l) => l.oval(...head, 9.5, 9, g[10]), ink);
  bowl.each((c, x, y) => (c === ink ? c : x + y > head[0] + head[1] + 9 ? g[8] : c)); p.put(bowl);
  const [vx, vy] = [head[0] + look[0], head[1] + look[1]];
  part(p, (l) => l.oval(vx, vy, 6, 5.2, g[1]).oval(vx + 1, vy + 3, 3.6, 1.4, g[4]).rect(vx - 3, vy - 4, 4, 1, g[10]).rect(vx - 4, vy - 3, 1, 3, g[10]), ink);
  limbs.filter((l) => l[0] === 'near').forEach((l) => limb(l, g[10], g[9]));
}
/** A lump of rock with holes in it, lit from the top left. */
function rock(p, points, holes) {
  const l = part(p, (l) => l.blob(points, g[5]), ink), [cx, cy] = points.reduce((s, q) => [s[0] + q[0] / points.length, s[1] + q[1] / points.length], [0, 0]);
  l.each((c, x, y) => (c === ink ? c : !l.has(x, y - 3) || l.get(x, y - 1) === ink || l.get(x, y - 2) === ink ? g[8] : bands([g[7], g[6], g[5], g[5], g[4], g[3]], () => (y - points[1][1]) / (2.4 * (cy - points[1][1])) + (x - cx) / 420 + (noise(x / 9, y / 5, 7) - 0.5) * 0.3, { soft: 0.4 })(x, y)));
  p.put(l);
  for (const [x, y, rx, ry] of holes) p.oval(x + 1, y + 1, rx, ry, g[7]).oval(x, y, rx, ry, g[2]).oval(x + 1, y + 1, rx - 1.6, ry - 1, g[4]);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([g[0], g[1], g[1], g[2], g[2]], (x, y) => y / h * 0.8 + x / w * 0.25, { soft: 0.6 }));
  stars(p, 150, [g[8], g[10], g[5]], 41);
  // A galaxy. It is theirs, which does not help.
  p.each((c, x, y) => {
    const dx = x - 176, dy = y - 27, X = dx * cos(0.3) - dy * sin(0.3), Y = (dx * sin(0.3) + dy * cos(0.3)) / 0.42, r = hypot(X, Y), t = Math.atan2(Y, X);
    if (r > 74) return c;
    const arm = 0.5 + 0.5 * cos(2 * t - 3.7 * Math.log(max(r, 3) / 6)), v = 1.25 * Math.exp(-r / 9) + (0.22 + arm ** 1.6 * 0.85) * Math.exp(-r / 40) * (1 - (r / 76) ** 4) + (noise(x / 4, y / 3, 5) - 0.5) * 0.16;
    return v < 0.17 ? c : bands([g[2], g[3], g[4], g[5], g[6], g[8], g[10]], () => (v - 0.12) * 1.12, { soft: 0.5 })(x, y);
  });
  stars(p, 60, [g[10], g[10], g[7]], 77, (x, y) => hypot(x - 176, (y - 27) * 1.8) < 76);

  // Small rocks, far off.
  for (const [x, y, r] of [[14, 20, 5], [26, 33, 3], [128, 14, 4], [250, 66, 4], [156, 84, 5], [168, 97, 3], [6, 58, 3]]) part(p, (l) => l.blob([[x - r, y], [x - r * 0.4, y - r * 0.8], [x + r * 0.7, y - r * 0.6], [x + r, y + r * 0.3], [x + r * 0.1, y + r * 0.8]], (u, v) => (u + v < x + y - 1 ? g[6] : g[4])), ink);

  // The world they are on, all of it.
  rock(p, [[4, 100], [22, 88], [52, 82], [88, 81], [120, 86], [140, 98], [146, 112], [128, 130], [70, 140], [18, 130], [0, 114]], [[28, 101, 8, 3], [66, 106, 12, 4], [118, 104, 9, 3.4], [96, 94, 5, 1.8], [40, 112, 5, 2], [136, 113, 4, 2]]);
  // The signpost: five ways to go, and one that points straight up.
  part(p, (l) => l.rect(84, 8, 3, 78, g[7]).rect(84, 8, 1, 78, g[9]).rect(86, 8, 1, 78, g[5]), ink);
  part(p, (l) => l.poly([[82, 12], [82, 8], [78, 8], [85.5, 1], [93, 8], [89, 8], [89, 12]], g[9]), ink);
  for (const [y, side, n, c] of [[14, 1, 30, g[10]], [23, -1, 34, g[8]], [32, 1, 24, g[9]], [41, -1, 26, g[10]], [50, 1, 32, g[8]]]) {
    const X = (k) => 85.5 + side * k, tilt = side * (y % 4) * 0.6;
    part(p, (l) => l.poly([[X(-6), y], [X(n - 5), y + tilt], [X(n), y + 3.5 + tilt], [X(n - 5), y + 7 + tilt], [X(-6), y + 7]], c), ink);
    for (let k = 0, x = 1; x < n - 9; k++) { const m = 2 + round(hash(k, y, 3, 3) * 3); p.rect(side > 0 ? X(x) : X(x) - m, y + 3 + tilt * (x / n), m, 1, g[3]); x += m + 2; }
    p.dot(85, y + 2, g[4]).dot(85, y + 5, g[4]);
  }

  // The one with the map, which has more folds than it had in the shop.
  p.oval(38, 91, 22, 2.4, g[3]);
  astronaut(p, { hip: [40, 68], chest: [40, 56], head: [40, 38], look: [1, 3], pack: null, limbs: [['near', 8, [[36, 72], [35, 80], [34, 87]], 5.4], ['near', 8, [[45, 72], [46, 80], [47, 87]], 5.4]] });
  const sheet = [[12, 57], [21, 53], [30, 57], [40, 53], [50, 57], [59, 53], [68, 57]];
  part(p, (l) => { for (let i = 0; i < 6; i++) { const [a, b] = [sheet[i], sheet[i + 1]]; l.poly([a, b, [b[0], b[1] + 21], [a[0], a[1] + 21]], i % 2 ? g[8] : g[10]); } l.poly([[12, 78], [21, 74], [19, 85], [9, 88]], g[8]).poly([[9, 88], [19, 85], [23, 93], [12, 96]], g[10]); }, ink);
  for (const [x, y] of sheet.slice(1, 6)) p.line([[x, y], [x, y + 20]], g[6]);
  p.curve([[16, 72], [24, 61], [34, 70], [44, 60], [52, 68], [60, 60]], (x, y) => (x % 4 < 3 ? g[4] : null)).line([[61, 58], [65, 62]], g[2]).line([[65, 58], [61, 62]], g[2]).ring(35, 63, 2, 2, g[5]).ring(54, 73, 1.6, 1.6, g[5]).ring(26, 71, 3, 2, g[5]).rect(43, 70, 6, 1, g[6]).rect(43, 72, 4, 1, g[6]).rect(15, 91, 5, 1, g[6]);
  for (const x of [12, 68]) part(p, (l) => l.oval(x, 65, 4, 3.6, g[4]).oval(x - 1, 64, 1.6, 1.4, g[6]), ink);
  // The one who is sure it is that way.
  p.oval(118, 93, 16, 2.4, g[3]);
  astronaut(p, { hip: [117, 76], chest: [117, 63], head: [118, 45], look: [4, 0], pack: [[105, 60], [105, 74]], limbs: [['far', 8, [[121, 79], [124, 86], [125, 92]], 5.4], ['far', 7, [[122, 60], [133, 58], [146, 55]], 4], ['near', 8, [[114, 79], [112, 87], [112, 93]], 5.4], ['near', 7, [[112, 62], [107, 72], [116, 76]], 4]] });
  part(p, (l) => l.rect(149, 53, 5, 2, g[4]), ink);

  // The ship, bonnet up, on a rock of its own.
  rock(p, [[176, 106], [190, 97], [214, 94], [240, 96], [256, 104], [262, 118], [230, 130], [186, 126]], [[200, 106, 8, 2.6], [234, 109, 10, 3], [184, 113, 4, 1.6]]);
  for (const [x, y, r] of [[198, 50, 2.6], [203, 45, 3.6], [211, 40, 4.6], [222, 35, 5.6], [236, 31, 6.4]]) p.oval(x + 1, y + 1, r, r * 0.9, g[3]).oval(x, y, r - 0.8, r * 0.9 - 0.8, g[5]).oval(x - r * 0.25, y - r * 0.3, r * 0.4, r * 0.3, g[6]);
  part(p, (l) => l.line([[204, 88], [200, 98]], g[6], 2).line([[236, 88], [241, 98]], g[6], 2).rect(196, 98, 8, 2, g[7]).rect(237, 98, 9, 2, g[7]), ink);
  part(p, (l) => l.poly([[236, 74], [250, 58], [254, 60], [250, 82]], g[7]).poly([[250, 78], [258, 80], [258, 86], [249, 87]], g[4]), ink);
  part(p, (l) => l.oval(224, 68, 13, 12, g[4]).each((c, x, y) => (y > 72 ? null : x + y < 285 ? g[7] : c)), ink);
  p.curve([[215, 69], [217, 62], [222, 59]], g[10]);
  const hull = part(p, (l) => l.blob([[190, 80], [198, 73], [216, 71], [238, 72], [251, 78], [248, 88], [230, 92], [204, 91], [192, 87]], g[9]), ink);
  hull.each((c, x, y) => (c === ink ? c : y > 87 ? g[6] : y > 81 ? g[8] : y < 75 ? g[10] : c)); p.put(hull);
  p.rect(192, 82, 58, 1, g[5]).rect(222, 73, 1, 17, g[5]).rect(238, 73, 1, 16, g[5]).rect(232, 78, 3, 1, g[4]);
  part(p, (l) => l.poly([[190, 76], [206, 71], [204, 75], [192, 81]], g[1]).poly([[206, 71], [203, 54], [200, 54], [203, 72]], g[8]), ink);
  p.rect(195, 76, 3, 1, g[6]).rect(199, 75, 3, 1, g[7]);
  for (const [x, y] of [[190, 85], [254, 74]]) part(p, (l) => l.rect(x, y, 3, 3, amber), ink);
  part(p, (l) => l.poly([[176, 100], [181, 90], [186, 100]], g[10]).poly([[179, 98], [181, 94], [183, 98]], g[2]), ink);
  return p;
};
