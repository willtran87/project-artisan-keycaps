// Our own: a world of square blocks, floating in the dark. The knight's bridge is two blocks short, and the dragon has come to look.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';

export const shows = 'A floating castle of square blocks, and a red dragon looking at a knight whose bridge is too short.';

const black = '#0e0e0e', grey = shades('#b8b7b5'), stone = shades('#8f8e8c'), red = shades('#c9202c'), blue = shades('#1d63a8'), green = shades('#4d8f4a'), gold = shades('#e0b63a'), wood = shades('#94694a');
/** The same shades with less between the two that lie flat, for broad ground. */
const calm = (t) => t.map((c, i) => (i === 5 ? mix(t[4], c, 0.4) : c)), grass = calm(green), wall = calm(grey), water = [blue[1], blue[2], blue[3], blue[4], blue[4], blue[5], blue[6]];

/** A pile of blocks. x goes down to the right, y down to the left and z up; every block has one of the lists of shades. */
class Blocks {
  constructor() { this.at = new Map(); }
  put(x, y, z, t) { this.at.set(`${x},${y},${z}`, [x, y, z, t]); return this; }
  box(x, y, z, a, b, c, t) { for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) for (let k = 0; k < c; k++) this.put(x + i, y + j, z + k, t); return this; }
  gone(x, y, z) { this.at.delete(`${x},${y},${z}`); return this; }
  has(x, y, z) { return this.at.has(`${x},${y},${z}`); }
  /** Draw them all, the furthest first. Block 0, 0, 0 has the back corner of its top at ox, oy. */
  draw(p, ox, oy) {
    for (const [x, y, z, t] of [...this.at.values()].sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2] || a[2] - b[2])) {
      const u = ox + (x - y) * 4, v = oy + (x + y) * 2 - z * 4, odd = (x + y + z) & 1, up = this.has(x, y, z + 1), dim = this.has(x - 1, y, z + 1);
      if (!up) [[-2, 4], [-4, 8], [-4, 8], [-2, 4]].forEach(([a, n], j) => p.rect(u + a, v + j, n, 1, t[dim ? 3 : odd ? 5 : 4]));
      if (!this.has(x, y + 1, z)) for (let i = 0; i < 4; i++) p.rect(u - 4 + i, v + 2 + ((i + 1) >> 1), 1, 5, t[odd ? 3 : 2]).dot(u - 4 + i, v + 2 + ((i + 1) >> 1), up ? t[3] : t[6]);
      if (!this.has(x + 1, y, z)) for (let i = 0; i < 4; i++) p.rect(u + 3 - i, v + 2 + ((i + 1) >> 1), 1, 5, t[odd ? 1 : 0]).dot(u + 3 - i, v + 2 + ((i + 1) >> 1), up ? t[1] : t[4]);
    }
    return p;
  }
}

/** The ground of an island: grass on stone that gets narrower underneath. */
function island(b, x, y, n, m, deep) {
  for (let k = 0; k < deep; k++) for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const in_ = Math.min(i, j, n - 1 - i, m - 1 - j), corner = (i === 0 || i === n - 1) && (j === 0 || j === m - 1); if (!corner && in_ >= k - 1 + (hash(x + i, y + j, k, 3) > 0.6 ? 1 : 0) * (k > 0 ? 1 : 0)) b.put(x + i, y + j, -1 - k, k ? stone : grass); }
}
const tree = (b, x, y, n = 2) => b.box(x, y, 0, 1, 1, n, wood).box(x - 1, y - 1, n, 3, 3, 2, green).put(x, y, n + 2, green).gone(x - 1, y - 1, n + 1).gone(x + 1, y + 1, n + 1);

/** Merge the shades that are nearest to each other, the rarer into the commoner, until `n` are left. */
function fewer(p, n) {
  const list = p.colours().map(([c]) => c), rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), to = {};
  while (list.length > n) { let best = [1e9]; list.forEach((a, i) => list.slice(0, i).forEach((b) => { const x = rgb(a), y = rgb(b), d = x.reduce((s, v, k) => s + (v - y[k]) ** 2, 0); if (d < best[0]) best = [d, i, b]; })); to[list[best[1]]] = best[2]; list.splice(best[1], 1); }
  return p.each((c) => { while (to[c]) c = to[c]; return c; });
}

