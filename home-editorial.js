(() => {
  "use strict";
  const home = document.getElementById("chapter-0");
  if (!home || document.getElementById("home-editorial-acts")) return;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const list = (value) => Array.isArray(value) ? value : [];
  const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
  const dateLabel = (value) => {
    const date = new Date(value || "");
    return Number.isNaN(date.getTime()) ? "Fecha no disponible" : date.toLocaleDateString("es-AR", {
      day:"2-digit",month:"short",year:"numeric",timeZone:"America/Argentina/Buenos_Aires"
    });
  };
  const style = document.createElement("style");
  style.id = "home-editorial-responsive-styles";
  style.textContent = [
    "#chapter-0 .executive-hero-actions{min-width:0}",
    "header .primary-navigation{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));flex:1 1 0;width:100%;max-width:100%;min-width:0;box-sizing:border-box;overflow:hidden;align-items:start;gap:clamp(3px,.5vw,7px)}",
    "header .primary-navigation .nav-act{display:flex;width:100%;max-width:100%;box-sizing:border-box;min-width:0;overflow:hidden;flex-direction:column;gap:4px;padding:0 clamp(4px,.55vw,8px);border-left:1px solid rgba(255,255,255,.18)}",
    "header .primary-navigation .nav-act:first-child{padding-left:0;border-left:0}",
    "header .primary-navigation .nav-act-label{display:block;color:#a9bacd;font:700 .6rem Special Elite,monospace;letter-spacing:.13em;white-space:nowrap}",
    "header .primary-navigation .nav-act.is-active-act .nav-act-label{color:#e5c578}",
    "header .primary-navigation .nav-act-items{display:flex;flex-wrap:wrap;align-items:center;gap:clamp(3px,.4vw,6px);min-width:0}",
    "header .primary-navigation .nav-act .nav-btn{min-width:0;max-width:100%;padding:7px clamp(4px,.55vw,8px);font-size:clamp(.66rem,.78vw,.82rem);white-space:nowrap}",
    "@media(max-width:1100px) and (min-width:901px){header .primary-navigation{gap:2px}header .primary-navigation .nav-act{padding:0 4px}header .primary-navigation .nav-act-items{gap:3px}header .primary-navigation .nav-act .nav-btn{padding:6px 5px;font-size:.64rem}}",
    "@media(max-width:900px){header .primary-navigation{display:flex;flex:0 1 100%;max-width:100%;box-sizing:border-box;flex-wrap:nowrap;width:100%;justify-content:flex-start;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-padding-inline:7px}header .primary-navigation .nav-act{flex:0 0 min(86vw,340px);width:min(86vw,340px);max-width:min(86vw,340px);padding:0 7px;scroll-snap-align:start}header .primary-navigation .nav-act-items{flex-wrap:wrap;width:auto;min-width:0}header .primary-navigation .nav-act .nav-btn{flex:0 1 auto;width:auto!important;max-width:100%;padding:7px 9px;font-size:.72rem}}",
    "#chapter-0 .lm-editorial-acts{display:grid;gap:clamp(22px,3.5vw,40px);margin:clamp(24px,4vw,46px) 0}",
    "#chapter-0 .lm-indicator-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:clamp(12px,2vw,18px);border:1px solid rgba(107,206,232,.3);border-left:4px solid #63d9e8;background:linear-gradient(120deg,#0c1e2ef2,#101424f2)}",
    "#chapter-0 .lm-indicator{min-width:0;padding:8px 10px;border-right:1px solid rgba(153,190,220,.18)}",
    "#chapter-0 .lm-indicator:last-of-type{border:0}",
    "#chapter-0 .lm-indicator strong{display:block;color:#f8f8fb;font:clamp(1.8rem,3vw,2.6rem)/.95 Bangers,cursive}",
    "#chapter-0 .lm-indicator span{display:block;margin-top:6px;color:#a9c7d8;font-size:.72rem;font-weight:800;letter-spacing:.07em;line-height:1.3;text-transform:uppercase}",
    "#chapter-0 .lm-indicator-update{grid-column:1/-1;color:#8fa7ba;font-size:.7rem;line-height:1.4}",
    "#chapter-0 .lm-act{min-width:0;overflow:hidden;border:1px solid rgba(143,178,213,.23);background:linear-gradient(145deg,#0f1827,#080d18);box-shadow:6px 7px 0 #0006}",
    "#chapter-0 .lm-act-banner{position:relative;isolation:isolate;display:flex;min-height:154px;flex-direction:column;justify-content:center;overflow:hidden;padding:clamp(20px,4vw,34px);border-bottom:1px solid #ffffff20}",
    "#chapter-0 .lm-act-banner:before{position:absolute;z-index:-2;inset:0;content:\"\";opacity:.85}",
    "#chapter-0 .lm-act-banner:after{position:absolute;z-index:-1;inset:0;content:\"\";background:linear-gradient(90deg,#060b15f2,#060b15a8 62%,#060b1540)}",
    "#chapter-0 .lm-act-kicker{color:#b3e8f0;font:.72rem Special Elite,cursive;letter-spacing:.16em}",
    "#chapter-0 .lm-act-banner h3{margin:7px 0 5px;color:#fff;font:clamp(2.2rem,5vw,3.5rem)/.95 Bangers,cursive;text-shadow:3px 3px 0 #05080e}",
    "#chapter-0 .lm-act-banner p{max-width:66ch;color:#d4dfeb;font-size:.94rem;line-height:1.5}",
    "#chapter-0 .lm-act-one .lm-act-banner:before{background:radial-gradient(circle at 84% 50%,transparent 0 56px,#60d9e8bb 57px 59px,transparent 60px),radial-gradient(circle at 84% 50%,transparent 0 88px,#a99bff70 89px 91px,transparent 92px),radial-gradient(#74cde74d .8px,transparent .9px);background-size:auto,auto,16px 16px}",
    "#chapter-0 .lm-act-two .lm-act-banner{min-height:174px}",
    "#chapter-0 .lm-act-two .lm-act-banner:before{background:repeating-linear-gradient(0deg,transparent 0 24px,#ebc47826 25px 27px),linear-gradient(110deg,#251e20,#443622 52%,#161d2c)}",
    "#chapter-0 .lm-act-two .lm-act-kicker{color:#f3d8a6}#chapter-0 .lm-act-two .lm-act-banner h3{color:#f6e8ca}#chapter-0 .lm-act-two .lm-act-banner svg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.76}#chapter-0 .lm-act-two .lm-act-banner>*:not(svg){position:relative;z-index:1}",
    "#chapter-0 .lm-act-three .lm-act-banner:before{background:radial-gradient(circle at 80% 50%,#644b9c47,transparent 40%),linear-gradient(135deg,#121a31,#151323 60%,#0c1820)}",
    "#chapter-0 .lm-act-three .lm-act-kicker{color:#d1c2ff}",
    "#chapter-0 .lm-act-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:clamp(12px,2vw,18px)}",
    "#chapter-0 .lm-act-link{display:flex;min-width:0;min-height:100px;flex-direction:column;justify-content:space-between;gap:10px;padding:13px;border:1px solid #7fbada40;border-top:3px solid var(--act-color,#63d9e8);background:#131f31b8;color:#f2f6fa;text-align:left;text-decoration:none;transition:transform .18s ease,border-color .18s ease}",
    "#chapter-0 .lm-act-link:hover{transform:translateY(-2px);border-color:#65d5e9}",
    "#chapter-0 .lm-act-link:focus-visible,#chapter-0 .lm-roster-card:focus-visible,#chapter-0 .lm-log-action:focus-visible{outline:3px solid #fff;outline-offset:3px}",
    "#chapter-0 .lm-act-live{display:inline-block;margin-left:6px;padding:1px 7px;background:#fff;color:#0a111f;font:700 .6rem Roboto Condensed,Arial,sans-serif;letter-spacing:.08em;vertical-align:middle}#chapter-0 .lm-act-live[hidden]{display:none}",
    "#chapter-0 .lm-act-link span{color:#83cddc;font:.66rem Special Elite,cursive;letter-spacing:.1em}",
    "#chapter-0 .lm-act-link strong{color:#f3f5f9;font:1.2rem Bangers,cursive;letter-spacing:.03em}",
    "@media(max-width:640px){#chapter-0 .lm-act-link strong{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;max-width:100%;overflow-wrap:anywhere}#chapter-0 .lm-act-live{margin-left:0;max-width:100%;white-space:normal;overflow-wrap:anywhere}}",
    "#chapter-0 .lm-act-link small{color:#a8b8ca;font-size:.76rem;line-height:1.4}",
    "#chapter-0 .lm-act-two .lm-act-link{--act-color:#d9b879}#chapter-0 .lm-act-three .lm-act-link{--act-color:#a99bff}",
    "#chapter-0 .lm-portrait-area,#chapter-0 .lm-log-area{padding:0 clamp(12px,2vw,18px) 18px}",
    "#chapter-0 .lm-subheading{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px 14px;margin:0 0 12px}",
    "#chapter-0 .lm-subheading h4{color:#eff6fb;font:1.42rem Bangers,cursive;letter-spacing:.05em}",
    "#chapter-0 .lm-subheading p{color:#96aabd;font-size:.76rem}",
    "#chapter-0 .lm-roster-rail{display:grid;grid-auto-columns:minmax(112px,1fr);grid-auto-flow:column;gap:9px;overflow-x:auto;padding:3px 2px 12px;scroll-snap-type:x mandatory;scrollbar-color:#597b9b #ffffff0d}",
    "#chapter-0 .lm-roster-card{display:flex;min-width:0;flex-direction:column;overflow:hidden;scroll-snap-align:start;border:1px solid color-mix(in srgb,var(--creator-color,#6bd4e8) 55%,transparent);border-bottom:4px solid var(--creator-color,#6bd4e8);background:linear-gradient(160deg,#182539,#090e1a);color:#f4f7fb;text-decoration:none}",
    "#chapter-0 .lm-roster-media{position:relative;display:block}#chapter-0 .lm-roster-card img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:center 24%;background:#0b1321;filter:grayscale(1) contrast(1.05);transition:filter .25s ease}#chapter-0 .lm-roster-card:hover img,#chapter-0 .lm-roster-card:focus-visible img,#chapter-0 .lm-roster-card:active img{filter:none}#chapter-0 .lm-roster-badges{position:absolute;z-index:1;top:6px;left:6px;display:flex;flex-direction:column;align-items:flex-start;gap:3px}#chapter-0 .lm-roster-badge{padding:2px 6px;background:#080d18e6;border:1px solid color-mix(in srgb,var(--creator-color,#6bd4e8) 72%,transparent);color:color-mix(in srgb,var(--creator-color,#6bd4e8) 78%,#ffffff);font:700 .5rem Special Elite,monospace;letter-spacing:.08em}#chapter-0 .lm-roster-data{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px;border-top:1px solid color-mix(in srgb,var(--creator-color,#6bd4e8) 35%,transparent);padding-top:6px}#chapter-0 .lm-roster-data>span{min-width:0}#chapter-0 .lm-roster-card .lm-roster-data small{display:block;color:#aebed1;font-size:.36rem;letter-spacing:0;line-height:1.1;white-space:nowrap;overflow-wrap:normal}#chapter-0 .lm-roster-data b{color:var(--creator-color,#6bd4e8);font:700 .9rem Roboto Condensed,Arial,sans-serif}@media (prefers-reduced-motion:reduce){#chapter-0 .lm-roster-card img{transition:none}}",
    "#chapter-0 .lm-roster-card-copy{display:grid;gap:4px;padding:9px 8px 10px}",
    "#chapter-0 .lm-roster-card strong{color:#f6f7fb;font:1.02rem Bangers,cursive;letter-spacing:.03em;line-height:1.1}",
    "#chapter-0 .lm-roster-card small{color:#aebed1;font-size:.6rem;font-weight:800;letter-spacing:.06em;line-height:1.3}",
    "#chapter-0 .lm-log-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}",
    "#chapter-0 .lm-log-card{display:flex;min-width:0;flex-direction:column;gap:8px;padding:13px;border:1px solid #dfbe7e47;background:linear-gradient(145deg,#30261f73,#0e131ee6)}",
    "#chapter-0 .lm-log-code{color:#e7c88d;font:.68rem Special Elite,cursive;letter-spacing:.1em}",
    "#chapter-0 .lm-log-card h4{color:#f7eddb;font:1.2rem Bangers,cursive}",
    "#chapter-0 .lm-log-card p{color:#b8c4d1;font-size:.8rem;line-height:1.45}",
    "#chapter-0 .lm-log-card footer{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:8px;border-top:1px solid #dfbe7e29;color:#d4c09b;font-size:.68rem}",
    "#chapter-0 .lm-log-action{width:max-content;max-width:100%;padding:7px 10px;border:1px solid #e1c28966;background:#251f1acc;color:#f4dfb7;font:.8rem Bangers,cursive;text-decoration:none}",
    "#chapter-0 .lm-recruitment-scene{display:grid;grid-template-columns:minmax(0,1fr) minmax(180px,.48fr);gap:18px;align-items:center;padding:0 18px 20px}",
    "#chapter-0 .lm-recruitment-note{color:#c5cfdd;font-size:.88rem;line-height:1.6}",
    "#chapter-0 .lm-recruitment-art{width:100%;max-width:330px;justify-self:end;filter:drop-shadow(0 12px 15px #0006)}",
    "#chapter-0 .lm-act-annex{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin:0 18px 18px;padding:12px 14px;border:1px dashed #a99bff60;color:#b9c7d8;font-size:.8rem}",
    "#chapter-0 .lm-act-annex a{color:#cbbfff;font-weight:800;text-underline-offset:4px}",
    "#chapter-0 .lm-nav-brand-primary{border-color:#e5c477!important;background:linear-gradient(135deg,#f5dfaa,#d5ae61)!important;color:#1c2130!important;box-shadow:3px 3px 0 #000,0 0 14px #dcb66930!important}",
    "@media(max-width:900px){#chapter-0 .lm-indicator-strip{grid-template-columns:repeat(2,minmax(0,1fr))}#chapter-0 .lm-indicator:nth-of-type(2){border:0}#chapter-0 .lm-act-links,#chapter-0 .lm-log-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media(max-width:640px){#chapter-0 .executive-hero{min-height:0!important;padding:6px 12px 8px!important}#chapter-0 .executive-hero-copy{width:100%;max-width:none;min-width:0;min-height:0!important;justify-content:flex-start!important;gap:0!important}#chapter-0 .executive-hero h2{max-width:16ch;margin:0 0 3px!important;font-size:clamp(1.72rem,8vw,2.3rem)!important;line-height:.96!important}#chapter-0 .executive-lead{max-width:100%;margin:0 0 3px!important;font-size:.82rem!important;line-height:1.25!important}#chapter-0 .executive-hero-actions{display:flex!important;width:100%;flex-direction:column!important;align-items:stretch!important;gap:4px!important;margin-top:0!important}#chapter-0 .executive-hero-actions .executive-button{display:flex;width:100%!important;min-width:0!important;min-height:38px;justify-content:center;padding:5px 8px!important;white-space:normal!important;text-align:center;line-height:1.08;font-size:.82rem!important}#chapter-0 .executive-hero-actions .executive-button span{flex:0 0 auto}#chapter-0 .lm-indicator-strip{gap:6px;padding:9px}#chapter-0 .lm-indicator{padding:6px}#chapter-0 .lm-indicator strong{font-size:1.9rem}#chapter-0 .lm-indicator span{font-size:.64rem}#chapter-0 .lm-act-banner{min-height:148px;padding:20px 16px}#chapter-0 .lm-act-banner p{font-size:.86rem}#chapter-0 .lm-act-links,#chapter-0 .lm-log-grid{grid-template-columns:1fr;gap:8px;padding:12px}#chapter-0 .lm-act-link{min-height:76px}#chapter-0 .lm-roster-rail{grid-auto-columns:116px}#chapter-0 .lm-recruitment-scene{grid-template-columns:1fr}#chapter-0 .lm-recruitment-art{width:min(100%,280px);justify-self:center}#chapter-0 .lm-act-annex{align-items:flex-start;flex-direction:column}}",
    "@media(prefers-reduced-motion:reduce){#chapter-0 .lm-act-link{transition:none!important}#chapter-0 .lm-act-link:hover{transform:none}}",
    "@media print{#chapter-0 .lm-act-link{break-inside:avoid}}"
  ].join("");
  document.head.appendChild(style);

  const actTwoSvg = '<svg aria-hidden="true" viewBox="0 0 230 146" preserveAspectRatio="xMaxYMid meet"><g fill="none" stroke="#e6c27e" stroke-width="2" opacity=".55"><rect x="12" y="10" width="56" height="56"/><rect x="82" y="10" width="56" height="56"/><rect x="152" y="10" width="56" height="56"/><rect x="12" y="80" width="56" height="56"/><rect x="82" y="80" width="56" height="56" fill="#e6c27e" fill-opacity=".35"/><rect x="152" y="80" width="56" height="56"/></g></svg>';
  const actThreeSvg = '<svg class="lm-recruitment-art" aria-hidden="true" viewBox="0 0 360 190"><g fill="none" stroke="#a99bff" stroke-width="2" opacity=".48"><path d="M48 18 72 4h28l24 14v28l-24 14H72L48 46zM128 18l24-14h28l24 14v28l-24 14h-28l-24-14zM208 18l24-14h28l24 14v28l-24 14h-28l-24-14zM288 18l24-14h28v56h-28l-24-14z"/></g><g fill="#6e67a4" stroke="#d0c7ff" stroke-width="2" opacity=".82"><circle cx="78" cy="91" r="16"/><path d="M45 154q2-35 33-35t34 35v11H45z"/><circle cx="158" cy="91" r="16"/><path d="M125 154q2-35 33-35t34 35v11h-67z"/><circle cx="238" cy="91" r="16"/><path d="M205 154q2-35 33-35t34 35v11h-67z"/><circle cx="318" cy="91" r="16"/><path d="M285 154q2-35 33-35t34 35v11h-67z"/></g></svg>';

  const markup = [
    '<section class="lm-editorial-acts" id="home-editorial-acts" aria-label="Recorrido editorial de Legión Multiversal">',
    '<section class="lm-indicator-strip" id="lm-home-indicators" aria-label="Indicadores del proyecto">',
    '<div class="lm-indicator"><strong data-indicator="profiles">—</strong><span>Expedientes del roster</span></div>',
    '<div class="lm-indicator"><strong data-indicator="sessions">—</strong><span>Sesiones en Bitácora</span></div>',
    '<div class="lm-indicator"><strong data-indicator="games">—</strong><span>Juegos catalogados</span></div>',
    '<div class="lm-indicator"><strong data-indicator="pov">—</strong><span>POV documentados</span></div>',
    '<p class="lm-indicator-update" data-indicator-updated role="status" aria-live="polite">Los indicadores se completan desde los registros canónicos del proyecto.</p></section>',
    '<section class="lm-act lm-act-one" aria-labelledby="lm-act-one-title"><div class="lm-act-banner">',
    '<span class="lm-act-kicker">ACTO I · IDENTIDAD</span><h3 id="lm-act-one-title">QUIÉNES SOMOS</h3>',
    '<p>Una historia compartida, muchas identidades y una misma decisión: conservar lo que nos hace distintos mientras construimos algo en común.</p></div>',
    '<div class="lm-act-links">',
    '<a class="lm-act-link lm-act-intent" href="#origen" data-open-chapter="1"><strong>CONOCER A LA LEGIÓN</strong><small>La historia, los valores y la forma de convivir que elegimos.</small><span aria-hidden="true">→</span></a>',
    '<p class="lm-act-more"><span>También:</span><a href="#roster" data-open-chapter="2">Roster</a><a href="#estadisticas" data-open-chapter="3">Estadísticas</a><a href="#colaboraciones" data-open-chapter="12">Juegos y experiencias</a></p></div>',
    '</section>',
    '<section class="lm-act lm-act-two" aria-labelledby="lm-act-two-title"><div class="lm-act-banner">',
    '<span class="lm-act-kicker">ACTO II · EN ACCIÓN</span><h3 id="lm-act-two-title">LO QUE HACEMOS</h3>',
    '<p>La actividad toma forma en directos, partidas compartidas, registros audiovisuales y datos con fecha y fuente. El motivo gráfico es una cuadrícula neutra: no representa crecimiento ni ranking.</p>',
    actTwoSvg + '</div><div class="lm-act-links">',
    '<a class="lm-act-link lm-act-intent" href="#en-vivo" data-open-chapter="10"><strong>VER QUÉ HACEMOS <b class="lm-act-live" data-act-live hidden role="status"></b></strong><small>Quién transmite ahora, cuándo vuelven y las últimas sesiones registradas.</small><span aria-hidden="true">→</span></a>',
    '<p class="lm-act-more"><span>También:</span><a href="#comunidad" data-open-chapter="9">Comunidad y alianzas</a></p></div>',
    '<div class="lm-log-area"><div class="lm-subheading"><h4>ÚLTIMAS ENTRADAS DE BITÁCORA</h4><p>Sesiones registradas · enlaces originales por canal</p></div>',
    '<div class="lm-log-grid" id="lm-session-log">Consultando el registro maestro de sesiones…</div></div></section>',
    '<section class="lm-act lm-act-three" aria-labelledby="lm-act-three-title"><div class="lm-act-banner">',
    '<span class="lm-act-kicker">ACTO III · FUTURO Y COMUNIDAD</span><h3 id="lm-act-three-title">LO QUE PODEMOS CONSTRUIR</h3>',
    '<p>La Legión crece cuando aparecen nuevas ideas, vínculos y personas.</p></div>',
    '<div class="lm-act-links">',
    '<a class="lm-act-link lm-act-intent" href="./marcas/"><strong>TRABAJAR CON NOSOTROS</strong><small>Formatos, entregables y cifras con fuente para marcas, estudios y agencias.</small><span aria-hidden="true">→</span></a>',
    '<p class="lm-act-more"><span>Si sos creador:</span><a href="#reclutamiento" data-open-chapter="6">Sumate a la Legión</a></p></div>',
    '<div class="lm-recruitment-scene"><p class="lm-recruitment-note">No buscamos personajes intercambiables ni completar una cantidad fija. Cada incorporación se conversa desde la identidad, la afinidad y el aporte que puede hacer a la comunidad.</p>',
    '</div></section>',
    '</section>'
  ].join("");

  const wrapper = document.createElement("div");
  wrapper.innerHTML = markup;
  const editorial = wrapper.firstElementChild;
  const anchor = $(".executive-credential-strip", home) || $(".home-live-strip", home) || $(".executive-hero", home) || home.firstElementChild;
  anchor.insertAdjacentElement("afterend", editorial);

  [".executive-directory", ".executive-community", ".executive-offers"].forEach((selector) => {
    const section = $(selector, home);
    if (section) section.hidden = true;
  });

  const featuredKicker = $(".executive-featured-case .executive-kicker", home);
  if (featuredKicker) featuredKicker.textContent = "EXPERIENCIA DOCUMENTADA · EXPEDIENTE 001";
  const contactKicker = $(".executive-contact .executive-kicker", home);
  if (contactKicker) contactKicker.textContent = "HABLEMOS";

  const primaryNavigation = $("header .primary-navigation");
  if (primaryNavigation && !primaryNavigation.querySelector(".nav-act")) {
    const chapterButton = (number) => primaryNavigation.querySelector('[data-chapter="' + number + '"]');
    const brandButton = primaryNavigation.querySelector('a[href="./marcas/"], a[href="marcas/"]');
    const acts = [
      { key:"identity", label:"I · IDENTIDAD", aria:"Acto I: Identidad", controls:[chapterButton("1"),chapterButton("2"),chapterButton("3"),chapterButton("12")] },
      { key:"action", label:"II · EN ACCIÓN", aria:"Acto II: En acción", controls:[chapterButton("10"),chapterButton("9")] },
      { key:"future", label:"III · FUTURO Y COMUNIDAD", aria:"Acto III: Futuro y comunidad", controls:[brandButton,chapterButton("6")] }
    ];
    acts.forEach((act) => {
      const group = document.createElement("div");
      group.className = "nav-act nav-act-" + act.key;
      group.dataset.act = act.key;
      group.setAttribute("role","group");
      group.setAttribute("aria-label",act.aria);
      const label = document.createElement("span");
      label.className = "nav-act-label";
      label.textContent = act.label;
      const items = document.createElement("div");
      items.className = "nav-act-items";
      act.controls.filter(Boolean).forEach((control) => items.appendChild(control));
      group.append(label,items);
      primaryNavigation.appendChild(group);
    });
    const syncActiveAct = () => {
      let activeAct = null;
      primaryNavigation.querySelectorAll(".nav-act").forEach((group) => {
        const isActive = Boolean(group.querySelector(".nav-btn.active"));
        group.classList.toggle("is-active-act",isActive);
        if (isActive) activeAct = group;
      });
      let targetLeft = 0;
      if (activeAct && window.innerWidth <= 900) {
        const navBounds = primaryNavigation.getBoundingClientRect();
        const actBounds = activeAct.getBoundingClientRect();
        targetLeft = Math.max(0, primaryNavigation.scrollLeft + actBounds.left - navBounds.left);
      }
      const activeButton = primaryNavigation.querySelector(".nav-btn.active");
      if (activeButton && window.innerWidth <= 900) {
        const navRect = primaryNavigation.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();
        targetLeft = Math.max(0, primaryNavigation.scrollLeft + buttonRect.left - navRect.left - 16);
      }
      primaryNavigation.scrollLeft = targetLeft;
    };
    primaryNavigation.querySelectorAll(".nav-btn").forEach((button) => {
      const observer = new MutationObserver(syncActiveAct);
      observer.observe(button,{attributes:true,attributeFilter:["class"]});
    });
    primaryNavigation.addEventListener("click",syncActiveAct);
    window.addEventListener("resize",syncActiveAct,{passive:true});
    syncActiveAct();
  }

  const brandLink = $('header .primary-navigation a[href="./marcas/"], header .primary-navigation a[href="marcas/"]');
  if (brandLink) brandLink.classList.add("lm-nav-brand-primary");

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-chapter]");
    if (!trigger) return;
    const chapter = Number(trigger.getAttribute("data-open-chapter"));
    const switcher = window.switchChapter || window.openChapter;
    if (Number.isInteger(chapter) && typeof switcher === "function") {
      event.preventDefault();
      switcher(chapter);
    }
  });

  const loadJson = (path) => {
    const shared = window.LegionCreatorProfiles && window.LegionCreatorProfiles.sharedJson;
    if (shared) return shared(path);
    return fetch(path, { cache:"no-store" }).then((response) => {
      if (!response.ok) throw new Error("No se pudo cargar " + path);
      return response.json();
    });
  };

  Promise.all([
    loadJson("./data/roster.json"),
    loadJson("./data/creator-colors.json"),
    loadJson("./data/games.json"),
    loadJson("./creator-metrics.json"),
    loadJson("./data-resumen.json"),
    loadJson("./data/creator-records.json").catch(() => ({ channels: {} }))
  ]).then(([rosterData, colorData, gamesData, metricData, activityData, recordsData]) => {
    const heroes = list(rosterData.heroes).filter((hero) => !hero || hero.public_status !== "archived" && hero.public_status !== "draft");
    const games = list(gamesData.juegos);
    const sessions = games.flatMap((game) => list(game.sesiones).map((session) => ({ game, session })));
    const bits = new Set(sessions.map((entry) => entry.session.bit).filter(Boolean));
    const povCount = sessions.reduce((count, entry) => count + list(entry.session.pov).length, 0);

    $('[data-indicator="profiles"]', editorial).textContent = heroes.length.toLocaleString("es-AR");
    $('[data-indicator="sessions"]', editorial).textContent = bits.size.toLocaleString("es-AR");
    $('[data-indicator="games"]', editorial).textContent = games.length.toLocaleString("es-AR");
    $('[data-indicator="pov"]', editorial).textContent = povCount.toLocaleString("es-AR");

    const sourceDates = [metricData.generated_at, activityData.updated_at]
      .map((value) => Date.parse(value || "")).filter(Number.isFinite);
    const latest = sourceDates.length ? new Date(Math.max.apply(null, sourceDates)) : null;
    $('[data-indicator-updated]', editorial).textContent = latest
      ? "Última actualización de fuentes: " + latest.toLocaleString("es-AR", {
          day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",
          timeZone:"America/Argentina/Buenos_Aires"
        }) + " · Métricas públicas y catálogo; no equivale a analítica privada."
      : "Actualización de fuentes: no disponible en esta captura.";

    // Franja «Esta semana en la Legión»: última sesión documentada y próximos directos publicados.
    (function weekStrip() {
      const slot = $('[data-indicator-updated]', editorial);
      if (!slot || $(".lm-week-strip", editorial)) return;
      const dayLabel = (iso) => new Date(iso + "T12:00:00-03:00").toLocaleDateString("es-AR", { day:"numeric", month:"long", timeZone:"America/Argentina/Buenos_Aires" });
      const lastEntry = sessions.filter((e) => e.session.fecha).sort((a, b) => String(b.session.fecha).localeCompare(String(a.session.fecha)))[0];
      const strip = document.createElement("section");
      strip.className = "lm-week-strip";
      strip.setAttribute("aria-label", "Esta semana en la Legión");
      const tile = (kicker, title, text, chapter, linkText) => {
        const box = document.createElement("article");
        const k = document.createElement("span"); k.textContent = kicker;
        const h = document.createElement("strong"); h.textContent = title;
        const p = document.createElement("p"); p.textContent = text;
        box.append(k, h, p);
        if (chapter) {
          const b = document.createElement("button");
          b.type = "button"; b.textContent = linkText;
          b.addEventListener("click", () => switchChapter(chapter));
          box.appendChild(b);
        }
        return box;
      };
      if (lastEntry) {
        const ageDays = (Date.now() - Date.parse(lastEntry.session.fecha + "T12:00:00-03:00")) / 86400000;
        const povs = list(lastEntry.session.pov).length;
        strip.appendChild(tile(
          ageDays <= 7 ? "ESTA SEMANA · SESIÓN" : "ÚLTIMA SESIÓN DOCUMENTADA",
          lastEntry.game.nombre || lastEntry.game.titulo || "Juego de la Legión",
          dayLabel(lastEntry.session.fecha) + " · " + list(lastEntry.session.participantes).length + " participantes" + (povs ? " · " + povs + " POV" : ""),
          12, "VER LA SESIÓN →"
        ));
      }
      const noTz = (label) => String(label || "").replace(/\s*\(hora local\)/i, "");
      const channels = Object.values(activityData.channels || {});
      const slots = window.LMSchedule ? channels.map((channel) => {
        const slot = window.LMSchedule.next(channel);
        return slot && slot.date ? { name: channel.display_name || channel.login, slot } : null;
      }).filter(Boolean).sort((a, b) => a.slot.date - b.slot.date).slice(0, 3) : [];
      strip.appendChild(tile(
        "PRÓXIMOS DIRECTOS",
        slots.length ? slots[0].name + " · " + noTz(slots[0].slot.label) : "Sin horarios publicados",
        slots.length > 1 ? "Después: " + slots.slice(1).map((item) => item.name + " · " + noTz(item.slot.label)).join(" · ") + " · hora local" : "Los horarios son los publicados por cada canal en Twitch.",
        2, "VER LA SEMANA DE LA LEGIÓN →"
      ));
      slot.insertAdjacentElement("afterend", strip);
    })();

    const colorMap = colorData.creators || {};
    const rail = $("#lm-roster-rail", editorial);
    const metricOf = (id, suffix) => {
      const creator = (metricData.creators || {})[id] || {};
      const found = list(creator.metrics).find((m) => String(m.metric_id || "").endsWith(":" + suffix));
      return found && typeof found.value === "number" ? found.value : null;
    };
    const fmt = (value, digits) => value === null ? "—" : value.toLocaleString("es-AR", { maximumFractionDigits: digits });
    const badgesOf = (hero) => {
      const out = [];
      const account = list(hero.accounts).find((item) => item.account_type === "creator_channel") || list(hero.accounts)[0] || {};
      const login = String(account.login || hero.twitch || "").split("/").pop().toLowerCase();
      const channel = Object.values(activityData.channels || {}).find((c) => String(c.login || "").toLowerCase() === login);
      if (channel && channel.broadcaster_type === "partner") out.push("TWITCH PARTNER");
      else if (channel && channel.broadcaster_type === "affiliate") out.push("TWITCH AFILIADO");
      const record = ((recordsData.channels || {})[hero.id] || {});
      const titles = list(record.collaborations).map((c) => String(c.title || ""));
      if (["moriartys", "rod3r1k", "lady-moriarty", "akuma"].includes(hero.id)) {
        if (titles.some((t) => /lurkit/i.test(t))) out.push("LURKIT");
        if (titles.some((t) => /keymailer/i.test(t))) out.push("KEYMAILER");
      }
      return out;
    };
    const cards = heroes.map((hero) => {
      const identity = hero.identity_scope === "shared_project" ? "PROYECTO COMPARTIDO" : "EXPEDIENTE INDIVIDUAL";
      const platforms = list(hero.platforms).map((platform) => platform.toUpperCase()).join(" · ") || "PLATAFORMA NO REGISTRADA";
      const account = list(hero.accounts).find((item) => item.account_type === "creator_channel") || list(hero.accounts)[0] || {};
      const platform = String(account.platform || list(hero.platforms)[0] || "").toLowerCase();
      const color = colorMap[hero.id] || {};
      const slug = hero.slug || hero.id;
      const name = esc(hero.display_name || hero.name);
      const badges = badgesOf(hero).map((label) => '<span class="lm-roster-badge">' + label + '</span>').join("");
      const metricSlots = platform === "youtube"
        ? [
            { label: "SUSCRIPTORES", value: metricOf(hero.id, "subscribers"), digits: 0 },
            { label: "VISTAS", value: metricOf(hero.id, "total_views"), digits: 0 }
          ]
        : platform === "twitch"
          ? [
              { label: "SEGUIDORES", value: metricOf(hero.id, "followers_total"), digits: 0 },
              { label: "PROM. MUEST.", value: metricOf(hero.id, "average_viewers_sampled"), digits: 1 }
            ]
          : [];
      const metricMarkup = metricSlots.map((metric) =>
        '<span><small>' + metric.label + '</small><b>' + fmt(metric.value, metric.digits) + '</b></span>'
      ).join("");
      return '<a class="lm-roster-card" data-creator-id="' + esc(hero.id) + '" href="#roster/' + encodeURIComponent(slug) +
        '" style="--creator-color:' + esc(color.color || "#6bd4e8") +
        '" aria-label="Abrir expediente de ' + name + '">' +
        '<span class="lm-roster-media"><span class="lm-roster-badges">' + badges + '</span>' + '<img src="' + esc(hero.portrait) + '" alt="Retrato oficial de ' + name +
        '" loading="lazy" decoding="async"></span><span class="lm-roster-card-copy"><strong>' + name +
        '</strong><small>' + identity + '</small><small>' + esc(platforms) + '</small>' +
        (metricMarkup ? '<span class="lm-roster-data">' + metricMarkup + '</span>' : '') + '</span></a>';
    });
    if (rail) rail.innerHTML = cards.join("");

    const names = Object.fromEntries(heroes.map((hero) => [hero.id, hero.display_name || hero.name]));
    const latestEntries = sessions
      .filter((entry) => entry.session.bit && entry.game.id !== "barfender")
      .sort((a, b) => String(b.session.fecha || "").localeCompare(String(a.session.fecha || "")))
      .slice(0, 3);
    const logHost = $("#lm-session-log", editorial);
    logHost.innerHTML = latestEntries.map(({ game, session }) => {
      const participants = list(session.participantes).map((id) => names[id]).filter(Boolean);
      const povs = list(session.pov);
      const firstPov = povs.find((entry) => entry && entry.url);
      const participantText = participants.length ? participants.join(" · ") : "Participantes no consignados";
      const action = firstPov
        ? '<a class="lm-log-action" href="' + esc(firstPov.url) + '" target="_blank" rel="noopener noreferrer">ABRIR POV ↗</a>'
        : '<a class="lm-log-action" href="#colaboraciones" data-open-chapter="12">VER EXPEDIENTE</a>';
      return '<article class="lm-log-card"><span class="lm-log-code">' + esc(session.bit) + ' · ' +
        esc(dateLabel(session.fecha)) + '</span><h4>' + esc(game.nombre) + '</h4><p>' +
        esc(participantText) + '</p><footer><span>' + povs.length + ' POV registrado(s)</span>' +
        action + '</footer></article>';
    }).join("") || '<p>No hay sesiones publicables en la captura actual.</p>';
  }).catch(() => {
    $('[data-indicator-updated]', editorial).textContent = "Los registros automáticos no están disponibles ahora; no se muestran cifras estimadas.";
    ["profiles","sessions","games","pov"].forEach((key) => {
      const node = $('[data-indicator="' + key + '"]', editorial);
      if (node) node.textContent = "—";
    });
    if ($("#lm-roster-rail", editorial)) $("#lm-roster-rail", editorial).textContent = "No se pudo cargar el registro de identidades.";
    $("#lm-session-log", editorial).textContent = "No se pudo consultar la Bitácora en este momento.";
  });
})();
(function chapterBanners() {
  "use strict";
  // Cada capítulo principal abre con un recorte propio de la ilustración compartida.
  var banners = [
    { id: 1, kicker: "CAPÍTULO 01 · IDENTIDAD", title: "QUIÉNES SOMOS", text: "Origen, valores y la forma de convivir que elegimos.", pos: "50% 62%", img: "image_20261107_184546.jpg" },
    { id: 2, kicker: "CAPÍTULO 02 · IDENTIDAD", title: "ROSTER", text: "Integrantes iguales, con su semana y su expediente.", pos: "50% 30%", r: 1.9, img: "image_20261106_124855.jpg" },
    { id: 3, kicker: "CAPÍTULO 03 · IDENTIDAD", title: "ESTADÍSTICAS", text: "Cada cifra con su fuente y su fecha.", pos: "50% 40%", img: "Demi%26Rod.jpg" },
    { id: 12, kicker: "CAPÍTULO 04 · IDENTIDAD", title: "JUEGOS Y EXPERIENCIAS", text: "Sesiones, participantes y el punto de vista de cada canal.", pos: "50% 22%", img: "image_20261112_151833-volver-a-ropa-humana-con-guios-geek-8090-para-todo-ahora-con-estos-mismos-pers.jpg" },
    { id: 10, kicker: "CAPÍTULO 05 · EN ACCIÓN", title: "EN VIVO", text: "Quién transmite ahora y qué sigue.", pos: "50% 30%", r: 2, img: "stream4.jpg" },
    { id: 9, kicker: "CAPÍTULO 06 · EN ACCIÓN", title: "COMUNIDAD Y ALIANZAS", text: "Cómo participar y con quién nos conectamos.", pos: "50% 30%", img: "image_20261107_184951-si-que-tenga-referencias-y-el-titutlo-del-juego-ba.jpg" },
    { id: 6, kicker: "CAPÍTULO 07 · FUTURO Y COMUNIDAD", title: "SÚMATE", text: "Cómo es el proceso de incorporación.", pos: "50% 55%", img: "BarFenderLos4.jpg" }
  ];
  function install() {
    var homeTitle = document.getElementById("home-title");
    if (homeTitle) homeTitle.innerHTML = "DIFERENTES MUNDOS.<br><span>UNA MISMA LEGIÓN.</span>";
    var homeLead = document.querySelector("#chapter-0 .executive-hero-copy .executive-lead");
    if (homeLead) homeLead.textContent = "Creadores que juegan, charlan y se cruzan de universo en universo. Elegí uno y entrá.";
    banners.forEach(function (item) {
      var panel = document.getElementById("chapter-" + item.id);
      if (!panel || panel.querySelector(":scope > .lm-chapter-banner")) return;
      var header = document.createElement("header");
      header.className = "lm-chapter-banner";
      header.style.setProperty("--lm-banner-pos", item.pos);
      header.style.setProperty("--lm-banner-r", item.r || 1.778);
      if (item.img) header.style.setProperty("--lm-banner-img", 'url("' + item.img + '")');
      var kicker = document.createElement("span");
      kicker.className = "lm-chapter-kicker";
      kicker.textContent = item.kicker;
      var title = document.createElement("strong");
      title.className = "lm-chapter-title";
      title.textContent = item.title;
      var text = document.createElement("p");
      text.textContent = item.text;
      header.appendChild(kicker);
      header.appendChild(title);
      header.appendChild(text);
      panel.insertBefore(header, panel.firstChild);
    });
  }
  document.addEventListener("click", function (event) {
    var btn = event.target.closest && event.target.closest("[data-hero-open]");
    if (!btn) return;
    var slug = btn.getAttribute("data-hero-open");
    var tries = 0;
    (function open() {
      if (typeof window.openHeroFromRoute === "function" && window.openHeroFromRoute(slug, true)) return;
      if (tries === 0 && typeof window.switchChapter === "function") window.switchChapter(2);
      if (++tries < 25) setTimeout(open, 150);
    })();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install);
  else install();
})();

// Accesibilidad: los enlaces con el mismo texto y distinto destino ("Abrir POV", "Ficha oficial")
// reciben una etiqueta con el nombre del juego o creador más cercano.
(function () {
  let timer = 0;
  function label() {
    const groups = new Map();
    document.querySelectorAll('a[href]:not([aria-label])').forEach(function (a) {
      const text = (a.textContent || '').replace(/\s+/g, ' ').trim();
      if (!text || text.length > 40) return;
      const key = text.toLowerCase();
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(a);
    });
    groups.forEach(function (links, key) {
      if (new Set(links.map(function (a) { return a.getAttribute('href'); })).size < 2) return;
      links.forEach(function (a) {
        const box = a.closest('article,li,section,[class*="card"]');
        const head = box && box.querySelector('h2,h3,h4,strong,b');
        const ctx = head && head !== a && !a.contains(head) ? head.textContent.replace(/\s+/g, ' ').trim() : '';
        if (ctx && ctx.toLowerCase() !== key && ctx.length < 70) a.setAttribute('aria-label', a.textContent.replace(/\s+/g, ' ').trim() + ' — ' + ctx);
      });
    });
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(label, 400); }
  if (window.MutationObserver) new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule); else schedule();
})();
