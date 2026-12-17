// Signs along the way: a date post at the end of every week and the start
// sign at the foot of Masada. The finish has its own module.

import { config } from '../../config.js';
import { totalDays } from '../../journey/state.js';
import { el, translate } from '../../lib/svg.js';
import { DAY, at, dayMonth } from '../../lib/time.js';
import { DEPTH, layer } from '../layer.js';
import { paint } from '../tint.js';

export const label = (text, attrs) => el('text', { 'text-anchor': 'middle', ...attrs }, [text]);

function sign(text, color) {
  const width = 14 + text.length * 7;
  return [
    paint(el('rect', { x: -1.6, y: -30, width: 3.2, height: 30 }), '#7a5a44'),
    paint(el('rect', { x: -width / 2, y: -46, width, height: 20, rx: 5 }), color),
    label(text, { y: -31.5, class: 'sign-text' }),
  ];
}

function post(road, p, side, text, color) {
  const { x, y, normal, scale } = road.journey(p);
  const reach = 56 * side * scale;
  return el('g', { transform: translate(x + normal[0] * reach, y + normal[1] * reach, scale) }, sign(text, color));
}

export function buildMarkers(road) {
  const start = at(config.journeyStart);
  const weeks = [];
  for (let d = 7; d < totalDays; d += 7) {
    weeks.push(post(road, d / totalDays, (d / 7) % 2 ? -1 : 1, dayMonth(start + d * DAY), '#fff8ec'));
  }
  return layer(DEPTH.ground, [...weeks, post(road, 0, -1, `זינוק ${dayMonth(start)}`, '#ffd166')]);
}
