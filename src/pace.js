// How fast the two stories are told. Nothing in them is in a hurry: the words come one at a time, with a
// pause after every sentence, and the key to the next scene comes up together with the last of them, no sooner
// and no later. story.js does the telling. All times are in milliseconds.

/**
 * All of it at once: 1 is as slow as the times in both stories say, and less is faster. Whatever takes time in them goes by
 * this, so it stays in step: the words, the timers, the walks, the covers between scenes and what opening.css moves.
 */
export const TEMPO = 0.85;

/** From one word to the next, and how much longer after a sentence. */
export const PACES = {
  opening: { word: 120, stop: 380 },
  closing: { word: 150, stop: 520 },
};
export const LONGEST = 22000;                           // if something never gets to its end, the key comes anyway

/** When each word of a text begins to appear, and when the last one does. */
export function spoken(text, { word, stop }) {
  let at = 0;
  const starts = text.split(' ').map((w) => { const t = at; at += word + (/[.?!]$/.test(w) ? stop : 0); return t; });
  return { starts, last: starts.at(-1) };
}
