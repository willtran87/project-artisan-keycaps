// Our own: a rocket at the bottom of its well, the lid just open, and the night shift on every floor.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A cut through the ground: a rocket waits in a deep well under open doors, with people at work on every floor.';

const black = '#0b0909', ink = '#050404', dark = '#1c1a1b', g1 = '#2e2e2e', g2 = '#454344', g3 = '#6a6869', g4 = '#9f9d9e', g5 = '#c9c7c8', white = '#edebec', red = shades('#7a2028'), hot = '#c23a3f', lamp = '#f0dcae';

export default (w, h) => {
  const p = new Pic(w, h, bands([black, black, '#141213', dark], (x, y) => y / 24, { soft: 0.6 }));
  stars(p, 340, [g4, white, g3], 23, (x, y) => y < 18);
  // The ground, in layers, with stones in it.
  const top = 20;
  p.rect(0, top, w, h, (x, y) => { const v = y - top + 2 * Math.sin(x / 19) + Math.sin(x / 7); return v < 3 ? g3 : v < 7 ? g2 : v < 34 ? g1 : v < 62 ? '#262425' : dark; });
  for (let i = 0; i < 70; i++) { const x = Math.floor(hash(i, 1, 2, 9) * w), y = top + 8 + Math.floor(hash(i, 2, 2, 9) * 86); p.rect(x, y, 3, 2, y < 54 ? g2 : g1).dot(x + 2, y + 1, black); }

  // The well: walls with ribs, and rings of lamps going down.
  const L = 100, R = 160;
  part(p, (l) => l.rect(L - 5, top - 1, 5, 96, g4).rect(R, top - 1, 5, 96, g3).rect(L - 5, top - 1, 1, 96, white), ink);
  p.rect(L, top - 1, R - L, 96, (x) => { const t = (x - L) / (R - L); return t < 0.12 ? '#171516' : t < 0.3 ? g1 : t < 0.7 ? g2 : t < 0.88 ? g1 : '#171516'; });
  for (let y = top + 8; y < 112; y += 14) { p.rect(L, y, R - L, 2, g1).rect(L, y, R - L, 1, g3); for (const x of [L + 3, R - 6]) p.rect(x, y + 3, 3, 2, lamp); }

  // The rocket, with the arms that hold it.
  for (const [y, n] of [[46, 20], [74, 20]]) part(p, (l) => l.rect(L, y, n, 4, g4).rect(L, y, n, 1, white).rect(R - n, y, n, 4, g3).rect(R - n, y, n, 1, g4), ink);
  p.rect(L, 106, R - L, 9, black);
  part(p, (l) => l.poly([[118, 82], [106, 96], [105, 110], [119, 102]], red[4]).poly([[142, 82], [154, 96], [155, 110], [141, 102]], red[2]).line([[117, 84], [107, 97]], red[6]), ink);
  part(p, (l) => l.poly([[122, 102], [138, 102], [142, 110], [118, 110]], (x) => (x > 133 ? g1 : x < 124 ? g4 : g3)), ink);
  part(p, (l) => l.blob([[130, 20], [138, 32], [143, 48], [144, 72], [140, 94], [137, 103], [123, 103], [120, 94], [116, 72], [117, 48], [122, 32]], (x, y) => { const k = (x - 130) / (y < 48 ? 6 + (y - 20) * 0.27 : 14); return y < 40 ? (k < -0.35 ? hot : k < 0.4 ? red[4] : red[2]) : y > 88 && y < 96 ? ((((x - 100) >> 2) + ((y - 88) >> 2)) & 1 ? ink : k > 0.4 ? g4 : white) : k < -0.5 ? '#ffffff' : k < 0.2 ? white : k < 0.6 ? g5 : g4; }), ink);
  p.line([[121, 40], [139, 40]], ink).line([[118, 72], [142, 72]], g4).line([[120, 87], [140, 87]], ink).line([[121, 96], [139, 96]], ink);
  part(p, (l) => l.oval(130, 54, 5, 5, g4).oval(130, 54, 3.6, 3.6, '#39454c').rect(128, 52, 2, 2, white), ink);
  p.rect(125, 78, 10, 3, red[4]).rect(129, 63, 2, 2, g3).rect(129, 67, 2, 2, g3);
  // The doors over it, thrown open.
  part(p, (l) => l.poly([[93, 20], [66, 6], [69, 1], [97, 15]], g4).line([[68, 2], [96, 16]], white).line([[74, 9], [77, 5]], g2).line([[84, 14], [87, 10]], g2), ink);
  part(p, (l) => l.poly([[167, 20], [194, 6], [191, 1], [163, 15]], g3).line([[192, 2], [164, 16]], g5).line([[186, 9], [183, 5]], g1).line([[176, 14], [173, 10]], g1), ink);

  // Above ground: a hut with a light, a fence, and a dish that listens.
  part(p, (l) => l.rect(14, 11, 18, 10, g2).rect(26, 11, 6, 10, g1).poly([[11, 11], [16, 6], [30, 6], [35, 11]], g3).rect(18, 14, 4, 4, lamp), ink);
  for (let x = 40; x < 66; x += 6) p.rect(x, 15, 1, 6, g3); p.line([[40, 16], [64, 16]], g2).line([[40, 19], [64, 19]], g2);
  part(p, (l) => l.line([[227, 21], [231, 12], [235, 21]], g3).oval(231, 9, 11, 5, g4, -0.6).oval(230, 8, 9, 3.4, white, -0.6).line([[230, 8], [224, 1]], g3).rect(223, 0, 2, 2, hot), ink);
  part(p, (l) => l.rect(246, 15, 13, 5, red[3]).rect(249, 11, 8, 4, g4).rect(248, 19, 3, 3, ink).rect(255, 19, 3, 3, ink), ink);

  // Rooms, cut open. Each has a floor, a ceiling with a lamp, and a wall of its own tone.
  const room = (x, y, n, wall, low) => { part(p, (l) => l.rect(x - 2, y - 2, n + 4, 27, g4).rect(x - 2, y - 2, n + 4, 1, white).rect(x, y, n, 21, wall).rect(x, y + 14, n, 7, low).rect(x, y + 21, n, 2, g3), ink); for (const k of [0.25, 0.75]) p.rect(Math.round(x + n * k) - 3, y, 7, 1, lamp); };
  const who = (x, y, coat, hair, arm = 0) => part(p, (l) => { l.rect(x, y - 4, 2, 4, ink).rect(x + 3, y - 4, 2, 4, ink).rect(x, y - 9, 5, 5, coat).rect(x + 1, y - 13, 3, 4, '#d8b9a0').rect(x + 1, y - 14, 3, 2, hair); if (arm) l.rect(arm > 0 ? x + 5 : x - 3, y - 8, 3, 1, coat); }, ink);
  const sit = (x, y, s, coat, hair) => part(p, (l) => l.rect(x, y - 9, 4, 5, coat).rect(s > 0 ? x : x - 3, y - 4, 7, 2, ink).rect(s > 0 ? x + 5 : x - 3, y - 4, 2, 4, ink).rect(x + (s > 0 ? 1 : 0), y - 13, 3, 4, '#d8b9a0').rect(x + (s > 0 ? 1 : 0), y - 14, 3, 2, hair).rect(s > 0 ? x + 4 : x - 3, y - 8, 3, 1, coat), ink);
  for (const y of [30, 58, 86]) { room(5, y, 82, y === 30 ? g2 : y === 58 ? g5 : g4, y === 30 ? g1 : y === 58 ? g4 : g3); room(173, y, 82, y === 30 ? g4 : y === 58 ? g2 : g5, y === 30 ? g3 : y === 58 ? g1 : g4); }
  // Short passages from the rooms to the well.
  for (const y of [30, 58, 86]) { p.rect(87, y + 8, 8, 13, dark).rect(87, y + 7, 8, 1, ink).rect(87, y + 21, 8, 2, g3).rect(165, y + 8, 8, 13, dark).rect(165, y + 7, 8, 1, ink).rect(165, y + 21, 8, 2, g3); }

  // Left, top: the control room, with the path on the big screen.
  part(p, (l) => l.rect(26, 33, 40, 12, '#1d2a2b').rect(26, 33, 40, 1, g4), ink);
  p.curve([[28, 43], [36, 41], [46, 35], [56, 36], [63, 40]], lamp).rect(45, 34, 2, 2, hot); for (let x = 32; x < 64; x += 6) p.dot(x, 43, g3).dot(x, 38, g3);
  for (const [x, c, k] of [[14, g5, ink], [40, red[4], g1], [64, white, red[2]]]) { sit(x, 51, 1, c, k); part(p, (l) => l.rect(x + 9, 45, 9, 6, g3).rect(x + 9, 45, 9, 1, g5).rect(x + 10, 40, 7, 5, g4).rect(x + 11, 41, 5, 3, lamp), ink); }
  // Middle: the machine, five cupboards of it, and a strip of paper that needs reading.
  for (let i = 0; i < 5; i++) { const x = 8 + i * 12; part(p, (l) => l.rect(x, 62, 10, 17, i % 2 ? g3 : g2).rect(x, 62, 10, 1, g5).rect(x + 1, 64, 3, 3, white).rect(x + 6, 64, 3, 3, white).dot(x + 2, 65, ink).dot(x + 7, 65, ink).rect(x + 4, 67, 2, 1, g5).rect(x + 2, 70, 6, 1, g5).rect(x + 2, 72, 1, 1, hot).rect(x + 4, 72, 1, 1, lamp).rect(x + 6, 72, 2, 1, lamp).rect(x + 2, 75, 6, 3, g1), ink); }
  who(77, 79, white, ink, -1);
  part(p, (l) => l.line([[68, 70], [74, 70]], white, 2).line([[72, 71], [71, 75], [73, 78]], white, 2).dots([[69, 70], [71, 73], [72, 76]], g2), ink);
  // Bottom: a game that has been going on since the last delay.
  part(p, (l) => l.rect(30, 99, 34, 2, red[4]).rect(30, 99, 34, 1, red[6]).rect(33, 101, 2, 6, ink).rect(59, 101, 2, 6, ink).rect(47, 96, 1, 3, white), ink);
  who(20, 107, g1, red[2], 1); who(70, 107, white, ink, -1); p.rect(28, 97, 1, 3, hot).rect(66, 96, 1, 3, hot).rect(54, 96, 2, 2, white);
  part(p, (l) => l.rect(38, 89, 19, 5, g1).rect(40, 90, 2, 3, lamp).rect(43, 90, 2, 3, lamp).rect(50, 90, 2, 3, lamp).rect(53, 90, 1, 3, lamp), ink);

  // Right, top: bunks, for whoever is not on duty.
  for (const x of [178, 214]) for (const [y, c] of [[40, red], [49, null]]) { part(p, (l) => l.rect(x, y - 2, 30, 4, c ? c[4] : g1).rect(x, y - 2, 30, 1, c ? c[6] : g3).rect(x, y - 3, 7, 3, white).rect(x + 2, y - 5, 4, 3, '#d8b9a0').rect(x + 1, y - 6, 4, 2, ink).rect(x, y + 1, 30, 1, g5), ink); }
  for (const x of [177, 208, 213, 244]) p.rect(x, 34, 1, 17, ink).rect(x + 1, 34, 1, 17, g5);
  part(p, (l) => l.rect(248, 46, 5, 5, red[4]).line([[250, 45], [250, 36]], g2, 2).line([[250, 45], [247, 38]], g2, 2).line([[250, 45], [254, 38]], g1, 2), ink);
  // Middle: tanks, pipes and the wheel that opens them.
  for (const [x, n] of [[177, 14], [195, 14]]) part(p, (l) => l.rect(x, 63, n, 14, (u) => (u < x + 3 ? white : u < x + 9 ? g5 : g4)).oval(x + n / 2, 63, n / 2, 3, g5).rect(x + 2, 77, 2, 2, g3).rect(x + n - 4, 77, 2, 2, g3).rect(x, 70, n, 2, red[4]), ink);
  part(p, (l) => l.rect(210, 73, 44, 3, g4).rect(210, 73, 44, 1, white).rect(222, 62, 3, 12, g4).rect(222, 62, 1, 12, white).rect(222, 62, 32, 3, g4).rect(222, 62, 32, 1, white), ink);
  part(p, (l) => l.ring(232, 70, 4, 4, hot, 0, 2).rect(232, 67, 1, 7, hot).rect(229, 70, 7, 1, hot), ink);
  part(p, (l) => l.oval(247, 69, 3.4, 3.4, white).line([[247, 69], [249, 67]], hot), ink);
  who(238, 79, lamp, ink, -1);
  // Bottom: the button. It has a rope round it, and a chair for the person who makes sure.
  part(p, (l) => l.rect(203, 98, 16, 9, g2).rect(203, 98, 16, 1, g4).rect(201, 96, 20, 2, g3).oval(211, 95, 6, 3.4, (x, y) => (y > 95 ? null : x < 209 ? '#e8707a' : hot)), ink);
  for (const x of [190, 230]) part(p, (l) => l.rect(x, 98, 2, 8, lamp).rect(x - 1, 106, 4, 1, lamp).oval(x + 0.5, 97, 1, 1, lamp), ink);
  p.curve([[192, 99], [197, 103], [202, 102]], red[4]).curve([[219, 102], [225, 103], [230, 99]], red[4]);
  part(p, (l) => l.rect(204, 87, 15, 4, white).rect(206, 88, 5, 1, ink).rect(212, 88, 5, 1, ink).rect(207, 90, 9, 1, g3), null);
  sit(243, 107, -1, g1, red[2]); part(p, (l) => l.rect(236, 97, 4, 4, white).rect(238, 97, 1, 4, g4), ink); p.rect(247, 98, 2, 9, ink).rect(241, 104, 7, 1, ink);
  who(179, 107, red[4], ink, 0);
  return p;
};
