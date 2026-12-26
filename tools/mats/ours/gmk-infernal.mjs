// Our own: the best pitch in the whole of the underworld.
import { Pic, bands, hash, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An ice cream van among volcanoes, a long queue of small devils, and one cone that did not last.';

const ink = '#140b0c', night = '#2a0c0e', dark = '#4a1518', brick = '#742529', red = '#9c2c2a', hot = '#c83a30', rose = '#e8605a', pink = '#f6a596', cream = '#fbe6d2', fire = '#f0914a', glow = '#fbcf7c', ash = '#5b3437', mint = '#a9cdbd', wafer = '#d39a55';

/** A small devil. `horn` is which kind, `flip` where it looks, `k` its height over the usual. */
function devil(p, x, y, { skin = hot, horn = 0, flip = 1, k = 0, arm = null, tail = true, eyes = 0 } = {}) {
  const low = { [hot]: red, [rose]: hot, [red]: brick, [pink]: rose, [brick]: dark }[skin], top = y - 20 - k;
  if (tail) { const pts = smooth([[x - flip * 4, y - 5], [x - flip * 11, y - 3], [x - flip * 13, y - 11]]); p.line(pts, ink, 3).line(pts, low); part(p, (l) => l.poly([[x - flip * 13 - 3, y - 10], [x - flip * 13 + 3, y - 10], [x - flip * 13, y - 15]], low), ink); }
  part(p, (l) => {
    l.rect(x - 4, y - 4, 3, 5, skin).rect(x + 2, y - 4, 3, 5, skin).blob([[x - 5, y - 3], [x - 5, y - 12 - k / 2], [x, y - 14 - k], [x + 5, y - 12 - k / 2], [x + 5, y - 3]], skin);
    l.oval(x, top + 2, 7, 6, skin);
    if (horn === 0) for (const s of [-1, 1]) l.poly([[x + s * 6, top - 1], [x + s * 2, top - 4], [x + s * 8, top - 10]], cream);
    if (horn === 1) for (const s of [-1, 1]) l.line([[x + s * 6, top], [x + s * 11, top - 2], [x + s * 11, top - 7]], cream, [4, 3, 1]);
    if (horn === 2) l.poly([[x - 2, top - 3], [x + 2, top - 3], [x + flip, top - 12]], cream);
    if (horn === 3) for (const s of [-1, 0, 1]) l.poly([[x + s * 4 - 2, top - 2], [x + s * 4 + 2, top - 2], [x + s * 5, top - 8]], cream);
    l.each((c, u, v) => (c === skin && (u > x + 3 || v > y - 1) ? low : c));
    if (arm) l.line([[x + flip * 4, y - 10 - k / 2], arm], skin, 3);
  }, ink);
  if (eyes) p.curve([[x + flip - 4, top + 2], [x + flip - 2.5, top + 1], [x + flip - 1, top + 2]], ink).curve([[x + flip + 2, top + 2], [x + flip + 3.5, top + 1], [x + flip + 5, top + 2]], ink);
  else p.rect(x + flip - 4, top + 1, 3, 3, cream).rect(x + flip + 2, top + 1, 3, 3, cream).rect(x + flip * 2 - 3, top + 2, 1, 2, ink).rect(x + flip * 2 + 3, top + 2, 1, 2, ink);
  p.line([[x + flip - 1, top + 6], [x + flip + 2, top + 6]], ink);
}
const cone = (p, x, y, c, k = 1) => part(p, (l) => l.poly([[x - 3 * k, y], [x + 3 * k, y], [x, y + 8 * k]], wafer).oval(x, y - 2 * k, 3.4 * k, 3 * k, c).dot(x - 1, y - 3 * k, cream), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([night, dark, brick, red, hot, rose, fire], (x, y) => y / 84, { soft: 0.7 }));
  // Ash clouds that have settled in for good.
  for (const [y, c, k] of [[15, dark, 0], [8, night, 9], [3, ink, 4]]) for (let i = 0; i < 24; i++) { const x = i * 12 + k, r = 5 + hash(i, k, 3, 1) * 5; p.oval(x, y - 6 + hash(i, k, 4, 1) * 4, r * 1.6, r, c).rect(x - 8, 0, 18, Math.max(0, y - 6), c); }
  // Volcanoes, the middle one awake.
  const cone_ = (x, top, r, foot, slope, c, d) => { for (let y = top; y < 90; y++) { const half = r + ((y - top) / (foot - top)) ** 1.5 * slope; for (let u = Math.floor(x - half); u <= x + half; u++) p.dot(u, y, u > x + half * 0.25 + 3 * Math.sin(y / 4) ? d : c); } };
  cone_(28, 36, 6, 84, 44, brick, dark); cone_(214, 40, 6, 84, 40, brick, dark);
  // The far end of the queue, still on its way down.
  const path = smooth([[214, 42], [220, 48], [212, 54], [204, 60], [218, 66], [230, 72], [214, 78], [198, 81]], false, 7);
  p.line(path, red, 2); for (let i = 1; i < path.length; i += 4) { const [x, y] = path[i].map(Math.round); p.rect(x, y - 3, 2, 4, i % 8 === 1 ? rose : pink).dot(x, y - 4, cream).dot(x + 1, y - 4, cream); }
  p.line(smooth([[126, 24], [122, 12], [129, 4], [124, -4]]), ash, [8, 12, 16, 20]).line(smooth([[125, 22], [120, 11], [127, 3], [122, -4]]), dark, [4, 7, 9, 12]);
  cone_(126, 26, 9, 84, 66, dark, night);
  part(p, (l) => l.oval(126, 26, 9, 2, glow)); p.rect(119, 24, 3, 2, fire).rect(130, 23, 2, 3, fire);
  for (const pts of [[[122, 27], [120, 38], [112, 48], [108, 62], [92, 78]], [[130, 27], [133, 40], [130, 52], [140, 66], [142, 82]], [[120, 38], [122, 50], [118, 60]]]) p.line(smooth(pts), hot, [4, 3, 4, 5]).line(smooth(pts), fire, [2, 1, 2, 2]);
  for (const [x, y] of [[108, 14], [115, 7], [140, 16], [146, 24], [101, 22], [137, 8]]) p.rect(x, y, 2, 2, fire).dot(x, y - 1, glow);

  // The ground, with cracks that glow.
  for (let x = 0; x < w; x++) { const t = Math.round(80 - 3 * noise(x / 18, 2, 3)); for (let y = t; y < h; y++) p.dot(x, y, y === t ? hot : y < t + 3 ? red : y < 92 ? dark : noise(x / 11, y / 5, 6) > 0.6 ? dark : night); }
  for (const pts of [[[0, 90], [12, 93], [20, 90], [34, 94]], [[96, 112], [112, 109], [124, 113]], [[222, 113], [236, 109], [262, 112]], [[8, 112], [22, 109], [30, 114]]]) p.line(pts, hot, 2).line(pts, fire);

  // The van.
  p.oval(62, 107, 58, 4, ink);
  part(p, (l) => {
    l.blob([[8, 48], [12, 40], [20, 38], [96, 38], [103, 44], [111, 66], [118, 74], [119, 98], [116, 102], [8, 102]], cream);
    l.each((c, x, y) => (y > 98 ? red : y > 84 ? rose : y > 82 ? hot : y < 41 ? '#ffffff' : x > 113 ? '#e9c3ae' : c));
  }, ink);
  part(p, (l) => l.poly([[93, 47], [100, 47], [108, 67], [93, 67]], ash).line([[95, 50], [103, 64]], rose, 2), ink);
  p.rect(90, 72, 1, 26, '#c99c88').rect(110, 72, 1, 26, '#c99c88').rect(92, 74, 5, 2, ink).rect(12, 86, 1, 12, hot);
  part(p, (l) => l.rect(114, 80, 5, 6, glow), ink); part(p, (l) => l.rect(112, 97, 11, 4, ash), ink);
  for (const x of [28, 100]) part(p, (l) => l.oval(x, 102, 8, 8, ink).oval(x, 102, 5, 5, ash).oval(x, 102, 2.4, 2.4, cream), ink);
  // The hatch, its awning, and the owner, who has been here a while.
  part(p, (l) => l.rect(24, 51, 54, 24, dark).rect(24, 51, 54, 2, night), ink);
  for (const [i, c] of [mint, pink, cream, glow].entries()) { p.rect(27 + i * 7, 57, 5, 5, c).rect(27 + i * 7, 62, 5, 1, ash).rect(28 + i * 7, 57, 1, 4, '#ffffff'); }
  devil(p, 66, 79, { skin: rose, horn: 1, tail: false, k: 0, arm: [76, 66] }); p.rect(24, 76, 54, 7, cream);
  part(p, (l) => l.rect(61, 71, 11, 6, cream).rect(65, 71, 3, 6, pink));
  part(p, (l) => l.rect(60, 50, 13, 4, cream).rect(60, 53, 13, 1, hot).rect(62, 48, 9, 2, cream), ink);
  part(p, (l) => l.rect(20, 75, 62, 4, '#ffffff').rect(20, 78, 62, 1, pink), ink);
  part(p, (l) => { for (let i = 0; i < 9; i++) l.rect(18 + i * 7, 41, 7, 9, i % 2 ? cream : hot).oval(21 + i * 7, 50, 3, 2, i % 2 ? cream : hot); l.rect(18, 41, 63, 1, pink); }, ink);
  cone(p, 33, 68, mint); cone(p, 44, 68, pink); cone(p, 79, 61, pink);
  // What it says on the roof, for those who cannot read.
  part(p, (l) => l.poly([[36, 25], [58, 25], [47, 40]], wafer), ink); for (let i = 0; i < 4; i++) p.line([[39 + i * 4, 26], [43 + i * 3, 33 - i]], '#a86c34').line([[55 - i * 4, 26], [51 - i * 3, 33 - i]], '#a86c34');
  part(p, (l) => l.oval(47, 19, 12, 9, pink).each((c, x, y) => ((x - 43) ** 2 + (y - 15) ** 2 < 26 ? '#fbd0c4' : x + y > 74 ? rose : c)).oval(38, 26, 3, 3, pink).oval(48, 27, 3, 4, pink).oval(57, 25, 3, 3, rose).oval(47, 9, 3, 3, hot), ink);
  part(p, (l) => { for (const s of [-1, 1]) l.poly([[47 + s * 9, 14], [47 + s * 5, 10], [47 + s * 14, 3]], cream); }, ink);
  part(p, (l) => l.poly([[86, 38], [84, 30], [92, 27], [98, 33], [90, 38]], ash).oval(95, 30, 2, 5, fire, -0.7), ink);

  // The queue.
  for (const x of [134, 154, 174, 196, 219, 243]) p.oval(x, 109, 8, 2, ink);
  devil(p, 136, 108, { skin: rose, horn: 0, flip: -1, k: 6, arm: [127, 86] });
  p.rect(125, 84, 3, 3, glow);
  devil(p, 156, 109, { skin: hot, horn: 2, flip: -1, k: -2 });
  devil(p, 177, 108, { skin: pink, horn: 3, flip: -1, k: 9, eyes: 1 });
  devil(p, 199, 109, { skin: hot, horn: 1, flip: -1, k: 2, arm: [191, 102] });
  part(p, (l) => l.rect(185, 101, 9, 8, ash).ring(189, 101, 3, 3, ash).rect(185, 103, 9, 1, pink), ink);
  devil(p, 222, 108, { skin: red, horn: 0, flip: 1, k: 4, arm: [231, 90] });
  // The one who has been served already. It was a large one.
  part(p, (l) => l.poly([[228, 82], [236, 82], [232, 92]], wafer).line([[229, 82], [230, 87]], pink, 2).line([[234, 82], [235, 88]], pink).oval(232, 82, 5, 1.4, pink), ink);
  part(p, (l) => l.blob([[226, 111], [230, 108], [240, 108], [246, 110], [242, 113], [229, 113]], pink).rect(232, 109, 6, 1, cream), brick); p.rect(232, 94, 1, 3, pink).rect(234, 99, 1, 3, pink).rect(232, 104, 1, 2, pink);
  devil(p, 249, 106, { skin: rose, horn: 2, flip: -1, k: -4 });
  return p;
};
