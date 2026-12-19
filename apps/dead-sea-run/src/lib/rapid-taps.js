// `count` taps on `node` within `ms` of each other's span: onDone fires, and
// the count starts over.

export function onRapidTaps(node, count, ms, onDone) {
  let times = [];
  node.addEventListener('click', () => {
    const t = performance.now();
    times = [...times, t].filter((at) => t - at <= ms).slice(-count);
    if (times.length < count) return;
    times = [];
    onDone();
  });
}
