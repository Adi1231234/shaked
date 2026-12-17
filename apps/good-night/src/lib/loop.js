// The one animation loop. It runs only while the page is visible: hidden, it
// stops completely, and the clock it hands out counts only time she saw, so
// nothing jumps ahead when she comes back to the tab.

const MAX_STEP_S = 0.1; // a long stall is treated as one slow frame, not a leap

export function runLoop(frame) {
  let clock = 0;
  let prev = null;
  let id = 0;

  const tick = (now) => {
    const dt = prev == null ? 0 : Math.min((now - prev) / 1000, MAX_STEP_S);
    prev = now;
    clock += dt;
    frame(clock, dt);
    id = requestAnimationFrame(tick);
  };

  const start = () => {
    prev = null;
    id = requestAnimationFrame(tick);
  };

  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(id);
    if (!document.hidden) start();
  });
  start();
}
