// After Claude Monet's Woman with a Parasol, Madame Monet and Her Son.
import { Pic, hash, shades } from './kit.mjs';

/** A little picture for `stamp`, its rows typed one after another. */
const rows = (art) => art.split(' ').join('\n');

const blue = shades('#5b93d8'), cloud = shades('#f3ead6'), haze = shades('#b9bfdd'), leaf = shades('#3f9a4c'), jade = shades('#1f9a80'), dress = shades('#bccbe6'), skin = shades('#d79a72'), wood = shades('#a8553a');
const line = '#1b2552', white = '#fffaf0', hat = '#54689c', hair = '#3a2838', glow = '#e9dc98', scarf = '#2f5fb0';

/** One stroke of the brush: thick in the middle, thin at both ends. */
const stroke = (l, x, y, long, tall, c, rise = 0, bow = 0) => l.curve([[x, y], [x + long * 0.3, y - rise * 0.3 - bow], [x + long * 0.7, y - rise * 0.7 - bow], [x + long, y - rise]], c, [1, tall, tall, 1]);

/** Go over a plan of flat patches in short overlapping strokes, so that every edge in it is torn. They sweep up on the left and lie flat on the right. */
function brush(p, plan) {
  for (let j = 0, y = -1; y < p.h + 3; y += 3, j++) for (let i = 0, x = -10 + ((j * 5) % 9); x < p.w + 4; x += 9, i++) {
    const u = x + 5 + Math.round((hash(i, j, 0, 3) - 0.5) * 4), v = y + Math.round((hash(i, j, 1, 3) - 0.5) * 2), c = plan.get(Math.max(0, Math.min(p.w - 1, u)), Math.max(0, Math.min(p.h - 1, v)));
    stroke(p, u - 7, v + (u < 70 ? 2 : 1), 14, 4, c, u < 70 ? 4 : 1, 0.6);
  }
  // Crumbs of one or two dots go to their neighbours.
  for (let k = 0; k < 2; k++) { const was = p.layer().put(p); p.each((c, x, y) => { const near = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].map(([i, j]) => was.get(x + i, y + j)).filter(Boolean); return near.filter((n) => n === c).length > 1 ? c : near[0]; }); }
}

