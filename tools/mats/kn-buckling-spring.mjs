// After the drawings of US patent 4,118,611 of 1978: one key of an IBM keyboard, cut open and pressed down in four steps.
import { arrow, cut, faint, ink, mid, paper, part, say, sheet, tint } from './patent.mjs';

// The patent's own drawing is measured in finer steps than our dots. K is how many dots one of them is.
const K = 0.112;
// The turns of the spring from the top to the bottom: middle, and how far each one leans. First at rest, then buckled.
const REST = [[312, 248, 8], [318, 275, 6], [321, 305, 5], [323, 338, 3], [325, 370, 2], [324, 402, 0], [320, 437, -1], [318, 470, -3], [314, 500, -5], [308, 525, -6]];
const BENT = [[343, 286, 9], [352, 310, 9], [364, 332, 9], [376, 354, 8], [387, 378, 5], [394, 403, 3], [394, 427, -2], [384, 452, -6], [368, 474, -8], [348, 500, -9]];

export default (w, h) => {
  const p = sheet(w, h);
  [[8, 0, 0], [71, 15, 0.2], [134, 34, 0.62], [197, 53, 1]].forEach(([left, down, bend], step) => {
    const at = (x, y) => [left + (x - 115) * K, 31 + (y - 60) * K], go = (list, dy = 0) => list.map(([x, y]) => at(x, y + dy));
    // The board at the bottom, with its three contacts.
    part(p, go([[115, 595], [610, 595], [610, 638], [115, 638]]), cut(tint, ink, 5, 1));
    for (const [a, b] of [[222, 272], [315, 395], [432, 503]]) p.poly(go([[a, 604], [b, 604], [b, 616], [a, 616]]), ink);
    // The housing: a tube on a plate.
    const wall = cut(faint, mid, 4, -1);
    part(p, go([[192, 548], [213, 548], [213, 595], [192, 595]]), wall); part(p, go([[547, 548], [568, 548], [568, 595], [547, 595]]), wall);
    part(p, go([[115, 515], [196, 515], [196, 345], [208, 285], [224, 285], [224, 548], [115, 548]]), wall);
    part(p, go([[610, 515], [440, 515], [440, 345], [428, 285], [411, 285], [411, 548], [610, 548]]), wall);
    // The inside of the tube, and the rocker that the spring stands on. It tips over when the spring gives way.
    p.poly(go([[232, 300], [404, 300], [404, 540], [232, 540]]), paper);
    const rocker = bend > 0.5 ? [[243, 552], [305, 560], [318, 522], [340, 522], [352, 562], [556, 560], [556, 580], [375, 580], [243, 566]] : [[222, 570], [286, 570], [298, 532], [318, 532], [328, 567], [533, 550], [535, 568], [345, 580], [222, 580]];
    part(p, go(rocker), '#f3f8fa');
    // The cap and the stem inside it, which go down together.
    part(p, go([[218, 110], [420, 60], [440, 130], [456, 200], [468, 290], [475, 365], [452, 365], [443, 222], [412, 222], [412, 190], [224, 190], [224, 218], [198, 218], [176, 365], [157, 365], [176, 250], [198, 165]], down), cut(tint, ink, 6, -1, 2));
    part(p, go([[224, 190], [412, 190], [412, 330], [388, 330], [388, 256], [330, 214], [290, 236], [248, 268], [248, 455], [224, 455]], down), cut('#f3f8fa', mid, 4, 1));
    // The spring.
    REST.forEach(([x, y, lean], i) => {
      const [u, v, to] = BENT[i], cx = x + (u - x) * bend, cy = y + down * (1 - i / 9) * (1 - bend) + (v - y) * bend, l = lean + (to - lean) * bend, [a, b] = at(cx, cy);
      p.line([[a - 2.6, b + l * 0.11], [a + 2.6, b - l * 0.11]], ink, 1);
    });
    // What the finger does, and how far.
    if (step) { arrow(p, at(318, -45), at(318, 50 + down)); say(p, 'FORCE', left + 1, 17); }
    const [, top] = at(0, 220), [, now] = at(0, 220 + down), [, stop] = at(0, 285), far = left + 47;
    p.line([[far - 3, stop], [far + 9, stop]], mid); p.line([[far - 3, now], [far + 9, now]], mid); if (step) for (let x = far - 3; x < far + 9; x += 2) p.dot(x, top, mid);
    arrow(p, [far + 6, now - 7], [far + 6, now - 1]); arrow(p, [far + 6, stop + 7], [far + 6, stop + 1]);
    say(p, `FIG. 1${'ABCD'[step]}`, left + 16, 102);
  });
  return p;
};
