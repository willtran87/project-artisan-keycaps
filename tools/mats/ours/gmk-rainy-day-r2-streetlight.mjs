// Our own: the street lamp, but only the one in the puddle.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A street lamp seen upside down in a big puddle, with a paper boat, a sparrow and two small boots.';

const grey = shades('#5d7984'), sky = shades('#88a4a9'), mist = shades('#99b4b7'), slate = shades('#36444c'), ink = '#1b262d', white = '#eef3ee', glow = '#f4e2a0', boot = shades('#d6a843'), coat = shades('#7f9a8a'), rust = shades('#a87a5c');

export default (w, h) => {
  const p = new Pic(w, h, slate[2]);
  // Paving in rows that get bigger as they come near, wet on their top edges.
  const rows = []; for (let y = 12, k = 0; y < h; k++) { const n = 6 + Math.round(k * 0.9); rows.push([y, n, k]); y += n; }
  for (const [y, n, k] of rows) for (let i = -1, x = -((k * 7) % 11); x < w; i++) {
    const wide = Math.round(n * (1.9 + 0.5 * hash(i, k, 1, 3))), t = hash(i, k, 2, 3), c = t > 0.72 ? slate[5] : t > 0.3 ? slate[4] : slate[3];
    p.rect(x, y, wide, n, slate[1]).rect(x, y, wide - 1, n - 1, c).rect(x + 1, y, wide - 3, 1, t > 0.5 ? grey[4] : slate[5]).dots([[x, y], [x + wide - 2, y], [x, y + n - 2], [x + wide - 2, y + n - 2]], slate[1]);
    if (t > 0.8) p.rect(x + 2, y + 2, Math.round(wide * 0.4), 1, sky[4]); x += wide;
  }
  // The kerb along the top, and the gutter with a grate.
  p.rect(0, 0, w, 10, grey[4]).rect(0, 0, w, 1, grey[5]).rect(0, 6, w, 5, grey[3]).rect(0, 6, w, 1, grey[6]).rect(0, 11, w, 2, ink);
  for (let x = 20; x < w; x += 44) p.rect(x, 0, 1, 11, grey[2]);
  part(p, (l) => { l.rect(12, 15, 30, 15, slate[3]).rect(12, 15, 30, 1, grey[5]); for (let x = 15; x < 40; x += 4) l.rect(x, 18, 2, 10, ink); }, ink);

  // The puddle: its shape, then everything over it hanging down in it.
  const pool = p.layer().blob([[24, 62], [40, 44], [70, 36], [84, 26], [128, 22], [172, 25], [214, 34], [240, 48], [246, 68], [226, 88], [190, 94], [164, 106], [112, 109], [78, 98], [44, 90], [26, 78]], white);
  const deep = p.layer().all(bands([sky[3], sky[4], mist[4], mist[5], mist[6]], (x, y) => (y - 18) / 90, { soft: 0.6 }));
  // Clouds, roofs across the street, chimneys: all with their heads down.
  for (const [x, y, n] of [[70, 84, 34], [150, 95, 40], [208, 74, 30], [48, 66, 22]]) deep.rect(x, y, n, 3, white).rect(x + 5, y + 3, n - 13, 2, white).rect(x - 5, y - 2, n + 4, 2, mist[6]);
  for (const [x, n, m, t, c] of [[14, 32, 40, 8, 0], [48, 26, 32, 0, 1], [76, 30, 42, 9, 0], [142, 26, 34, 0, 1], [168, 34, 44, 10, 0], [204, 26, 36, 0, 1], [230, 30, 42, 8, 0]]) {
    const q = c ? grey[4] : grey[3]; deep.rect(x, 0, n, m, q).rect(x, m, n, 1, grey[2]);
    if (t) deep.poly([[x - 1, m], [x + n / 2, m + t], [x + n, m]], grey[2]); deep.rect(x + 5, m, 4, t ? t + 3 : 7, grey[2]);
    for (let j = m - 8; j > 16; j -= 9) for (let i = x + 4; i < x + n - 5; i += 8) deep.rect(i, j, 4, 5, hash(i, j, 1, 5) > 0.8 ? glow : grey[2]);
  }
  // The lamp: its post comes down from the kerb, bends round, and shines upwards, which is the wrong way.
  deep.poly([[133, 80], [149, 80], [169, 34], [113, 34]], (x, y) => ((y > 48 ? (x + y) % 2 : y % 2 && x % (y > 42 ? 2 : 4) === 0) ? glow : null)).poly([[134, 80], [148, 80], [158, 52], [124, 52]], (x, y) => (y > 58 || (x + y) % 2 ? glow : null));
  part(deep, (l) => { l.rect(100, 10, 6, 72, slate[3]).rect(100, 10, 1, 72, slate[5]).rect(98, 26, 10, 5, slate[3]).rect(99, 54, 8, 3, slate[3]); l.curve([[102.5, 80], [104, 92], [114, 99], [128, 100], [138, 97], [141, 92]], slate[3], [6, 5, 4, 3]); l.poly([[130, 82], [152, 82], [146, 91], [136, 91]], slate[3]).rect(138, 91, 7, 3, slate[2]).line([[131, 83], [137, 90]], slate[5]); }, ink);
  deep.oval(141, 79, 9, 3, white).rect(129, 81, 25, 1, ink);
  // Wires, bent up in the middle, and the birds on them, who have not noticed.
  const wire = (x) => (x < 103 ? 71 - 9 * (1 - ((x - 52) / 51) ** 2) : 71 - 13 * (1 - ((x - 181) / 78) ** 2));
  for (let x = 0; x < w; x++) if (x < 100 || x > 105) deep.dot(x, wire(x), ink).dot(x, wire(x) + 8, ink);
  for (const [x, k, f] of [[34, 0, 0], [42, 0, 1], [86, 0, 0], [171, 0, 1], [179, 0, 0], [230, 8, 1]]) deep.stamp(x, Math.round(wire(x + 2)) + k, `
.i.i..
iiiii.
iiiiii
.iiiii
...iiig
...ii..`, { i: ink, g: boot[4] }, { flip: !!f });
  // Whoever is in the boots, from below.
  part(deep, (l) => { for (const x of [196, 212]) l.rect(x + 1, 39, 9, 17, boot[3]).rect(x + 1, 39, 2, 17, boot[5]).rect(x - 3, 39, 13, 6, boot[3]).rect(x - 3, 39, 13, 1, boot[2]).rect(x + 2, 56, 7, 18, slate[4]).rect(x + 2, 56, 2, 18, slate[5]); l.poly([[192, 70], [226, 70], [222, 96], [196, 96]], coat[4]).poly([[192, 70], [198, 70], [202, 96], [196, 96]], coat[5]).rect(208, 72, 1, 24, coat[2]).dot(211, 76, ink).dot(211, 83, ink); }, grey[2]);
  // Rings from the last few drops: the picture is broken a little along each.
  const drops = [[70, 54, 9], [70, 54, 4], [176, 90, 7], [238, 58, 4], [118, 42, 5]];
  for (const [x, y, r] of drops) deep.ring(x, y, r, r * 0.45, white).ring(x, y + 1, r, r * 0.45, grey[4]);
  p.put(pool.layer().put(pool).outline(slate[1], { corners: true }));
  p.put(deep, 0, 0, { only: (x, y) => pool.has(x, y) });
  for (let x = 0; x < w; x++) for (let y = 1; y < h; y++) if (pool.has(x, y) && !pool.has(x, y - 1)) p.dot(x, y, ink).dot(x, y + 1, slate[3]); else if (pool.has(x, y) && !pool.has(x, y + 1)) p.dot(x, y, white);

  // Two boots that are about to spoil it.
  p.ring(206, 40, 22, 4, white).ring(206, 41, 22, 4, grey[4]);
  for (const x of [196, 212]) part(p, (l) => l.rect(x + 2, -1, 7, 24, slate[4]).rect(x + 2, -1, 2, 24, slate[6]).rect(x + 1, 22, 9, 15, boot[4]).rect(x + 1, 22, 2, 12, boot[6]).rect(x + 1, 21, 9, 2, white).rect(x - 3, 32, 13, 5, boot[4]).rect(x - 3, 32, 5, 1, boot[6]).rect(x - 3, 37, 13, 2, boot[2]), ink);
  // The paper boat, and the paper boat's paper boat.
  for (const s of [-1, 1]) { const y = (n) => 84 - s * n; part(p, (l) => l.poly([[58, y(9)], [73, y(5)], [88, y(9)], [81, y(0)], [65, y(0)]], s > 0 ? white : mist[5]).poly([[73, y(5)], [88, y(9)], [81, y(0)], [73, y(0)]], s > 0 ? mist[5] : mist[4]).poly([[65, y(7)], [73, y(18)], [73, y(5)]], s > 0 ? white : mist[5]).poly([[73, y(18)], [81, y(7)], [73, y(5)]], s > 0 ? mist[4] : mist[3]), s > 0 ? ink : grey[3]); }
  p.rect(54, 85, 38, 1, white);
  // A sparrow having a drink.
  p.oval(226, 101, 11, 1, slate[1]);
  part(p, (l) => l.blob([[214, 90], [220, 86], [230, 88], [238, 84], [240, 87], [232, 96], [222, 98], [216, 96]], rust[4]).oval(213, 90, 5, 4.4, rust[3]).each((c, x, y) => (y > 93 && x > 214 ? mist[6] : c)).poly([[208, 92], [203, 95], [209, 95]], slate[4]).rect(210, 91, 4, 3, mist[6]).poly([[221, 88], [232, 89], [228, 93], [222, 92]], rust[2]).line([[222, 90], [229, 91]], rust[6]).rect(221, 98, 1, 4, rust[2]).rect(226, 98, 1, 4, rust[2]), ink);
  p.rect(210, 89, 2, 2, ink).dot(210, 89, white);
  // Leaves that came down with the rain.
  for (const [x, y, c] of [[176, 80, boot], [40, 74, rust], [14, 50, boot], [250, 40, rust], [96, 111, boot], [24, 104, rust], [238, 110, boot]]) part(p, (l) => l.oval(x, y, 4, 2, c[4], 0.4).line([[x - 3, y - 1], [x + 5, y + 2]], c[2]), ink);
  return p;
};
