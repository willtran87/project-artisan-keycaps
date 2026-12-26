// Our own: a cat at a full drum kit, and one that sleeps through all of it.
import { Pic, bands, mix, shades, smooth } from '../kit.mjs';
import { cloud, part } from '../bits.mjs';

export const shows = 'A striped cat drumming with three sticks, one held in its tail, while a kitten sleeps in a guitar case.';

const sky = shades('#99b0c7'), pale = '#cde3f1', ink = '#25366f', white = '#f6fafd', mist = '#b4cbdf', soft = '#dcecf6', steel = '#6f8bb0', blue = '#4c66a3', gold = '#f5dd9d', gold2 = '#dcb878', rose = '#eeb0bb', coat = '#a3bbd8', coat2 = '#86a1c6';
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

export default (w, h) => {
  // The wall, papered in wide stripes, and boards along its foot.
  const p = new Pic(w, h, (x) => (x % 26 < 13 ? pale : '#c3dbec'));
  p.rect(0, 80, w, 40, sky[4]).rect(0, 77, w, 3, white).rect(0, 80, w, 1, steel);
  for (let y = 87, k = 0; y < h; y += 7, k++) { p.rect(0, y, w, 1, sky[3]); for (let x = 12 + (k % 2) * 26; x < w; x += 52) p.rect(x, y - 6, 1, 6, sky[3]); }

  // A window with the afternoon in it.
  part(p, (l) => {
    l.rect(24, 10, 62, 46, white).rect(28, 14, 54, 38, bands(['#a9cbe6', '#bcd8ec', pale], (x, y) => (y - 14) / 38, { soft: 0.5 }));
    const c = l.layer(); cloud(c, 48, 34, 32, [white, soft], null, 2); cloud(c, 74, 46, 26, [white, soft], null, 5); l.put(c, 0, 0, { only: (x, y) => x > 27 && x < 82 && y > 13 && y < 52 });
    l.rect(54, 14, 2, 38, white).rect(28, 32, 54, 2, white).rect(20, 56, 70, 4, white).rect(20, 59, 70, 1, mist);
  }, ink);
  // Two records on the wall, and a shelf with a plant.
  for (const [x, y] of [[106, 20], [244, 18]]) part(p, (l) => l.oval(x, y, 9, 9, blue).ring(x, y, 7, 7, ink).oval(x, y, 3, 3, x < 200 ? rose : gold).dot(x, y, ink), ink);

  // The amplifier on the right wall side.
  part(p, (l) => { l.rect(236, 50, 30, 44, blue).rect(236, 50, 30, 2, sky[4]).rect(239, 60, 24, 30, steel); for (let y = 62; y < 90; y += 3) for (let x = 240 + (y % 2); x < 262; x += 3) l.dot(x, y, blue); for (const x of [241, 246, 251, 256]) l.rect(x, 54, 2, 2, gold); }, ink);

  // A round rug.
  part(p, (l) => l.oval(176, 105, 78, 11, white).oval(176, 105, 73, 9, rose).oval(176, 105, 66, 7, soft), steel);

  // The guitar case, open, and who lives in it now.
  part(p, (l) => { const lid = (k) => [[10 + k, 100], [9 + k, 82], [14 + k, 70 + k], [28, 63 + k], [42 - k / 2, 68 + k], [50, 74 + k], [60, 70 + k], [72 - k, 75 + k], [77 - k, 85 + k], [98, 86 + k], [112 - k, 84 + k], [114 - k, 100]]; l.poly(smooth(lid(0), true, 6), blue).rim(() => sky[4]); on(l, (t) => t.poly(smooth(lid(4), true, 6), rose)); }, ink);
  part(p, (l) => { // The kitten: a loaf with its head on the rim.
    l.blob([[34, 100], [34, 88], [44, 80], [60, 79], [74, 84], [80, 94], [78, 102]], white);
    on(l, (t) => t.blob([[50, 76], [66, 74], [72, 84], [62, 90], [52, 86]], steel).blob([[72, 104], [74, 92], [84, 88], [84, 104]], mist));
  }, ink);
  part(p, (l) => {
    l.poly([[22, 88], [20, 73], [31, 81]], steel).poly([[35, 81], [46, 73], [45, 88]], white).blob([[21, 90], [25, 83], [33, 80], [41, 83], [46, 90], [42, 98], [33, 100], [25, 98]], white);
    on(l, (t) => t.blob([[16, 90], [18, 76], [32, 78], [32, 86], [26, 91]], steel));
    l.poly([[23, 82], [23, 77], [27, 81]], rose).poly([[39, 81], [43, 77], [43, 82]], rose);
  }, ink);
  p.curve([[24, 90], [26, 92], [29, 90]], ink).curve([[37, 90], [40, 92], [42, 90]], ink).rect(32, 92, 3, 1, ink).line([[33, 93], [33, 95]], ink);
  part(p, (l) => { l.blob([[8, 98], [30, 99], [48, 101], [68, 99], [98, 98], [114, 98], [113, 106], [98, 107], [80, 111], [48, 108], [22, 111], [10, 107]], blue).rim(() => sky[4]); l.rect(27, 102, 4, 4, gold).rect(72, 102, 4, 4, gold); on(l, (t) => t.rect(100, 95, 3, 14, steel)); }, ink);

  // Stands of the two cymbals.
  for (const [x, y] of [[130, 46], [224, 40]]) p.line([[x, y], [x, 98]], ink, 2).line([[x, 92], [x - 8, 103]], ink).line([[x, 92], [x + 9, 103]], ink);

  // The tail, up and round, with a stick of its own.
  p.line([[119, 23], [135, 43]], ink, 3).line([[119, 23], [135, 43]], gold);
  part(p, (l) => { l.line(smooth([[160, 78], [146, 72], [138, 56], [140, 38], [130, 28], [122, 30]]), coat, [9, 8, 7, 6, 6]); l.each((c, x, y) => (y < 34 && x < 130 ? white : (x + y * 2) % 22 < 6 ? blue : c)); }, ink);

  // The drummer: back, arms, head.
  part(p, (l) => { l.blob([[156, 90], [156, 62], [164, 50], [180, 46], [196, 50], [204, 62], [204, 90]], coat); on(l, (t) => { t.blob([[166, 48], [152, 48], [152, 92], [164, 92], [161, 66]], coat2).blob([[170, 46], [190, 46], [192, 70], [180, 80], [168, 70]], white); for (const y of [58, 66]) t.poly([[154, y - 3], [164, y], [154, y + 3]], blue).poly([[208, y - 3], [196, y], [208, y + 3]], blue); }); }, ink);
  part(p, (l) => {
    l.poly([[157, 31], [156, 9], [172, 19]], coat2).poly([[188, 19], [204, 9], [203, 31]], coat);
    l.blob([[153, 34], [157, 24], [168, 18], [180, 17], [192, 18], [203, 24], [207, 34], [203, 45], [193, 51], [180, 52], [167, 51], [157, 45]], coat);
    on(l, (t) => { t.blob([[160, 20], [146, 20], [148, 54], [170, 54], [159, 44]], coat2).blob([[166, 54], [165, 44], [172, 38], [180, 36], [188, 38], [195, 44], [194, 54]], white); for (const [x, n] of [[173, 23], [180, 26], [187, 23]]) t.rect(x - 1, 16, 3, n - 16, blue); for (const s of [-1, 1]) t.poly([[180 + s * 30, 34], [180 + s * 19, 37], [180 + s * 30, 38]], blue).poly([[180 + s * 30, 41], [180 + s * 20, 42], [180 + s * 30, 45]], blue); });
    l.poly([[160, 26], [160, 15], [168, 21]], rose).poly([[192, 21], [200, 15], [200, 26]], rose);
  }, ink);
  // Eyes shut, mouth open: this is the good part.
  p.curve([[164, 35], [168, 31], [172, 35]], ink).curve([[188, 35], [192, 31], [196, 35]], ink).rect(178, 36, 5, 2, ink).dot(180, 38, ink);
  p.curve([[173, 39], [176, 41], [180, 39], [184, 41], [187, 39]], ink); part(p, (l) => l.blob([[176, 42], [184, 42], [183, 47], [180, 49], [177, 47]], rose), ink);

  // The kit. First the floor tom and the big drum.
  const drum = (l, x, y, a, b, c) => { l.rect(x - a, y, a * 2 + 1, b, c[1]).rect(x - a, y, 3, b, c[0]).rect(x + a - 3, y, 4, b, c[2]); l.oval(x, y + b, a, a * 0.28, c[1]).oval(x, y, a, a * 0.3, white).ring(x, y, a, a * 0.3, gold2); for (const i of [-0.6, 0, 0.6]) l.rect(x + i * a, y + a * 0.3 + 2, 2, 5, gold); };
  const shell = [blue, '#7fa6cf', '#a9cbe6'];
  part(p, (l) => { l.line([[208, 90], [206, 108]], steel, 2).line([[232, 90], [234, 108]], steel, 2); drum(l, 220, 76, 15, 22, shell); }, ink);
  part(p, (l) => { l.line([[158, 98], [150, 110]], steel, 2).line([[202, 98], [210, 110]], steel, 2); l.oval(180, 88, 24, 24, blue).oval(180, 88, 21, 21, gold2).oval(180, 88, 19, 19, white); on(l, (t) => t.oval(176, 92, 18, 18, (x, y) => (Math.hypot(x - 180, y - 88) < 19.3 && Math.hypot(x - 184, y - 84) > 19 ? mist : null))); }, ink);
  // A paw print on its skin.
  p.oval(180, 92, 6, 4.4, blue).oval(171, 86, 2, 2.6, blue).oval(177, 81, 2, 3, blue).oval(184, 81, 2, 3, blue).oval(190, 86, 2, 2.6, blue);
  for (const x of [162, 198]) part(p, (l) => drum(l, x, 58, 13, 12, shell), ink);

  // The cymbals: the left one was just hit.
  part(p, (l) => l.oval(130, 46, 17, 3, gold, 0.22).oval(133, 48, 13, 1.4, gold2, 0.22).rect(128, 42, 5, 3, gold2), ink);
  part(p, (l) => l.oval(226, 40, 18, 3, gold, -0.12).oval(229, 41, 13, 1.4, gold2, -0.12).rect(224, 36, 5, 3, gold2), ink);
  for (const [a, b, c, d] of [[108, 40, 102, 37], [108, 48, 101, 50], [146, 40, 150, 36], [114, 54, 109, 59]]) p.line([[a, b], [c, d]], ink);

  // Two paws with a stick each, one up and one down.
  p.line([[148, 40], [154, 60]], ink, 3).line([[148, 40], [154, 60]], gold);
  part(p, (l) => l.line(smooth([[160, 66], [150, 64], [151, 56]]), coat2, [8, 7, 6]).oval(151, 55, 4, 4, white), ink);
  p.line([[188, 55], [212, 62]], ink, 3).line([[188, 55], [212, 62]], gold);
  part(p, (l) => l.line(smooth([[203, 68], [213, 70], [213, 62]]), coat, [8, 7, 6]).oval(212, 62, 4, 4, white), ink);
  // Turned round, so that the light falls in from the left. Then the snoring, which has to be read.
  const q = p.layer().put(p, 0, 0, { flip: true });
  return q.line([[172, 69], [176, 69], [172, 73], [176, 73]], ink).line([[160, 61], [166, 61], [160, 67], [166, 67]], ink);
};
