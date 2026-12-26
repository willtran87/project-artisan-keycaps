// Our own: one letterbox, one folding chair and four seasons. The parcel is on its way, on a tortoise.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Someone waits by a letterbox through four seasons while a tortoise walks up with the parcel.';

const [k0, k1, k2, k3, k4, k5, k6, k7] = ['#0b0b0c', '#1b1b1d', '#2a2a2a', '#434346', '#6b6b70', '#98989d', '#c6c6ca', '#f2f2f2'], card = '#c08a4a', cardDark = '#8c5f30', cardLit = '#e2b877', mid = '#57575b';
const key = { i: k0, w: k7, s: k6, d: k3, g: k5, G: k4, p: card, P: cardDark, t: cardLit, k: k1 };

const PUP = `
..iiii...
.iddwwi..
.idwiwwi.
.iddwwwi.
..iwwii..
i.iwwwi..
wiwwwwi..
iwwwiwi..
.iiiiii..`;
const DOG = `
...iiiii.....
..iddwwwi....
.iddwwiwwii..
.iddwwwwwwii.
.iddwwwwwwi..
..iiwwwiii...
...iwwwwi....
i..iwwwwi....
wi.iswwwi....
iwiswwwwi....
.iwswwwwi....
..iswwiwi....
..iswwiwwi...
..iiiiiiii...`;
const BIG = `
....iiiii......
...iddwwwi.....
..iddwwiwwiii..
..iddwwwwwwwii.
..iddwwwwwwwwi.
..iddwwwwwiii..
...iiwwwwi.....
....iwwwwwi....
....iwwwwwi....
i..iswwwwwi....
wi.iswwwwwi....
wi.iswwwwwi....
iwiisswwiwi....
.iwisswwiwi....
..iisswwiwi....
...isswwiwwi...
...iiiiiiiii...`;
const CROW = `
...kkkk......
.GGkwkkk.....
GGGkkkkkk....
...kkkkkkkk..
...kkkkkkkkk.
....kkkkkkkkk
.....kkkkk.kk
......k.k....`;
const LYING = `
..............iiiii....
.............iddwwwi...
....iiiiiiiiiiddwwiwii.
..iiwwwwwwwwwiddwwwwwii
.iwwwwwwwwwwwiddwwwwwi.
iwwwwwwwwwwwwwiiwwiii..
iswwwwswwwwwwwwwwi.....
issssswsssssswwwwwwwi..
.iiiiiiiiiiiiiiiiiiii..`;
const TORTOISE = `
....iiiiiiii.......
....ippttppi.......
....ippttppi.......
....iPPttPPi.......
...iiiiiiiiii......
..igGggGggGggi.iii.
.igggGggGggGggiissi
.iGGGGGGGGGGGGisisi
..iiiiiiiiiiiiissi.
...isi.....isiiii..
...iii.....iii.....`;

/** The tree behind the chair: its trunk and two boughs. */
const tree = (l) => part(l, (t) => t.line(smooth([[2, 90], [5, 66], [3, 44], [8, 24], [14, 8], [20, -4]]), k3, [9, 7, 5, 4]).line(smooth([[6, 34], [18, 22], [34, 17], [47, 12]]), k3, [4, 3, 1]).line(smooth([[10, 18], [2, 8], [-4, 4]]), k3, [3, 2]).line(smooth([[28, 19], [34, 9], [36, 2]]), k3, [2, 1]).each((c, x, y) => (x < 3 + (90 - y) * 0.05 ? k4 : c)), k0);

/** The one who waits, on a folding chair and looking at the box. */
function waiter(l, coat, trousers, head, stoop = 0) {
  part(l, (t) => t.line([[7, 86], [23, 69]], k5, 2).line([[21, 86], [6, 69]], k4, 2).rect(4, 46, 2, 24, k5).rect(4, 67, 21, 2, k6), k0);
  part(l, (t) => t.line([[12, 63], [28, 64]], trousers[0], 8).line([[28, 64], [28, 82]], trousers[0], 6).line([[13, 66], [27, 67]], trousers[1]).rect(26, 82, 6, 4, k2).rect(30, 83, 4, 3, k2), k0);
  part(l, (t) => t.blob([[7, 66], [6, 54], [10 + stoop, 46], [17 + stoop, 46], [21 + stoop, 53], [21, 66]], coat[0]).each((c, x, y) => (x < 11 || y > 62 ? coat[1] : c)), k0);
  part(l, (t) => t.line(smooth([[13 + stoop, 51], [16, 60], [27, 60]]), coat[0], [7, 5]).oval(28, 60, 2.4, 2.4, k7), k0);
  part(l, (t) => { const x = 16 + stoop * 2, y = 37 + stoop; t.rect(x - 3, y + 6, 6, 5, k5).oval(x, y, 7, 7.5, k7).rect(x + 7, y, 2, 3, k7).rect(x + 4, y - 1, 1, 2, k0).rect(x - 5, y + 5, 7, 2, k6); head(t, x, y); }, k0);
}

