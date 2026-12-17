// Where each runner stands at a point of the journey. They run side by side
// across the road, with a small step between them, and always stay at least
// a body apart on screen: Shaked on the left, Zohar on the right, so neither
// ever stands in front of the other.
//
// Why the step grows on bends: where the road runs across the screen, "across
// the road" points into the distance, so two runners side by side would stand
// one behind the other. There they close in towards the centre line, and the
// one on the outside of the bend steps ahead along the road instead, which
// moves her sideways on screen and keeps both of them on the asphalt.

import { clamp } from '../lib/math.js';
import { depthAt } from '../scene/road/path.js';

/** The runners are drawn a bit larger than life next to the road. */
export const SIZE = 1.3;

/** Name tags never shrink below this, however far up the road she is. */
export const MIN_TAG = 0.6;

// Room one runner takes across the screen at full size (arms and hair
// included), and the step one keeps behind the other on a straight road.
const BODY = 44 * SIZE;
const STEP = 8 * SIZE;
const ACROSS = (BODY + STEP) / 2;

/** How far from the centre line the pair reaches, arms and hair included. */
export const PAIR_REACH = ACROSS + 20 * SIZE;

/**
 * Each runner's own spot: `p` along the road, `side` 1 (left) or -1 across
 * it, as far across as the road comes towards the viewer there.
 */
function stand(road, p, side) {
  const { x, y, normal: [nx, ny], scale } = road.journey(p);
  const across = side * ACROSS * scale * Math.max(0, -nx);
  const sx = x + across * nx;
  const sy = y + across * ny;
  return { x: sx, y: sy, scale: depthAt(sy) };
}

/**
 * The pair at journey fraction `f` with the left one `ahead` body units in
 * front (negative: behind). They stay centred on `f`, except that nobody
 * stands before the start or past the finish line.
 */
function pair(road, f, ahead) {
  const half = (road.journey(f).scale * ahead) / 2 / road.journeyLength;
  const [lo, hi] = [Math.min(f + half, f - half), Math.max(f + half, f - half)];
  const shift = clamp(0, -lo, 1 - hi);
  return [stand(road, f + half + shift, 1), stand(road, f - half + shift, -1)];
}

/** Both spots at journey fraction `f`, left one first: {x, y, scale}. */
export function spots(road, f) {
  const { normal: [, tx], scale } = road.journey(f);
  // the step that keeps them a body apart where the road runs straight...
  let ahead = STEP - (BODY + STEP) * tx;
  let where = pair(road, f, ahead);
  // ...and a little more where it bends, until it does
  for (let i = 0; i < 3; i++) {
    const short = BODY * scale - (where[1].x - where[0].x);
    if (short <= 0) break;
    ahead -= short / (scale * (Math.sign(tx) || 1) * Math.max(0.25, Math.abs(tx)));
    where = pair(road, f, ahead);
  }
  return where;
}
