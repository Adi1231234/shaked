// Chen, their friend, waits at the finish on race day with their medals.
// Before race day she is not on the page at all, and nothing of hers loads.
// Tap her and she jumps and calls out to them.

import './chen.css';
import { config } from '../config.js';
import { translate } from '../lib/svg.js';
import { cheer } from '../runners/cheer.js';
import { figure } from '../runners/figure.js';
import { loadPhoto } from '../runners/head.js';
import { MIN_TAG, SIZE } from '../runners/lanes.js';
import { setTag } from '../runners/tags.js';
import { DEPTH, layer } from '../scene/layer.js';
import { holdMedals } from './medals.js';
import { PAST_HER, chenSpot, signSpot } from './spot.js';
import { nextShout } from './words.js';

function create(scene, burst, finished) {
  const runner = config.friend;
  const parts = figure(runner);
  parts.root.classList.add('chen');
  holdMedals(parts);
  loadPhoto(runner, parts.head, () => {});

  const { x, y, scale } = chenSpot(scene.road);
  const s = scale * SIZE;
  parts.root.setAttribute('transform', translate(x, y, s));
  setTag(parts.tag, Math.max(1, MIN_TAG / s), 0);

  const member = { runner, parts };
  parts.root.addEventListener('click', () => cheer(member, nextShout(finished()), burst));
  return layer(DEPTH.ground, [parts.root], 'chen-layer');
}

export function buildChen(scene, burst) {
  let stage = null;
  let phase = 'journey';
  const here = () => phase !== 'journey';
  return {
    /** How the two of them go for a float right now (see sea-float/). */
    seaWay: () => (here() ? PAST_HER : undefined),
    /** Brings her in from race day on, and keeps her away before it. */
    setPhase(next) {
      phase = next;
      if (here()) {
        stage ??= create(scene, burst, () => phase === 'done');
        if (!stage.isConnected) scene.runnersLayer.after(stage);
      } else stage?.remove();
      const sign = scene.finishSign;
      sign.standAt(here() ? signSpot(scene.road) : sign.home);
    },
  };
}
