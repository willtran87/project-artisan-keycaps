// The pattern of each week's desk mat, which fills the whole window behind the page.
import test from 'node:test';
import assert from 'node:assert/strict';
Object.assign(globalThis, { document: globalThis.document ?? { createElement: () => ({ style: {}, getContext: () => ({}) }), documentElement: {}, addEventListener() {} } });
const { matTone } = await import('../src/ui/pixels.js');
const { KITS } = await import('../src/season/kits.js');

test('no pattern stops halfway across a wide window', () => {
  const W = 512, H = 216, SIDE = 48;
  for (const kit of KITS) for (const cx of [180, 256, 400]) for (const t of [0, 7.3]) {
    const tone = matTone(kit, W, H, cx);
    // House Lights is a dark room with lamps in the middle, so there it is only dust.
    for (let x = 0; x + SIDE <= W; x += SIDE) for (let y = 0; y + SIDE <= H; y += SIDE) {
      const seen = new Set();
      for (let b = 0; b < SIDE; b++) for (let a = 0; a < SIDE; a++) seen.add(tone(x + a, y + b, t));
      if (kit.motif !== 'rays' && kit.motif !== 'beams') assert.ok(seen.size > 1, `${kit.name} is one plain block at ${x}, ${y}, with its middle at ${cx}`);
    }
  }
});
