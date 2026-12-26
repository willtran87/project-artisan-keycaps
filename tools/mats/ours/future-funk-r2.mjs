// Our own: a roller disco with a lit floor, late on a Saturday.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Two people roller skating on a floor of lit tiles under a mirror ball, with a DJ between the speakers.';

const ink = '#08080a', pale = '#afd7d9', pink = shades('#cc5492'), teal = shades('#0fb1af'), gold = shades('#e8d23c'), wall = '#17141f', wall2 = '#211b2c', hall = '#2c2239', white = '#f2fbf8', brown = '#8a4f3d', tan = '#d79a70', hair = '#3a2233';

/** Somebody skating. `j` holds the joints, counted from the hip: head, neck, both hands by way of the elbows, both feet by way of the knees. */
function skater(p, x, y, j, { skin, top, legs, boot, wheel }) {
  const at = (q) => q.map(([a, b]) => [x + a, y + b]);
  part(p, (l) => l.line(at(j.armB), top[2], [5, 4]).line(at(j.armB).slice(1), skin, [3, 3]), ink);
  for (const [k, tone] of [[j.legB, legs[2]], [j.legA, legs[4]]]) {
    const [, , [fx, fy]] = at(k), s = j.face;
    part(p, (l) => l.line(at(k), tone, [6, 6, 9]), ink);
    part(p, (l) => l.poly([[fx - s * 3, fy], [fx + s * 2, fy], [fx + s * 6, fy + 3], [fx + s * 6, fy + 5], [fx - s * 3, fy + 5]], boot).rect(fx - 4 + (s > 0 ? 1 : -2), fy + 5, 9, 1, white), ink);
    for (const u of [-1, 5]) part(p, (l) => l.rect(fx + s * u - 1, fy + 7, 3, 3, wheel), ink);
  }
  const [[nx, ny]] = at([j.neck]);
  part(p, (l) => l.line([[x, y], [nx, ny + 2]], top[4], [8, 11]).line([[x - 4, y + 2], [x + 4, y + 2]], gold[5], 2), ink);
  p.line([[nx - 3, ny + 2], [x - 2, y - 3]], top[6]);
  part(p, (l) => l.line(at(j.armA), top[5], [5, 4]).line(at(j.armA).slice(1), skin, [3, 3]), ink);
}

