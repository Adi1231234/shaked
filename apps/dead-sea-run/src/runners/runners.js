// Both runners on the road: placing them, the morning run from yesterday's
// spot to today's, and standing by afterwards.

import { config } from '../config.js';
import { clamp, easeInOut } from '../lib/math.js';
import { tween } from '../lib/motion.js';
import { translate } from '../lib/svg.js';
import { figure } from './figure.js';
import { pose, strideAt } from './gait.js';
import { loadPhoto } from './head.js';
import { MIN_TAG, SIZE, spots } from './lanes.js';
import { placeTags } from './tags.js';

export function buildRunners(scene) {
  const layer = scene.runnersLayer;
  const team = config.runners.map((runner, i) => {
    const parts = figure(runner);
    parts.root.style.setProperty('--idle-delay', `${-0.45 * i}s`);
    loadPhoto(runner, parts.head);
    layer.append(parts.root);
    return { runner, parts };
  });

  /** Draws the one nearer the viewer (lower on screen) last, on top. */
  function stack(where) {
    const order = team.map(({ parts }, i) => ({ node: parts.root, y: where[i].y })).sort((a, b) => a.y - b.y);
    if (order.some(({ node }, i) => layer.children[i] !== node)) layer.append(...order.map(({ node }) => node));
  }

  function place(f) {
    const where = spots(scene.road, clamp(f));
    const tags = team.map(({ parts }, i) => {
      const { x, y, scale } = where[i];
      const s = scale * SIZE;
      parts.root.setAttribute('transform', translate(x, y, s));
      return { tag: parts.tag, x, s, k: Math.max(1, MIN_TAG / s) };
    });
    placeTags(tags);
    stack(where);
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
