// Tap the sea: a splash where the finger touched, and both of them go for a
// float on the Dead Sea. A tap while they are floating only splashes.
// `wayNow` says where they float right now (see float.js); none: near the shore.

import './sea-float.css';
import { perform } from '../runners/stage.js';
import { depthAt } from '../scene/road/path.js';
import { feedback } from '../sound/feedback.js';
import { float } from './float.js';
import { ripple } from './ripple.js';

const DROPS = ['#ffffff', '#a7e4e3', '#4fc0cc'];

/** A point on the screen in the layer's own scene units. */
const toScene = (layer, x, y) => new DOMPoint(x, y).matrixTransform(layer.getScreenCTM().inverse());

export function enableSeaFloat(scene, runners, burst, wayNow = () => undefined) {
  scene.sea.addEventListener('click', (event) => {
    feedback('splash');
    const { x, y } = toScene(scene.sea, event.clientX, event.clientY);
    ripple(scene.sea, x, y, 80 * depthAt(y));
    burst(event.clientX, event.clientY, 0.12, DROPS);
    perform(runners.team, () => float(runners, scene.sea, wayNow()));
  });
}
