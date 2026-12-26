// Where a keyboard goes when it is picked up off a page. See pickup.js. There is no page in
// here, only sums, so the tests can check them.

import { ABOVE } from '../render/solidboard.js';

const { PI, abs, hypot, max, min, round } = Math;

const SIZE = { w: 552, h: 336 };                       // the mat, in the page's own pixels, where there is room for it
const RISE = 0.5;                                      // how far it has to be from lying flat to be at its full size

/** Where the mat goes: with its middle at `x`, `y`, but inside `room`. */
export function placeMat({ x, y }, room, size = SIZE) {
  const w = min(size.w, room.w), h = min(size.h, round(w * (size.h / size.w)), max(160, room.h));
  return { w, h, x: round(max(room.x, min(room.x + room.w - w, x - w / 2))), y: round(max(room.y, min(room.y + room.h - h, y - h / 2))) };
}

/** How far up it is at this angle, from 0, where it lies on the page, to 1. */
export function riseOf({ yaw, elevation }) {
  const off = abs(((yaw % (2 * PI)) + 3 * PI) % (2 * PI) - PI), t = min(1, hypot(ABOVE - elevation, off) / RISE);
  return t * t * (3 - 2 * t);
}
