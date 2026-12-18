// Tap a date sign: a card with that week's note if they have passed it, or a
// lock and the days left to it if it is still ahead (and the sign shakes).

import './sign-cards.css';
import { config } from '../config.js';
import { reducedMotion } from '../lib/motion.js';
import { DAY, at, dayMonth, now } from '../lib/time.js';
import { feedback } from '../sound/feedback.js';
import { openCard } from './card.js';
import { LOCKED, PASSED, START, WEEKS, daysLeft } from './notes.js';

const start = at(config.journeyStart);

function shake(sign) {
  if (reducedMotion()) return;
  const board = sign.querySelector('.sign__board');
  board.classList.remove('is-shaking');
  // restart the animation even if it is still running from the last tap
  void board.getBoundingClientRect();
  board.classList.add('is-shaking');
  board.addEventListener('animationend', () => board.classList.remove('is-shaking'), { once: true });
}

/** The words for the sign that marks `day`, as of time `t`. */
function wordsFor(day, t) {
  const when = start + day * DAY;
  const date = dayMonth(when);
  if (day === 0) return { date, ...START, locked: false };
  if (t >= when) return { date, title: PASSED, note: WEEKS[day / 7 - 1] ?? '', locked: false };
  return { date, title: daysLeft(Math.ceil((when - t) / DAY)), note: LOCKED, locked: true };
}

export function enableSignCards(scene) {
  scene.markers.addEventListener('click', (event) => {
    const sign = event.target.closest('.sign');
    if (!sign) return;
    const words = wordsFor(Number(sign.dataset.day), now());
    feedback('pop');
    if (words.locked) shake(sign);
    openCard(words);
  });
}
