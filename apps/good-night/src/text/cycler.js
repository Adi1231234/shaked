// Shows one phrase at a time: it surfaces out of a blur, rests, then fades up
// and away before the next one arrives. Web Animations, so each step simply
// awaits the previous one - no timers to drift and no transitionend to miss.

const ENTER_MS = 1800;
const REST_MS = 2800;
const LEAVE_MS = 1400;
const GAP_MS = 350;
const EASE = 'cubic-bezier(.22, .61, .36, 1)';

const DREAMY = {
  enter: [
    { opacity: 0, filter: 'blur(14px)', transform: 'translate3d(0, .35em, 0) scale(.97)' },
    { opacity: 1, filter: 'blur(0)', transform: 'translate3d(0, 0, 0) scale(1)' },
  ],
  leave: [
    { opacity: 1, filter: 'blur(0)', transform: 'translate3d(0, 0, 0) scale(1)' },
    { opacity: 0, filter: 'blur(10px)', transform: 'translate3d(0, -.3em, 0) scale(1.02)' },
  ],
};

const PLAIN = {
  enter: [{ opacity: 0 }, { opacity: 1 }],
  leave: [{ opacity: 1 }, { opacity: 0 }],
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const play = (el, keyframes, duration) =>
  el.animate(keyframes, { duration, easing: EASE, fill: 'both' }).finished;

export async function cyclePhrases(el, phrases, { calm = false } = {}) {
  const motion = calm ? PLAIN : DREAMY;
  for (let i = 0; ; i = (i + 1) % phrases.length) {
    el.textContent = phrases[i];
    await play(el, motion.enter, ENTER_MS);
    await wait(REST_MS);
    await play(el, motion.leave, LEAVE_MS);
    await wait(GAP_MS);
  }
}
