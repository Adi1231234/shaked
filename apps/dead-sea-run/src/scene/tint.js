// Daylight for the whole landscape. Every painted shape registers its own
// colour once; the time of day then multiplies one light colour over all of
// them, so dawn, noon and night are a single number to change.

import { mixColor, multiply } from '../lib/math.js';

const painted = [];

/** Gives `node` its colour and keeps it in step with the light. */
export function paint(node, color, { attr = 'fill', strength = 1 } = {}) {
  painted.push({ node, color, attr, strength });
  node.setAttribute(attr, color);
  return node;
}

export function applyLight(light) {
  for (const { node, color, attr, strength } of painted) {
    node.setAttribute(attr, multiply(color, mixColor('#ffffff', light, strength)));
  }
}
