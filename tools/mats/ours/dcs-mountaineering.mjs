// Our own: tea time on a cloth ledge, halfway up a wall.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Two climbers having tea on a hanging ledge high on a rock wall, with clouds and snowy peaks far below.';

const { round, sin } = Math;
const sky = '#bdd6e5', white = '#f4f7f9', stone = '#c5bdba', dark = '#4f4f4f', ink = '#2c2f35', rock = ['#4f4f4f', '#6d6a69', '#8d8785', '#aaa29f', stone, '#dcd6d3'], blue = ['#5f7f97', '#7d9db4', '#9dbcd1', sky, '#d6e6ef'], red = ['#7c2329', '#a32f33', '#c8413f', '#e0675a'], skin = '#e6bd9f';

/** A snowy peak: light on its left, ribs running down both sides, rock showing where it is steep. */
function peak(p, x, top, foot, left, right, snow, shade, bare, seed) {
  const high = foot - top;
  for (let y = top; y < foot; y++) {
    const d = y - top, t = d / high, jag = (s) => (noise(d / 5, seed * 3 + s, seed) - 0.5) * 7 * Math.min(1, t * 5), a = round(x - left * t ** 1.1 + jag(1)), b = round(x + right * t ** 1.1 + jag(2)), spine = x + 5 * sin(d / 9 + seed) * Math.min(1, t * 3) + d * 0.12;
    for (let u = a; u <= b; u++) {
      const lit = u < spine, q = lit ? (u - x) + d * left / high : (x - u) + d * right / high, rib = noise(q / 4, d / 34, seed + (lit ? 1 : 2)), out = noise(q / 3, d / 9, seed + 7);
      p.dot(u, y, out > 0.7 - t * 0.12 ? (lit ? bare[1] : bare[0]) : lit ? (rib > 0.62 ? shade[1] : snow) : rib > 0.6 ? shade[1] : shade[0]);
    }
  }
}
/** A sea of cloud from edge to edge: rows of round heads, each lit from the left, the nearest in front. */
function clouds(p, y, rows, tones, seed) {
  for (let j = 0; j < rows; j++) for (let i = -1; i < 26; i++) {
    const r = 4 + j * 1.5 + hash(i, j, seed, 1) * (5 + j * 2), x = i * 11 + hash(i, j, seed, 2) * 9, cy = y + j * 9 + hash(i, j, seed, 3) * 4 + r * 0.5;
    p.oval(x, cy, r, r * 0.75, tones[0]).oval(x + r * 0.22, cy + r * 0.28, r * 0.86, r * 0.62, tones[1]).oval(x + r * 0.4, cy + r * 0.5, r * 0.6, r * 0.4, tones[2]).rect(round(x - r), round(cy + r * 0.45), round(r * 2), 9, tones[1]);
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([blue[2], sky, sky, '#d0e2ec', '#e3edf2'], (x, y) => y / 80, { soft: 0.5 }));
  // Far peaks standing out of the cloud, small ones first.
  for (const [x, top, n] of [[8, 56, 26], [92, 52, 28], [122, 60, 24]]) peak(p, x, top, 92, n, n, '#e3edf2', [sky, '#d0e2ec'], [blue[2], blue[2]], x);
  clouds(p, 79, 1, ['#e3edf2', '#d9e7ef', '#d0e2ec'], 2);
  peak(p, 46, 20, 94, 46, 44, white, [blue[2], sky], [blue[0], blue[1]], 5);
  clouds(p, 87, 3, [white, '#e3edf2', '#d0e2ec'], 5);

  // The wall: long slabs, cracks, and snow wherever it can hold on.
  const edge = (y) => round(147 - y * 0.1 + (noise(y / 6, 3, 8) - 0.5) * 9);
  part(p, (l) => {
    for (let y = 0; y < h; y++) for (let x = edge(y); x < w; x++) {
      const slab = noise((x + y * 0.22) / 13, y / 46, 11), chip = noise((x + y * 0.3) / 5, y / 13, 21);
      l.dot(x, y, x < edge(y) + 4 + 3 * sin(y / 7) ? rock[5] : slab > 0.62 ? rock[chip > 0.66 ? 1 : 2] : slab > 0.42 ? rock[chip > 0.68 ? 2 : 3] : rock[chip > 0.7 ? 3 : 4]);
    }
  }, ink);
  for (const c of [[[152, -1], [156, 22], [153, 44], [158, 70], [155, 116]], [[238, -1], [234, 26], [240, 50], [236, 84], [242, 116]], [[196, 86], [202, 98], [200, 116]], [[180, -1], [184, 12]]]) p.line(c, rock[0]).line(c.map(([x, y]) => [x + 1, y]), rock[1]);
  for (const [x, y, n] of [[158, 36, 17], [243, 34, 20], [166, 98, 20], [212, 104, 26], [146, 84, 13], [222, 9, 13], [241, 71, 19]]) p.poly([[x, y], [x + n * 0.4, y - 4], [x + n * 0.8, y - 3], [x + n, y + 1], [x + n * 0.6, y + 2], [x + n * 0.2, y + 2]], white).line([[x + 2, y + 2], [x + n * 0.6, y + 3], [x + n, y + 1]], blue[2]).line([[x + 3, y + 3], [x + n - 1, y + 3]], rock[0]);

  // The rope, coming down from above and going on down.
  p.curve([[203, -2], [201, 6], [202, 13]], red[2], 2);
  p.curve([[224, 78], [229, 92], [226, 104], [231, 118]], red[2], 2);

  // The ledge: a cloth bed in a frame, on straps from one bolt.
  for (const [x, y] of [[168, 74], [236, 74], [184, 70], [222, 70]]) p.line([[202, 15], [x, y]], ink);
  part(p, (l) => l.oval(202, 14, 3, 3, blue[3]).oval(202, 14, 1, 1, ink), ink);
  part(p, (l) => l.rect(166, 73, 72, 5, red[2]).rect(166, 73, 72, 1, red[3]).rect(166, 77, 72, 1, red[1]).rect(163, 72, 3, 5, stone).rect(238, 72, 3, 5, stone), ink);

  // The haul bag underneath.
  p.line([[176, 78], [176, 86]], ink);
  part(p, (l) => l.blob([[170, 87], [182, 87], [184, 96], [182, 107], [170, 107], [168, 96]], blue[1]).each((c, x) => (x < 171 ? blue[2] : x > 179 ? blue[0] : c)).rect(169, 91, 15, 2, white).rect(174, 97, 5, 5, blue[0]), ink);

  // One of them with legs over the edge and a mug.
  part(p, (l) => l.line([[183, 74], [182, 84]], dark, 5).line([[191, 74], [193, 83]], dark, 5).rect(178, 85, 6, 4, red[1]).rect(192, 84, 6, 4, red[1]), ink);
  part(p, (l) => l.blob([[180, 74], [178, 62], [181, 54], [187, 52], [193, 54], [196, 62], [195, 74]], blue[1]).each((c, x) => (x < 182 ? blue[2] : x > 192 ? blue[0] : c)).rect(186, 53, 2, 20, white), ink);
  const head = (x, y, hat) => part(p, (l) => l.stamp(x, y, `
    ..hhhhh..
    .hHhhhhd.
    hHhhhhhdd
    hhhhhhhdd
    ddddddddd
    .sssssss.
    .skssksst
    .ssssssst
    ..ssksst.
    ...sst...`, { h: hat[2], H: hat[3], d: hat[1], s: skin, k: ink, t: '#cf9f81' }), ink);
  head(183, 41, red);
  part(p, (l) => l.line([[181, 58], [179, 66], [187, 67]], blue[2], 3).line([[195, 58], [197, 66], [191, 67]], blue[0], 3).rect(187, 62, 5, 6, white).rect(191, 62, 1, 6, sky), ink);
  p.curve([[188, 60], [190, 57], [188, 54]], white);

  // The other has not got out of bed.
  part(p, (l) => l.blob([[208, 74], [207, 66], [213, 63], [226, 66], [236, 68], [238, 73]], '#5b5f68').each((c, x, y) => (y < 67 ? '#7d828b' : c)), ink);
  for (const x of [215, 221, 227, 233]) p.line([[x, 66], [x + 1, 72]], ink);
  part(p, (l) => l.blob([[206, 73], [204, 62], [207, 55], [213, 55], [217, 61], [216, 70]], stone).each((c, x) => (x < 207 ? rock[5] : c)), ink);
  head(206, 43, [ink, blue[0], blue[1], blue[2]]);
  part(p, (l) => l.line([[208, 60], [213, 65], [218, 62]], rock[5], 3).rect(217, 58, 5, 5, white).rect(221, 58, 1, 5, sky), ink);
  p.curve([[218, 56], [220, 53], [218, 50]], white);

  // A bird that knows what a biscuit is.
  part(p, (l) => l.blob([[232, 70], [230, 64], [226, 61], [229, 58], [234, 60], [243, 69]], ink), rock[5]);
  p.line([[225, 61], [223, 62]], '#e8b04a').dot(228, 60, white);
  return p;
};
