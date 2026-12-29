// Regression tests for Phase 2 stability fixes:
// - AK-01: Sorting Office post counter with Deskworks layout keyboards
// - AK-02: Price-Check regulars' accuracy history reset/scoped across seasons
// - turn.html (?cap= / ?stem=) prototype-key & variant-key safety

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as G from '../src/season/season.js';
import * as P from '../src/season/pricecheck.js';
import { eventAt } from '../src/meetup/hall/venues.js';
import { LAYOUTS } from '../src/gear/boards/boards.js';
import { SCULPTS, MODELLED } from '../src/caps/sculpts.js';
import { COLORWAYS } from '../src/caps/colorways/colorways.js';
import { STEMS } from '../src/caps/stems.js';

function toMarket(S) {
  G.closeDrops(S);
  while (G.openNext(S));
  for (const d of G.invoices(S)) G.lapse(S, d.id);
  S.phase = 'mail';
  G.finishMail(S);
  return S;
}

function marketAt(seed, what) {
  const S = G.newSeason(seed);
  G.openBag(S);
  while (eventAt(S) !== what) {
    toMarket(S);
    G.goToMeetup(S);
    G.nextWeek(S);
  }
  return toMarket(S);
}

/** Minimal DOM/canvas stub sufficient to import and mount postCounter and run layoutArt. */
async function withFakeDom(fn) {
  const prevDoc = globalThis.document;
  const prevMatchMedia = globalThis.matchMedia;
  const ctx2d = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    font: '',
    textAlign: '',
    textBaseline: '',
    fillRect() {},
    strokeRect() {},
    clearRect() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    arc() {},
    rect() {},
    fill() {},
    stroke() {},
    fillText() {},
    drawImage() {},
    save() {},
    restore() {},
    translate() {},
    scale() {},
    createLinearGradient() { return { addColorStop() {} }; },
  };
  const makeEl = (tag) => {
    const el = {
      tagName: tag.toUpperCase(),
      className: '',
      style: {},
      dataset: {},
      attrs: {},
      children: [],
      width: 0,
      height: 0,
      textContent: '',
      toggleAttribute() {},
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k] ?? null; },
      replaceChildren(...kids) { this.children = kids.flat(Infinity).filter((k) => k != null && k !== false); },
      append(...kids) { this.children.push(...kids.flat(Infinity).filter((k) => k != null && k !== false)); },
      getContext() { return ctx2d; },
      getBoundingClientRect() { return { left: 0, top: 0, width: 100, height: 100 }; },
    };
    return el;
  };
  const h = (tag, props = {}, ...kids) => {
    const el = makeEl(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k === 'class') el.className = v || '';
      else if (k.startsWith('data-') || k.startsWith('aria-') || k === 'title' || k === 'type') el.setAttribute(k, v);
      else el[k] = v;
    }
    el.append(...kids);
    return el;
  };
  globalThis.matchMedia = () => ({ matches: true });
  globalThis.document = { createElement: makeEl, documentElement: makeEl('html'), hidden: true };
  try {
    return await fn({ h });
  } finally {
    if (prevDoc === undefined) delete globalThis.document;
    else globalThis.document = prevDoc;
    if (prevMatchMedia === undefined) delete globalThis.matchMedia;
    else globalThis.matchMedia = prevMatchMedia;
  }
}

test('AK-01: Sorting Office postCounter renders Deskworks layout keyboards before and after pickup without throwing', async () => {
  await withFakeDom(async ({ h }) => {
    const { postCounter } = await import('../src/meetup/stands/poststand.js');
    for (const layoutId of ['40', '60', '65', 'alice', 'tkl']) {
      const S = marketAt(3, 'post');
      S.cash = 1000;
      assert.equal(G.buyLayout(S, layoutId), true, `buyLayout(${layoutId}) should succeed`);
      G.goToMeetup(S);
      assert.equal(S.event.what, 'post');
      assert.ok(G.inPost(S).gear.some((g) => g.id === layoutId));

      let deskShotCalled = 0;
      const play = {
        S,
        h,
        key: (label, onclick) => h('button', { onclick }, label),
        cx: (...a) => a.filter(Boolean).join(' '),
        wide: () => true,
        picture: () => h('canvas'),
        badge: () => h('span'),
        made: () => '',
        roll: () => {},
        kept: () => {},
        save: () => {},
        cases: { box: () => h('canvas') },
        desk: {
          shot() {
            deskShotCalled++;
            throw new TypeError('desk.shot must not be called for LAYOUTS keyboards');
          },
        },
      };

      const at = {};
      const counter = postCounter(play, { at, say: () => {}, crew: () => null, changed: () => {}, wear: () => null });

      // Before pickup: inPost(S).gear contains the Deskworks layout keyboard.
      counter.refresh();
      const [, beforeCard] = counter.about();
      assert.ok(beforeCard && beforeCard.tagName === 'FIGURE', `${layoutId}: pre-pickup card should render`);
      assert.equal(beforeCard.children[0].children[0].tagName, 'CANVAS', `${layoutId}: pre-pickup art should be a canvas`);
      assert.ok(beforeCard.children[0].children[0].width > 0, `${layoutId}: pre-pickup canvas should be drawn`);
      assert.equal(beforeCard.children[1].children[0].children[0], `${LAYOUTS[layoutId].name} keyboard`);
      assert.equal(deskShotCalled, 0, `${layoutId}: should not fall through to desk.shot before pickup`);

      // After pickup: S.event.fetched.gear contains the layout ID.
      assert.equal(G.collectPost(S), true);
      assert.ok(S.event.fetched.gear.includes(layoutId));
      assert.ok(S.layouts.includes(layoutId));

      counter.refresh();
      const [, afterCard] = counter.about();
      assert.ok(afterCard && afterCard.tagName === 'FIGURE', `${layoutId}: post-pickup card should render`);
      assert.equal(afterCard.children[0].children[0].tagName, 'CANVAS', `${layoutId}: post-pickup art should be a canvas`);
      assert.ok(afterCard.children[0].children[0].width > 0, `${layoutId}: post-pickup canvas should be drawn`);
      assert.equal(afterCard.children[1].children[0].children[0], `${LAYOUTS[layoutId].name} keyboard`);
      assert.equal(deskShotCalled, 0, `${layoutId}: should not fall through to desk.shot after pickup`);
    }
  });
});

