// Our own: a kitchen on wheels has come up to a hill village, and supper is on.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A green kitchen truck handing out hot bowls in a hill village at sunset, and a dog in the queue.';

const { round, sin, PI } = Math;
const green = shades('#5c8864'), gold = shades('#fab318'), ink = '#122b2e', cream = shades('#f5f6e6'), rust = shades('#c86134'), steel = shades('#9fb3ae'), earth = shades('#c2a869'), teal = shades('#2f6266');
const skin = [['#e9b48c', '#c98a62'], ['#a96f4a', '#84523a'], ['#7a4a35', '#5d3628']], hair = [ink, rust[1], steel[5]];

/** A bowl with something hot in it, and its steam. */
const bowl = (p, x, y, steam = true) => { part(p, (l) => l.poly([[x - 4, y], [x + 4, y], [x + 2, y + 3], [x - 2, y + 3]], cream[5]).rect(x - 3, y - 1, 7, 1, gold[4]).dot(x + 1, y - 1, rust[4]), ink); if (steam) p.dots([[x - 1, y - 4], [x, y - 5], [x, y - 6], [x - 1, y - 7], [x - 1, y - 8]], cream[6]); };
/** Somebody standing, `high` dots tall, looking right (1) or left (-1). */
function person(p, x, foot, high, { shirt, legs = teal, tone = 0, top = 0, look = 1, food = false, hat = null, apron = null, skirt = false }) {
  const [s, d] = skin[tone], k = high / 36, y = foot - high, hip = foot - round(14 * k), neck = y + round(10 * k), wide = round(5 * k);
  part(p, (l) => {
    if (skirt) l.poly([[x - wide, hip - 3], [x + wide, hip - 3], [x + wide + 3, foot - 4], [x - wide - 3, foot - 4]], legs[4]).rect(x - 3, foot - 4, 2, 3, d).rect(x + 2, foot - 4, 2, 3, d); else l.rect(x - wide + 1, hip - 1, wide - 1, foot - hip, legs[3]).rect(x + 1, hip - 1, wide - 1, foot - hip, legs[4]);
    l.rect(x - wide, foot - 1, wide, 2, ink).rect(x + 1, foot - 1, wide, 2, ink);
    l.blob([[x - wide, neck + 2], [x, neck], [x + wide, neck + 2], [x + wide + 1, hip], [x - wide - 1, hip]], shirt[4]).each((c, i, j) => (c === shirt[4] && i < x - 2 && look > 0 ? shirt[3] : c === shirt[4] && i > x + 2 && look < 0 ? shirt[3] : c));
    if (apron) l.rect(x - 3, neck + 4, 7, hip - neck + 2, apron);
  }, ink);
  part(p, (l) => { l.oval(x, y + 5 * k, 4.6 * k, 4.8 * k, hair[top]).oval(x + look * 1.2, y + 6 * k, 3.6 * k, 3.8 * k, s); if (hat) l.rect(x - 5, y, 10, 3, hat).rect(x - 4, y - 1, 8, 1, hat); }, ink);
  p.dot(x + look * 3, y + round(5 * k), ink).dot(x + look, y + round(5 * k), ink).dot(x + look * 2, y + round(8 * k), d);
  if (food) { const hy = neck + round(9 * k); part(p, (l) => l.line([[x - look, neck + 5], [x + look * 3, hy + 1], [x + look * 7, hy]], shirt[5], 3).rect(x + look * 7 - 1, hy - 1, 3, 3, s), ink); bowl(p, x + look * 10, hy - 2); }
}