export default (w, h) => {
  const p = new Pic(w, h, wall);
  // The wall: tall panels, and a row of bulbs along the top.
  for (let x = 0; x < w; x += 20) p.rect(x, 0, 18, 62, bands([wall, wall2, hall], (a, b) => b / 60, { soft: 0.6 }));
  // Beams from two lamps on the ceiling.
  for (const [x, a, c] of [[36, 96, pink[3]], [224, 160, teal[3]], [130, 40, teal[2]], [132, 222, pink[2]]]) p.poly([[x, 0], [x + 3, 0], [a + 16, 64], [a - 16, 64]], (u, v) => (v < 34 || (u + v) % 2 ? mix(p.get(u, v), c, 0.35) : null));
  // The dots of light the ball throws on the wall.
  for (let k = 0; k < 6; k++) for (let i = 0; i < 9 + k * 2; i++) { const a = (i / (9 + k * 2)) * 6.283 + k * 0.3, r = 32 + k * 19, x = 130 + r * 1.2 * Math.cos(a), y = 25 + r * 0.62 * Math.sin(a); if (y < 58) p.poly([[x - 1.5, y], [x + 1.5, y - 1], [x + 1.5, y + 1], [x - 1.5, y + 2]], [pink[5], pale, gold[4], teal[4]][(i + k) % 4]); }

  // The floor: lit tiles, all of them running to one point.
  const tile = (x, y) => { const d = y - 38, u = ((x - 130) / d) * 3.1 + 40.5, v = 260 / d, i = Math.floor(u), j = Math.floor(v), edge = 0.42 / d * 3.1; if (u - i < edge * 2 || Math.floor(260 / (d + 1)) !== j) return ink; const n = hash(i, j, 3, 8), far = y < 76; return (i + j) % 2 ? (n < 0.5 ? wall2 : hall) : n < 0.2 ? gold[far ? 3 : 4] : n < 0.58 ? pink[far ? 2 : 3] : n < 0.92 ? teal[far ? 2 : 3] : '#5f8f98'; };
  p.rect(0, 62, w, h - 62, tile).rect(0, 61, w, 2, ink).rect(0, 60, w, 1, pink[5]);

  // The mirror ball.
  p.rect(130, 0, 1, 8, pale);
  part(p, (l) => l.oval(130, 25, 18, 18, (x, y) => { const dy = (y - 25) / 18.4, row = Math.floor((Math.asin(Math.max(-1, Math.min(1, dy))) + 1.6) * 4.1), half = Math.sqrt(Math.max(0.01, 1 - dy * dy)), t = (x - 130) / 18.4 / half, c0 = (Math.asin(Math.max(-1, Math.min(1, t))) + 1.6) * 4.1, col = Math.floor(c0), lit = -t * 0.6 - dy * 0.8 + hash(col, row, 6, 1) * 0.7; if ((c0 - col) * half * 4.5 < 0.9 || Math.floor((Math.asin(Math.max(-1, Math.min(1, dy - 1 / 18.4))) + 1.6) * 4.1) !== row) return lit > 0.55 ? teal[3] : lit > 0 ? teal[1] : hall; return lit > 0.95 ? white : lit > 0.55 ? pale : lit > 0.2 ? teal[4] : lit > -0.1 ? pink[4] : lit > -0.4 ? teal[2] : pink[2]; }).rect(127, 5, 7, 3, pale), ink);
  for (const [x, y] of [[122, 15], [141, 30]]) p.line([[x - 4, y], [x + 4, y]], white).line([[x, y - 4], [x, y + 4]], white);

  // Behind the desk: somebody with headphones and two records going round.
  part(p, (l) => l.oval(130, 47, 4, 5, tan).poly([[125, 47], [125, 41], [135, 41], [135, 46], [133, 43], [127, 43]], hair).poly([[121, 62], [122, 54], [127, 51], [133, 51], [138, 54], [139, 62]], gold[4]), ink);
  p.curve([[125, 47], [126, 40], [130, 39], [134, 40], [135, 47]], pale).rect(124, 45, 2, 4, pink[4]).rect(135, 45, 2, 4, pink[4]).rect(127, 47, 3, 1, ink).rect(131, 47, 3, 1, ink);
  part(p, (l) => { l.rect(102, 58, 57, 15, hall).rect(102, 58, 57, 2, pale).rect(102, 71, 57, 2, wall); for (const x of [113, 147]) l.oval(x, 57, 8, 1.6, ink).oval(x, 57, 2, 0.5, pink[5]); for (let i = 0; i < 9; i++) l.rect(106 + i * 6, 63, 3, 5, [pink[4], teal[4], gold[4]][i % 3]); }, ink);

  // Speakers to the ceiling, cropped by the edges.
  for (const [x, f] of [[-8, 1], [232, -1]]) part(p, (l) => { l.rect(x, 6, 36, 78, hall).rect(x, 6, 36, 1, pink[5]).rect(f > 0 ? x + 34 : x, 6, 2, 78, wall2); for (const [y, r] of [[17, 6], [39, 13], [68, 13]]) l.oval(x + 18, y, r, r, ink).ring(x + 18, y, r - 1, r - 1, teal[3]).oval(x + 18, y, r - 4, r - 4, wall2).oval(x + 18, y, r / 3, r / 3, pink[4]).dot(x + 16, y - 1, white); }, ink);

  // Left: arms out, one leg behind. Right: a kick. Far right: low, one arm along the floor.
  p.oval(62, 111, 24, 2, ink).oval(202, 111, 22, 2, ink);
  skater(p, 62, 66, { face: 1, neck: [5, -20], armA: [[4, -17], [13, -22], [20, -33]], armB: [[3, -17], [-7, -15], [-17, -20]], legA: [[1, 4], [6, 19], [3, 34]], legB: [[-1, 4], [-9, 17], [-24, 22]] }, { skin: brown, top: gold, legs: pink, boot: white, wheel: gold[4] });
  part(p, (l) => l.oval(67, 36, 9, 9, hair).oval(64, 32, 4, 3, '#5a3550'), ink);
  p.oval(71, 40, 4, 5, brown).rect(69, 38, 7, 2, pink[4]).rect(72, 43, 3, 1, white);
  skater(p, 200, 66, { face: -1, neck: [2, -20], armA: [[1, -17], [-10, -20], [-18, -13]], armB: [[3, -17], [13, -25], [16, -36]], legA: [[0, 4], [-12, 9], [-25, 3]], legB: [[1, 4], [4, 19], [3, 34]] }, { skin: tan, top: teal, legs: shades(pale), boot: pink[4], wheel: white });
  part(p, (l) => l.oval(202, 38, 6, 7, tan).blob([[196, 34], [202, 29], [210, 32], [213, 42], [218, 48], [210, 50], [206, 42], [204, 34]], pink[2]).line([[196, 34], [209, 33]], gold[5], 2), ink);
  p.rect(198, 38, 1, 2, ink).rect(202, 38, 1, 2, ink).rect(198, 42, 4, 1, white);
  return p;
};
