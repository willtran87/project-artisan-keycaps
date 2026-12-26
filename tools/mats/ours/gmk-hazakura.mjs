// Our own: the week the leaves come out, seen from a branch by a cat who has given up on the bird.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { glints, hills, part, petals } from '../bits.mjs';

export const shows = 'A cat with dark paws draped over a cherry branch above a pond, eyed by a small green bird.';

const blush = '#faeaee', pale = '#f7ced9', rose = '#e79aa7', deep = '#e87688', ink = '#4a2433', bark = shades('#b3868c'), coat = '#fdf3ec', point = '#6f3f4c', leaf = shades('#93b07a'), bud = '#c9d79a', blue = '#79b4d6', gold = '#f3c560';
const dim = { [coat]: '#ecd5d3', [point]: '#59303e' };

/** A piece of cat: a shape, its dark parts, the shade along its foot, and a line round it. */
function fur(p, draw, marks, dx = 1, dy = 3) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dim[c] ?? c)).outline(ink);
  p.put(l); return l;
}
/** A blossom with five petals, from the front. */
function flower(p, x, y, r, turn, c = pale, edge = deep) {
  part(p, (l) => { for (let i = 0; i < 5; i++) { const a = turn + (i * 2 * Math.PI) / 5; l.oval(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r * 0.42, r * 0.42, i % 2 ? c : mix(c, '#ffffff', 0.45)); } l.rect(Math.round(x) - 1, Math.round(y) - 1, 2, 2, deep); }, edge);
  p.dot(x + 1, y, gold);
}
/** A young leaf from (x, y), pointing along `turn`. */
const sprig = (p, x, y, n, turn, c = leaf[4]) => { const a = Math.cos(turn), b = Math.sin(turn), u = n * 0.28; part(p, (l) => l.blob([[x, y], [x + a * n * 0.45 - b * u, y + b * n * 0.45 + a * u], [x + a * n, y + b * n], [x + a * n * 0.45 + b * u, y + b * n * 0.45 - a * u]], c), '#56704e'); p.line([[x, y], [x + a * n * 0.75, y + b * n * 0.75]], '#6f8a5f'); };

