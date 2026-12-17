// The one star that waits for her tap on iPhones: it sits where her name
// will appear and breathes. Tapped, it flares wide and goes out while the
// rest of the sky comes up.

import { FOCUS_Y } from '../words/ink.js';

const FLARE_S = 1.1;
const WARM = [1, 0.9, 0.76];

export function createBeacon(view) {
  let shown = false;
  let releasedAt = null;

  return {
    show() { shown = true; },
    release(clock) { releasedAt = clock; },

    write(batch, clock) {
      if (!shown) return;
      const t = releasedAt == null ? 0 : (clock - releasedAt) / FLARE_S;
      if (t >= 1) {
        shown = false;
        return;
      }
      const y = ((FOCUS_Y - 0.5) * view.height) / view.scale;
      const breathe = 1 + 0.16 * Math.sin(clock * 2.1);
      const flare = 1 + t * 2.5;
      const fade = (1 - t) ** 2;
      batch.push(0, y, 1, 6.5 * breathe * flare, fade, 0, 0, ...WARM, 0);
      batch.push(0, y, 1, 22 * breathe * flare, 0.3 * fade, 0, 0, ...WARM, 0);
      batch.push(0, y, 1, 60 * flare, 0.12 * fade, 0, 0, ...WARM, 0);
    },
  };
}
