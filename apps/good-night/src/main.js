// Wires the page together: the sky, the stars that write her name, her
// finger, and whatever tilts the view.

import { createContext } from './gl/context.js';
import { prefersCalm } from './lib/calm.js';
import { runLoop } from './lib/loop.js';
import { createCamera } from './motion/camera.js';
import { listenToPointer } from './motion/pointer.js';
import { createSources } from './motion/sources.js';
import { listenToTilt } from './motion/tilt.js';
import { createScene } from './render/scene.js';
import { createShootingStars } from './sky/shooting.js';
import { createBeacon } from './start/beacon.js';
import { createOpening } from './start/opening.js';
import { needsPermission, offerStart } from './start/permission.js';
import { createHand } from './touch/hand.js';
import { listenToTouch } from './touch/touch.js';
import { createChoreography } from './words/choreography.js';
import { fontReady } from './words/font.js';
import { FOCUS_Y } from './words/ink.js';
import { phrases } from './words/phrases.js';
import { cyclePlain } from './words/plain.js';
import { createSwarm } from './words/swarm.js';

const root = document.documentElement;
const canvas = document.querySelector('.sky');
const phrase = document.querySelector('.phrase');
const calm = prefersCalm();
const stage = createContext(canvas);
root.style.setProperty('--focus-y', `${FOCUS_Y * 100}%`);

if (!stage) {
  root.dataset.sky = 'plain';
  cyclePlain(phrase, phrases);
} else {
  const { gl, view } = stage;
  const wordStars = Math.min(view.width, view.height) > 600 ? 4000 : 2400; // larger words on a big screen
  const scene = createScene(gl, view, wordStars);
  const swarm = createSwarm(wordStars, view, { calm });
  const choreography = createChoreography({ swarm, phrases, view, calm, onLine: (p) => { phrase.textContent = p; } });
  const hand = createHand();
  const shooting = createShootingStars({ calm });
  const beacon = createBeacon(view);
  const waiting = !calm && needsPermission();
  const opening = createOpening({ waiting });
  let fontsIn = false;
  let started = false;
  let now = 0;

  fontReady().then(() => { fontsIn = true; });
  addEventListener('resize', () => { if (started) choreography.relayout(now); });

  const sources = createSources();
  const camera = calm ? () => [0, 0] : createCamera(sources.sample);
  if (!calm) {
    listenToTilt(sources.tilt);
    listenToPointer(sources.pointer);
    listenToTouch(canvas, { hand, shooting, view, clock: () => now });
  }
  if (waiting) {
    beacon.show();
    offerStart(document.querySelector('.start')).then(() => {
      beacon.release(now);
      opening.begin(now);
    });
  }

  runLoop((clock, dt) => {
    now = clock;
    if (!started && fontsIn && opening.wordsDue(clock)) {
      choreography.start(clock);
      started = true;
    }
    choreography.update(clock);
    hand.update(dt);
    shooting.update(clock);
    swarm.step(clock, dt, hand);
    swarm.write(scene.words, clock);
    scene.sparks.reset();
    shooting.write(scene.sparks, clock);
    beacon.write(scene.sparks, clock);
    scene.sparks.upload();

    scene.draw({
      ...opening.light(clock),
      time: clock,
      cam: camera(dt),
      spin: calm ? 0 : clock * ((Math.PI * 2) / 1500),
      twinkle: calm ? 0 : 1,
      touch: hand.touchUniform(),
      shock: hand.shockUniform(clock),
    });
    root.dataset.sky = 'lit';
  });
}
