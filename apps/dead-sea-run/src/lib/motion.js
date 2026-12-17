// Animation plumbing: one place that knows about reduced motion and frames.

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Calls onFrame(t) with t going 0..1 over `ms`, then resolves.
 * With reduced motion it jumps straight to the end.
 */
export function tween(ms, onFrame) {
  return new Promise((resolve) => {
    if (reducedMotion() || ms <= 0) {
      onFrame(1);
      resolve();
      return;
    }
    const start = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - start) / ms);
      onFrame(t);
      if (t < 1) requestAnimationFrame(frame);
      else resolve();
    };
    requestAnimationFrame(frame);
  });
}

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
