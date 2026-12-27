const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ context }) => {
  // El servidor estático de pruebas no ejecuta Pages Functions.
  await context.route('**/api/contact', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ configured: false, turnstileSiteKey: null })
  }));
});

async function assertHomeActionsFit(page, viewportHeight) {
  const title = page.locator('.executive-hero-copy h2');
  const creators = page.getByRole('button', { name: /CONOCÉ A LOS CREADORES/i });
  const brands = page.getByRole('link', { name: /SOY MARCA/i });
  const recruitment = page.getByRole('button', { name: /QUIERO SUMARME/i });
  await expect(title).toBeVisible();
  await expect(creators).toBeVisible();
  await expect(brands).toBeVisible();
  await expect(recruitment).toBeVisible();

  for (const locator of [title, creators, brands, recruitment]) {
    const bounds = await locator.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds.y).toBeGreaterThanOrEqual(0);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewportHeight);
  }
}

test('escritorio: titular y las dos rutas de conversión entran en la primera pantalla', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await assertHomeActionsFit(page, 900);
});

test('móvil: titular y los tres accesos diferenciados entran en la primera pantalla', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await assertHomeActionsFit(page, 812);
});

test('las páginas de marcas, recursos y metodología abren con un H1 visible', async ({ page }) => {
  for (const path of ['/marcas/', '/recursos/', '/metodologia/']) {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();
  }
});

test('el CSS global de capítulos se solicita al navegar, no al abrir la portada', async ({ page }) => {
  const stylesheetRequests = [];
  page.on('request', request => {
    if (request.url().includes('/styles.css?v=20261126-ficha-tabs-1')) {
      stylesheetRequests.push(request.url());
    }
  });

  await page.goto('/');
  await expect(page.locator('#chapter-0')).toHaveClass(/active/);
  expect(stylesheetRequests).toHaveLength(0);

  const stylesheetResponse = page.waitForResponse(response =>
    response.url().includes('/styles.css?v=20261126-ficha-tabs-1') && response.ok()
  );
  await page.locator('.primary-navigation [data-chapter="1"]').click();
  await stylesheetResponse;
  await expect(page.locator('#chapter-1')).toHaveClass(/active/);
  expect(stylesheetRequests).toHaveLength(1);
});

