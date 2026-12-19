// Chen on a visit: she slides in from the edge of the screen, stands on the
// ground at its bottom, waves, says one line and slides out again.

import './chen-peek.css';
import { config } from '../config.js';
import { pick } from '../lib/math.js';
import { wait } from '../lib/motion.js';
import { el } from '../lib/svg.js';
import { say, tagTop } from '../runners/bubble.js';
import { figure } from '../runners/figure.js';
import { loadPhoto } from '../runners/head.js';
import { setTag } from '../runners/tags.js';
import { PEEK_LINES } from './words.js';

const SLIDE_MS = 600;
const STAY_MS = 3600;
// She always comes from the left edge: the bottom left of the screen is sand
// and road on every screen shape, while the sea reaches the bottom right.
const LEAN = 8; // her tag leans towards the middle of the screen (body units)

let visiting = false;

function visitor() {
  const parts = figure(config.friend);
  parts.root.classList.add('chen');
  parts.arms[1].classList.add('chen-peek__wave');
  loadPhoto(config.friend, parts.head, () => {});
  setTag(parts.tag, 1, LEAN);
  parts.root.setAttribute('transform', 'translate(0 -6)');
  const node = el('svg', { class: 'chen-peek', viewBox: '-60 -150 120 156', 'aria-hidden': 'true' }, [parts.root]);
  return { node, member: { parts } };
}

/** One visit. Another asked for while she is here is let go. */
export async function peek() {
  if (visiting) return;
  visiting = true;
  const { node, member } = visitor();
  document.body.append(node);
  node.getBoundingClientRect(); // painted outside the screen first, so it slides
  node.classList.add('is-in');
  await wait(SLIDE_MS);
  const top = tagTop(member);
  say(top.x, top.y - 4, pick(PEEK_LINES), STAY_MS);
  await wait(STAY_MS);
  node.classList.remove('is-in');
  await wait(SLIDE_MS);
  node.remove();
  visiting = false;
}
