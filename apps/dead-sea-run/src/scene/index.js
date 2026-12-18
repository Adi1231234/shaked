// Puts the landscape together, back to front, and keeps it in step with the
// time of day. Returns the road so the runners can find their way on it, and
// the sky, the sea and the signs, which answer a tap (and the finish sign,
// which steps aside for Chen on race day).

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
  const markers = buildMarkers(road);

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
    markers,
    finish.line,
    ground.salt,
    runnersLayer,
    finish.gate,
  );

  let real = 0; // the hour in Israel right now
  let shift = 0; // how many hours ahead the sky is shown (a tap on the sky)

  function render() {
    const hour = (real + shift) % 24;
    const palette = paletteAt(hour);
    sky.update(hour, palette);
    applyLight(palette.light);
    // straight on the body, not a custom property on the root: that would
    // restyle every element on each frame of a sky change
    document.body.style.backgroundColor = palette.top;
    document.documentElement.classList.toggle('is-night', palette.stars > 0.5);
  }

  const setTime = (t) => {
    real = hourOfDay(t);
    render();
  };
  const shiftSky = (hours) => {
    shift = hours;
    render();
  };

  return {
    road,
    runnersLayer,
    gate: finish.gate,
    setTime,
    hour: () => real,
    shiftSky,
    travelled: asphalt.travelled,
    defs,
    sky: sky.layer,
    sea: ground.sea,
    markers,
    finishSign: finish.sign,
  };
}
