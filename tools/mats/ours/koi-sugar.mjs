// Our own: feeding time under a pink bridge, with every mouth in the pond open.
import { Pic, bands, hash, mix, smooth } from '../kit.mjs';
import { part, petals } from '../bits.mjs';

export const shows = 'Somebody on a pink bridge dropping sugar sweets to five begging koi, and a sixth coming late from the lilies.';

const ink = '#2b2358', deep = '#4e468c', pond = '#6a5fb0', haze = '#8c78c4', lilac = '#b88ad0', blush = '#dcaee0', pale = '#f6d5ec', white = '#fdf1f8', pink = '#f573b8', rose = '#cc4c97', plum = '#8a3480', gold = '#ffe3a0';
const { PI, abs, floor, hypot, max, min, round, sin } = Math;

/** A body along a line from head to tail. `wide` is a list of half widths, `paint(t, s, u, v)` the colour: t along, s from the back (-1) to the belly (1). Gives back where a spot of the body is. */
function body(l, line, wide, paint, side = 1) {
  const pts = smooth(line, false, 12), far = [0];
  pts.slice(1).forEach((p, i) => far.push(far[i] + hypot(p[0] - pts[i][0], p[1] - pts[i][1])));
  const long = far.at(-1), half = (t) => { const k = max(0, min(0.9999, t)) * (wide.length - 1), i = floor(k); return wide[i] + (wide[i + 1] - wide[i]) * (k - i); };
  const turn = (i) => { const a = pts[max(0, i - 1)], b = pts[min(pts.length - 1, i + 1)], d = hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  if (paint) for (let y = 0; y < l.h; y++) for (let x = 0; x < l.w; x++) {
    let best = 1e9, i = 0; pts.forEach((p, k) => { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < best) { best = d; i = k; } });
    const [a, b] = turn(i), v = ((y - pts[i][1]) * a - (x - pts[i][0]) * b) * side, u = far[i] + (x - pts[i][0]) * a + (y - pts[i][1]) * b, t = u / long, n = half(t); if (abs(v) <= n && hypot(x - pts[i][0], y - pts[i][1]) <= max(n, 3)) l.dot(x, y, paint(t, v / n, u, v));
  }
  return (t, v) => { const i = max(0, min(pts.length - 1, round(t * (pts.length - 1)))), [a, b] = turn(i), more = (t - i / (pts.length - 1)) * long; return [pts[i][0] + a * more - b * v * side, pts[i][1] + b * more + a * v * side]; };
}

const WIDE = [0.42, 0.66, 0.82, 0.93, 1, 1, 0.99, 0.95, 0.88, 0.8, 0.7, 0.58, 0.46, 0.38];
/** A koi begging: `line` goes from its nose to its tail, `n` is half its width. Its head is up in the air and the rest just under the water. */
function beggar(p, line, n, side, spot, open = true) {
  const l = p.layer(), at = body(l, line, [], null, side), under = (c) => mix(c, haze, 0.55);
  l.blob([at(0.94, -n * 0.3), at(1.12, -n * 0.9), at(1.34, -n * 1.3), at(1.24, 0), at(1.34, n * 0.9), at(1.1, n * 0.6), at(0.94, n * 0.3)], under(blush));
  l.blob([at(0.34, -n * 0.8), at(0.44, -n * 1.6), at(0.52, -n * 1.6), at(0.66, -n * 0.8)], pale).line([at(0.44, -n * 0.9), at(0.5, -n * 1.4)], lilac).line([at(0.52, -n * 0.9), at(0.57, -n * 1.2)], lilac);
  l.outline(ink);
  body(l, line, WIDE.map((k) => k * n + 1), () => ink, side);
  body(l, line, WIDE.map((k) => k * n), (t, s) => { const c = spot(t, s) ? (s > 0.3 || t > 0.8 ? rose : pink) : s > 0.35 || t > 0.8 ? blush : s > 0 ? pale : white; return s > 0.5 && t > 0.3 ? under(c) : c; }, side);
  for (let t = 0.3; t < 1; t += 0.01) l.dot(...at(t, n * 0.5 * WIDE[floor(t * 13)]), white);
  // Its mouth, an O pushed out at the bridge.
  const [mx, my] = at(0.01, 0), [q, r] = at(0.01, n), tilt = Math.atan2(r - my, q - mx);
  if (open) l.put(l.layer().oval(mx, my, n * 0.52, n * 0.34, pale, tilt).outline(ink)).oval(mx, my, n * 0.3, n * 0.14, plum, tilt);
  const [ex, ey] = at(0.17, -n * 0.15).map(round); l.oval(ex, ey, 1.2, 1.2, white).rect(ex, ey - 1, 2, 2, ink).curve([at(0.27, -n * 0.8), at(0.3, 0), at(0.27, n * 0.7)], lilac);
  l.curve([at(0.05, n * 0.5), at(0.03, n * 1), at(0.08, n * 1.3)], pale);
  // The water round it.
  const [x, y] = at(0.3, n * 1.1); p.curve([[mx + (x - mx) * 0.2, y + 3], [x, y + 4], at(0.7, n * 1.9), at(1.1, n * 1.7)], blush);
  p.put(l);
}

