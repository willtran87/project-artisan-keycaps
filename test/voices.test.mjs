// How people sound under their speech bubbles. No browser needed: only the plan of what is said, and how loud.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LONGEST, babble, strength, voiceOf } from '../src/sound/voices.js';
import { AFTER, OVERHEARD_ABOUT, VERDICT } from '../src/meetup/talk/sayings.js';
import { REGULARS } from '../src/season/community.js';

const LINES = [...AFTER.passed, ...AFTER.failed, 'Oh, a Keychron! That was my first one, too.', 'I put it where Esc was. ARE THERE MORE??', 'We met at the 24-hour Café, remember?', 'Hm.', '7'];

test('everything that can be said has a sound, one syllable after another, and none of it goes on too long', () => {
  assert.ok(LINES.length > 20 && OVERHEARD_ABOUT.failed.length && VERDICT.failed.length);
  for (const line of LINES) for (const who of ['you', ...REGULARS.slice(0, 6)]) {
    const said = babble(line, who);
    assert.ok(said.length, line);
    said.forEach((s, i) => {
      assert.ok([s.at, s.long, s.pitch, ...s.mouth].every(Number.isFinite) && s.long > 0.05 && s.long < 0.3 && s.pitch > 120 && s.pitch <= 760, `${who}: ${line}`);
      if (i) assert.ok(s.at >= said[i - 1].at + said[i - 1].long * 0.7, `${who}: ${line}`);
    });
    assert.ok(said.at(-1).at + said.at(-1).long <= LONGEST);
    assert.ok(babble(line, who, 1).length <= said.length && babble(line, who, 1).every((s) => s.at + s.long <= 1));
  }
  assert.deepEqual(babble('', 'you'), []);
  assert.deepEqual(babble('...', 'you'), []);
});

test('somebody always sounds the same, and not like everybody else', () => {
  assert.deepEqual(babble('Hello there.', 'tactile_tina'), babble('Hello there.', 'tactile_tina'));
  assert.ok(new Set(REGULARS.map((name) => Math.round(voiceOf(name).pitch))).size > REGULARS.length * 0.7);
});

test('they are small and cute: high, but never shrill', () => {
  for (const name of [...REGULARS, 'you']) { const { pitch, size, reed } = voiceOf(name); assert.ok(pitch >= 235 && pitch <= 470 && size > 1 && reed !== 'sawtooth', name); }
});

test('a question goes up at the end, a full stop goes down, and capitals are louder', () => {
  const end = (line) => REGULARS.map((name) => babble(line, name).at(-1).pitch / voiceOf(name).pitch).reduce((a, b) => a + b) / REGULARS.length;
  assert.ok(end('Are you coming back?') > 1.2 && end('You are coming back.') < 1);
  assert.deepEqual([...new Set(babble('Hold on. ARE THERE MORE??', 'you').map((s) => s.loud))].sort(), [0.8, 1]);
});

test('no voice is much louder than another, because each hum is evened out by how strong it is', () => {
  const all = [...REGULARS, 'you', 'Raffle'].flatMap((name) => LINES.flatMap((line) => babble(line, name).map((s) => strength(voiceOf(name).reed, s.pitch, s.mouth))));
  assert.ok(all.every((s) => s > 0.05 && s < 1), `${Math.min(...all)} to ${Math.max(...all)}`);
});

test('whoever has a speech bubble is heard: in the stories, at the tables and across the room', () => {
  const src = (f) => readFileSync(new URL(`../src/${f}.js`, import.meta.url), 'utf8');
  assert.match(src('story/story'), /quip\(text, wait = 0[^]*?speak\(text, who/);
  assert.match(src('meetup/closeup'), /says\.textContent = line \?\? ''[^\n]*speak\(line, stop\.name\)/);
  assert.match(src('meetup/hall/hallscreen'), /words\.textContent = said\.text[^]*?speak\(said\.text, list\.find[^\n]*said\.who/);
  for (const [call] of src('meetup/hall/hall').matchAll(/onSay\(\{ at: [^}]*text[^;]*?\}\)/g)) assert.match(call, /who: voiceBy\(p\)|ask: true/, call);
  // Every quip says who it is, unless it is you.
  for (const f of ['story/opening', 'story/closing']) for (const [call] of src(f).matchAll(/quip\((?:[^()]|\([^()]*\))*\)/g)) assert.match(call, /, '(yours)'\)$|, '', [^)]+\)$/, call);
});
