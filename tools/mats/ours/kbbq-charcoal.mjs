// Our own: a late table at a small barbecue house, seen from the next stool.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Four friends round two barrel grills under hanging smoke pipes, one with a lettuce wrap too big to bite.';

const { round, sin } = Math;
const coal = shades('#4c414b'), ember = shades('#d9623a'), leaf = shades('#a9b548'), pink = shades('#e2629a'), cream = shades('#efe6e4'), ink = '#1b141c', glow = '#ffc65c', steel = shades('#9a98a6'), wood = shades('#8a5a4a'), meat = shades('#b5523f'), fat = '#f6d3c0';
const skin = [['#f2c29c', '#d9966f'], ['#c98d64', '#a5694a']], hair = [coal[0], wood[2]];

/** Somebody sitting behind a table: (x, y) is the chin. `face` turns the look to the left or right. */
function guest(p, x, y, { shirt, tone = 0, top = 0, look = 1, bun = false, open = false }) {
  const [s, d] = skin[tone], k = hair[top];
  // A plastic stool, trousers, and the rest of them.
  part(p, (l) => l.line([[x - 9, 97], [x - 12, 114]], ember[2], 3).line([[x + 9, 97], [x + 12, 114]], ember[2], 3).rect(x - 11, 95, 23, 3, ember[3]).rect(x - 11, 95, 23, 1, ember[5]), ink);
  part(p, (l) => l.blob([[x - 15, 94], [x - 16, 84], [x + 16, 84], [x + 15, 94]], coal[3]), ink);
  part(p, (l) => l.blob([[x - 17, y + 36], [x - 16, y + 12], [x - 8, y + 4], [x + 8, y + 4], [x + 16, y + 12], [x + 17, y + 36]], shirt[4]).each((c, i, j) => (i * look < x * look - 7 ? shirt[3] : c)).rect(x - 3, y - 1, 7, 7, d).poly([[x - 5, y + 4], [x + 5, y + 4], [x, y + 9]], shirt[5]), ink);
  part(p, (l) => {
    if (bun) l.oval(x - look * 5, y - 20, 4, 4, k);
    l.oval(x, y - 9, 9, 9, k).blob([[x - 7, y - 10], [x + 7, y - 10], [x + 8, y - 4], [x + 5, y + 1], [x - 5, y + 1], [x - 8, y - 4]], s);
    l.poly(look > 0 ? [[x - 9, y - 14], [x + 9, y - 14], [x + 8, y - 9], [x + 1, y - 11], [x - 6, y - 8], [x - 9, y - 4]] : [[x + 9, y - 14], [x - 9, y - 14], [x - 8, y - 9], [x - 1, y - 11], [x + 6, y - 8], [x + 9, y - 4]], k);
    l.rect(x - 8 * look, y - 5, 2, 3, s);
  }, ink);
  const e = x + look * 2;
  // Eyes shut from smiling, warm cheeks and a mouth.
  for (const u of [-4, 3]) p.dots([[e + u, y - 6], [e + u + 1, y - 7], [e + u + 2, y - 6]], ink);
  p.rect(e - 6, y - 4, 2, 1, ember[5]).rect(e + 5, y - 4, 2, 1, ember[5]);
  if (open) p.rect(e - 2, y - 4, 5, 3, meat[1]).rect(e - 1, y - 2, 3, 1, pink[4]); else p.line([[e - 2, y - 3], [e - 1, y - 2], [e + 1, y - 2], [e + 2, y - 3]], ink);
}
/** A side dish: a white bowl with something heaped in it. */
const dish = (p, x, y, r, c) => part(p, (l) => l.poly([[x - r, y], [x + r, y], [x + r - 3, y + 5], [x - r + 3, y + 5]], cream[4]).poly([[x + r * 0.4, y], [x + r, y], [x + r - 3, y + 5], [x + r * 0.4, y + 5]], cream[3]).oval(x, y, r, 2, cream[6]).oval(x, y - 1, r - 2, 2, c[3]).oval(x - 1, y - 2, r - 4, 2, c[4]).dots([[x - 2, y - 3], [x + 1, y - 2], [x - 4, y - 2]], c[6]), ink);
/** A slice of pork belly, `n` dots long, curling at the edges. */
const belly = (p, x, y, n, t = 0) => part(p, (l) => { for (let i = 0; i < n; i++) { const j = round(y + sin(i / 3.2 + t)); l.rect(x + i, j, 1, 5, meat[4]).dot(x + i, j, fat).dot(x + i, j + 3, fat).dot(x + i, j + 4, meat[2]); } }, ink);

