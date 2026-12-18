// What every tap calls: feedback('splash') buzzes the phone and, unless the
// sound is off, plays the sound.

import { CUES } from './cues.js';
import { buzz } from './haptics.js';
import { isMuted } from './mute.js';

export function feedback(name) {
  const cue = CUES[name];
  buzz(cue.buzz);
  if (!isMuted()) cue.play();
}
