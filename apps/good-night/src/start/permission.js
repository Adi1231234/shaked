// iPhones (iOS 13+) only share the gyroscope after a tap and a yes. When that
// gate exists, the waiting star and "לחצי עליי" cover the sky; the tap asks,
// and the cover fades away whatever the answer (a refusal just leaves the
// sky drifting on its own). Everywhere else nothing is shown.

export const needsPermission = () =>
  typeof DeviceOrientationEvent !== 'undefined'
  && typeof DeviceOrientationEvent.requestPermission === 'function';

const FADE_MS = 700;

function ask() {
  try {
    return DeviceOrientationEvent.requestPermission().catch(() => 'denied');
  } catch {
    return Promise.resolve('denied');
  }
}

/** Shows the cover; resolves the moment she taps it. */
export function offerStart(cover) {
  cover.hidden = false;
  return new Promise((resolve) => {
    cover.addEventListener('click', () => {
      ask(); // must start inside the tap itself; the answer needs no waiting for
      cover.disabled = true;
      cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_MS, easing: 'ease-out', fill: 'forwards' })
        .finished.then(() => cover.remove());
      resolve();
    }, { once: true });
  });
}
