// iPhones (iOS 13+) only share the gyroscope after a tap and a yes. When that
// gate exists, a soft "tap here" covers the scene; the tap asks, and the
// cover fades away whatever the answer. Everywhere else nothing is shown.

export const needsPermission = () =>
  typeof DeviceOrientationEvent !== 'undefined'
  && typeof DeviceOrientationEvent.requestPermission === 'function';

const FADE_MS = 900;

async function ask() {
  try {
    return (await DeviceOrientationEvent.requestPermission()) === 'granted';
  } catch {
    return false; // refused or unavailable: the scene drifts on its own instead
  }
}

/** Shows the cover and resolves with whether tilt was allowed. */
export function offerStart(cover) {
  cover.hidden = false;
  return new Promise((resolve) => {
    cover.addEventListener('click', async () => {
      const asking = ask(); // must start inside the tap, before any await
      cover.disabled = true;
      const fade = cover.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: FADE_MS,
        easing: 'ease-out',
        fill: 'forwards',
      });
      fade.finished.then(() => cover.remove());
      resolve(await asking);
    }, { once: true });
  });
}
