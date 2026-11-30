const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ context }) => {
  await context.route('**/api/contact', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ configured: false, turnstileSiteKey: null })
  }));
});

test('Roster conserva ocho expedientes, dos métricas canónicas y colaboradores identificados', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => switchChapter(2));
  await expect(page.locator('#chapter-2')).toHaveClass(/active/);
  const cards = page.locator('.comic-roster-card');
  await expect(cards).toHaveCount(8);
  for (const card of await cards.all()) {
    await expect(card.locator('.lm-roster-role')).toBeVisible();
    await expect(card.locator('.lm-roster-card-metrics')).toBeVisible();
    await expect(card.locator('.lm-roster-metric')).toHaveCount(2);
    const creatorId = await card.getAttribute('data-creator-id');
    const labels = await card.locator('.lm-roster-metric small').allTextContents();
    if (creatorId === 'pato-oratoris') {
      expect(labels).toEqual(['SUSCRIPTORES', 'VISTAS']);
      await expect(card).toHaveAttribute('data-roster-role', 'collaborator');
    } else {
      expect(labels).toEqual(['SEGUIDORES', 'PROMEDIO OBS.']);
    }
    const details = await card.locator('.lm-roster-metric').evaluateAll(nodes => nodes.map(node => node.title));
    expect(details.every(detail => detail.includes('Captura:'))).toBe(true);
  }
  await expect(page.locator('.comic-roster-card[data-creator-id="pato-oratoris"]')).toContainText('COLABORADOR');
  expect(errors).toEqual([]);
});

test('Roster V3 mantiene cuatro columnas en escritorio y dos en móvil sin desbordes', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => switchChapter(2));
  const firstCard = page.locator('.comic-roster-card').first();
  await expect(firstCard).toBeVisible();
  const desktopColumns = await firstCard.evaluate(el => getComputedStyle(el.parentElement).gridTemplateColumns.split(' ').length);
  expect(desktopColumns).toBe(4);
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileColumns = await firstCard.evaluate(el => getComputedStyle(el.parentElement).gridTemplateColumns.split(' ').length);
  expect(mobileColumns).toBe(2);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const animation = await firstCard.evaluate(el => getComputedStyle(el).animationName);
  expect(animation).toBe('none');
});
