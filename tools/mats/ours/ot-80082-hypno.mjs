// Our own: a stage hypnotist who has only managed himself, and a front row of owls.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, round_ } from '../bits.mjs';

export const shows = 'A stage hypnotist put to sleep by his own watch, and a front row of owls who are wide awake.';

const ink = '#12141b', pink = shades('#cf5069'), slate = shades('#6e7886'), night = ['#1d2029', '#2c2f38', '#3a3f4b', '#4a515f'], cream = '#ffe1d6', white = '#f4f1f1', skin = ['#d99d94', '#f3c6b8'];
const { atan2, cos, floor, hypot, PI, sin } = Math;

/** An owl in its seat, seen from behind. Its head has come right round to look at us, unless `away`. */
function owl(p, x, y, r, [dark, mid, light], { tufts = true, away = false, look = 0, eye = cream } = {}) {
  part(p, (l) => { l.blob([[x - r * 0.95, y + 34], [x - r, y + 20], [x - r * 0.7, y + 10], [x + r * 0.7, y + 10], [x + r, y + 20], [x + r * 0.95, y + 34]], mid).each((c, u) => (u > x + r * 0.45 ? dark : c)); for (let j = 0; j < 3; j++) for (let i = -2; i <= 2; i++) { const u = x + i * 5 + (j % 2) * 2, v = y + 15 + j * 5; if (l.has(u - 1, v) && l.has(u + 1, v)) l.dots([[u - 1, v], [u, v + 1], [u + 1, v]], u > x + r * 0.45 ? ink : light); } }, ink);
  part(p, (l) => {
    if (tufts) for (const s of [-1, 1]) l.poly([[x + s * r * 0.95, y - 1], [x + s * r * 1.02, y - 15], [x + s * r * 0.25, y - 8]], s < 0 ? mid : dark);
    l.oval(x, y, r, 11, mid).each((c, u, v) => (u > x + r * 0.6 || v > y + 8 ? dark : c));
    if (away) for (const [a, b] of [[-6, -4], [0, -5], [5, -4], [-3, 0], [3, 0], [-6, 4], [0, 4], [5, 4]]) l.dots([[x + a - 1, y + b], [x + a, y + b + 1], [x + a + 1, y + b]], light);
    else l.oval(x - r * 0.44, y, r * 0.46, 8, light).oval(x + r * 0.44, y, r * 0.46, 8, light).line([[x - 2, y - 8], [x, y - 5], [x + 2, y - 8]], dark);
  }, ink);
  if (away) return;
  for (const s of [-1, 1]) { const u = x + s * Math.round(r * 0.44); part(p, (l) => l.oval(u, y, 4.4, 4.4, eye), dark); p.oval(u + look, y, 2.4, 2.4, ink).dot(u + look - 1, y - 1, white); }
  part(p, (l) => l.poly([[x - 1.5, y + 3], [x + 1.5, y + 3], [x, y + 8]], pink[5]), ink);
}

