// Things a visitor does on a page, played in the real browser once the page
// has loaded. Each takes the page and its URL and returns the problems found.

import { config } from '../../apps/dead-sea-run/src/config.js';
import { deadSeaEggs } from './egg-interactions.mjs';
import { shoutsFor } from '../../apps/dead-sea-run/src/runners/words.js';

/** Opens the card of one date sign and checks its words, then closes it with the X. */
async function signCard(page, day, expected) {
  await page.locator(`.sign[data-day="${day}"]`).click({ timeout: 10000 });
  const card = page.locator('dialog.sign-card[open]');
  await card.waitFor({ timeout: 5000 });
  const text = await card.innerText();
  await card.locator('.sign-card__close').click({ timeout: 5000 });
  await card.waitFor({ state: 'detached', timeout: 5000 });
  return text.includes(expected) ? [] : [`sign ${day} opened "${text.replace(/\s+/g, ' ').trim()}"`];
}

/**
 * Dead Sea: with the clock pinned to 10 January, the sign for 1 January (day
 * 14) is behind them and opens its note; the one for 22 January (day 35) is
 * ahead and opens locked.
 */
async function deadSeaSigns(page, url) {
  await page.goto(`${url}?now=2027-01-10T12:00`, { waitUntil: 'load' });
  return [...(await signCard(page, 14, 'עברתן את זה!')), ...(await signCard(page, 35, 'עוד 12 ימים'))];
}

/** Dead Sea: Chen is not on the page the evening before the race, and stands at the finish on race morning. */
async function deadSeaChen(page, url) {
  const chenAt = async (now) => {
    await page.goto(`${url}?now=${now}`, { waitUntil: 'load' });
    return page.locator('.chen').count();
  };
  const problems = [];
  if (await chenAt('2027-02-04T20:00')) problems.push('Chen is on the page before race day');
  if (!(await chenAt('2027-02-05T06:00'))) problems.push('Chen is missing on race morning');
  return problems;
}

/**
 * Dead Sea: Shaked, tapped once the morning run is over, calls out a line of
 * that phase: a road line on a normal day, a celebration after the finish.
 */
async function deadSeaShouts(page, url) {
  const shoutAt = async (now) => {
    await page.goto(`${url}?now=${now}`, { waitUntil: 'load' });
    // her idle bounce never lets her hold still, so the tap goes straight to her
    await page.locator('.runner[data-runner="shaked"].is-idle').dispatchEvent('click', {}, { timeout: 10000 });
    return page.locator('.shout').innerText({ timeout: 5000 });
  };
  const problems = [];
  for (const [phase, now] of [['journey', '2027-01-10T12:00'], ['done', '2027-02-05T13:00']]) {
    const said = await shoutAt(now);
    const lines = config.runners.flatMap(({ name }) => shoutsFor(phase, name));
    if (!lines.includes(said)) problems.push(`Shaked called out "${said}" at ${now}, not a ${phase} line`);
  }
  return problems;
}

export const INTERACTIONS = {
  'dead-sea-run/': async (page, url) => [
    ...(await deadSeaSigns(page, url)),
    ...(await deadSeaChen(page, url)),
    ...(await deadSeaShouts(page, url)),
    ...(await deadSeaEggs(page, url)),
  ],
};
