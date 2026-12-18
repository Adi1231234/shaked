// The sky: gradient, sun or moon on an arc, stars, all driven by the hour.

import { el } from '../lib/svg.js';
import { SUNRISE, SUNSET } from './palette.js';
import { stars } from './stars.js';

const HORIZON = 440;

/** Where a body sits on its arc, from rising in the east (right) to setting. */
function arc(f) {
  return { x: 900 - 600 * f, y: HORIZON + 20 - Math.sin(Math.PI * f) * 125 };
}

/** A soft halo that fades to nothing at its edge. */
const glow = (id, [core, mid, edge], strength) =>
  el('radialGradient', { id }, [
    el('stop', { offset: 0, 'stop-color': core, 'stop-opacity': strength }),
    el('stop', { offset: 0.25, 'stop-color': mid, 'stop-opacity': strength / 2 }),
    el('stop', { offset: 1, 'stop-color': edge, 'stop-opacity': 0 }),
  ]);

export function buildSky(defs) {
  const stops = ['top', 'mid', 'low'].map((key, i) => el('stop', { offset: [0, 0.6, 1][i] }));
  defs.append(el('linearGradient', { id: 'sky', x1: 0, y1: 0, x2: 0, y2: 1 }, stops));
  defs.append(glow('sun-glow', ['#fff6d8', '#ffd27a', '#ffb347'], 0.9), glow('moon-glow', ['#eef1ff', '#bfcaff', '#8fa0ff'], 0.35));

  const starLayer = stars();
  const sun = el('g', { class: 'sky__body' }, [
    el('circle', { r: 120, fill: 'url(#sun-glow)' }),
    el('circle', { r: 28, fill: '#fff3c4' }),
  ]);
  const moon = el('g', { class: 'sky__body' }, [
    el('circle', { r: 90, fill: 'url(#moon-glow)' }),
    el('circle', { r: 20, fill: '#f4f1e1' }),
    el('circle', { r: 3.5, cx: -6, cy: 5, fill: '#dcd7c2' }),
    el('circle', { r: 2.2, cx: 4, cy: 9, fill: '#dcd7c2' }),
  ]);
  const layer = el('g', { class: 'sky' }, [
    el('rect', { width: 1200, height: 900, fill: 'url(#sky)' }),
    starLayer,
    moon,
    sun,
  ]);

  function update(hour, palette) {
    stops.forEach((stop, i) => stop.setAttribute('stop-color', palette[['top', 'mid', 'low'][i]]));
    starLayer.setAttribute('opacity', palette.stars.toFixed(2));
    place(sun, (hour - SUNRISE) / (SUNSET - SUNRISE));
    const night = 24 - SUNSET + SUNRISE;
    place(moon, (((hour - SUNSET + 24) % 24) - 0.6) / (night - 1.2));
  }

  return { layer, update };
}

function place(body, f) {
  const visible = f > -0.05 && f < 1.05;
  body.setAttribute('visibility', visible ? 'visible' : 'hidden');
  if (!visible) return;
  const { x, y } = arc(f);
  body.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
}
