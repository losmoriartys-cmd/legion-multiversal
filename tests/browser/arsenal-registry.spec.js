const {test,expect}=require('@playwright/test');

test.beforeEach(async({page})=>{
  await page.addInitScript(()=>{document.addEventListener('DOMContentLoaded',()=>{const style=document.createElement('style');style.textContent='html{scroll-behavior:auto!important}';document.head.appendChild(style);});});
  await page.goto('/#chapter-12');
  await page.evaluate(()=>window.arsenalRegistryReady);
  await expect(page.locator('#arsenal-registry')).toHaveAttribute('data-arsenal-ready','true');
});

test('el catálogo muestra solo los 7 juegos por descubrir; los jugados viven en sus sesiones',async({page})=>{
  const cards=page.locator('#arsenal-grid [data-arsenal-game]');
  await expect(cards).toHaveCount(7);
  await expect(page.locator('#arsenal-registry-status')).toContainText('7 juegos visibles');
  await expect(page.locator('#arsenal-registry-summary')).toContainText('19');
  await expect(page.locator('#arsenal-registry-summary')).toContainText('12');
  await expect(page.locator('#arsenal-registry-summary')).toContainText('7');
  await expect(page.locator('#arsenal-status-filter')).toHaveCount(0);
  await expect(page.locator('#arsenal-game-escape-the-backrooms')).toHaveCount(0);
  await expect(page.locator('#bit-001')).toHaveCount(1);
});

test('cada juego aparece una sola vez entre sesiones y catálogo',async({page})=>{
  await page.evaluate(()=>window.gamesRegistryReady);
  const played=await page.locator('#collab-registry-grid [data-game-id]').evaluateAll(nodes=>nodes.map(node=>node.dataset.gameId));
  const pending=await page.locator('#arsenal-grid [data-game-id]').evaluateAll(nodes=>nodes.map(node=>node.dataset.gameId));
  // Un juego con varias noches (Marvel Rivals) repite su id entre sesiones, pero nunca entra al catálogo.
  expect(new Set(pending).size).toBe(pending.length);
  expect(pending.filter(id=>played.includes(id))).toEqual([]);
  await expect(page.locator('#arsenal-grid')).not.toContainText('Backrooms: Escape Together');
});

test('filtros por búsqueda, categoría y jugadores operan sobre el registro compartido',async({page})=>{
  const cards=page.locator('#arsenal-grid [data-arsenal-game]');
  await page.locator('#arsenal-search').fill('Lethal');
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toHaveAttribute('data-game-id','lethal-company');
  await page.locator('#arsenal-search').fill('');
  await page.locator('#arsenal-category-filter').selectOption('Terror cooperativo');
  await expect(cards).toHaveCount(4);
  await page.locator('#arsenal-category-filter').selectOption('all');
  await page.locator('#arsenal-players-filter').selectOption('4');
  const ids=await cards.evaluateAll(nodes=>nodes.map(node=>node.dataset.gameId));
  expect(ids.sort()).toEqual(['content-warning','mimic-party','repo']);
  expect(ids).not.toContain('the-forest');
});

test('la ruleta elige únicamente entre los juegos filtrados',async({page})=>{
  await page.locator('#arsenal-search').fill('R.E.P.O');
  await expect(page.locator('#arsenal-grid [data-arsenal-game]')).toHaveCount(1);
  await page.locator('#arsenal-roulette-button').click();
  await expect(page.locator('#arsenal-roulette-result')).toContainText('R.E.P.O');
  await expect(page.locator('#arsenal-roulette-result [data-roulette-open]')).toHaveAttribute('data-roulette-open','repo');
});

test('la ficha de una sesión es accesible desde la Bitácora',async({page})=>{
  await page.evaluate(()=>window.gamesRegistryReady);
  await page.goto('/#chapter-12');
  await expect(page.locator('#chapter-12')).toHaveClass(/active/);
  await expect(page.locator('#bit-001')).toBeVisible();
  await expect(page.locator('#bit-001 [data-open-arsenal]')).toHaveCount(0);
});

test('Arsenal mantiene el ancho y una columna en móvil',async({page})=>{
  for(const width of [1440,1024,768,390,360]){
    await page.setViewportSize({width,height:900});
    const metrics=await page.evaluate(()=>{
      const grid=document.getElementById('arsenal-grid');
      return {document:document.documentElement.scrollWidth,gridScroll:grid.scrollWidth,gridClient:grid.clientWidth,columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length};
    });
    expect(metrics.document,'document overflow at '+width+'px').toBeLessThanOrEqual(width);
    expect(metrics.gridScroll-metrics.gridClient,'Arsenal grid overflow at '+width+'px').toBeLessThanOrEqual(2);
    if(width<=650)expect(metrics.columns).toBe(1);
  }
});
