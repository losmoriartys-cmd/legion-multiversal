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
  const readRosterLayout = () => page.locator('#roster-selector').evaluate(host => {
    const root = host.querySelector('.lm-roster-grid');
    const group = root?.querySelector('.roster-v3-group');
    const grid = group?.querySelector('.roster-v3-group-grid');
    return {
      hostWidth: host.getBoundingClientRect().width,
      rootWidth: root?.getBoundingClientRect().width || 0,
      groupWidth: group?.getBoundingClientRect().width || 0,
      gridWidth: grid?.getBoundingClientRect().width || 0,
      rootDisplay: root ? getComputedStyle(root).display : 'missing',
      columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0
    };
  });
  const desktopLayout = await readRosterLayout();
  expect(desktopLayout.rootDisplay).toBe('block');
  expect(desktopLayout.groupWidth).toBeGreaterThan(desktopLayout.hostWidth * 0.9);
  expect(desktopLayout.gridWidth).toBeGreaterThan(desktopLayout.hostWidth * 0.9);
  expect(desktopLayout.columns).toBe(4);
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileLayout = await readRosterLayout();
  expect(mobileLayout.rootDisplay).toBe('block');
  expect(mobileLayout.groupWidth).toBeGreaterThan(mobileLayout.hostWidth * 0.9);
  expect(mobileLayout.gridWidth).toBeGreaterThan(mobileLayout.hostWidth * 0.9);
  expect(mobileLayout.columns).toBe(2);
  const mobileTextOverflow = await page.locator('#roster-selector .lm-roster-role, #roster-selector .lm-roster-metric small, #roster-selector .comic-roster-photo-copy strong').evaluateAll(nodes =>
    nodes.map(node => ({
      text: (node.textContent || '').trim(),
      scrollWidth: node.scrollWidth,
      clientWidth: node.clientWidth
    })).filter(item => item.scrollWidth > item.clientWidth + 1)
  );
  expect(mobileTextOverflow).toEqual([]);
  const mobileMetricColumns = await page.locator('#roster-selector .lm-roster-card-metrics').first().evaluate(node =>
    getComputedStyle(node).gridTemplateColumns.split(' ').length
  );
  expect(mobileMetricColumns).toBe(1);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const animation = await firstCard.evaluate(el => getComputedStyle(el).animationName);
  expect(animation).toBe('none');
});
