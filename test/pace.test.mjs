// The two stories take their time, and the key to the next scene comes up with the last word on this one. story.js needs a page,
// so what it does is read from the text here, and the times come from pace.js.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LONGEST, PACES, spoken, TEMPO } from '../src/story/pace.js';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('the words come one at a time, with a pause after every sentence', () => {
  const pace = { word: 100, stop: 400 }, { starts, last } = spoken('One key. Is it yours? Yes.', pace);
  assert.deepEqual(starts, [0, 100, 600, 700, 800, 1300]);
  assert.equal(last, 1300);
  assert.ok(PACES.closing.word > PACES.opening.word && PACES.closing.stop > PACES.opening.stop, 'the end is slower than the beginning');
  for (const { word, stop } of Object.values(PACES)) assert.ok(word >= 100 && stop >= 300);
});

test('nobody has to wait for ever', () => {
  // The longest scene has to be over well before the key comes by itself.
  for (const f of ['opening', 'closing']) for (const [, text] of read(`src/story/${f}.js`).matchAll(/text: \(\) => [`']((?:[^`'\\]|\\.)+)/g)) assert.ok(spoken(text, PACES[f]).last + 4000 < LONGEST, text);
});

test('the key to the next scene comes with the last word on this one, no sooner and no later', () => {
  const story = read('src/story/story.js'), css = read('styles/opening.css');
  assert.match(story, /function next\(\) \{\s+if \(now\.at === null \|\| !now\.settled\) return;/);
  assert.match(story, /disabled: !now\.settled/);
  assert.match(css, /\.telling \.key\.accent:disabled \{ opacity: 0; \}/);
  // It waits for the words, for what somebody says, for a walk and for the next step, and for nothing after that.
  for (const from of [/busy\(now, hold \+ last\)/, /busy\(now, wait\)/, /now\.walking = true/, /now\.ahead = last - step/, /left = now\.until - time;/]) assert.match(story, from);
  // They come up side by side, so one takes as long as the other.
  const [, word] = css.match(/\.story \.word \{ animation: spoken calc\(([\d.]+)s \* var\(--tempo\)\) calc\(var\(--at\) \*/), [, key] = css.match(/\.telling \.key\.accent \{[^}]*transition: opacity calc\(([\d.]+)s \* var\(--tempo\)\)/);
  assert.equal(key, word);
});

test('what the style sheet moves on a scene is over by its last word', () => {
  const css = read('styles/opening.css'), after = (rule) => { const [, long, wait] = css.match(new RegExp(`${rule} \\{ animation: \\w+ calc\\(([\\d.]+)s \\* var\\(--tempo\\)\\) calc\\(([\\d.]+)s \\*`)); return (Number(long) + Number(wait)) * 1000; };
  const told = (f, id) => { const [, hold, text] = read(`src/story/${f}.js`).match(new RegExp(`id: '${id}'[^\\n]*hold: (\\d+)[\\s\\S]*?text: \\(\\) => [\`'](.+)[\`'],\\n`)); return Number(hold) + spoken(text, PACES[f]).last; };
  assert.ok(told('opening', 'want') >= after('\\.fresh \\.theone::after') && told('closing', 'after') >= after('\\.fresh \\.theone::after'));
  assert.ok(told('opening', 'first') >= 2500 + 300 && told('closing', 'lights') >= 3000 + 6400 * 0.75);        // the name of the cap, and the last row of lights
});

test('one tempo is behind all of it, so that nothing gets out of step', () => {
  assert.ok(TEMPO > 0.5 && TEMPO <= 1.5);
  const story = read('src/story/story.js'), play = read('src/play.js'), css = read('styles/opening.css');
  assert.match(story, /unseen\(\) \+ ms \* TEMPO/);
  assert.match(story, /'--tempo': TEMPO/);
  // Both stories get timers that go by it, and don't set a time of their own for a sound.
  assert.equal(play.match(/later: \(ms, f\) => later\(ms \* TEMPO, f\)/g).length, 2);
  for (const f of ['opening', 'closing']) assert.doesNotMatch(read(`src/story/${f}.js`), /thock\(\{ at:/);
  // What a scene waits for in the style sheet goes by it as well.
  for (const move of ['lightsout', 'pushed', 'leanin', 'circled', 'struggle', 'rip', 'popout', 'touchdown']) assert.match(css, new RegExp(`animation: ${move} [^;]*var\\(--tempo\\)`), move);
});
