// onShake: calls `callback` when the phone is really shaken. A shake is
// `hits` hard jolts within `within` ms; walking is far below the threshold,
// and after a shake nothing counts for `cooldown` ms, so it never retriggers.
// Listens on window for devicemotion; with no such event it never fires.

const GRAVITY = 9.81; // m/s2, for phones that only report acceleration with gravity in it

/** How hard the phone is being pushed right now, in m/s2 (0 if it cannot tell). */
function force(event) {
  const free = event.acceleration;
  if (free && free.x != null) return Math.hypot(free.x, free.y ?? 0, free.z ?? 0);
  const g = event.accelerationIncludingGravity;
  return g && g.x != null ? Math.abs(Math.hypot(g.x, g.y ?? 0, g.z ?? 0) - GRAVITY) : 0;
}

export function onShake(callback, { threshold = 15, hits = 2, within = 700, cooldown = 8000 } = {}) {
  let jolts = [];
  let quietUntil = 0;
  window.addEventListener('devicemotion', (event) => {
    const t = performance.now();
    if (t < quietUntil || force(event) < threshold) return;
    jolts = [...jolts.filter((at) => t - at <= within), t];
    if (jolts.length < hits) return;
    jolts = [];
    quietUntil = t + cooldown;
    callback();
  });
}
