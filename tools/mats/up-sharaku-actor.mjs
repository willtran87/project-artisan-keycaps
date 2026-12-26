// After Sharaku's Otani Oniji III as the Servant Edobei.
import { Pic, bands, shades } from './kit.mjs';

const mica = shades('#7c747b'), brick = shades('#b05340'), gold = '#eec673', olive = shades('#a39a55'), red = shades('#d95f52'), skin = '#fae2bf', tan = '#e6bd93', line = '#4a2b2c', ink = '#1f1d26', sheen = '#4a4a5a', white = '#fff4dc';

/** A shape with a line round it, on its own layer. */
function part(p, points, c, edge = ink) { const l = p.layer(); l.poly(points, c); if (edge) l.outline(edge); p.put(l); return l; }
/** A hand: the palm first, then fingers as lines that get thinner. The outline goes round all of it. */
function hand(p, palm, fingers, folds) {
  const l = p.layer();
  l.blob(palm, skin);
  for (const f of fingers) l.curve(f, skin, [4, 3.4, 2.4]);
  l.outline(line);
  p.put(l);
  for (const f of folds) p.curve(f, tan);
}

export default (w, h) => {
  const ground = new Pic(w, h, bands([mica[2], mica[3], mica[3], mica[3], mica[4]], (x, y) => (y + 14) / 128, { soft: 0.4 })), p = ground.layer();

  // The striped robe over his shoulder and arm.
  const dashes = (x, y) => (x % 4 === 0 && (y + (x % 8 ? 0 : 3)) % 7 < 4 ? gold : x + y * 0.5 < 60 ? brick[4] : brick[3]);
  part(p, [[82, 35], [70, 35], [60, 38], [50, 43], [41, 51], [35, 61], [30, 74], [26, 88], [23, 102], [60, 102], [64, 72]], dashes);
  p.curve([[54, 58], [47, 70], [44, 84], [45, 99]], ink).curve([[40, 68], [36, 82], [35, 99]], brick[1]);
  // The black robe under it, and the sash.
  part(p, [[62, 62], [92, 56], [94, 70], [90, 99], [52, 102], [54, 78]], ink);
  part(p, [[62, 71], [62, 86], [70, 92], [80, 94], [88, 89], [90, 94], [87, 98], [74, 97], [62, 99], [55, 94], [56, 82]], olive[4]);
  p.curve([[57, 92], [64, 96], [72, 95], [80, 96]], olive[2]).curve([[59, 82], [58, 88], [62, 92]], olive[2]);
  part(p, [[88, 90], [106, 90], [108, 102], [84, 102]], ink);
  // Its right front, with a red lining.
  part(p, [[93, 57], [101, 58], [103, 62], [104, 78], [97, 81], [94, 85], [90, 84], [90, 64]], (x, y) => (x < 95 ? (x % 3 === 0 && y % 6 < 4 ? gold : brick[3]) : (y * 2 + x) % 8 < 3 ? gold : brick[4]));
  part(p, [[96, 80], [104, 78], [105, 86], [98, 88]], ink);
  part(p, [[91, 63], [86, 69], [84, 77], [83, 85], [81, 91], [77, 95], [83, 95], [87, 89], [89, 82], [91, 76]], red[4]);
  p.curve([[90, 66], [88, 74], [87, 84], [83, 93]], red[3]);

  // Neck and chest.
  part(p, [[86, 34], [81, 44], [75, 56], [68, 68], [65, 80], [74, 80], [78, 69], [86, 60], [95, 56], [96, 34]], skin);
  p.curve([[90, 57], [81, 62], [75, 71]], tan);
  // The black collar, and the border of the robe with its rows of stitches.
  part(p, [[84, 36], [88, 34], [83, 44], [77, 56], [70, 68], [67, 79], [61, 79], [62, 72], [68, 62], [76, 47]], ink);
  part(p, [[74, 35], [83, 35], [79, 45], [72, 58], [63, 73], [58, 86], [54, 90], [54, 80], [58, 68], [66, 54]], (x, y) => { const u = Math.round(x + (y - 35) * 0.52 - (y > 70 ? (y - 70) * 0.12 : 0)); return (u === 76 || u === 77 || u === 80 || u === 81) && y % 3 ? gold : brick[3]; });
  // The crest on the shoulder.
  const crest = p.layer(); crest.oval(63, 50, 4.4, 4.4, white); crest.outline(ink); p.put(crest);
  p.rect(62, 47, 3, 2, gold).rect(60, 51, 2, 2, gold).rect(65, 51, 2, 2, gold).dot(63, 50, line);

  // Both hands, spread.
  hand(p, [[61, 79], [70, 77], [76, 79], [77, 85], [74, 89], [67, 89], [61, 86]], [[[73, 80], [78, 76], [82, 70]], [[74, 82], [80, 80], [87, 79]], [[74, 84], [80, 85], [86, 86]], [[73, 86], [78, 89], [83, 92]], [[70, 87], [73, 91], [76, 96]]], [[[73, 82], [68, 82]], [[73, 85], [69, 85]]]);
  hand(p, [[91, 84], [97, 82], [104, 84], [106, 89], [102, 94], [95, 94], [91, 91]], [[[95, 85], [95, 79], [98, 74]], [[103, 85], [107, 79], [110, 72]], [[104, 87], [111, 83], [117, 79]], [[105, 90], [112, 89], [119, 90]], [[103, 92], [109, 94], [115, 98]]], [[[103, 87], [98, 87]], [[103, 90], [99, 90]]]);

  // The head, thrust forward.
  const face = p.layer();
  face.poly([[92, 18], [111, 20], [112, 30], [113, 37], [114, 41], [114, 45], [112, 47], [112, 50], [111, 55], [108, 58], [101, 59], [94, 57], [86, 52], [84, 40], [86, 28]], skin);
  face.outline(line);
  p.put(face, 0, 0, { only: (x, y) => !(x < 96 && y > 36) || face.get(x, y) === skin });
  // Hair: a topknot folded over, and the front lock.
  const hair = p.layer();
  hair.poly([[87, 8], [89, 6], [95, 6], [98, 9], [104, 11], [109, 14], [112, 18], [112, 22], [109, 24], [104, 23], [97, 19], [97, 28], [95, 34], [93, 39], [92, 38], [93, 31], [90, 29], [88, 31], [87, 37], [85, 38], [85, 33], [83, 27], [83, 19], [81, 18], [79, 21], [77, 19], [77, 15], [81, 11]], ink);
  p.put(hair);
  for (const c of [[[80, 14], [85, 10], [92, 9]], [[83, 16], [88, 12], [95, 12]], [[100, 13], [106, 16], [110, 20]], [[99, 17], [104, 20], [108, 21]], [[86, 21], [86, 26], [88, 29]], [[94, 21], [94, 27], [93, 31]]]) p.curve(c, sheen);
  // The ear.
  p.curve([[90, 31], [92, 33], [92, 38], [90, 41], [88, 40]], line).curve([[89, 34], [90, 36], [89, 38]], tan);

  // The stare: slanting brows, small red-rimmed eyes set close, all pulled towards the nose.
  p.curve([[100, 28], [102, 26.4], [104, 28], [107, 30.6]], ink, 2.2).curve([[110, 30.6], [111, 28.4], [112, 27]], ink, 2);
  p.stamp(100, 32, `
    .KKK....
    rwwKKK..
    rwwKKwK.
    .rwwwwwK
    ..rrrr..`, { K: ink, w: white, r: red[4] });
  p.stamp(109, 32, `
    ...KK
    .KKwr
    KKKwr
    Kwwwr
    .rrr.`, { K: ink, w: white, r: red[4] });
  // The hooked nose, the pressed mouth, the jaw and the chin.
  p.curve([[108, 35], [109, 40], [112, 43], [112, 45], [110, 46], [107, 46], [106, 44]], line);
  p.curve([[90, 45], [92, 51], [97, 57]], tan);
  p.curve([[104, 41], [101, 44], [100, 47]], tan);
  p.line([[99, 52], [101, 50], [105, 49], [112, 49]], ink); p.dot(100, 51, ink);
  p.line([[104, 53], [108, 53]], tan);
  return ground.put(p, 9);
};
