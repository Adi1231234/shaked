// The room a runner takes on screen, as a few bands from her head down to
// her feet (body units, feet at 0, centred on her), so the layout can keep
// the two of them from covering each other. The head band follows her photo
// once it has loaded.

import { hairReach } from './hair.js';
import { NECK_Y } from './head.js';

/** Her arms reach this far to each side of her centre, hands included. */
const ARMS = 19.5;

/** Nobody is wider than this, below the head: arms or long hair. */
export const WIDEST = 23;

/** Her shoes reach this far to each side of her centre. */
export const FOOT = 12;

const DRAWN_HEAD = { top: -100, bottom: NECK_Y, half: 16 };
const LEGS = { top: -48, bottom: 0, half: 13 };

export const silhouette = (runner) => [
  DRAWN_HEAD,
  { top: -77, bottom: -45, half: Math.max(ARMS, hairReach(runner)) },
  LEGS,
];

/** The same silhouette with her photo as the head, `width` by `height` body units. */
export const withPhoto = (bands, width, height) => [{ top: NECK_Y - height, bottom: NECK_Y, half: width / 2 }, ...bands.slice(1)];

/**
 * Whether two runners would cover each other. `spots` are {x, y, size},
 * size being scene units per body unit; `gap` is kept free between them.
 */
export function clash([a, b], [at, bt], gap) {
  const box = (band, p) => ({
    left: p.x - band.half * p.size, right: p.x + band.half * p.size,
    top: p.y + band.top * p.size, bottom: p.y + band.bottom * p.size,
  });
  return a.some((ba) => b.some((bb) => {
    const [one, two] = [box(ba, at), box(bb, bt)];
    return one.left < two.right + gap && two.left < one.right + gap && one.top < two.bottom && two.top < one.bottom;
  }));
}