export default (w, h) => {
  // The back cloth, painted with a few dull stars, and the light that falls on it.
  const p = new Pic(w, h, bands([night[1], night[2], night[2], night[3]], (x, y) => y / 80, { soft: 0.4 }));
  for (let i = 0; i < 26; i++) { const x = 40 + floor(hash(i, 1, 4, 4) * 180), y = 12 + floor(hash(i, 2, 4, 4) * 56); p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], slate[i % 3 ? 2 : 3]); }
  p.poly([[56, 0], [82, 0], [138, 80], [40, 80]], (x, y) => { const a = 56 - y * 0.2, b = 82 + y * 0.7, d = Math.min(x - a, b - x); return d > 5 || (x + y) % 2 ? slate[3] : null; });
  // Boards, with his own patch of light on them.
  p.rect(0, 68, w, 16, (x, y) => (y === 68 ? ink : y % 5 === 2 ? night[0] : pink[1])).oval(88, 76, 48, 6, (x, y) => (y % 5 === 2 ? pink[2] : pink[3]));

  // The wheel he brought, on its stand. It is still going round.
  const [cx, cy, r] = [190, 40, 25];
  p.oval(190, 76, 24, 3, night[0]);
  part(p, (l) => l.line([[190, 50], [174, 76]], night[1], 4).line([[190, 50], [206, 76]], night[1], 4).rect(177, 68, 27, 2, night[3]), slate[5]);
  part(p, (l) => l.oval(cx, cy, r + 2, r + 2, slate[4]), ink);
  p.ring(cx, cy, r + 1.6, r + 1.6, slate[6]).oval(cx, cy, r, r, (x, y) => { const t = atan2(y - cy, x - cx) / (2 * PI) + Math.sqrt(hypot(x - cx, y - cy)) * 0.46; return [pink[4], ink, cream, ink][((floor(t * 4) % 4) + 4) % 4]; });
  part(p, (l) => l.oval(cx, cy, 2, 2, pink[5]), ink);
  part(p, (l) => l.line([[218, 40], [224, 40], [224, 47]], slate[5], 2).oval(224, 48, 2, 2, pink[4]), ink);

  // The great man. His legs first, then his coat.
  p.oval(80, 77, 17, 2, pink[1]);
  part(p, (l) => l.poly([[72, 54], [80, 54], [79, 74], [73, 74]], night[1]).poly([[80, 54], [89, 54], [89, 74], [83, 74]], night[1]).blob([[67, 77], [69, 73], [79, 73], [79, 77]], ink).blob([[82, 77], [83, 73], [90, 73], [95, 77]], ink), slate[6]);
  part(p, (l) => l.poly([[72, 37], [90, 37], [93, 46], [90, 57], [97, 70], [91, 72], [84, 58], [78, 58], [70, 72], [64, 70], [71, 56], [69, 46]], (x, y) => (y > 58 && (x > 88 || x < 73) ? pink[2] : x < 73 ? night[2] : night[1])).poly([[77, 37], [86, 37], [83, 54], [80, 54]], white), slate[6]);
  p.line([[76, 38], [80, 53]], pink[4]).line([[87, 38], [83, 53]], pink[4]).dots([[81, 45], [81, 49]], ink);
  part(p, (l) => l.line([[72, 41], [66, 51], [69, 60]], night[2], [6, 5]).oval(70, 62, 2.4, 2.4, white), slate[6]);
  // The arm that is still working.
  part(p, (l) => l.line([[89, 41], [101, 40], [113, 33]], night[1], [7, 6, 5]).rect(112, 30, 2, 5, white).blob([[114, 29], [120, 28], [121, 33], [115, 35]], white), slate[6]);

  // His head, fallen to one side, under a hat that has slipped. `at` tilts it.
  const at = (x, y) => { const a = -0.36, u = x - 81, v = y - 37; return [81 + u * cos(a) - v * sin(a), 37 + v * cos(a) + u * sin(a)]; }, tilt = (pts) => pts.map(([x, y]) => at(x, y));
  part(p, (l) => l.poly(tilt(round_(0, 0, 1, 28).map(([x, y]) => [81 + x * 9.4, 28 + y * 10.4])), skin[1]).poly(tilt([[86, 19], [91, 24], [90, 34], [85, 38]]), skin[0]).poly(tilt([[70, 22], [73, 22], [73, 28], [71, 28]]), ink).poly(tilt([[89, 22], [92, 22], [91, 29], [89, 28]]), ink), ink);
  part(p, (l) => l.poly(tilt([[69, 19], [93, 19], [93, 22], [69, 22]]), night[1]).poly(tilt([[73, 8], [89, 8], [88, 19], [74, 19]]), night[1]).poly(tilt([[74, 14], [88.5, 14], [88, 19], [74, 19]]), pink[4]).line(tilt([[75.5, 10], [76, 13]]), slate[5], 2), slate[6]);
  for (const x of [77, 86]) { const [u, v] = at(x, 26.6).map(Math.round); p.dots([[u - 2, v], [u - 1, v + 1], [u, v + 1], [u + 1, v]], ink); }
  p.line(tilt([[81.5, 27], [81, 30.5]]), skin[0], 2);
  part(p, (l) => l.line(tilt([[76, 34.6], [79, 33], [81.5, 33.6], [84, 33], [87, 34.6]]), ink, 2), null);
  part(p, (l) => l.poly([[76, 37], [81, 39], [76, 42]], pink[4]).poly([[86, 37], [81, 39], [86, 42]], pink[3]), ink);
  // The bubble that goes with it.
  part(p, (l) => l.oval(63, 34, 6, 6, slate[5]).oval(63, 34, 5, 5, slate[4]).rect(60, 30, 2, 2, white).dot(59, 32, white), pink[6]);

  // The watch, where it was, and where it is.
  const hang = (a) => [118 + 31 * sin(a), 35 + 31 * cos(a)];
  for (let a = -0.8; a < 0.8; a += 0.09) { const [x, y] = hang(a); p.dot(x, y + 9, slate[6]); }
  for (const a of [-0.75, -0.2]) { const [x, y] = hang(a); p.ring(x, y, 5, 5, slate[a < -0.5 ? 4 : 5]).line([[118, 35], [x, y - 5]], slate[a < -0.5 ? 4 : 5]); }
  const [wx, wy] = hang(0.5).map(Math.round);
  p.line([[118, 35], [wx - 3, wy - 7]], cream);
  part(p, (l) => l.rect(wx - 4, wy - 8, 4, 3, pink[4]).oval(wx, wy, 7, 7, pink[4]).oval(wx, wy, 5, 5, white), ink);
  p.line([[wx, wy], [wx, wy - 4]], ink).line([[wx, wy], [wx + 3, wy + 1]], ink).line([[wx - 6, wy - 2], [wx - 4, wy - 5]], pink[6]);

  // Curtains at the sides, and a short one along the top.
  const folds = (u) => [pink[2], pink[3], pink[4], pink[5], pink[4], pink[3], pink[1]][((floor(u) % 7) + 7) % 7];
  for (const s of [1, -1]) part(p, (l) => { const X = (x) => (s > 0 ? x : w - 1 - x); l.poly([[X(-3), -2], [X(38), -2], [X(32), 24], [X(17), 48], [X(20), 56], [X(24), 84], [X(-3), 84]], (x, y) => { const u = s > 0 ? x : w - 1 - x; return folds(u * (y < 48 ? 34 / (40 - y * 0.45) : 34 / (18 + (y - 48) * 0.18)) * 0.62 + (s > 0 ? 0 : 3)); }); l.poly([[X(-3), 47], [X(18), 47], [X(18), 52], [X(-3), 52]], cream).poly([[X(12), 52], [X(15), 52], [X(16), 61], [X(11), 61]], cream); }, ink);
  part(p, (l) => { for (let i = 0; i < 8; i++) { const x = i * 37; l.blob([[x - 19, -9], [x + 19, -9], [x + 17, 3], [x, 9], [x - 17, 3]], (u, v) => folds((u - x) * 0.5 + v * 0.2 * (u < x ? -1 : 1) + 4)); } }, ink);

  // Lights along the edge of the stage, and the dark in front of it.
  p.rect(0, 84, w, 31, night[0]).rect(0, 82, w, 3, slate[3]).rect(0, 82, w, 1, slate[6]).rect(0, 85, w, 1, ink);
  for (let x = 13; x < w; x += 26) part(p, (l) => l.oval(x, 81, 4, 3, cream).rect(x - 4, 82, 9, 2, slate[4]), ink);

  // The front row.
  const grey = [slate[2], slate[3], slate[5]], rose = [pink[1], pink[2], pink[5]], coal = [night[1], night[2], slate[4]], pale = [slate[4], slate[5], white];
  owl(p, 19, 86, 15, grey, { look: 1 });
  owl(p, 56, 91, 13, pale, { tufts: false, eye: pink[5] });
  owl(p, 92, 87, 15, rose);
  owl(p, 129, 91, 14, coal, { away: true });
  owl(p, 166, 87, 15, grey, { eye: pink[5], look: -1 });
  owl(p, 203, 93, 12, pale, { tufts: false });
  owl(p, 240, 86, 15, coal, { look: -1 });
  for (let i = 0; i < 7; i++) { const x = 19 + i * 37; part(p, (l) => l.blob([[x - 17, 118], [x - 16, 106], [x - 10, 103], [x + 10, 103], [x + 16, 106], [x + 17, 118]], pink[2]).each((c, u, v) => (v < 105 ? pink[4] : u > x + 11 ? pink[1] : c)), ink); p.dots([[x - 6, 109], [x + 6, 109]], pink[4]); }
  // Somebody brought popcorn.
  part(p, (l) => l.poly([[67, 97], [80, 97], [78, 111], [69, 111]], (x) => (floor((x - 67) / 2.6) % 2 ? white : pink[4])).oval(70, 95, 3, 2, cream).oval(75, 94, 3, 3, white).oval(79, 96, 2, 2, cream), ink);
  return p;
};