export default (w, h) => {
  const p = new Pic(w, h, blue[4]), plan = new Pic(w, h, blue[4]);
  // The sky: deep blue at the top, paler below, and clouds torn by the wind.
  plan.blob([[-9, -9], [240, -9], [240, 38], [200, 34], [170, 22], [140, 30], [70, 24], [40, 20], [20, 34], [-9, 40]], blue[3]);
  plan.blob([[130, 84], [160, 60], [200, 62], [240, 56], [240, 124], [120, 124]], blue[5]);
  for (const [x, y, a, b] of [[24, 12, 16, 3], [176, 12, 18, 3], [212, 20, 20, 3], [6, 24, 8, 4]]) plan.oval(x, y, a, b, blue[4], -0.1);
  plan.blob([[6, 56], [14, 42], [28, 32], [48, 25], [66, 27], [76, 48], [96, 55], [128, 58], [130, 80], [122, 124], [30, 124], [12, 112], [2, 96], [12, 80], [4, 68]], cloud[4]);
  for (const [x, y, a, b, t = 0] of [[52, 11, 10, 4, -0.3], [62, 15, 5, 2], [168, 31, 8, 3], [157, 32, 3, 2], [191, 45, 8, 4], [201, 42, 4, 3], [189, 56, 9, 4], [194, 27, 6, 2], [215, 28, 8, 2], [172, 67, 14, 3], [186, 70, 8, 3], [208, 70, 13, 5], [216, 78, 13, 4], [168, 82, 14, 4], [196, 84, 22, 4], [170, 92, 10, 3], [206, 95, 8, 3, 0.3], [226, 90, 8, 2], [180, 106, 12, 2], [222, 108, 12, 3]]) plan.oval(x, y, a, b, cloud[4], t);
  for (const [x, y, a, b, t = 0] of [[36, 57, 7, 2, -0.2], [60, 47, 6, 2], [84, 62, 12, 3], [106, 60, 8, 3], [46, 78, 7, 2], [98, 76, 8, 2], [16, 100, 6, 4, -0.5], [92, 89, 9, 2], [112, 99, 6, 3], [64, 65, 6, 2], [26, 112, 8, 3], [6, 112, 9, 6]]) plan.oval(x, y, a, b, blue[5], t);
  for (const [x, y, a, b, t = 0] of [[32, 82, 12, 5, 0.7], [38, 96, 10, 5, 0.6], [60, 96, 12, 4], [54, 107, 14, 4], [30, 47, 9, 2, -0.3], [54, 37, 9, 2, -0.2], [78, 105, 8, 3], [66, 84, 9, 2], [200, 88, 14, 1], [214, 82, 9, 1], [190, 59, 6, 1], [52, 71, 8, 2]]) plan.oval(x, y, a, b, haze[4], t);
  for (const [x, y, a, b, t = 0] of [[42, 31, 12, 3, -0.3], [20, 52, 8, 3, -0.4], [46, 64, 12, 2], [82, 70, 14, 3], [18, 84, 8, 5], [84, 82, 14, 2], [60, 56, 8, 2], [112, 70, 8, 3], [100, 94, 9, 2], [72, 112, 12, 2], [106, 109, 9, 3], [210, 68, 10, 2], [192, 82, 12, 2], [191, 43, 6, 2], [168, 30, 6, 1], [162, 80, 6, 2]]) plan.oval(x, y, a, b, white, t);
  brush(p, plan);

  // The parasol from below: its bright top edge first, then the green inside.
  const top = p.layer();
  top.blob([[66, 26], [71, 16], [79, 7], [90, 3], [101, 0], [117, 0], [127, 5], [138, 14], [130, 20], [90, 20]], cloud[4]);
  top.curve([[78, 11], [92, 7], [106, 5]], haze[4], 2);
  top.outline(line);
  p.put(top);
  const hub = [103, 19], tips = [[58, 31], [71, 52], [97, 58], [124, 51], [150, 27], [138, 15], [122, 6], [95, 11], [72, 18]];
  const shade = p.layer();
  // Each panel hangs in a shallow bow between two ribs.
  const PANELS = [[leaf[1], [66, 39]], [jade[2], [84, 47]], [jade[3], [111, 48]], [leaf[4], [134, 38]], [leaf[4], [139, 20]], [leaf[3], [131, 9]], [leaf[2], [108, 7]], [leaf[1], [82, 13]], [leaf[1], [66, 26]]];
  PANELS.forEach(([c, dip], i) => { const a = tips[i], b = tips[(i + 1) % tips.length]; shade.poly([hub, ...new Array(9).fill(0).map((_, k) => { const t = k / 8, q = (j) => a[j] * (1 - t) ** 2 + (dip[j] * 2 - (a[j] + b[j]) / 2) * 2 * t * (1 - t) + b[j] * t * t; return [q(0), q(1)]; })], c); });
  // Light coming through the cloth in long strokes away from the middle.
  const rays = (c, wide, list) => { for (const [x, y, from = 0.45, to = 0.9] of list) shade.line([[hub[0] + (x - hub[0]) * from, hub[1] + (y - hub[1]) * from], [hub[0] + (x - hub[0]) * to, hub[1] + (y - hub[1]) * to]], c, wide); };
  rays(leaf[2], [1, 3, 1], [[62, 34], [67, 44], [70, 24], [80, 13]]);
  rays(jade[4], [1, 3, 1], [[79, 49], [87, 50], [93, 55], [104, 54], [117, 50]]);
  rays(leaf[5], [1, 3, 1], [[132, 44], [142, 33], [143, 21], [146, 25, 0.5, 0.8]]);
  rays(leaf[4], [1, 3, 1], [[131, 11], [112, 7], [104, 8]]);
  for (const t of tips) shade.line([hub, t], line);
  shade.outline(line);
  p.put(shade);

  // Her veil and the ribbons of her hat, blown out behind her.
  const veil = p.layer();
  veil.curve([[146, 42], [153, 41], [158, 45], [164, 45]], haze[5], [4, 6, 4, 1]);
  veil.curve([[146, 51], [155, 50], [162, 55], [173, 52]], white, [4, 7, 5, 1]);
  veil.curve([[142, 58], [152, 59], [160, 64], [170, 62]], haze[5], [3, 6, 4, 1]);
  veil.outline(haze[2]);
  veil.curve([[148, 50], [156, 52], [165, 54]], haze[4], 1); veil.curve([[146, 58], [154, 61], [162, 64]], haze[3], 1); veil.curve([[150, 42], [156, 45]], haze[3], 1);
  p.put(veil);

  // Her dress, white but all in shadow, with the light behind her and the grass shining up from below.
  const body = p.layer();
  body.blob([[140, 61], [148, 62], [153, 69], [157, 78], [157, 87], [153, 97], [157, 104], [164, 110], [171, 118], [112, 120], [117, 110], [123, 103], [124, 94], [127, 84], [131, 76], [135, 68]], dress[4]);
  body.curve([[152, 72], [153, 84], [149, 97], [152, 114]], dress[3], 5);
  body.curve([[118, 114], [127, 104], [130, 98]], dress[3], 3);
  body.curve([[137, 74], [144, 70], [149, 73]], dress[5], 3); body.curve([[131, 84], [138, 78]], dress[5], 3); body.curve([[134, 92], [143, 84]], dress[5], 2);
  for (const [x, y, n, t] of [[124, 106, 16, 5], [136, 101, 14, 5], [122, 112, 18, 5], [138, 108, 13, 5]]) stroke(body, x, y, n, t, '#d3dac4', 3);
  for (const [x, y, n, t] of [[128, 104, 12, 3], [138, 100, 11, 3], [128, 111, 12, 3], [141, 107, 8, 2]]) stroke(body, x, y, n, t, glow, 3);
  body.curve([[146, 76], [146, 86], [140, 95], [130, 97]], dress[2], 1);
  body.curve([[123, 101], [134, 102], [152, 98]], dress[2], 1);
  body.outline(line);
  body.curve([[155, 101], [162, 107], [170, 115]], white, 2.4); body.curve([[156, 77], [157, 86], [154, 95]], white, 1);
  p.put(body);

  // The handle, and her two hands on it.
  const pole = p.layer();
  pole.line([[103, 19], [109, 44], [115, 66], [121, 92], [122, 104]], wood[4]);
  pole.outline(line);
  p.put(pole);
  const hands = p.layer();
  hands.blob([[119, 83], [122, 82], [125, 86], [128, 90], [126, 95], [122, 94], [118, 89]], skin[4]);
  hands.blob([[117, 98], [122, 96], [126, 99], [125, 103], [120, 103]], skin[4]);
  hands.outline(line);
  hands.dots([[119, 86], [120, 86], [121, 86], [120, 89], [121, 89], [122, 89], [119, 100], [120, 100], [121, 100]], skin[2]);
  p.put(hands);

  // Her head, turned to look down at us, with her face in the shade of the hat.
  const head = p.layer();
  head.blob([[129, 50], [138, 45], [148, 49], [152, 54], [150, 60], [145, 63], [140, 60], [131, 58]], hair);
  head.poly([[136, 62], [144, 58], [146, 64], [139, 70], [135, 69]], skin[2]);
  head.blob([[131, 50], [138, 48], [144, 51], [144, 57], [142, 62], [137, 66], [133, 64], [130, 58]], skin[4]);
  head.curve([[143, 53], [142, 60], [138, 64]], skin[3], 2);
  head.outline(line);
  head.stamp(130, 47, rows('.ssssssssssss. .ssssssssssss. .ssssssssssss. .ssssssssssss. ..bbs...bbb... .............. .###...####... .wi#....iw#... .............. ....s......... ...ss......... .............. ...rrrr....... ....rr........'), { s: skin[3], b: hair, '#': line, i: scarf, w: white, r: '#c2504a' });
  p.put(head);
  // The hat: its crown, the dark brim seen from below, and a few flowers.
  const cap = p.layer();
  cap.blob([[132, 43], [135, 36], [142, 33], [149, 36], [153, 45], [146, 47], [138, 44]], hat);
  cap.curve([[133, 41], [140, 39], [147, 41], [152, 45]], scarf, 3);
  cap.curve([[136, 36], [140, 35], [144, 35]], haze[4], 1);
  cap.outline(line);
  const brim = p.layer();
  brim.oval(140, 46, 14, 3.4, '#33406f', 0.24);
  brim.outline(line);
  brim.curve([[127, 42], [133, 41], [142, 43], [152, 47]], hat, 1);
  p.put(cap).put(brim);
  const posy = p.layer();
  posy.oval(149, 41, 2, 1.6, white).oval(153, 43, 1.6, 1.6, haze[5]).oval(150, 44, 1.4, 1, '#e8a9a0');
  posy.outline(line);
  p.put(posy);
  // A fold of the veil under her chin, and the blue bow at her neck.
  const bow = p.layer();
  bow.curve([[147, 62], [142, 67], [136, 71]], scarf, 2.4);
  bow.blob([[136, 71], [131, 67], [128, 69], [130, 73]], scarf).blob([[135, 72], [130, 74], [125, 79], [128, 80], [133, 77]], scarf);
  bow.outline(line);
  bow.dots([[130, 69], [131, 69], [131, 70], [129, 76], [128, 77]], blue[5]);
  p.put(bow);
  return p;
};
