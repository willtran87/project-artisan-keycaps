// Our own: a child's drawing in crayon, with the crayons still lying on it.
import { Pic, hash, noise, shades, smooth } from '../kit.mjs';
import { part, round_ } from '../bits.mjs';

export const shows = 'A crayon drawing of a dinosaur in sunglasses who rides a skateboard and flies a kite past a crooked house.';

const { PI, cos, floor, max, round, sin } = Math;
const paper = '#f4f4f2', mint = '#a9d3c0', green = '#55ab8a', blue = '#6db9dc', deep = '#3b7fb5', yellow = '#f0c93a', orange = '#ec9440', red = '#e5566a', pink = '#f4a3b0', black = '#3d4152', brown = '#a5714f', ink = '#2e3040';

/** A crayon line: thick, a bit unsure of itself, with paper showing through where the hand was light. */
function draw(p, pts, c, wide = 2, seed = 1, closed = false) {
  const l = p.layer(), s = smooth(pts, closed, 6).map(([x, y]) => [x + (noise(x / 9, y / 9, 1, seed) - 0.5) * 2.4, y + (noise(x / 9, y / 9, 7, seed) - 0.5) * 2.4]);
  if (closed) s.push(s[0]);
  l.line(s, c, wide); l.each((v, x, y) => (noise(x / 2.2, y / 2.2, 3, seed) < 0.2 ? null : v));
  for (let i = 0; i < l.px.length; i++) if (l.px[i] && noise((i % l.w) / 2.2, floor(i / l.w) / 2.2, 3, seed) < 0.17) l.px[i] = null;
  return p.put(l);
}
/** Colouring in: strokes to and fro that do not quite keep inside the lines. `lean` is how they slant. */
function rub(p, pts, c, { lean = 1, gap = 5, on = 3, seed = 1, round = true } = {}) {
  const l = p.layer(); if (round) l.blob(pts, c); else l.poly(pts, c);
  const far = p.layer(); for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) { const s = x + y * lean + noise(x / 14, y / 14, 2, seed) * 5, k = floor(s / gap), over = floor(hash(k, seed, 5, 5) * 4) - 1; if (s - k * gap < on && (l.has(x, y) || (over > 0 && l.has(x - over, y + over)))) far.dot(x, y, c); }
  return p.put(far);
}

