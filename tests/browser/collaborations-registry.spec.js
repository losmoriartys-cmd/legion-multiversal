const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/#chapter-12');
  await page.waitForFunction(() => window.arsenalRegistryReady);
});

test('Among Us distingue participantes de los canales POV en la misma ficha', async ({ page }) => {
  const card = page.locator('#arsenal-game-among-us');
  await expect(card).toHaveCount(1);
  await card.locator('.arsenal-game-sessions > summary').click();
  const session = card.locator('[data-session-id="BIT-008"]');
  await expect(session.locator('.arsenal-session-participants li')).toHaveCount(4);
  await expect(session.locator('.arsenal-session-link').filter({ hasText: 'POV' })).toHaveCount(2);
  await expect(session.locator('.arsenal-session-participants')).toContainText('AKUMA');
  await expect(session.locator('.arsenal-session-participants')).toContainText('HABITOS');
  await expect(session.locator('.arsenal-session-participants')).toContainText('LADY MORIARTY');
  await expect(session.locator('.arsenal-session-participants')).toContainText('ROD3R1K');
  await expect(session.locator('.arsenal-session-links')).toContainText('MORIARTYS');
  await expect(session.locator('.arsenal-session-links')).toContainText('ROD3R1K');
  await expect(session.locator('.arsenal-session-participants')).not.toContainText('MORIARTYS');
});

test('PEAK conserva el POV de Akuma y el VOD público', async ({ page }) => {
  const card = page.locator('#arsenal-game-peak');
  await expect(card).toHaveCount(1);
  await card.locator('.arsenal-game-sessions > summary').click();
  const link = card.locator('[data-session-id="BIT-010"] .arsenal-session-link').filter({ hasText: 'POV' });
  await expect(link).toHaveAttribute('href', 'https://www.twitch.tv/videos/2934341574');
});

test('BarFender concentra los cuatro clips y la referencia histórica sin crear BIT-012', async ({ page }) => {
  const card = page.locator('#arsenal-game-barfender');
  await expect(card).toHaveCount(1);
  await card.locator('.arsenal-game-sessions > summary').click();
  const session = card.locator('[data-session-id="BIT-011"]');
  await expect(session.locator('.arsenal-session-link').filter({ hasText: 'CLIP' })).toHaveCount(4);
  await expect(session.locator('[data-open-commercial="true"]')).toHaveAttribute('href', '#barfender-expediente');
  await expect(page.locator('#barfender-expediente')).toContainText('EXP-001');
  await expect(card.locator('[data-session-id="BIT-012"]')).toHaveCount(0);
  await expect(card.locator('[data-session-id]')).toHaveCount(1);
});

test('búsqueda, categoría y jugadores filtran el mismo catálogo de juegos', async ({ page }) => {
  const cards = page.locator('#arsenal-grid [data-arsenal-game]');
  await page.locator('#arsenal-search').fill('Fortnite');
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toHaveAttribute('data-game-id', 'fortnite');
  await page.locator('#arsenal-search').fill('');
  await page.locator('#arsenal-category-filter').selectOption('Terror cooperativo');
  await expect(cards).toHaveCount(5);
  await page.locator('#arsenal-category-filter').selectOption('all');
  await page.locator('#arsenal-players-filter').selectOption('4');
  const ids = await cards.evaluateAll(nodes => nodes.map(node => node.dataset.gameId));
  expect(ids).toContain('escape-the-backrooms');
  expect(ids).toContain('barfender');
  expect(ids).not.toContain('minecraft');
});

test('el catálogo único evita una segunda grilla de sesiones por juego', async ({ page }) => {
  await expect(page.locator('#arsenal-grid [data-arsenal-game]')).toHaveCount(18);
  await expect(page.locator('#collab-registry-grid')).toHaveCount(0);
  await expect(page.locator('#collab-registry-grid [data-collab-session]')).toHaveCount(0);
});
