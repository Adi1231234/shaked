// good-night: whatever her finger does while a line forms (taps, a drag, a
// long press, from the very first frame on), every star must still end up
// in its letter. Runs the real swarm in Node, no browser: it is plain maths.

import { createSwarm } from '../../apps/good-night/src/words/swarm.js';

const VIEW = { width: 390, height: 844, scale: 195 }; // an iPhone 14 in portrait
const COUNT = 400;
const DT = 1 / 60;
const GATHER_AT = 0.7; // when the page calls the first line
const SETTLED_PX = 2;

function targets() {
  const points = new Float32Array(COUNT * 2);
  for (let i = 0; i < COUNT; i++) {
    points[i * 2] = 60 + ((i * 37) % 270);
    points[i * 2 + 1] = 300 + ((i * 53) % 160);
  }
  return points;
}

/** A finger script: taps through the gather, then a drag, then a long press. */
function fingerAt(t, hand) {
  const tapping = t > GATHER_AT && t < 2.6 && Math.round(t / DT) % 12 === 0;
  if (tapping) hand.kicks.push({ x: 120 + (t * 400) % 200, y: 380 });
  hand.power = (t > 1.2 && t < 1.6) || (t > 1.8 && t < 2.3) ? 1 : 0;
  hand.mode = t < 1.7 ? 'push' : 'pull';
  hand.x = 100 + t * 60;
  hand.y = 400;
}

export function checkStarWords() {
  const swarm = createSwarm(COUNT, VIEW, { calm: false });
  const points = targets();
  const hand = { x: 0, y: 0, mode: 'push', power: 0, reach: 120, kicks: [] };
  hand.takeKicks = () => hand.kicks.splice(0);
  const drawn = [];
  const batch = { reset: () => { drawn.length = 0; }, push: (x, y, z) => drawn.push([x, y, z]), upload() {} };

  let gathered = false;
  for (let t = 0; t < 7; t += DT) {
    if (!gathered && t >= GATHER_AT) {
      swarm.gather(points, () => 0, 1, t);
      gathered = true;
    }
    fingerAt(t, hand);
    swarm.step(t, DT, hand);
  }
  swarm.write(batch, 7);

  let lost = 0;
  drawn.forEach(([x, y, z], i) => {
    const px = VIEW.width / 2 + (x / z) * VIEW.scale;
    const py = VIEW.height / 2 + (y / z) * VIEW.scale;
    const off = Math.hypot(px - points[i * 2], py - points[i * 2 + 1]);
    if (!(off < SETTLED_PX)) lost++; // NaN counts as lost
  });
  const problems = lost ? [`${lost}/${COUNT} stars never reached their letter after touches mid-gather`] : [];
  return { path: 'good-night/ stars settle after touches', problems };
}
