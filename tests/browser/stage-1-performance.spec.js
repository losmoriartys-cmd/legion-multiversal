const { test, expect } = require('@playwright/test');

const baselineUrl = process.env.PERFORMANCE_BASELINE_URL;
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

function snapshotJsonMetrics(metrics) {
  return Object.fromEntries(Object.entries(metrics.json).map(([name, value]) => [name, { ...value }]));
}

function jsonTotals(snapshot) {
  return Object.values(snapshot).reduce((total, entry) => ({
    requests: total.requests + entry.count,
    encodedBytes: total.encodedBytes + entry.encodedBytes
  }), { requests: 0, encodedBytes: 0 });
}

function jsonMetricDelta(after, before, name) {
  const current = after[name] || { count: 0, encodedBytes: 0 };
  const previous = before[name] || { count: 0, encodedBytes: 0 };
  return {
    requests: current.count - previous.count,
    encodedBytes: current.encodedBytes - previous.encodedBytes
  };
}

function canonicalJson(value) {
  if (Array.isArray(value)) return '[' + value.map(canonicalJson).join(',') + ']';
  if (value && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map(key =>
      JSON.stringify(key) + ':' + canonicalJson(value[key])
    ).join(',') + '}';
  }
  return JSON.stringify(value);
}

function missingBaselineEntries(baselineData, candidateData, field) {
  const missing = [];
  const signatureOf = (entry) => {
    // followers_history stores one daily value; captured_at is refresh metadata
    // and may change when the same day's sample is collected again.
    if (field === 'followers_history' && entry && typeof entry === 'object') {
      const { captured_at, ...dailyValue } = entry;
      return canonicalJson(dailyValue);
    }
    return canonicalJson(entry);
  };
  for (const [channelName, baselineChannel] of Object.entries(baselineData.channels || {})) {
    const candidateChannel = (candidateData.channels || {})[channelName];
    const baselineEntries = Array.isArray(baselineChannel[field]) ? baselineChannel[field] : [];
    const candidateEntries = Array.isArray(candidateChannel?.[field]) ? candidateChannel[field] : [];
    const available = new Map();
    for (const entry of candidateEntries) {
      const signature = signatureOf(entry);
      available.set(signature, (available.get(signature) || 0) + 1);
    }
    for (const entry of baselineEntries) {
      const signature = signatureOf(entry);
      const count = available.get(signature) || 0;
      if (count === 0) missing.push({ channel: channelName, entry });
      else available.set(signature, count - 1);
    }
  }
  return missing;
}

