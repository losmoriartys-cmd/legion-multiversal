const { test, expect } = require('@playwright/test');

test('menú escritorio: enlaces de texto y solo Para marcas y Sumate como botones', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const nav = page.locator('.primary-navigation');
  await expect(nav.locator('.nav-btn').first()).toBeVisible();
  const style = (loc) => loc.evaluate(n => { const c = getComputedStyle(n); return { bg: c.backgroundColor, border: c.borderTopWidth, color: c.color }; });
  const text = await style(nav.locator('[data-chapter="1"]'));
  expect(text.bg).toBe('rgba(0, 0, 0, 0)');
  expect(text.border).toBe('0px');
  const join = await style(nav.locator('[data-chapter="6"]'));
  expect(join.bg).toBe('rgb(255, 215, 0)');
  expect(join.color).toBe('rgb(5, 5, 6)');
  const brands = await style(nav.locator('a[href="./marcas/"]'));
  expect(brands.border).toBe('1px');
  expect(brands.color).toBe('rgb(255, 215, 0)');
});

test('menú móvil: una sola fila compacta que se desplaza y encabezado bajo', async ({ page }) => {
  for (const width of [360, 390, 600]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.locator('.primary-navigation .nav-act')).toHaveCount(3);
    const nav = page.locator('.primary-navigation');
    const navBox = await nav.boundingBox();
    expect(navBox.height).toBeLessThanOrEqual(48);
    const headerBox = await page.locator('body > header').first().boundingBox();
    expect(headerBox.height).toBeLessThanOrEqual(135);
    const tops = await nav.locator('.nav-btn').evaluateAll(nodes => new Set(nodes.map(n => Math.round(n.getBoundingClientRect().top / 8))).size);
    expect(tops).toBeLessThanOrEqual(2); // misma fila (el botón Sumate se centra con margen)
    expect(await nav.evaluate(n => n.scrollWidth > n.clientWidth)).toBe(true);
  }
});

test('menú móvil: el botón de sonido es un ícono y el menú no cambia de altura al cargar', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const sound = await page.locator('#sound-toggle').boundingBox();
  expect(sound.width).toBeLessThanOrEqual(44);
  const before = (await page.locator('.primary-navigation').boundingBox()).height;
  await page.waitForTimeout(1500);
  const after = (await page.locator('.primary-navigation').boundingBox()).height;
  expect(after).toBe(before);
});
