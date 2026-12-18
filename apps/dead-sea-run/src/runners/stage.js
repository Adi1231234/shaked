// One act at a time. While a runner is in the middle of something (the
// morning run, a jump, a swim), a tap that wants her too waits or is let go,
// so two animations never pull the same figure in two directions.

const busy = new Map(); // member -> the act she is in

/**
 * Runs `act` with `members` to itself. If any of them is busy it gives up and
 * returns false, or with `queue` waits for her to be free first.
 */
export async function perform(members, act, { queue = false } = {}) {
  for (;;) {
    const held = members.map((m) => busy.get(m)).filter(Boolean);
    if (held.length === 0) break;
    if (!queue) return false;
    await Promise.allSettled(held);
  }
  const running = act();
  members.forEach((m) => busy.set(m, running));
  try {
    await running;
  } finally {
    members.forEach((m) => busy.delete(m));
  }
  return true;
}
