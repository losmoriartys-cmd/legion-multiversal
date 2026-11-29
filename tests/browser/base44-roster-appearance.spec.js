const { test, expect } = require('@playwright/test');

const CREATOR_IDS = [
  'moriartys',
  'rod3r1k',
  'lady-moriarty',
  'ardipii',
  'akuma',
  'dave-nexus',
  'pato-oratoris',
  'habitos'
];

test.beforeEach(async ({ context }) => {
  await context.route('**/api/contact', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ configured: false, turnstileSiteKey: null })
  }));
});

test('Base44 · retratos monocromáticos, acento propio al interactuar y expediente oscuro', async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await page.evaluate(() => switchChapter(2));
  await expect(page.locator('#chapter-2')).toHaveClass(/active/);
  await page.locator('#chapter-transition').evaluate(el => el.classList.remove('play'));

  const cards = page.locator('#chapter-2 .comic-roster-card');
  await expect(cards).toHaveCount(8);
  const palette = await page.evaluate(async () => {
    const response = await fetch('./data/creator-colors.json');
    const payload = await response.json();
    return payload.creators;
  });

  for (const creatorId of CREATOR_IDS) {
    const card = cards.filter({ has: page.locator('[data-creator-id="' + creatorId + '"]') }).first();
    const target = page.locator('#chapter-2 .comic-roster-card[data-creator-id="' + creatorId + '"]');
    await expect(target).toHaveCount(1);
    const image = target.locator('.comic-roster-photo img');
    await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);

    const expectedColor = palette[creatorId]?.color;
    expect(expectedColor, 'Debe existir color canónico para ' + creatorId).toMatch(/^#[0-9a-f]{6}$/i);
    const cardColor = await target.evaluate(element => element.style.getPropertyValue('--creator-color').trim());
    expect(cardColor.toLowerCase()).toBe(expectedColor.toLowerCase());

    const restingFilter = await image.evaluate(img => getComputedStyle(img).filter);
    expect(restingFilter).toContain('grayscale(1)');

    await target.hover();
    await expect.poll(() => image.evaluate(img => getComputedStyle(img).filter)).toContain('grayscale(0)');

    const hoverBorder = await target.evaluate(element => getComputedStyle(element).borderTopColor);
    const expectedRgb = expectedColor.match(/[a-f0-9]{2}/gi).map(value => parseInt(value, 16)).join(', ');
    expect(hoverBorder.replace(/\\s/g, '')).toBe('rgb(' + expectedRgb.replace(/, /g, ',') + ')');

    await page.mouse.move(0, 0);
    await expect.poll(() => image.evaluate(img => getComputedStyle(img).filter)).toContain('grayscale(1)');
  }

  await page.screenshot({ path: 'test-results/base44-roster-desktop.png', fullPage: true });
  const firstCard = page.locator('#chapter-2 .comic-roster-card[data-creator-id="moriartys"]');
  await firstCard.hover();
  await firstCard.screenshot({ path: 'test-results/base44-roster-hover-color.png' });
  await firstCard.click();

  const dossier = page.locator('#hero-profile-page');
  await expect(dossier).toBeVisible();
  await expect(dossier).toHaveClass(/is-active/);
  const dossierAccent = await dossier.evaluate(element => getComputedStyle(element).getPropertyValue('--hero-accent').trim());
  expect(dossierAccent.toLowerCase()).toBe(palette.moriartys.color.toLowerCase());

  const dossierSurface = await dossier.locator('.hero-profile-reference-layout').evaluate(element => getComputedStyle(element).backgroundColor);
  expect(dossierSurface).toMatch(/rgb\\(10, 10, 10\\)|rgb\\(8, 8, 8\\)/);
  const mainSurface = await dossier.locator('.comic-profile-main').evaluate(element => getComputedStyle(element).backgroundColor);
  expect(mainSurface).toMatch(/rgb\\(9, 9, 9\\)|rgb\\(10, 10, 10\\)/);
  await page.screenshot({ path: 'test-results/base44-dossier-desktop.png', fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(dossier).toBeVisible();
  const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(mobileOverflow).toBe(false);
  const mobileProfileColumns = await dossier.locator('.hero-profile-reference-layout').evaluate(element => getComputedStyle(element).gridTemplateColumns.split(' ').length);
  expect(mobileProfileColumns).toBe(1);
  await page.screenshot({ path: 'test-results/base44-dossier-mobile.png', fullPage: true });

  await page.locator('.comic-profile-back').click();
  await expect(page.locator('#roster-home')).toBeVisible();
  const mobileGridColumns = await page.locator('#chapter-2 .comic-roster-grid').evaluate(element => getComputedStyle(element).gridTemplateColumns.split(' ').length);
  expect(mobileGridColumns).toBe(2);
  const mobileCard = page.locator('#chapter-2 .comic-roster-card[data-creator-id="lady-moriarty"]');
  const mobileImage = mobileCard.locator('.comic-roster-photo img');
  expect(await mobileImage.evaluate(img => getComputedStyle(img).filter)).toContain('grayscale(1)');
  await mobileCard.focus();
  await expect.poll(() => mobileImage.evaluate(img => getComputedStyle(img).filter)).toContain('grayscale(0)');
  await page.screenshot({ path: 'test-results/base44-roster-mobile.png', fullPage: true });
});
