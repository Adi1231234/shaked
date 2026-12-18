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

// Her tag leans out, away from Shaked's beside it, and theirs lean apart
// less than usual, to leave her room by the gate (body units).
const TAG_LEAN = 8;
const THEIR_LEAN = 8;

function create(scene, spot, burst, finished) {
  const runner = config.friend;
  const parts = figure(runner);
  parts.root.classList.add('chen');
  holdMedals(parts);
  loadPhoto(runner, parts.head, () => {});

  const { x, y, scale } = spot;
  const s = scale * SIZE;
  parts.root.setAttribute('transform', translate(x, y, s));
  setTag(parts.tag, Math.max(1, MIN_TAG / s), TAG_LEAN);

  const member = { runner, parts };
  parts.root.addEventListener('click', () => cheer(member, nextShout(finished()), burst));
  return layer(DEPTH.ground, [parts.root], 'chen-layer');
}

export function buildChen(scene, runners, burst) {
  let stage = null;
  let spot = null; // where she stands, worked out once she comes
  let phase = 'journey';
  const here = () => phase !== 'journey';
  return {
    /** How the two of them go for a float right now (see sea-float/). */
    seaWay: () => (here() ? PAST_HER : undefined),
    /** Brings her in from race day on, and keeps her away before it. */
    setPhase(next) {
      phase = next;
      runners.leanTags(here() ? THEIR_LEAN : undefined);
      if (here()) {
        spot ??= chenSpot(scene.road, runners.tagBoxesAt(1));
        stage ??= create(scene, spot, burst, () => phase === 'done');
        // in front of the gate: she stands before the pillar and its balloons
        if (!stage.isConnected) scene.gate.after(stage);
      } else stage?.remove();
      const sign = scene.finishSign;
      sign.standAt(here() ? signSpot(scene.road, spot) : sign.home);
    },
  };
}
