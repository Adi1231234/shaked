// Without WebGL there are no stars to write with: the lines are shown as
// plain text instead, fading one into the next (see .plain in base.css).

const EVERY_MS = 6000;

export function cyclePlain(el, phrases) {
  let i = 0;
  el.textContent = phrases[0];
  setInterval(() => {
    i = (i + 1) % phrases.length;
    el.animate([{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], { duration: 1600 });
    setTimeout(() => { el.textContent = phrases[i]; }, 800);
  }, EVERY_MS);
}