test('portada: actos, indicadores y ocho retratos oficiales funcionan en escritorio y móvil', async ({ page }) => {
  const viewports = [
    { width: 1440, height: 900 },
    { width: 1024, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 360, height: 800 }
  ];
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await expect(page.locator('#home-editorial-acts')).toBeVisible();
    const navigation = page.locator('.primary-navigation');
    await expect(navigation.locator('.nav-act')).toHaveCount(3);
    await expect(navigation.locator('.nav-act[data-act="identity"] [data-chapter]').first()).toHaveAttribute('data-chapter', '1');
    await expect(navigation.locator('.nav-act[data-act="action"] [data-chapter]').first()).toHaveAttribute('data-chapter', '10');
    await expect(navigation.locator('.nav-act[data-act="future"] [data-chapter]').first()).toHaveAttribute('data-chapter', '6');
    await expect(navigation.locator('.nav-act[data-act="future"] a[href="./marcas/"]')).toBeVisible();
    const navigationBounds = await navigation.boundingBox();
    const identityAct = navigation.locator('.nav-act[data-act="identity"]');
    // En escritorio el grupo usa display: contents y no tiene caja propia: se mide su primer botón.
    const identityBounds = (await identityAct.boundingBox()) || (await identityAct.locator('[data-chapter]').first().boundingBox());
    expect(navigationBounds).not.toBeNull();
    expect(identityBounds).not.toBeNull();
    // Playwright boundingBox() returns x/width (not DOMRect left/right).
    expect(identityBounds.x).toBeGreaterThanOrEqual(navigationBounds.x - 1);
    expect(identityBounds.x + identityBounds.width).toBeLessThanOrEqual(navigationBounds.x + navigationBounds.width + 1);
    expect(await navigation.evaluate(node => node.scrollLeft)).toBe(0);
    await expect(navigation.locator('.nav-act[data-act="identity"] .nav-act-items > .nav-btn')).toHaveCount(4);
    await expect(navigation.locator('.nav-act[data-act="action"] .nav-act-items > .nav-btn')).toHaveCount(2);
    await expect(navigation.locator('.nav-act[data-act="future"] .nav-act-items > .nav-btn')).toHaveCount(2);
    if (viewport.width <= 900) {
      const scrollState = await navigation.evaluate(node => ({
        clientWidth: node.clientWidth,
        scrollWidth: node.scrollWidth
      }));
      expect(scrollState.scrollWidth).toBeGreaterThan(scrollState.clientWidth);
    } else {
      const groupBounds = await navigation.locator('.nav-act').evaluateAll(nodes =>
        nodes.map(node => {
          const rect = node.getBoundingClientRect();
          return { left: rect.left, right: rect.right };
        })
      );
      for (const bounds of groupBounds) {
        expect(bounds.left).toBeGreaterThanOrEqual(0);
        expect(bounds.right).toBeLessThanOrEqual(viewport.width);
      }
    }
    await expect(page.locator('.lm-act-one')).toBeVisible();
    await expect(page.locator('.lm-act-two')).toBeVisible();
    await expect(page.locator('.lm-act-three')).toBeVisible();
    // Los fondos de los actos II y III se cargan de forma diferida (site-theme.js): se piden al acercarse a la pantalla.
    for (const banner of await page.locator('#chapter-0 .lm-act-banner').all()) {
      await banner.scrollIntoViewIfNeeded();
    }
    await expect(page.locator('#chapter-0 .lm-act-two .lm-act-banner.lm-bg-ready')).toHaveCount(1);
    await expect(page.locator('#chapter-0 .lm-act-three .lm-act-banner.lm-bg-ready')).toHaveCount(1);
    const actBannerCrops = await page.locator('#chapter-0 .lm-act-banner').evaluateAll(nodes =>
      nodes.map(node => {
        const style = getComputedStyle(node, '::before');
        return {
          image: style.backgroundImage,
          position: style.backgroundPosition,
          size: style.backgroundSize
        };
      })
    );
    expect(actBannerCrops).toHaveLength(3);
    expect(new Set(actBannerCrops.map(crop => crop.image)).size).toBe(3);
    expect(actBannerCrops[0].image).toMatch(/banner-legion(-1440)?\.(jpg|webp)/);
    expect(actBannerCrops.map(crop => crop.position)).toEqual(['50% 0%', '50% 100%', '50% 55%']);
    expect(actBannerCrops.map(crop => crop.size)).toEqual(['cover', 'cover', 'cover']);
    // El roster de la portada se retiró: duplicaba al capítulo Roster.
    await expect(page.locator('#lm-roster-rail')).toHaveCount(0);
    await expect(page.locator('#lm-session-log .lm-log-card')).toHaveCount(3);

    // La carga y las capturas desplazaron la página; restaurar el origen antes de medir la portada.
    await page.evaluate(() => window.scrollTo(0, 0));

    const counts = await page.evaluate(async () => {
      const [roster, games] = await Promise.all([
        fetch('./data/roster.json').then(response => response.json()),
        fetch('./data/games.json').then(response => response.json())
      ]);
      const sessions = (games.juegos || []).flatMap(game => game.sesiones || []);
      return {
        profiles: (roster.heroes || []).length,
        sessions: new Set(sessions.map(item => item.bit).filter(Boolean)).size,
        games: (games.juegos || []).length,
        pov: sessions.reduce((sum, item) => sum + (item.pov || []).length, 0)
      };
    });
    for (const key of ['profiles', 'sessions', 'games', 'pov']) {
      await expect(page.locator('[data-indicator="' + key + '"]')).toHaveText(String(counts[key]));
    }

    const actionBounds = await page.locator('#chapter-0 .executive-hero-actions .executive-button').evaluateAll(nodes =>
      nodes.map(node => {
        const rect = node.getBoundingClientRect();
        return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom,
          clientWidth: node.clientWidth, scrollWidth: node.scrollWidth };
      })
    );
    expect(actionBounds).toHaveLength(3);
    for (const bounds of actionBounds) {
      expect(bounds.left).toBeGreaterThanOrEqual(0);
      expect(bounds.right).toBeLessThanOrEqual(viewport.width);
      expect(bounds.scrollWidth).toBeLessThanOrEqual(bounds.clientWidth + 1);
    }
    for (let first = 0; first < actionBounds.length; first += 1) {
      for (let second = first + 1; second < actionBounds.length; second += 1) {
        const overlapsHorizontally = Math.min(actionBounds[first].right, actionBounds[second].right) >
          Math.max(actionBounds[first].left, actionBounds[second].left) + 1;
        const overlapsVertically = Math.min(actionBounds[first].bottom, actionBounds[second].bottom) >
          Math.max(actionBounds[first].top, actionBounds[second].top) + 1;
        expect(overlapsHorizontally && overlapsVertically).toBe(false);
      }
    }
    if (viewport.width <= 640) {
      const tops = actionBounds.map(bounds => bounds.top);
      expect(tops).toEqual([...tops].sort((a, b) => a - b));
    }

    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(documentWidth).toBeLessThanOrEqual(viewport.width);


  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('#home-editorial-acts [data-open-chapter="2"]').click();
  await expect(page.locator('#chapter-2')).toHaveClass(/active/);
});

