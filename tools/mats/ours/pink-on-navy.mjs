// Our own: navy cloth in a hoop, with half of its pink flowers stitched and the rest still chalk.
import { Pic, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Pink flowers half stitched on navy cloth in a wooden hoop, and a cat paw after the thread.';

const ink = '#071226', table = ['#0b1b36', '#102747', '#15305a'], cloth = ['#142f57', '#1c3c6b', '#264a7e'], slate = '#374a65', chalk = '#8ba0c4', pink = shades('#d890bc'), pale = '#f6cfe1', white = '#fdf0f5', wood = shades('#c4967c'), gold = shades('#dcb066'), leaf = shades('#6f8bb5');

/** The outline of one petal with a notch in its tip, from (cx, cy) in the direction `a`. */
const petal = (cx, cy, a, r) => { const at = (u, v) => [cx + r * (u * Math.cos(a) - v * Math.sin(a)), cy + r * (u * Math.sin(a) + v * Math.cos(a))]; return [at(0.1, 0), at(0.45, -0.34), at(0.85, -0.36), at(1.04, -0.14), at(0.88, 0), at(1.04, 0.14), at(0.85, 0.36), at(0.45, 0.34)]; };
/** A flower of five petals. The first `done` are stitched, thread by thread, and the others are chalk. */
function flower(p, cx, cy, r, turn, done, tones = [pink[3], pink[4], pink[5], pale]) {
  for (let i = 0; i < 5; i++) {
    const a = turn + (i / 5) * 2 * Math.PI, shape = petal(cx, cy, a, r);
    if (i >= done) { const l = p.layer().blob(shape, chalk), o = p.layer().put(l); l.each((c, x, y) => (o.has(x + 1, y) && o.has(x - 1, y) && o.has(x, y + 1) && o.has(x, y - 1) ? ink : (x + y) % 3 ? chalk : ink)); l.each((c, x, y) => (c === ink ? cloth[0] : c)); p.put(l); continue; }
    part(p, (l) => l.blob(shape, (x, y) => { const u = ((x - cx) * Math.cos(a) + (y - cy) * Math.sin(a)) / r, v = (y - cy) * Math.cos(a) - (x - cx) * Math.sin(a), n = Math.floor(v / 1.5) & 1; return u < 0.38 ? tones[n ? 0 : 1] : u > 0.84 ? tones[n ? 2 : 3] : tones[n ? 1 : 2]; }), ink);
  }
  if (done) { part(p, (l) => l.oval(cx, cy, r * 0.17, r * 0.17, gold[4]), ink); for (let i = 0; i < 5; i++) { const a = turn + ((i + 0.5) / 5) * 2 * Math.PI; if (i < done) p.dot(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36, gold[6]); } } else p.ring(cx, cy, 2, 2, chalk);
}
/** A reel of thread lying down. */
const reel = (p, x, y, n, high, tone) => part(p, (l) => { l.rect(x, y, n, high, (u, v) => { const t = (v - y) / high, k = (u + (v >> 1)) % 4 === 0; return t < 0.2 ? tone[5] : t > 0.75 ? tone[2] : k ? tone[3] : tone[4]; }); for (const a of [x - 3, x + n]) l.rect(a, y - 2, 3, high + 4, wood[4]).rect(a, y - 2, 1, high + 4, wood[6]).rect(a + 2, y - 2, 1, high + 4, wood[2]); }, ink);

export default (w, h) => {
  const p = new Pic(w, h, table[1]);
  // The table: painted boards.
  for (let k = 0; k < 5; k++) { const y = k * 24 + 5; p.rect(0, y, w, 1, table[0]).rect(0, y + 1, w, 1, table[2]); for (let i = 0; i < 5; i++) { const x = Math.floor(hash(i, k, 4, 1) * w); p.rect(x, y + 6 + ((i * 5) % 14), 12 + ((i * 7) % 15), 1, i % 2 ? table[2] : table[0]); } p.rect((k * 97 + 40) % w, y - 23, 1, 23, table[0]); }

  // The cloth under the hoop, with its folds and a fringe.
  const spread = part(p, (l) => l.blob([[-14, 6], [22, 2], [60, -6], [110, -4], [136, 8], [133, 34], [142, 62], [134, 90], [138, 110], [96, 122], [30, 120], [-14, 116]], cloth[1]), ink);
  for (const f of [[[120, 20], [128, 10], [134, 6]], [[125, 46], [134, 52], [139, 60]], [[124, 78], [131, 88], [134, 104]], [[112, 96], [118, 106], [116, 114]], [[24, 14], [14, 6], [6, 4]], [[20, 98], [10, 106], [4, 112]]]) p.curve(f, cloth[0], [1, 4]).curve(f.map(([x, y]) => [x - 2, y - 1]), cloth[2], [1, 2]);

  // The hoop: two rings of wood, a screw at the top, and tight cloth inside.
  const cx = 71, cy = 58, r = 51;
  p.oval(cx + 3, cy + 4, r + 1, r + 1, cloth[0]);
  part(p, (l) => l.rect(cx - 7, 2, 5, 8, wood[4]).rect(cx + 3, 2, 5, 8, wood[3]).rect(cx - 12, 4, 26, 3, gold[4]).rect(cx - 12, 4, 26, 1, gold[6]).rect(cx - 15, 2, 4, 7, gold[5]).rect(cx - 15, 7, 4, 2, gold[3]), ink);
  const hoop = part(p, (l) => l.oval(cx, cy, r, r, (x, y) => { const t = (x - cx + y - cy) / r; return t < -0.75 ? wood[6] : t < 0.35 ? wood[5] : t < 0.95 ? wood[4] : wood[3]; }), ink);
  p.ring(cx, cy, r - 2.4, r - 2.4, wood[2]).oval(cx, cy, r - 5, r - 5, ink);
  const face = p.layer().oval(cx, cy, r - 6, r - 6, cloth[0]);
  for (let y = 10; y < 108; y += 3) for (let x = 20 + (y % 2) * 2; x < 122; x += 4) if (face.has(x, y)) face.dot(x, y, cloth[1]);
  // What is on it: a branch, leaves, three flowers.
  face.curve([[32, 88], [44, 72], [60, 62], [78, 50], [98, 36], [108, 28]], ink, 4).curve([[32, 88], [44, 72], [60, 62], [78, 50], [98, 36], [108, 28]], wood[3], 2);
  face.curve([[60, 62], [66, 76], [78, 88]], wood[3], 1).curve([[84, 46], [80, 34], [74, 26]], wood[3], 1);
  for (const [x, y, a, on] of [[90, 28, -1.2, 1], [78, 24, -2.2, 1], [101, 45, 0.4, 1], [34, 70, 3.6, 1], [48, 80, 1.5, 0], [104, 82, 0.6, 0]]) { const l = face.layer().blob([[x, y], [x + Math.cos(a - 0.45) * 7, y + Math.sin(a - 0.45) * 7], [x + Math.cos(a) * 13, y + Math.sin(a) * 13], [x + Math.cos(a + 0.45) * 7, y + Math.sin(a + 0.45) * 7]], (u, v) => ((u - x) * Math.sin(a) - (v - y) * Math.cos(a) > 0 ? leaf[on ? 5 : 4] : leaf[3])); if (on) l.outline(ink); else { const o = l.layer().put(l); l.each((c, u, v) => (o.has(u + 1, v) && o.has(u - 1, v) && o.has(u, v + 1) && o.has(u, v - 1) ? cloth[0] : (u + v) % 3 ? chalk : cloth[0])); } face.put(l); }
  flower(face, 52, 47, 21, -1.2, 5);
  flower(face, 85, 70, 20, 2.75, 3);
  flower(face, 56, 92, 11, 0.4, 0);
  for (const [x, y] of [[72, 25], [108, 28]]) { const l = face.layer().oval(x, y, 4, 4, pink[4]).oval(x - 1, y - 1, 2, 2, pale).outline(ink); face.put(l); }
  p.put(face, 0, 0, { only: (x, y) => Math.hypot(x - cx, y - cy) < r - 5.4 });

  // The tin of buttons.
  p.oval(228, 32, 29, 26, table[0]);
  part(p, (l) => l.oval(226, 28, 28, 25, slate).oval(226, 28, 25, 22, chalk).oval(226, 29, 24, 21, table[0]), ink);
  for (const [x, y, n, c] of [[214, 18, 6, pink], [228, 14, 6, leaf], [240, 23, 7, pink], [208, 32, 6, gold], [221, 30, 8, leaf], [236, 38, 6, gold], [219, 43, 6, pink], [230, 26, 4, gold]]) { part(p, (l) => l.oval(x, y, n, n * 0.88, (u, v) => (u - x + v - y > n * 0.6 ? c[3] : c[4])).ring(x, y, n - 2, (n - 2) * 0.86, c[5]), ink); p.dots([[x - 1, y - 1], [x + 1, y - 1], [x - 1, y + 1], [x + 1, y + 1]], ink); }

  // Reels, and the thread that runs from one of them to the needle.
  p.rect(150, 63, 27, 3, table[0]).rect(152, 103, 30, 3, table[0]);
  const thread = [[176, 52], [186, 62], [178, 74], [164, 72], [160, 62], [148, 60], [138, 68], [146, 80], [140, 88], [128, 84], [118, 78], [112, 77]];
  p.curve(thread.map(([x, y]) => [x + 1, y + 1]), ink).curve(thread, pink[5]);
  reel(p, 153, 46, 20, 14, pink);
  reel(p, 151, 86, 17, 13, leaf);
  reel(p, 176, 90, 13, 11, [wood[1], wood[2], '#c9a9c0', '#e2c3d6', pale, white, white]);
  part(p, (l) => l.line([[99, 71], [113, 78]], '#e6ecf6', 2).line([[97, 70], [94, 68]], '#c4cfe2').dot(112, 77, ink), ink);

  // Small scissors for cutting threads.
  part(p, (l) => l.line([[190, 58], [219, 71]], gold[5], [1.4, 5]).line([[188, 71], [219, 66]], gold[3], [1.4, 5]).line([[218, 70], [229, 75]], gold[4], 3).line([[218, 67], [230, 62]], gold[4], 3).ring(236, 78, 7, 5, gold[4], 0.3, 2).ring(237, 61, 7, 5, gold[5], -0.3, 2).oval(217, 68, 1, 1, ink), ink);

  // A pincushion.
  p.oval(231, 107, 23, 8, table[0]);
  part(p, (l) => l.oval(229, 100, 21, 13, (x, y) => ((x - 229) / 21 + (y - 100) / 13 < -0.5 ? pink[5] : (x - 229) / 21 + (y - 100) / 13 > 0.7 ? pink[2] : pink[4])), ink);
  for (const k of [-15, -6, 6, 15]) p.curve([[229, 93], [229 + k * 0.9, 97], [229 + k * 1.2, 110]], pink[2]);
  p.oval(229, 93, 3, 1.5, gold[4]);
  for (const [x, y, u, v, c] of [[216, 98, 210, 87, white], [223, 95, 219, 85, gold[5]], [237, 97, 242, 88, leaf[5]], [244, 101, 252, 91, white]]) { p.line([[x, y], [u, v]], '#c4cfe2'); part(p, (l) => l.oval(u, v, 1.5, 1.5, c), ink); }

  // The paw. It has been there for a while.
  p.oval(174, 42, 15, 5, table[0]);
  part(p, (l) => l.poly([[161, -2], [183, -2], [182, 24], [164, 24]], (x, y) => ((y + Math.round(Math.abs(x - 172) / 3)) % 8 < 3 ? slate : x > 177 ? leaf[3] : leaf[4])).oval(173, 27, 13, 9, white).oval(163, 34, 4, 5, white).oval(170, 37, 4, 5, white).oval(177, 37, 4, 5, white).oval(183, 33, 4, 5, white).each((c, x, y) => (c === white && x + y * 0.6 > 203 ? '#e3cfe2' : c)), ink);
  for (const [x, y] of [[166, 34], [173, 36], [180, 34]]) p.line([[x, y], [x + (x - 173) * 0.1, y + 5]], ink);
  for (const [x, y] of [[163, 40], [170, 43], [177, 43], [183, 39]]) p.dots([[x, y], [x, y + 1]], white);
  return p;
};