export default (w, h) => {
  const p = new Pic(w, h, bands([black, '#12131a', '#161a28', '#1a2338'], (x, y) => y / h, { soft: 0.5 }));
  for (let i = 0; i < 34; i++) { const x = Math.floor(hash(i, 1, 2, 9) * w), y = Math.floor(hash(i, 2, 2, 9) * h), n = i % 5 ? 1 : 2; p.rect(x, y, n, n, i % 3 ? stone[3] : grey[6]); }
  // A moon. Square, like everything else.
  new Blocks().box(0, 0, 0, 3, 3, 3, calm(grey)).put(1, 2, 2, stone).put(0, 2, 0, stone).put(2, 0, 1, stone).put(2, 1, 0, stone).put(1, 0, 2, stone).draw(p, 199, 12);

  // The left island: a tree, a chest, and a knight in blue who has run out of bridge.
  const left = new Blocks();
  island(left, 0, 0, 8, 8, 3);
  tree(left, 1, 5, 1);
  left.box(4, 5, 0, 2, 1, 1, wood).box(4, 5, 1, 2, 1, 1, gold).put(1, 1, 0, stone).put(7, 4, 0, stone);
  for (let i = 1; i < 4; i++) left.put(5, -i, -1, wood).put(6, -i, -1, wood);
  left.draw(p, 34, 54);
  const knight = new Blocks().box(0, 0, 0, 1, 1, 2, blue).put(0, 0, 2, shades('#d9a98c')).put(0, 0, 3, red).put(0, 1, 1, gold);
  knight.draw(p, 34 + 7 * 4, 54 + 3 * 2);

  // The right island: a tower with a lamp, and a stream that falls off the edge.
  const right = new Blocks();
  island(right, 0, 0, 7, 7, 3);
  for (let i = 0; i < 7; i++) right.put(4, i, -1, water);
  right.box(4, 7, -9, 1, 1, 9, water);
  right.box(1, 1, 0, 2, 2, 4, wall).box(1, 1, 2, 2, 2, 1, blue).box(0, 0, 4, 4, 4, 1, stone).box(1, 1, 5, 2, 2, 1, gold).box(1, 1, 6, 2, 2, 1, red);
  tree(right, 6, 4, 1);
  right.draw(p, 188, 48);

  // The island in the middle, with the castle.
  const b = new Blocks();
  island(b, 0, 0, 12, 12, 4);
  b.box(1, 1, 0, 9, 9, 3, wall);
  for (let i = 2; i < 10; i += 2) b.put(i, 9, 3, wall).put(9, i, 3, wall);
  for (const [x, y, n] of [[1, 1, 7], [8, 1, 6], [1, 8, 6], [8, 8, 4]]) { b.box(x, y, 0, 2, 2, n, wall).box(x, y, n, 2, 2, 1, blue).put(x, y, n + 1, blue); }
  b.box(3, 3, 3, 4, 4, 5, wall).box(2, 2, 8, 6, 6, 1, red).box(3, 3, 9, 4, 4, 1, red).box(4, 4, 10, 2, 2, 1, red).box(4, 4, 11, 1, 1, 2, gold);
  // Doors and lit windows. A block of night looks like a hole.
  const hole = Array(7).fill(black), lit = [gold[3], gold[4], gold[5], gold[5], gold[5], gold[5], gold[6]];
  b.box(4, 9, 0, 2, 1, 2, hole).put(4, 6, 6, lit).put(6, 4, 6, lit).put(9, 5, 1, lit).put(9, 3, 1, lit).put(1, 9, 4, lit).put(9, 1, 4, lit);
  tree(b, 11, 10, 1); b.put(3, 11, 0, gold).put(8, 11, 0, red).put(6, 11, 0, gold);
  b.draw(p, 120, 33);

  // The dragon, on its evening round.
  const d = new Blocks();
  d.box(3, -1, 0, 4, 3, 2, red).box(7, 0, 1, 1, 1, 2, red).box(8, 0, 2, 1, 1, 2, red);
  d.box(9, -1, 2, 3, 3, 3, red).box(12, -1, 2, 2, 3, 2, red).put(10, 1, 3, lit).put(11, 1, 3, hole).put(9, 1, 5, grey).put(9, -1, 5, grey);
  d.put(2, 0, 1, red).put(1, 0, 1, red).put(0, 0, 2, red).put(-1, 0, 2, red).put(-2, 0, 3, gold).put(3, 0, 2, gold).put(5, 0, 2, gold);
  for (const s_ of [-1, 1]) for (let k = 2; k < 8; k++) for (let x = 3 + (k > 4 ? k - 4 : 0); x < 7 + (k > 5 ? 0 : 1); x++) d.put(x, s_ * k, 1 + (k >> 1), x === 6 + (k > 5 ? 0 : 1) ? red : calm(shades('#7f1a26')));
  d.draw(p, 15, 21);
  return fewer(p, 44);
};
