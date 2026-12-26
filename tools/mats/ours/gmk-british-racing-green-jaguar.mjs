// Our own: a pre-war racer of no known make, stopped in a lane for tea.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { cloud, hills, part } from '../bits.mjs';

export const shows = 'An old green racing car stopped by a stone wall, its driver having tea while three sheep look on.';

const ink = '#16241a', green = shades('#3f6b3a'), olive = shades('#8f9a55'), sky = '#b9c9d9', cream = '#e6e2d3', white = '#f7f4e8', stone = shades('#8b8890'), road = shades('#6d6a72'), tan = shades('#a9794a'), skin = '#e3b48e', brass = '#d9b25c', bark = shades('#7d6a50'), far = '#93ad9d';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#a3b8cd', sky, '#cbd6dc', cream, '#f1e6cc'], (x, y) => y / 54, { soft: 0.6 }));
  cloud(p, 58, 24, 62, [white, cream, '#cfd6d8'], null, 3);
  cloud(p, 138, 19, 34, [white, cream, '#cfd6d8'], null, 8);
  // Fields, hill behind hill, each with its hedges.
  hills(p, 44, 9, 52, '#a9bdb4', 3);
  hills(p, 52, 9, 44, far, 6);
  for (const [x, y] of [[8, 44], [14, 45], [92, 52], [99, 51], [106, 52], [166, 50], [172, 49]]) p.oval(x, y, 4, 3, '#7c9a86');
  hills(p, 63, 8, 58, (x, y, top) => (y === top ? olive[6] : (x + y * 2) % 46 < 23 ? olive[5] : '#bcc07e'), 11);
  for (const pts of [[[0, 74], [40, 64], [80, 60]], [[70, 78], [100, 66], [150, 62]], [[160, 80], [186, 66], [214, 62]]]) for (const [x, y] of smooth(pts)) p.oval(x, y, 2, 1.4, hash(Math.round(x), 1, 1, 1) > 0.5 ? green[4] : green[3]);
  hills(p, 80, 4, 70, (x, y, top) => (y === top ? olive[6] : olive[4]), 2);

  // Three sheep, who have been looking at the car for some time.
  for (const [x, y] of [[158, 68], [220, 70], [252, 68]]) part(p, (l) => { for (const [a, b, r] of [[0, 0, 7], [6, 1, 6], [11, 2, 6], [4, -4, 5], [9, -3, 5]]) l.oval(x + a, y + b, r, r - 1, white); l.each((c, i, j) => (j > y + 1 ? '#cfcabb' : c)); l.blob([[x - 11, y - 4], [x - 5, y - 6], [x - 3, y], [x - 6, y + 5], [x - 10, y + 5], [x - 12, y + 1]], stone[1]).line([[x - 5, y - 5], [x - 1, y - 4]], stone[1], 2).dot(x - 9, y - 1, white).dot(x - 6, y - 1, white).rect(x - 8, y - 8, 5, 2, white); }, ink);

  // The wall: rows of stones, and a row on edge along the top.
  part(p, (l) => {
    l.rect(136, 74, 130, 23, stone[2]);
    for (let r = 0; r < 4; r++) for (let x = 136 - (r % 2) * 4, i = 0; x < w; i++) { const n = 6 + Math.floor(hash(i, r, 3, 3) * 6), c = stone[3 + Math.floor(hash(i, r, 5, 3) * 3)]; l.rect(Math.max(137, x), 79 + r * 5, x + n - 1 - Math.max(137, x), 4, c).rect(Math.max(137, x), 79 + r * 5, x + n - 1 - Math.max(137, x), 1, mix(c, white, 0.3)); x += n; }
    for (let x = 137, i = 0; x < w; x += 5, i++) l.rect(x, 73 - (i % 3 === 1 ? 1 : 0), 4, 5, stone[4 + (i % 2)]).rect(x, 73 - (i % 3 === 1 ? 1 : 0), 4, 1, white);
  }, ink);
  for (const [x, y] of [[141, 80], [206, 92], [216, 81], [170, 90]]) p.oval(x, y, 2, 1, olive[3]);

  // Verge and lane.
  p.rect(0, 94, w, 8, (x, y) => (y === 94 ? olive[5] : olive[3])).rect(0, 102, w, 13, bands([road[4], road[4], road[3]], (x, y) => (y - 102) / 13, { soft: 0.5 })).rect(0, 102, w, 1, road[5]);
  for (let i = 0; i < 74; i++) { const x = Math.floor(hash(i, 1, 7, 2) * w), y = 95 + Math.floor(hash(i, 2, 7, 2) * 8); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1]], i % 3 ? olive[2] : olive[6]); }

  // The oak that gives the shade.
  part(p, (l) => l.poly(smooth([[222, 100], [227, 88], [226, 62], [214, 44], [222, 42], [231, 54], [240, 38], [248, 40], [239, 62], [240, 88], [248, 100]], true), bark[2]).line([[229, 58], [229, 94]], bark[4], 2).line([[236, 60], [236, 92]], road[1]), ink);
  part(p, (l) => { for (const [x, y, r] of [[200, 20, 17], [218, 8, 20], [242, 6, 20], [258, 20, 18], [230, 26, 20], [212, 32, 14], [250, 36, 14]]) l.oval(x, y, r, r * 0.82, green[2]); for (const [x, y, r] of [[196, 15, 13], [215, 3, 15], [240, 1, 14], [226, 20, 14], [254, 14, 11], [208, 28, 9]]) l.oval(x, y, r, r * 0.7, green[3]); for (const [x, y, r] of [[193, 11, 7], [212, 0, 8], [221, 16, 7], [250, 10, 6], [237, 0, 7]]) l.oval(x, y, r, r * 0.6, green[5]); }, ink);

  // The car. Its shadow, the far wheels, then body, bonnet, tail and near wheels.
  p.oval(80, 107, 72, 3, road[1]);
  part(p, (l) => l.line([[28, 74], [40, 96]], stone[2], 3).rect(36, 92, 90, 5, road[1]), ink);
  part(p, (l) => {
    l.blob([[36, 70], [44, 66], [84, 65], [104, 66], [128, 68], [144, 74], [154, 82], [146, 90], [120, 94], [44, 94], [36, 88]], green[4]);
    l.each((c, x, y) => (y > 88 ? green[1] : y > 80 ? green[2] : y < 70 ? green[5] : c));
  }, ink);
  part(p, (l) => l.rect(33, 67, 5, 26, brass).rect(33, 67, 2, 26, white).rect(31, 65, 6, 3, brass), ink);
  // Louvres, straps, the seam of the tail and a plain white disc.
  for (let x = 46; x < 84; x += 4) p.line([[x, 73], [x + 1, 80]], green[1]).line([[x + 1, 73], [x + 2, 80]], green[5]);
  for (const x of [43, 86]) p.rect(x, 66, 3, 27, tan[3]).rect(x, 66, 1, 27, tan[5]).rect(x, 78, 3, 3, brass);
  p.curve([[104, 67], [130, 72], [153, 82]], green[6]).line([[94, 67], [94, 92]], green[1]).line([[112, 68], [112, 92]], green[1]);
  p.oval(103, 80, 8, 8, green[1]).oval(103, 80, 7, 7, white).stamp(97, 76, `
    .....g.......
    ...ggggg.....
    g...ggg..gg..
    gg.ggggggg.g.
    .ggggggggg.g.
    ..ggggggggg..
    ...ggggg.....
    ...ggggg.....`, { g: green[2] });
  // The outside pipe.
  part(p, (l) => { for (const x of [52, 60, 68, 76]) l.curve([[x, 82], [x + 1, 87], [x + 5, 89]], stone[5], 2); l.line([[56, 90], [146, 92]], stone[4], 3).line([[56, 89], [146, 91]], white, 1); }, ink);
  // Cockpit: seat back, wheel and two small screens.
  part(p, (l) => l.blob([[102, 67], [102, 60], [106, 57], [111, 60], [114, 68]], tan[3]).line([[104, 60], [107, 59]], tan[5]), ink);
  p.line([[92, 65], [98, 56]], ink, 2).ring(97, 59, 2, 5, ink, -0.5);
  part(p, (l) => l.poly([[86, 66], [87, 56], [90, 56], [90, 66]], sky).line([[87, 58], [87, 64]], white), ink);
  for (const x of [46, 126]) {
    p.oval(x, 89, 14, 13, ink);
    part(p, (l) => { l.oval(x, 93, 14, 14, road[1]).ring(x, 93, 13, 13, road[3]).oval(x, 93, 10, 10, green[1]).ring(x, 93, 10, 10, stone[5]); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 8 + 0.2; l.line([[x - 9 * Math.cos(a), 93 - 9 * Math.sin(a)], [x + 9 * Math.cos(a), 93 + 9 * Math.sin(a)]], stone[4]); } l.oval(x, 93, 3, 3, stone[5]).rect(x - 3, 92, 7, 2, white); }, ink);
    part(p, (l) => l.curve([[x - 17, 88], [x - 12, 79], [x, 75], [x + 12, 79], [x + 17, 87]], green[4], 3).curve([[x - 16, 86], [x - 11, 78], [x, 74], [x + 10, 77]], green[6], 1), ink);
  }
  part(p, (l) => l.oval(26, 72, 6, 6, brass).oval(24, 72, 4, 6, white).line([[22, 69], [22, 75]], sky).rect(28, 77, 3, 5, stone[3]), ink);

  // The driver, on the picnic hamper, cup in hand. The flask stands by.
  p.oval(192, 106, 26, 2, road[1]);
  part(p, (l) => l.rect(184, 91, 24, 14, tan[4]).rect(184, 91, 24, 2, tan[5]).rect(184, 97, 24, 1, tan[2]).rect(194, 94, 4, 4, brass), ink);
  part(p, (l) => l.line([[196, 89], [183, 90], [180, 103]], stone[2], [7, 6, 5]).line([[179, 104], [173, 104]], tan[1], 4), ink);
  part(p, (l) => l.blob([[191, 70], [200, 69], [205, 78], [205, 91], [191, 91], [190, 80]], cream).each((c, x) => (x > 200 ? '#c4bda9' : c)).line([[195, 74], [189, 83], [180, 80]], white, 5).oval(179, 79, 2, 2, skin), ink);
  part(p, (l) => l.oval(194, 61, 6, 7, skin).rect(187, 62, 2, 2, skin).poly([[187, 58], [189, 53], [196, 51], [202, 55], [203, 65], [199, 69], [198, 60]], tan[2]).rect(187, 55, 8, 3, brass).rect(188, 55, 3, 3, sky).rect(192, 55, 2, 3, sky).rect(190, 61, 1, 2, ink).rect(188, 66, 3, 1, tan[3]), ink);
  part(p, (l) => l.poly([[190, 69], [201, 68], [203, 72], [192, 73]], '#b5493c').line([[201, 70], [210, 74], [212, 81]], '#b5493c', 3), ink);
  part(p, (l) => l.rect(172, 75, 6, 5, white).rect(170, 76, 2, 3, white), ink);
  p.curve([[174, 72], [173, 69], [175, 66], [174, 63]], white);
  part(p, (l) => l.rect(216, 92, 6, 13, green[3]).rect(216, 92, 2, 13, green[5]).rect(216, 88, 6, 4, stone[5]), ink);
  return p;
};
