// The asphalt, its shoulders and dashes, and the glowing trail they have run.

import { el } from '../../lib/svg.js';
import { DEPTH, layer } from '../layer.js';
import { shape } from '../shapes.js';
import { ribbon } from './ribbon.js';

export const ROAD_WIDTH = 96;
const WIDTH = ROAD_WIDTH;

function dashes(road) {
  const out = [];
  for (let f = 0.01; f < 1; ) {
    const { scale } = road.at(f);
    const step = 0.022 * (0.4 + scale * 0.6);
    out.push(ribbon(road, f, f + step * 0.5, 3.2));
    f += step;
  }
  return out.join('');
}

export function buildRoad(road) {
  const trail = el('path', { class: 'trail', fill: 'url(#trail)' });
  const group = layer(DEPTH.ground, [
    shape(ribbon(road, 0, 1, WIDTH + 14), '#f4dcb0'),
    shape(ribbon(road, 0, 1, WIDTH), '#5b5664'),
    shape(ribbon(road, 0, 1, WIDTH * 0.86), '#6a6472'),
    shape(dashes(road), '#fff4d6'),
    trail,
  ]);

  /** Lights the road from the start to where they are, p of the way. */
  function travelled(p) {
    trail.setAttribute('d', p > 0.002 ? ribbon(road, 0, p * road.finish, WIDTH * 0.3) : '');
  }

  return { layer: group, travelled };
}

export const trailGradient = () =>
  el('linearGradient', { id: 'trail', x1: 0, y1: 0, x2: 0, y2: 1 }, [
    el('stop', { offset: 0, 'stop-color': '#ffd166', 'stop-opacity': 0.55 }),
    el('stop', { offset: 1, 'stop-color': '#ffb703', 'stop-opacity': 0.95 }),
  ]);
