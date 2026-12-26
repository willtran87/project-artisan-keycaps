// Our own: a swordsman without a master on a bridge in the rain, and a dog in the same position.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { glints, hills, part } from '../bits.mjs';

export const shows = 'A lone swordsman under a red umbrella crossing a bridge in the rain, and a stray dog in his straw hat.';

const night = ['#0b0a16', '#131022', '#1c172e', '#28203a', '#372b47'], red = ['#3a0413', '#6b0718', '#9c0a1c', '#d2001b', '#ec3a3e'], cream = '#e6d8b8', tan = shades('#a88d6f'), ink = '#07060e', skin = '#d9a67c', skin2 = '#a9714f', warm = '#ffd58a', amber = '#e79a3f', cloth = ['#241e33', '#3c3450', '#56496a', '#75658a'];

const deck = (x) => Math.round(94 - 11 * Math.sin((x / 236) * Math.PI));

export default (w, h) => {
  const p = new Pic(w, h, bands([night[0], night[0], night[1], night[2], night[3], night[3]], (x, y) => y / 92, { soft: 0.6 }));
  hills(p, 50, 13, 60, night[2], 7);
  // Bamboo in the mist behind the bridge.
  for (let i = 0; i < 26; i++) { const x = 3 + i * 7.3 + hash(i, 1, 6, 6) * 4, lean = (hash(i, 2, 6, 6) - 0.5) * 12, near = i % 3 === 0, c = near ? night[4] : night[3], top = 4 + hash(i, 3, 6, 6) * 22; p.line([[x, 100], [x + lean, top]], c, near ? 3 : 2); for (let y = top + 8; y < 96; y += 13) { const u = x + lean * (100 - y) / (100 - top); p.rect(Math.round(u) - 1, Math.round(y), 3, 1, night[1]); if (y < 58 && near) p.line([[u, y], [u + 7, y - 2], [u + 11, y + 2]], c).line([[u, y], [u - 6, y + 1], [u - 9, y + 5]], c); } }

  // The river, with the light of the inn in it.
  p.rect(0, 100, w, 15, bands([night[2], night[1], night[0]], (x, y) => (y - 100) / 15, { soft: 0.6 }));
  glints(p, 102, 114, [night[4], night[3], night[4]], 4, { n: 46 });
  for (const [x, y, n] of [[172, 102, 14], [176, 104, 12], [170, 106, 16], [178, 108, 9], [173, 110, 12], [179, 112, 8]]) p.rect(x, y, n, 1, y % 2 ? amber : red[2]);

  // The inn at the far end.
  part(p, (l) => l.poly([[196, 116], [200, 97], [262, 97], [262, 116]], night[2]).line([[200, 97], [262, 97]], night[4]), ink);
  for (const [x, y, n] of [[204, 102, 12], [220, 101, 9], [234, 103, 14], [252, 101, 9], [201, 109, 15], [221, 108, 11], [238, 110, 16]]) p.rect(x, y, n, 1, night[4]).rect(x + n, y + 1, 1, 4, night[1]);
  part(p, (l) => { l.rect(200, 52, 62, 44, '#3a2430'); l.rect(204, 60, 24, 36, warm).rect(204, 60, 24, 4, amber).rect(232, 64, 30, 20, warm).rect(232, 80, 30, 4, amber); for (const x of [239, 246, 253]) l.rect(x, 64, 1, 20, '#3a2430'); l.rect(232, 73, 30, 1, '#3a2430').rect(228, 56, 4, 40, tan[1]).rect(200, 56, 4, 40, tan[1]).rect(232, 86, 30, 2, tan[2]); }, ink);
  part(p, (l) => { for (const x of [204, 210, 216, 222]) l.rect(x, 58, 5, 17, (u, v) => (u === x + 4 ? red[1] : red[2])); l.rect(202, 57, 28, 2, tan[3]); }, ink);
  for (const x of [206, 218]) p.line([[x, 64], [x + 1, 64]], cream).line([[x, 67], [x + 2, 67]], cream);
  part(p, (l) => l.poly([[186, 56], [196, 46], [206, 34], [262, 30], [262, 56]], (x, y) => (y > 53 ? tan[1] : (x + y) % 6 === 0 ? night[4] : night[2])).line([[186, 55], [196, 45], [206, 33], [262, 29]], tan[2]), ink);
  part(p, (l) => l.oval(192, 66, 5, 7, (x, y) => (x > 194 ? red[3] : red[4])).rect(190, 58, 5, 1, ink).rect(190, 74, 5, 1, ink), ink);
  p.rect(191, 63, 2, 7, warm).rect(192, 57, 1, 2, ink);

  // The bridge: the rail on the far side, the planks, the beam and its legs.
  for (const x of [30, 82, 134, 186]) part(p, (l) => l.rect(x, deck(x) + 6, 6, 30, (u) => (u > x + 3 ? red[0] : red[1])), ink);
  const xs = Array.from({ length: 54 }, (_, i) => i * 4 - 4);
  part(p, (l) => { l.line(xs.map((x) => [x, deck(x) - 15]), red[2], 3).line(xs.map((x) => [x, deck(x) - 7]), red[1], 2); for (let x = 5; x < 208; x += 26) l.rect(x, deck(x) - 18, 4, 20, (u) => (u > x + 2 ? red[1] : red[2])).rect(x, deck(x) - 21, 4, 3, tan[3]).dot(x + 1, deck(x) - 22, tan[3]); }, ink);
  p.line(xs.map((x) => [x, deck(x) - 16]), red[3]);
  part(p, (l) => { for (let x = 0; x < 210; x++) l.rect(x, deck(x) + 1, 1, 9, (u, v) => (v === deck(x) + 1 ? tan[4] : v < deck(x) + 4 ? (x % 7 ? tan[2] : tan[1]) : v > deck(x) + 7 ? red[1] : red[2])); }, ink);

  part(p, (l) => l.rect(204, deck(206) - 21, 6, 32, (u) => (u > 207 ? red[1] : red[2])).rect(203, deck(206) - 24, 8, 4, tan[3]).rect(205, deck(206) - 26, 4, 2, tan[4]), ink);

  // The swordsman. His feet, robe, arm, and head, and then the umbrella over it all.
  const X = 88, Y = deck(X) + 2, at = (...q) => q.map(([a, b]) => [X + a, Y + b]);
  part(p, (l) => l.rect(X - 9, Y - 4, 8, 3, skin2).rect(X - 10, Y - 1, 10, 2, tan[4]).rect(X + 5, Y - 4, 7, 3, skin).rect(X + 5, Y - 1, 10, 2, tan[4]), ink);
  part(p, (l) => l.poly(at([-8, -26], [7, -26], [9, -14], [13, -4], [2, -3], [0, -12], [-2, -4], [-13, -5], [-11, -16]), (x, y) => cloth[x < X - 5 ? 2 : (x - X) % 5 === 0 ? 0 : 1]), ink);
  part(p, (l) => l.line(at([-27, -17], [4, -26]), cloth[3], 3).line(at([-25, -11], [4, -23]), cloth[2], 3).rect(X - 28, Y - 18, 3, 3, cream).rect(X - 26, Y - 12, 3, 3, cream), ink);
  part(p, (l) => l.poly(at([-8, -43], [6, -44], [9, -36], [7, -25], [-9, -25], [-11, -35]), (x, y) => (x < X - 5 ? tan[4] : x > X + 4 ? tan[2] : tan[3])).rect(X - 9, Y - 28, 17, 4, red[1]), ink);
  part(p, (l) => l.line(at([6, -26], [14, -30]), cream, 3), ink);
  p.line(at([1, -43], [4, -36], [2, -29]), tan[1]).line(at([5, -43], [4, -37]), cream);
  part(p, (l) => l.blob(at([-5, -58], [3, -60], [7, -56], [8, -52], [6, -46], [0, -44], [-5, -48]), (x, y) => (y > Y - 49 ? skin2 : skin)), ink);
  part(p, (l) => l.blob(at([-7, -60], [-1, -63], [6, -60], [3, -57], [-1, -55], [-3, -48], [-8, -48], [-9, -55]), '#2c2233').line(at([-7, -58], [-14, -58], [-17, -52]), '#2c2233', [4, 3, 1]), ink);
  p.line(at([4, -54], [6, -54]), ink).dot(X + 5, Y - 53, ink).line(at([3, -48], [6, -48]), skin2);
  p.line(at([12, -30], [6, -74]), tan[1]).line(at([11, -30], [5, -74]), tan[4]);
  part(p, (l) => l.line(at([-7, -40], [0, -31], [11, -35]), tan[3], [7, 7, 4]).oval(X + 12, Y - 36, 2, 2, skin), ink);
  part(p, (l) => l.poly(at([5, -78], [13, -76], [28, -67], [36, -57], [28, -59], [20, -56], [12, -59], [4, -56], [-4, -59], [-12, -56], [-19, -59], [-27, -56], [-18, -68], [-4, -76]), (x, y) => { const k = (x - X - 5) / (y - Y + 80); return red[k > 0.9 ? 2 : 3]; }).rect(X + 3, Y - 81, 4, 4, tan[3]), ink);
  for (const [x, y] of [[-19, -60], [-12, -57], [-4, -60], [4, -57], [12, -60], [20, -57], [28, -60]]) p.line(at([5, -77], [x, y]), red[x > 6 ? 1 : 2]);
  p.line(at([-1, -76], [-14, -69], [-22, -61]), red[4]).line(at([-14, -65], [-9, -63], [-1, -66], [5, -64], [13, -66], [21, -62], [27, -64]), cream);

  // The dog.
  const D = 42, E = deck(D) + 2, to = (...q) => q.map(([a, b]) => [D + a, E + b]);
  part(p, (l) => { for (const q of [[[-9, -9], [-12, -4], [-10, 0]], [[7, -9], [9, -4], [7, 0]]]) l.line(to(...q), tan[2], 3); }, ink);
  part(p, (l) => l.curve(to([-11, -14], [-16, -19], [-13, -23], [-9, -21]), tan[5], [4, 4, 3]), ink);
  part(p, (l) => { l.blob(to([-13, -13], [-8, -17], [4, -16], [10, -20], [12, -12], [8, -7], [-6, -7], [-12, -8]), (x, y) => (y > E - 10 ? cream : tan[4])); for (const q of [[[-10, -9], [-7, -4], [-8, 0]], [[9, -9], [12, -5], [14, -1]]]) l.line(to(...q), tan[4], 3); }, ink);
  part(p, (l) => l.blob(to([7, -22], [11, -26], [16, -24], [23, -19], [22, -16], [15, -15], [9, -16]), (x, y) => (y > E - 18 ? cream : tan[4])), ink);
  p.rect(D + 22, E - 20, 2, 2, ink).dot(D + 15, E - 21, ink).dot(D + 15, E - 20, ink);
  part(p, (l) => l.poly(to([1, -23], [11, -33], [13, -33], [24, -25], [12, -23]), (x, y) => ((x + y) % 4 === 0 ? tan[3] : x > D + 15 ? tan[4] : cream)), ink);

  // Rain, the near drops brighter, and rings where it lands on the river.
  for (let i = 0; i < 120; i++) { const x = Math.floor(hash(i, 8, 6, 6) * 280), y = Math.floor(hash(i, 9, 6, 6) * 108) - 4, near = i % 5 === 0, n = near ? 7 : 4; if ((x > 202 && y > 52 && y < 97) || (x > 90 && x < 100 && y > 26 && y < 44)) continue; p.line([[x, y], [x - n * 0.4, y + n]], near ? tan[4] : '#4d4160'); }
  for (const [x, y] of [[16, 107], [60, 110], [112, 106], [150, 111], [170, 104]]) p.ring(x, y, 5, 1.4, night[4]);
  return p;
};
