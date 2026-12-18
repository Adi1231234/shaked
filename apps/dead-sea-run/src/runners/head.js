// A runner's head: drawn by default, her real head once her photo loads.
//
// The photo is a cutout of her head and hair with a transparent background,
// cut off at the upper neck (see the README for how the cutouts are made).
// Its bottom edge sits on the drawn neck, which has her skin colour and the
// width of her real neck, so the two join without a seam. It is only swapped
// in after it has loaded, so a slow network shows the drawn face, not a gap.

import { el } from '../lib/svg.js';
import { hairFront } from './hair.js';

const HEAD_Y = -84;

/** Where the photo is cut off: just above the top of her shirt. */
export const NECK_Y = -73;

// Body units per photo pixel. Every cutout is scaled so her face is 100 px
// wide, which makes the real faces 18 units wide, a bit larger than the
// drawn one: a real head on a cute body.
const UNIT = 0.18;

function face(runner) {
  return [
    el('circle', { cx: 0, cy: HEAD_Y, r: 13, fill: runner.skin }),
    el('ellipse', { cx: -4.6, cy: -83, rx: 1.6, ry: 2.1, fill: '#2b1d16' }),
    el('ellipse', { cx: 4.6, cy: -83, rx: 1.6, ry: 2.1, fill: '#2b1d16' }),
    el('path', { d: 'M-4,-77.5 Q0,-74 4,-77.5', fill: 'none', stroke: '#9b3b3b', 'stroke-width': 1.6, 'stroke-linecap': 'round' }),
    el('circle', { cx: -8, cy: -79, r: 2.4, fill: '#ff8fa3', opacity: 0.55 }),
    el('circle', { cx: 8, cy: -79, r: 2.4, fill: '#ff8fa3', opacity: 0.55 }),
  ];
}

export function drawnHead(runner) {
  return el('g', { class: 'runner__head' }, [...face(runner), hairFront(runner)]);
}

/**
 * Replaces the drawn head with her photo cutout once it has loaded, then
 * tells `onLoad` its size in body units.
 */
export function loadPhoto(runner, slot, onLoad) {
  if (!runner.photo) return;
  const src = `${import.meta.env.BASE_URL}${runner.photo}`;
  const probe = new Image();
  probe.onload = () => {
    const width = probe.naturalWidth * UNIT;
    const height = probe.naturalHeight * UNIT;
    // the cutout's neck is centred on its bottom edge
    slot.replaceChildren(el('image', { href: src, x: -width / 2, y: NECK_Y - height, width, height }));
    onLoad(width, height);
  };
  probe.src = src;
}