test('AK-02: Price-Check regulars reset cleanly across nextSeason() and ignore legacy negative-week checks', () => {
  const S = G.newSeason(17);
  G.openBag(S);
  for (let week = 1; week <= G.RULES.weeks; week++) {
    toMarket(S);
    if (S.news?.id === 'blackout') S.news = null;
    if (G.canCheck(S)) G.checkPrice(S, S.caps[0].uid);
    G.goToMeetup(S);
    G.nextWeek(S);
  }
  assert.equal(S.phase, 'over');
  assert.ok(S.checks.length >= 6, 'season 1 should have accumulated price checks');
  assert.ok(P.regulars(S).length > 0, 'season 1 should have regular records');

  const oldSeed = S.seed;
  assert.equal(G.nextSeason(S), true);
  assert.equal(S.season, 2);
  assert.notEqual(S.seed, oldSeed);
  assert.deepEqual(S.checks, [], 'nextSeason must clear previous season price checks');
  assert.deepEqual(P.regulars(S), [], 'season 2 starts with empty regulars history');
  assert.equal(P.askedLast(S), null, 'season 2 week 1 has no askedLast from season 1');

  // Legacy Season 2+ save compatibility: checks shifted to negative weeks by older turnBack() must be ignored.
  S.week = 2;
  S.checks.push({
    week: -2,
    id: S.caps[0].uid,
    top: 100,
    it: {},
    said: [{ who: 'oatmealswitch', price: 100, line: 'stale' }],
  });
  assert.equal(P.askedLast(S), null, 'negative-week legacy checks must not leak into askedLast');
  assert.deepEqual(P.recordOf(S, 'oatmealswitch'), { right: 0, of: 0 }, 'negative-week legacy checks must not leak into recordOf');
  assert.deepEqual(P.regulars(S), []);
});

test('turn.js and hand.js reject prototype keys and non-colorway variant keys via Object.hasOwn', () => {
  const turnSrc = readFileSync(new URL('../src/turn.js', import.meta.url), 'utf8');
  const handSrc = readFileSync(new URL('../src/ui/hand.js', import.meta.url), 'utf8');
  assert.match(turnSrc, /Object\.hasOwn\(SCULPTS,/);
  assert.match(turnSrc, /Object\.hasOwn\(COLORWAYS,/);
  assert.match(handSrc, /Object\.hasOwn\(STEMS,\s*stem\)/);

  // Validate the exact predicate used by turn.js against real SCULPTS and COLORWAYS data.
  const validCap = (q) => typeof q === 'string' && Object.hasOwn(SCULPTS, q) && Object.hasOwn(COLORWAYS, q) && Array.isArray(COLORWAYS[q]) && COLORWAYS[q].length > 0;
  for (const bad of ['toString', 'constructor', '__proto__', 'valueOf', 'hasOwnProperty', '', null, undefined, 'no-such-cap']) {
    assert.equal(validCap(bad), false, `must reject ${String(bad)}`);
  }
  // Any non-enumerable variant key (<id>~2u etc.) present on SCULPTS without COLORWAYS must also be rejected.
  const variantKey = Object.getOwnPropertyNames(SCULPTS).find((k) => !Object.hasOwn(COLORWAYS, k));
  if (variantKey) {
    assert.equal(validCap(variantKey), false, `must reject variant key ${variantKey}`);
  }
  assert.equal(validCap(MODELLED[0]), true, `must accept valid modelled sculpt ${MODELLED[0]}`);
  assert.equal(Object.hasOwn(STEMS, 'toString'), false);
  assert.equal(Object.hasOwn(STEMS, 'topre'), true);
});
