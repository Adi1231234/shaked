// Rings spreading on the water from a point, fading as they go.

import { tween, wait } from '../lib/motion.js';
import { el } from '../lib/svg.js';

const RING_MS = 900;
const APART_MS = 180;

/** `rings` rings from x, y on `layer`, growing to `size` scene units across. */
export function ripple(layer, x, y, size, rings = 3) {
  for (let i = 0; i < rings; i++) {
    const ring = el('ellipse', { cx: x, cy: y, class: 'ripple' });
    layer.append(ring);
    wait(i * APART_MS)
      .then(() =>
        tween(RING_MS, (t) => {
          const rx = (size / 2) * (0.15 + 0.85 * t);
          ring.setAttribute('rx', rx.toFixed(1));
          ring.setAttribute('ry', (rx * 0.32).toFixed(1));
          ring.setAttribute('opacity', ((1 - t) * 0.9).toFixed(2));
        }),
      )
      .then(() => ring.remove());
  }
}
