// Our own: a ladybird's morning, seen from down among the grass.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Ladybirds climbing dewy grass blades beside a daisy, with one of them just taking off.';

const leaf = shades('#9ad486'), sky = '#e2ecf2', red = shades('#b01c38'), black = '#1c1418', soft = '#46343d', white = '#f8fbfc', wing = '#c5d6e2', wing2 = '#a5bccd', sun = shades('#f0c64e'), drop = '#bfe0ee';
const { sin, cos, PI, atan2 } = Math;
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

/** A blade of grass through the points, wide at its foot, folded down its middle: light on the left half, dark on the right. */
function blade(p, points, wide, [lit, dark, rib], edge) {
  const l = p.layer(), m = l.layer(), pts = smooth(points, false, 14);
  l.line(pts, dark, [wide, wide * 0.95, wide * 0.8, wide * 0.5, 1.4]);
  m.line(pts.map(([x, y]) => [x - wide * 0.24, y]), lit, [wide * 0.55, wide * 0.52, wide * 0.44, wide * 0.26, 1]);
  l.put(m, 0, 0, { only: (x, y) => l.has(x, y) }); if (rib) l.put(l.layer().line(pts.slice(0, -10), rib), 0, 0, { only: (x, y) => l.has(x, y) });
  if (edge) l.outline(edge);
  return p.put(l);
}

/** A ladybird from the side: `n` dots long, walking the way `turn` points, on its feet at x, y. */
function ladybird(p, x, y, n, turn = 0, flip = 1) {
  const c = cos(turn), s = sin(turn), k = n / 40, at = (a, b) => [x + flip * (a * c + b * s) * k, y + (b * c - a * s) * k], l = p.layer(), poly = (list, col, q = l) => q.poly(smooth(list.map(([a, b]) => at(a, b)), true, 6), col);
  // Legs and feelers.
  const legs = p.layer(); for (const [a, b] of [[-10, -5], [1, 1], [12, 7]]) legs.line([at(a, -6), at(b + a * 0.35, 0), at(b + a * 0.35 + 3, 1)], black, n > 30 ? 2 : 1);
  legs.line(smooth([at(20, -13), at(25, -17), at(28, -15)]), black).line(smooth([at(19, -15), at(22, -21), at(26, -22)]), black);
  p.put(legs);
  poly([[-20, -4], [-19, -14], [-11, -22], [0, -25], [10, -20], [15, -11], [14, -4], [0, -3]], red[4]);
  on(l, (t) => {
    poly([[-24, -2], [-21, -10], [-8, -8], [8, -8], [17, -12], [17, 0]], red[3], t);
    poly([[-13, -17], [-7, -21], [0, -22], [-3, -19], [-10, -14]], red[5], t);
    for (const [a, b, r] of [[-12, -11, 3.6], [-1, -15, 4], [1, -5, 3.2], [9, -13, 3], [-7, -23, 3]]) t.oval(...at(a, b), r * k, r * k, black);
  });
  poly([[13, -4], [13, -15], [18, -17], [23, -13], [23, -7], [19, -4]], black);
  l.outline(black); p.put(l);
  p.line([at(12, -17), at(14, -10), at(14, -5)], black, n > 30 ? 2 : 1);
  if (n > 30) p.oval(...at(17, -14), 1.6 * k, 1.4 * k, white).rect(...at(20.5, -11), 2, 2, white); else p.dot(...at(17, -13), white).dot(...at(20, -10), white);
}

/** A drop of dew. */
const dew = (p, x, y, r) => { part(p, (l) => l.oval(x, y, r, r * 1.1, drop).each((c, a, b) => (a > x + r * 0.2 && b > y ? wing2 : c)), leaf[1]); p.rect(x - r * 0.5, y - r * 0.6, r > 2.5 ? 2 : 1, r > 2.5 ? 2 : 1, white); };

