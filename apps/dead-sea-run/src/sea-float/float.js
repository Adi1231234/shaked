// The float: both of them leap off the road into the water near the shore,
// lie back and bob on the salty water for a moment, then leap back to their
// spots. About two and a half seconds from end to end. A `way` other than
// NEAR_SHORE sends them elsewhere: past Chen on race day (src/chen/).

import { easeInOut, lerp } from '../lib/math.js';
import { tween, wait } from '../lib/motion.js';
import { translate } from '../lib/svg.js';
import { SIZE } from '../runners/lanes.js';
import { arc, lift } from '../runners/moves.js';
import { depthAt } from '../scene/road/path.js';
import { ripple } from './ripple.js';

// Where each of them lies in the water, in scene units, and how high the
// leap there goes (scene units).
const NEAR_SHORE = { water: [[704, 592], [772, 614]], height: 70 };
const LEAP_MS = 700;
const FLOAT_MS = 1300;
const HIP = 40; // she lies back around her hips, this high up her body

/** Lying back by `lie` (0 standing, 1 flat on her back), `up` off the water, tilted a little. */
function recline(parts, lie, up = 0, tilt = 0) {
  lift(parts, up - HIP * lie, `rotate(${(-90 * lie + tilt).toFixed(1)} 0 ${-HIP})`);
}

/** t of the way along a leap `height` high from spot a to spot b, lying back by `lie`. */
function leap(parts, a, b, t, lie, height) {
  const e = easeInOut(t);
  const y = lerp(a.y, b.y, e) - arc(t, height);
  parts.root.setAttribute('transform', translate(lerp(a.x, b.x, e), y, lerp(a.scale, b.scale, e) * SIZE));
  recline(parts, lie);
}

const bob = (parts, t) => recline(parts, 1, Math.sin(t * Math.PI * 4) * 2.5, Math.sin(t * Math.PI * 3) * 4);

export async function float(runners, sea, way = NEAR_SHORE) {
  const { team } = runners;
  const water = way.water.map(([x, y]) => ({ x, y, scale: depthAt(y) }));
  const each = (draw) => team.forEach(({ parts }, i) => draw(parts, i));
  runners.settle(false);
  each((parts) => parts.root.classList.add('is-floating'));

  const road = runners.spots();
  await tween(LEAP_MS, (t) => each((parts, i) => leap(parts, road[i], water[i], t, easeInOut(t), way.height)));
  water.forEach(({ x, y, scale }) => ripple(sea, x, y, 110 * scale));
  await Promise.all([wait(FLOAT_MS), tween(FLOAT_MS, (t) => each((parts, i) => bob(parts, t + i * 0.3)))]);

  const back = runners.spots();
  await tween(LEAP_MS, (t) => each((parts, i) => leap(parts, water[i], back[i], t, 1 - easeInOut(t), way.height)));
  each((parts) => {
    parts.root.classList.remove('is-floating');
    lift(parts, 0);
  });
  runners.reset();
  runners.settle(true);
}
