// Race day: confetti from both sides of the finish, and the medals go on once
// they are done. Any tap during the celebration throws another handful.

import { reducedMotion } from '../lib/motion.js';

let listening = false;

export function celebrate(phase, confetti) {
  if (phase === 'journey') return;
  document.documentElement.classList.toggle('is-finished', phase === 'done');
  if (reducedMotion()) return;

  const volley = () => {
    confetti.burst(innerWidth * 0.15, innerHeight * 0.75, 1);
    confetti.burst(innerWidth * 0.85, innerHeight * 0.75, 1);
  };
  volley();
  setTimeout(volley, 900);

  if (listening) return;
  listening = true;
  document.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.runner')) return;
    confetti.burst(event.clientX, event.clientY, 0.5);
  });
}
