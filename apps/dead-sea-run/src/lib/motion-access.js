// whenMotionAllowed: runs `start` once the page may read the phone's motion.
// Android and most browsers just allow it. Safari on the iPhone makes the page
// ask, and only from a tap, so the one quiet request goes with the first
// pointerdown (the system shows its own prompt, we show nothing). A denial is
// remembered on the device and never asked again. With no motion API at all
// (desktop), nothing happens.

import { load, save } from './store.js';

const DENIED = 'dead-sea-run/motion-denied/v1';

export function whenMotionAllowed(start) {
  if (typeof DeviceMotionEvent === 'undefined') return;
  if (typeof DeviceMotionEvent.requestPermission !== 'function') {
    start();
    return;
  }
  if (load(DENIED, false)) return;
  document.addEventListener(
    'pointerdown',
    async () => {
      try {
        if ((await DeviceMotionEvent.requestPermission()) === 'granted') start();
        else save(DENIED, true);
      } catch {
        save(DENIED, true);
      }
    },
    { once: true },
  );
}
