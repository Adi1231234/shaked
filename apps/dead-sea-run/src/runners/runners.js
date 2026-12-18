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
import { silhouette, withPhoto } from './silhouette.js';
import { perform } from './stage.js';
import { placeTags, tagBoxes } from './tags.js';

export function buildRunners(scene) {
  const layer = scene.runnersLayer;
  let at = null; // the fraction of the road they were last placed at
  let where = []; // and the spot each of them stands on there
  let least; // how far their tags lean apart at least (tags.js decides by default)
  const team = config.runners.map((runner, i) => {
    const member = { runner, parts: figure(runner), shape: silhouette(runner) };
    member.parts.root.style.setProperty('--idle-delay', `${-0.45 * i}s`);
    // her photo head takes more room than the drawn one: make room for it
    loadPhoto(runner, member.parts.head, (width, height) => {
      member.shape = withPhoto(member.shape, width, height);
      if (at !== null) place(at);
    });
    layer.append(member.parts.root);
    return member;
  });

  /** Draws the one nearer the viewer (lower on screen) last, on top. */
  function stack(where) {
    const order = team.map(({ parts }, i) => ({ node: parts.root, y: where[i].y })).sort((a, b) => a.y - b.y);
    if (order.some(({ node }, i) => layer.children[i] !== node)) layer.append(...order.map(({ node }) => node));
  }

  const spotsAt = (f) => spots(scene.road, clamp(f), team.map(({ shape }) => shape));
  /** Their name tags, for standing at `stands`. */
  const tagsAt = (stands) =>
    team.map(({ parts, shape }, i) => {
      const { x, y, scale } = stands[i];
      const s = scale * SIZE;
      return { tag: parts.tag, x, y, s, k: Math.max(1, MIN_TAG / s), head: shape[0].half };
    });

  function place(f) {
    at = f;
    where = spotsAt(f);
    const tags = tagsAt(where);
    tags.forEach(({ x, y, s }, i) => team[i].parts.root.setAttribute('transform', translate(x, y, s)));
    placeTags(tags, least);
    stack(where);
    scene.travelled(f);
  }

  const settle = (idle) => team.forEach(({ parts }) => parts.root.classList.toggle('is-idle', idle));

  /** Runs from fraction `from` to `to` over `ms`, then stands by. Waits for any act in progress. */
  const run = (from, to, ms) =>
    perform(
      team,
      async () => {
        settle(false);
        await tween(ms, (t) => {
          place(from + (to - from) * easeInOut(t));
          // ease the stride in at the start and out at the end
          const amount = Math.min(1, t * 6, (1 - t) * 4);
          team.forEach(({ parts }, i) => pose(parts, strideAt((t * ms) / 1000) + i * 1.7, amount));
        });
        team.forEach(({ parts }) => pose(parts, 0, 0));
        settle(true);
      },
      { queue: true },
    );

  return {
    team,
    place,
    run,
    settle,
    /** Where each of them stands on the road right now. */
    spots: () => where,
    /** The boxes their name tags cover when they stand at fraction `f` of the road (scene units). */
    tagBoxesAt: (f) => tagBoxes(tagsAt(spotsAt(f)), least),
    /** Leans their tags apart by at least `lean` body units from now on (no lean: the usual). */
    leanTags(lean) {
      least = lean;
      if (at !== null) place(at);
    },
    /** Back on their spots, after an act took them somewhere else. */
    reset: () => place(at),
  };
}