/** A water lily: petals behind, petals in front, a gold middle. */
function lily(p, x, y, k) {
  const petal = (a, n, c) => part(p, (l) => { const u = sin(a), v = -Math.cos(a) * 0.95; l.blob([[x, y], [x + u * n * 0.55 + v * 2.3 * k, y + v * n * 0.55 - u * 2.3 * k], [x + u * n, y + v * n], [x + u * n * 0.55 - v * 2.3 * k, y + v * n * 0.55 + u * 2.3 * k]], c); }, rose);
  for (const [a, n, c] of [[-1.35, 9, blush], [1.35, 9, blush], [-0.85, 11, pale], [0.85, 11, blush], [-0.42, 12, pale], [0.42, 12, pale], [0, 12.5, white]]) petal(a, n * k, c);
  p.oval(x, y - 5 * k, 2.4 * k, 1.4 * k, gold);
  for (const [a, n, c] of [[-1.5, 8, white], [1.5, 8, pale], [-0.9, 6.5, white], [0.9, 6.5, pale], [0, 5, white]]) petal(a, n * k, c);
}
const leaf = (p, x, y, r, c = pink, cut = 1) => { p.oval(x + 1, y + 2, r, r * 0.36, deep); part(p, (l) => l.oval(x, y, r, r * 0.36, c).each((v, a, b) => (b > y + r * 0.18 ? rose : v)).poly([[x, y], [x + cut * r * 0.55, y + r * 0.5], [x + cut * r * 1.05, y + r * 0.2]], null), plum); for (const a of [-2.7, -2.1, -1.4, -0.6, 2.4]) p.line([[x, y], [x + Math.cos(a) * r * 0.8, y + sin(a) * r * 0.27]], c === pink ? '#ff9ccd' : pale); };

