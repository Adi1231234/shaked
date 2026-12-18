// Where Chen stands on race day, and where the finish sign goes to make room
// for her. She stands on the beach just outside the right pillar, in front of
// its balloons, slid out until she is clear of its shaft and of their name
// tags (in the air too, when a tap makes her jump): as far up the beach as she
// can while all of her shadow is on the sand (the shoreline the scene is drawn
// from decides). The sign, whose spot that was on other days, steps forward
// down the road until its board is below her feet; it is drawn in front of
// the gate, so it may cover a pillar's foot without being hidden itself. And
// a float takes them to water further out, up the shore from her tag, so
// their leap never crosses it.

import { slideClear } from '../lib/geometry.js';
import { SIZE } from '../runners/lanes.js';
import { HOP } from '../runners/moves.js';
import { onSand } from '../scene/ground.js';
import { POST, SIGN, across, pillarSpots, shaftBoxes } from '../scene/road/gate.js';
import { depthAt } from '../scene/road/path.js';

// The room she takes, as bands from her head down to her feet (body units,
// feet at 0, like runners/silhouette.js): her photo, her raised hands with
// the medals hanging from them, her curls, her legs.
const BANDS = [
  { top: -104, bottom: -73, half: 19 },
  { top: -95, bottom: -66, half: 24 },
  { top: -77, bottom: -45, half: 23 },
  { top: -48, bottom: 0, half: 13 },
];
// Her shadow, which must all lie on the sand with EDGE to spare (body units).
const SHADOW = { half: 17, reach: 4.5 };
const EDGE = 2;
const AROUND = Array.from({ length: 8 }, (_, i) => [Math.cos((i * Math.PI) / 4), Math.sin((i * Math.PI) / 4)]);
// How far above and below the pillar's foot her feet may be (scene units),
// tried from the top down a unit at a time; how far she slides out from the
// pillar at a time (body units); and the room kept round their name tags
// (scene units).
const RISE = 40;
const FALL = 40;
const SLIDE = 1;
const TAG_ROOM = 3;
// How far out from the road the sign stands while she is there (beyond the
// pillar, in road units), close enough to stay clear of the status bar's left end
// on a wide screen; and how far it steps (a fraction of the whole road: a
// few scene units).
const SIGN_OUT = 30;
const STEP = 0.0001;

const bandsAt = (x, y, s) =>
  BANDS.map((b) => ({ left: x - b.half * s, right: x + b.half * s, top: y + b.top * s, bottom: y + b.bottom * s }));

const shadowOnSand = (x, y, s) =>
  AROUND.every(([cx, cy]) => onSand(x + cx * (SHADOW.half + EDGE) * s, y + cy * (SHADOW.reach + EDGE) * s));

// A name tag to keep clear of, with TAG_ROOM round it and reaching `jump`
// further down: clear of that standing, she is clear of the tag mid-jump too.
const avoid = (tag, jump) => ({
  left: tag.left - TAG_ROOM,
  right: tag.right + TAG_ROOM,
  top: tag.top - TAG_ROOM,
  bottom: tag.bottom + TAG_ROOM + jump,
});

/** Where she stands, clear of the pillars and of `tags` (their name tags at the finish). */
export function chenSpot(road, tags) {
  const [, pillar] = pillarSpots(road);
  const shafts = shaftBoxes(road);
  let spot;
  for (let dy = -RISE; dy <= FALL; dy++) {
    const y = pillar.y + dy;
    const scale = depthAt(y);
    const s = scale * SIZE;
    const blocked = [...shafts, ...tags.map((tag) => avoid(tag, HOP * s))];
    spot = { x: pillar.x + slideClear((dx) => bandsAt(pillar.x + dx, y, s), blocked, SLIDE * s), y, scale };
    if (shadowOnSand(spot.x, y, s)) break;
  }
  return spot;
}

// the top of the sign's board when it stands at `spot`
const boardTop = ({ y, scale }) => y - SIGN.top * scale;

/** Where the finish sign stands while she stands at `chen`. */
export function signSpot(road, chen) {
  // over her shadow, if need be, but clear of her shoes
  const feet = chen.y + EDGE * SIZE * chen.scale;
  let spot = chen;
  for (let past = 0; past < 1 - road.finish; past += STEP) {
    spot = across(road, -(POST + SIGN_OUT), past);
    if (boardTop(spot) >= feet) break;
  }
  return spot;
}

/** The float while she is there (see sea-float/float.js): water and leap height, scene units. */
export const PAST_HER = { water: [[640, 500], [700, 516]], height: 120 };
