// Both stories by themselves: index.html?opening and index.html?closing. They are told with a game
// made up for it, so that you don't have to play eight weeks to see the end. Nothing about it is
// saved, and your own game isn't touched. Add &seed=5 for other people, places and keycaps.

import * as G from '../season/season.js';
import { REGULARS } from '../season/community.js';

/** Which story the address asks for, or null. */
export const askedFor = (search) => ['opening', 'closing'].find((id) => new URLSearchParams(search).has(id)) ?? null;

/** The end of a first season that went well, with a good cap most weeks and a few people you got to know. */
export function endOf(seed) {
  const S = G.newSeason(seed);
  G.openBag(S);
  while (S.phase !== 'over') {
    const won = S.drops.filter((d) => d.cap && !d.cap.big).map((d) => d.cap).sort((a, b) => b.value - a.value).slice(0, S.week % 3 ? 1 : 0);
    G.closeDrops(S);
    G.finishMail(S);
    S.caps.push(...won.filter((c) => !G.capById(S, c.uid)));
    G.arrange(S);
    G.goToMeetup(S);
    for (const i of [0, S.week]) G.meet(S, REGULARS.filter((name) => name !== 'switchtester')[(seed + i) % (REGULARS.length - 1)]);
    G.nextWeek(S);
  }
  return S;
}
