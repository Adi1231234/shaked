// Where the finish gate's pillars stand. The gate draws them from here, and
// the date signs read it too, so no sign ever stands hidden behind a pillar.

import { PAIR_REACH } from '../../runners/lanes.js';
import { ROAD_WIDTH } from './road.js';

// the pillars stand clear of the road and of the two of them side by side
export const POST = Math.max(ROAD_WIDTH / 2, PAIR_REACH) + 8;
// a pillar is 112 tall with its balloons above, reaching 23 to either side
const PILLAR = { top: 143, half: 23 };

// The gate stands across the road wherever the road points, so each piece is
// placed at its own spot along the road's normal and stays upright there.
export function across(road, reach) {
  const { x, y, normal, scale } = road.journey(1);
  return { x: x + normal[0] * reach * scale, y: y + normal[1] * reach * scale, scale };
}

/** Left and right pillar: where each stands. */
export const pillarSpots = (road) => [across(road, POST), across(road, -POST)];

/** The box each pillar covers, balloons included, in scene units. */
export const pillarBoxes = (road) =>
  pillarSpots(road).map(({ x, y, scale }) => ({
    left: x - PILLAR.half * scale,
    right: x + PILLAR.half * scale,
    top: y - PILLAR.top * scale,
    bottom: y,
  }));
