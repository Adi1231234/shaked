// A runner's head: drawn by default, her photo once one is configured.
// The photo is only swapped in after it has loaded, so a slow network shows
// the drawn face rather than an empty circle.

import { el } from '../lib/svg.js';

const HEAD_Y = -84;

function hair(runner) {
  const { hair: color, hairStyle } = runner;
  const cap = el('path', {
    d: 'M-14,-82 C-16,-100 16,-100 14,-82 C10,-92 -4,-95 -14,-82 Z',
    fill: color,
  });
  if (hairStyle === 'bun') {
    return [el('circle', { cx: 0, cy: -101, r: 7, fill: color }), cap];
  }
  const tail = el('g', { class: 'runner__tail' }, [
    el('path', { d: 'M8,-92 C24,-94 26,-76 20,-66 C18,-76 14,-84 8,-86 Z', fill: color }),
  ]);
  return [tail, cap];
}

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
  return el('g', { class: 'runner__head' }, [...hair(runner), ...face(runner)]);
}

/** Replaces the drawn head with the configured photo once it has loaded. */
export function loadPhoto(runner, slot, defs) {
  if (!runner.photo) return;
  const src = `${import.meta.env.BASE_URL}${runner.photo}`;
  const probe = new Image();
  probe.onload = () => {
    const clip = `face-${runner.id}`;
    defs.append(el('clipPath', { id: clip }, [el('circle', { cx: 0, cy: HEAD_Y - 2, r: 16 })]));
    slot.replaceChildren(
      el('circle', { cx: 0, cy: HEAD_Y - 2, r: 18, fill: runner.shirt }),
      el('image', { href: src, x: -16, y: HEAD_Y - 18, width: 32, height: 32, 'clip-path': `url(#${clip})`, preserveAspectRatio: 'xMidYMid slice' }),
    );
  };
  probe.src = src;
}
