// Our own: a print maker's table from above, and a cat has been over it.
import { Pic, hash, mix, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A carved wave block, chisels, ink and fresh prints on a dark table, with paw prints across them.';

const ink = '#032c3a', dark = '#063f52', deep = '#094d64', teal = '#115167', mid = '#1b566b', soft = '#2c5e72', pale = '#5f94a3', paper = '#efe6d2', shade = '#d3c8b0', wood = ['#5a3a27', '#855a3a', '#b1814f', '#d0a46c', '#e6c592'], steel = ['#6d8a93', '#a9c0c4', '#dfe9e7'], rust = '#c2603f';

/** The picture on the block, 66 x 56 dots: one wave, two birds and a low sun. Letters stand for colours until it is laid down. */
function picture() {
  const d = new Pic(66, 56, 'p');
  d.ring(50, 14, 8, 8, 'l').oval(50, 14, 6, 6, 's');
  for (const [x, y, n] of [[4, 7, 20], [10, 10, 24], [36, 24, 27], [44, 27, 20]]) d.rect(x, y, n, 1, 'm');
  // The far swell, then the wave itself with its back to the left.
  d.poly([...smooth([[-2, 44], [10, 40], [22, 43], [34, 38], [46, 42], [58, 37], [68, 41]]), [68, 58], [-2, 58]], 'm').line(smooth([[-2, 44], [10, 40], [22, 43], [34, 38], [46, 42], [58, 37], [68, 41]]), 'l');
  const back = smooth([[-2, 40], [6, 32], [13, 21], [22, 15], [32, 15], [39, 21], [40, 29]]), front = smooth([[40, 29], [35, 25], [29, 26], [26, 32], [28, 41], [36, 48], [50, 52]]);
  d.poly([...back, ...front, [50, 58], [-2, 58]], 'm').line([...back, ...front], 'l');
  for (const k of [0.2, 0.42, 0.64, 0.84]) d.line(back.map(([x, y], i) => { const [u, v] = front[Math.min(front.length - 1, Math.round((1 - i / (back.length - 1)) * (front.length - 1)))]; return [x + (u - x) * k, y + (v - y) * k]; }), k === 0.42 ? 'p' : 'l');
  // Foam along its lip, and drops off that.
  for (const [x, y, r] of [[14, 20, 3], [19, 15, 3], [25, 12, 4], [32, 13, 4], [38, 18, 4], [41, 25, 3], [39, 31, 2]]) d.oval(x, y, r, r, 'p').ring(x, y, r, r, 'l').rect(x - 1, y - 1, 2, 1, 'm');
  for (const [x, y] of [[46, 27], [44, 34], [49, 33], [42, 38], [31, 6], [38, 9]]) d.rect(x, y, 2, 1, 'l');
  for (const [x, y] of [[8, 50], [24, 53], [46, 49], [56, 53], [58, 45]]) d.curve([[x - 5, y + 1], [x - 2, y - 1], [x + 1, y], [x + 5, y - 1]], 'p');
  // Two birds, off somewhere else.
  for (const [x, y] of [[10, 19], [4, 26]]) d.line([[x - 4, y - 2], [x - 1, y - 1], [x, y], [x + 1, y - 1], [x + 4, y - 3]], 'l');
  return d;
}

export default (w, h) => {
  // The table: boards, with a gap between them and some grain.
  const p = new Pic(w, h, teal);
  for (let j = 0; j < 5; j++) { const y = j * 24 - 4; p.rect(0, y, w, 24, [teal, deep, mid, deep, teal][j]).rect(0, y, w, 1, soft).rect(0, y + 23, w, 1, ink); for (let i = 0; i < 7; i++) { const x = hash(i, j, 3, 1) * w, v = y + 4 + ((i * 5) % 16); p.curve([[x, v], [x + 16, v - 1], [x + 34, v + 1], [x + 52, v]], [mid, dark, soft][(i + j) % 3]); } }
  for (const [x, y] of [[104, 60], [146, 104], [30, 107]]) p.ring(x, y, 5, 2, dark).oval(x, y, 2, 1, ink);
  const shadow = (l, dx = 2, dy = 2) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (l.has(x, y) && !l.has(x + dx, y + dy)) p.dot(x + dx, y + dy, (a, b) => mix(p.get(a, b), ink, 0.6)).dot(x + dx, y + dy - 1, (a, b) => (l.has(a, b) ? null : ink)); };
  const lay = (draw, edge = ink) => { const l = p.layer(); draw(l); if (edge) l.outline(edge); shadow(l, 3, 3); p.put(l); return l; };
  const art = picture();

  // The prints, one after the other until the table stops. The last one is still wet.
  for (const [x, y] of [[222, 20], [188, 14], [153, 8]]) {
    lay((l) => l.rect(x, y, 74, 68, paper).rect(x, y + 66, 74, 2, shade).rect(x + 72, y, 2, 68, shade));
    for (let j = 0; j < 56; j++) for (let i = 0; i < 66; i++) p.dot(x + 4 + i, y + 5 + j, { p: '#e4dcc8', m: pale, l: teal, s: rust }[art.get(65 - i, j)]);
    p.rect(x + 63, y + 63, 5, 4, rust).rect(x + 64, y + 64, 1, 2, paper).rect(x + 66, y + 64, 1, 2, paper);
  }

  // The block they came from: the same picture the other way round.
  lay((l) => { l.rect(8, 8, 80, 70, wood[3]).rect(8, 8, 80, 2, wood[4]).rect(8, 8, 2, 70, wood[4]).rect(86, 8, 2, 70, wood[1]).rect(8, 76, 80, 2, wood[1]); for (let i = 0; i < 9; i++) l.rect(12 + i * 8, 9, 5, 1, wood[2]).rect(13 + i * 8, 74, 6, 1, wood[2]); });
  p.rect(14, 14, 68, 58, wood[1]).rect(15, 15, 67, 57, wood[2]);
  for (let j = 0; j < 56; j++) for (let i = 0; i < 66; i++) { const c = art.get(i, j); p.dot(15 + i, 15 + j, c === 'p' ? ((i + 40) % 9 === 0 && j % 5 < 3 ? wood[2] : wood[3]) : c === 'm' ? (j % 3 === 0 ? wood[2] : wood[1]) : c === 's' ? wood[1] : ink); if (c === 'l' && art.get(i - 1, j - 1) === 'p') p.dot(14 + i, 14 + j, wood[4]); }

  // Three chisels below it, and what they took out.
  for (const [y, c, n] of [[88, wood, 30], [97, [ink, dark, soft, pale, '#9cc0c8'], 26], [106, [wood[0], '#7c3524', rust, '#d98263', '#f0b195'], 32]]) {
    lay((l) => l.rect(16, y - 2, n, 5, c[2]).rect(16, y - 2, n, 1, c[4]).rect(16, y + 2, n, 1, c[1]).rect(20, y - 2, 2, 5, c[0]).rect(16 + n, y - 1, 4, 3, wood[4]).rect(20 + n, y - 1, 26, 3, steel[1]).rect(20 + n, y - 1, 26, 1, steel[2]).poly([[46 + n, y - 2], [54 + n, y - 3], [54 + n, y + 4], [46 + n, y + 2]], steel[1]).rect(52 + n, y - 3, 2, 7, steel[2]));
  }
  for (const [x, y, k] of [[92, 66, 1], [97, 83, 0], [103, 94, 1], [94, 108, 0], [112, 107, 1], [6, 84, 1], [8, 100, 0]]) p.line(k ? [[x, y], [x + 2, y - 2], [x + 5, y - 1], [x + 4, y + 1], [x + 2, y + 1]] : [[x, y], [x + 3, y + 2], [x + 6, y], [x + 5, y - 2]], k ? wood[4] : wood[3]);

  // The ink bowl, and a brush lying over it.
  lay((l) => l.oval(120, 26, 17, 17, paper).oval(120, 27, 14, 14, shade).oval(120, 26, 13, 13, ink).oval(120, 27, 12, 11, deep));
  p.curve([[111, 22], [117, 18], [125, 18]], pale, 2).curve([[112, 32], [118, 35], [127, 33]], soft); for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; p.rect(Math.round(120 + 15.4 * Math.cos(a)), Math.round(26 + 15.4 * Math.sin(a)), 2, 1, soft); }
  lay((l) => { l.line([[132, 14], [110, 46]], wood[2], 5).line([[131, 13], [109, 45]], wood[4], 1); l.poly([[113, 38], [118, 42], [110, 54], [103, 49]], '#2f2a26').poly([[108, 45], [113, 49], [109, 55], [102, 50]], deep); l.line([[113, 37], [119, 41]], rust, 2); });
  // The pad for rubbing, tied up in a bamboo leaf.
  lay((l) => { l.oval(128, 82, 17, 17, wood[2]); for (let i = -4; i <= 4; i++) l.line([[128 + i * 3.8 - 3, 82 - Math.sqrt(Math.max(0, 270 - (i * 3.8) ** 2))], [128 + i * 3.8 + 1, 82 + Math.sqrt(Math.max(0, 270 - (i * 3.8) ** 2))]], i % 2 ? wood[3] : wood[1]); l.each((c, x, y) => (Math.hypot(x - 128, y - 82) > 17.4 ? null : c)); });
  part(p, (l) => l.line(smooth([[113, 83], [120, 80], [128, 82], [136, 80], [143, 82]]), wood[3], [4, 6, 7, 6, 4]).line(smooth([[114, 82], [120, 78], [128, 80], [136, 78], [142, 81]]), wood[4]), ink); p.line(smooth([[114, 87], [121, 85], [128, 87], [136, 85], [142, 86]]), wood[0]); for (const x of [118, 123, 128, 133, 138]) p.line([[x - 1, 78], [x + 1, 84]], wood[1]);

  // Tea, going cold.
  lay((l) => l.oval(236, 99, 12, 12, wood[1]).oval(236, 99, 10, 10, wood[2])); lay((l) => l.oval(236, 98, 9, 9, soft).oval(236, 98, 7, 7, ink).oval(236, 99, 6, 5, '#a88a3c').rect(231, 95, 4, 1, '#d8bd6a'));
  lay((l) => l.rect(158, 90, 56, 8, wood[3]).rect(158, 90, 56, 1, wood[4]).rect(158, 97, 56, 1, wood[1])); for (let i = 0; i < 18; i++) p.rect(160 + i * 3, 91, 1, i % 5 ? 2 : 4, wood[0]);

  // One cat, from the ink bowl to wherever it is now.
  const paw = (x, y) => p.oval(x, y, 2, 1.4, ink).rect(x - 3, y - 3, 1, 2, ink).rect(x - 1, y - 4, 1, 2, ink).rect(x + 1, y - 4, 1, 2, ink).rect(x + 3, y - 3, 1, 2, ink);
  for (const [x, y] of [[145, 47], [155, 40], [164, 49], [174, 42], [183, 52], [193, 45], [203, 56], [213, 49], [223, 60], [233, 53], [243, 64], [253, 57]]) paw(x, y);
  return p;
};
