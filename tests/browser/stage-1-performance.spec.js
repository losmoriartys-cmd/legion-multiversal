const { test, expect } = require('@playwright/test');

const baselineUrl = process.env.MAIN_BASELINE_URL;
const viewports = [
  { name: 'desktop', width: 1280, height: 900 },
  { name: 'mobile', width: 390, height: 844 }
];

async function instrument(page, context) {
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  const requests = new Map();
  const metrics = { json: {}, navigation: null, statsTransitionMs: null };
  cdp.on('Network.requestWillBeSent', event => {
    requests.set(event.requestId, event.request.url);
  });
  cdp.on('Network.loadingFinished', event => {
    const url = requests.get(event.requestId);
    if (!url) return;
    const name = new URL(url).pathname.split('/').pop();
    if (!name.endsWith('.json')) return;
    const entry = metrics.json[name] || { count: 0, encodedBytes: 0 };
    entry.count += 1;
    entry.encodedBytes += event.encodedDataLength;
    metrics.json[name] = entry;
  });
  return { metrics, cdp };
}

async function openPage(browser, viewport, url, isCandidate) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const { metrics } = await instrument(page, context);
  if (isCandidate) {
    await page.route(/\.json(?:\?.*)?$/, async route => {
      const requested = new URL(route.request().url());
      if (requested.pathname.endsWith('/data-resumen.json')) {
        await route.continue();
        return;
      }
      const sharedUrl = new URL(requested.pathname + requested.search, baselineUrl);
      const response = await context.request.get(sharedUrl.toString(), { timeout: 45000 });
      await route.fulfill({ response });
    });
  }
  const started = Date.now();
  const responsePromise = page.waitForResponse(response =>
    isCandidate
      ? new URL(response.url()).pathname.endsWith('/data-resumen.json')
      : new URL(response.url()).pathname.endsWith('/data.json'),
    { timeout: 30000 }
  );
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  const dataResponse = await responsePromise;
  expect(dataResponse.ok(), 'El feed inicial debe responder correctamente').toBeTruthy();
  await page.waitForLoadState('load');
  metrics.navigation = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paint = performance.getEntriesByName('first-contentful-paint')[0];
    return {
      domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
      loadEventMs: Math.round(nav.loadEventEnd),
      firstContentfulPaintMs: paint ? Math.round(paint.startTime) : null
    };
  });
  const initialBody = await dataResponse.json();
  await page.waitForTimeout(150);
  return { context, page, metrics, cdp, initialBody, initialFeedMs: Date.now() - started };
}

async function measureViewport(browser, viewport) {
  const baseline = await openPage(browser, viewport, baselineUrl, false);
  const candidate = await openPage(browser, viewport, '/', true);

  expect(baseline.metrics.json['data.json']?.count || 0, 'El baseline debe solicitar el feed histórico en Portada').toBeGreaterThan(0);
  expect(candidate.metrics.json['data.json']?.count || 0, 'Portada candidata no debe solicitar data.json').toBe(0);
  expect(candidate.metrics.json['data-resumen.json']?.count || 0, 'Portada candidata debe solicitar data-resumen.json').toBeGreaterThan(0);

  const statsResults = {};
  for (const [label, instance] of [['baseline', baseline], ['candidate', candidate]]) {
    const started = Date.now();
    const expectedFeed = instance === candidate ? 'data.json' : 'data.json';
    const feedPromise = instance === candidate
      ? instance.page.waitForResponse(response =>
          new URL(response.url()).pathname.endsWith('/data.json'),
          { timeout: 30000 }
        )
      : null;
    await instance.page.evaluate(() => window.switchChapter(3));
    if (feedPromise) {
      const response = await feedPromise;
      expect(response.ok(), label + ': Estadísticas debe cargar data.json').toBeTruthy();
    }
    await expect(instance.page.locator('#stats-table-body tr').first()).toBeVisible({ timeout: 30000 });
    const fullData = instance === candidate
      ? await instance.page.evaluate(async () => {
          const response = await fetch('./data.json', { cache: 'no-store' });
          if (!response.ok) throw new Error('No se pudo verificar el historial completo');
          return response.json();
        })
      : instance.initialBody;
    const channels = Object.values(fullData.channels || {});
    const snapshots = channels.reduce((sum, channel) => sum + (Array.isArray(channel.snapshots) ? channel.snapshots.length : 0), 0);
    const followerHistory = channels.reduce((sum, channel) => sum + (Array.isArray(channel.followers_history) ? channel.followers_history.length : 0), 0);
    expect(snapshots, label + ': el historial de snapshots debe estar presente').toBeGreaterThan(0);
    statsResults[label] = {
      transitionMs: Date.now() - started,
      channels: channels.length,
      snapshots,
      followerHistory
    };
    await instance.page.waitForTimeout(150);
  }

  await Promise.all([baseline, candidate].map(instance => instance.cdp?.send('Network.disable').catch(() => {})));
  const result = {
    viewport: viewport.name,
    homepage: {
      baseline: {
        feed: 'data.json',
        feedBytesEncoded: baseline.metrics.json['data.json']?.encodedBytes || 0,
        feedRequests: baseline.metrics.json['data.json']?.count || 0,
        initialFeedMs: baseline.initialFeedMs,
        ...baseline.metrics.navigation
      },
      candidate: {
        feed: 'data-resumen.json',
        feedBytesEncoded: candidate.metrics.json['data-resumen.json']?.encodedBytes || 0,
        feedRequests: candidate.metrics.json['data-resumen.json']?.count || 0,
        forbiddenFullFeedRequests: candidate.metrics.json['data.json']?.count || 0,
        initialFeedMs: candidate.initialFeedMs,
        ...candidate.metrics.navigation
      }
    },
    stats: statsResults
  };
  console.log('STAGE_1_PERFORMANCE ' + JSON.stringify(result));
  await baseline.context.close();
  await candidate.context.close();
  return result;
}

for (const viewport of viewports) {
  test('Etapa 1: carga fría, historial, transferencia y tiempos — ' + viewport.name, async ({ browser }) => {
    expect(baselineUrl, 'CI debe proporcionar MAIN_BASELINE_URL').toBeTruthy();
    const result = await measureViewport(browser, viewport);
    expect(result.homepage.candidate.forbiddenFullFeedRequests).toBe(0);
    expect(result.stats.candidate.snapshots).toBe(result.stats.baseline.snapshots);
    expect(result.stats.candidate.followerHistory).toBe(result.stats.baseline.followerHistory);
  });
}
