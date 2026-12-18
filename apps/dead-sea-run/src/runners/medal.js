// The race medal: a gold disc on a red ribbon. The runners wear theirs once
// they have finished; on race morning Chen holds both up, one in each hand.

import { el } from '../lib/svg.js';

const ribbon = (d) => el('path', { d, fill: 'none', stroke: '#e63946', 'stroke-width': 3 });
const disc = (cx, cy) => el('circle', { cx, cy, r: 5, fill: '#ffd166', stroke: '#e0a100', 'stroke-width': 1.4 });

/** Round her neck, shown once she has finished. */
export const wornMedal = () => el('g', { class: 'runner__medal' }, [ribbon('M-7,-70 L0,-56 L7,-70'), disc(0, -53)]);

/** Held by its ribbon at (x, y), the disc hanging below the hand. */
export const heldMedal = (x, y) => [ribbon(`M${x - 3},${y} L${x},${y + 10} L${x + 3},${y}`), disc(x, y + 13)];
