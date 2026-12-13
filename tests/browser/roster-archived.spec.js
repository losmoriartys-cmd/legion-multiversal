const { test, expect } = require('@playwright/test');
const { readFileSync } = require('node:fs');
const nodePath = require('node:path');

const roster = JSON.parse(readFileSync(nodePath.join(__dirname, '..', '..', 'data', 'roster.json'), 'utf8'));

// Se archiva a un participante de la primera experiencia (BarFender, BIT-011) para comprobar las dos mitades de la regla:
// sale de las grillas y los conteos actuales, pero su historial y sus colaboraciones se conservan.
const ARCHIVED_ID = 'akuma';

test('un integrante archivado sale del roster actual pero conserva su historial de colaboraciones', async ({ page }) => {
  test.setTimeout(60000);
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  const modified = JSON.parse(JSON.stringify(roster));
  const hero = modified.heroes.find(item => item.id === ARCHIVED_ID);
  expect(hero, 'el integrante a archivar existe en data/roster.json').toBeTruthy();
  hero.public_status = 'archived';
  hero.archived_at = '2027-01-01';
  await page.route('**/data/roster.json*', route => route.fulfill({ contentType: 'application/json', body: JSON.stringify(modified) }));

  await page.goto('/');
  await page.evaluate(() => switchChapter(2));
  const activeCount = roster.heroes.filter(item => item.public_status !== 'archived').length;
  await expect(page.locator('.comic-roster-card')).toHaveCount(activeCount - 1);
  await expect(page.locator('.comic-roster-card[data-creator-id="' + ARCHIVED_ID + '"]')).toHaveCount(0);

  // El historial no se pierde: BIT-011 sigue mostrando a los cuatro participantes, el archivado incluido.
  await page.evaluate(() => switchChapter(12));
  await page.evaluate(() => window.gamesRegistryReady);
  await expect(page.locator('#collab-games-registry')).toHaveAttribute('data-collab-ready', 'true');
  const card = page.locator('#collab-registry-grid [data-collab-session="BIT-011"]');
  await expect(card).toHaveCount(1);
  await card.locator('details.collab-ficha > summary').click();
  await expect(card.locator('[data-collab-participant]')).toHaveCount(4);
  await expect(card.locator('[data-collab-participant="' + ARCHIVED_ID + '"]')).toHaveCount(1);
  expect(pageErrors.filter(message => !/twitch|jtvnw/i.test(message))).toEqual([]);
});
