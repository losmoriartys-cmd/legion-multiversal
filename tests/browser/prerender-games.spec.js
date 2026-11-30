const {test,expect}=require('@playwright/test');

test('Arsenal y sesiones quedan prerenderizados sin JavaScript',async({browser},testInfo)=>{
  const context=await browser.newContext({javaScriptEnabled:false,baseURL:testInfo.project.use.baseURL});
  const page=await context.newPage();
  await page.goto('/');
  await expect(page.locator('#arsenal-grid [data-prerendered="true"]')).toHaveCount(18);
  await expect(page.locator('#arsenal-grid [data-session-id]')).toHaveCount(11);
  await expect(page.locator('#arsenal-registry-summary strong')).toHaveText(['18','11','14','7']);
  await expect(page.locator('#arsenal-registry-summary')).toContainText('POV REGISTRADOS');
  await expect(page.locator('#arsenal-game-barfender [data-session-id="BIT-011"]')).toContainText('BarFender');
  await expect(page.locator('#arsenal-game-barfender')).toContainText('BarFender');
  await expect(page.locator('.arsenal-registry-controls')).toBeHidden();
  await expect(page.locator('#arsenal-roulette-button')).toBeHidden();
  await expect(page.locator('.arsenal-roulette-panel')).toBeHidden();
  await context.close();
});

test('si falla games.json se conservan los 18 juegos y se deshabilitan los filtros',async({page})=>{
  await page.route('**/data/games.json',route=>route.abort());
  await page.goto('/#chapter-12');
  await expect(page.locator('#arsenal-grid [data-prerendered="true"]')).toHaveCount(18);
  await expect(page.locator('#arsenal-registry-status')).toContainText('se conserva la versión HTML');
  await expect(page.locator('#arsenal-grid [data-session-id]')).toHaveCount(11);
  await expect(page.locator('.arsenal-registry-controls input')).toBeDisabled();
  const selects = page.locator('.arsenal-registry-controls select');
  await expect(selects).toHaveCount(3);
  for (let index = 0; index < 3; index += 1) {
    await expect(selects.nth(index)).toBeDisabled();
  }
});
