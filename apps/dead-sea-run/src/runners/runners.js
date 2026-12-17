// Both runners on the road: placing them, the morning run from yesterday's
// spot to today's, and standing by afterwards.

import { config } from '../config.js';
import { clamp, easeInOut } from '../lib/math.js';
import { tween } from '../lib/motion.js';
import { translate } from '../lib/svg.js';
import { figure, sizeTag } from './figure.js';
import { pose, strideAt } from './gait.js';
import { loadPhoto } from './head.js';
import { LANES, MIN_TAG, SIZE } from './lanes.js';


export function buildRunners(scene) {
  const team = config.runners.map((runner, i) => {
    const parts = figure(runner, LANES[i].tag);
    loadPhoto(runner, parts.head, scene.defs);
    return { runner, parts, lane: LANES[i] };
  });
  // nearer the viewer is drawn last, so it overlaps the one behind
  [...team].reverse().forEach(({ parts }) => scene.runnersLayer.append(parts.root));

  function place(f) {
    for (const { parts, lane } of team) {
      const { x, y, normal, scale } = scene.road.journey(clamp(f - lane.lag));
      const shift = lane.side * scale;
      parts.root.setAttribute('transform', translate(x + normal[0] * shift, y + normal[1] * shift, scale * SIZE));
      sizeTag(parts, Math.max(1, MIN_TAG / (scale * SIZE)));
    }
    scene.travelled(f);
  }

  const settle = (idle) => team.forEach(({ parts }) => parts.root.classList.toggle('is-idle', idle));

  /** Runs from fraction `from` to `to` over `ms`, then stands by. */
  async function run(from, to, ms) {
    settle(false);
    await tween(ms, (t) => {
      place(from + (to - from) * easeInOut(t));
      // ease the stride in at the start and out at the end
      const amount = Math.min(1, t * 6, (1 - t) * 4);
      team.forEach(({ parts }, i) => pose(parts, strideAt((t * ms) / 1000) + i * 1.7, amount));
    });
    team.forEach(({ parts }) => pose(parts, 0, 0));
    settle(true);
  }

  return { team, place, run };
}
