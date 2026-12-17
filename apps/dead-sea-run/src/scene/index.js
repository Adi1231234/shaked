// Puts the landscape together, back to front, and keeps it in step with the
// time of day. Returns the road so the runners can find their way on it.

import { el } from '../lib/svg.js';
import { hourOfDay } from '../lib/time.js';
import { buildClouds } from './clouds.js';
import { buildGround } from './ground.js';
import { buildDetails } from './details.js';
import { buildHills } from './hills.js';
import { buildLife } from './life.js';
import { paletteAt } from './palette.js';
import { DEPTH, layer } from './layer.js';
import { buildFinish } from './road/finish.js';
import { buildMarkers } from './road/markers.js';
import { measureRoad } from './road/path.js';
import { buildRoad, trailGradient } from './road/road.js';
import { buildSky } from './sky.js';
import { applyLight } from './tint.js';

export function buildScene(svg) {
  const defs = el('defs', {}, [trailGradient()]);
  svg.append(defs);

  const sky = buildSky(defs);
  const hills = buildHills(defs);
  const ground = buildGround(defs);
  const road = measureRoad(defs);
  const asphalt = buildRoad(road);
  const runnersLayer = layer(DEPTH.ground, [], 'runners');
  const finish = buildFinish(road);

  svg.append(
    sky.layer,
    buildLife(),
    buildClouds(),
    hills.far,
    ground.sea,
    ground.land,
    hills.back,
    hills.haze,
    hills.mid,
    buildDetails(),
    asphalt.layer,
    buildMarkers(road),
    finish.line,
    ground.salt,
    runnersLayer,
    finish.gate,
  );

  function setTime(t) {
    const hour = hourOfDay(t);
    const palette = paletteAt(hour);
    sky.update(hour, palette);
    applyLight(palette.light);
    document.documentElement.style.setProperty('--sky', palette.top);
    document.documentElement.classList.toggle('is-night', palette.stars > 0.5);
  }

  return { road, runnersLayer, setTime, travelled: asphalt.travelled, defs };
}