/** The letterbox with its flag up. */
function letterbox(l) {
  part(l, (t) => t.rect(47, 62, 3, 25, k5).rect(49, 62, 1, 25, k4), k0);
  part(l, (t) => { t.rect(39, 52, 19, 12, k6).rect(40, 50, 17, 2, k7).rect(41, 49, 15, 1, k7).rect(39, 61, 19, 3, k5).rect(39, 53, 4, 10, k7).rect(43, 52, 1, 12, k4).rect(40, 56, 2, 2, k3); }, k0);
  part(l, (t) => t.rect(52, 41, 1, 15, k4).rect(53, 41, 5, 4, card).rect(53, 44, 5, 1, cardDark), k0);
}

const ground = (l, tone, lit) => { for (let x = 0; x < 60; x++) { const y = 86 + Math.round(Math.sin(x / 9)); l.rect(x, y, 1, 30, tone).dot(x, y, lit); } };
const tufts = (l, n, c, seed) => { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed, 9) * 58), y = 90 + Math.floor(hash(i, 2, seed, 9) * 14); l.dots([[x, y], [x + 1, y - 1], [x + 1, y - 2], [x + 3, y - 1], [x + 3, y]], c); } };
const sky = (...c) => bands(c, (x, y) => y / 88, { soft: 0.6 });

