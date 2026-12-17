// iPhones (iOS 13+) only share the gyroscope after a tap and a yes. The page
// never waits for it: the sky drifts on its own, and a quiet "לחצי עליי"
// under the words invites the tap. The first tap anywhere asks; whatever the
// answer, the hint fades away. Everywhere else the hint never shows.

export const needsPermission = () =>
  typeof DeviceOrientationEvent !== 'undefined'
  && typeof DeviceOrientationEvent.requestPermission === 'function';

const FADE_MS = 900;

function ask() {
  try {
    return DeviceOrientationEvent.requestPermission().catch(() => 'denied');
  } catch {
    return Promise.resolve('denied');
  }
}

/** Shows the hint and asks on the first tap (it must be asked inside the tap). */
export function offerTilt(hint, target) {
  hint.hidden = false;
  const once = () => {
    target.removeEventListener('click', once);
    target.removeEventListener('touchend', once);
    ask().then(() => {
      hint.animate([{ opacity: getComputedStyle(hint).opacity }, { opacity: 0 }], { duration: FADE_MS, easing: 'ease-out', fill: 'forwards' })
        .finished.then(() => hint.remove());
    });
  };
  target.addEventListener('click', once);
  target.addEventListener('touchend', once);
}
