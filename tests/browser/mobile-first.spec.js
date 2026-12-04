const { test, expect } = require('@playwright/test');
const WIDTHS = [320, 360, 390, 430];
const CHAPTERS = ['0', '2', '4', '10'];

test('la navegación y los capítulos principales no fuerzan scroll horizontal en móvil', async ({ page }) => {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.locator('#chapter-0')).toHaveClass(/active/);
    const nav = page.locator('header .primary-navigation .nav-btn').first();
    await expect(nav).toBeVisible();
    expect(await nav.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
    for (const chapter of CHAPTERS) {
      const control = page.locator('header .primary-navigation .nav-btn[data-chapter="' + chapter + '"]').first();
      if (!(await control.count())) continue;
      await control.click();
      await expect(page.locator('#chapter-' + chapter)).toHaveClass(/active/);
      const dimensions = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth }));
      expect(dimensions.document, 'document overflow at ' + width + 'px in chapter ' + chapter).toBeLessThanOrEqual(width + 1);
      expect(dimensions.body, 'body overflow at ' + width + 'px in chapter ' + chapter).toBeLessThanOrEqual(width + 1);
    }
  }
});

test('EN VIVO ofrece salida directa en móviles que no admiten el ancho mínimo del reproductor Twitch', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await page.route('**/data-resumen.json*', route => route.fulfill({
    status: 200, contentType: 'application/json',
    body: JSON.stringify({
      schema_version:1, source:'Playwright mobile fixture', updated_at:new Date().toISOString(), sampling_interval_minutes:15,
      active_channels:['ther0d3r1k'],
      collection:{expected_channels:1,resolved_channels:1,status_complete:true,coverage_complete:true,sampled_channels:['ther0d3r1k'],skipped_channels:[]},
      channels:{ther0d3r1k:{login:'ther0d3r1k',display_name:'TheR0D3R1K',twitch_url:'https://twitch.tv/ther0d3r1k',live:true,current_viewers:31,current_game:'BarFender',current_title:'Probando el canal',last_status_at:new Date().toISOString(),updated_at:new Date().toISOString()}}
    })
  }));
  await page.locator('.nav-btn-live[data-chapter="10"]').click();
  await expect(page.locator('.lp-live-card')).toHaveCount(1);
  await expect(page.locator('.lp-live-card a.lp-btn.is-primary')).toContainText('VER EN TWITCH');
  await expect(page.locator('.lp-live-card [data-lp="watch"]')).toHaveCount(0);
  const dimensions = await page.evaluate(() => ({viewport:innerWidth,document:document.documentElement.scrollWidth}));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
});