export default (w, h) => {
  const p = new Pic(w, h, bands([sky, sky, '#d6ead9', '#c6e6bb'], (x, y) => y / 105, { soft: 0.6 }));
  // The sun behind it all, and far grass with no edges.
  p.oval(150, 34, 27, 27, white);
  for (let i = 0; i < 34; i++) { const x = i * 8.2 - 6 + hash(i, 1, 1, 1) * 6, n = 34 + hash(i, 2, 1, 1) * 44, b = (hash(i, 3, 1, 1) - 0.5) * 30; blade(p, [[x, 118], [x + b * 0.1, 118 - n * 0.5], [x + b * 0.5, 118 - n * 0.85], [x + b, 118 - n]], 7, i % 2 ? ['#c0e4b4', '#b2dba4'] : ['#b2dba4', leaf[5]]); }
  for (let i = 0; i < 20; i++) { const x = i * 14 - 4 + hash(i, 4, 1, 1) * 9, n = 26 + hash(i, 5, 1, 1) * 40, b = (hash(i, 6, 1, 1) - 0.5) * 40; blade(p, [[x, 118], [x, 118 - n * 0.5], [x + b * 0.4, 118 - n * 0.85], [x + b, 118 - n]], 9, [leaf[4], leaf[3]]); }

  // The daisy on the right.
  p.line(smooth([[206, 118], [210, 90], [214, 60]]), leaf[1], 6).line(smooth([[206, 118], [210, 90], [214, 60]]), leaf[3], 4).line(smooth([[205, 118], [209, 90], [213, 60]]), leaf[5]);
  part(p, (l) => { for (let i = 0; i < 17; i++) { const a = (i / 17) * 2 * PI, q = l.layer(); q.oval(214 + 21 * cos(a), 42 + 15 * sin(a), 12, 4.4, sin(a - 0.6) > 0.2 ? wing : white, atan2(15 * sin(a), 21 * cos(a))).outline(wing2, { inside: true }); l.put(q); } }, soft);
  part(p, (l) => { l.oval(214, 41, 12, 9, sun[4]); on(l, (t) => t.oval(218, 47, 13, 7, sun[3])); for (const [x, y] of [[208, 36], [213, 35], [218, 37], [206, 40], [211, 40], [216, 41], [209, 44]]) l.rect(x, y, 2, 1, sun[6]); for (const [x, y] of [[220, 43], [214, 46], [219, 47], [210, 47]]) l.rect(x, y, 2, 1, sun[2]); }, sun[1]);

  // Near blades, with a line round them.
  const near = [leaf[4], leaf[3], leaf[5]], edge = leaf[0];
  blade(p, [[244, 124], [238, 90], [244, 56], [262, 30]], 17, near, edge);
  blade(p, [[96, 124], [104, 92], [98, 58], [82, 32]], 13, near, edge);
  blade(p, [[-4, 120], [-2, 80], [8, 44], [26, 12]], 17, near, edge);
  // The one that bows to the left under the big one.
  blade(p, [[150, 126], [140, 94], [112, 76], [70, 72], [34, 82], [16, 100]], 20, [leaf[5], leaf[3], leaf[6]], edge);
  blade(p, [[176, 126], [172, 104], [180, 82], [196, 74]], 13, near, edge);

  // Three that walk. The big one has the best view.
  ladybird(p, 84, 64, 52, -0.06, -1);
  ladybird(p, 11, 52, 21, 1.8, -1);
  ladybird(p, 232, 78, 22, 1.5, -1);
  // One has found the daisy.
  ladybird(p, 219, 34, 19, 0.1, -1);

  // And one that is off: wing cases up, wings out, going up to the left.
  const X = 150, Y = 34;
  for (const s of [-1, 1]) part(p, (l) => { l.blob([[X + s * 3, Y - 2], [X + s * 16, Y - 6], [X + s * 32, Y + 1], [X + s * 34, Y + 9], [X + s * 24, Y + 13], [X + s * 9, Y + 8]], wing); on(l, (t) => t.line([[X + s * 4, Y], [X + s * 32, Y + 4]], wing2).line([[X + s * 6, Y + 3], [X + s * 28, Y + 11]], wing2).line([[X + s * 14, Y + 1], [X + s * 20, Y - 5]], wing2)); }, soft);
  for (const s of [-1, 1]) p.line([[X + s * 4, Y + 8], [X + s * 9, Y + 14], [X + s * 9, Y + 18]], black).line([[X + s * 4, Y + 2], [X + s * 9, Y + 9]], black);
  part(p, (l) => { l.oval(X, Y + 8, 6, 10, soft); on(l, (t) => { for (let y = Y + 2; y < Y + 20; y += 4) t.rect(X - 8, y, 16, 1, black); }); }, black);
  for (const s of [-1, 1]) part(p, (l) => { l.blob([[X + s * 2, Y - 4], [X + s * 5, Y - 15], [X + s * 15, Y - 23], [X + s * 24, Y - 21], [X + s * 24, Y - 12], [X + s * 14, Y - 4]], s < 0 ? red[4] : red[3]); on(l, (t) => t.oval(X + s * 10, Y - 11, 2.6, 2.6, black).oval(X + s * 18, Y - 16, 3, 3, black).oval(X + s * 18, Y - 7, 2, 2, black)); if (s < 0) l.line([[X - 14, Y - 20], [X - 20, Y - 20]], red[6]); }, black);
  part(p, (l) => l.oval(X, Y - 5, 5, 4, black).oval(X, Y - 10, 3, 2, black).rect(X - 4, Y - 6, 2, 2, white).rect(X + 3, Y - 6, 2, 2, white), black);
  p.line([[X - 2, Y - 12], [X - 5, Y - 16]], black).line([[X + 2, Y - 12], [X + 5, Y - 16]], black);
  // How it got there.
  for (const [x, y] of [[138, 64], [136, 70], [139, 76], [145, 79]]) p.rect(x, y, 2, 1, soft);

  // Dew.
  for (const [x, y, r] of [[36, 82, 4], [120, 80, 3], [22, 97, 3], [246, 60, 3], [2, 84, 3], [172, 110, 3], [100, 106, 3.4], [240, 104, 2.4]]) dew(p, x, y, r);
  return p;
};
