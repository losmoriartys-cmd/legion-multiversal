const { test, expect } = require('@playwright/test');
const { ROSTER_COUNT } = require('./roster-count');

test.beforeEach(async ({ context }) => {
  await context.route('**/api/contact', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ configured: false, turnstileSiteKey: null })
  }));
});

test('Roster conserva los ocho expedientes en una sola grilla sin separar por grupos', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.evaluate(() => switchChapter(2));
  await expect(page.locator('#chapter-2')).toHaveClass(/active/);
  await expect(page.locator('.comic-roster-card')).toHaveCount(ROSTER_COUNT);
  await expect(page.locator('.roster-v3-group')).toHaveCount(1);
  await expect(page.locator('.roster-v3-group h3')).toHaveCount(0);
  await expect(page.locator('#chapter-2')).not.toContainText(/FORMACIÓN|COLABORADORES/);
  await expect(page.locator('.roster-v3-count')).toHaveText('Mostrando 8 de 8');

  const search = page.getByRole('searchbox', { name: 'Buscar por nombre, tema, juego o arquetipo' });
  await search.fill('fantasma');
  await expect(page.locator('.roster-v3-count')).toHaveText('Mostrando 1 de 8');
  await expect(page.locator('.comic-roster-card:visible')).toHaveCount(1);
  await search.fill('');
  await page.getByLabel('Filtrar por tema').selectOption('Terror');
  await expect(page.locator('.comic-roster-card:visible')).toHaveCount(1);
  await page.getByLabel('Filtrar por tema').selectOption('all');
  await page.getByLabel('Ordenar perfiles', { exact: true }).selectOption('days');
  await expect(page.locator('.comic-roster-card')).toHaveCount(ROSTER_COUNT);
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