export default (w, h) => {
  const p = new Pic(w, h, bands([haze, lilac, '#cb9bd8', blush, '#ecc4e6', pale], (x, y) => y / 64, { soft: 0.6 }));
  // A low sun with long clouds, and round trees on the far bank.
  p.oval(214, 38, 17, 17, white);
  for (const [x, y, n] of [[150, 12, 60], [164, 15, 74], [196, 30, 40], [172, 46, 30], [96, 8, 30], [10, 10, 34], [22, 13, 40], [226, 22, 34]]) p.rect(x, y, n, 2, pale).rect(x + 5, y + 2, n - 12, 1, '#ecc4e6');
  p.rect(0, 55, w, 8, haze);
  for (let i = 0; i < 26; i++) { const x = i * 10.6 + hash(i, 1, 3, 1) * 5, r = 6 + hash(i, 2, 3, 1) * 7; p.oval(x, 62 - r * 0.5, r, r * 0.85, i % 3 ? lilac : haze); }
  for (let i = 0; i < 26; i++) { const x = i * 10.6 + hash(i, 1, 3, 1) * 5, r = 6 + hash(i, 2, 3, 1) * 7; p.oval(x - 2, 60 - r * 0.7, r * 0.5, r * 0.3, i % 3 ? '#cb9bd8' : lilac); }

  // The pond, with the sun and the trees in it.
  p.rect(0, 63, w, h, bands([haze, haze, pond, pond, '#5b519e', deep], (x, y) => (y - 63) / 52, { soft: 0.6 })).rect(0, 63, w, 1, deep);
  for (const [x, y, n] of [[200, 66, 30], [206, 69, 18], [198, 72, 28], [208, 75, 14]]) p.rect(x, y, n, 1, pale);
  for (const [x, y, n] of [[6, 70, 20], [236, 68, 22], [240, 74, 18], [146, 78, 14], [136, 90, 18], [4, 104, 22], [100, 108, 26], [148, 104, 16], [120, 74, 12], [232, 82, 24]]) p.rect(x, y, n, 1, lilac);

  // The bridge: the far rail, the arch, and what is under it.
  const deck = (x) => 60 - 31 * sin(PI * (x + 14) / 172), arch = Array.from({ length: 87 }, (_, i) => -14 + i * 2);
  for (const x of [3, 25, 47, 72, 97, 119, 141]) part(p, (l) => l.rect(x - 1, deck(x) - 17, 3, 18, rose).rect(x - 2, deck(x) - 19, 5, 3, gold), ink);
  part(p, (l) => l.line(arch.map((x) => [x, deck(x) - 13]), pink, 2.6), ink);
  p.line(arch.map((x) => [x, deck(x) - 7]), plum, 1);
  part(p, (l) => l.poly([...arch.map((x) => [x, deck(x)]), ...arch.slice().reverse().map((x) => [x, deck(x) + 8 + 5 * (Math.abs(x - 72) / 86) ** 2])], rose), ink);
  p.line(arch.map((x) => [x, deck(x) + 1]), '#ff9ccd', 2).line(arch.map((x) => [x, deck(x) + 3]), pink);
  for (let x = -8; x < 156; x += 8) p.rect(x, deck(x) + 5, 2, 2, plum);
  // Its shadow on the water.
  for (let x = 0; x < 142; x++) { const y = 66 + 13 * sin(PI * (x + 14) / 172); for (let j = 0; j < 5; j++) if ((round(y) + j) % 3 !== 2) p.dot(x, y + j, deep); }

  // The islet it ends on, with a lantern.
  part(p, (l) => l.blob([[140, 66], [148, 59], [166, 57], [184, 60], [194, 66], [186, 71], [160, 73], [144, 71]], lilac).each((c, x, y) => (y > 68 ? haze : y < 61 + (x % 5 > 2 ? 1 : 0) ? blush : c)), ink);
  part(p, (l) => l.rect(172, 46, 4, 15, blush).rect(175, 46, 1, 15, lilac).rect(168, 59, 12, 3, lilac).rect(169, 37, 10, 8, lilac).rect(171, 38, 6, 6, gold).rect(168, 45, 12, 2, blush).poly([[164, 37], [170, 31], [178, 31], [184, 37]], blush).rect(173, 28, 2, 3, lilac), ink);
  part(p, (l) => l.oval(157, 57, 8, 6, rose).oval(155, 55, 6, 4, pink).dots([[151, 55], [155, 52], [158, 55], [154, 57], [161, 58], [158, 60]], pale), ink);

  // The late one, only its back and its wake.
  p.line([[170, 86], [186, 78], [214, 74]], blush).line([[172, 90], [192, 97], [214, 100]], blush);
  beggar(p, [[174, 86], [186, 86], [202, 87], [218, 84]], 6, 1, (t, s) => (t > 0.28 && t < 0.5) || t > 0.72, false);

  // Lilies on the right, one pad on the left.
  leaf(p, 234, 104, 20, pink, -1); leaf(p, 246, 90, 13, lilac, 1); leaf(p, 204, 110, 13, lilac, 1); leaf(p, 166, 106, 10, pink, 1);
  lily(p, 238, 101, 1.6); lily(p, 252, 87, 0.9); lily(p, 166, 104, 0.6);

  // The five who came at once.
  beggar(p, [[40, 74], [30, 77], [14, 81], [-6, 82]], 6, -1, (t, s) => t < 0.24 || (t > 0.5 && t < 0.8));
  beggar(p, [[72, 72], [82, 76], [98, 80], [118, 79]], 6, 1, (t, s) => (t > 0.3 && t < 0.52 && s < 0.6) || t > 0.72);
  beggar(p, [[43, 88], [32, 93], [14, 98], [-10, 98]], 8, -1, (t, s) => t > 0.3 && t < 0.62 && s < 0.7 - t);
  beggar(p, [[70, 86], [82, 91], [102, 95], [128, 92]], 8, 1, (t, s) => t < 0.2 || (t > 0.4 && t < 0.6) || (t > 0.75 && s < 0));
  beggar(p, [[58, 101], [72, 106], [94, 111], [124, 110]], 9, 1, (t, s) => t > 0.22 && t < 0.62 && s < 0.6 - Math.abs(t - 0.42) * 3);

  // The one with the bag, feet over the edge.
  part(p, (l) => l.rect(70, 27, 4, 12, pale).rect(76, 27, 4, 12, pale).rect(69, 38, 5, 3, plum).rect(75, 38, 5, 3, plum), ink);
  part(p, (l) => l.blob([[66, 29], [66, 18], [70, 12], [78, 12], [82, 18], [83, 29]], white).each((c, x, y) => (y > 21 && y < 25 ? pink : x > 78 ? blush : (x * 3 + y * 5) % 17 === 0 ? pink : c)), ink);
  part(p, (l) => l.line([[70, 16], [62, 22], [55, 24]], white, 4).oval(54, 25, 1.6, 1.6, '#ffdcc8'), ink);
  part(p, (l) => l.rect(84, 20, 8, 9, gold).rect(84, 20, 8, 2, white).rect(86, 24, 4, 2, pink), ink);
  part(p, (l) => l.oval(74, 7, 6, 6, '#ffdcc8').blob([[67, 9], [66, 3], [71, -1], [78, 0], [82, 5], [82, 12], [78, 13], [77, 6], [71, 4]], deep), ink);
  p.rect(70, 8, 1, 2, ink).rect(74, 8, 1, 2, ink).rect(71, 11, 2, 1, rose);
  for (const [x, y] of [[53, 33], [56, 42], [51, 52], [58, 62], [55, 72]]) p.dots([[x, y - 1], [x - 1, y], [x + 1, y], [x, y + 1]], gold).dot(x, y, white);
  petals(p, 26, [pale, pink, white], 7, (x, y) => y < 60 && (x < 40 || x > 96));
  return p;
};
