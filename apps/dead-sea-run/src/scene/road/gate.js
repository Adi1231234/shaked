// Where the finish gate's pillars and its sign stand. The gate draws them from
// here, and the date signs read it too, so no sign ever stands hidden behind
// a pillar. On race day Chen reads it to find her place beside the gate.

import { PAIR_REACH } from '../../runners/lanes.js';
import { ROAD_WIDTH } from './road.js';

// the pillars stand clear of the road and of the two of them side by side
export const POST = Math.max(ROAD_WIDTH / 2, PAIR_REACH) + 8;
// A pillar (finish.js draws it) is 112 tall and 10 wide, with its balloons
// above it, up to 143, reaching 23 to either side.
const SHAFT = { top: 112, half: 5 };
const PILLAR = { top: 143, half: 23 };

// The finish sign's board, in its own units: 48 to either side of its post,
// from 62 up to 94 above the ground; and how far out it stands.
export const SIGN = { half: 48, bottom: 62, top: 94, reach: -POST - 48 };

// The gate stands across the road wherever the road points, so each piece is
// placed at its own spot along the road's normal and stays upright there.
// `past` moves the spot that much further down the road (a fraction of all of it).
export function across(road, reach, past = 0) {
  const { x, y, normal, scale } = road.at(road.finish + past);
  return { x: x + normal[0] * reach * scale, y: y + normal[1] * reach * scale, scale };
}

/** Left and right pillar: where each stands. */
export const pillarSpots = (road) => [across(road, POST), across(road, -POST)];

/** The box each pillar's shaft covers, without its balloons, in scene units. */
export const shaftBoxes = (road) =>
  pillarSpots(road).map(({ x, y, scale }) => ({
    left: x - SHAFT.half * scale,
    right: x + SHAFT.half * scale,
    top: y - SHAFT.top * scale,
    bottom: y,
  }));

/** The box each pillar covers, balloons included, in scene units. */
export const pillarBoxes = (road) =>
  pillarSpots(road).map(({ x, y, scale }) => ({
    left: x - PILLAR.half * scale,
    right: x + PILLAR.half * scale,
    top: y - PILLAR.top * scale,
    bottom: y,
  }));
