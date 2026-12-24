// The Dead Sea run's secrets, played in the real browser: a long press flips a
// runner (a tap still cheers), five quick taps on the headline bring Chen to
// peek, and seven training days in a row crown both runners.

import { chenPeekLayers } from './peek-layers.mjs';
import { shakeSprint } from './shake-sprint-check.mjs';

const JOURNEY = '2027-01-10T12:00';
const RACE_MORNING = '2027-02-05T06:00';

const open = async (page, url, now) => page.goto(`${url}?now=${now}`, { waitUntil: 'load' });

/** The middle of Shaked's head on screen, where a finger would land. */
async function headSpot(page) {
  const slot = page.locator('.runner[data-runner="shaked"].is-idle .runner__head-slot');
  const box = await slot.boundingBox({ timeout: 10000 });
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}

async function longPress(page, url) {
  await open(page, url, JOURNEY);
  const problems = [];
  const at = await headSpot(page);
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.waitForTimeout(800);
  const flipped = await page.locator('.runner.is-flipping').count();
  await page.mouse.up();
  if (!flipped) problems.push('a long press did not make her flip');
  if (await page.locator('.shout').count()) problems.push('a long press also cheered');
  await page.locator('.is-flipping').waitFor({ state: 'detached', timeout: 5000 });
  await page.mouse.click(at.x, at.y);
  await page.locator('.shout').waitFor({ timeout: 5000 });
  if (await page.locator('.runner.is-flipping').count()) problems.push('a short tap flipped her');
  return problems;
}

const tapHeadline = async (page, n) => {
  for (let i = 0; i < n; i++) await page.locator('.hud__kicker').click({ timeout: 10000 });
};

async function chenPeek(page, url) {
  const problems = [];
  await open(page, url, JOURNEY);
  await tapHeadline(page, 4);
  await page.waitForTimeout(300);
  if (await page.locator('.chen-peek').count()) problems.push('Chen peeked after only four taps');
  await tapHeadline(page, 1);
  try {
    await page.locator('.chen-peek.is-in').waitFor({ timeout: 3000 });
    await page.locator('.shout').waitFor({ timeout: 3000 });
    const box = await page.locator('.chen-peek').boundingBox();
    if (box.y + box.height > page.viewportSize().height + 1) problems.push('Chen peeks from below the screen');
    await page.locator('.chen-peek').waitFor({ state: 'detached', timeout: 9000 });
  } catch {
    problems.push('five taps on the headline did not bring Chen in and out');
  }
  await open(page, url, RACE_MORNING);
  await tapHeadline(page, 5);
  await page.waitForTimeout(800);
  if (await page.locator('.chen-peek').count()) problems.push('Chen peeked on race day, when she is at the finish');
  return problems;
}

/** The marked days ending at the pinned day, `n` of them. */
const daysEnding = (n) =>
  Array.from({ length: n }, (_, i) => new Date(Date.parse('2027-01-10T00:00:00Z') - (n - 1 - i) * 86_400_000).toISOString().slice(0, 10));

async function crownWith(page, url, n) {
  await open(page, url, JOURNEY);
  await page.evaluate((days) => localStorage.setItem('dead-sea-run/trained-days/v1', JSON.stringify(days)), daysEnding(n));
  await open(page, url, JOURNEY);
  await page.locator('.runner__head-slot image').first().waitFor({ state: 'attached', timeout: 10000 });
  return page.locator('.runner__crown:visible').count();
}

/** The crown must sit clear of the name tag above it. */
const crownTouchesTag = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('.runner')].some((runner) => {
      const crown = runner.querySelector('.runner__crown').getBoundingClientRect();
      const tag = runner.querySelector('.runner__tag rect').getBoundingClientRect();
      return crown.bottom > tag.top && crown.top < tag.bottom && crown.right > tag.left && crown.left < tag.right;
    }),
  );

async function crown(page, url) {
  const problems = [];
  if ((await crownWith(page, url, 6)) !== 0) problems.push('a crown shows with only 6 days in a row');
  if ((await crownWith(page, url, 7)) !== 2) problems.push('seven days in a row did not crown both runners');
  if (await crownTouchesTag(page)) problems.push('a crown covers a name tag');
  if ((await crownWith(page, url, 9)) !== 2) problems.push('a longer streak lost the crown');
  return problems;
}

export const deadSeaEggs = async (page, url) => [
  ...(await longPress(page, url)),
  ...(await chenPeek(page, url)),
  ...(await crown(page, url)),
  ...(await chenPeekLayers(page, url)),
  ...(await shakeSprint(page, url)),
];
