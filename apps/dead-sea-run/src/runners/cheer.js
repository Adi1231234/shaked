// Tap a runner and she jumps and calls out to her friend, words for the
// phase they are in (words.js). Chen's tap is the same act with her own
// words (src/chen/).

import { pick } from '../lib/math.js';
import { feedback } from '../sound/feedback.js';
import { say, tagTop } from './bubble.js';
import { HOP, hop } from './moves.js';
import { perform } from './stage.js';
import { shoutsFor } from './words.js';

// Her idle bounce lifts her tag too, by up to this (body units): Chen's jump
// for joy once they have finished (chen.css) is the biggest.
const BOUNCE = 14;

// The bubble floats over her name tag, high enough that the tag, rising with
// her bounce and her jump, never reaches it.
function bubble(member, text) {
  const top = tagTop(member);
  const rise = (HOP + BOUNCE) * member.parts.hop.getScreenCTM().d;
  say(top.x, top.y - rise, text);
}

/** She jumps, calls out `text` over her name tag and throws a little confetti in her colour. */
export const cheer = (member, text, burst) =>
  perform([member], async () => {
    const { runner, parts } = member;
    feedback('boing');
    const head = parts.head.getBoundingClientRect();
    bubble(member, text);
    burst(head.left + head.width / 2, head.top, 0.25, [runner.accent, '#ffd166']);
    await hop(parts);
  });

/** `phase` tells the phase on show (journey/state.js) at the moment of the tap. */
export function enableCheers(team, burst, phase) {
  team.forEach((member, i) => {
    const friend = team[(i + 1) % team.length].runner.name;
    // a click, not a pointerdown: only a finished tap may start the sound
    member.parts.root.addEventListener('click', () => cheer(member, pick(shoutsFor(phase(), friend)), burst));
  });
}
