// The finish on the beach: a chequered line across the road, two pillars with
// balloons, the tape they will run through, and a sign. The line lies on the
// road under the runners; the pillars and the tape stand in front of them.
// Nothing here is tall, so it never hides the road behind it.

import { el, translate } from '../../lib/svg.js';
import { DEPTH, layer } from '../layer.js';
import { shape } from '../shapes.js';
import { paint } from '../tint.js';
import { label } from './markers.js';
import { ribbon } from './ribbon.js';
import { PAIR_REACH } from '../../runners/lanes.js';
import { ROAD_WIDTH } from './road.js';

const COLUMNS = 8;
const ALONG = 0.007; // how much of the road the chequered strip covers
// the pillars stand clear of the road and of the two of them side by side
const POST = Math.max(ROAD_WIDTH / 2, PAIR_REACH) + 8;

function chequers(road) {
  const rows = [road.finish - ALONG, road.finish - ALONG / 2, road.finish];
  const cell = ROAD_WIDTH / COLUMNS;
  let dark = '';
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < COLUMNS; c++) {
      if ((r + c) % 2) dark += ribbon(road, rows[r], rows[r + 1], cell, -ROAD_WIDTH / 2 + (c + 0.5) * cell);
    }
  }
  return [shape(ribbon(road, rows[0], rows[2], ROAD_WIDTH), '#fbf7ee'), shape(dark, '#26232b')];
}

// The gate stands across the road wherever the road points, so each piece is
// placed at its own spot along the road's normal and stays upright there.
function across(road, reach) {
  const { x, y, normal, scale } = road.journey(1);
  return { x: x + normal[0] * reach * scale, y: y + normal[1] * reach * scale, scale };
}

const standing = ({ x, y, scale }, children) => el('g', { transform: translate(x, y, scale) }, children);

/** `out` is -1 or 1: the balloons lean away from the road, clear of the runners. */
function pillar(spot, out) {
  return standing(spot, [
    paint(el('rect', { x: -5, y: -112, width: 10, height: 112, rx: 5 }), '#ff4d6d'),
    paint(el('rect', { x: -5, y: -84, width: 10, height: 12 }), '#ffffff'),
    paint(el('rect', { x: -5, y: -48, width: 10, height: 12 }), '#ffffff'),
    el('circle', { cx: out * 4, cy: -124, r: 9, class: 'balloon', fill: '#ffd166' }),
    el('circle', { cx: out * 14, cy: -134, r: 9, class: 'balloon', fill: '#2ec4b6' }),
  ]);
}

/** The tape between the two pillars, and the two ends it hangs in once broken. */
function tape(a, b) {
  const top = (p) => [p.x, p.y - 56 * p.scale];
  const [[ax, ay], [bx, by]] = [top(a), top(b)];
  const drop = 40 * a.scale;
  const line = (d, className) =>
    el('path', { d, class: `tape ${className}`, fill: 'none', stroke: '#ff2e55', 'stroke-width': 3 * a.scale, 'stroke-linecap': 'round' });
  const hang = (x, y, toward) => `M${x},${y} Q${x + toward * 0.08},${y + drop * 0.6} ${x + toward * 0.12},${y + drop}`;
  return [
    line(`M${ax},${ay} Q${(ax + bx) / 2},${(ay + by) / 2 + 10 * a.scale} ${bx},${by}`, 'tape--whole'),
    line(hang(ax, ay, bx - ax), 'tape--broken'),
    line(hang(bx, by, ax - bx), 'tape--broken'),
  ];
}

function finishSign(spot) {
  return standing(spot, [
    paint(el('rect', { x: -2, y: -64, width: 4, height: 64 }), '#7a5a44'),
    paint(el('rect', { x: -48, y: -94, width: 96, height: 32, rx: 8 }), '#ff4d6d'),
    label('קו הסיום', { y: -72, class: 'finish-text' }),
  ]);
}

export function buildFinish(road) {
  const left = across(road, POST);
  const right = across(road, -POST);
  return {
    line: layer(DEPTH.ground, chequers(road)),
    gate: layer(DEPTH.ground, [pillar(left, -1), pillar(right, 1), ...tape(left, right), finishSign(across(road, -POST - 48))]),
  };
}
