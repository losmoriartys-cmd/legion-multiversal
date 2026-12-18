const { test, expect } = require('@playwright/test');

async function mockSummary(page, mutate) {
  await page.route('**/data-resumen.json*', async route => {
    const response = await route.fetch();
    const data = await response.json();
    data.updated_at = new Date().toISOString();
    mutate(data);
    await route.fulfill({ response, json: data });
  });
}

test('franja de transmisiones sin directos: muestra el próximo horario publicado y el aviso completo', async ({ page }) => {
  await mockSummary(page, data => {
    const key = data.active_channels[0];
    Object.values(data.channels).forEach(channel => { channel.live = false; channel.is_live = false; });
    data.channels[key].schedule = { status: 'published', segments: [{
      start_time: new Date(Date.now() + 26 * 3600e3).toISOString(),
      end_time: new Date(Date.now() + 29 * 3600e3).toISOString(),
      title: 'Retro', category: 'Retro'
    }] };
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('#home-live-status')).toContainText(/sin directos ahora · próximo:/i);
  const notice = page.locator('#home-live-updated');
  await expect(notice).toContainText('No es una conexión en tiempo real.');
  expect(await notice.evaluate(node => node.scrollWidth <= node.clientWidth + 1)).toBe(true);
});

test('franja de transmisiones en vivo: título chico, estado en una línea y aviso visible en móvil', async ({ page }) => {
  await mockSummary(page, data => {
    data.active_channels.slice(0, 2).forEach(key => { data.channels[key].live = true; });
  });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const strip = page.locator('.home-live-strip');
    await expect(strip).toHaveClass(/lm-live-on/);
    await expect(page.locator('#home-live-status')).toContainText(/en directo:/i);
    const titleSize = await page.locator('#home-live-title').evaluate(node => parseFloat(getComputedStyle(node).fontSize));
    expect(titleSize).toBeLessThan(14);
    await expect(page.locator('#home-live-updated')).toBeVisible();
    expect((await strip.boundingBox()).height).toBeLessThanOrEqual(150);
  }
});
