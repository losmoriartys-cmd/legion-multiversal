const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/#chapter-12');
  await expect(page.locator('#arsenal-registry')).toBeVisible();
  await page.waitForFunction(() => window.arsenalRegistryReady);
});

test('el registro único contiene 18 juegos, 11 sesiones, 14 POV y 7 por descubrir', async ({ page }) => {
  const cards = page.locator('#arsenal-grid [data-arsenal-game]');
  await expect(cards).toHaveCount(18);
  await expect(page.locator('#arsenal-registry-summary strong')).toHaveText(['18', '11', '14', '7']);
  await expect(page.locator('#arsenal-registry-summary')).toContainText('POV REGISTRADOS');
  const sessionCards = page.locator('#arsenal-grid [data-session-id]');
  await expect(sessionCards).toHaveCount(11);
  await expect(page.locator('#arsenal-grid .arsenal-session-link').filter({ hasText: 'ABRIR VOD' })).toHaveCount(14);
  await page.locator('#arsenal-status-filter').selectOption('discovery');
  await expect(cards).toHaveCount(7);
  await page.locator('#arsenal-status-filter').selectOption('documented');
  await expect(cards).toHaveCount(11);
});

test('BIT-011 y EXP-001 permanecen dentro del expediente BarFender', async ({ page }) => {
  const bar = page.locator('#arsenal-game-barfender');
  await expect(bar).toHaveCount(1);
  await bar.locator('.arsenal-game-sessions > summary').click();
  const session = bar.locator('[data-session-id="BIT-011"]');
  await expect(session).toBeVisible();
  await expect(session.locator('.arsenal-session-participants li')).toHaveCount(4);
  for (const creator of ['Demian', 'Lady Moriarty', 'ROD3R1K', 'Akuma']) {
    await expect(session).toContainText(creator);
  }
  await expect(session.locator('.arsenal-session-link')).toHaveCount(7);
  await expect(session.locator('[data-open-commercial="true"]')).toHaveAttribute('href', '#barfender-expediente');
  await expect(page.locator('#barfender-expediente')).toContainText('EXP-001');
});

test('el catálogo único no duplica juegos ni genera una Bitácora paralela', async ({ page }) => {
  await expect(page.locator('#arsenal-grid [data-arsenal-game]')).toHaveCount(18);
  await expect(page.locator('#collab-registry-grid')).toHaveCount(0);
  await expect(page.locator('#collab-games-registry')).toHaveCount(0);
});