export default (w, h) => {
  const p = new Pic(w, h, bands([blush, blush, '#f9dee6', pale, '#f3c0cf'], (x, y) => y / 74, { soft: 0.6 }));
  hills(p, 52, 12, 50, '#f2c3d0', 4);
  hills(p, 62, 8, 36, '#ecb0c0', 9);
  // The far bank: a row of cherry trees, some of them already green.
  for (let i = 0; i < 17; i++) { const x = 4 + i * 16 + hash(i, 1, 2, 2) * 6, r = 8 + hash(i, 2, 2, 2) * 4, c = i % 4 === 2 ? ['#c4c79a', '#b0b98a'] : ['#f6d3dd', rose]; p.rect(x, 72, 2, 10, '#b98290').oval(x, 70, r, r * 0.7, c[1]).oval(x - 2, 68, r * 0.7, r * 0.45, c[0]); }
  p.rect(0, 80, w, 3, '#c9b48c').rect(0, 80, w, 1, bud);
  // The pond, with petals gathering on it.
  p.rect(0, 83, w, h, bands(['#dfa3b4', '#e8b5c3', '#efc6d1', '#efc6d1', '#e8b5c3'], (x, y) => (y - 83) / 32, { soft: 0.6 }));
  glints(p, 85, 113, [blush, '#d792a5'], 4, { n: 60 });
  for (const [x, y, a, b] of [[166, 108, 34, 4], [226, 97, 26, 3], [40, 110, 30, 3]]) { p.oval(x, y, a, b, pale); for (let i = 0; i < a; i++) p.dot(x - a + 3 + ((i * 17) % (a * 2 - 5)), y - b + 1 + ((i * 5) % (b * 2)), i % 3 ? '#ffffff' : rose); }

  // The two legs on the far side go behind the branch.
  const sock = (q) => q.rect(0, 84, 130, 30, point);
  fur(p, (l) => l.curve([[92, 72], [93, 86], [90, 95]], coat, [11, 9, 8]), sock);
  fur(p, (l) => l.curve([[64, 72], [66, 86], [64, 96]], coat, [11, 9, 8]), sock);
  // The tree: a trunk on the left, the branch, and what grows off it.
  part(p, (l) => {
    l.curve([[-2, 120], [6, 92], [2, 60], [8, 28], [2, -6]], bark[3], [30, 24, 22, 20, 20]);
    l.curve([[4, 78], [30, 76], [70, 76], [120, 73], [160, 62], [196, 58], [236, 44], [264, 40]], bark[3], [18, 13, 12, 11, 8, 6, 4, 2]);
    l.curve([[158, 63], [180, 74], [204, 78]], bark[3], [6, 4, 2]).curve([[8, 30], [40, 14], [84, 12], [118, 4]], bark[3], [10, 6, 4, 2]).curve([[192, 58], [214, 36], [244, 20]], bark[3], [5, 3, 2]);
  }, ink);
  p.curve([[2, 112], [8, 90], [4, 60], [10, 32]], bark[5], 2).curve([[14, 73], [40, 71], [80, 71], [122, 69], [160, 60], [196, 56], [232, 44]], bark[5]).curve([[18, 80], [60, 80], [118, 77], [156, 66]], bark[1], 2);
  for (const [x, y] of [[4, 100], [9, 84], [6, 70], [11, 52], [7, 40], [148, 68], [172, 61]]) p.line([[x, y], [x + 5, y - 1]], bark[1]);

  // The cat: tail, long back, two legs on this side, and a chin on the bark.
  fur(p, (l) => l.curve([[44, 62], [34, 72], [32, 86], [37, 98], [32, 108], [25, 106]], point, [9, 8, 7, 7, 6, 4]));
  fur(p, (l) => l.blob([[40, 72], [38, 60], [48, 50], [66, 48], [90, 49], [112, 54], [122, 66], [114, 75], [80, 77], [52, 77]], coat), (q) => q.oval(38, 62, 9, 9, '#e6c9c2'));
  fur(p, (l) => l.curve([[106, 66], [107, 80], [109, 92], [107, 101]], coat, [15, 11, 9, 9]), (q) => q.rect(90, 87, 40, 30, point));
  fur(p, (l) => l.blob([[44, 60], [56, 58], [66, 66], [64, 78], [58, 88], [57, 100], [50, 104], [47, 100], [48, 88], [42, 76]], coat), (q) => q.rect(40, 90, 40, 30, point));
  p.poly([[103, 62], [115, 62], [114, 74], [101, 73]], coat).poly([[46, 62], [58, 60], [54, 68], [44, 70]], coat);
  const X = 124, Y = 56, T = (u, v) => [X + 19 * u, Y + 19 * v];
  fur(p, (l) => l.poly([T(-1, 0), T(-1, -1.2), T(-0.2, -0.66)], point).poly([T(1, 0), T(1, -1.2), T(0.2, -0.66)], point).blob([T(0, -0.72), T(-0.6, -0.6), T(-1.02, 0), T(-0.88, 0.52), T(-0.42, 0.78), T(0, 0.84), T(0.42, 0.78), T(0.88, 0.52), T(1.02, 0), T(0.6, -0.6)], coat),
    (q) => q.poly([T(-1.1, -0.2), T(-1.1, -1.3), T(-0.28, -0.66)], point).poly([T(1.1, -0.2), T(1.1, -1.3), T(0.28, -0.66)], point).blob([T(0, -0.42), T(-0.42, -0.12), T(-0.58, 0.3), T(-0.36, 0.66), T(0, 0.76), T(0.36, 0.66), T(0.58, 0.3), T(0.42, -0.12)], point));
  for (const s of [-1, 1]) {
    p.poly([T(s * 0.86, -0.46), T(s * 0.88, -0.92), T(s * 0.48, -0.6)], '#c98d92');
    const [ex, ey] = T(s * 0.46, 0.04).map(Math.round);
    p.oval(ex, ey, 4, 3, ink).oval(ex, ey, 3, 2, blue).rect(ex + 1, ey - 1, 2, 3, ink).dot(ex, ey - 1, '#ffffff').rect(ex - 4, ey - 3, 9, 1, ink);
    p.line([T(s * 0.62, 0.4), T(s * 1.36, 0.32)], '#ffffff').line([T(s * 0.62, 0.52), T(s * 1.3, 0.64)], '#ffffff');
  }
  p.rect(X - 1, Y + 6, 3, 1, rose).dot(X, Y + 7, rose).dots([[X, Y + 8], [X - 1, Y + 9], [X - 2, Y + 9], [X + 1, Y + 9], [X + 2, Y + 9]], '#2f1520');

  // Blossom that is going over, and leaves that are coming.
  const twigs = [[30, 18, 6], [46, 12, 7], [60, 15, 5], [74, 11, 7], [90, 13, 6], [104, 8, 7], [118, 5, 6], [212, 38, 6], [226, 29, 7], [242, 20, 7], [246, 41, 7], [230, 48, 6], [190, 77, 6], [204, 78, 6], [254, 34, 5], [22, 62, 6]];
  for (const [i, [x, y, r]] of twigs.entries()) { for (const k of [0, 1, 2]) if (hash(i, k, 7, 7) > 0.22) sprig(p, x + k * 3 - 3, y, 10 + hash(i, k, 8, 7) * 5, [2.4, 1.5, 0.5][k] + hash(i, k, 9, 7) * 0.7 - (i % 3 === 0 ? 3.4 : 0), k === 1 ? '#c8a07c' : leaf[4 + (k % 2)]); }
  for (const [i, [x, y, r]] of twigs.entries()) if (i % 4 !== 2) flower(p, x + (i % 2) * 3, y + (i % 3) - 1, r, i * 0.7);
  for (const [x, y] of [[38, 22], [82, 18], [110, 14], [234, 33], [197, 83], [250, 48]]) { p.line([[x, y - 5], [x, y - 1]], leaf[2]); part(p, (l) => l.oval(x, y + 1, 1.6, 2, deep), ink); }

  // The bird.
  part(p, (l) => l.blob([[186, 50], [188, 42], [194, 39], [200, 41], [206, 47], [217, 53], [206, 55], [196, 56], [189, 54]], leaf[4]).poly([[186, 45], [181, 46], [186, 48]], ink), ink);
  p.blob([[188, 49], [193, 48], [200, 51], [203, 54], [194, 55], [189, 53]], '#eef0d0').line([[197, 46], [204, 50], [212, 53]], leaf[2], 2).oval(191, 44, 1.6, 1.6, '#ffffff').dot(191, 44, ink).line([[196, 56], [196, 58]], ink).line([[200, 56], [200, 57]], ink);
  petals(p, 40, ['#ffffff', rose, deep], 3, (x, y) => x > 146 && y > 6 && y < 112 && p.get(x, y) !== ink && Math.hypot(x - 196, y - 48) > 16);
  petals(p, 26, [rose, '#ffffff'], 8, (x, y) => x > 20 && x < 104 && y > 20 && y < 44);
  return p;
};
