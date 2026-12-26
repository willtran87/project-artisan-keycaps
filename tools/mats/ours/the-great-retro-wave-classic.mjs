// Our own: a day at the seaside in about 1974, with the sea in stripes.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Striped bathing huts, surfboards in the sand, a surfer on a striped sea, and a gull with an ice cream.';

const sky = '#a9d6e8', light = '#cfe9f2', navy = '#03506f', blue = '#067093', mid = '#3f9bb8', red = '#c74b54', dusk = '#8f2f42', white = '#ffffff', ink = '#06283a', sand = shades('#e9cfa6'), cream = '#f7ead2', pink = '#eb9a92', gold = '#eab54e';

export default (w, h) => {
  const p = new Pic(w, h, bands([sky, sky, light, light], (x, y) => y / 44, { soft: 0.5 }));
  // Three flat clouds.
  for (const [x, y, k] of [[96, 14, 1], [168, 24, 0.7], [226, 10, 0.9]]) for (const [a, b, n] of [[0, 0, 40], [6, -3, 26], [14, -6, 12], [-8, 3, 44]]) p.rect(Math.round(x + a * k), y + b, Math.round(n * k), 3, white);

  // The sea: every swell is a stripe, all of them bending the same way.
  const bend = (x) => 9 * Math.exp(-(((x - 148) / 30) ** 2)) - 3 * Math.sin(x / 26), stripes = [[40, mid], [45, white], [48, blue], [54, pink], [57, red], [62, white], [65, blue], [73, navy]];
  for (const [y, c] of stripes) for (let x = 0; x < w; x++) p.rect(x, Math.round(y - bend(x) * Math.max(0.12, 1 - (y - 40) / 42)), 1, h, c);
  for (let i = 0; i < 26; i++) { const x = Math.round(80 + hash(i, 1, 3, 3) * 180); p.rect(x, 77 + (i % 4) * 3, 5 + (i % 3) * 4, 1, i % 3 ? blue : mid); }

  // The surfer, going down the front of the big one.
  p.blob([[122, 44], [136, 46], [160, 35], [172, 34], [184, 40], [166, 44], [146, 48], [128, 49]], white);
  part(p, (l) => l.poly([[124, 42], [133, 46], [157, 36], [164, 30], [150, 34]], cream).line([[130, 43], [160, 33]], red), ink);
  part(p, (l) => {
    l.line([[141, 35], [139, 29], [145, 24]], '#a3603f', 3).line([[152, 32], [152, 26], [146, 24]], '#a3603f', 3).line([[143, 25], [149, 25]], red, 5);
    l.line([[146, 24], [144, 15]], '#b9744c', 5).line([[144, 16], [135, 14], [130, 17]], '#b9744c', 2).line([[146, 16], [154, 14], [159, 9]], '#a3603f', 2).oval(143, 9, 3, 3, '#b9744c').rect(140, 6, 7, 3, ink).rect(145, 8, 3, 4, ink);
  }, ink);
  p.rect(141, 10, 1, 2, ink).rect(143, 13, 2, 1, '#a3603f');
  for (const [x, y, n] of [[168, 30, 2], [174, 27, 2], [180, 33, 2], [171, 23, 1], [186, 36, 1], [178, 24, 1]]) p.rect(x, y, n, n, white);

  // The last of the water, and the beach.
  const shore = (x) => 88 + 3 * Math.sin(x / 21) + 2 * Math.sin(x / 9.3 + 1);
  for (let x = 0; x < w; x++) { const y = Math.round(shore(x)); p.rect(x, y - 3, 1, 3, white).rect(x, y, 1, 2, light).rect(x, y + 2, 1, h, (u, v) => (v < y + 5 ? sand[2] : v < 106 + 2 * Math.sin(u / 15) ? sand[4] : sand[3])); }
  for (let i = 0; i < 30; i++) { const x = Math.round(hash(i, 2, 3, 3) * w), y = 97 + Math.round(hash(i, 3, 3, 3) * 15); p.line([[x, y], [x + 2, y - 1], [x + 4, y]], y < 105 ? sand[3] : sand[2]); }

  // The huts, each in its own stripes.
  const hut = (x, y, c, dark, door) => {
    p.poly([[x + 2, y], [x + 34, y], [x + 42, y + 4], [x + 6, y + 4]], sand[2]);
    part(p, (l) => {
      l.rect(x, y - 40, 28, 40, white); for (let i = 0; i < 4; i++) l.rect(x + i * 8, y - 40, 4, 40, c);
      l.poly([[x, y - 40], [x + 14, y - 54], [x + 28, y - 40]], white).poly([[x + 6, y - 42], [x + 14, y - 50], [x + 22, y - 42]], c);
      l.rect(x + 25, y - 40, 3, 40, (u, v) => (l.get(u, v) === white ? '#c9dbe2' : dark));
      l.rect(x + 8, y - 28, 12, 28, ink).rect(x + 9, y - 27, 10, 27, door).rect(x + 11, y - 24, 6, 7, ink).rect(x + 12, y - 23, 4, 5, light).dot(x + 17, y - 12, white).rect(x - 1, y - 3, 30, 3, '#c9dbe2').rect(x + 9, y - 3, 10, 3, door);
    }, ink);
    part(p, (l) => l.line([[x - 4, y - 38], [x + 14, y - 56]], c, 3).line([[x + 14, y - 56], [x + 32, y - 38]], dark, 3), ink);
    part(p, (l) => l.oval(x + 14, y - 45, 2, 2, white), ink);
  };
  hut(4, 94, red, dusk, blue); hut(39, 96, mid, blue, red); hut(74, 98, gold, '#b97f32', navy);
  // Bunting from roof to roof.
  for (const [a, b] of [[[18, 36], [53, 38]], [[53, 38], [88, 40]]]) { const rope = Array.from({ length: 36 }, (_, i) => [a[0] + i, Math.round(a[1] + (i / 35) * 2 + 7 * Math.sin((Math.PI * i) / 35))]); p.line(rope, ink); for (let i = 7; i < 30; i += 5) { const [x, y] = rope[i], c = [red, cream, gold][(i + a[0]) % 3]; p.rect(x - 1, y + 1, 3, 2, c).dot(x, y + 3, c); } }

  // Surfboards, stuck in the sand on the right.
  const board = (x, y, n, c, stripe, lean) => part(p, (l) => { l.blob([[x, y], [x - 5 + lean * 0.3, y - n * 0.3], [x - 5 + lean * 0.7, y - n * 0.7], [x + lean, y - n], [x + 5 + lean * 0.7, y - n * 0.7], [x + 5 + lean * 0.3, y - n * 0.3]], c); const at = (v) => x + ((y - v) / n) * lean; l.each((o, u, v) => { const d = u - at(v); return stripe.length > 1 && v > y - n * 0.62 && v < y - n * 0.34 ? stripe[Math.floor((v - y + n * 0.62) / (n * 0.094))] ?? o : Math.abs(d) < 0.8 ? stripe[0] : d > 3 ? '#d8c9ac' : o; }); }, ink);
  p.poly([[186, 103], [196, 103], [226, 106], [204, 107]], sand[2]);
  board(188, 104, 56, cream, [red], -4); board(202, 105, 60, white, [navy, blue, mid], 1); board(216, 104, 54, pink, [dusk], 6);

  // A cool box, and the gull that has got hold of somebody's ice cream.
  p.poly([[226, 110], [258, 110], [264, 114], [234, 114]], sand[2]);
  part(p, (l) => l.rect(227, 95, 31, 17, blue).rect(227, 101, 31, 4, white).rect(254, 95, 4, 17, (x, y) => (y > 100 && y < 105 ? '#c9dbe2' : navy)).rect(225, 91, 35, 4, white).rect(255, 91, 5, 4, '#c9dbe2').rect(240, 94, 5, 4, red), ink);
  part(p, (l) => {
    l.line([[240, 92], [240, 87]], gold).line([[244, 92], [244, 87]], gold);
    l.blob([[233, 78], [238, 74], [246, 76], [254, 81], [246, 87], [238, 87]], white).oval(234, 72, 4, 4, white).line([[234, 74], [236, 80]], white, 6).poly([[240, 78], [247, 77], [258, 81], [246, 84]], '#9db7c4').poly([[252, 79], [260, 81], [252, 83]], ink).poly([[230, 71], [225, 73], [230, 75]], gold);
  }, ink);
  p.rect(232, 71, 2, 2, ink);
  part(p, (l) => l.poly([[221, 74], [228, 74], [224, 84]], '#c98b4a').oval(224, 71, 4, 3, pink).oval(223, 69, 2, 1, cream), ink);

  // On the sand: a towel, a radio and a bucket.
  p.poly([[106, 110], [170, 110], [176, 114], [112, 114]], sand[2]);
  part(p, (l) => { l.poly([[116, 101], [160, 101], [170, 112], [120, 112]], cream); l.each((c, x, y) => { const k = Math.floor((x - 116 - (y - 101) * 0.6) / 6); return k === 1 || k === 6 ? red : k === 3 ? blue : c; }); }, ink);
  part(p, (l) => l.rect(134, 95, 21, 11, red).rect(134, 95, 21, 1, pink).rect(136, 97, 8, 7, cream).rect(146, 97, 7, 3, light).rect(146, 102, 2, 2, gold).rect(150, 102, 2, 2, gold).line([[135, 94], [138, 91], [151, 91], [154, 94]], dusk).line([[152, 91], [160, 82]], '#9db7c4'), ink);
  for (const [x, y] of [[138, 99], [138, 101], [140, 99], [140, 101], [142, 99], [142, 101]]) p.dot(x, y, dusk);
  part(p, (l) => l.poly([[104, 101], [115, 101], [113, 111], [106, 111]], gold).rect(104, 101, 11, 2, '#f6d58d').rect(112, 103, 2, 8, '#b97f32'), ink); p.curve([[104, 101], [109, 95], [115, 101]], ink);
  return p;
};
