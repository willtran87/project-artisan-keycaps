// After the drawings of US patent 5,878,914 of 1999: a pump water gun from outside, cut open, and one of its valves.
// The sheets are printed sideways, so every place is turned a quarter before it is drawn.
import { arrow, cut, ink, mid, paper, part, say, sheet, tint } from './patent.mjs';

const white = '#f3f8fa', wall = cut(tint, ink, 3, 1);
const water = (x, y) => (y % 3 === 0 && (x + (y % 2) * 2) % 5 < 3 ? mid : '#c9e0e8');

export default (w, h) => {
  const p = sheet(w, h);

  // 1. All of it, at an angle, with the barrel to the lower left.
  const K = 0.198, a = ([x, y]) => [4 + (620 - y) * K, 12 + (x - 70) * K], A = (...list) => list.map(a);
  part(p, A([275, 268], [290, 275], [345, 213], [364, 237], [356, 270], [345, 268], [302, 308]), tint); p.line(A([352, 232], [346, 262]), mid);
  p.curve(A([296, 312], [310, 312], [322, 320]), ink, 2);
  part(p, A([388, 516], [408, 504], [460, 590], [432, 606]), white); p.line(A([400, 512], [452, 596]), mid);
  part(p, A([428, 600], [460, 584], [464, 598], [438, 616]), tint); p.poly(A([444, 610], [456, 604], [458, 614], [448, 619]), ink);
  part(p, A([312, 392], [336, 380], [356, 418], [332, 432]), white);
  part(p, A([215, 225], [243, 215], [266, 254], [230, 264]), white); part(p, A([204, 196], [236, 192], [244, 216], [214, 236]), tint);
  part(p, A([225, 262], [265, 250], [335, 378], [306, 394]), white); p.line(A([238, 260], [316, 388]), mid); for (const s of [[264, 262], [289, 330], [323, 370]]) { const [x, y] = a(s).map(Math.round); p.dot(x, y, ink); }
  part(p, A([206, 262], [218, 258], [332, 452], [320, 460]), white);
  part(p, A([330, 450], [366, 432], [376, 448], [384, 460], [392, 474], [402, 488], [413, 505], [376, 532]), tint);
  for (const [x, y] of [[366, 436], [374, 449], [382, 462], [390, 475], [399, 489], [408, 502]]) p.line(A([x, y], [x - 16, y + 9]), ink);
  part(p, A([372, 520], [412, 502], [414, 512], [378, 534]), white);
  // The two bottles: the big one lies along the top, the round one at the back takes the pressure.
  part(p, A([162, 262], [192, 262], [214, 240], [222, 262], [196, 282], [162, 284]), white);
  part(p, A([150, 306], [166, 290], [184, 304], [176, 324]), white);
  part(p, A([128, 262], [146, 250], [162, 254], [184, 288], [168, 304], [148, 302]), tint); p.line(A([142, 290], [172, 270]), ink);
  const cap = []; const c0 = a([198, 344]), c1 = a([287, 488]), r = 42 * K, dir = Math.atan2(c1[1] - c0[1], c1[0] - c0[0]);
  for (let i = 0; i <= 12; i++) cap.push([c1[0] + r * Math.cos(dir - Math.PI / 2 + (i * Math.PI) / 12), c1[1] + r * Math.sin(dir - Math.PI / 2 + (i * Math.PI) / 12)]);
  for (let i = 0; i <= 12; i++) cap.push([c0[0] + r * Math.cos(dir + Math.PI / 2 + (i * Math.PI) / 12), c0[1] + r * Math.sin(dir + Math.PI / 2 + (i * Math.PI) / 12)]);
  part(p, cap, white); const mx = (c0[0] + c1[0]) / 2, my = (c0[1] + c1[1]) / 2, sx = Math.sin(dir) * r, sy = -Math.cos(dir) * r;
  for (const [d, c] of [[-2.4, ink], [-0.8, tint], [0.8, tint], [2.4, ink]]) p.line([[mx + sx + Math.cos(dir) * d, my + sy + Math.sin(dir) * d], [mx - sx + Math.cos(dir) * d, my - sy + Math.sin(dir) * d]], c, 1);
  p.line([[c0[0] + sx * 0.55, c0[1] + sy * 0.55], [mx + sx * 0.55 - 5 * Math.cos(dir) * -1, my + sy * 0.55 - 5 * Math.sin(dir) * -1]], mid);
  part(p, A([224, 466], [238, 460], [240, 476], [228, 482]), tint);
  part(p, A([72, 214], [76, 186], [92, 170], [118, 165], [140, 172], [160, 186], [184, 198], [206, 200], [208, 226], [188, 228], [168, 236], [148, 252], [124, 258], [96, 252], [80, 236]), white);
  p.line(A([184, 198], [190, 228]), ink); p.line(A([196, 199], [200, 227]), ink); p.curve(A([106, 212], [112, 194], [134, 192], [180, 206], [182, 216], [146, 230], [118, 232], [106, 212]), mid); p.curve(A([84, 200], [98, 180], [116, 174]), mid);
  arrow(p, a([104, 448]), a([134, 420])); say(p, 'FIG. 1', 48, 98);

  // 2. The same from the side with the walls cut away.
  const Q = 0.2, b = ([x, y]) => [101 + (680 - y) * Q, 28 + (x - 95) * Q], B = (...list) => list.map(b), box = (x0, y0, x1, y1) => B([x0, y1], [x0, y0], [x1, y0], [x1, y1]);
  part(p, B([285, 340], [285, 298], [300, 290], [345, 262], [364, 268], [362, 302], [350, 308]), white); for (const s of [[306, 306], [346, 288]]) { const [x, y] = b(s).map(Math.round); p.dot(x, y, ink); }
  p.curve(B([262, 346], [286, 350], [300, 358], [310, 366]), ink, 2);
  part(p, box(243, 566, 275, 664), white); part(p, box(240, 652, 278, 668), tint);
  part(p, B([240, 454], [280, 454], [284, 400], [284, 300], [274, 240], [274, 122], [240, 122], [240, 204], [213, 204], [213, 426], [240, 426]), white);
  part(p, box(216, 232, 234, 430), tint); part(p, box(208, 204, 242, 246), wall); p.poly(box(216, 214, 234, 236), white);
  part(p, B([240, 568], [284, 568], [288, 556], [283, 546], [288, 536], [283, 526], [288, 516], [283, 506], [288, 496], [283, 486], [288, 476], [283, 466], [284, 455], [218, 455], [218, 470], [240, 474]), tint);
  p.line(B([257, 676], [257, 146]), ink, 2); p.line(B([254, 566], [254, 456]), mid); p.poly(B([250, 668], [266, 668], [258, 682]), ink);
  // The big bottle, open at both ends to show the water.
  const tank = B([152, 290], [130, 300], [120, 318], [120, 500], [128, 524], [146, 536], [180, 537], [200, 526], [210, 504], [210, 318], [200, 300], [174, 290]);
  part(p, tank, white); p.poly(B([142, 296], [142, 340], [158, 330], [174, 346], [196, 332], [206, 316], [196, 300], [174, 292]), water); p.poly(B([142, 530], [142, 500], [160, 508], [160, 534]), water);
  p.line(B([122, 344], [142, 340], [158, 330], [174, 346], [196, 332], [208, 340]), ink); p.line(B([122, 498], [142, 500], [160, 508], [176, 536]), ink); p.line([...tank, tank[0]], ink);
  for (const y of [382, 390, 404]) p.line(B([119, y], [212, y]), ink); part(p, box(110, 428, 120, 450), tint);
  part(p, box(152, 240, 174, 292), water); part(p, box(145, 198, 184, 256), wall); p.poly(box(154, 212, 176, 240), white); part(p, box(182, 212, 212, 230), white);
  // The round bottle with the rubber bladder in it.
  const bulb = B([95, 150], [100, 124], [118, 104], [142, 97], [166, 104], [190, 122], [212, 134], [240, 134], [240, 166], [212, 166], [190, 178], [166, 194], [142, 199], [118, 194], [102, 178]);
  part(p, bulb, white); p.poly(B([146, 100], [166, 107], [188, 124], [208, 137], [176, 142], [160, 134], [146, 142]), water); p.line([...bulb, bulb[0]], ink); p.line(B([97, 150], [116, 142], [132, 152], [146, 142], [160, 134], [178, 146], [208, 140]), ink);
  p.curve(B([208, 158], [176, 176], [140, 180], [126, 164], [134, 152]), mid); part(p, box(210, 130, 220, 170), tint); part(p, box(234, 128, 244, 172), tint);
  say(p, 'FIG. 2', 148, 98);

  // 3. The little valve on its own: a spring, a disc, and a way out.
  const V = 0.34, v = ([x, y]) => [226 + (190 - y) * V, 34 + (x - 305) * V], C = (...list) => list.map(v), room = (x0, y0, x1, y1) => C([x0, y1], [x0, y0], [x1, y0], [x1, y1]);
  part(p, room(305, 118, 418, 190), wall); p.poly(room(314, 128, 410, 180), paper); part(p, room(410, 140, 434, 168), white);
  for (let i = 0; i < 4; i++) p.line(C([318 + i * 6, 174], [322 + i * 6, 134]), ink); part(p, room(343, 128, 350, 180), tint); for (let x = 128; x < 180; x += 12) { const [i, j] = v([392, x]).map(Math.round); p.dot(i, j, mid); p.dot(i + 1, j, mid); }
  arrow(p, v([384, 154]), v([362, 154])); say(p, 'FIG. 3', 227, 98);
  return p;
};
