// The shake egg, played in the real browser with synthetic devicemotion
// events: a strong shake starts the sprint, gentle motion does not, a second
// shake in the cooldown does not restart it, and it ends by itself.

const URL_NOW = '?now=2027-01-10T12:00';
const SPRINTING = '.runner.is-sprinting';

/** Dispatches `n` motion readings of `force` m/s2 (a shake is several in a row). */
const motion = (page, force, n = 4) =>
  page.evaluate(
    ([f, count]) => {
      for (let i = 0; i < count; i++) {
        window.dispatchEvent(new DeviceMotionEvent('devicemotion', { acceleration: { x: f, y: 0, z: 0 } }));
      }
    },
    [force, n],
  );

const sprinters = (page) => page.locator(SPRINTING).count();

/** Both of them stand on the road: nobody's feet in the sea or off the screen. */
const onScreen = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.runner')].every((r) => {
      const b = r.getBoundingClientRect();
      return b.left >= 0 && b.right <= innerWidth && b.bottom <= innerHeight;
    }),
  );

export async function shakeSprint(page, url) {
  const problems = [];
  await page.goto(`${url}${URL_NOW}`, { waitUntil: 'load' });
  await page.locator('.runner[data-runner="shaked"].is-idle').waitFor({ timeout: 15000 });
  await page.locator('.runner[data-runner="zohar"].is-idle').waitFor({ timeout: 15000 });

  await motion(page, 6, 8);
  await page.waitForTimeout(300);
  if (await sprinters(page)) problems.push('gentle motion started a sprint');

  await motion(page, 30);
  try {
    await page.waitForFunction(() => document.querySelectorAll('.runner.is-sprinting').length === 2, null, { timeout: 2000 });
  } catch {
    problems.push('a strong shake did not start both runners sprinting');
    return problems;
  }
  if (!(await onScreen(page))) problems.push('a sprinting runner left the screen');

  await page.waitForTimeout(1500);
  await motion(page, 30); // inside the cooldown, mid-sprint
  await page.waitForTimeout(2000); // 3.8 s in: a restart would still be sprinting past 4 s
  await page.locator(SPRINTING).first().waitFor({ state: 'detached', timeout: 3000 }).catch(() => problems.push('the sprint did not end by itself'));

  await page.waitForTimeout(500);
  await motion(page, 30); // after the sprint but inside the 8 s cooldown
  await page.waitForTimeout(300);
  if (await sprinters(page)) problems.push('a second shake inside the cooldown restarted the sprint');
  if ((await page.locator('.runner.is-idle').count()) !== 2) problems.push('the idle bounce did not come back after the sprint');
  return problems;
}
