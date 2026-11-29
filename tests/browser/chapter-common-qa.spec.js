const {test,expect}=require('@playwright/test');
const {openChapter,assertChapterFitsViewport}=require('./helpers/chapter-qa');
const chapters=[0,1,2,3,11,9,10,8,12,6,13];
const viewports=[{name:'desktop-wide',width:1440,height:1000},{name:'desktop',width:1024,height:900},{name:'tablet',width:768,height:1024},{name:'mobile',width:390,height:844},{name:'mobile-small',width:360,height:800}];
for(const viewport of viewports){
 test('QA común: navegación y overflow de todos los capítulos en '+viewport.name,async({page},testInfo)=>{
  test.setTimeout(120000);
  const pageErrors=[];
  page.on('pageerror',error=>pageErrors.push(error.message));
  // Se fija reduced-motion y el fallback de tipografía en todos los viewports.
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
  await page.setViewportSize({width:viewport.width,height:viewport.height});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.evaluate(()=>document.fonts.ready);
  for(const chapterId of chapters){
   const panel=await openChapter(page,chapterId);
   await assertChapterFitsViewport(panel);
   // Evidencia visual representativa para cada capítulo: escritorio ancho y móvil.
   // Los otros tres tamaños siguen ejecutando todas las aserciones responsive.
   if((viewport.name==='desktop-wide'||viewport.name==='mobile')&&chapterId===0){
    const portraitRail=page.locator('#lm-roster-rail');
    await portraitRail.scrollIntoViewIfNeeded();
    await portraitRail.locator('img').evaluateAll(images=>images.forEach(image=>{image.loading='eager';}));
    await page.waitForFunction(()=>{
     const images=Array.from(document.querySelectorAll('#lm-roster-rail img'));
     return images.length===8&&images.every(image=>image.complete&&image.naturalWidth>0);
    },null,{timeout:20000});
    await page.evaluate(()=>window.scrollTo(0,0));
   }
   if(viewport.name==='desktop-wide'||viewport.name==='mobile'){
    await panel.screenshot({
     path:testInfo.outputPath('chapter-'+chapterId+'-'+viewport.name+'.png'),
     animations:'disabled',
     caret:'hide'
    });
   }
  }
  expect(pageErrors,'Errores JavaScript de página').toEqual([]);
 });
}
test('QA común: índice y recorrido de capítulos',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 const actualChapterIds = await page.locator('[id^="chapter-"]').evaluateAll(nodes =>
  nodes.map(node => /^chapter-(\d+)$/.exec(node.id)).filter(Boolean).map(match => Number(match[1])).sort((a,b)=>a-b)
 );
 expect(actualChapterIds, 'La matriz QA debe cubrir todos los paneles chapter-N existentes en index.html').toEqual([...chapters].sort((a,b)=>a-b));
 await expect(page.locator('body > header').first()).toBeVisible();
 expect(await page.locator('[onclick*="switchChapter"]').count()).toBeGreaterThan(0);
 for(const chapterId of chapters){
  const panel=await openChapter(page,chapterId);
  await expect(panel).toBeVisible();
 }
});


test('Base44: retratos monocromáticos, color propio al interactuar y expediente responsive',async({page},testInfo)=>{
 test.setTimeout(60000);
 await page.route('**/api/contact',route=>route.fulfill({
  status:200,contentType:'application/json',
  body:JSON.stringify({configured:false,turnstileSiteKey:null})
 }));
 await page.setViewportSize({width:1440,height:1000});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await page.evaluate(()=>switchChapter(2));
 await expect(page.locator('#chapter-2')).toHaveClass(/active/);
 await page.locator('#chapter-transition').evaluate(el=>el.classList.remove('play'));

 const palette=await page.evaluate(async()=>{
  const response=await fetch('./data/creator-colors.json');
  return (await response.json()).creators;
 });
 const ids=['moriartys','rod3r1k','lady-moriarty','ardipii','akuma','dave-nexus','pato-oratoris','habitos'];
 const cards=page.locator('#chapter-2 .comic-roster-card');
 await expect(cards).toHaveCount(8);

 for(const id of ids){
  const card=page.locator('#chapter-2 .comic-roster-card[data-creator-id="'+id+'"]');
  const image=card.locator('.comic-roster-photo img');
  await expect.poll(()=>image.evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
  const expected=palette[id]?.color;
  expect(expected,'Debe existir el color canónico de '+id).toMatch(/^#[0-9a-f]{6}$/i);
  expect((await card.evaluate(el=>el.style.getPropertyValue('--creator-color'))).toLowerCase()).toBe(expected.toLowerCase());
  await expect.poll(()=>image.evaluate(img=>getComputedStyle(img).filter)).toContain('grayscale(1)');
  await card.hover();
  await expect.poll(()=>image.evaluate(img=>getComputedStyle(img).filter)).toContain('grayscale(0)');
  await page.mouse.move(0,0);
  await expect.poll(()=>image.evaluate(img=>getComputedStyle(img).filter)).toContain('grayscale(1)');
 }
 await page.screenshot({path:testInfo.outputPath('base44-roster-desktop.png'),fullPage:true,animations:'disabled'});
 const first=page.locator('#chapter-2 .comic-roster-card[data-creator-id="moriartys"]');
 await first.hover();
 await first.screenshot({path:testInfo.outputPath('base44-roster-hover.png'),animations:'disabled'});
 await first.click();

 const dossier=page.locator('#hero-profile-page');
 await expect(dossier).toBeVisible();
 const accent=await dossier.evaluate(el=>getComputedStyle(el).getPropertyValue('--hero-accent').trim());
 expect(accent.toLowerCase()).toBe(palette.moriartys.color.toLowerCase());
 const dossierBackground=await dossier.locator('.hero-profile-reference-layout').evaluate(el=>getComputedStyle(el).backgroundColor);
 expect(dossierBackground).toBe('rgb(10, 10, 10)');
 const detailsBackground=await dossier.locator('.comic-profile-main').evaluate(el=>getComputedStyle(el).backgroundColor);
 expect(detailsBackground).toBe('rgb(9, 9, 9)');
 await page.screenshot({path:testInfo.outputPath('base44-dossier-desktop.png'),fullPage:true,animations:'disabled'});

 await page.setViewportSize({width:390,height:844});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth)).toBe(false);
 const profileColumns=await dossier.locator('.hero-profile-reference-layout').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
 expect(profileColumns).toBe(1);
 await page.screenshot({path:testInfo.outputPath('base44-dossier-mobile.png'),fullPage:true,animations:'disabled'});
 await dossier.locator('.comic-profile-back').click();
 await expect(page.locator('#roster-home')).toBeVisible();
 const gridColumns=await page.locator('#chapter-2 .roster-v3-group[data-group="formation"] .roster-v3-group-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
 expect(gridColumns).toBe(2);
 const mobileCard=page.locator('#chapter-2 .comic-roster-card[data-creator-id="lady-moriarty"]');
 const mobileImage=mobileCard.locator('.comic-roster-photo img');
 await mobileCard.focus();
 await expect.poll(()=>mobileImage.evaluate(img=>getComputedStyle(img).filter)).toContain('grayscale(0)');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth)).toBe(false);
 await page.screenshot({path:testInfo.outputPath('base44-roster-mobile.png'),fullPage:true,animations:'disabled'});
});
