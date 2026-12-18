// Signs along the way: a date post at the end of every week and the start
// sign at the foot of Masada. The finish has its own module.
//
// Each sign is a `.sign` with the day of the journey it marks (`data-day`),
// its board in `.sign__board` and a hit area in front that is never smaller
// than a fingertip, however far up the road the sign stands.

import { config } from '../../config.js';
import { totalDays } from '../../journey/state.js';
import { el, translate } from '../../lib/svg.js';
import { DAY, at, dayMonth } from '../../lib/time.js';
import { DEPTH, layer } from '../layer.js';
import { paint } from '../tint.js';

export const label = (text, attrs) => el('text', { 'text-anchor': 'middle', ...attrs }, [text]);

// Far up the road a sign would shrink to nothing, so it never drops below this.
const MIN_SCALE = 0.5;
const LINE = 14;
const POST = 28;
// The smallest hit area, in scene units: 44 px or more on any phone.
const TAP = 64;

const boardSize = (lines) => ({
  width: 16 + Math.max(...lines.map((l) => l.length)) * 7.2,
  height: 8 + lines.length * LINE,
});

/** A board on a post, one line of text per entry in `lines`. */
function sign(lines, color) {
  const { width, height } = boardSize(lines);
  return [
    paint(el('rect', { x: -1.6, y: -30, width: 3.2, height: 30 }), '#7a5a44'),
    paint(el('rect', { x: -width / 2, y: -POST - height, width, height, rx: 5 }), color),
    ...lines.map((text, i) => label(text, { y: -POST - height + 4 + LINE * (i + 0.78), class: 'sign-text' })),
  ];
}

/** An invisible rect over the whole sign, grown to at least TAP across. */
function hitArea(lines, size) {
  const { width, height } = boardSize(lines);
  const [w, h] = [Math.max(width, TAP / size), Math.max(height + POST, TAP / size)];
  return el('rect', { class: 'sign__hit', x: -w / 2, y: -(height + POST) / 2 - h / 2, width: w, height: h, fill: 'transparent' });
}

function post(road, day, side, lines, color, minScale = MIN_SCALE) {
  const { x, y, normal, scale } = road.journey(day / totalDays);
  const size = Math.max(scale, minScale);
  const reach = 56 * side * size;
  return el('g', { class: 'sign', 'data-day': day, transform: translate(x + normal[0] * reach, y + normal[1] * reach, size) }, [
    hitArea(lines, size),
    el('g', { class: 'sign__board' }, sign(lines, color)),
  ]);
}

export function buildMarkers(road) {
  const start = at(config.journeyStart);
  const weeks = [];
  for (let d = 7; d < totalDays; d += 7) {
    weeks.push(post(road, d, (d / 7) % 2 ? -1 : 1, [dayMonth(start + d * DAY)], '#fff8ec'));
  }
  const first = post(road, 0, 1, ['יצאתן לדרך', dayMonth(start)], '#ffd166', 0.75);
  return layer(DEPTH.ground, [...weeks, first]);
}