export default (w, h) => {
  // An evening sky with a low sun, long clouds and three ridges.
  const p = new Pic(w, h, bands([gold[5], gold[6], '#f9e6b4', cream[4]], (x, y) => 1 - y / 56, { soft: 0.6 }));
  p.oval(92, 40, 17, 17, cream[4]).oval(92, 40, 14, 14, cream[6]);
  for (const [x, y, n] of [[60, 12, 54], [82, 15, 34], [22, 24, 40], [130, 22, 46], [150, 9, 60], [236, 17, 50]]) p.rect(x - n / 2, y, n, 2, cream[6]).rect(x - n / 2 + 5, y + 2, n - 14, 1, rust[6]);
  hills(p, 44, 9, 42, (x, y, t) => (y - t > 7 ? earth[6] : green[6]), 6);
  hills(p, 54, 8, 34, (x, y, t) => (y === t ? green[6] : green[5]), 3);
  // The village on its slope: small houses, two with a sheet over the roof.
  for (const [i, [x, y, n]] of [[6, 58, 11], [20, 53, 12], [35, 57, 10], [48, 52, 12], [63, 58, 11], [76, 54, 9], [103, 57, 10]].entries()) {
    p.rect(x, y, n, 8, i % 2 ? cream[4] : earth[6]).rect(x + n - 3, y, 3, 8, earth[3]).poly([[x - 2, y], [x + n / 2, y - 6], [x + n + 2, y]], i === 1 || i === 4 ? steel[4] : rust[4]).rect(x + 2, y + 3, 2, 2, i % 3 ? ink : gold[4]).rect(x + n - 7, y + 3, 2, 5, teal[2]);
  }
  hills(p, 67, 4, 30, (x, y, t) => (y === t ? green[5] : green[4]), 8);
  for (const [x, y, r] of [[2, 64, 7], [56, 66, 5], [88, 65, 6], [116, 65, 7], [252, 62, 9]]) { p.oval(x, y, r, r * 0.8, green[2]); p.oval(x - 1, y - 2, r - 2, r * 0.5, green[3]); }
  // The square: packed earth, with long shadows.
  p.rect(0, 76, w, h, bands([earth[5], earth[4], earth[4], earth[3]], (x, y) => (y - 76) / 38, { soft: 0.6 })).rect(0, 75, w, 1, green[2]);
  for (let i = 0; i < 46; i++) { const x = round(hash(i, 1, 4, 2) * w), y = 79 + round(hash(i, 2, 4, 2) * 34); p.rect(x, y, 2 + (i % 3), 1, i % 2 ? earth[3] : earth[6]); }

  // The truck.
  p.oval(196, 101, 62, 4, earth[2]);
  part(p, (l) => l.rect(166, 13, 12, 9, steel[4]).rect(166, 13, 3, 9, steel[6]).rect(164, 11, 16, 3, steel[3]), ink);
  for (let k = 0; k < 3; k++) p.line(Array.from({ length: 9 }, (_, i) => [168 + k * 4 + 1.5 * sin(i / 1.6 + k), 10 - i]), cream[6]);
  part(p, (l) => {
    l.poly([[137, 26], [141, 22], [216, 22], [220, 26], [220, 95], [139, 95], [137, 92]], green[4]);
    l.poly([[219, 38], [236, 38], [246, 60], [252, 64], [252, 95], [219, 95]], green[4]);
    l.each((c, x, y) => (y < 25 ? green[6] : y > 86 ? green[2] : y > 76 && y < 80 ? gold[4] : y === 80 ? gold[2] : x < 140 ? green[5] : x > 217 && x < 220 ? green[2] : c));
    l.poly([[223, 42], [234, 42], [242, 60], [223, 60]], steel[5]).line([[227, 44], [234, 58]], cream[6], 2).rect(225, 66, 5, 1, cream[6]).rect(248, 68, 4, 6, gold[5]).rect(248, 84, 6, 5, steel[4]);
  }, ink);
  for (const x of [158, 236]) part(p, (l) => l.oval(x, 95, 8, 8, ink).oval(x, 95, 6, 6, teal[1]).oval(x, 95, 3, 3, steel[5]).dot(x, 95, ink), ink);
  // Its hatch: a warm galley, pans on hooks, two cooks and a very big pot.
  p.rect(147, 36, 62, 32, ink).rect(148, 37, 60, 30, gold[5]).rect(148, 37, 60, 9, gold[4]).rect(148, 45, 60, 1, rust[3]);
  for (const [x, r] of [[153, 3], [161, 2], [201, 3]]) p.rect(x, 46, 1, 3, ink).oval(x, 51, r, r, teal[3]).oval(x - 1, 50, r - 2, r - 2, teal[5]);
  const cook = (x, tone, top, c) => { part(p, (l) => l.blob([[x - 8, 70], [x - 7, 60], [x, 57], [x + 7, 60], [x + 8, 70]], c[4]).rect(x - 4, 60, 9, 10, cream[6]).rect(x - 2, 55, 5, 4, skin[tone][1]), ink); part(p, (l) => l.oval(x, 51, 5, 5, skin[tone][0]).rect(x - 5, 45, 11, 4, c[4]).rect(x - 5, 45, 11, 1, c[6]), ink); p.dots([[x - 2, 51], [x + 2, 51]], ink).line([[x - 1, 54], [x + 1, 54]], skin[tone][1]); };
  cook(170, 1, 0, rust); cook(194, 0, 0, teal);
  part(p, (l) => l.rect(174, 57, 17, 11, steel[4]).rect(174, 57, 4, 11, steel[6]).rect(186, 57, 5, 11, steel[2]).rect(172, 56, 21, 2, steel[5]).rect(171, 60, 2, 3, steel[3]).rect(192, 60, 2, 3, steel[3]).line([[186, 56], [191, 49]], steel[3]), ink);
  for (const k of [0, 1, 2]) p.line(Array.from({ length: 11 }, (_, i) => [178 + k * 4 + 1.4 * sin(i / 1.8 + k * 2), 54 - i]), cream[6]);
  // The counter, bowls ready on it, and the awning.
  part(p, (l) => l.rect(143, 67, 70, 4, earth[5]).rect(143, 67, 70, 1, cream[6]).rect(143, 70, 70, 1, earth[2]), ink);
  for (const x of [154, 163, 203]) bowl(p, x, 63, x === 154);
  part(p, (l) => { for (let i = 0; i < 9; i++) { const a = 147 + i * 7, b = 141 + i * 8.2; l.poly([[a, 25], [a + 7, 25], [b + 8.2, 35], [b, 35]], i % 2 ? cream[5] : gold[4]).oval(b + 4, 36, 4, 3, i % 2 ? cream[5] : gold[4]); } l.each((c, x, y) => (y < 27 ? (c === gold[4] ? gold[6] : cream[6]) : y > 35 ? (c === gold[4] ? gold[3] : cream[3]) : c)); }, ink);

  // The queue, tall and small, and the dog, who is next but one.
  for (const [x, n] of [[139, 16], [110, 14], [78, 15], [92, 9], [36, 16], [14, 15]]) p.oval(x - 5, 105, n, 2, earth[2]);
  person(p, 71, 105, 37, { shirt: teal, legs: earth, tone: 0, top: 2, skirt: true });
  person(p, 89, 105, 25, { shirt: gold, legs: green, tone: 0, top: 1 });
  part(p, (l) => {
    l.line([[101, 93], [98, 88], [99, 84]], earth[2], 2).blob([[99, 95], [101, 91], [109, 91], [113, 88], [115, 94], [113, 99], [102, 99]], earth[2]);
    for (const x of [101, 104, 109, 112]) l.rect(x, 97, 2, 8, x % 2 ? earth[2] : earth[1]);
    l.oval(114, 86, 4, 4, earth[2]).poly([[116, 84], [121, 83], [121, 87], [116, 88]], cream[4]).oval(111, 87, 1.6, 4, earth[0]).rect(120, 82, 2, 2, ink).rect(114, 83, 1, 2, ink);
  }, ink);
  person(p, 138, 104, 38, { shirt: rust, legs: teal, tone: 2, top: 0, look: -1, food: true });
  // Two who have theirs, sitting on crates of vegetables.
  for (const [x, c, tone, top, look, legs] of [[18, green, 1, 0, 1, teal], [48, cream, 0, 0, -1, rust]]) {
    part(p, (l) => l.rect(x - 9, 92, 19, 14, earth[4]).rect(x - 9, 92, 19, 1, earth[6]).rect(x - 9, 98, 19, 1, earth[1]).rect(x + 7, 92, 3, 14, earth[3]), ink);
    part(p, (l) => l.line([[x - look * 2, 90], [x + look * 9, 91], [x + look * 9, 103]], legs[3], 5).rect(x + look * 9 - 3, 103, 7, 3, ink).blob([[x - 6, 76], [x, 73], [x + 6, 76], [x + 6, 92], [x - 6, 92]], c[4]).each((k, i) => (k === c[4] && (i - x) * look < -2 ? c[3] : k)), ink);
    part(p, (l) => l.oval(x, 68, 5, 5, hair[top]).oval(x + look, 69, 4, 4, skin[tone][0]), ink);
    p.dots([[x + look * 4, 68], [x + look, 68]], ink).line([[x + look, 71], [x + look * 3, 71]], skin[tone][1]);
    part(p, (l) => l.line([[x, 79], [x + look * 3, 84], [x + look * 9, 83]], c[5], 3).rect(x + look * 9 - 1, 82, 3, 3, skin[tone][0]), ink);
    bowl(p, x + look * 11, 80);
  }
  // Carrots and tomatoes for tomorrow.
  part(p, (l) => { for (const x of [225, 233, 241]) l.oval(x, 101, 3, 3, rust[4]).rect(x - 1, 99, 2, 1, rust[6]); for (const x of [229, 237, 246]) l.poly([[x - 2, 98], [x + 2, 98], [x + 1, 104], [x - 1, 104]], gold[3]).line([[x, 97], [x - 2, 93]], green[3]).line([[x, 97], [x + 2, 93]], green[4]); l.rect(219, 103, 33, 9, earth[4]).rect(219, 103, 33, 1, earth[6]).rect(219, 107, 33, 1, earth[1]); }, ink);
  return p;
};
