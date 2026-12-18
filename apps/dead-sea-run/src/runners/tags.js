// Name tags above their heads. A tag grows when she is far up the road so
// her name stays readable, and the two tags lean apart, each to her own
// side, just as far as they need to never cover each other.

import { el } from '../lib/svg.js';

// Where the tag's pointer ends, just above the top of her head or hair.
const TIP = -112;
// How far a tag leans out when there is room, in body units (less when
// someone stands close beside them: see `least` below).
const LEAN = 14;
// Space kept between the two tags, in scene units.
const GAP = 6;

export function nameTag(runner) {
  const width = 22 + runner.name.length * 9;
  const pointer = el('path', { fill: runner.accent });
  const node = el('g', { class: 'runner__tag' }, [
    el('rect', { x: -width / 2, y: TIP - 26, width, height: 20, rx: 10, fill: runner.accent }),
    pointer,
    el('text', { y: TIP - 11.5, 'text-anchor': 'middle', class: 'runner__name' }, [runner.name]),
  ]);
  return { node, pointer, half: width / 2 };
}

/** Grows the tag by `k` from its tip and slides it `shift` sideways, still pointing at her head. */
export function setTag(tag, k, shift) {
  tag.node.setAttribute('transform', `translate(${shift.toFixed(2)} ${TIP}) scale(${k.toFixed(3)}) translate(0 ${-TIP})`);
  const tip = (-shift / k).toFixed(2);
  tag.pointer.setAttribute('d', `M-4,${TIP - 6.5} L${tip},${TIP} L4,${TIP - 6.5} Z`);
}

/**
 * How far each of the two tags leans. Each entry: {tag, x, y, s, k, head}:
 * where she stands in the scene, her scale (scene units per body unit), how
 * much her tag is grown and half the width of her head in body units.
 * Whoever stands further left on screen leans her tag left, far enough to
 * clear the other tag and the other face, and at least `least`.
 */
function lean(both, least = LEAN) {
  const [left, right] = [...both].sort((a, b) => a.x - b.x);
  const span = ({ tag, k, s }) => tag.half * k * s;
  const face = ({ head, s }) => head * s;
  const apart = right.x - left.x;
  const away = Math.max(
    least,
    (span(left) + span(right) + GAP - apart) / (left.s + right.s),
    (span(left) + face(right) + GAP - apart) / left.s,
    (span(right) + face(left) + GAP - apart) / right.s,
  );
  return [
    [left, -away],
    [right, away],
  ];
}

export function placeTags(both, least) {
  lean(both, least).forEach(([{ tag, k }, shift]) => setTag(tag, k, shift));
}

/** The boxes both tags cover once placed, in scene units ({x, y} is where she stands). */
export const tagBoxes = (both, least) =>
  lean(both, least).map(([{ tag, x, y, s, k }, shift]) => ({
    left: x + (shift - tag.half * k) * s,
    right: x + (shift + tag.half * k) * s,
    top: y + (TIP - 26 * k) * s,
    bottom: y + (TIP - 6 * k) * s,
  }));
