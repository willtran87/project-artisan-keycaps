// Going nearer to something on a stage of its own: with the wheel, two fingers, or keys. What is on the stage comes
// from turntables.js, which draws it again for how near you are, or it is a place, from venueart.js. A place doesn't
// turn, so it says that it is `flat`, and dragging moves it about.

const { exp, hypot, max, min } = Math;

const NEAREST = 3, STEP = 1.45, NUDGE = 90;

/**
 * Put one on a stage, `wide` by `tall` stage pixels, where a wheel or two fingers go nearer to it and back.
 * `onnear` is told how near that is. The answer's `go` does the same by a step, for whoever has keys for it.
 * If it doesn't fill the stage it says what `size` it has there, and `most` is how near you can go if that isn't NEAREST.
 */
export function closer(stage, it, { wide, tall, onnear }) {
  let n = 1, x = 0, y = 0;
  /** Go this many times nearer, to the place that is `cx`, `cy` from the middle of the stage. */
  function to(times, cx = 0, cy = 0, mx = 0, my = 0) {
    const was = n, [across, down] = it.size ?? [wide, tall], most = it.most ?? NEAREST;
    const far = (v, room, has) => { const over = max(0, (n * has - room) / 2); return max(-over, min(over, v)); };       // no further than its edge
    n = max(1, min(most, n * times));
    if (n < 1.02) n = 1;
    x = far(cx - ((cx - x) * n) / was + mx, wide, across);
    y = far(cy - ((cy - y) * n) / was + my, tall, down);
    it.near(n, x, y);
    onnear?.(n, most);
  }
  const place = (px, py) => { const b = stage.getBoundingClientRect(), k = wide / b.width; return [(px - b.left - b.width / 2) * k, (py - b.top - b.height / 2) * k, k]; };
  stage.addEventListener('wheel', (e) => { const [cx, cy] = place(e.clientX, e.clientY); e.preventDefault(); to(exp(-max(-120, min(120, e.deltaY * (e.deltaMode ? 30 : 1))) * 0.0022), cx, cy); }, { passive: false });

  // One finger, or the mouse, on something flat.
  let held = null;
  if (it.flat) {
    const { canvas } = it;
    canvas.addEventListener('pointerdown', (e) => { if (e.button) return; held = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
      if (!held) return;
      const [, , k] = place(0, 0), [px, py] = held;
      held = [e.clientX, e.clientY];
      to(1, 0, 0, (e.clientX - px) * k, (e.clientY - py) * k);
    });
    for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, () => { held = null; });
    canvas.addEventListener('keydown', (e) => {
      const way = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (!way || n === 1 || e.altKey || e.ctrlKey || e.metaKey) return;       // when all of it shows, the menu can have the key
      to(1, 0, 0, way[0] * NUDGE, way[1] * NUDGE);
      e.preventDefault();
      e.stopPropagation();
    });
  }

  // Two fingers. While they are down, neither of them turns it.
  const fingers = new Map();
  let pinching = false;
  const middle = () => { const [a, b] = [...fingers.values()]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, hypot(a[0] - b[0], a[1] - b[1])]; };
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || e.target.closest('button')) return;
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (fingers.size === 2) { pinching = true; held = null; it.letgo?.(); }
    if (pinching) e.stopPropagation();
  }, true);
  stage.addEventListener('pointermove', (e) => {
    if (!fingers.has(e.pointerId)) return;
    if (!pinching) { fingers.set(e.pointerId, [e.clientX, e.clientY]); return; }
    e.stopPropagation();
    if (fingers.size !== 2) return;
    const [ax, ay, far] = middle();
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    const [bx, by, now] = middle(), [cx, cy, k] = place(bx, by);
    to(now / max(1, far), cx, cy, (bx - ax) * k, (by - ay) * k);
  }, true);
  for (const end of ['pointerup', 'pointercancel']) stage.addEventListener(end, (e) => {
    if (!fingers.delete(e.pointerId) || !pinching) return;
    e.stopPropagation();
    if (!fingers.size) pinching = false;
  }, true);
  return { go: (nearer) => to(nearer ? STEP : 1 / STEP) };
}
