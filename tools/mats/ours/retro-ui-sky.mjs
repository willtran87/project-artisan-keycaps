// Our own: a windy afternoon on a hill, where children fly old program windows as kites.
import { Pic, bands, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'Children on a peach coloured hill fly old program windows as kites, and one is stuck in a tree.';

const sky = shades('#8fbce6'), peach = shades('#f2cdb4'), white = '#eef1f6', blue = shades('#5d93c9'), ink = '#2b4468', grey = shades('#c3ccd9'), rose = shades('#d9826f'), gold = shades('#f0b95a'), leaf = shades('#7fae9a');

/** A child with one arm up. Letters: h hair, f face, j jacket, J its shade, t trousers, s shoes, i a line. */
const KID = `
.......iiiii....
......ihhhhhi...
.....ihhhhhhhi..
.....ihhffffhi..
.....ihffiffi.ii
.....ihffffffifi
......iffffiijji
..iiii.iffiijji.
.ijjjjijjjjjji..
.ifijjjjjjjji...
..i.ijjjjjji....
....ijjjjjJi....
....iJjjjjJi....
....itttttti....
...ittttttti....
...ittiiitti....
..itti..itti....
..itti...itti...
.issi....issi...
.iiii....iiii...`;

export default (w, h) => {
  const p = new Pic(w, h, bands([sky[4], sky[5], '#b9d7f0', '#d3e2f2', '#ece5e6', peach[5]], (x, y) => y / 96, { soft: 0.5 }));
  // Clouds in square steps, as an old screen would have them.
  const puff = (x, y, rows) => rows.forEach(([a, n], j) => p.rect(x + a, y + j * 4, n, 4, j === rows.length - 1 ? '#c9d8ec' : j === rows.length - 2 ? '#dde6f3' : white));
  puff(84, 18, [[12, 20], [4, 44], [0, 64], [8, 48]]);
  puff(-14, 58, [[10, 24], [4, 44], [0, 60], [6, 44]]);
  puff(168, 62, [[24, 16], [8, 48], [0, 68], [12, 44]]);
  puff(232, 6, [[8, 20], [0, 40], [4, 30]]);
  // Hills.
  hills(p, 86, 7, 50, '#d9cfd6', 4);
  hills(p, 94, 7, 44, (x, y, top) => (y === top ? peach[6] : y < top + 5 ? peach[5] : peach[4]), 8);
  const crest = (x) => Math.round(99 - 6 * Math.exp(-(((x - 214) / 44) ** 2)) - 5 * Math.exp(-(((x - 50) / 50) ** 2)) + 2 * Math.sin(x / 23));
  for (let x = 0; x < w; x++) for (let y = crest(x); y < h; y++) p.dot(x, y, y === crest(x) ? peach[5] : y < crest(x) + 7 ? peach[4] : peach[3]);
  for (let i = 0; i < 34; i++) { const x = (i * 43) % 258, y = crest(x) + 3 + ((i * 7) % 14); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? peach[2] : peach[6]); }

  // A tree on the right, which has caught one.
  const tufts = (l, list) => { for (const [x, y] of list) l.dots([[x, y], [x + 1, y + 1], [x + 2, y + 1], [x + 3, y]], leaf[2]); }, crown = (list, marks) => part(p, (l) => { for (const [x, y, r] of list) l.oval(x, y, r, r * 0.86, leaf[4]); const was = l.layer().put(l); l.each((c, x, y) => (!was.has(x, y + 4) || !was.has(x + 3, y + 2) ? leaf[3] : !was.has(x - 2, y - 2) ? leaf[5] : c)); tufts(l, marks); }, ink);
  part(p, (l) => l.line([[240, 104], [242, 84], [240, 66]], '#8a6468', [9, 5, 4]).line([[242, 86], [254, 72]], '#8a6468', [4, 2]).line([[243, 104], [245, 86]], '#6b4a55', [2, 1]), ink);
  crown([[224, 64, 11], [240, 52, 17], [257, 62, 14], [238, 70, 12]], [[222, 68], [238, 74], [252, 72], [216, 62]]);

  /** An old window, leaning in the wind: `lean` is how many dots a column drops. `fill` draws what is in it. */
  const kite = (x, y, wide, high, lean, bar, fill, edge = ink) => {
    const k = new Pic(wide, high, grey[5]);
    k.rect(0, 0, wide, high, grey[2]).rect(0, 0, wide - 1, high - 1, white).rect(1, 1, wide - 2, high - 2, grey[4]).rect(2, 2, wide - 4, 6, bar);
    k.rect(wide - 8, 3, 5, 4, grey[5]).dots([[wide - 7, 3], [wide - 5, 3], [wide - 6, 4], [wide - 6, 5], [wide - 7, 6], [wide - 5, 6]], ink).rect(4, 4, Math.round(wide * 0.4), 2, white);
    fill(k, wide, high);
    part(p, (l) => { for (let i = 0; i < wide; i++) for (let j = 0; j < high; j++) l.dot(x + i, y + j + Math.round(i * lean), k.get(i, j)); }, edge);
  };
  /** Its tail, with bows. */
  const tail = (points, c) => { p.curve(points, ink); points.slice(1).forEach(([x, y]) => part(p, (l) => l.poly([[x - 4, y - 2], [x, y], [x - 4, y + 3]], c[4]).poly([[x + 4, y - 2], [x, y], [x + 4, y + 3]], c[3]).rect(x, y, 1, 1, c[5]), ink)); };
  const string = (a, b, sag) => p.curve([a, [(a[0] + b[0]) / 2 + sag, (a[1] + b[1]) / 2 + Math.abs(sag)], b], ink);

  // Far ones, on nobody's string.
  kite(92, 42, 20, 16, 0.15, blue[3], (k) => k.rect(3, 10, 13, 4, white).rect(5, 11, 7, 1, grey[2]), blue[2]);
  kite(202, 8, 18, 15, -0.12, rose[4], (k) => k.rect(3, 9, 12, 4, white), blue[2]);

  string([73, 77], [52, 50], 5); string([184, 81], [168, 42], 5);
  // The first: a question with two buttons.
  tail([[24, 48], [16, 58], [21, 68], [12, 77]], rose);
  kite(16, 8, 66, 40, -0.1, blue[4], (k) => { k.oval(13, 18, 5, 5, white).ring(13, 18, 5, 5, blue[3]).rect(13, 15, 1, 4, blue[2]).rect(13, 20, 1, 1, blue[2]).rect(23, 14, 34, 2, grey[1]).rect(23, 18, 28, 2, grey[1]).rect(23, 22, 18, 2, grey[1]); for (const x of [13, 36]) k.rect(x, 29, 18, 7, grey[2]).rect(x, 29, 17, 6, white).rect(x + 1, 30, 16, 5, grey[4]).rect(x + 5, 32, 8, 1, ink); });
  // The second: a file on its way, and it is still on its way.
  tail([[190, 36], [199, 45], [195, 54]], gold);
  kite(130, 6, 60, 32, 0.11, rose[4], (k) => { k.rect(6, 12, 9, 8, gold[4]).rect(6, 11, 4, 1, gold[4]).rect(6, 13, 9, 1, gold[5]).rect(44, 12, 9, 8, gold[4]).rect(44, 11, 4, 1, gold[4]).rect(44, 13, 9, 1, gold[5]); for (const [x, y] of [[20, 14], [28, 11], [36, 14]]) k.rect(x, y, 4, 5, white).rect(x + 1, y + 1, 2, 1, blue[4]).rect(x + 1, y + 3, 2, 1, blue[4]); k.rect(5, 23, 49, 6, grey[2]).rect(6, 24, 48, 5, white); for (let i = 0; i < 5; i++) k.rect(7 + i * 5, 25, 4, 3, blue[4]); });
  // The third, in the tree.
  p.curve([[228, 56], [218, 66], [222, 74], [218, 79]], ink);
  kite(222, 28, 32, 26, 0.3, gold[4], (k) => k.poly([[15, 10], [17, 10], [24, 22], [8, 22]], gold[4]).rect(15, 14, 2, 4, ink).rect(15, 19, 2, 1, ink));
  crown([[228, 62, 6], [255, 52, 7], [246, 68, 8]], [[227, 63], [254, 54], [246, 71]]);

  // A letter with wings, and pointers that fly like gulls.
  part(p, (l) => l.poly([[101, 13], [92, 4], [97, 3], [106, 11]], white).poly([[111, 13], [121, 5], [116, 3], [107, 11]], grey[5]).rect(97, 11, 19, 12, white).line([[97, 11], [106, 18], [115, 11]], blue[4]).rect(97, 22, 19, 1, grey[3]).rect(105, 16, 3, 3, rose[4]), ink);
  for (const [x, y] of [[120, 58], [132, 52], [142, 60]]) p.stamp(x, y, 'i......\nii.....\niwi....\niwwi...\niwwwi..\niwwwwi.\niwwiii.\niwiwi..\nii.iwi.\n....i..', { i: ink, w: '#ffffff' });

  // The children, and a dog who has seen the letter.
  const kid = (x, y, coat, hair, legs, flip) => { p.oval(x + 7, y + 20, 9, 1.5, peach[2]); p.stamp(x, y, KID, { h: hair, f: '#f4c3a0', j: coat[4], J: coat[3], t: legs, s: ink, i: ink }, { flip }); };
  kid(58, 74, rose, '#7a4a42', blue[2], false);
  kid(170, 77, blue, gold[3], grey[2], false);
  kid(204, 73, gold, '#50364a', blue[3], false);
  part(p, (l) => l.rect(103, 95, 14, 6, white).rect(103, 100, 2, 6, white).rect(107, 100, 2, 5, grey[3]).rect(114, 100, 2, 6, white).rect(116, 88, 8, 7, white).rect(123, 91, 4, 3, white).rect(115, 87, 3, 6, '#7a4a42').line([[102, 95], [98, 90]], white, 2).rect(107, 95, 6, 3, '#7a4a42').rect(120, 90, 1, 1, ink).rect(126, 91, 1, 1, ink), ink);
  // Their lunch, in a folder.
  part(p, (l) => l.rect(24, 92, 12, 9, white).rect(27, 90, 12, 9, white).rect(29, 92, 7, 1, blue[4]).rect(20, 96, 24, 13, gold[4]).rect(20, 93, 9, 4, gold[4]).rect(20, 96, 24, 1, gold[6]).rect(20, 107, 24, 2, gold[3]), ink);
  return p;
};
