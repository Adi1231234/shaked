// Where each runner stands at a point of the journey: both of them always on
// the asphalt, and never one in front of the other.
//
// They run side by side across the road, the first runner on the left, as
// far apart as the road allows: a shoe never comes closer than EDGE to the
// edge of the asphalt. Where that is not enough room, one steps ahead along
// the road until they no longer cover each other (see silhouette.js).
//
// Why the step also grows on bends: where the road runs across the screen,
// "across the road" points into the distance, so two runners side by side
// would stand one behind the other. There they close in towards the centre
// line, and the one on the outside of the bend steps ahead instead, which
// moves her sideways on screen.

import { inside } from '../lib/geometry.js';
import { clamp } from '../lib/math.js';
import { depthAt } from '../scene/road/path.js';
import { outline } from '../scene/road/ribbon.js';
import { ROAD_WIDTH } from '../scene/road/road.js';
import { FOOT, WIDEST, clash } from './silhouette.js';

/** The runners are drawn a bit larger than life next to the road. */
export const SIZE = 1.3;

/** Name tags never shrink below this, however far up the road she is. */
export const MIN_TAG = 0.6;

// Room one runner takes across the screen at full size (her widest band and
// a little air), and the step one keeps behind the other on a straight road.
const BODY = (2 * WIDEST + 2) * SIZE;
const STEP = 8 * SIZE;
const ACROSS = (BODY + STEP) / 2;

// How far inside the edge of the asphalt her shoes stay, and the space kept
// free between the two of them, in scene units up close.
const EDGE = 3;
const GAP = 2;

/** How far from the centre line the pair can reach: feet on the asphalt, arms beyond them. */
export const PAIR_REACH = ROAD_WIDTH / 2 - EDGE + (WIDEST - FOOT) * SIZE;

// Where shoes may go: the outline of the drawn asphalt itself, worked out
// once per road, so a tight bend's pointed inside counts exactly as drawn.
const footings = new WeakMap();
function footing(road) {
  if (!footings.has(road)) footings.set(road, outline(road, 0, 1, ROAD_WIDTH));
  return footings.get(road);
}

// Around each outer shoe edge, the points that must all be on the asphalt.
const AROUND = [-1, 0, 1].flatMap((dx) => [-1, 0, 1].map((dy) => [dx, dy]));

/** Whether both her shoes, with EDGE to spare all round, are on the asphalt. */
function grounded(road, { x, y, scale }) {
  const [reach, edge] = [FOOT * SIZE * scale, EDGE * scale];
  return [-1, 1].every((k) =>
    AROUND.every(([dx, dy]) => inside(footing(road), x + k * reach + dx * edge, y + dy * edge)),
  );
}

/**
 * Each runner's own spot: `p` along the road, `side` 1 (left) or -1 across
 * it. She goes as far across as the road comes towards the viewer there, but
 * never so far that a shoe leaves the asphalt: where it would, she moves in
 * towards the centre line until both shoes are on it.
 */
function stand(road, p, side) {
  const { x, y, normal: [nx, ny], scale } = road.journey(p);
  const spot = (across) => {
    const sy = y + across * ny;
    return { x: x + across * nx, y: sy, scale: depthAt(sy) };
  };
  let [safe, wanted] = [0, side * ACROSS * Math.max(0, -nx) * scale];
  if (grounded(road, spot(wanted))) return spot(wanted);
  for (let i = 0; i < 8; i++) {
    const mid = (safe + wanted) / 2;
    if (grounded(road, spot(mid))) safe = mid;
    else wanted = mid;
  }
  return spot(safe);
}

/**
 * The pair at journey fraction `f` with the left one `ahead` units in front
 * (negative: behind). They stay centred on `f`, except that nobody stands
 * before the start or past the finish line.
 */
function pair(road, f, ahead) {
  const half = (road.journey(f).scale * ahead) / 2 / road.journeyLength;
  const [lo, hi] = [Math.min(f + half, f - half), Math.max(f + half, f - half)];
  // far enough past the start that the one behind has both shoes on the road
  const start = ((FOOT * SIZE + EDGE) * road.journey(0).scale) / road.journeyLength;
  const shift = clamp(0, start - lo, 1 - hi);
  return [stand(road, f + half + shift, 1), stand(road, f - half + shift, -1)];
}

const sized = (where) => where.map((w) => ({ ...w, size: w.scale * SIZE }));

/**
 * Both spots at journey fraction `f`, left one first: {x, y, scale}.
 * `shapes` are the two silhouettes, left one first.
 */
export function spots(road, f, shapes) {
  const { normal: [, tx] } = road.journey(f);
  // the step that keeps them a body apart where the road runs straight...
  const base = STEP - (BODY + STEP) * tx;
  // ...or the nearest one to it, either way, at which they no longer cover each other
  for (let extra = 0; extra < 3 * BODY; extra += 1) {
    for (const ahead of [base + extra, base - extra]) {
      const where = pair(road, f, ahead);
      if (!clash(shapes, sized(where), GAP)) return where;
    }
  }
  return pair(road, f, base);
}
