// Every so often, a shooting star. Rare enough to be a small surprise.
// Each streak is a fresh element that removes itself when its CSS animation ends.

const FIRST_MS = 4000;
const MIN_GAP_MS = 9000;
const MAX_GAP_MS = 20000;

const between = (min, max) => min + Math.random() * (max - min);

function launch(layer) {
  const streak = document.createElement('i');
  streak.className = 'shooting-star';
  streak.style.setProperty('--x', `${between(25, 95).toFixed(1)}%`);
  streak.style.setProperty('--y', `${between(8, 40).toFixed(1)}%`);
  streak.style.setProperty('--angle', `${between(145, 165).toFixed(1)}deg`);
  streak.addEventListener('animationend', () => streak.remove(), { once: true });
  layer.append(streak);
}

export function scheduleShootingStars(layer) {
  const next = (delay) => setTimeout(() => {
    launch(layer);
    next(between(MIN_GAP_MS, MAX_GAP_MS));
  }, delay);
  next(FIRST_MS);
}
