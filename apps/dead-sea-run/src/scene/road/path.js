// The road's centre line, from the foot of Masada down to the finish on the
// beach and on past the bottom of the screen, and everything that needs a
// point on it.
//
// Two kinds of fraction: `at(f)` walks the whole drawn road, while the
// journey only runs from the start to the finish arch - `journey(p)` turns
// "p of the way to race day" into a point.
//
// The line is sampled once into a table, so asking for a point mid-animation
// never touches the DOM.

import { clamp, lerp } from '../../lib/math.js';
import { el } from '../../lib/svg.js';
import { smooth } from '../shapes.js';

const CENTRE = smooth([
  [516, 470], [482, 484], [500, 504], [580, 528], [622, 556], [590, 592],
  [500, 622], [458, 662], [478, 712], [556, 752], [596, 790], [604, 830], [606, 930],
]);

const START_Y = 470;
const FINISH_Y = 800;
const SAMPLES = 600;

/** How big things are at a given height: far up the hill is small. */
export const depthAt = (y) => lerp(0.22, 1, clamp((y - START_Y) / (FINISH_Y - START_Y), -0.2, 1.2));

export function measureRoad(defs) {
  const path = el('path', { d: CENTRE });
  defs.append(path);
  const length = path.getTotalLength();
  const table = Array.from({ length: SAMPLES + 1 }, (_, i) => {
    const { x, y } = path.getPointAtLength((length * i) / SAMPLES);
    return [x, y];
  });

  /** Point at fraction f (0 = start, 1 = finish), with its unit normal and scale. */
  function at(f) {
    const pos = clamp(f) * SAMPLES;
    const i = Math.min(SAMPLES - 1, Math.floor(pos));
    const t = pos - i;
    const [a, b] = [table[i], table[i + 1]];
    const x = lerp(a[0], b[0], t);
    const y = lerp(a[1], b[1], t);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const normal = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
    return { x, y, normal, scale: depthAt(y) };
  }

  const finish = table.findIndex(([, y]) => y >= FINISH_Y) / SAMPLES;
  const journey = (p) => at(clamp(p) * finish);

  // on screen, from the start to the finish line
  return { at, journey, finish, journeyLength: length * finish };
}
