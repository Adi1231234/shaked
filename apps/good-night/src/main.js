// Wires the page together: the sky, the words, and whatever moves them.

import { prefersCalm } from './lib/calm.js';
import { createSources } from './motion/sources.js';
import { listenToPointer } from './motion/pointer.js';
import { listenToTilt } from './motion/tilt.js';
import { startParallax } from './motion/parallax.js';
import { lightSky } from './sky/sky.js';
import { scheduleShootingStars } from './sky/shooting-stars.js';
import { needsPermission, offerStart } from './start/permission.js';
import { cyclePhrases } from './text/cycler.js';
import { phrases } from './text/phrases.js';

const sky = document.querySelector('.sky');
const calm = prefersCalm();

lightSky(sky);
cyclePhrases(sky.querySelector('.phrase'), phrases, { calm });

if (!calm) {
  const sources = createSources();
  listenToTilt(sources.tilt);
  listenToPointer(sources.pointer);
  startParallax(sky.querySelectorAll('[data-depth]'), sources.sample);
  scheduleShootingStars(sky.querySelector('.stars-near'));
  // With less motion asked for there is nothing to tilt, so no reason to ask.
  if (needsPermission()) offerStart(document.querySelector('.start'));
}
