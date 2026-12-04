const { test, expect } = require('@playwright/test');

function activityFixture(live = false) {
  const now = new Date().toISOString();
  const logins = ['losmoriartys', 'ther0d3r1k'];
  const liveLogins = Array.isArray(live) ? live : (live ? ['ther0d3r1k'] : []);
  const channels = Object.fromEntries(logins.map(login => [login, {
    login,
    display_name: login === 'ther0d3r1k' ? 'TheR0D3R1K' : 'LosMoriartys',
    profile_image_url: '',
    twitch_url: 'https://twitch.tv/' + login,
    followers_total: 0,
    followers_captured_at: now,
    followers_status: 'fresh',
    live: liveLogins.includes(login),
    current_viewers: liveLogins.includes(login) ? 31 : null,
    current_game: liveLogins.includes(login) ? 'BarFender' : null,
    current_title: liveLogins.includes(login) ? 'Probando el canal' : null,
    stream_started_at: liveLogins.includes(login) ? now : null,
    last_status_at: now,
    updated_at: now,
    schedule: { status: 'not_published', captured_at: now, segments: [] }
  }]));
  return {
    schema_version: 1,
    source: 'Playwright fixture',
    updated_at: now,
    sampling_interval_minutes: 15,
    active_channels: logins,
    collection: {
      expected_channels: 2,
      resolved_channels: 2,
      status_complete: true,
      coverage_complete: true,
      sampled_channels: logins,
      skipped_channels: []
    },
    channels
  };
}
async function openLiveChapter(page, live = false) {
  await page.route('**/data-resumen.json*', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify(activityFixture(live))
  }));
  await page.goto('/');
  await page.locator('.nav-btn-live[data-chapter="10"]').click();
}

test('sin directos, EN VIVO se convierte en programación con clips, VODs, YouTube y horarios', async ({ page }) => {
  await openLiveChapter(page, false);
  await expect(page.getByRole('heading', { name: 'LA PROGRAMACIÓN DE LA LEGIÓN' })).toBeVisible();
  await expect(page.locator('.lp-status')).toContainText('NADIE TRANSMITE AHORA');
  await expect(page.locator('.lp-q').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'CUÁNDO VUELVEN' })).toHaveCount(0);
  await expect(page.locator('.lp-screen-title')).not.toHaveText('');

  // Los títulos se muestran tal cual los subió cada streamer.
  const first = await page.locator('.lp-q-title').first().textContent();
  await expect(page.locator('.lp-screen-title')).toHaveText(first);

  const total = await page.locator('.lp-q').count();
  await page.locator('.lp-q').nth(1).click();
  await expect(page.locator('.lp-q').nth(1)).toHaveClass(/is-current|is-selected|is-active/);
  expect(total).toBeGreaterThan(1);

  await page.locator('[data-lp="play"]').click();
  await expect(page.locator('iframe.lp-embed')).toHaveAttribute('src', /clips\.twitch\.tv\/embed\?clip=/);
});

test('con un canal en directo, muestra su tarjeta y abre el reproductor embebido al elegirlo', async ({ page }) => {
  await openLiveChapter(page, true);
  await expect(page.locator('.lp-status')).toContainText('EN DIRECTO AHORA');
  await expect(page.locator('.lp-live-card')).toHaveCount(1);
  await expect(page.locator('.lp-live-card[data-login="ther0d3r1k"]')).toHaveCount(1);
  await expect(page.locator('.lp-live-card')).toContainText('31 espectadores');
  await expect(page.locator('.lp-live-card')).toContainText('Probando el canal');
  await page.locator('[data-lp="watch"]').click();
  await expect(page.locator('iframe.lp-embed')).toHaveAttribute('src', /player\\.twitch\\.tv\\/\\?channel=ther0d3r1k/);
  await expect(page.locator('iframe.lp-embed')).toHaveAttribute('loading', 'lazy');
});

test('los canales activos aparecen juntos y solo un reproductor se carga por vez', async ({ page }) => {
  await openLiveChapter(page, ['losmoriartys', 'ther0d3r1k']);
  await expect(page.locator('.lp-live-card')).toHaveCount(2);
  await expect(page.locator('.lp-live-card[data-login="losmoriartys"]')).toHaveCount(1);
  await expect(page.locator('.lp-live-card[data-login="ther0d3r1k"]')).toHaveCount(1);
  await page.locator('[data-lp="watch"][data-login="losmoriartys"]').click();
  await expect(page.locator('iframe.lp-embed')).toHaveAttribute('src', /channel=losmoriartys/);
  await expect(page.locator('iframe.lp-embed')).toHaveCount(1);
  await page.locator('[data-lp="watch"][data-login="ther0d3r1k"]').click();
  await expect(page.locator('iframe.lp-embed')).toHaveAttribute('src', /channel=ther0d3r1k/);
  await expect(page.locator('iframe.lp-embed')).toHaveCount(1);
});


test('BarFender y YouTube se reproducen dentro del escenario con respaldo externo', async ({ page }) => {
  await openLiveChapter(page, false);

  const vod = page.locator('.lp-card[data-lp="vod"]').first();
  await expect(vod).toBeVisible();
  const vodUrl = await vod.getAttribute('data-url');
  const vodId = (vodUrl.match(/videos\/(?:embed\?video=)?v?(\d+)/i) || [])[1];
  expect(vodId, 'el VOD de BarFender debe exponer un ID Twitch reproducible').toBeTruthy();
  await vod.click();
  await expect(page.locator('.lp-screen-title')).not.toHaveText('');
  await page.locator('[data-lp="play"]').click();
  await expect(page.locator('iframe.lp-embed')).toHaveAttribute('src', new RegExp('player\\.twitch\\.tv/\\?video=v' + vodId));
  await expect(page.locator('[data-lp="archive-back"]')).toBeVisible();

  await page.locator('[data-lp="archive-back"]').click();
  const youtube = page.locator('.lp-card[data-lp="youtube"]').first();
  await expect(youtube).toBeVisible();
  const youtubeUrl = await youtube.getAttribute('data-url');
  const youtubeId = (youtubeUrl.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/) || [])[1];
  expect(youtubeId, 'el video de YouTube debe exponer un ID reproducible').toBeTruthy();
  await youtube.click();
  await page.locator('[data-lp="play"]').click();
  await expect(page.locator('iframe.lp-embed')).toHaveAttribute('src', new RegExp('youtube-nocookie\\.com/embed/' + youtubeId));
  await expect(page.getByRole('link', { name: 'ABRIR EN YOUTUBE' })).toBeVisible();
});


test('la cola de clips puede tomar el escenario aunque haya un directo activo', async ({ page }) => {
  await openLiveChapter(page, true);
  await expect(page.locator('.lp-status')).toContainText('EN DIRECTO AHORA');
  const clip = page.locator('.lp-q').first();
  await expect(clip).toBeVisible();
  const title = await clip.locator('.lp-q-title').textContent();
  await clip.click();
  await expect(page.locator('.lp-screen-title')).toHaveText(title);
  await page.locator('[data-lp="play"]').click();
  await expect(page.locator('iframe.lp-embed')).toHaveAttribute('src', /clips\.twitch\.tv\/embed\?clip=/);
});
