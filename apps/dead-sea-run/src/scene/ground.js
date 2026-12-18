// The desert floor down to the shore, and the sea itself with its salt.

import { cubicPoints, inside } from '../lib/geometry.js';
import { el } from '../lib/svg.js';
import { DEPTH, layer } from './layer.js';
import { shape } from './shapes.js';
import { paint } from './tint.js';

// The shoreline: one curve from the horizon down, drawn down it for the
// sand and back up it for the sea, and the same curve tells where the sand
// is for anyone who stands on it.
const SHORE_CURVE = [[620, 440], [660, 580], [700, 720], [790, 900]];
const curve = (points) => `C${points.slice(1).join(' ')}`;
const SHORE = curve(SHORE_CURVE);
const SHORE_UP = curve([...SHORE_CURVE].reverse());
const LAND = `M0,440 L620,440 ${SHORE} L0,900 Z`;
const LAND_OUTLINE = [[0, 440], ...cubicPoints(SHORE_CURVE, 64), [0, 900]];

/** Whether the scene point (x, y) is on the sand (or the road on it), not in the sea. */
export const onSand = (x, y) => inside(LAND_OUTLINE, x, y);

function gradient(id, colors) {
  return el(
    'linearGradient',
    { id, x1: 0, y1: 0, x2: 0, y2: 1 },
    colors.map(([offset, color]) => paint(el('stop', { offset }), color, { attr: 'stop-color' })),
  );
}

/** A salt mushroom, the kind that grows out of the water at Ein Bokek. */
function salt(x, y, s) {
  return el('g', { transform: `translate(${x} ${y}) scale(${s})` }, [
    paint(el('ellipse', { cx: 0, cy: 2, rx: 34, ry: 6, opacity: 0.35 }), '#1f7f93'),
    paint(el('path', { d: 'M-12,2 C-14,-10 -8,-20 -10,-28 L10,-28 C8,-20 14,-10 12,2 Z' }), '#e9e2d0'),
    paint(el('path', { d: 'M-30,-26 C-30,-44 30,-44 30,-26 C24,-20 -24,-20 -30,-26 Z' }), '#fbf8ef'),
    paint(el('path', { d: 'M-30,-26 C-24,-20 24,-20 30,-26 C24,-16 -24,-16 -30,-26 Z' }), '#d8cfba'),
  ]);
}

function glints() {
  const lines = [[700, 470, 40], [820, 520, 60], [760, 600, 50], [900, 660, 80], [820, 760, 70], [1000, 560, 60]];
  return el(
    'g',
    { class: 'glints' },
    lines.map(([x, y, w], i) =>
      el('rect', { x, y, width: w, height: 2.4, rx: 1.2, fill: '#ffffff', class: `glint glint--${i % 3}` }),
    ),
  );
}

export function buildGround(defs) {
  defs.append(gradient('sand', [[0, '#e6bb8a'], [1, '#f6d6a2']]));
  defs.append(gradient('water', [[0, '#a7e4e3'], [0.45, '#4fc0cc'], [1, '#1e8fae']]));
  defs.append(el('clipPath', { id: 'land' }, [el('path', { d: LAND })]));
  return {
    sea: layer(DEPTH.ground, [
      el('path', { d: `M620,440 L1200,440 L1200,900 L790,900 ${SHORE_UP}Z`, fill: 'url(#water)' }),
      glints(),
    ], 'sea'),
    land: layer(DEPTH.ground, [
      el('path', { d: LAND, fill: 'url(#sand)' }),
      shape(`M620,440 ${SHORE}`, '#fff3dc', { fill: 'none', 'stroke-width': 7, opacity: 0.8 }),
    ]),
    salt: layer(DEPTH.ground, [salt(712, 560, 0.32), salt(760, 650, 0.55), salt(860, 720, 0.75), salt(780, 840, 1.05)]),
  };
}
