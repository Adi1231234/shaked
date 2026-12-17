// When nothing drives the scene (no gyroscope, permission refused, nothing
// moved yet) it sways on its own: slow, unrelated sines that never repeat
// in a way the eye can catch.

export function drift(nowMs) {
  const s = nowMs / 1000;
  return {
    x: Math.sin(s * 0.11) * 0.55 + Math.sin(s * 0.037 + 2) * 0.25,
    y: Math.sin(s * 0.083 + 1.3) * 0.4 + Math.sin(s * 0.029) * 0.2,
  };
}
