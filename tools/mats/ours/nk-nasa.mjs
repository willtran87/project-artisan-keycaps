// Our own: a rocket on its way to the pad, at walking pace, in the middle of the night.
import { Pic, bands, hash, mix } from '../kit.mjs';
import { glints, part, stars } from '../bits.mjs';

export const shows = 'A white rocket rolling to its pad at night under searchlights, with an alligator watching from the ditch.';

const ink = '#0a0b0f', night = ['#101117', '#171820', '#1d1f27', '#23252d', '#2d3039'], white = '#ebebf2', dark = [ink, '#1d1f27', '#2d3039', '#3d3f48', '#505259', '#6a6c75', '#868893'], grey = ['#3d3f48', '#505259', '#6a6c75', '#868893', '#9ea0ab', '#bdbfc9', '#d8d9e2'], lamp = '#f4d58a', red = '#e0533d';

const WALKER = `
..iiii...
.iwwwwi..
.iissii..
.ivvvvii.
ivwwwwvsl
ivvvvvii.
.ivvvvi..
.idiidi..
.idiidi..
.ii..ii..`;

/** A searchlight from a lamp on the ground: from (x, y) towards (tx, ty), wider the further it goes. */
function beam(p, x, y, tx, ty, wide, much) {
  const d = Math.hypot(tx - x, ty - y), ux = (tx - x) / d, uy = (ty - y) / d;
  for (let v = 0; v < y; v++) for (let u = 0; u < p.w; u++) {
    const along = (u - x) * ux + (v - y) * uy, off = Math.abs((u - x) * uy - (v - y) * ux) / (1.5 + (along / d) * wide);
    if (along > 0 && (off < 0.72 || (off < 1 && (u + v) % 2))) p.dot(u, v, mix(p.get(u, v), white, along > d ? much * 0.6 : much));
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands(night, (x, y) => y / 86, { soft: 0.6 }));
  stars(p, 74, [grey[5], white, dark[4]], 5, (x, y) => y < 66);
  // Long thin clouds, which the lights pick out as they cross.
  for (const [x, y, n] of [[84, 50, 74], [110, 53, 60], [178, 38, 60], [196, 41, 64], [92, 22, 40], [0, 57, 34], [150, 63, 40]]) p.rect(x + 3, y - 1, n - 9, 1, night[4]).rect(x, y, n, 2, night[4]);

  // The flat land, and the pad far off with its masts and its water tank.
  p.rect(0, 80, w, h, night[1]).rect(0, 80, w, 1, dark[2]);
  for (let x = 0; x < w; x++) { const n = 2 + Math.round(hash(Math.floor(x / 5), 3, 1, 1) * 3); if (x < 176) p.rect(x, 80 - n, 1, n, night[0]); }
  for (const [x, y, tx, ty, wide, much] of [[8, 86, 72, 14, 9, 0.16], [146, 86, 60, 10, 9, 0.16], [196, 80, 222, 4, 7, 0.12], [254, 80, 226, 4, 7, 0.12]]) beam(p, x, y, tx, ty, wide, much);
  part(p, (l) => l.poly([[186, 81], [204, 72], [246, 72], [262, 81]], dark[2]).rect(204, 72, 42, 1, dark[5]).poly([[186, 81], [204, 72], [207, 72], [192, 81]], dark[4]), ink);
  for (const x of [206, 224, 243]) p.line([[x, 71], [x, 30]], dark[4]).line([[x - 2, 71], [x, 50], [x + 2, 71]], dark[3]).rect(x, 28, 1, 2, red);
  part(p, (l) => l.rect(229, 46, 6, 26, dark[3]).rect(229, 46, 1, 26, dark[5]), ink);
  for (let y = 49; y < 72; y += 4) p.rect(230, y, 5, 1, ink).dot(233, y + 2, lamp);
  part(p, (l) => l.rect(181, 62, 2, 19, dark[4]).rect(176, 62, 1, 19, dark[4]).rect(186, 62, 1, 19, dark[3]).oval(181, 57, 8, 5, grey[3]).oval(180, 56, 5, 3, grey[5]), ink);

  // The road of river stones.
  p.poly([[0, 86], [w, 82], [w, 84], [0, 101]], bands([dark[4], dark[3]], (x, y) => (y - 83) / 18, { soft: 0.8 }));
  for (let i = 0; i < 80; i++) { const x = hash(i, 1, 4, 1) * w, y = 86 + hash(i, 2, 4, 1) * 13 * (1 - x / w); p.rect(x, y, 2, 1, i % 2 ? dark[5] : dark[2]); }
  // The tower that goes along with the rocket.
  part(p, (l) => {
    l.rect(32, 10, 13, 64, dark[2]);
    for (let y = 10; y < 74; y += 8) l.line([[33, y], [43, y + 8]], dark[4]).line([[43, y], [33, y + 8]], dark[4]).rect(32, y, 13, 1, grey[4]);
    l.rect(32, 10, 1, 64, grey[5]).rect(44, 10, 1, 64, dark[5]);
    l.rect(28, 6, 26, 2, grey[4]).rect(37, 1, 2, 9, grey[4]).line([[38, 1], [53, 6]], grey[3]).rect(52, 8, 1, 4, grey[3]);
    for (const [y, n] of [[21, 14], [36, 12], [52, 9]]) l.rect(45, y, n, 3, grey[3]).rect(45, y, n, 1, grey[5]);
  }, ink);
  p.rect(38, 0, 1, 1, red);
  // The rocket.
  const tone = (x, a, b) => { const t = (x - a) / (b - a); return t < 0.2 ? grey[5] : t < 0.58 ? white : t < 0.82 ? '#c3c4cf' : grey[4]; };
  part(p, (l) => {
    l.rect(65, 5, 2, 9, grey[5]).poly([[64, 13], [68, 13], [71, 21], [61, 21]], (x) => tone(x, 61, 71)).rect(61, 21, 11, 5, (x) => tone(x, 61, 72));
    l.poly([[61, 26], [72, 26], [74, 31], [59, 31]], (x) => tone(x, 59, 74)).rect(59, 31, 15, 15, (x) => tone(x, 59, 74));
    l.poly([[59, 46], [74, 46], [76, 50], [57, 50]], (x) => tone(x, 57, 76)).rect(57, 50, 19, 23, (x) => tone(x, 57, 76));
    l.poly([[57, 63], [57, 73], [51, 74], [52, 70]], grey[5]).poly([[76, 63], [81, 70], [82, 74], [76, 73]], grey[3]);
  }, ink);
  // Black bands and checks on it, so that people can see whether it turns.
  p.rect(61, 25, 11, 1, night[3]).rect(59, 45, 15, 1, night[3]).rect(59, 33, 4, 6, night[3]).rect(67, 33, 4, 6, night[3]).rect(57, 52, 5, 6, night[3]).rect(67, 52, 5, 6, night[3]).rect(62, 58, 5, 5, night[3]).rect(72, 58, 4, 5, night[3]).rect(57, 69, 19, 1, grey[2]);
  p.rect(66, 63, 1, 10, '#c3c4cf').rect(65, 17, 3, 3, night[3]).dot(65, 17, grey[3]);
  // The platform, and under it the crawler on its four tracks.
  part(p, (l) => {
    l.rect(24, 75, 80, 8, dark[4]).rect(24, 75, 80, 1, grey[6]).rect(24, 81, 80, 2, dark[2]);
    for (let x = 28; x < 102; x += 9) l.rect(x, 77, 5, 3, dark[2]).rect(x, 77, 5, 1, ink);
    l.rect(38, 83, 52, 7, dark[3]).rect(38, 83, 52, 1, dark[5]).rect(98, 83, 8, 5, grey[4]).rect(100, 84, 5, 2, lamp);
  }, ink);
  for (const x of [22, 78]) part(p, (l) => {
    l.poly([[x + 3, 86], [x + 25, 86], [x + 29, 91], [x + 29, 95], [x + 25, 100], [x + 3, 100], [x, 95], [x, 91]], dark[2]);
    l.poly([[x + 5, 88], [x + 24, 88], [x + 27, 92], [x + 27, 94], [x + 24, 98], [x + 5, 98], [x + 2, 94], [x + 2, 92]], dark[4]);
    for (let i = 0; i < 4; i++) l.oval(x + 6 + i * 6, 93, 2, 2, grey[4]).dot(x + 6 + i * 6, 93, ink);
    for (let i = 2; i < 28; i += 3) l.rect(x + i, 86, 2, 1, grey[5]).rect(x + i, 100, 2, 1, grey[2]);
  }, ink);
  for (const x of [27, 49, 71, 97]) p.rect(x, 73, 1, 2, x % 2 ? red : lamp);

  // People who walk in front of it, with torches, because it goes no faster than they do.
  for (const x of [8, 146]) part(p, (l) => l.rect(x - 3, 86, 7, 4, grey[3]).rect(x - 2, 84, 5, 2, white).rect(x - 2, 90, 1, 3, grey[1]).rect(x + 2, 90, 1, 3, grey[1]), ink);
  for (const [x, y] of [[114, 81], [122, 79], [131, 82]]) p.stamp(x, y, WALKER, { i: ink, w: white, s: grey[4], v: grey[2], l: lamp, d: dark[3] });

  // The ditch along the road, with the lights in it.
  p.poly([[0, 104], [90, 101], [170, 95], [w, 92], [w, h], [0, h]], bands([night[0], night[2], night[1]], (x, y) => (y - 96) / 20, { soft: 0.6 }));
  p.line([[0, 103], [90, 100], [170, 94], [w, 91]], dark[4]);
  for (let y = 105; y < h; y += 2) p.rect(60 + (y % 3), y, 12 - (y % 4), 1, y % 4 === 1 ? grey[4] : dark[4]).rect(219 + (y % 3), y, 8, 1, dark[3]);
  glints(p, 98, 114, [dark[3], dark[4]], 8, { n: 40, where: (x, y) => y > 106 - x * 0.045 });
  // The alligator: a snout, two eyes, and a long back that is taking its time.
  p.oval(188, 111, 58, 2, night[0]);
  const beast = part(p, (l) => {
    l.blob([[122, 105], [124, 101], [130, 101], [146, 102], [154, 98], [158, 95], [164, 95], [168, 99], [178, 99], [194, 97], [212, 99], [230, 104], [246, 109], [222, 110], [150, 110], [126, 109]], dark[4]);
    for (let x = 172; x < 234; x += 6) { const y = 98 + Math.max(0, (x - 206) * 0.25); l.poly([[x, y + 2], [x + 3, y - 3], [x + 6, y + 2]], dark[5]); }
  }, ink);
  beast.each((c, x, y) => (c === ink ? c : y > 107 ? dark[2] : !beast.has(x, y - 2) || beast.get(x, y - 1) === ink ? grey[3] : c));
  p.put(beast).rect(158, 97, 5, 3, ink).rect(159, 97, 3, 2, lamp).rect(160, 97, 1, 2, ink).rect(125, 102, 2, 1, ink).line([[123, 106], [134, 105], [148, 106], [158, 104], [164, 102]], ink);
  for (const x of [128, 132, 138, 142, 147, 152]) p.rect(x, 106 + (x === 128 || x === 147 ? 1 : 0), 1, 2, white);
  for (const [x, y] of [[178, 103], [188, 102], [198, 103], [208, 104], [183, 106], [203, 107], [218, 106]]) p.rect(x, y, 3, 1, dark[2]);
  p.rect(112, 111, 60, 1, grey[2]).rect(180, 112, 62, 1, dark[5]).rect(104, 109, 14, 1, dark[5]).rect(244, 111, 12, 1, dark[5]);
  // Rushes.
  for (const [x, n, lean] of [[2, 17, 2], [7, 25, 3], [12, 13, -2], [16, 20, 3], [104, 13, -2], [108, 10, 2], [245, 19, -2], [250, 29, 2], [254, 15, 3], [258, 21, -2]]) {
    p.line([[x, 115], [x + lean, 115 - n]], dark[5]).line([[x + 1, 115], [x - lean * 2, 115 - n * 0.6]], dark[4]);
    if (n > 18) p.rect(x + lean - 1, 108 - n, 3, 8, ink).rect(x + lean, 109 - n, 1, 6, grey[2]);
  }
  return p;
};
