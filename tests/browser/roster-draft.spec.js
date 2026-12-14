const { test, expect } = require('@playwright/test');
const { readFileSync } = require('node:fs');
const nodePath = require('node:path');

const roster = JSON.parse(readFileSync(nodePath.join(__dirname, '..', '..', 'data', 'roster.json'), 'utf8'));

// Un alta en preparación (public_status: 'draft') existe en los datos pero todavía no figura en el sitio.
const DRAFT_ID = 'akuma';

test('un alta en preparación no figura en el roster ni en los conteos públicos', async ({ page }) => {
  test.setTimeout(60000);
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  const modified = JSON.parse(JSON.stringify(roster));
  const hero = modified.heroes.find(item => item.id === DRAFT_ID);
  expect(hero, 'el integrante existe en data/roster.json').toBeTruthy();
  hero.public_status = 'draft';
  await page.route('**/data/roster.json*', route => route.fulfill({ contentType: 'application/json', body: JSON.stringify(modified) }));

  await page.goto('/');
  await page.evaluate(() => switchChapter(2));
  const visible = roster.heroes.filter(item => item.public_status !== 'archived' && item.public_status !== 'draft').length;
  await expect(page.locator('.comic-roster-card')).toHaveCount(visible - 1);
  await expect(page.locator('.comic-roster-card[data-creator-id="' + DRAFT_ID + '"]')).toHaveCount(0);
  expect(pageErrors.filter(message => !/twitch|jtvnw/i.test(message))).toEqual([]);
});