test('portada con ocho carnets en viñetas y media kit con banner de sala retro', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const portada = page.locator('#chapter-0 .lm-universo');
  await expect(portada).toHaveCount(8);
  await expect.poll(() => portada.locator('img').evaluateAll(images => images.every(image => image.naturalWidth > 0))).toBe(true);

  await page.goto('/marcas/');
  const mediaKitBanner = page.locator('.brand-hero-art img');
  await expect(mediaKitBanner).toHaveAttribute('src', '../assets/banner-legion.jpg');
  await expect.poll(() => mediaKitBanner.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
});

test('media kit 2.0: cuatro cifras con fuente, sin duplicaciones y responsive', async ({ page }) => {
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/marcas/');
    await expect(page).toHaveURL(/\/marcas\/$/);
    const hero = page.locator('.brand-hero');
    await expect(hero).toBeVisible();
    await expect(hero.locator('h1')).toContainText('Diferentes mundos.');
    const banner = hero.locator('.brand-hero-art img');
    await expect(banner).toHaveAttribute('src', '../assets/banner-legion.jpg');
    await expect.poll(() => banner.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);

    const metrics = page.locator('.brand-metric');
    await expect(metrics).toHaveCount(4);
    await expect(metrics.locator('.brand-metric-value')).toHaveText(['8', '19', '13', '16']);
    await expect(page.locator('.brand-metric-source')).toHaveCount(4);
    await expect(metrics.nth(0)).toContainText('data/roster.json');
    await expect(metrics.nth(0)).toContainText('17/11/2026');
    for (let index = 1; index < 4; index += 1) {
      await expect(metrics.nth(index)).toContainText('data/games.json');
      await expect(metrics.nth(index)).toContainText('06/12/2026');
    }

    await expect(page.locator('.brand-hero .brand-actions a[href="../#chapter-3"]')).toContainText('Ver estadísticas completas');
    await expect(page.locator('a[href="../#chapter-2"]').first()).toBeVisible();
    await expect(page.locator('a[href="../#brand-proposal"]')).toContainText('Armar propuesta');
    await expect(page.locator('.brand-proofline')).toContainText('Los Moriartys, Rod3r1k, Lady Moriarty y Akuma');
    await expect(page.locator('.brand-proofline')).toContainText('no representan patrocinios ni acuerdos pagos');
    await expect(page.locator('.brand-proofline')).toHaveCount(1);

    await expect(page.locator('table')).toHaveCount(0);
    await expect(page.locator('.mk-roster, .mk-card, .channel-kit-card')).toHaveCount(0);
    await expect(page.locator('script[src]')).toHaveCount(0);
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(documentWidth).toBeLessThanOrEqual(viewport.width);
    const screenshotName = viewport.width === 1280
      ? 'stage1-marcas-desktop.png'
      : 'stage1-marcas-mobile.png';
    await page.screenshot({
      path: `test-results/${screenshotName}`,
      fullPage: true
    });
  }
});


test('los accesos para sumarse abren el formulario de creadores, no el comercial', async ({ page }) => {
  const assertCreatorMode = async () => {
    await expect(page.locator('#chapter-6')).toHaveClass(/active/);
    await expect(page.locator('#creator-application')).toBeVisible();
    await expect(page.locator('#brand-proposal')).toBeHidden();
  };

  await page.goto('/');
  await page.getByRole('button', { name: /QUIERO SUMARME/i }).click();
  await assertCreatorMode();

  await page.goto('/');
  await page.getByRole('button', { name: /UNIRME COMO CREADOR/i }).click();
  await assertCreatorMode();
});


test('la etiqueta de próximo directo se mantiene dentro de la portada en móvil estrecho', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const badge = page.locator('#chapter-0 [data-act-live]');
  if (await badge.isVisible()) {
    const panel = await page.locator('#chapter-0').boundingBox();
    const title = await badge.locator('xpath=..').boundingBox();
    const label = await badge.boundingBox();
    expect(title).not.toBeNull();
    expect(label).not.toBeNull();
    expect(title.x).toBeGreaterThanOrEqual(panel.x - 1);
    expect(title.x + title.width).toBeLessThanOrEqual(panel.x + panel.width + 1);
    expect(label.x).toBeGreaterThanOrEqual(panel.x - 1);
    expect(label.x + label.width).toBeLessThanOrEqual(panel.x + panel.width + 1);
  }
});

test('portada: cada viñeta abre la ficha de su creador', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Conocer a ROD3R1K' }).click();
  await expect(page.locator('#chapter-2')).toHaveClass(/active/);
  await expect(page).toHaveURL(/#roster\/rod3r1k/i);
});

test('colaboración: "Cuando los universos se cruzan" muestra sesiones reales con carnets', async ({page})=>{
  await page.goto('/');
  await page.evaluate(()=>window.switchChapter(12));
  const items=page.locator('#collab-crossings .collab-crossing');
  await expect(items.first()).toBeVisible({timeout:15000});
  expect(await items.count()).toBeGreaterThanOrEqual(1);
  expect(await page.locator('#collab-crossings .collab-crossing-card').count()).toBeGreaterThanOrEqual(3);
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
