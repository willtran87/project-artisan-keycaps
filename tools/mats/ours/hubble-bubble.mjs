// Our own: the cauldron on its night off, let out to the toads.
import { Pic, bands, hash, noise, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'Toads having a bubble bath in a cauldron, stirred by a witch, with her stockings on the line.';

const ink = '#2d252e', night = '#443743', plum = '#5f4652', rose = '#c99596', dusk = '#a86f6f', wine = '#874f57', blush = '#e0b3ae', cream = '#f5dfd2', gold = shades('#ab7946'), amber = '#e6b05c', moss = shades('#7f8a5a'), mud = shades('#94804f'), iron = ['#1f1920', '#2d252e', '#443743', '#5f4f5c', '#80697a'], skin = '#e9bfa6';

/** A toad looking over the edge. `cap` is what it has on its head. */
function toad(p, x, y, tone, cap) {
  part(p, (l) => {
    l.oval(x, y + 4, 9, 7, tone[4]).oval(x - 5, y - 3, 3, 3, tone[4]).oval(x + 5, y - 3, 3, 3, tone[4]);
    l.each((c, u, v) => (u > x + 5 && v > y ? tone[2] : u < x - 5 && v < y + 4 ? tone[5] : c)).oval(x, y + 9, 5, 2, tone[6]);
    if (cap === 'cap') l.blob([[x - 6, y - 5], [x - 5, y - 11], [x, y - 13], [x + 5, y - 11], [x + 6, y - 5]], cream).line([[x - 6, y - 5], [x + 6, y - 5]], rose).dots([[x - 3, y - 9], [x + 1, y - 10], [x + 3, y - 7]], wine);
    if (cap === 'foam') l.oval(x, y - 6, 5, 3, cream).oval(x + 2, y - 9, 3, 2.4, cream).oval(x - 1, y - 8, 2, 2, '#ffffff');
  }, ink);
  for (const s of [-5, 5]) p.oval(x + s, y - 3, 1.6, 1.6, amber).rect(x + s - 1, y - 3, 3, 1, ink);
  p.curve([[x - 5, y + 4], [x, y + 6], [x + 5, y + 4]], ink).dot(x - 1, y + 1, tone[2]).dot(x + 1, y + 1, tone[2]);
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#b98084', '#c28b8d', rose, '#d4a4a2', blush, '#ecc9bd'], (x, y) => y / 74, { soft: 0.7 }));
  // An evening sky with long clouds, and a wood along the bottom of it.
  for (const [x, y, n] of [[10, 14, 60], [36, 18, 70], [120, 9, 44], [146, 13, 60], [206, 22, 40]]) p.rect(x, y, n, 2, blush).rect(x + 8, y - 1, n - 22, 1, '#ecc9bd').rect(x + 5, y + 2, n - 8, 1, '#d4a4a2');
  hills(p, 58, 9, 40, '#c08a88', 3);
  for (let i = 0; i < 46; i++) { const x = i * 6 - 4 + hash(i, 1, 2, 1) * 4, r = 5 + hash(i, 2, 2, 1) * 5; p.oval(x, 68 - r * 0.7, r * 0.7, r, dusk).rect(x, 66, 1, 10, wine); }
  hills(p, 76, 3, 50, (x, y, top) => (y === top ? moss[5] : bands([moss[4], moss[3], moss[3], moss[2]], (a, b) => (b - 74) / 38, { soft: 0.6 })(x, y)), 6);
  for (let i = 0; i < 60; i++) { const x = Math.floor(hash(i, 1, 8, 1) * w), y = 82 + Math.floor(hash(i, 2, 8, 1) * 30); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? moss[1] : moss[5]); }

  // Her house on the right: it leans because it wants to.
  part(p, (l) => l.poly([[236, 24], [234, 10], [243, 9], [244, 26]], wine).rect(232, 8, 13, 3, plum), ink);
  for (const [x, y, r] of [[240, 3, 3], [247, 0, 4], [255, -2, 5]]) p.oval(x, y, r, r * 0.8, cream);
  part(p, (l) => l.poly([[206, 50], [262, 46], [262, 96], [212, 94]], cream).poly([[206, 50], [212, 50], [217, 94], [212, 94]], ink).line([[206, 72], [262, 70]], ink, 2).line([[242, 50], [244, 95]], ink, 2), ink);
  part(p, (l) => l.poly([[216, 94], [214, 70], [219, 62], [226, 61], [232, 68], [233, 95]], gold[3]).line([[221, 63], [222, 94]], gold[1]).line([[227, 63], [228, 94]], gold[1]).oval(230, 80, 1, 1, amber), ink);
  part(p, (l) => l.oval(253, 60, 6, 6, amber).line([[253, 54], [253, 66]], ink).line([[247, 60], [259, 60]], ink), ink);
  const roof = part(p, (l) => l.poly([[196, 56], [210, 38], [222, 24], [240, 18], [250, 4], [264, 6], [264, 50], [232, 50], [210, 57]], plum), ink);
  roof.each((c, x, y) => (c === ink ? c : (y + Math.round(x * 0.12)) % 7 === 0 ? night : (x + ((y + Math.round(x * 0.12)) % 14 < 7 ? 0 : 4)) % 8 === 0 ? night : y < 58 - (x - 196) * 1.05 ? '#80697a' : c));
  p.put(roof);

  // The washing line, from an old tree on the left.
  part(p, (l) => l.line([[10, 100], [13, 70], [8, 44], [14, 22], [10, -2]], plum, [13, 9, 8, 7, 6]).line([[12, 42], [26, 28], [40, 26]], plum, [5, 3, 1]).line([[12, 24], [28, 8], [44, 6]], plum, [5, 3, 1]).line([[9, 50], [-2, 38]], plum, 4), ink);
  p.line([[8, 98], [10, 70], [6, 46], [11, 22]], '#80697a', 2).oval(14, 60, 2, 3, ink);
  for (const [x, y] of [[30, 6], [42, 2], [22, 2], [38, 24], [28, 27], [4, 5]]) p.oval(x, y, 7, 4, wine).oval(x - 1, y - 1, 5, 2, dusk);
  const rope = (x) => 32 + 9 * Math.sin(((x - 16) / 72) * Math.PI) - (x - 16) * 0.05;
  part(p, (l) => l.rect(88, 28, 3, 62, gold[3]), ink);
  p.line(Array.from({ length: 73 }, (_, i) => [16 + i, rope(16 + i)]), ink);
  for (const [k, x] of [26, 40].entries()) part(p, (l) => { const y = Math.round(rope(x)); l.rect(x, y, 6, 26, cream).blob([[x, y + 22], [x + 6, y + 22], [x + 12, y + 26], [x + 11, y + 30], [x + 1, y + 30]], cream).each((c, u, v) => ((v - y) % 6 < 3 ? (k ? ink : wine) : c)); }, ink);
  part(p, (l) => { const y = Math.round(rope(62)); l.poly([[56, y], [80, y - 1], [84, y + 25], [54, y + 26]], ink).poly([[56, y], [80, y - 1], [81, y + 4], [56, y + 5]], night).line([[63, y + 6], [61, y + 25]], night).line([[74, y + 6], [76, y + 25]], night); }, '#80697a');
  for (const x of [27, 31, 41, 45, 58, 78]) p.rect(x, rope(x) - 2, 1, 4, amber);

  // The fire and the pot.
  p.oval(142, 107, 48, 5, moss[1]);
  for (const [a, b, c, d] of [[108, 108, 134, 102], [176, 108, 148, 102], [124, 110, 160, 107]]) part(p, (l) => l.line([[a, b], [c, d]], gold[2], 4).line([[a, b - 1], [c, d - 1]], gold[4]), ink);
  const pot = part(p, (l) => { l.rect(114, 94, 6, 12, iron[1]).rect(165, 94, 6, 12, iron[1]).blob([[104, 58], [180, 58], [186, 74], [178, 92], [158, 101], [126, 101], [106, 92], [98, 74]], iron[2]); }, iron[0]);
  pot.each((c, x, y) => (c === iron[0] || c === iron[1] ? c : ((x - 130) / 46) ** 2 + ((y - 72) / 24) ** 2 > 1 ? iron[1] : ((x - 122) / 14) ** 2 + ((y - 74) / 10) ** 2 < 1 ? iron[3] : c));
  p.put(pot).curve([[108, 68], [106, 76], [110, 84]], iron[4], 2);
  part(p, (l) => { for (const [x, y] of [[122, 92], [131, 97], [142, 95], [153, 97], [162, 91]]) l.blob([[x - 7, 107], [x - 5, 101], [x, y - 2], [x + 5, 101], [x + 7, 107]], '#c2603f').blob([[x - 3, 107], [x - 2, 103], [x, y + 5], [x + 2, 103], [x + 3, 107]], amber); }, ink);
  toad(p, 113, 41, moss, 'cap'); toad(p, 142, 37, mud, 'foam'); toad(p, 128, 48, mud, 0); toad(p, 156, 48, moss, 'foam');
  part(p, (l) => l.rect(98, 58, 88, 6, iron[3]).rect(98, 58, 88, 1, iron[4]).rect(98, 63, 88, 1, iron[1]), iron[0]);
  // Foam, over the edge as usual.
  part(p, (l) => { for (const [x, y, r] of [[100, 57, 6], [109, 59, 6], [119, 61, 6], [128, 64, 7], [138, 60, 6], [147, 61, 6], [156, 63, 6], [166, 59, 6], [176, 58, 7], [184, 60, 5], [126, 71, 4], [178, 66, 4]]) l.oval(x, y, r, r * 0.85, cream); l.each((c, x, y) => (noise(x / 5, y / 4, 3) < 0.4 ? blush : c)); }, dusk);
  for (const [x, y] of [[104, 54], [123, 58], [142, 57], [161, 60], [178, 54]]) p.rect(x, y, 3, 1, '#ffffff').dot(x, y + 1, '#ffffff');

  // The witch, who stirs. She was asked for lavender.
  part(p, (l) => l.line([[168, 62], [181, 30]], gold[3], 3), ink);
  p.line([[167, 62], [180, 31]], gold[5]);
  part(p, (l) => l.blob([[188, 72], [193, 62], [203, 61], [210, 70], [216, 108], [184, 109]], plum).each((c, x) => (x > 208 ? night : c)).poly([[194, 70], [203, 68], [207, 104], [192, 105]], wine).rect(189, 107, 8, 4, ink).rect(203, 107, 8, 4, ink), '#1f1920');
  p.line([[196, 72], [195, 104]], dusk).line([[203, 74], [204, 104]], plum);
  part(p, (l) => l.oval(197, 53, 7, 7, skin).poly([[190, 53], [184, 57], [191, 58]], skin).blob([[199, 45], [207, 47], [210, 60], [206, 68], [202, 60], [201, 50]], '#b98f8c'), ink);
  p.rect(193, 52, 2, 2, ink).line([[191, 49], [195, 50]], ink).curve([[190, 60], [194, 61], [196, 58]], ink).oval(197, 56, 1.4, 1, rose);
  part(p, (l) => l.poly([[180, 48], [214, 44], [214, 47], [181, 51]], night).poly([[188, 47], [194, 32], [202, 24], [212, 22], [206, 29], [207, 45]], night).poly([[189, 45], [206, 42], [207, 45], [188, 48]], amber), ink);
  p.line([[193, 38], [201, 27]], '#80697a');
  part(p, (l) => l.line([[204, 69], [192, 72], [174, 60]], '#80697a', [7, 6, 5]).line([[204, 71], [192, 74], [175, 62]], plum, [4, 3, 1]).oval(172, 57, 2.6, 2.6, skin).line([[198, 67], [187, 64], [178, 53]], '#80697a', [6, 6, 5]).oval(176, 50, 2.6, 2.6, skin), '#1f1920');

  // Bubbles on their way up.
  for (const [x, y, r] of [[98, 40, 5], [106, 22, 4], [132, 16, 6], [152, 22, 3], [164, 10, 4], [192, 14, 5], [92, 12, 3], [118, 6, 3], [176, 5, 3], [70, 16, 4], [56, 9, 2], [150, 5, 2]]) { p.ring(x, y, r, r, cream); if (r > 3) p.line([[x - r + 2, y - 1], [x - 1, y - r + 2]], '#ffffff').dot(x + r - 2, y + 1, cream); }
  // Toadstools, and the next guest with a towel.
  for (const [x, y, r] of [[232, 108, 5], [243, 104, 7], [254, 110, 5], [86, 109, 4]]) part(p, (l) => l.rect(x - 1, y - 3, 3, 7, cream).oval(x, y - 4, r, r * 0.7, '#a5423f').each((c, u, v) => (v > y - 3 && Math.abs(u - x) > 2 ? null : c)).rect(x - 3, y - 7, 2, 2, cream).rect(x + 1, y - 5, 2, 2, cream), ink);
  toad(p, 44, 94, moss, 'cap');
  part(p, (l) => l.blob([[34, 102], [44, 105], [55, 102], [56, 111], [33, 111]], rose).line([[36, 106], [54, 106]], cream), ink);
  part(p, (l) => l.poly([[61, 95], [75, 95], [73, 109], [63, 109]], (x) => (x > 71 ? gold[2] : x < 64 ? gold[5] : gold[3])).rect(62, 99, 13, 1, iron[3]).rect(63, 105, 11, 1, iron[3]).oval(68, 94, 6, 2, cream).line([[69, 93], [75, 86]], gold[4], 2).rect(74, 83, 4, 4, cream), ink);
  return p;
};
