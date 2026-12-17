// The sky through a winter day at the Dead Sea, as keyframes by Israel hour.
// `light` is multiplied over the landscape; `stars` is how bright they are.

import { lerp, mixColor } from '../lib/math.js';

const NIGHT = { top: '#040817', mid: '#0b1533', low: '#1d2b58', light: '#5a68a6', stars: 1 };

const KEYS = [
  [0, NIGHT],
  [5.2, NIGHT],
  [6.1, { top: '#1f2a66', mid: '#9c5a8e', low: '#ff9e6e', light: '#c8a2b4', stars: 0.25 }],
  [7.2, { top: '#4f9de0', mid: '#a7d3f2', low: '#ffe2b8', light: '#fff1e2', stars: 0 }],
  [12, { top: '#2f8ae0', mid: '#7cc0f2', low: '#d8efff', light: '#ffffff', stars: 0 }],
  [15.4, { top: '#3f86d4', mid: '#a6c9ea', low: '#ffe1b4', light: '#fff1dc', stars: 0 }],
  [16.6, { top: '#33397f', mid: '#d76a86', low: '#ffae55', light: '#f3a98f', stars: 0 }],
  [17.5, { top: '#10173d', mid: '#3e336f', low: '#b5607a', light: '#7d6d9e', stars: 0.6 }],
  [18.6, NIGHT],
  [24, NIGHT],
];

const COLORS = ['top', 'mid', 'low', 'light'];

/** The palette at a given hour, blended between the two nearest keyframes. */
export function paletteAt(hour) {
  const i = KEYS.findIndex(([h]) => h > hour);
  const [h0, a] = KEYS[i - 1];
  const [h1, b] = KEYS[i];
  const t = (hour - h0) / (h1 - h0);
  const out = { stars: lerp(a.stars, b.stars, t) };
  for (const key of COLORS) out[key] = mixColor(a[key], b[key], t);
  return out;
}

// Winter sunrise and sunset at the Dead Sea, to the nearest quarter hour.
export const SUNRISE = 6.4;
export const SUNSET = 16.9;