async function openPage(browser, viewport, url, isCandidate) {
  const context = await browser.newContext({ baseURL: 'http://127.0.0.1:4173', viewport, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const { metrics, cdp } = await instrument(page, context);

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
  // Congelar la fase de carga inicial antes de abrir Estadísticas.
  const homepageJson = snapshotJsonMetrics(metrics);
  return { context, page, metrics, cdp, initialBody, homepageJson, initialFeedMs: Date.now() - started };
}

async function measureViewport(browser, viewport) {
  const baseline = await openPage(browser, viewport, baselineUrl, false);
  const candidate = await openPage(browser, viewport, '/', true);

  expect(baseline.homepageJson['data.json']?.count || 0, 'El baseline debe solicitar el feed histórico en Portada').toBeGreaterThan(0);
  expect(candidate.homepageJson['data.json']?.count || 0, 'Portada candidata no debe solicitar data.json durante la carga fría').toBe(0);
  expect(candidate.homepageJson['data-resumen.json']?.count || 0, 'Portada candidata debe solicitar data-resumen.json').toBeGreaterThan(0);

  const statsResults = {};
  for (const [label, instance] of [['baseline', baseline], ['candidate', candidate]]) {
    const started = Date.now();
    const jsonBeforeStats = snapshotJsonMetrics(instance.metrics);
    const feedPromise = instance === candidate
      ? instance.page.waitForResponse(response =>
          new URL(response.url()).pathname.endsWith('/data.json'),
          { timeout: 30000 }
        )
      : null;
    await instance.page.evaluate(() => window.switchChapter(3));
    const chapter = instance.page.locator('#chapter-3');
    await expect(chapter).toHaveClass(/active/);
    await expect(chapter.locator('#stats-twitch-comparison .stats-comparison-row').first()).toBeVisible({ timeout: 30000 });
    await expect(chapter.locator('#stats-game-performance .game-performance-table tbody tr').first()).toBeVisible({ timeout: 30000 });
    let fullData = instance.initialBody;
    if (feedPromise) {
      const response = await feedPromise;
      expect(response.ok(), label + ': Estadísticas debe cargar data.json').toBeTruthy();
      fullData = await response.json();
    }
    const technicalDetails = chapter.locator('details.stats-methodology').filter({ hasText: 'Ver detalle técnico por canal' });
    await expect(technicalDetails).toHaveCount(1);
    await technicalDetails.evaluate(element => { element.open = true; });
    await expect(chapter.locator('#stats-table-body tr').first()).toBeVisible({ timeout: 15000 });
    instance.fullData = fullData;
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
    const jsonAfterStats = snapshotJsonMetrics(instance.metrics);
    const statsFeed = jsonMetricDelta(jsonAfterStats, jsonBeforeStats, 'data.json');
    statsResults[label] = {
      ...statsResults[label],
      dataJsonRequests: statsFeed.requests,
      dataJsonBytesEncoded: statsFeed.encodedBytes
    };
  }

  await Promise.all([baseline, candidate].map(instance => instance.cdp?.send('Network.disable').catch(() => {})));
  const result = {
    viewport: viewport.name,
    homepage: {
      baseline: {
        feed: 'data.json',
        feedBytesEncoded: baseline.homepageJson['data.json']?.encodedBytes || 0,
        feedRequests: baseline.homepageJson['data.json']?.count || 0,
        jsonRequests: jsonTotals(baseline.homepageJson).requests,
        jsonBytesEncoded: jsonTotals(baseline.homepageJson).encodedBytes,
        initialFeedMs: baseline.initialFeedMs,
        ...baseline.metrics.navigation
      },
      candidate: {
        feed: 'data-resumen.json',
        feedBytesEncoded: candidate.homepageJson['data-resumen.json']?.encodedBytes || 0,
        feedRequests: candidate.homepageJson['data-resumen.json']?.count || 0,
        jsonRequests: jsonTotals(candidate.homepageJson).requests,
        jsonBytesEncoded: jsonTotals(candidate.homepageJson).encodedBytes,
        forbiddenFullFeedRequests: candidate.homepageJson['data.json']?.count || 0,
        initialFeedMs: candidate.initialFeedMs,
        ...candidate.metrics.navigation
      }
    },
    stats: statsResults,
    historyIntegrity: {
      missingSnapshots: missingBaselineEntries(baseline.fullData, candidate.fullData, 'snapshots'),
      missingFollowerHistory: missingBaselineEntries(baseline.fullData, candidate.fullData, 'followers_history')
    }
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
    expect(result.stats.candidate.dataJsonRequests, 'Estadísticas debe solicitar el feed histórico al abrirse').toBeGreaterThan(0);
    expect(result.stats.candidate.dataJsonBytesEncoded, 'La transferencia del historial debe medirse en Estadísticas').toBeGreaterThan(0);
    expect(result.stats.candidate.snapshots).toBeGreaterThan(0);
    expect(result.stats.candidate.followerHistory).toBeGreaterThan(0);
    expect(result.stats.candidate.channels).toBe(result.stats.baseline.channels);
    expect(result.historyIntegrity.missingSnapshots, 'Todos los snapshots del baseline deben seguir presentes; se permiten snapshots nuevos').toEqual([]);
    expect(result.stats.candidate.followerHistory, 'Se permiten nuevas entradas de seguidores; las del baseline deben seguir presentes').toBeGreaterThanOrEqual(result.stats.baseline.followerHistory);
    expect(result.historyIntegrity.missingFollowerHistory, 'El historial de seguidores del baseline debe conservarse íntegro').toEqual([]);
  });
}
