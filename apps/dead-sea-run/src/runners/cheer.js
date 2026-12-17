// Tap a runner and she jumps and calls out to her friend.

import { pick } from '../lib/math.js';
import { tween } from '../lib/motion.js';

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
  team.forEach(({ runner, parts }, i) => {
    const friend = team[(i + 1) % team.length].runner.name;
    let busy = false;
    parts.root.addEventListener('pointerdown', async () => {
      if (busy) return;
      busy = true;
      const head = parts.head.getBoundingClientRect();
      bubble(parts.head, pick([...SHOUTS, `קדימה ${friend}!`]));
      burst(head.left + head.width / 2, head.top, 0.25, [runner.accent, '#ffd166']);
      await tween(700, (t) => {
        const y = -Math.sin(Math.PI * t) * 34;
        parts.hop.setAttribute('transform', `translate(0 ${y.toFixed(1)})`);
      });
      busy = false;
    });
  });
}
