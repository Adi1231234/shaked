// Sound made on the spot with Web Audio: no audio files to download. The one
// AudioContext is created by the first sound, which always comes from a tap,
// so the browser lets it start; until then there is no audio at all.

let context = null;
let hiss = null; // a second of white noise, made once and reused

function ready() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return null;
  context ??= new Context();
  if (context.state === 'suspended') context.resume();
  return context;
}

/** Fades `gain` in fast and out by `end`, starting at `start`. */
function envelope(c, start, end, peak) {
  const amp = c.createGain();
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(peak, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, end);
  amp.connect(c.destination);
  return amp;
}

/** A note sliding from `from` to `to` Hz, `at` seconds from now, lasting `ms`. */
export function tone({ type = 'sine', from, to = from, at = 0, ms, gain = 0.2 }) {
  const c = ready();
  if (!c) return;
  const start = c.currentTime + at;
  const end = start + ms / 1000;
  const osc = c.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, end);
  osc.connect(envelope(c, start, end, gain));
  osc.start(start);
  osc.stop(end + 0.05);
}

/** Filtered noise, the band sweeping from `from` to `to` Hz: water, wind. */
export function noise({ from, to = from, at = 0, ms, gain = 0.2, q = 1 }) {
  const c = ready();
  if (!c) return;
  if (!hiss) {
    hiss = c.createBuffer(1, c.sampleRate, c.sampleRate);
    hiss.getChannelData(0).forEach((_, i, data) => (data[i] = Math.random() * 2 - 1));
  }
  const start = c.currentTime + at;
  const end = start + ms / 1000;
  const source = c.createBufferSource();
  source.buffer = hiss;
  const band = c.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.value = q;
  band.frequency.setValueAtTime(from, start);
  band.frequency.exponentialRampToValueAtTime(to, end);
  source.connect(band).connect(envelope(c, start, end, gain));
  source.start(start);
  source.stop(end + 0.05);
}
