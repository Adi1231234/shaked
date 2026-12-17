// The gyroscope reports tilt relative to the phone, not to the screen. Turn
// the phone sideways and "tilt right" becomes the device's front-back axis,
// so the two readings are swapped and signed by how the screen is rotated.

export function screenAngle() {
  const angle = screen.orientation?.angle ?? window.orientation ?? 0;
  return ((angle % 360) + 360) % 360;
}

/** beta/gamma deltas -> x (right edge down is +) and y (bottom edge down is +). */
export function toScreenAxes(beta, gamma, angle = screenAngle()) {
  switch (angle) {
    case 90: return { x: beta, y: -gamma };
    case 180: return { x: -gamma, y: -beta };
    case 270: return { x: -beta, y: gamma };
    default: return { x: gamma, y: beta };
  }
}

export function onScreenTurn(callback) {
  if (screen.orientation) screen.orientation.addEventListener('change', callback);
  else addEventListener('orientationchange', callback);
}
