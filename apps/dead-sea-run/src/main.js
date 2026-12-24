import './styles/base.css';
import './styles/hud.css';
import './styles/count.css';
import './styles/status.css';
import './styles/scene.css';
import './styles/runners.css';
import './styles/landscape.css';
import { createConfetti } from './celebration/confetti.js';
import { celebrate } from './celebration/celebrate.js';
import { buildChen } from './chen/chen.js';
import { enableChenPeek } from './chen-peek/chen-peek.js';
import { enableCrown } from './crown/crown-watch.js';
import { renderClock, renderHud } from './hud/view.js';
import { journeyAt } from './journey/state.js';
import { wait } from './lib/motion.js';
import { now } from './lib/time.js';
import { enableLongPress } from './long-press/long-press.js';
import { enableCheers } from './runners/cheer.js';
import { buildRunners } from './runners/runners.js';
import { buildScene } from './scene/index.js';
import { enableSeaFloat } from './sea-float/sea-float.js';
import { enableShakeSprint } from './shake-sprint/shake-sprint.js';
import { enableSignCards } from './sign-cards/sign-cards.js';
import { enableSkySwitch } from './sky-switch/sky-switch.js';
import { addMuteButton } from './sound/mute.js';
import { enableTrainedToday } from './trained-today/trained-today.js';

const scene = buildScene(document.getElementById('scene'));
const runners = buildRunners(scene);
const confetti = createConfetti(document.getElementById('confetti'));
const chen = buildChen(scene, runners, confetti.burst);
enableCheers(runners.team, confetti.burst, () => shown.phase);
enableSkySwitch(scene);
enableSeaFloat(scene, runners, confetti.burst, chen.seaWay);
enableSignCards(scene);
const updateCrown = enableCrown(runners, confetti.burst);
enableTrainedToday(runners, confetti.burst, () => updateCrown(1500));
enableLongPress(runners);
enableChenPeek(() => shown.phase);
enableShakeSprint(runners);
addMuteButton();
updateCrown(3800); // after the morning run

let shown = journeyAt(now());
renderHud(shown);
chen.setPhase(shown.phase);
runners.place(shown.yesterday);

/** Once a second: the clock; on a new day or phase, the words and the runners. */
let minute = -1;
function tick() {
  const t = now();
  const journey = journeyAt(t);
  if (journey.phase !== shown.phase || journey.day !== shown.day) {
    renderHud(journey);
    runners.place(journey.progress);
    if (journey.phase !== shown.phase) {
      chen.setPhase(journey.phase);
      celebrate(journey.phase, confetti);
    }
    shown = journey;
  }
  if (Math.floor(t / 60_000) !== minute) {
    minute = Math.floor(t / 60_000);
    scene.setTime(t);
  }
  renderClock(journey);
  setTimeout(tick, 1000 - (t % 1000));
}
tick();

// The camera settles on the next frame, then they run from yesterday to today.
requestAnimationFrame(() => document.documentElement.classList.add('is-ready'));
await wait(900);
await runners.run(shown.yesterday, shown.progress, 2800);
celebrate(shown.phase, confetti);
