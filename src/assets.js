// Where the art is that was drawn ahead of time. This file has to stay directly in src: the packed game keeps its code
// one folder deep as well, so the same address works in both.

/** The address of a file in assets/, for the code. The pages themselves, and pictures on them, say assets/... */
export const asset = (name) => new URL(`../assets/${name}`, import.meta.url);
