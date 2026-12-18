// Tap a runner and she jumps and calls out to her friend. Chen's tap is the
// same act with her own words (src/chen/).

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

/** She jumps, calls out `text` over her head and throws a little confetti in her colour. */
export const cheer = (member, text, burst) =>
  perform([member], async () => {
    const { runner, parts } = member;
    feedback('boing');
    const head = parts.head.getBoundingClientRect();
    bubble(parts.head, text);
    burst(head.left + head.width / 2, head.top, 0.25, [runner.accent, '#ffd166']);
    await hop(parts);
  });

export function enableCheers(team, burst) {
  team.forEach((member, i) => {
    const friend = team[(i + 1) % team.length].runner.name;
    // a click, not a pointerdown: only a finished tap may start the sound
    member.parts.root.addEventListener('click', () => cheer(member, pick([...SHOUTS, `קדימה ${friend}!`]), burst));
  });
}
