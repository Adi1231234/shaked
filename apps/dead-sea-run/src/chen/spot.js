// Where Chen stands on race day, and where things around her go to make
// room. She stands on the sand just outside the right pillar, the finish
// sign's spot on other days, a little back up the road and slid level away
// from it until the pillar and its balloons are clear of her raised arms.
// The sign steps forward down the road until its board is below her feet, so
// it stands in front of her and neither hides the other. It is drawn in front
// of the gate, so it may cover a pillar's foot without being hidden itself.
// Standing back is what leaves the sign room above the status pill on short
// screens. And a float takes them to water further out, up the shore from
// her tag, so their leap never crosses it.

import { slideClear } from '../lib/geometry.js';
import { SIZE } from '../runners/lanes.js';
import { POST, SIGN, across, pillarBoxes } from '../scene/road/gate.js';

// How far out from the pillar she starts, in body units, and how far back
// up the road from the finish line (a fraction of the whole road).
const AWAY = 40;
const BACK = 0.006;
// Half her width with her arms up and a medal in each hand, and how far her
// shadow reaches below her feet, in body units.
const HALF = 24;
const SHADOW = 4.5;
// How far she slides at a time (body units), and how far the sign steps (a
// fraction of the whole road: a few scene units).
const SLIDE = 2;
const STEP = 0.0003;

export function chenSpot(road) {
  const start = across(road, -(POST + AWAY), -BACK);
  const s = start.scale * SIZE;
  const box = (dx) => ({ left: start.x + dx - HALF * s, right: start.x + dx + HALF * s, top: start.y - 150 * s, bottom: start.y });
  return { ...start, x: start.x + slideClear(box, pillarBoxes(road), SLIDE * s) };
}

// the top of the sign's board when it stands at `spot`
const boardTop = ({ y, scale }) => y - SIGN.top * scale;

/** Where the finish sign stands while she is there. */
export function signSpot(road) {
  const chen = chenSpot(road);
  const feet = chen.y + (SHADOW + 2) * SIZE * chen.scale;
  let spot = chen;
  for (let past = 0; past < 1 - road.finish; past += STEP) {
    spot = across(road, -(POST + AWAY), past);
    if (boardTop(spot) >= feet) break;
  }
  return spot;
}

/** The float while she is there (see sea-float/float.js): water and leap height, scene units. */
export const PAST_HER = { water: [[640, 500], [700, 516]], height: 120 };