export default (w, h) => {
  const p = new Pic(w, h, paper);
  // The sky is at the top, as everybody knows, and it stops when the arm got tired.
  const strip = (x) => 9 + 3 * sin(x / 11) + 2 * sin(x / 4.3);
  for (let x = 0; x < 222; x++) for (let y = 0; y < strip(x) - max(0, x - 208) * 0.6; y++) if (floor((x + y * 1.4 + noise(x / 20, y / 9, 1, 3) * 6) / 6) % 2 || y < 3) p.dot(x, y, blue);
  // Three birds, a star that is out early, and a balloon with nobody in it.
  for (const [x, y] of [[20, 24], [31, 30], [118, 22]]) p.curve([[x - 5, y - 2], [x - 2, y - 4], [x, y], [x + 3, y - 4], [x + 6, y - 3]], black, 1.6);
  const star = round_(242, 34, 9, 10, -PI / 2).map(([x, y], i) => (i % 2 ? [242 + (x - 242) * 0.45, 34 + (y - 34) * 0.45] : [x, y])); p.poly(star, yellow).line([...star, star[0]], orange, 2);
  const bag = round_(94, 27, 11, 12); rub(p, bag, red, { gap: 5, on: 4, seed: 7 }); for (const x of [90, 98]) draw(p, [[94, 16], [x, 27], [94, 38]], yellow, 2, x); draw(p, bag, red, 2, 71, true);
  p.line([[88, 37], [90, 45]], black).line([[100, 37], [98, 45]], black); rub(p, [[89, 46], [99, 46], [98, 52], [90, 52]], brown, { round: false, gap: 4, on: 3 }); draw(p, [[89, 46], [99, 46], [98, 52], [90, 52], [89, 45]], brown, 2, 72);

  // Grass, all along.
  for (let x = -2; x < w; x += 4) { const n = 7 + 7 * hash(x, 1, 1, 1); draw(p, [[x, 116], [x + 1, 116 - n * 0.6], [x + 3 + 2 * hash(x, 2, 1, 1), 116 - n]], x % 3 ? green : mint, 2, x + 9); }

  // The rainbow, in the four colours there were.
  for (const [r, c] of [[43, red], [38, orange], [33, yellow], [28, mint], [23, blue]]) draw(p, Array.from({ length: 13 }, (_, i) => { const a = PI + (i / 12) * PI; return [212 + r * cos(a), 88 + r * 1.05 * sin(a) + (i === 0 || i === 12 ? 6 : 0)]; }), c, 4, r);

  // The house. It leans, but so did the table.
  rub(p, [[13, 63], [49, 60], [52, 103], [15, 104]], yellow, { round: false, seed: 4, lean: 0.7 });
  rub(p, [[7, 63], [28, 36], [56, 60]], red, { round: false, seed: 6, lean: -1 });
  draw(p, [[13, 63], [14, 84], [15, 104], [33, 105], [52, 103], [51, 82], [49, 61]], orange, 2, 4);
  draw(p, [[6, 64], [16, 50], [28, 35], [42, 47], [57, 60], [32, 63], [6, 64]], red, 2, 5);
  rub(p, [[27, 82], [38, 81], [39, 103], [28, 104]], blue, { round: false, seed: 3, lean: 1.4, gap: 4 }); draw(p, [[27, 104], [27, 92], [28, 81], [38, 81], [38, 92], [39, 103]], deep, 2, 8); p.rect(35, 92, 2, 2, black);
  for (const [x, y] of [[18, 69], [40, 67]]) { p.rect(x, y, 8, 8, paper); draw(p, [[x, y], [x + 8, y], [x + 8, y + 8], [x, y + 8], [x, y]], deep, 2, x).line([[x + 4, y], [x + 4, y + 8]], deep).line([[x, y + 4], [x + 8, y + 4]], deep); }
  draw(p, [[40, 45], [40, 34], [46, 34], [47, 50]], brown, 2, 9);
  draw(p, [[43, 31], [47, 26], [42, 22], [38, 26], [43, 29], [50, 24], [49, 16], [42, 14], [42, 20], [50, 20], [57, 14]], black, 1.6, 12);

  // A flower as tall as the house, which is how flowers feel.
  draw(p, [[67, 108], [69, 90], [66, 74], [67, 60]], green, 3, 14);
  rub(p, [[68, 92], [76, 82], [82, 82], [78, 90]], green, { seed: 5, gap: 4 }); draw(p, [[68, 92], [76, 82], [83, 81], [78, 90], [68, 93]], green, 2, 15);
  for (const [i, [x, y]] of round_(67, 51, 8.5, 6).entries()) { rub(p, round_(x, y, 5, 8), pink, { seed: i, gap: 4, on: 3 }); draw(p, round_(x, y, 5, 8), red, 2, i + 20, true); }
  p.oval(67, 51, 4.6, 4.6, yellow); draw(p, round_(67, 51, 4.6, 8), orange, 2, 31, true);

  // The dinosaur, going to the right as fast as the page allows.
  for (const [x, y, n] of [[82, 100, 12], [78, 94, 9], [84, 72, 11], [80, 66, 8]]) draw(p, [[x, y], [x + n / 2, y + 0.4], [x + n, y]], deep, 2, y);
  const body = [[95, 82], [104, 84], [112, 74], [122, 62], [134, 55], [139, 46], [138, 32], [146, 23], [160, 22], [172, 27], [176, 35], [172, 42], [158, 45], [154, 54], [156, 68], [153, 82], [142, 90], [124, 92], [110, 92], [98, 88]];
  for (const [x, y, a] of [[101, 81, -2.3], [111, 72, -2.4], [120, 61, -2.3], [130, 53, -2.2], [135, 42, -2.9], [136, 30, -2.6], [145, 21, -1.9]]) { const t = [[x - 5 * sin(a), y + 5 * cos(a)], [x + 9 * cos(a), y + 9 * sin(a)], [x + 5 * sin(a), y - 5 * cos(a)]]; p.poly(t, yellow); draw(p, [t[0], t[1]], orange, 2, x).line([t[1], t[2]], orange, 2); }
  const whole = p.layer().blob(body, paper).poly([[120, 86], [132, 86], [131, 99], [119, 99]], paper).poly([[140, 84], [152, 82], [153, 99], [141, 99]], paper); p.put(whole);
  rub(p, body, mint, { seed: 8, gap: 6, on: 5, lean: 0.8 }); rub(p, [[120, 88], [131, 88], [131, 98], [120, 98]], mint, { round: false, gap: 5, on: 4 }); rub(p, [[141, 86], [152, 84], [152, 98], [142, 98]], mint, { round: false, gap: 5, on: 4 });
  p.blob([[136, 60], [150, 58], [152, 70], [148, 82], [134, 86], [126, 80], [128, 70]], paper); rub(p, [[136, 60], [150, 58], [152, 70], [148, 82], [134, 86], [126, 80], [128, 70]], yellow, { seed: 2, gap: 5, on: 2, lean: -0.4 });
  draw(p, body, green, 2.6, 40, true);
  for (const x of [120, 141]) draw(p, [[x, 89], [x - 1, 99], [x + 14, 99], [x + 11, 88]], green, 2.4, x);
  // The arms: small, but one of them is busy.
  draw(p, [[151, 60], [158, 63], [165, 58]], green, 2.4, 44).line([[164, 58], [168, 55]], green, 2).line([[165, 59], [169, 60]], green, 2); draw(p, [[146, 66], [152, 71], [158, 70]], green, 2.4, 45);
  // Sunglasses, a nose and a very large smile.
  p.poly([[149, 36], [158, 38], [173, 35], [168, 42], [157, 43]], paper).line(smooth([[148, 35], [158, 38], [174, 34]]), red, 2).line(smooth([[149, 37], [157, 43], [168, 42], [174, 35]]), red, 2); for (const x of [154, 159, 164, 169]) p.line([[x, 38], [x, 42]], red);
  p.rect(147, 26, 10, 7, black).rect(160, 26, 10, 7, black).rect(156, 27, 5, 2, black).line([[139, 30], [147, 27]], black, 2).line([[149, 31], [152, 27]], blue).line([[162, 31], [165, 27]], blue).rect(173, 32, 2, 2, green);
  // The skateboard.
  draw(p, [[104, 95], [112, 101], [138, 102], [160, 101], [168, 95]], red, 4, 50);
  for (const x of [118, 155]) { p.oval(x, 107, 4, 4, yellow); draw(p, round_(x, 107, 4, 8), orange, 2, x, true); }

  // The kite, on a long string.
  p.line(smooth([[168, 57], [180, 58], [184, 46], [196, 42]]), black);
  rub(p, [[199, 14], [213, 24], [199, 43], [187, 26]], red, { round: false, gap: 5, on: 4, seed: 6 }); rub(p, [[199, 14], [213, 24], [200, 27]], yellow, { round: false, gap: 4, on: 4 }); rub(p, [[187, 26], [200, 27], [199, 43]], yellow, { round: false, gap: 4, on: 4 });
  draw(p, [[199, 14], [206, 19], [213, 24], [207, 33], [199, 43], [192, 34], [187, 26], [193, 20], [199, 13]], red, 2, 52); p.line([[199, 15], [199, 42]], red).line([[188, 26], [212, 24]], red);
  draw(p, [[199, 43], [204, 49], [214, 46], [220, 38], [230, 36]], deep, 1.6, 53); for (const [x, y] of [[205, 49], [215, 45], [223, 37]]) p.poly([[x, y], [x - 3, y - 3], [x - 3, y + 3]], pink).poly([[x, y], [x + 3, y - 3], [x + 3, y + 3]], pink);

  // A cat under the rainbow, or it may be a sofa. It has whiskers.
  rub(p, [[199, 84], [205, 80], [221, 80], [226, 85], [225, 99], [201, 99]], orange, { gap: 5, on: 3, seed: 3 }); draw(p, [[199, 99], [198, 88], [203, 81], [213, 80], [223, 82], [226, 90], [226, 99]], orange, 2, 60);
  p.oval(202, 80, 8, 7, paper); rub(p, round_(202, 80, 8, 8), orange, { gap: 5, on: 3, seed: 9 }); draw(p, [[194, 80], [193, 70], [199, 74], [205, 74], [211, 70], [210, 80], [207, 87], [197, 87], [194, 80]], orange, 2, 61);
  p.rect(198, 78, 2, 3, black).rect(205, 78, 2, 3, black).rect(202, 82, 2, 1, red); for (const s of [-1, 1]) p.line([[202 + s * 5, 83], [202 + s * 12, 81]], black).line([[202 + s * 5, 84], [202 + s * 12, 86]], black); draw(p, [[226, 92], [234, 88], [233, 78], [238, 76]], orange, 2, 62);

  // The crayons themselves, which are real, and a worm of wax where one was tried out.
  const crayon = (x, y, a, c, n = 34) => {
    const t = shades(c), at = (u, v) => [x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a)], q = (l, u0, v0, u1, v1, k) => l.poly([at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], k);
    p.poly([at(0, -4), at(n + 6, -2), at(n + 6, 2), at(0, 4)].map(([i, j]) => [i + 1, j + 4]), '#d5d5d6');
    part(p, (l) => { q(l, 0, -4, n, 4, t[4]); q(l, 0, -4, n, -2, t[5]); q(l, 0, 2, n, 4, t[3]); q(l, 4, -4, 6, 4, t[2]); q(l, n - 6, -4, n - 4, 4, t[2]); l.poly([at(n, -3), at(n + 7, -1.2), at(n + 7, 1.2), at(n, 3)], t[3]); }, ink);
    p.line([at(10, 0), at(12, -1), at(14, 1), at(16, -1), at(18, 1), at(20, 0)], t[2]);
  };
  crayon(256, 6, PI - 0.3, blue, 28); crayon(208, 106, 0.04, red, 38);
  return p;
};
