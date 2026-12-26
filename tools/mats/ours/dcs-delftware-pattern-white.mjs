// Our own: a shelf of blue and white pots, one of which is a cat.
import { Pic, shades } from '../kit.mjs';
import { part, round_ } from '../bits.mjs';

export const shows = 'A shelf of hand painted blue and white pottery, and a cat who hopes to pass for a vase.';

const white = '#efeeea', bright = '#ffffff', shade = '#cdcee3', pale = '#b4b5d2', soft = '#dddeea', mid = '#6f76c8', blue = '#3037a8', deep = '#232a80', ink = '#171b55', orange = shades('#e8894c'), leaf = shades('#5f7fa8'), wood = shades('#8a90c4');

/** A pot: `shape` draws its outline and `paint` what is on it. It is round, so it gets darker to the right. */
function pot(p, shape, paint) {
  const l = p.layer(); shape(l, white); const body = l.layer().put(l), on = l.layer(); paint(on); l.put(on, 0, 0, { only: (x, y) => body.has(x, y) });
  for (let y = 0; y < p.h; y++) {
    let a = -1, b = -1; for (let x = 0; x < p.w; x++) if (body.has(x, y)) { if (a < 0) a = x; b = x; }
    for (let x = a; a >= 0 && x <= b; x++) { const t = (x - a) / (b - a + 1), c = l.get(x, y); if (t > 0.76) l.dot(x, y, { [white]: shade, [blue]: deep, [mid]: blue, [pale]: mid }[c] ?? c); else if (t > 0.1 && t < 0.2 && c === white) l.dot(x, y, bright); }
  }
  l.outline(ink); p.put(l); return body;
}
/** A painted flower with round petals and two leaves, the way it is done with a brush. */
function rose(l, x, y, r, n = 6) { for (const [a, b] of round_(x, y, r * 0.7, n, 0.5)) l.oval(a, b, r * 0.36, r * 0.36, mid); for (const [a, b] of round_(x, y, r * 0.98, n, 0.5)) if (r > 7) l.dot(a, b, blue); for (const [a, b] of round_(x, y, r * 0.45, n, 0.5)) l.oval(a, b, r * 0.2, r * 0.2, blue); l.oval(x, y, r * 0.26, r * 0.26, white).dot(x, y, blue); }
const sprig = (l, x, y, a, n) => { const at = (t, s = 0) => [x + Math.cos(a) * n * t - Math.sin(a) * s, y + Math.sin(a) * n * t + Math.cos(a) * s]; l.line([at(0), at(1.1)], blue); for (const t of n > 8 ? [0.3, 0.62, 0.92] : [0.4, 0.9]) for (const s of [-1, 1]) l.line([at(t), at(t + 2 / n, s * 3)], mid).dot(...at(t + 2 / n, s * 3), blue); };

