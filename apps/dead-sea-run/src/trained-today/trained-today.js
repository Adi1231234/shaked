// "רצתי היום!": one tap a day marks a training day. They dance, confetti
// flies, and a note counts her training days and the streak. A second tap the
// same day only says it is already marked. Kept per device ("האימונים שלך").

import './trained-today.css';
import { now } from '../lib/time.js';
import { feedback } from '../sound/feedback.js';
import { dance } from './dance.js';
import { markDay, trainingDays } from './log.js';
import { israelDay, streak } from './streak.js';

const NOTE_MS = 3200;

const inARow = (n) => (n === 1 ? 'יום אחד ברצף' : `${n} ימים ברצף`);

function element(tag, className, text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

/** The note above the button, refilled and shown again on every tap. */
function noteBox() {
  const box = element('div', 'trained-note');
  box.setAttribute('role', 'status');
  const [title, row, total] = ['trained-note__title', 'trained-note__row', 'trained-note__total'].map((c) =>
    box.appendChild(element('p', c)),
  );
  let timer = 0;
  return {
    box,
    show(fresh, days, today) {
      title.textContent = fresh ? 'כל הכבוד!' : 'היום כבר מסומן';
      row.textContent = inARow(streak(days, today));
      total.textContent = `האימונים שלך: ${days.length}`;
      box.classList.add('is-shown');
      clearTimeout(timer);
      timer = setTimeout(() => box.classList.remove('is-shown'), NOTE_MS);
    },
  };
}

export function enableTrainedToday(runners, burst, onMarked = () => {}) {
  const button = element('button', 'trained-button', 'רצתי היום!');
  button.type = 'button';
  const note = noteBox();
  const markDone = () => button.classList.toggle('is-done', trainingDays().includes(israelDay(now())));

  button.addEventListener('click', () => {
    const today = israelDay(now());
    const fresh = markDay(today);
    note.show(fresh, trainingDays(), today);
    markDone();
    feedback(fresh ? 'jingle' : 'pop');
    if (!fresh) return;
    onMarked();
    const box = button.getBoundingClientRect();
    burst(box.left + box.width / 2, box.top, 0.9);
    dance(runners);
  });

  markDone();
  document.body.append(note.box, button);
}
