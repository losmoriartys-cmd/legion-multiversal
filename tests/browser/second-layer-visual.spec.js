const { test, expect } = require('@playwright/test');

async function openChapter(page, chapter) {
  await page.goto('/');
  await page.evaluate(number => switchChapter(number), chapter);
  await expect(page.locator('#chapter-' + chapter)).toHaveClass(/active/);
}

async function waitForLoadedPortraits(page, selector, expected = 8) {
  await page.waitForFunction(({ selector, expected }) => {
    const images = Array.from(document.querySelectorAll(selector));
    return images.length === expected &&
      images.every(image => image.complete && image.naturalWidth > 0 && image.naturalHeight > 0);
  }, { selector, expected }, { timeout: 30000 });
}

test('Quiénes somos muestra los ocho retratos y conserva colores de identidad', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await openChapter(page, 11);
  const grid = page.locator('#manifesto-people-grid');
  await expect(grid.locator('article')).toHaveCount(8);
  await waitForLoadedPortraits(page, '#manifesto-people-grid article img');
  const creators = await grid.locator('article').evaluateAll(cards => cards.map(card => ({
    id: card.dataset.creatorId || '',
    portrait: card.querySelector('img')?.currentSrc || '',
    accent: getComputedStyle(card).getPropertyValue('--creator-color').trim()
  })));
  expect(creators).toHaveLength(8);
  expect(creators.every(item => item.id && item.portrait && /^#[0-9a-f]{6}$/i.test(item.accent))).toBeTruthy();
  expect(errors).toEqual([]);
});

test('Mapa Multiversal muestra ocho nodos con retratos y abre el expediente seleccionado', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await openChapter(page, 13);
  const map = page.locator('#multiverse-map');
  await expect(map.locator('.multiverse-node')).toHaveCount(8);
  await waitForLoadedPortraits(page, '#multiverse-map .multiverse-node img');
  const identities = await map.locator('.multiverse-node').evaluateAll(nodes => nodes.map(node => ({
    id: node.dataset.creatorId || '',
    name: node.querySelector('strong')?.textContent?.trim() || '',
    accent: getComputedStyle(node).getPropertyValue('--creator-color').trim()
  })));
  expect(identities).toHaveLength(8);
  expect(identities.every(item => item.id && item.name && /^#[0-9a-f]{6}$/i.test(item.accent))).toBeTruthy();
  await map.locator('.multiverse-node').nth(6).click();
  await expect(page.locator('#chapter-2')).toHaveClass(/active/);
  await expect(page.locator('#hero-profile-page')).toBeVisible();
  expect(errors).toEqual([]);
});

test('Comunidad conserva CTAs dentro de la paleta de la nueva interfaz', async ({ page }) => {
  await openChapter(page, 9);
  const cta = page.locator('.belonging-community-archive .chapter-cta');
  await expect(cta).toBeVisible();
  await expect(cta).toHaveCSS('background-color', 'rgb(105, 217, 237)');
  const mobile = page.locator('#chapter-9 .belonging-path-grid');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(mobile.locator('.belonging-path-card')).toHaveCount(3);
});
