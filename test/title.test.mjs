// The name of a cap, typed out in keycaps at the top of its page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { breakName } from '../src/ui/pixels.js';
import { SHAPES } from '../src/ui/frame.js';

const width = (words, size) => words.length * size * 0.56, squash = (s) => s.replace(/\s+/g, '');
const at = (shape, name) => breakName(name, SHAPES[shape].words, SHAPES[shape].long, 4, width);

const LONG = [
  'I am the lucid dream, the monster in your nightmares, the Fiend of a Thousand Faces, Cower before my true form BOW DOWN BEFORE THE GOD OF DEATH',
  'Royal Midnight (One sold in charity auction, general release one day)',
  'With Love (Anonymous Variant; Paid for by community donations; raffled for free, 20 Variations)',
  'Topre - Montana Gold CMY Second Freebie So I Didn\'t Come Up With A Formal Name For It Black',
  'Probably Pears’ Favorite Color Combination, Blue and Orange (BKMCaps Cast)',
  'Royal Wild Flower (1/1 cap given away in Discord)',
  'Just Give Me The Dang Ice Cream Harold',
];

test('a long name keeps every word, in keycaps big enough to read', () => {
  for (const shape of ['wide', 'tall']) for (const name of LONG) {
    const { front, rest, scale } = at(shape, name);
    assert.equal(squash(front + rest), squash(name));
    assert.ok(scale >= SHAPES[shape].long.least, `${shape}: ${name} at ${scale}`);
  }
});

test('a long name comes apart where you would pause, and never inside brackets', () => {
  for (const shape of ['wide', 'tall']) {
    assert.deepEqual(LONG.slice(1, 3).map((n) => at(shape, n).front), ['Royal Midnight', 'With Love']);
    assert.equal(at(shape, 'Royal Wild Flower (1/1 cap given away in Discord)').rest, '(1/1 cap given away in Discord)');
    assert.equal(at(shape, 'Night Hunter - Deadpool - Crimson Pop').front, 'Night Hunter');
  }
});

test('the names with nowhere to pause still come out big enough to read', () => {
  const front = (name) => at('tall', name).front;
  assert.equal(front('GreenBay-One-Handed-Resin-Packer'), 'GreenBay-One-');
  assert.equal(front('1Tree2TreePinkonBlueTree'), '1Tree2Tree');
  assert.equal(front('(WoW Villains Commission)(Bonus Unidentified Cap)'), '(WoW Villains Commission)');
  assert.equal(at('tall', 'Supercalifragilisticexpialidocious'), null);
});
