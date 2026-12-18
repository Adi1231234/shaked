// The card a sign opens: one <dialog>, built once and refilled for each sign.
// It closes on its X, on a tap outside it and on Escape. Opening focuses the
// card itself, so the X does not light up with a focus ring on every tap.

const LOCK = `<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
  <rect x="4.5" y="10.5" width="15" height="11" rx="2.5" fill="currentColor"/>
  <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/>
</svg>`;

function build() {
  const dialog = document.createElement('dialog');
  dialog.className = 'sign-card';
  dialog.setAttribute('aria-labelledby', 'sign-card-title');
  dialog.innerHTML = `
    <div class="sign-card__inner" tabindex="-1" autofocus>
      <button class="sign-card__close" type="button" aria-label="סגירה">×</button>
      <p class="sign-card__date"></p>
      <div class="sign-card__lock">${LOCK}</div>
      <h2 class="sign-card__title" id="sign-card-title"></h2>
      <p class="sign-card__note"></p>
    </div>`;
  dialog.querySelector('.sign-card__close').addEventListener('click', () => dialog.close());
  // the dialog itself is only hit outside the card: that is a tap on the backdrop
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.body.append(dialog);
  return dialog;
}

let dialog = null;

/** Opens the card with these words; `locked` shows the lock. */
export function openCard({ date, title, note, locked }) {
  dialog ??= build();
  const fill = (part, text) => (dialog.querySelector(`.sign-card__${part}`).textContent = text);
  fill('date', date);
  fill('title', title);
  fill('note', note);
  dialog.classList.toggle('is-locked', locked);
  if (!dialog.open) dialog.showModal();
}
