(function () {
  'use strict';
  const root=document.getElementById('arsenal-registry');
  const grid=document.getElementById('arsenal-grid');
  const status=document.getElementById('arsenal-registry-status');
  const summary=document.getElementById('arsenal-registry-summary');
  const search=document.getElementById('arsenal-search');
  const stateFilter=document.getElementById('arsenal-status-filter');
  const categoryFilter=document.getElementById('arsenal-category-filter');
  const playersFilter=document.getElementById('arsenal-players-filter');
  const rouletteButton=document.getElementById('arsenal-roulette-button');
  const rouletteResult=document.getElementById('arsenal-roulette-result');
  const resetButton=document.getElementById('arsenal-reset-filters');
  if(!root||!grid||!status||!summary)return;
  let games=[],visibleGames=[],creators=new Map();
  function escapeHtml(value){
    return String(value===null||value===undefined?'':value).replace(/[&<>"']/g,function(ch){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];
    });
  }
  function normalize(value){
    return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  }
  function safeHttps(value){
    if(typeof value!=='string')return '';
    try{const url=new URL(value);return url.protocol==='https:'?url.href:'';}catch(error){return '';}
  }
  function creatorName(id){
    const creator=creators.get(id);
    return creator?(creator.display_name||creator.name||id):id;
  }
  function stateOf(game){return (game.sesiones||[]).length?'documented':'discovery';}
  function stateLabel(game){return stateOf(game)==='documented'?'CON SESIÓN DOCUMENTADA':'POR DESCUBRIR';}
  function formatDate(value){
    const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value||''));
    if(!match)return value?String(value):'Fecha no indicada';
    const months=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
    return Number(match[3])+' '+months[Number(match[2])-1]+' '+match[1];
  }
  function playersLabel(game){
    if(!game.jugadores||!Number.isFinite(Number(game.jugadores.max)))return '';
    const min=Number(game.jugadores.min),max=Number(game.jugadores.max);
    return min===max?'Jugadores · '+max:'Jugadores · '+min+'–'+max;
  }
  function renderCover(game){
    const src=safeHttps(game.portada);
    if(src){
      const portrait=src.includes('285x380');
      const landscape=!portrait;
      const width=portrait?285:(src.includes('minecraft.net')?1920:460);
      const height=portrait?380:(src.includes('minecraft.net')?1080:215);
      return '<div class="arsenal-registry-cover"><img src="'+escapeHtml(src)+'" alt="Portada de '+escapeHtml(game.nombre)+'" width="'+width+'" height="'+height+'" loading="lazy" decoding="async"><span>'+escapeHtml(stateLabel(game))+'</span></div>';
    }
    return '<div class="arsenal-registry-cover arsenal-registry-cover-fallback"><span>'+escapeHtml(stateLabel(game))+'</span><strong>'+escapeHtml(game.nombre)+'</strong></div>';
  }
  function renderMetadata(game){
    const values=[];
    if(game.plataformas&&game.plataformas.length)values.push('Plataforma · '+game.plataformas.join(', '));
    if(game.ediciones&&game.ediciones.length)values.push('Ediciones · '+game.ediciones.join(' / '));
    if(game.modalidad)values.push('Modalidad · '+game.modalidad);
    const players=playersLabel(game);if(players)values.push(players);
    return values.length?'<ul class="arsenal-registry-meta">'+values.map(value=>'<li>'+escapeHtml(value)+'</li>').join('')+'</ul>':'';
  }
  function renderSessions(game){
    const sessions=game.sesiones||[];
    if(!sessions.length)return '<p class="arsenal-registry-evidence">Todavía no hay sesiones registradas para este juego.</p>';
    return '<details class="arsenal-game-sessions"><summary><span>SESIONES Y POV</span><strong>'+sessions.length+' '+(sessions.length===1?'SESIÓN':'SESIONES')+' · '+sessions.reduce((n,s)=>n+(s.pov||[]).length,0)+' POV</strong></summary><div class="arsenal-game-session-list">'+sessions.map(function(session){
      const povs=session.pov||[],participants=session.participantes||[],clips=session.clips||[];
      const participantHtml=participants.length?'<ul class="arsenal-session-participants">'+participants.map(function(id){
        const hasPov=povs.some(function(pov){return pov.canal===id;});
        return '<li><strong>'+escapeHtml(creatorName(id))+'</strong><small>'+(hasPov?'POV DISPONIBLE':'PARTICIPÓ')+'</small></li>';
      }).join('')+'</ul>':'';
      const povHtml=povs.map(function(pov){
        const href=safeHttps(pov.url);if(!href)return '';
        return '<a class="arsenal-session-link" href="'+escapeHtml(href)+'" target="_blank" rel="noopener noreferrer"><span>POV · '+escapeHtml(creatorName(pov.canal))+'</span><strong>ABRIR VOD ↗</strong></a>';
      }).join('');
      const clipsHtml=clips.map(function(clip){
        const href=safeHttps(clip.url);if(!href)return '';
        return '<a class="arsenal-session-link" href="'+escapeHtml(href)+'" target="_blank" rel="noopener noreferrer"><span>CLIP · '+escapeHtml(clip.titulo||'Momento destacado')+'</span><strong>VER CLIP ↗</strong></a>';
      }).join('');
      const note=session.resumen||session.nota||'';
      const dateSource=safeHttps(session.fuente_fecha);
      const archiveLink=game.expediente_comercial?'<a class="arsenal-session-source" href="#barfender-expediente" data-open-commercial="true">ARCHIVO HISTÓRICO · EXP-001 ↗</a>':'';
      return '<article class="arsenal-game-session" data-session-id="'+escapeHtml(session.bit||'')+'"><header><strong>'+escapeHtml(session.bit||'SESIÓN')+'</strong><span>'+escapeHtml(formatDate(session.fecha))+'</span></header>'+
        (note?'<p>'+escapeHtml(note)+'</p>':'')+
        (participantHtml?'<h5>PARTICIPANTES</h5>'+participantHtml:'')+
        (povHtml?'<h5>PUNTOS DE VISTA</h5><div class="arsenal-session-links">'+povHtml+'</div>':'')+
        (clipsHtml?'<h5>CLIPS</h5><div class="arsenal-session-links">'+clipsHtml+'</div>':'')+
        (dateSource?'<a class="arsenal-session-source" href="'+escapeHtml(dateSource)+'" target="_blank" rel="noopener noreferrer">FUENTE DE FECHA ↗</a>':'')+archiveLink+
      '</article>';
    }).join('')+'</div></details>';
  }
  function renderLinks(game){
    const store=safeHttps(game.tienda);
    return store?'<div class="arsenal-registry-links"><a class="arsenal-store-link" href="'+escapeHtml(store)+'" target="_blank" rel="noopener noreferrer">FICHA OFICIAL ↗</a></div>':'';
  }
  function renderGame(game,index){
    const categories=(game.categorias||[]).map(category=>'<span class="arsenal-category-chip">'+escapeHtml(category)+'</span>').join('');
    const description=game.descripcion?'<p class="arsenal-registry-description">'+escapeHtml(game.descripcion)+'</p>':'';
    const source=safeHttps(game.fuente_jugadores);
    const sourceLink=source?'<a class="arsenal-player-source" href="'+escapeHtml(source)+'" target="_blank" rel="noopener noreferrer">FUENTE DE JUGADORES ↗</a>':'';
    const povCount=(game.sesiones||[]).reduce((sum,session)=>sum+(session.pov||[]).length,0);
    const evidence=(game.sesiones||[]).length+' sesiones · '+povCount+' POV';
    return '<article class="premium-card arsenal-card arsenal-registry-card" id="arsenal-game-'+escapeHtml(game.id)+'" data-arsenal-game="'+escapeHtml(game.id)+'" data-game-id="'+escapeHtml(game.id)+'" data-arsenal-state="'+stateOf(game)+'">'+
      renderCover(game)+'<div class="arsenal-registry-card-body">'+
      '<div class="premium-kicker">JUEGO '+String(index+1).padStart(2,'0')+' · '+escapeHtml(stateLabel(game))+'</div>'+
      '<h3>'+escapeHtml(game.nombre)+'</h3><div class="arsenal-registry-categories">'+categories+'</div>'+
      description+renderMetadata(game)+'<div class="arsenal-registry-evidence"><span>'+escapeHtml(evidence)+'</span></div>'+
      renderSessions(game)+sourceLink+renderLinks(game)+'</div></article>';
  }
  function populateCategories(){
    const categories=Array.from(new Set(games.flatMap(game=>game.categorias||[]))).sort((a,b)=>a.localeCompare(b,'es'));
    categoryFilter.innerHTML='<option value="all">Todas las categorías</option>'+categories.map(category=>'<option value="'+escapeHtml(category)+'">'+escapeHtml(category)+'</option>').join('');
  }
  function filtered(){
    const query=normalize(search.value),state=stateFilter.value,category=categoryFilter.value;
    const minPlayers=playersFilter.value==='all'?null:Number(playersFilter.value);
    return games.filter(function(game){
      const sessionText=(game.sesiones||[]).map(function(session){return [session.bit,session.fecha,session.nota,session.resumen,(session.participantes||[]).map(creatorName).join(' '),(session.pov||[]).map(function(p){return creatorName(p.canal);}).join(' ')].join(' ');}).join(' ');
      const text=normalize([game.nombre,game.id,(game.aliases||[]).join(' '),(game.categorias||[]).join(' '),game.descripcion||'',game.modalidad||'',(game.plataformas||[]).join(' '),(game.ediciones||[]).join(' '),sessionText].join(' '));
      if(query&&!text.includes(query))return false;
      if(state!=='all'&&stateOf(game)!==state)return false;
      if(category!=='all'&&!(game.categorias||[]).includes(category))return false;
      if(minPlayers!==null&&(!game.jugadores||game.jugadores.max<minPlayers))return false;
      return true;
    });
  }
  function renderSummary(){
    const documented=games.filter(game=>(game.sesiones||[]).length>0).length;
    const discovery=games.filter(game=>(game.sesiones||[]).length===0).length;
    const sessionCount=games.reduce((sum,game)=>sum+(game.sesiones||[]).length,0);
    const povCount=games.reduce((sum,game)=>sum+(game.sesiones||[]).reduce((n,session)=>n+(session.pov||[]).length,0),0);
    summary.innerHTML='<article><strong>'+games.length+'</strong><span>JUEGOS REGISTRADOS</span></article>'+
      '<article><strong>'+documented+'</strong><span>CON SESIONES</span></article>'+
      '<article><strong>'+sessionCount+'</strong><span>SESIONES BIT</span></article>'+
      '<article><strong>'+povCount+'</strong><span>POV REGISTRADOS</span></article>'+
      '<article><strong>'+discovery+'</strong><span>POR DESCUBRIR</span></article>';
  }
  function render(){
    visibleGames=filtered();
    grid.innerHTML=visibleGames.length?visibleGames.map(renderGame).join(''):
      '<div class="arsenal-registry-empty"><strong>NO HAY JUEGOS CON ESOS FILTROS.</strong><p>Probá otra categoría, cantidad de jugadores o búsqueda.</p></div>';
    grid.dataset.loaded='true';grid.setAttribute('aria-busy','false');
    status.textContent=visibleGames.length+(visibleGames.length===1?' juego visible.':' juegos visibles.')+' · '+visibleGames.filter(game=>stateOf(game)==='documented').length+' con sesiones registradas.';
  }
  function roulette(){
    if(!visibleGames.length){rouletteResult.textContent='No hay juegos visibles para sortear. Cambiá o limpiá los filtros.';return;}
    const winner=visibleGames[Math.floor(Math.random()*visibleGames.length)];
    rouletteResult.innerHTML='<span class="arsenal-roulette-result-label">MISIÓN SELECCIONADA</span><strong>'+escapeHtml(winner.nombre)+'</strong><span>'+escapeHtml((winner.categorias||[]).join(' · '))+'</span><button type="button" data-roulette-open="'+escapeHtml(winner.id)+'">ABRIR ESTA FICHA →</button>';
  }
  function reset(){
    search.value='';stateFilter.value='all';categoryFilter.value='all';playersFilter.value='all';render();
    rouletteResult.textContent='La próxima aventura puede estar en cualquier universo.';
  }
  async function load(){
    root.setAttribute('aria-busy','true');
    try{
      const shared=window.LegionCreatorProfiles&&window.LegionCreatorProfiles.sharedJson;
      let payload,rosterPayload;
      if(shared){
        const loaded=await Promise.all([shared('./data/games.json'),shared('./data/roster.json')]);
        payload=loaded[0];rosterPayload=loaded[1];
      }else{
        const loaded=await Promise.all([fetch('./data/games.json',{cache:'no-store'}),fetch('./data/roster.json',{cache:'no-store'})]);
        if(!loaded[0].ok||!loaded[1].ok)throw new Error('No se pudieron cargar las fuentes del catálogo.');
        payload=await loaded[0].json();rosterPayload=await loaded[1].json();
      }
      if(!payload||!Array.isArray(payload.juegos)||!payload.juegos.length)throw new Error('games.json no contiene juegos.');
      creators=new Map((rosterPayload.heroes||[]).map(function(hero){return [hero.id||hero.slug,hero];}));
      games=payload.juegos;populateCategories();renderSummary();render();
      root.dataset.arsenalReady='true';root.setAttribute('aria-busy','false');return games.length;
    }catch(error){
      console.error('No se pudo cargar el catálogo unificado:',error);
      root.dataset.arsenalReady='error';root.setAttribute('aria-busy','false');grid.setAttribute('aria-busy','false');
      const hasPrerendered=Boolean(grid.querySelector('[data-prerendered="true"]'));
      if(hasPrerendered){
        status.textContent='No se pudo actualizar el catálogo; se conserva la versión HTML con los juegos y registros disponibles.';
        [search,stateFilter,categoryFilter,playersFilter,rouletteButton,resetButton].forEach(control=>{if(control)control.disabled=true;});
        return null;
      }
      status.textContent='No se pudo actualizar el catálogo. Volvé a intentar la carga.';
      const retry=document.createElement('button');retry.type='button';retry.textContent='REINTENTAR';retry.addEventListener('click',load);
      grid.innerHTML='<div class="arsenal-registry-empty" role="alert"><strong>EL CATÁLOGO NO ESTÁ DISPONIBLE.</strong></div>';
      grid.querySelector('.arsenal-registry-empty').appendChild(retry);return null;
    }
  }
  [search,stateFilter,categoryFilter,playersFilter].forEach(control=>control.addEventListener(control===search?'input':'change',render));
  rouletteButton?.addEventListener('click',roulette);
  resetButton?.addEventListener('click',reset);
  rouletteResult?.addEventListener('click',event=>{
    const button=event.target.closest('[data-roulette-open]');if(!button)return;
    document.getElementById('arsenal-game-'+button.dataset.rouletteOpen)?.scrollIntoView({block:'center',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });
  window.arsenalRegistryReady=load();
})();