// What her finger is doing to the sky right now, eased so stars never jerk:
// dragging pushes them aside, holding still pulls them into a swirl, a tap
// sends a ring outward. The star field reads it as shader uniforms; the
// stars of the words read it as forces.

import { easeStep } from '../lib/math.js';

const EASE_MS = { on: 120, off: 420 };
const REACH = { push: 85, pull: 170 }; // CSS px
const STRENGTH = { push: 0.55, pull: -0.6 };

export function createHand() {
  let target = 0;
  let shock = { x: 0, y: 0, at: -99 };
  let kicks = [];

  const hand = {
    x: 0, y: 0, mode: 'push', power: 0,
    get reach() { return REACH[hand.mode]; },

    follow(x, y, mode) {
      hand.x = x;
      hand.y = y;
      hand.mode = mode;
      target = 1;
    },
    lift() { target = 0; },
    tap(x, y, clock) {
      shock = { x, y, at: clock };
      kicks.push({ x, y });
    },
    takeKicks() {
      const taken = kicks;
      kicks = [];
      return taken;
    },

    update(dt) {
      hand.power += (target - hand.power) * easeStep(dt * 1000, target ? EASE_MS.on : EASE_MS.off);
    },
    /** [x, y, strength, reach] for the sky shader. */
    touchUniform() {
      return [hand.x, hand.y, STRENGTH[hand.mode] * hand.power, hand.reach];
    },
    /** [x, y, seconds since the tap, strength] for the sky shader. */
    shockUniform(clock) {
      const age = clock - shock.at;
      return [shock.x, shock.y, age, age < 2 ? 1 : 0];
    },
  };
  return hand;
}
