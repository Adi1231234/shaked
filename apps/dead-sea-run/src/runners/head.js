// A runner's head: drawn by default, her photo once one is configured.
// The photo is only swapped in after it has loaded, so a slow network shows
// the drawn face rather than an empty circle.

import { el } from '../lib/svg.js';
import { hairFront } from './hair.js';

const HEAD_Y = -84;

// A photo is a little bigger than the drawn head, so a face in it still reads
// at running size, and it sits in a ring of her colour.
const PHOTO = { y: -87, r: 17, ring: 2.2 };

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

/** Replaces the drawn head with the configured photo once it has loaded. */
export function loadPhoto(runner, slot, defs) {
  if (!runner.photo) return;
  const src = `${import.meta.env.BASE_URL}${runner.photo}`;
  const probe = new Image();
  probe.onload = () => {
    const { y, r, ring } = PHOTO;
    const clip = `face-${runner.id}`;
    defs.append(el('clipPath', { id: clip }, [el('circle', { cx: 0, cy: y, r })]));
    slot.replaceChildren(
      el('circle', { cx: 0, cy: y + 1.2, r: r + ring + 0.6, fill: '#00000026' }),
      el('circle', { cx: 0, cy: y, r: r + ring, fill: '#ffffff' }),
      el('circle', { cx: 0, cy: y, r: r + ring * 0.55, fill: runner.accent }),
      el('image', { href: src, x: -r, y: y - r, width: r * 2, height: r * 2, 'clip-path': `url(#${clip})`, preserveAspectRatio: 'xMidYMid slice' }),
    );
  };
  probe.src = src;
}
