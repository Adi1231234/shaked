// Shooting stars: a bright head and a tail that thins and cools behind it,
// drawn as a short run of points. One crosses the sky every so often, and a
// tap launches one from under her finger.

import { lerp } from '../lib/math.js';
import { seeded } from '../lib/random.js';

const DEPTH = 4; // behind the words, in front of most of the sky
const TRAIL = 34;
const LENGTH = 0.55; // glass units
const SPEED = 2.6; // glass units a second
const HEAD = [0.86, 0.92, 1];
const TAIL = [1, 0.8, 0.6];

export function createShootingStars({ calm }) {
  const rand = seeded(17);
  let live = [];
  let next = 7;

  const launch = (sx, sy, angle, clock) => {
    live.push({ sx, sy, dx: Math.cos(angle), dy: Math.sin(angle), born: clock, life: 0.9 + rand() * 0.5 });
  };

  return {
    /** From a tap at (sx, sy) in glass units: off toward a random lower edge. */
    launchFrom(sx, sy, clock) {
      launch(sx, sy, Math.PI * (0.15 + rand() * 0.7), clock);
    },

    update(clock) {
      live = live.filter((s) => clock - s.born < s.life);
      if (calm || clock < next) return;
      next = clock + 6 + rand() * 10;
      const leftward = rand() < 0.5;
      const angle = leftward ? Math.PI * (0.72 + rand() * 0.12) : Math.PI * (0.16 + rand() * 0.12);
      launch((rand() * 2 - 1) * 1.4, -1.6 - rand() * 0.6, angle, clock);
    },

    write(batch, clock) {
      for (const s of live) {
        const age = clock - s.born;
        const fade = Math.sin(Math.PI * (age / s.life));
        const hx = s.sx + s.dx * SPEED * age;
        const hy = s.sy + s.dy * SPEED * age;
        for (let k = 0; k < TRAIL; k++) {
          const back = k / TRAIL;
          const x = hx - s.dx * LENGTH * back * Math.min(1, age * 4);
          const y = hy - s.dy * LENGTH * back * Math.min(1, age * 4);
          const size = 2.4 * (1 - back) ** 0.6 + 0.3;
          const light = fade * (1 - back) ** 1.6;
          batch.push(x * DEPTH, y * DEPTH, DEPTH, size, light, 0, 0,
            lerp(HEAD[0], TAIL[0], back), lerp(HEAD[1], TAIL[1], back), lerp(HEAD[2], TAIL[2], back), 0);
        }
      }
    },
  };
}
