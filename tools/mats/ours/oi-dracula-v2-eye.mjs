// Our own: the family portraits in a castle, too polite to watch a password being typed.
import { Pic, bands, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Castle portraits covering their eyes while a password is typed below them, and one who peeks.';

const ink = '#12131c', slate = ['#1c1e2a', '#282b3a', '#373a4a', '#45485a', '#5c617a', '#8288a6', '#b3b9d2'], pale = ['#8f93ad', '#c3c4d4', '#e6e5ea'], pink = '#e27bb8', rose = '#9c4a80', purple = '#a68be0', plum = '#5b4a8c', green = '#6fdc8f', gold = ['#6f5f4c', '#a8905f', '#e0c98a'], flame = '#fff0b8';

/** The back of a hand with its fingers up: w light, s and d shade, i a line. */
const HAND = `
...ii.ii...
..iwwiwwii.
.iiwwiwwiwi
iwiwwiwwiwi
iwiwwiwwiwi
iwiwwiwwswi
iwwwwwwwswi
iwswwwwwwsi
.iswwwwwsi.
..isssssi..`;

export default (w, h) => {
  // The wall: broad stripes of old paper, lighter round the candles.
  const p = new Pic(w, h, (x, y) => { const near = Math.min(Math.hypot(x - 53, y - 62), Math.hypot(x - 207, y - 62) + 4), k = near < 22 ? 4 : near < 27 ? ((x + y) % 2 ? 4 : 3) : near < 52 ? 3 : near < 58 ? ((x + y) % 2 ? 3 : 2) : 2; return slate[k - (Math.floor((x + 3) / 9) % 2 ? 0 : 1)]; });
  // Panels under it.
  p.rect(0, 74, w, 41, slate[1]).rect(0, 72, w, 3, slate[4]).rect(0, 75, w, 1, ink);
  for (let x = 4; x < w; x += 36) p.rect(x, 80, 30, 30, slate[2]).rect(x, 80, 30, 1, slate[0]).rect(x, 80, 1, 30, slate[0]).rect(x + 29, 81, 1, 29, slate[3]);

  // A web in the corner.
  p.line([[0, 14], [20, 0]], slate[4]).line([[0, 8], [11, 0]], slate[4]).line([[0, 0], [14, 10]], slate[4]);

  /** A picture in a gilt frame. `draw` gets a layer that only shows inside it. */
  const frame = (x, y, fw, fh, ground, draw, round = false) => {
    const cx = x + fw / 2 - 0.5, cy = y + fh / 2 - 0.5, inside = (i, j, m) => (round ? ((i - cx) / (fw / 2 - m)) ** 2 + ((j - cy) / (fh / 2 - m)) ** 2 <= 1 : i >= x + m && i < x + fw - m && j >= y + m && j < y + fh - m);
    p.line([[cx, y - 6], [cx - 9, y + 1]], ink).line([[cx, y - 6], [cx + 9, y + 1]], ink).rect(Math.round(cx) - 1, y - 7, 2, 2, gold[2]);
    part(p, (l) => l.rect(x, y, fw, fh, (i, j) => (!inside(i, j, 0) ? null : inside(i, j, 3) ? slate[0] : (i - cx) / fw + (j - cy) / fh < 0 ? (inside(i, j, 1) ? gold[1] : gold[2]) : inside(i, j, 1) ? gold[0] : gold[1])), ink);
    p.put(p.layer().rect(x, y, fw, fh, bands(ground, (i, j) => (j - y) / fh, { soft: 0.5 })), 0, 0, { only: (i, j) => inside(i, j, 4) });
    const l = p.layer(); draw(l, Math.round(cx), y); p.put(l, 0, 0, { only: (i, j) => inside(i, j, 4) });
  };
  const add = (l, draw) => { const m = l.layer(); draw(m); m.outline(ink); l.put(m); };
  /** Both hands over the eyes, on sleeves that come up from below. */
  const hide = (l, x, y, [dark, mid, light], [sleeve, cuff]) => { for (const s of [-1, 1]) { add(l, (m) => m.line([[x + s * 15, y + 32], [x + s * 13, y + 20], [x + s * 8, y + 9]], sleeve, [8, 7, 6]).line([[x + s * 10, y + 13], [x + s * 6, y + 10]], cuff, 3)); l.stamp(s < 0 ? x - 11 : x, y, HAND, { i: ink, w: light, s: mid, d: dark }, { flip: s > 0 }); } };

  // A countess with a great deal of hair.
  frame(3, 7, 46, 58, ['#2b2740', '#352f50', '#2b2740'], (l, x, y) => {
    add(l, (m) => m.blob([[x - 13, y + 34], [x - 15, y + 17], [x - 9, y + 3], [x + 9, y + 3], [x + 15, y + 17], [x + 13, y + 34]], slate[4]).curve([[x - 5, y + 3], [x - 9, y + 12], [x - 10, y + 26]], pale[1], 2).curve([[x + 4, y + 4], [x + 8, y + 11], [x + 10, y + 22]], slate[5], 1));
    add(l, (m) => m.poly([[x - 21, y + 58], [x - 15, y + 45], [x + 15, y + 45], [x + 21, y + 58]], plum).rect(x - 3, y + 36, 7, 10, pale[1]));
    add(l, (m) => m.blob([[x - 11, y + 18], [x, y + 13], [x + 11, y + 18], [x + 10, y + 31], [x + 5, y + 38], [x, y + 40], [x - 5, y + 38], [x - 10, y + 31]], (i) => (i > x + 6 ? pale[1] : pale[2])));
    l.rect(x - 2, y + 34, 5, 1, '#b0496f').rect(x - 1, y + 35, 3, 1, '#b0496f').rect(x, y + 30, 1, 2, pale[0]);
    for (let i = -8; i <= 8; i += 4) l.rect(x + i, y + 47 - Math.abs(i) / 4, 2, 2, pale[2]);
    hide(l, x, y + 18, [plum, rose, pink], [rose, pink]);
  });
  // A count with a moustache to match.
  frame(57, 5, 46, 56, ['#2d3145', '#373c54', '#2d3145'], (l, x, y) => {
    add(l, (m) => m.poly([[x - 21, y + 30], [x - 13, y + 35], [x, y + 46], [x + 13, y + 35], [x + 21, y + 30], [x + 21, y + 56], [x - 21, y + 56]], (i) => (i < x ? '#b0496f' : '#7d3053')).poly([[x - 7, y + 40], [x + 7, y + 40], [x, y + 56]], pale[2]));
    add(l, (m) => m.poly([[x - 11, y + 21], [x - 16, y + 15], [x - 11, y + 26]], pale[1]).poly([[x + 11, y + 21], [x + 16, y + 15], [x + 11, y + 26]], pale[1]).blob([[x - 11, y + 16], [x, y + 9], [x + 11, y + 16], [x + 10, y + 30], [x, y + 41], [x - 10, y + 30]], (i) => (i > x + 6 ? pale[1] : pale[2])));
    l.poly([[x - 12, y + 19], [x - 11, y + 10], [x, y + 6], [x + 11, y + 10], [x + 12, y + 19], [x + 6, y + 12], [x, y + 17], [x - 6, y + 12]], ink).line([[x - 6, y + 9], [x + 1, y + 8]], slate[4]);
    hide(l, x, y + 17, pale, ['#7d3053', pale[2]]);
    add(l, (m) => m.poly([[x - 12, y + 28], [x - 2, y + 29], [x, y + 32], [x - 8, y + 33]], slate[3]).poly([[x + 12, y + 28], [x + 2, y + 29], [x, y + 32], [x + 8, y + 33]], slate[3]));
    l.rect(x - 3, y + 35, 7, 1, ink).rect(x - 3, y + 36, 1, 2, '#ffffff').rect(x + 3, y + 36, 1, 2, '#ffffff');
  });
  // The cat, who has a frame of its own.
  frame(108, 7, 44, 44, ['#3a2f55', '#493b6b', '#3a2f55'], (l, x, y) => {
    add(l, (m) => m.poly([[x - 12, y + 18], [x - 13, y + 4], [x - 3, y + 11]], pale[2]).poly([[x + 12, y + 18], [x + 13, y + 4], [x + 3, y + 11]], pale[1]).oval(x, y + 20, 13, 11, (i, j) => (i > x + 7 || j > y + 28 ? pale[1] : pale[2])));
    l.poly([[x - 11, y + 13], [x - 11, y + 7], [x - 6, y + 11]], pink).poly([[x + 11, y + 13], [x + 11, y + 7], [x + 6, y + 11]], pink).rect(x - 1, y + 10, 3, 4, slate[4]).rect(x - 5, y + 11, 2, 3, slate[4]).rect(x + 4, y + 11, 2, 3, slate[4]);
    add(l, (m) => m.poly([[x - 16, y + 44], [x - 11, y + 32], [x + 11, y + 32], [x + 16, y + 44]], '#b0496f').rect(x - 10, y + 32, 21, 2, gold[2]));
    for (const s of [-1, 1]) add(l, (m) => m.line([[x + s * 14, y + 38], [x + s * 12, y + 29], [x + s * 6, y + 20]], pale[s < 0 ? 2 : 1], [8, 7, 9]));
    for (const s of [-1, 1]) l.rect(x + s * 5 - 1, y + 16, 1, 3, slate[4]).rect(x + s * 8 - 1, y + 16, 1, 3, slate[4]);
    l.rect(x - 1, y + 25, 3, 1, pink).dot(x, y + 26, pink).line([[x, y + 27], [x, y + 28]], ink).line([[x - 3, y + 28], [x - 1, y + 29], [x + 1, y + 29], [x + 3, y + 28]], ink);
  }, true);
  // Grandfather, who has no eyes to cover but does it all the same.
  frame(157, 5, 46, 56, ['#26333d', '#2f404b', '#26333d'], (l, x, y) => {
    add(l, (m) => m.poly([[x - 21, y + 56], [x - 16, y + 44], [x + 16, y + 44], [x + 21, y + 56]], slate[2]).poly([[x - 7, y + 44], [x + 7, y + 44], [x, y + 54]], purple));
    add(l, (m) => m.blob([[x - 12, y + 20], [x, y + 11], [x + 12, y + 20], [x + 11, y + 29], [x + 6, y + 31], [x + 6, y + 40], [x - 6, y + 40], [x - 6, y + 31], [x - 11, y + 29]], (i) => (i > x + 6 ? pale[1] : pale[2])));
    l.oval(x - 5, y + 23, 3, 3, ink).oval(x + 5, y + 23, 3, 3, ink).rect(x, y + 28, 1, 2, ink).rect(x - 5, y + 35, 11, 1, slate[2]); for (let i = -4; i <= 4; i += 2) l.rect(x + i, y + 33, 1, 5, slate[2]);
    add(l, (m) => m.rect(x - 17, y + 13, 35, 3, slate[3]).rect(x - 11, y + 3, 23, 10, slate[3]).rect(x - 11, y + 9, 23, 4, purple).rect(x - 11, y + 3, 3, 6, slate[5]));
    for (const s of [-1, 1]) { add(l, (m) => { for (let f = 0; f < 4; f++) m.line([[x + s * (3 + f * 3), y + 29], [x + s * (2 + f * 3), y + 19 + (f === 1 || f === 2 ? 0 : 2)]], pale[2]); m.rect(x + s * 7 - 4, y + 29, 9, 2, pale[2]); }); add(l, (m) => m.line([[x + s * 10, y + 33], [x + s * 16, y + 50]], pale[1], 2)); }
  });
  // And an aunt with a fan. She looks.
  frame(211, 7, 46, 58, ['#2b2740', '#352f50', '#2b2740'], (l, x, y) => {
    add(l, (m) => m.poly([[x - 21, y + 58], [x - 14, y + 44], [x + 14, y + 44], [x + 21, y + 58]], '#2f6b56').rect(x - 3, y + 34, 7, 11, pale[1]));
    add(l, (m) => m.blob([[x - 14, y + 26], [x - 11, y + 13], [x, y + 9], [x + 11, y + 13], [x + 14, y + 26], [x + 14, y + 42], [x - 14, y + 42]], '#b0496f').curve([[x - 8, y + 13], [x - 12, y + 22], [x - 12, y + 38]], pink, 1).oval(x, y + 6, 6, 4, '#b0496f').rect(x - 7, y + 9, 15, 2, gold[2]));
    add(l, (m) => m.blob([[x - 10, y + 19], [x, y + 13], [x + 10, y + 19], [x + 9, y + 32], [x, y + 39], [x - 9, y + 32]], (i) => (i > x + 5 ? pale[1] : pale[2])));
    l.oval(x - 4, y + 23, 4, 3, ink).oval(x - 4, y + 23, 3, 2, '#ffffff').rect(x - 5, y + 21, 3, 4, green).rect(x - 5, y + 22, 2, 2, ink).line([[x - 8, y + 17], [x - 1, y + 16]], ink).line([[x + 3, y + 18], [x + 8, y + 19]], ink);
    add(l, (m) => m.line([[x + 19, y + 56], [x + 14, y + 52], [x + 6, y + 50]], '#2f6b56', 7));
    const tip = Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (0.98 - i * 0.075), r = i < 6 ? 0.8 : 1.12; return [x + 4 + 21 * Math.cos(a) * (i < 6 ? 0.9 : 1), y + 48 - 23 * Math.sin(a) * r]; });
    add(l, (m) => m.poly([[x + 4, y + 49], ...tip], purple));
    tip.forEach((t, i) => { if (i % 2) l.line([[x + 4, y + 47], [x + 4 + (t[0] - x - 4) * 0.86, y + 48 + (t[1] - y - 48) * 0.86]], plum); else l.dot(x + 4 + (t[0] - x - 4) * 0.9, y + 48 + (t[1] - y - 48) * 0.9, pink); });
    add(l, (m) => m.oval(x + 4, y + 49, 4, 3, pale[2]));
  });

  // The desk.
  part(p, (l) => l.rect(36, 96, 188, 5, gold[1]).rect(36, 96, 188, 1, gold[2]).rect(42, 101, 176, 14, gold[0]).rect(48, 104, 46, 8, '#584a3f').rect(107, 104, 46, 8, '#584a3f').rect(166, 104, 46, 8, '#584a3f'), ink);
  for (const x of [71, 130, 189]) p.rect(x - 1, 107, 3, 2, gold[2]);
  // Its computer, with a password going in, dot by dot.
  part(p, (l) => l.rect(122, 88, 16, 5, slate[4]).rect(114, 93, 32, 3, slate[5]).rect(102, 55, 56, 34, slate[5]).rect(102, 55, 56, 1, slate[6]).rect(102, 88, 56, 1, slate[4]).rect(155, 56, 3, 32, slate[4]), ink);
  p.rect(105, 58, 50, 28, ink).rect(106, 59, 48, 26, '#2b2740');
  part(p, (l) => l.rect(126, 65, 8, 6, green).ring(129.5, 64, 2.5, 3, green), '#2b2740').rect(129, 67, 2, 2, ink);
  p.rect(129, 67, 2, 2, ink).rect(110, 74, 40, 8, purple).rect(111, 75, 38, 6, ink);
  for (let i = 0; i < 6; i++) p.rect(114 + i * 5, 77, 2, 2, pink);
  p.rect(144, 76, 1, 4, flame);

  // Candles, books and a vase.
  const candles = (x, y) => { part(p, (l) => l.rect(x - 1, y - 24, 3, 24, gold[1]).rect(x - 6, y - 2, 13, 2, gold[2]).curve([[x - 11, y - 23], [x - 9, y - 15], [x, y - 13], [x + 10, y - 15], [x + 12, y - 23]], gold[2], 2).rect(x - 13, y - 31, 4, 8, pale[2]).rect(x + 10, y - 31, 4, 8, pale[2]).rect(x - 1, y - 34, 4, 10, pale[2]), ink); for (const [i, j] of [[x - 12, y - 33], [x + 11, y - 33], [x, y - 36]]) part(p, (l) => l.rect(i, j - 2, 2, 3, flame).dot(i, j - 3, flame).rect(i, j, 2, 1, '#eba25f'), gold[0]); };
  candles(53, 95); candles(207, 95);
  part(p, (l) => l.rect(84, 91, 15, 4, '#b0496f').rect(84, 93, 15, 1, pale[1]).rect(86, 87, 12, 3, green).rect(86, 89, 12, 1, pale[1]), ink);
  part(p, (l) => l.rect(163, 86, 8, 9, plum).rect(163, 86, 2, 9, purple).rect(162, 84, 10, 2, purple), ink);
  // A high chair at each side.
  for (const [x, f] of [[22, 1], [238, -1]]) part(p, (l) => l.poly(smooth([[x - 11, 104], [x - 12, 84], [x - 7, 77], [x, 74], [x + 7, 77], [x + 12, 84], [x + 11, 104]]), slate[4]).poly(smooth([[x - 8, 102], [x - 8, 86], [x, 79], [x + 8, 86], [x + 8, 102]]), rose).rect(x - 14, 102, 29, 6, pink).rect(x - 14, 106, 29, 2, rose).rect(x - 13, 108, 3, 7, slate[4]).rect(x + 11, 108, 3, 7, slate[4]), ink);
  return p;
};
