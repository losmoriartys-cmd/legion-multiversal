const { test, expect } = require('@playwright/test');

// En celular cada banner de capítulo muestra la ilustración completa (con las caras del grupo)
// y el texto va debajo: el relleno superior reserva el alto exacto de la imagen según su proporción.
const CHAPTERS = [1, 2, 3, 12, 10, 9, 6];

test('móvil: los banners de capítulo reservan la ilustración completa sobre el texto', async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  for (const id of CHAPTERS) {
    await page.evaluate(chapter => switchChapter(chapter), id);
    const banner = page.locator('#chapter-' + id + ' > .lm-chapter-banner');
    await expect(banner).toBeVisible();
    const { width, paddingTop, ratio } = await banner.evaluate(node => ({
      width: node.getBoundingClientRect().width,
      paddingTop: parseFloat(getComputedStyle(node).paddingTop),
      ratio: parseFloat(getComputedStyle(node).getPropertyValue('--lm-banner-r')),
    }));
    expect(ratio).toBeGreaterThan(1.7);
    // alto de la imagen = ancho / proporción, más 14 px de aire
    expect(Math.abs(paddingTop - (width / ratio + 14))).toBeLessThan(1.5);
  }
});

test('el botón principal de la portada es oro con texto negro', async ({ page }) => {
  await page.goto('/');
  const primary = page.locator('#chapter-0 .executive-hero-actions .executive-button').first();
  await expect(primary).toHaveCSS('background-color', 'rgb(255, 215, 0)');
  await expect(primary).toHaveCSS('color', 'rgb(5, 5, 6)');
});
