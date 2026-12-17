// A landscape layer: a group with a depth, which the opening camera move uses
// to slide near things further than far ones (parallax).
//
// Everything on the desert floor shares one depth, so the road, its signs and
// the runners move as one piece of ground; only the distance moves less.

import { el } from '../lib/svg.js';

export const DEPTH = { clouds: 0.05, moab: 0.1, masada: 0.2, ground: 0.5 };

export const layer = (depth, children, className = '') =>
  el('g', { class: `layer ${className}`.trim(), style: `--depth:${depth}` }, children);
