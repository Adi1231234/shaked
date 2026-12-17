// A few slow clouds. They drift with CSS, so they cost nothing per frame.

import { el } from '../lib/svg.js';
import { DEPTH, layer } from './layer.js';
import { paint } from './tint.js';

const puff = (cx, cy, rx, ry) => paint(el('ellipse', { cx, cy, rx, ry }), '#ffffff');

function cloud(x, y, s, i) {
  return el('g', { class: `cloud cloud--${i}`, transform: `translate(${x} ${y}) scale(${s})`, opacity: 0.75 }, [
    puff(0, 0, 60, 16),
    puff(-22, -10, 26, 18),
    puff(14, -14, 32, 22),
  ]);
}

export function buildClouds() {
  return layer(DEPTH.clouds, [cloud(330, 300, 0.9, 0), cloud(820, 250, 0.7, 1), cloud(620, 350, 0.5, 2)], 'clouds');
}
