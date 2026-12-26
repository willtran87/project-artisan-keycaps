// The genres of music you can play the season to. Each has a tune for every screen, in a file
// of its own, and music.js plays the one you have picked. The tunes of a genre are only
// written out once somebody listens to it.

import { TUNES } from './tunes.js';
import { jazz } from './tunes-jazz.js';
import { citypop } from './tunes-citypop.js';
import { synthwave } from './tunes-synthwave.js';
import { dnb } from './tunes-dnb.js';
import { chiptune } from './tunes-chiptune.js';

const once = (write) => { let all = null; return () => (all ??= write()); };

/** The first is what the game starts with. An `id` is saved, so it has to stay the same. */
export const GENRES = [
  { id: 'lofi', name: 'Lo-fi', about: 'Soft piano, a lazy beat and the music box from the film.', tunes: () => TUNES },
  { id: 'jazz', name: 'Jazz', about: 'A piano trio in a small bar, with a clarinet and vibes.', tunes: once(jazz) },
  { id: 'citypop', name: 'City pop', about: 'Slap bass, bright keys and brass, straight from Tokyo in 1983.', tunes: once(citypop) },
  { id: 'synthwave', name: 'Synthwave', about: 'Arpeggios and enormous drums. Goes with too much RGB.', tunes: once(synthwave) },
  { id: 'dnb', name: 'Drum and bass', about: 'Fast drums, deep bass and slow chords. For busy drops.', tunes: once(dnb) },
  { id: 'chiptune', name: 'Chiptune', about: 'Four voices from a console that is older than your keyboard.', tunes: once(chiptune) },
];
export const genreOf = (id) => GENRES.find((g) => g.id === id) ?? GENRES[0];
