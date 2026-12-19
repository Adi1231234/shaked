// A small golden crown on her head. It is part of her body group, so it
// dances, floats and flips with her; her name tag is drawn after it, on top.
// Whether it shows is a class on the page (crown.css).

import { el } from '../lib/svg.js';

const SINK = 5; // it sits this far into the top of her hair (body units)
const SIDE = 2; // and a little to one side, off the tip of her name tag
const TILT = -8;

const shape = () =>
  el('g', { class: 'runner__crown' }, [
    el('path', {
      d: 'M-6.5,0 L-7,-6.5 L-3.4,-3.4 L0,-8.5 L3.4,-3.4 L7,-6.5 L6.5,0 Z',
      fill: '#ffd166',
      stroke: '#e0a100',
      'stroke-width': 1,
      'stroke-linejoin': 'round',
    }),
    ...[-7, 0, 7].map((x) => el('circle', { cx: x, cy: x === 0 ? -8.5 : -6.5, r: 1.1, fill: '#e63946' })),
  ]);

/** Puts a crown on her, resting on the top of her head, wherever her head ends up. */
export function wearCrown({ bob, head }) {
  const crown = shape();
  const seat = () => crown.setAttribute('transform', `translate(${SIDE} ${(head.getBBox().y + SINK).toFixed(1)}) rotate(${TILT})`);
  // her photo replaces the drawn head once it loads, a different height
  new MutationObserver(seat).observe(head, { childList: true });
  seat();
  bob.append(crown);
}