export default (w, h) => {
  // The back wall: dark boards, warmer where the coals light it.
  const p = new Pic(w, h, (x, y) => { const near = Math.min(Math.hypot((x - 66) / 1.5, y - 66), Math.hypot((x - 196) / 1.5, y - 66)); return bands([mix(coal[2], ember[2], 0.5), mix(coal[2], ember[2], 0.28), coal[2], coal[1]], () => near / 66, { soft: 0.6 })(x, y); });
  for (let y = 9; y < 90; y += 13) p.rect(0, y, w, 1, coal[0]);
  for (let i = 0; i < 24; i++) p.rect((i * 67) % w, 9 + 13 * (i % 7) - 12, 1, 12, coal[0]);
  p.rect(0, 0, w, 5, coal[0]).rect(0, 5, w, 1, coal[3]);
  p.rect(0, 92, w, h, bands([coal[1], coal[2], coal[1]], (x, y) => (y - 92) / 24, { soft: 0.5 })).rect(0, 91, w, 1, coal[0]);

  // A window on the street, with other people's evenings in it.
  part(p, (l) => { l.rect(116, 17, 32, 38, wood[3]).rect(116, 17, 32, 1, wood[5]).rect(119, 20, 26, 32, coal[1]); for (const [x, y, n, k] of [[119, 34, 7, 0], [127, 27, 8, 1], [136, 37, 9, 2]]) { l.rect(x, y, n, 52 - y, coal[k ? 0 : 2]); for (let j = y + 3; j < 50; j += 4) for (let i = x + 1; i < x + n - 1; i += 3) if ((i * 3 + j + k) % 5) l.rect(i, j, 2, 2, (i + j) % 7 === 0 ? pink[4] : glow); } l.oval(139, 26, 3, 3, cream[5]).rect(131, 20, 2, 32, wood[3]).rect(113, 55, 38, 3, wood[4]); }, ink);
  // Bulbs on a wire.
  p.curve([[0, 8], [32, 14], [64, 8], [100, 15], [132, 9], [164, 15], [196, 8], [228, 14], [260, 8]], coal[4]);
  for (const [x, y] of [[16, 13], [32, 15], [48, 13], [88, 14], [104, 15], [156, 14], [172, 14], [212, 13], [228, 15], [246, 13]]) part(p, (l) => l.rect(x - 1, y, 3, 1, coal[4]).rect(x - 1, y + 1, 3, 3, glow).dot(x - 1, y + 1, cream[6]), ink);

  // The four of them.
  guest(p, 32, 52, { shirt: leaf, look: 1, tone: 0, top: 0, bun: true });
  guest(p, 101, 54, { shirt: pink, look: -1, tone: 1, top: 0, open: true });
  guest(p, 160, 54, { shirt: cream, look: 1, tone: 0, top: 1 });
  guest(p, 230, 52, { shirt: ember, look: -1, tone: 1, top: 0, open: true });

  for (const [cx, side] of [[66, 0], [196, 1]]) {
    // Smoke going up the pipe, and the pipe.
    for (const [a, t] of [[-9, 0], [0, 2.4], [9, 4]]) p.line(Array.from({ length: 23 }, (_, i) => [cx + a * (0.5 + i / 30) + 2.4 * sin(i / 3.4 + t), 47 + i]), coal[4], [4, 3, 2.4, 1.4]);
    part(p, (l) => { l.rect(cx - 4, -1, 9, 34, steel[3]).rect(cx - 4, -1, 2, 34, steel[5]).rect(cx + 3, -1, 2, 34, steel[1]); for (let y = 1; y < 33; y += 3) l.rect(cx - 4, y, 9, 1, steel[2]); l.poly([[cx - 5, 32], [cx + 5, 32], [cx + 14, 44], [cx - 14, 44]], steel[4]).poly([[cx + 3, 32], [cx + 5, 32], [cx + 14, 44], [cx + 6, 44]], steel[2]).poly([[cx - 5, 32], [cx - 3, 32], [cx - 9, 44], [cx - 14, 44]], steel[6]).rect(cx - 14, 44, 29, 2, ember[4]); }, ink);
    // The barrel, with holes that show the fire.
    p.oval(cx, 112, 36, 4, coal[0]);
    part(p, (l) => { l.rect(cx - 25, 84, 51, 27, coal[4]).oval(cx, 111, 25, 3, coal[4]); l.each((c, x) => (x < cx - 18 ? coal[5] : x > cx + 10 ? coal[2] : x > cx - 2 ? coal[3] : c)); for (const y of [91, 104]) l.rect(cx - 25, y, 51, 1, coal[6]).rect(cx - 25, y + 1, 51, 1, coal[1]); }, ink);
    for (const u of [-14, -5, 4, 13]) p.rect(cx + u, 96, 3, 5, ember[4]).rect(cx + u, 98, 3, 3, glow).rect(cx + u, 95, 3, 1, ink);
    // The table top.
    part(p, (l) => l.oval(cx, 82, 50, 9, wood[2]).oval(cx, 80, 50, 9, wood[4]).oval(cx - 4, 79, 43, 7, wood[5]), ink);
    // The grill: a rim, coals, bars, and what is on them.
    part(p, (l) => l.oval(cx, 79, 24, 7, steel[2]).oval(cx, 77, 24, 7, steel[5]).oval(cx, 77, 22, 6, ink).oval(cx, 77, 21, 5, bands([ember[3], ember[4], glow, ember[4], ember[3]], (x) => (x - cx + 21) / 42 + ((x * 5) % 7) / 40, { soft: 0.6 })), ink);
    for (let u = -18; u <= 18; u += 4) p.line([[cx + u, 72 + Math.abs(u) / 9], [cx + u, 82 - Math.abs(u) / 9]], coal[0]);
    if (side) { belly(p, cx - 17, 72, 16, 1); belly(p, cx + 1, 70, 15, 3); belly(p, cx - 7, 77, 18, 0); }
    else { belly(p, cx - 15, 71, 14, 2); belly(p, cx - 12, 77, 17, 4); part(p, (l) => l.oval(cx + 11, 74, 5, 3, cream[4]).oval(cx + 11, 73, 5, 2, cream[6]).oval(cx + 11, 73, 2, 1, wood[4]), ink); part(p, (l) => l.oval(cx + 14, 79, 4, 2, leaf[4]).rect(cx + 12, 78, 3, 1, leaf[6]), ink); }
    p.dots([[cx - 9, 66], [cx + 6, 64], [cx + 14, 67], [cx - 16, 69]], glow);
    dish(p, cx - 37, 76, 9, side ? pink : leaf); dish(p, cx + 37, 77, 9, side ? leaf : ember); dish(p, cx - 30, 84, 7, side ? ember : pink); dish(p, cx + 30, 85, 7, side ? leaf : cream);
  }

  // Tongs on the left, and on the right the wrap.
  part(p, (l) => l.line([[45, 66], [56, 73]], steel[5], 2).line([[45, 62], [58, 71]], steel[4], 2).oval(43, 64, 4, 4, skin[0][0]), ink);
  part(p, (l) => l.blob([[205, 50], [208, 42], [216, 40], [223, 44], [224, 52], [217, 57], [208, 56]], leaf[4]).line([[207, 48], [213, 50], [217, 56]], leaf[6]).line([[214, 42], [213, 50]], leaf[6]).line([[222, 46], [213, 50]], leaf[2]).rect(211, 40, 6, 2, meat[4]).rect(215, 39, 4, 2, pink[4]), ink);
  part(p, (l) => l.oval(219, 57, 5, 4, skin[1][0]).line([[216, 56], [219, 56]], skin[1][1]), ink);
  // Chopsticks coming in for the last mushroom.
  p.line([[92, 63], [80, 71]], steel[6]).line([[94, 66], [81, 73]], steel[5]); part(p, (l) => l.oval(95, 64, 4, 4, skin[1][0]), ink);

  // Green bottles in a crate, and an empty stool.
  part(p, (l) => { for (const x of [119, 127, 135]) l.rect(x, 78, 6, 16, leaf[2]).rect(x + 1, 78, 1, 15, leaf[5]).rect(x + 2, 71, 3, 7, leaf[2]).rect(x + 2, 70, 3, 2, cream[5]).rect(x, 83, 6, 5, cream[4]).rect(x + 2, 85, 2, 1, ember[4]); l.rect(115, 92, 30, 18, ember[3]).rect(115, 92, 30, 2, ember[5]).rect(120, 98, 20, 4, ember[1]).rect(140, 94, 5, 16, ember[2]); }, ink);
  return p;
};
