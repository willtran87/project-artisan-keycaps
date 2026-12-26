// Our own: the flowing duck and the cold grid, as a black duck in a white tiled pool.
import { Pic, bands, mix, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A black duck bending the lines of a white tiled pool, two ducklings behind it and one not so sure.';

const white = '#f4f4f4', black = '#171717', pale = '#e2e2e2', grey = '#cfcfcf', mid = '#b2b4b6', dark = '#8a8d90', sheen = '#3a3c40', sheen2 = '#57595e', sun = '#e8d92c', sun2 = '#b9a91c';
const { sin, cos, PI, floor, round, hypot, max } = Math;
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

/** How far the water moves a line of the floor at a dot: a lot near the big duck, a little elsewhere. */
const sway = (x, y) => { const d = hypot(x - 92, (y - 82) * 2.4); return sin(d / 9) * max(0, 4.6 - d / 34) * ((y - 30) / 60) + sin(x / 19 + y / 11) * 0.8; };

/** A duckling, `k` its size, swimming to the left. */
function little(p, x, y, k) {
  p.oval(x + 1, y + 4 * k, 9 * k, 2 * k, dark);
  part(p, (l) => { l.poly([[x - 11 * k, y - 8 * k], [x - 7 * k, y - 10 * k], [x - 7 * k, y - 6 * k]], sun).blob([[x - 7 * k, y - 1 * k], [x, y - 4 * k], [x + 6 * k, y - 4 * k], [x + 10 * k, y - 7 * k], [x + 8 * k, y + 2 * k], [x, y + 4 * k], [x - 6 * k, y + 3 * k]], sheen).oval(x - 4 * k, y - 8 * k, 4.4 * k, 4.4 * k, sheen).oval(x + 2 * k, y - k, 4 * k, 1.6 * k, sheen2); }, black);
  p.rect(x - 6 * k, y - 9 * k, 2, 2, white);
}

export default (w, h) => {
  // The wall: square tiles, straight as a ruler. Then the edge we do not see over.
  const p = new Pic(w, h, (x, y) => (x % 10 === 4 || y % 10 === 2 ? grey : white));
  p.each((c, x, y) => (c === white && (Math.floor((x + 6) / 10) * 7 + Math.floor((y + 8) / 10) * 5) % 11 === 0 ? pale : c));
  p.rect(0, 12, w, 1, sun2).rect(0, 7, w, 5, (x) => (x % 10 === 4 ? sun2 : sun));
  // A clock and a lifebelt.
  part(p, (l) => l.oval(38, 13, 9, 9, white).ring(38, 13, 8, 8, grey).line([[38, 13], [38, 7]], black).line([[38, 13], [42, 15]], black).dots([[38, 5], [38, 21], [30, 13], [46, 13]], black), black);
  part(p, (l) => { l.oval(204, 13, 10, 10, (x, y) => (hypot(x - 204, y - 13) < 5 ? null : ((Math.atan2(y - 13, x - 204) + PI) * 4) / PI % 2 < 1 ? sun : white)); }, black);
  p.rect(0, 26, w, 7, grey).rect(0, 26, w, 1, black).rect(0, 27, w, 1, white).rect(0, 32, w, 1, black);
  for (let i = -30; i < 30; i++) p.line([[130 + i * 14, 28], [130 + i * 14.6, 31]], mid);

  // The water, and the floor under it. Lines run to one point far behind the wall.
  p.rect(0, 33, w, h, bands([grey, pale, white, white], (x, y) => (y - 33) / 50, { soft: 0.6 }));
  const rows = []; for (let k = 0, y = 37; y < 135; k++, y += 3.4 + k * 1.1) rows.push(y);
  for (const y of rows) p.line(Array.from({ length: w + 1 }, (_, x) => [x, y + sway(x, y) * 0.7]), mid);
  for (let i = -20; i <= 20; i++) p.line(Array.from({ length: 84 }, (_, j) => { const y = 33 + j, x = 130 + i * 12 * ((y + 22) / 60); return [x + sway(x, y), y]; }), i % 4 ? mid : dark);

  // A rope of floats across the far end.
  for (let x = -2; x < w; x += 8) { const y = 38 + round(1.6 * sin(x / 21)); p.rect(x, y + 3, 7, 1, mid); part(p, (l) => l.rect(x, y, 6, 3, floor((x + 2) / 8) % 4 < 2 ? sheen2 : white).rect(x, y + 2, 6, 1, floor((x + 2) / 8) % 4 < 2 ? sheen : grey), black); }

  // The ladder, bent where it goes in.
  for (const x of [236, 250]) { p.line(smooth([[x, 62], [x, 34], [x + 1, 22], [x + 5, 20], [x + 7, 26]]), black, 4).line(smooth([[x, 62], [x, 34], [x + 1, 22], [x + 5, 20], [x + 7, 26]]), grey, 2); p.line([[x - 3, 63], [x - 4, 84]], dark, 2); }
  for (const y of [47, 57]) p.rect(236, y, 14, 3, black).rect(237, y + 1, 13, 1, white); p.rect(233, 70, 14, 2, dark).rect(232, 80, 14, 2, dark);

  // Rings going out from the duck.
  for (const [a, b, c] of [[72, 21, white], [71, 20, mid], [58, 15, white], [57, 14, dark]]) p.ring(94, 84, a, b, (x, y) => (sin(x / 7 + y) > -0.75 && y > 60 ? c : null));
  // Its other self, in slices.
  for (let j = 0; j < 22; j++) { const half = 42 * Math.sqrt(1 - (j / 22) ** 2), cx = 94 + 3 * sin(j * 1.1), c = j % 5 === 4 ? null : j < 9 ? sheen2 : dark; if (c) p.rect(cx - half, 88 + j, half * 2, 1, c); }

  // The duck: tail, body, wing, neck, bill.
  part(p, (l) => {
    l.poly([[112, 66], [130, 60], [141, 52], [140, 64], [136, 74], [120, 80]], black).line(smooth([[134, 58], [139, 49], [146, 50]]), black, [4, 3, 2]);
    l.blob([[50, 74], [54, 64], [66, 60], [90, 58], [114, 62], [132, 66], [134, 78], [122, 88], [96, 92], [68, 91], [54, 85]], black);
    l.line(smooth([[68, 78], [62, 65], [61, 54], [58, 44]]), black, [30, 21, 14, 17]).oval(57, 41, 13, 11.5, black);
  }, white);
  part(p, (l) => l.blob([[72, 68], [84, 62], [104, 63], [122, 66], [134, 64], [126, 76], [110, 82], [88, 82], [76, 77]], sheen).rim(() => sheen2), black);
  for (const [a, b, c, d, e, f] of [[86, 76, 104, 77, 121, 70], [82, 70, 100, 71, 116, 68]]) p.curve([[a, b], [c, d], [e, f]], black);
  p.curve([[54, 56], [60, 58], [68, 56]], white, 2);
  p.curve([[50, 78], [56, 86], [70, 89]], sheen).curve([[60, 31], [65, 33], [68, 38]], sheen2);
  part(p, (l) => l.blob([[46, 38], [40, 42], [31, 43], [26, 46], [30, 50], [39, 51], [47, 50]], sun).line(smooth([[28, 48], [38, 48], [46, 46]]), sun2).rect(38, 43, 2, 1, black), black);
  p.oval(54, 39, 3, 3, white).rect(52, 38, 3, 3, black);
  // The line of the water on it.
  for (const [x, y, n] of [[48, 88, 14], [70, 92, 26], [104, 91, 18], [124, 87, 14]]) p.rect(x, y, n, 1, white);

  // Two ducklings that follow, and the third, on the edge.
  little(p, 172, 80, 1); little(p, 208, 88, 1.15);
  for (const [x, y, r] of [[172, 84, 15], [209, 93, 18]]) p.ring(x, y, r, r * 0.3, (a, b) => (b > y - 1 ? dark : null));
  p.rect(160, 31, 14, 1, mid);
  p.line([[165, 26], [165, 30]], sun2).line([[169, 26], [169, 30]], sun2).rect(163, 30, 3, 1, sun2).rect(167, 30, 3, 1, sun2);
  part(p, (l) => l.poly([[156, 17], [161, 15], [161, 19]], sun).blob([[160, 21], [166, 20], [172, 18], [175, 15], [173, 25], [166, 28], [161, 26]], sheen).oval(163, 16, 4, 4, sheen).oval(168, 23, 3, 1.5, sheen2), black);
  p.rect(161, 15, 2, 2, white);
  // Drawn to the left and turned round at the end: the duck looks better on the right.
  return p.layer().put(p, 0, 0, { flip: true });
};