const spring = (l) => {
  l.all(sky(k2, k3, k3, k4)); l.oval(46, 34, 5, 3, k5).oval(53, 32, 6, 5, k5).oval(60, 34, 5, 4, k5).rect(38, 35, 22, 3, k5).rect(41, 37, 19, 1, mid);
  tree(l); for (let i = 0; i < 62; i++) { const x = -2 + hash(i, 1, 1, 1) * 54, y = -1 + hash(i, 2, 1, 1) * (26 - x * 0.12); l.oval(x, y, 1.6, 1.6, i % 3 ? k7 : k6).dot(x, y, k4); }
  ground(l, k2, k5); tufts(l, 12, k4, 2); letterbox(l);
  for (const [x, y] of [[54, 82], [58, 85], [42, 84]]) l.rect(x, y, 1, 7, k5).dot(x - 1, y + 4, k5).rect(x - 1, y - 3, 3, 3, k7).dot(x, y - 3, k5);
  waiter(l, [k5, k4], [k3, k2], (t, x, y) => t.blob([[x - 8, y + 3], [x - 8, y - 5], [x - 2, y - 9], [x + 6, y - 8], [x + 7, y - 4], [x, y - 3], [x - 3, y + 3]], k3), 1);
  l.stamp(35, 78, PUP, key).stamp(-6, 93, TORTOISE, key);
};
const summer = (l) => {
  l.all(sky(k3, k4, k4, k5)); l.oval(47, 20, 8, 8, k7); for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; l.line([[47 + 11 * Math.cos(a), 20 + 11 * Math.sin(a)], [47 + 14 * Math.cos(a), 20 + 14 * Math.sin(a)]], k7); }
  tree(l); part(l, (t) => { for (const [x, y, r] of [[-2, 14, 10], [8, 6, 11], [22, 4, 11], [16, 18, 9], [31, 9, 8]]) t.oval(x, y, r, r * 0.8, k3); for (const [x, y] of [[-1, 11], [5, 3], [18, 1], [12, 15], [28, 6], [22, 12], [8, 10]]) t.line([[x - 3, y + 1], [x, y - 1], [x + 3, y]], k5); }, k0);
  ground(l, k3, k6); tufts(l, 14, k5, 4); letterbox(l);
  // Bindweed has found the post, and a bird has found the box.
  l.curve([[45, 88], [51, 80], [46, 73], [51, 66]], k2); for (const [x, y] of [[50, 83], [45, 77], [52, 70], [45, 68]]) l.oval(x, y, 1.6, 1.2, k7).dot(x, y, k4);
  part(l, (t) => t.oval(45, 45, 5, 3, k5).rect(41, 46, 9, 2, k4).rect(39, 40, 4, 3, k7).oval(45, 42, 4, 2, k7).line([[48, 41], [51, 39]], k6).dot(40, 41, k0).dot(38, 41, card), k0);
  waiter(l, [k7, k6], [k4, k3], (t, x, y) => t.rect(x + 2, y - 2, 6, 3, k1).rect(x - 4, y - 2, 6, 1, k1).oval(x - 1, y - 6, 12, 1.6, k6).blob([[x - 7, y - 6], [x - 6, y - 12], [x + 4, y - 12], [x + 6, y - 6]], k7).rect(x - 6, y - 8, 12, 1, k3));
  l.stamp(33, 73, DOG, key).stamp(4, 94, TORTOISE, key);
};
const autumn = (l) => {
  l.all(sky(k1, k2, k3, k3)); for (const [x, y] of [[30, 34], [52, 12], [44, 30]]) l.line([[x - 6, y], [x + 5, y]], k4).line([[x - 3, y + 2], [x + 8, y + 2]], k4);
  tree(l); for (const [x, y] of [[8, 14], [20, 21], [30, 15], [40, 14], [35, 6], [0, 5], [14, 9], [25, 24], [47, 11], [24, 3], [3, 22], [36, 20]]) l.oval(x, y, 3, 2, k4).oval(x - 1, y - 1, 2, 1, k6);
  ground(l, k2, k4); letterbox(l);
  for (let i = 0; i < 24; i++) { const x = hash(i, 1, 6, 2) * 60, y = i < 9 ? 26 + hash(i, 2, 6, 2) * 52 : 89 + hash(i, 2, 6, 2) * 16; l.dots(i % 2 ? [[x, y], [x + 1, y], [x + 1, y + 1]] : [[x, y], [x + 1, y - 1], [x + 2, y - 1]], i % 3 ? k5 : k6); }
  // A crow has come to look at the box too.
  part(l, (t) => t.stamp(38, 41, CROW, key), k5);
  waiter(l, [k4, k3], [k3, k2], (t, x, y) => { t.blob([[x - 8, y + 4], [x - 8, y - 5], [x - 2, y - 9], [x + 6, y - 8], [x + 7, y - 4], [x, y - 3], [x - 3, y + 4]], k4).blob([[x - 3, y + 4], [x + 8, y + 3], [x + 7, y + 11], [x + 3, y + 14], [x - 2, y + 10]], k4).rect(x + 4, y + 5, 3, 1, k7).rect(x - 6, y + 9, 11, 4, k7).rect(x - 4, y + 9, 1, 4, k5).rect(x, y + 9, 1, 4, k5).rect(x - 8, y + 11, 4, 12, k7).rect(x - 8, y + 15, 4, 1, k5).rect(x - 8, y + 19, 4, 1, k5); }, 1);
  l.stamp(32, 70, BIG, key).stamp(14, 94, TORTOISE, key);
};
const winter = (l) => {
  l.all(sky(k0, k0, k1, k2)); l.oval(48, 14, 7, 7, k7).oval(45, 12, 6, 6, k0);
  tree(l); for (const b of [[[6, 30], [18, 19], [34, 14], [46, 10]], [[-3, 2], [3, 6], [9, 15]]]) l.line(smooth(b), k7, 2);
  ground(l, k6, k7); for (let i = 0; i < 9; i++) l.line([[4 + i * 7, 92 + ((i * 5) % 12)], [9 + i * 7, 92 + ((i * 5) % 12)]], k7);
  for (let i = 0; i < 40; i++) { const x = Math.floor(hash(i, 1, 8, 5) * 60), y = Math.floor(hash(i, 2, 8, 5) * 84); l.dot(x, y, k7); }
  letterbox(l); part(l, (t) => t.blob([[37, 51], [39, 46], [47, 44], [56, 46], [60, 51], [53, 52], [46, 51]], k7).rect(43, 51, 1, 3, k7).rect(56, 51, 1, 5, k7).rect(53, 39, 5, 2, k7), k0);
  waiter(l, [k5, k4], [k5, k4], (t, x, y) => { t.blob([[x - 8, y - 3], [x - 6, y - 10], [x, y - 12], [x + 6, y - 10], [x + 8, y - 3]], k4).rect(x - 8, y - 5, 17, 3, k5).blob([[x - 7, y - 8], [x - 4, y - 14], [x + 3, y - 14], [x + 7, y - 8]], k7).blob([[x - 3, y + 4], [x + 8, y + 3], [x + 9, y + 12], [x + 7, y + 22], [x + 3, y + 28], [x - 1, y + 20], [x - 3, y + 11]], k7).line([[x + 1, y + 10], [x + 2, y + 21]], k6).line([[x + 5, y + 9], [x + 5, y + 19]], k6).rect(x - 1, y - 2, 8, 5, k6).rect(x + 7, y, 2, 3, k6).rect(x + 4, y - 1, 1, 2, k0).rect(x + 2, y + 4, 5, 1, k5); }, 1);
  part(l, (t) => t.blob([[5, 54], [9, 48], [13, 46], [14, 52], [10, 58], [8, 60]], k7).rect(22, 59, 9, 2, k7), null);
  l.stamp(35, 77, LYING, key).stamp(36, 85, PUP, key).stamp(48, 86, PUP, key, { flip: true }).stamp(20, 95, TORTOISE, key).rect(25, 95, 6, 1, k7);
};

export default (w, h) => {
  const p = new Pic(w, h, k0);
  [spring, summer, autumn, winter].forEach((draw, i) => { const l = new Pic(60, 107); draw(l); p.put(l, 4 + i * 64, 4); });
  return p;
};
