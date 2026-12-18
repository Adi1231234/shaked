// The sound on or off, from the button in the top left corner. On unless she
// turned it off; the choice is kept on this device.

import './sound.css';
import { load, save } from '../lib/store.js';
import { CUES } from './cues.js';
import { buzz } from './haptics.js';

const KEY = 'dead-sea-run/muted/v1';

let muted = load(KEY, false) === true;

export const isMuted = () => muted;

const SPEAKER = '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/>';
const WAVES = '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>';
const CROSS = '<path d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>';

function render(button) {
  button.setAttribute('aria-pressed', String(muted));
  button.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${SPEAKER}${muted ? CROSS : WAVES}</svg>`;
}

export function addMuteButton() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'mute';
  button.setAttribute('aria-label', 'השתקת צלילים');
  button.addEventListener('click', () => {
    muted = !muted;
    save(KEY, muted);
    render(button);
    buzz(CUES.pop.buzz);
    if (!muted) CUES.pop.play();
  });
  render(button);
  document.body.append(button);
}