export default (w, h) => {
  const p = new Pic(w, h, white);
  // The tiles on the wall: a small faint picture on each, and a fleck in every corner.
  const T = 26, pics = [
    (x, y) => p.line([[x + 7, y + 17], [x + 19, y + 17]], pale).poly([[x + 8, y + 15], [x + 18, y + 15], [x + 16, y + 18], [x + 10, y + 18]], pale).poly([[x + 13, y + 6], [x + 13, y + 14], [x + 18, y + 14]], pale).line([[x + 11, y + 8], [x + 11, y + 14]], pale),
    (x, y) => p.rect(x + 13, y + 12, 1, 8, pale).oval(x + 13, y + 10, 5, 4, pale).line([[x + 8, y + 20], [x + 18, y + 20]], pale),
    (x, y) => p.poly([[x + 11, y + 11], [x + 15, y + 11], [x + 17, y + 20], [x + 9, y + 20]], pale).line([[x + 7, y + 5], [x + 19, y + 15]], pale).line([[x + 19, y + 5], [x + 7, y + 15]], pale),
    (x, y) => p.oval(x + 13, y + 13, 5, 3, pale).line([[x + 8, y + 12], [x + 5, y + 9]], pale).oval(x + 18, y + 10, 2, 2, pale).line([[x + 12, y + 16], [x + 12, y + 19]], pale),
  ];
  for (let j = 0; j < 5; j++) for (let i = 0; i < 11; i++) {
    const x = i * T - 13, y = j * T - 14; if ((i + j) % 2) p.rect(x, y, T, T, '#f7f6f2');
    pics[(i * 3 + j * 2 + (i >> 2)) % 4](x, y);
    for (const [a, b] of [[2, 2], [T - 3, 2], [2, T - 3], [T - 3, T - 3]]) p.dots([[x + a, y + b], [x + a + (a > 9 ? -2 : 2), y + b], [x + a, y + b + (b > 9 ? -2 : 2)], [x + a + (a > 9 ? -1 : 1), y + b + (b > 9 ? -1 : 1)]], pale);
    p.rect(x, y, T, 1, soft).rect(x, y, 1, T, soft);
  }
  // Shadows on the wall, so that everything stands on the shelf.
  for (const [x, y, a, b] of [[74, 58, 38, 37], [26, 80, 16, 18], [130, 74, 20, 24], [217, 66, 21, 32]]) p.oval(x + 3, y + 3, a, b, soft);
  p.rect(0, 92, w, 6, soft);

  // The big plate on its stand: a mill by a canal, and a rim of flowers.
  const cx = 73, cy = 55;
  part(p, (l) => l.line([[50, 97], [58, 82]], wood[2], 4).line([[96, 97], [88, 82]], wood[1], 4), ink);
  part(p, (l) => l.oval(cx, cy, 38, 38, (x, y) => ((x - cx) + (y - cy) > 38 ? shade : (x - cx) + (y - cy) < -40 ? bright : white)), ink);
  p.ring(cx, cy, 36, 36, blue).ring(cx, cy, 25, 25, blue, 0, 2).ring(cx, cy, 23, 23, pale);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * Math.PI + 0.39, X = cx + 30.5 * Math.cos(a), Y = cy + 30.5 * Math.sin(a), b = a + Math.PI / 8, U = cx + 30.5 * Math.cos(b), V = cy + 30.5 * Math.sin(b); rose(p, X, Y, 5, 5); p.oval(U, V, 2, 2, blue).oval(U, V, 0.6, 0.6, white); for (const s of [-1, 1]) p.line([[U + Math.cos(b + s * 1.57) * 3, V + Math.sin(b + s * 1.57) * 3], [U + Math.cos(b + s * 1.2) * 5, V + Math.sin(b + s * 1.2) * 5]], mid, 2); }
  const scene = p.layer();
  scene.rect(40, 63, 70, 20, soft); for (const [x, y, n] of [[56, 66, 9], [80, 67, 12], [52, 70, 14], [74, 72, 18], [60, 75, 16], [70, 78, 8]]) scene.rect(x, y, n, 1, mid);
  scene.blob([[44, 64], [58, 59], [76, 60], [88, 62], [80, 66], [56, 67]], mid).blob([[86, 63], [96, 59], [104, 60], [104, 65], [88, 65]], mid).rect(49, 55, 9, 6, white).poly([[47, 56], [53, 50], [60, 56]], blue).rect(52, 57, 2, 4, blue);
  scene.poly([[65, 45], [74, 45], [77, 62], [62, 62]], (x) => (x > 71 ? deep : blue)).poly([[63, 46], [66, 40], [72, 40], [76, 46]], deep).rect(68, 55, 3, 7, white).rect(68, 49, 2, 2, white);
  // Its sails: a spar with cloth on one side.
  for (const [a, b] of [[-0.8, -0.6], [0.8, 0.6], [0.6, -0.8], [-0.6, 0.8]]) { const at = (t, s) => [69 + a * t - b * s, 43 + b * t + a * s]; scene.poly([at(5, 0), at(20, 0), at(20, 5), at(5, 5)], white).line([at(5, 5), at(20, 5), at(20, 0)], mid).line([at(10, 0), at(10, 5)], mid).line([at(15, 0), at(15, 5)], mid).line([at(0, 0), at(20, 0)], ink, 1); }
  scene.poly([[82, 69], [94, 69], [91, 73], [84, 73]], deep).poly([[88, 55], [88, 67], [95, 67]], mid).poly([[86, 57], [86, 67], [82, 67]], pale).line([[87, 53], [87, 69]], ink);
  for (const [x, y] of [[84, 44], [89, 48], [57, 40]]) scene.dots([[x - 2, y - 1], [x - 1, y], [x, y - 1], [x + 1, y - 2], [x + 2, y - 1]], blue);
  p.put(scene, 0, 0, { only: (x, y) => Math.hypot(x - cx, y - cy) < 22 });

  // The jug.
  part(p, (l) => l.ring(9, 73, 7, 11, white, 0.1, 3), ink);
  pot(p, (l, c) => l.blob([[17, 54], [31, 54], [30, 64], [37, 78], [34, 94], [30, 97], [16, 97], [11, 92], [9, 78], [17, 64]], c).poly([[16, 57], [15, 50], [36, 47], [31, 58]], c), (l) => { rose(l, 23, 80, 9, 6); sprig(l, 14, 90, -2.2, 7); sprig(l, 31, 71, -0.8, 6); l.rect(0, 57, 50, 1, blue).rect(0, 59, 50, 2, mid).rect(0, 62, 50, 1, blue).rect(0, 93, 50, 1, blue).rect(0, 95, 50, 2, blue).line([[14, 52], [36, 49]], blue); });

  // The tulip vase has a spout for every flower.
  const spouts = [[113, 58, -0.5], [121, 50, -0.2], [130, 47, 0], [139, 50, 0.2], [147, 58, 0.5]], tulips = [[104, 32, orange], [116, 20, [ink, deep, blue, mid, white, white, white]], [130, 12, orange], [143, 21, orange], [155, 34, [ink, deep, blue, mid, white, white, white]]];
  for (const [i, [x, y, c]] of tulips.entries()) {
    const [a, b] = spouts[i]; part(p, (l) => l.curve([[a, b], [(a + x) / 2, (b + y) / 2 + 3], [x, y + 5]], leaf[3], 2), ink);
    if (i !== 2) part(p, (l) => l.blob([[a + (x - a) * 0.3, b - 6], [x + (i < 2 ? -6 : 6), y + 14], [x + (i < 2 ? -9 : 9), y + 24], [a + (x - a) * 0.5, b - 1]], i % 2 ? leaf[4] : leaf[3]), ink);
    part(p, (l) => l.blob([[x - 6, y - 7], [x - 3, y - 4], [x, y - 9], [x + 3, y - 4], [x + 6, y - 7], [x + 6, y + 2], [x, y + 6], [x - 6, y + 2]], (u) => (u > x + 3 ? c[2] : u < x - 3 ? c[5] : c[4])).line([[x - 3, y - 3], [x - 1, y + 4]], c[3]).line([[x + 3, y - 3], [x + 1, y + 4]], c[3]), ink);
  }
  pot(p, (l, c) => { for (const [x, y, t] of spouts) l.line([[130 + (x - 130) * 0.6, 68], [x, y]], c, 6).line([[x - 3, y - 1], [x + 3, y - 1 + t * 2]], c, 3); l.blob([[112, 66], [130, 60], [148, 66], [146, 80], [136, 88], [124, 88], [114, 80]], c).poly([[126, 86], [134, 86], [142, 97], [118, 97]], c); }, (l) => { rose(l, 130, 74, 8, 7); sprig(l, 121, 76, 3.4, 6); sprig(l, 139, 76, -0.3, 6); for (const [x, y, t] of spouts) l.line([[x - 4, y + 2], [x + 4, y + 2 + t * 2]], blue).line([[x - 4, y + 5], [x + 4, y + 5 + t * 2]], mid); l.rect(110, 88, 40, 1, blue).rect(110, 94, 40, 2, blue); });

  // The cat. Her markings are her own.
  p.oval(177, 97, 17, 2, pale);
  part(p, (l) => l.curve([[190, 94], [199, 90], [200, 80], [195, 74]], white, [7, 6, 4]).each((c, x, y) => (y < 77 || (y > 82 && y < 86) || (y > 90 && x > 194) ? blue : c)), ink);
  const cat = pot(p, (l, c) => l.blob([[169, 66], [186, 66], [192, 80], [193, 95], [187, 98], [167, 98], [161, 95], [162, 80]], c), (l) => { l.blob([[184, 68], [194, 78], [196, 92], [187, 88], [185, 78]], blue).oval(166, 80, 3, 4, mid); });
  p.rect(177, 86, 1, 11, ink).line([[170, 88], [170, 96]], shade).line([[184, 88], [184, 96]], pale);
  for (const x of [172, 175, 180, 183]) p.rect(x, 96, 1, 2, ink);
  const head = part(p, (l) => l.poly([[164, 53], [163, 39], [172, 46]], white).poly([[182, 46], [191, 39], [190, 53]], blue).oval(177, 55, 14, 11, white).each((c, x, y) => (y < 53 && x > 178 + (y - 44) * 0.35 ? blue : y > 62 && x > 180 ? shade : c)).poly([[165, 48], [165, 43], [169, 47]], orange[6]).poly([[185, 47], [189, 43], [189, 48]], orange[6]), ink);
  // She looks the other way.
  for (const x of [171, 183]) p.oval(x, 55, 2.6, 2.6, ink).oval(x, 55, 2, 2, '#e9d36b').rect(x + 1, 53, 1, 5, ink);
  p.rect(176, 59, 3, 2, orange[5]).dots([[177, 61], [175, 62], [176, 62], [178, 62], [179, 62]], ink).line([[167, 60], [159, 59]], pale).line([[167, 62], [160, 63]], pale).line([[187, 60], [195, 59]], pale).line([[187, 62], [194, 63]], pale);

  // A tall jar with a lid.
  pot(p, (l, c) => l.blob([[210, 42], [226, 42], [235, 52], [236, 66], [230, 84], [227, 97], [209, 97], [206, 84], [200, 66], [201, 52]], c), (l) => {
    rose(l, 217, 66, 11, 7); sprig(l, 207, 58, -2.3, 6); sprig(l, 227, 58, -0.8, 6); sprig(l, 209, 76, 2.2, 7); sprig(l, 225, 76, 0.9, 7);
    l.rect(196, 47, 50, 1, blue).rect(196, 87, 50, 1, blue).rect(196, 93, 50, 3, blue); for (let x = 200; x < 238; x += 6) l.oval(x, 90, 1.5, 1, mid); for (let x = 200; x < 238; x += 5) l.line([[x, 48], [x + 2, 50], [x + 4, 48]], mid);
  });
  pot(p, (l, c) => l.blob([[206, 41], [209, 31], [218, 28], [227, 31], [230, 41]], c).oval(218, 25, 3, 3, c).rect(204, 40, 29, 3, c), (l) => { l.rect(200, 40, 36, 1, blue).rect(200, 42, 36, 1, blue).oval(218, 25, 2, 2, blue); for (let i = -2; i <= 2; i++) l.line([[218 + i * 2, 30], [218 + i * 5, 39]], i % 2 ? mid : blue, 2); });

  // Two little houses at the end.
  for (const [x, y, k] of [[237, 66, 0], [250, 60, 1]]) part(p, (l) => {
    l.rect(x, y + 10, 12, 27, k ? blue : white); if (k) l.poly([[x, y + 10], [x + 3, y + 5], [x + 4, y], [x + 8, y], [x + 9, y + 5], [x + 12, y + 10]], blue); else l.rect(x + 1, y + 7, 10, 3, white).rect(x + 3, y + 4, 6, 3, white).rect(x + 5, y + 1, 2, 3, white);
    const c = k ? white : blue; for (const v of [12, 20]) for (const u of [2, 7]) l.rect(x + u, y + v, 3, 5, c).rect(x + u, y + v + 2, 3, 1, k ? blue : white); l.rect(x + 4, y + 29, 4, 8, c).rect(x + 5, y + 6, 2, 2, c).rect(x, y + 27, 12, 1, c);
  }, ink);

  // The shelf, with a cut paper edge along it.
  p.rect(0, 103, w, 5, pale);
  part(p, (l) => { for (let x = 6; x < w + 13; x += 13) l.oval(x, 105, 6, 6, white); }, ink);
  for (let x = 6; x < w + 13; x += 13) p.rect(x - 1, 105, 3, 3, mid).dots([[x, 104], [x - 2, 106], [x + 2, 106], [x, 108]], blue).dot(x, 106, white).dots([[x - 4, 105], [x + 4, 105]], blue);
  part(p, (l) => l.rect(-1, 98, w + 2, 5, wood[5]).rect(-1, 98, w + 2, 1, bright).rect(-1, 101, w + 2, 2, wood[3]), ink);
  return p;
};
