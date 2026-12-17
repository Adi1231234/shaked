// Rocks and desert shrubs beside the road, sized by how far away they are.

import { el, translate } from '../lib/svg.js';
import { DEPTH, layer } from './layer.js';
import { depthAt } from './road/path.js';
import { paint } from './tint.js';

function rock() {
  return [
    paint(el('path', { d: 'M-16,0 C-16,-10 -6,-16 2,-15 C12,-14 17,-6 16,0 Z' }), '#b08868'),
    paint(el('path', { d: 'M2,-15 C12,-14 17,-6 16,0 L6,0 C8,-6 6,-11 2,-15 Z' }), '#8f6a50'),
  ];
}

function shrub() {
  return [
    paint(el('ellipse', { cx: 0, cy: 0, rx: 15, ry: 3, opacity: 0.25 }), '#5a3d28'),
    paint(el('circle', { cx: -7, cy: -6, r: 7 }), '#8a9a5b'),
    paint(el('circle', { cx: 5, cy: -8, r: 8 }), '#9aab66'),
    paint(el('circle', { cx: 0, cy: -13, r: 6 }), '#b0c07a'),
  ];
}

const SPOTS = [
  [430, 520, shrub], [640, 640, rock], [372, 640, shrub], [392, 760, rock],
  [676, 766, shrub], [470, 860, rock], [700, 880, shrub], [560, 488, rock],
  [425, 700, shrub], [655, 700, rock],
];

export function buildDetails() {
  return layer(
    DEPTH.ground,
    SPOTS.map(([x, y, draw]) => el('g', { transform: translate(x, y, depthAt(y)) }, draw())),
  );
}
