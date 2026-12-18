// Tap a runner and she jumps and calls out to her friend.

import { pick } from '../lib/math.js';
import { feedback } from '../sound/feedback.js';
import { hop } from './moves.js';
import { perform } from './stage.js';

const SHOUTS = ['יאללה!', 'אנחנו על זה!', 'עוד קצת!', 'איזה כיף!', 'ים המלח, אנחנו באות!'];

function bubble(target, text) {
  const box = target.getBoundingClientRect();
  const node = document.createElement('div');
  node.className = 'shout';
  node.textContent = text;
  node.style.left = `${box.left + box.width / 2}px`;
  node.style.top = `${box.top}px`;
  document.body.append(node);
  node.addEventListener('animationend', () => node.remove());
}

export function enableCheers(team, burst) {
  team.forEach((member, i) => {
    const { runner, parts } = member;
    const friend = team[(i + 1) % team.length].runner.name;
    // a click, not a pointerdown: only a finished tap may start the sound
    parts.root.addEventListener('click', () =>
      perform([member], async () => {
        feedback('boing');
        const head = parts.head.getBoundingClientRect();
        bubble(parts.head, pick([...SHOUTS, `קדימה ${friend}!`]));
        burst(head.left + head.width / 2, head.top, 0.25, [runner.accent, '#ffd166']);
        await hop(parts);
      }),
    );
  });
}
