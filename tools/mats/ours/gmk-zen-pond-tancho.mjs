// Our own: a crane and a koi who both wear the red spot, and have only now found out.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A crane and a white koi, each with a red spot on its head, meeting over the edge of a black winter pond.';

const black = '#0b0c11', night = '#15171e', coal = '#1f222b', slate = '#2c2f3a', stone = '#444752', grey = '#666873', ash = '#8d8e92', silver = '#b4b5b9', pale = '#d9dade', white = '#f4f4f5', red = '#8e1f2a', bright = '#b8323c';
const { abs, floor, hypot, max, min, round, sin } = Math;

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

export default (w, h) => {
  const p = new Pic(w, h, bands([black, night, night, coal], (x, y) => y / 58, { soft: 0.6 }));
  // The moon behind the crane, hills, and snow on its way down.
  p.oval(196, 31, 35, 35, bands([grey, stone, stone, slate], (x, y) => (y + 4) / 70, { soft: 0.5 }));
  hills(p, 48, 8, 40, (x, y, top) => (y - top < 1 ? stone : slate), 6);
  hills(p, 55, 5, 26, (x, y, top) => (y - top < 1 ? slate : coal), 3);
  for (let i = 0; i < 70; i++) { const x = floor(hash(i, 1, 2, 3) * w), y = floor(hash(i, 2, 2, 3) * 58); p.dot(x, y, i % 3 ? ash : white); if (i % 6 === 0) p.rect(x, y, 2, 2, white); }

  // A pine branch from the left, with snow lying on it.
  const pad = (x, y, r) => part(p, (l) => { l.oval(x, y, r, r * 0.42, slate); l.each((c, u, v) => (v < y - r * 0.12 + sin(u * 0.9) * 0.8 ? (v < y - r * 0.2 ? white : pale) : (u + v) % 3 ? c : stone)); }, black);
  part(p, (l) => l.curve([[-3, 22], [18, 20], [38, 27], [60, 22], [84, 29]], stone, [7, 5, 2]).curve([[20, 21], [30, 12], [44, 9]], stone, [4, 2]), black);
  for (const [x, y, r] of [[8, 13, 14], [46, 7, 15], [28, 27, 12], [62, 19, 13], [84, 27, 12], [2, 34, 11]]) pad(x, y, r);

  // The pond, cut open: the top of it is one bright line.
  p.rect(0, 60, w, h, bands([stone, slate, coal, night, night, black], (x, y) => (y - 60) / 50, { soft: 0.6 }));
  p.rect(0, 60, w, 1, silver).rect(0, 61, w, 1, grey);
  // Stones on the bottom.
  for (let i = 0; i < 22; i++) { const x = i * 12.6 + hash(i, 1, 5, 1) * 6, r = 6 + hash(i, 2, 5, 1) * 7, y = 114 - hash(i, 3, 5, 1) * 3; part(p, (l) => l.oval(x, y, r, r * 0.6, i % 3 ? slate : stone).each((c, u, v) => (v < y - r * 0.3 && u < x + r * 0.3 ? (i % 3 ? stone : grey) : u > x + r * 0.45 ? coal : c)), black); }

  // Reeds on the right, snowed on, and two small fish between them.
  for (const [x, y, lean] of [[236, 18, 3], [243, 6, 5], [249, 26, -3], [254, 12, 4], [258, 34, 2]]) { p.curve([[x, 112], [x + 1, 70], [x + lean, y + 10]], stone, 2); p.curve([[x, 88], [x + 6, 72], [x + 10, 70]], stone); p.rect(x + lean - 1, y, 3, 11, slate).rect(x + lean - 1, y, 1, 11, grey).rect(x + lean - 1, y - 1, 3, 2, white); }
  for (const [x, y] of [[226, 82], [234, 90]]) part(p, (l) => l.oval(x, y, 4, 1.6, silver).poly([[x + 4, y], [x + 8, y - 2], [x + 8, y + 3]], ash).dot(x - 3, y, black), black);

  // The crane: legs, tail plumes, body, and the neck bent down to look.
  part(p, (l) => l.line([[201, 52], [203, 74], [201, 106]], grey, 2).line([[214, 52], [218, 76], [216, 108]], stone, 2).line([[194, 108], [201, 105], [207, 109]], grey, 1).line([[209, 110], [216, 107], [223, 111]], stone, 1), black);
  part(p, (l) => l.blob([[212, 30], [230, 30], [243, 37], [250, 53], [244, 48], [244, 58], [237, 50], [234, 57], [228, 48], [212, 46]], black), ash);
  p.curve([[232, 35], [240, 40], [244, 46]], stone).curve([[230, 42], [235, 45], [237, 49]], stone);
  part(p, (l) => l.blob([[178, 36], [186, 26], [202, 22], [222, 26], [236, 36], [226, 46], [208, 53], [192, 51], [181, 45]], (x, y) => (y > 47 - abs(x - 205) * 0.12 ? silver : white)), black);
  for (const [a, b] of [[[190, 34], [214, 44]], [[196, 29], [222, 40]], [[188, 41], [206, 49]]]) p.curve([a, [(a[0] + b[0]) / 2, a[1] + 2], b], silver);
  part(p, (l) => l.curve([[186, 40], [172, 34], [168, 20], [161, 14], [153, 20]], black, [13, 9, 6, 6, 7]), ash);
  p.curve([[170, 32], [166, 20], [162, 14]], slate);
  part(p, (l) => l.oval(153, 20, 5, 4.4, white).poly([[151, 23], [155, 25], [143, 37]], silver), black);
  p.curve([[158, 15], [165, 15], [170, 23]], white, [4, 3, 1]);
  part(p, (l) => l.blob([[149, 17], [153, 14], [158, 15], [156, 18]], bright), black);
  p.rect(152, 20, 2, 2, black);

  // The koi, with long fins, looking back up at it.
  const line = [[142, 76], [126, 82], [104, 90], [80, 91], [58, 86]], n = 13;
  const l = p.layer(), at = body(l, line, [], null, -1), fin = (points, rays) => { l.blob(points, ash); for (const r of rays) l.line(r, pale); };
  fin([at(0.95, -4), at(1.18, -13), at(1.48, -13), at(1.36, -3), at(1.56, 13), at(1.2, 11), at(0.95, 4)], [-1, -0.55, 0.5, 0.95].map((k) => [at(1, k * 3), at(1.42, k * 14)]));
  fin([at(0.3, -10), at(0.4, -21), at(0.52, -20), at(0.74, -12), at(0.68, -6)], [0.42, 0.5, 0.58].map((t) => [at(t, -10), at(t + 0.05, -17)]));
  fin([at(0.55, 9), at(0.68, 19), at(0.78, 18), at(0.7, 6)], [[at(0.62, 10), at(0.73, 17)]]);
  l.outline(black);
  const wide = [0.34, 0.6, 0.76, 0.86, 0.94, 1, 1, 0.98, 0.94, 0.86, 0.76, 0.64, 0.52, 0.42, 0.36, 0.34];
  body(l, line, wide.map((k) => k * n + 1), () => black, -1);
  body(l, line, wide.map((k) => k * n), (t, s, u, v) => {
    if (t < 0.2) { const d = hypot((t - 0.1) * 9, s + 0.62); return d < 0.5 || (d < 0.62 && t < 0.1) ? bright : d < 0.62 ? red : s > 0.6 ? silver : white; }
    const i = floor((v + 60) / 5), a = (u + (i & 1 ? 3.5 : 0)) % 7, b = (v + 60) % 5, edge = abs(hypot(a, b - 2.5) - 3) < 0.6;
    return s > 0.72 ? silver : s < 0.4 && edge ? silver : s > 0.5 ? pale : white;
  }, -1);
  l.line([at(0.2, -8), at(0.215, 0), at(0.19, 7)], ash);
  const [ex, ey] = at(0.1, 1).map(round); l.rect(ex, ey, 2, 2, black);
  l.line([at(0, 2), at(0.06, 4)], black).curve([at(0.02, 4), at(0.03, 9), at(-0.03, 12)], silver);
  l.blob([at(0.24, 6), at(0.34, 14), at(0.46, 22), at(0.46, 12), at(0.34, 4)], pale).line([at(0.3, 7), at(0.42, 17)], ash).line([at(0.33, 6), at(0.44, 13)], ash);
  p.put(l);
  // Rings where the legs go in.
  p.rect(190, 60, 36, 1, white).rect(186, 58, 20, 1, ash).rect(209, 58, 22, 1, ash).rect(180, 62, 12, 1, ash).rect(224, 62, 14, 1, ash).rect(130, 60, 24, 1, white).rect(60, 60, 14, 1, white).rect(22, 60, 8, 1, white);
  return p;
};
