// Our own: a wooden serving boat that has put to sea with supper on it, by moonlight.
import { Pic, bands, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A wooden boat of sushi under a seaweed sail, crossing a moonlit sea past an island made of rice.';

const { PI, abs, round, sin } = Math;
const navy = shades('#24416b'), white = '#f4f1ec', red = shades('#a8322e'), orange = shades('#e8733a'), ink = '#0d1424', nori = ['#1c1a1a', '#1f2a27', '#2e3f39', '#4a5f55'], rice = [white, '#d9d8dc', '#aeb4c4'], wood = shades('#c98f56'), egg = shades('#f0c04e'), green = shades('#7fa04a'), pinkish = '#f3b7a4';

/** Rice with something laid over it, 32 dots wide; (x, y) is its left foot. */
function nigiri(p, x, y, kind) {
  part(p, (l) => { l.blob([[x + 3, y - 8], [x + 16, y - 10], [x + 29, y - 8], [x + 31, y - 3], [x + 28, y], [x + 4, y], [x + 1, y - 3]], (i, j) => (j > y - 2 ? rice[1] : rice[0])); for (let i = 0; i < 9; i++) l.line([[x + 3 + i * 3, y - 3 + (i % 3)], [x + 4 + i * 3, y - 3 + (i % 3)]], rice[i % 2 ? 1 : 2]); }, ink);
  const tone = kind === 'tuna' ? red : kind === 'egg' ? egg : orange;
  part(p, (l) => {
    if (kind === 'prawn') l.poly([[x + 28, y - 11], [x + 38, y - 17], [x + 36, y - 11], [x + 39, y - 7], [x + 30, y - 7]], red[4]).line([[x + 30, y - 9], [x + 36, y - 9]], red[5]);
    l.blob([[x - 1, y - 6], [x + 3, y - 13], [x + 16, y - 17], [x + 29, y - 14], [x + 33, y - 7], [x + 30, y - 5], [x + 16, y - 9], [x + 2, y - 4]], tone[4]);
    if (kind === 'egg') l.each((c, i, j) => (j < y - 12 ? tone[5] : j > y - 8 ? tone[3] : c)).rect(x + 13, y - 18, 7, 19, nori[1]).rect(x + 14, y - 16, 1, 15, nori[3]);
    else l.each((c, i, j) => { const k = (((i - x) * 1 + (j - y) * 1.1 + 60) % 7 + 7) % 7; if (tone === red && kind === 'tuna') return k < 1 ? red[5] : j < y - 13 ? red[5] : j > y - 8 ? red[3] : c; return kind === 'prawn' ? (i > x + 28 && j !== y - 9 && c === red[4] ? c : k < 2.6 ? white : k < 3.6 ? pinkish : c) : k < 1.4 ? pinkish : j < y - 13 ? tone[5] : j > y - 7 ? tone[3] : c; });
    l.line([[x + 6, y - 13], [x + 11, y - 15]], white);
  }, ink);
}
/** A slice of a roll, standing up: `mid` is what is in it. */
const roll = (p, x, y, mid) => part(p, (l) => { l.oval(x, y - 3, 9, 4, nori[1]).rect(x - 9, y - 11, 19, 8, nori[1]).rect(x - 7, y - 10, 2, 8, nori[3]).oval(x, y - 11, 9, 4, nori[0]).oval(x, y - 11, 8, 3, rice[0]).oval(x, y - 11, 4, 1.6, mid[4]).line([[x - 3, y - 12], [x + 1, y - 12]], mid[5]); l.dots([[x - 6, y - 11], [x + 6, y - 12], [x + 5, y - 9], [x - 4, y - 9]], rice[1]); }, ink);
/** Rice in a seaweed wall with roe heaped on it. */
const roe = (p, x, y) => part(p, (l) => { for (const [a, b] of [[-7, -14], [0, -15], [7, -14], [-4, -17], [4, -17], [0, -19]]) l.oval(x + a, y + b, 3, 3, orange[4]).oval(x + a, y + b + 1, 2, 2, orange[3]).rect(x + a - 1, y + b - 2, 2, 1, egg[6]).dot(x + a - 1, y + b, orange[5]); l.oval(x, y - 3, 11, 4, nori[1]).rect(x - 11, y - 11, 23, 8, nori[1]).rect(x - 9, y - 10, 2, 8, nori[3]).rect(x - 5, y - 11, 1, 10, nori[2]); }, ink);

/** A row of waves with sharp tops, white where they break. */
function waves(p, y, high, long, shift, tone) {
  for (let x = 0; x < p.w; x++) { const s = abs(sin(((x + shift) * PI) / long)), top = round(y - high * (1 - s) ** 1.6); for (let j = top; j < p.h; j++) { const d = j - top; p.dot(x, j, d === 0 ? (s < 0.55 ? white : tone[5]) : d < 3 && s < 0.3 ? (d === 1 ? white : tone[6]) : d > 3 && d < 5 ? tone[5] : d < 7 ? tone[4] : tone[3]); } }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([navy[0], navy[1], navy[1], navy[2], navy[3]], (x, y) => y / 78, { soft: 0.5 }));
  stars(p, 60, [navy[5], white, navy[4]], 5, (x, y) => y < 56);
  // The moon, and the two bars of cloud across it.
  p.oval(172, 34, 31, 31, navy[3]).oval(172, 34, 27, 27, white).oval(165, 26, 5, 4, rice[1]).oval(184, 42, 7, 5, rice[1]).oval(178, 21, 3, 2, rice[1]);
  for (const [x, y, n] of [[196, 46, 66], [212, 50, 40], [28, 22, 50], [46, 26, 44], [236, 16, 34]]) p.rect(x - n / 2, y, n, 3, navy[3]).rect(x - n / 2 + 4, y, n - 14, 1, navy[4]);

  // A rice ball for an island, with a small light at its foot.
  part(p, (l) => l.blob([[4, 70], [10, 52], [22, 36], [29, 34], [36, 38], [48, 54], [54, 70], [29, 74]], rice[0]).each((c, x, y) => (x > 33 + (y - 34) * 0.35 ? rice[1] : c)).poly([[19, 58], [41, 58], [43, 76], [17, 76]], nori[1]).rect(21, 60, 2, 14, nori[3]), ink);
  for (const [x, y] of [[25, 42], [18, 52], [31, 47], [12, 62], [24, 53]]) p.line([[x, y], [x + 1, y]], rice[2]);
  p.rect(0, 70, w, h, navy[3]);
  waves(p, 74, 5, 17, 3, [navy[0], navy[1], navy[1], navy[2], navy[3], navy[4], navy[5]]);

  waves(p, 80, 7, 23, 12, [navy[0], navy[0], navy[1], navy[1], navy[2], navy[4], navy[5]]);

  // The boat: chopsticks for a mast, and a sheet of seaweed for a sail.
  part(p, (l) => l.rect(140, 6, 2, 60, red[4]).rect(141, 6, 1, 60, red[3]).line([[118, 11], [166, 11]], red[4], 2), ink);
  part(p, (l) => l.poly([[120, 13], [164, 13], [168, 40], [161, 43], [146, 41], [130, 43], [116, 40]], nori[1]).each((c, x, y) => ((x - 120) % 11 < 1 ? nori[2] : y > 36 + 3 * sin(x / 8) ? nori[0] : (x * 7 + y * 13) % 29 === 0 ? nori[3] : c)).line([[121, 14], [118, 38]], nori[3]), ink);
  p.line([[118, 41], [92, 66]], wood[5]).line([[167, 41], [200, 66]], wood[5]);
  // Two rows of supper, the back one first.
  part(p, (l) => l.blob([[60, 64], [68, 44], [76, 58], [84, 42], [90, 60], [98, 48], [102, 68], [62, 70]], green[3]).line([[69, 50], [72, 66]], green[5]).line([[84, 48], [82, 66]], green[5]).line([[97, 54], [94, 66]], green[5]), ink);
  nigiri(p, 98, 66, 'egg'); nigiri(p, 146, 66, 'prawn'); roll(p, 193, 67, green);
  nigiri(p, 62, 80, 'salmon'); nigiri(p, 99, 80, 'tuna'); roe(p, 147, 80); roe(p, 172, 80); roll(p, 196, 80, red); 
  // The hull, planks and rail.
  const hull = part(p, (l) => l.blob([[34, 58], [41, 56], [50, 72], [70, 79], [130, 82], [190, 80], [212, 74], [226, 56], [232, 57], [228, 78], [212, 100], [190, 106], [76, 106], [54, 100], [42, 82]], wood[4]), ink);
  hull.each((c, x, y) => { const k = y - (x < 70 ? 79 - (70 - x) * 0.34 : x > 190 ? 80 - (x - 190) * 0.3 : 81); return c === ink ? c : k < 2 ? wood[6] : k < 5 ? wood[5] : k < 6 ? wood[2] : k > 14 ? wood[3] : c; });
  p.put(hull);
  for (const x of [66, 96, 128, 160, 194]) p.rect(x, 87, 2, 12, wood[3]).dot(x, 89, wood[1]);
  part(p, (l) => l.oval(217, 80, 4, 4, white).oval(217, 80, 2, 2, red[4]), ink);

  // The nearest waves, a slice that went overboard, and a fish who knows somebody on the plate.
  roll(p, 246, 98, orange);
  waves(p, 98, 8, 29, 20, navy);
  part(p, (l) => {
    l.blob([[2, 116], [4, 100], [12, 88], [24, 82], [35, 83], [41, 87], [40, 91], [36, 96], [31, 103], [28, 116]], navy[5]);
    l.each((c, x, y) => (y > 103 - (x - 12) * 0.42 + 3 * sin(x / 5) ? (x > 32 - (y - 96) * 0.3 ? rice[1] : rice[0]) : y > 100 - (x - 12) * 0.42 + 3 * sin(x / 5) ? navy[6] : c));
    l.poly([[13, 88], [6, 82], [18, 84]], navy[4]);
  }, ink);
  p.curve([[23, 84], [20, 91], [24, 98]], navy[3]).line([[41, 89], [37, 91], [34, 91]], ink).oval(31, 87, 2, 2, white).rect(31, 87, 2, 2, ink).line([[28, 84], [32, 83]], ink);
  for (const [x, y] of [[12, 92], [16, 89], [9, 98], [15, 95], [6, 104]]) p.rect(x, y, 2, 1, navy[3]);
  part(p, (l) => l.poly([[13, 99], [20, 101], [14, 108], [10, 106]], navy[4]).line([[13, 101], [12, 105]], navy[6]), ink);
  waves(p, 108, 6, 21, 5, navy);
  return p;
};
