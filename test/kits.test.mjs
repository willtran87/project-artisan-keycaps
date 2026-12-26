import test from 'node:test';
import assert from 'node:assert/strict';
import { KITS, contrast, paletteOf } from '../src/season/kits.js';

test('text is readable in every keyset (WCAG AA, 4.5 to 1)', () => {
  for (const kit of KITS) {
    const p = paletteOf(kit);
    for (const place of ['desk', 'panel', 'label']) for (const tone of ['ink', 'soft', 'good', 'bad']) {
      const c = contrast(p[place].bg, p[place][tone]);
      assert.ok(c >= 4.5, `${kit.name}: ${tone} text on the ${place} is ${c.toFixed(2)} to 1`);
    }
    for (const [name, { face, ink }] of Object.entries(p.keys)) {
      const c = contrast(face, ink);
      assert.ok(c >= 4.5, `${kit.name}: legend on the ${name} keys is ${c.toFixed(2)} to 1`);
    }
  }
});
