/* Tema unificado de Legión Multiversal (negro, texto claro, acento #A78BFA).
   Se inyecta en el <head> antes del primer render para evitar el salto de estilos. */
(function(){"use strict";if(document.getElementById("lm-site-theme"))return;var s=document.createElement("style");s.id="lm-site-theme";s.textContent=`/* Tema unificado de Legión Multiversal: negro, texto claro, acento #A78BFA.
   Se carga al final del <head> y reemplaza la estética de cómic por la del media kit. */
@font-face{font-family:"Archivo";font-weight:400;font-display:swap;src:url(./fonts/archivo-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-weight:700;font-display:swap;src:url(./fonts/archivo-latin-700-normal.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-weight:800;font-display:swap;src:url(./fonts/archivo-latin-800-normal.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-weight:900;font-display:swap;src:url(./fonts/archivo-latin-900-normal.woff2) format("woff2")}
@font-face{font-family:"Bangers";font-weight:400;font-display:swap;src:url(./fonts/bangers-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Space Mono";font-weight:400;font-display:swap;src:url(./fonts/space-mono-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Space Mono";font-weight:700;font-display:swap;src:url(./fonts/space-mono-latin-700-normal.woff2) format("woff2")}
:root{
  --lm-accent:#A78BFA;--lm-bg:#0B0B1A;--lm-panel:#17172E;--lm-panel-2:#10131a;--lm-ink:#F5F2E8;--lm-muted:#B9B8CF;--lm-rule:#2D2D52;
  --bg-color:#050506;--panel-bg:#0b0d11;--card-bg:#0b0d11;--text-color:#f4f5f8;--border-color:#22262e;
  --yellow-accent:#A78BFA;--blue-accent:#A78BFA;--red-accent:#d05a5a;
  --lm-night:#0B0B1A;--lm-panel-raised:#1E1E3A;--lm-ice:#F5F2E8;--lm-cyan:#A78BFA;--lm-violet:#A78BFA;--lm-magenta:#A78BFA;--lm-muted:#B9B8CF;--lm-line:#2D2D52;
  --ui-surface-border:#22262e;--ui-surface-shadow:none;--ui-focus-ring:#A78BFA;--ui-muted-text:#9aa3b2;
  --lm-display:"Archivo",system-ui,sans-serif;--lm-mono:"Space Mono",ui-monospace,monospace;
}
html body{background:#0B0B1A!important;background-image:none!important;color:#f4f5f8;font-family:var(--lm-display)}
html body::before,html body::after{display:none!important}
/* tipografía */
body h1,body h2,body h3,body h4,body .comic-title,body .chapter-tag,body .hero-card-info h3,body .premium-panel h3,body .premium-panel h4,
body .chapter-main-title,body .section-heading h3,body .lm-act-banner h3,body .lm-indicator strong,body .lm-subheading h4,body .lm-act-link strong{
  font-family:var(--lm-display)!important;font-weight:900!important;text-transform:uppercase;letter-spacing:-.015em!important;text-shadow:none!important}
body p,body li,body label,body input,body textarea,body select,body small,body td,body th{font-family:var(--lm-display)}
body .chapter-eyebrow,body .section-kicker,body .premium-kicker,body .stats-methodology summary,body .chapter-cover-meta,body .origin-kicker,
body .origin-section-heading>span,body .lm-act-kicker,body .lm-act-link span,body .nav-act-label,body .badge-comic,body .hero-click-hint{
  font-family:var(--lm-mono)!important;letter-spacing:.14em!important;text-transform:uppercase;color:var(--lm-accent)!important}
/* encabezado y navegación */
html body header{position:relative;z-index:60;background:rgba(11,11,26,.94)!important;backdrop-filter:blur(8px);border-bottom:1px solid var(--lm-rule)!important;box-shadow:none!important}
body header .logo-container h1{font-size:clamp(1rem,1.6vw,1.25rem)!important;color:var(--lm-ink)!important;letter-spacing:.08em!important;-webkit-text-stroke:0!important}
body header .logo-container p{font-family:var(--lm-mono);font-size:.62rem;letter-spacing:.16em;color:var(--lm-muted)!important}
body .nav-btn,body .primary-navigation a.nav-btn{font-family:var(--lm-mono)!important;font-weight:700!important;font-size:.74rem!important;letter-spacing:.1em!important;text-transform:uppercase;color:var(--lm-muted)!important;background:transparent!important;border:0!important;border-bottom:2px solid transparent!important;border-radius:0!important;box-shadow:none!important;text-shadow:none!important;transform:none!important}
body .nav-btn:hover,body .nav-btn:focus-visible,body .nav-btn.active{color:var(--lm-ink)!important;border-bottom-color:var(--lm-accent)!important;background:transparent!important}
body .nav-btn-live{color:var(--lm-ink)!important}
body .sound-toggle,body #mission-progress-trigger{font-family:var(--lm-mono)!important;border-radius:0!important;border:1px solid var(--lm-rule)!important;background:transparent!important;color:var(--lm-muted)!important;box-shadow:none!important}
/* paneles y capítulos */
body .chapter-panel{background:transparent!important;border:0!important;box-shadow:none!important}
body .premium-panel,body .lm-act,body .lm-act-link,body .lm-indicator-strip,body .executive-hero-card,body .executive-proof-strip>*,body .live-status-card,body .stat-card,body .chapter-card{
  background:var(--lm-panel)!important;border:1px solid var(--lm-rule)!important;border-radius:0!important;box-shadow:none!important}
body .lm-act-link{border-top:2px solid var(--lm-accent)!important}
body .lm-act-link:hover{border-color:var(--lm-accent)!important;transform:none}
body .lm-act-banner:before,body .lm-act-banner:after{opacity:.35}
body .lm-act-banner h3{font-size:clamp(2rem,5vw,3.4rem)!important;color:var(--lm-ink)!important}
body .lm-act-banner h3,body .lm-act-kicker{color:var(--lm-ink)}
body .lm-act-two .lm-act-banner h3,body .lm-act-three .lm-act-banner h3{color:var(--lm-ink)!important}
body .lm-indicator strong{font-size:clamp(2rem,4vw,3rem)!important}
/* hero */
body #chapter-0 .executive-hero h2,body #chapter-0 .hero-title,body #chapter-0 h2.comic-title{font-size:clamp(2.5rem,6.5vw,5rem)!important;line-height:.98!important;color:var(--lm-ink)!important}
body #chapter-0 .executive-hero h2 span,body #chapter-0 .hero-title span,body #chapter-0 h2.comic-title span{color:var(--lm-accent)!important}
/* botones */
body .chapter-cta,body .comic-submit-btn,body .executive-cta,body .btn,body button.cta,body a.cta{font-family:var(--lm-mono)!important;font-weight:700!important;font-size:.78rem!important;letter-spacing:.1em!important;text-transform:uppercase;border-radius:0!important;box-shadow:none!important;text-shadow:none!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;color:#050506!important}
body .chapter-cta.secondary,body .executive-cta.secondary,body .btn-secondary{background:transparent!important;color:var(--lm-ink)!important;border-color:#3a404b!important}
/* tarjetas del roster en la home y estadísticas */
body .lm-roster-card{border-radius:0!important;background:var(--lm-panel)!important}
/* enlaces y foco */
body a:focus-visible,body button:focus-visible{outline:2px solid var(--lm-accent);outline-offset:2px}
body ::selection{background:var(--lm-accent);color:#050506}
@media(prefers-reduced-motion:reduce){body *{transition-duration:.01ms!important;animation-duration:.01ms!important}}
/* navegación principal: siempre visible, sin recortes */
body header{display:block!important;padding:10px max(18px,calc((100% - 1180px)/2))!important}
body header .primary-navigation{height:auto!important;min-height:0!important;overflow:visible!important;flex:none!important;margin-top:8px}
body header .primary-navigation .nav-act{overflow:visible!important;border-left:1px solid var(--lm-rule)!important;padding-left:14px}
/* Reserva de altura del menú (CLS): home-editorial.js reagrupa el menú en tres actos cuando se ejecutan los scripts defer, y el menú agrupado mide más que el plano (hasta +79 px en móvil), lo que empujaba todo el contenido hacia abajo. Hasta que existan los .nav-act se reserva la altura final según el ancho (medida del menú agrupado). Este CSS solo existe cuando hay JavaScript (lo inyecta este script), igual que el reagrupado. */
body header .primary-navigation:not(:has(.nav-act)){min-height:124px!important}
@media(min-width:391px){body header .primary-navigation:not(:has(.nav-act)){min-height:90px!important}}
@media(min-width:481px){body header .primary-navigation:not(:has(.nav-act)){min-height:87px!important}}
@media(min-width:654px){body header .primary-navigation:not(:has(.nav-act)){min-height:56px!important}}
@media(min-width:901px){body header .primary-navigation:not(:has(.nav-act)){min-height:78px!important}}
@media(min-width:1101px){body header .primary-navigation:not(:has(.nav-act)){min-height:88px!important}}
@media(min-width:1180px){body header .primary-navigation:not(:has(.nav-act)){min-height:0!important}}
body header .primary-navigation .nav-act:first-child{border-left:0!important;padding-left:0}
body header .nav-act-label{font-size:.62rem!important}
body header .nav-act.is-active-act .nav-act-label{color:var(--lm-ink)!important}
body header .header-top{display:flex;align-items:center;justify-content:space-between;gap:16px}
/* botones del hero y franjas */
body .executive-button,body #chapter-0 .executive-hero-actions a{border-radius:0!important;box-shadow:none!important;text-shadow:none!important;font-family:var(--lm-mono)!important;font-weight:700!important;letter-spacing:.1em!important;text-transform:uppercase;background:transparent!important;border:1px solid #3a404b!important;color:var(--lm-ink)!important}
body .executive-button:first-child,body #chapter-0 .executive-hero-actions a:first-child{background:var(--lm-accent)!important;border-color:var(--lm-accent)!important;color:#050506!important}
body .home-live-strip,body .home-live-strip *{border-radius:0}
body .home-live-strip{background:var(--lm-panel)!important;border:1px solid var(--lm-rule)!important;border-left:3px solid var(--lm-accent)!important;box-shadow:none!important}
body .home-live-strip a{color:var(--lm-ink)!important}
body .home-live-strip .nav-btn,body .home-live-strip .live-central-link{border:1px solid var(--lm-accent)!important;color:var(--lm-ink)!important;padding:10px 14px!important}
body #chapter-0 .proof-card strong,body #chapter-0 [class*=proof] strong{color:var(--lm-ink)!important;font-family:var(--lm-display)!important}
body .lm-act-banner{background:var(--lm-panel)!important}
body .lm-act-banner:before{opacity:.18!important}
body .lm-act-banner:after{background:linear-gradient(90deg,#050506,rgba(11,11,26,.6))!important}
body .lm-act-one,body .lm-act-two,body .lm-act-three{border-color:var(--lm-rule)!important}
body #chapter-0 .executive-proof article,body #chapter-0 [class*="proof"] article{background:var(--lm-panel)!important;border:1px solid var(--lm-rule)!important;border-top:2px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important}
body #chapter-0 [class*="proof"] article strong{color:var(--lm-ink)!important;font-family:var(--lm-display)!important;font-weight:900!important}
body #chapter-0 [class*="proof"] article span{color:var(--lm-muted)!important}
body #chapter-0 .executive-hero{background:#0B0B1A!important;border:1px solid var(--lm-rule)!important;border-radius:0!important;box-shadow:none!important}
body .executive-hero-copy{background:rgba(11,11,26,.72)!important;border:1px solid var(--lm-rule)!important;box-shadow:none!important;border-radius:0!important}
body .executive-hero-copy .executive-kicker,body .executive-hero-copy [class*="kicker"]{font-family:var(--lm-mono)!important;color:var(--lm-accent)!important}
body .executive-tags span,body [class*="executive-tag"]{border:1px solid var(--lm-rule)!important;background:transparent!important;color:var(--lm-muted)!important;border-radius:0!important;font-family:var(--lm-mono)!important}
/* capítulos: tipografía, color y fondos unificados */
body .chapter-panel :is(h1,h2,h3,h4,h5,h6,[class*="title"],[class*="heading"],[class*="cover"] strong,[class*="stamp"],.chapter-tag){font-family:var(--lm-display)!important;text-shadow:none!important}
body .chapter-panel :is(h2,h3,h4){color:var(--lm-ink)!important}
body .chapter-panel :is(h2,h3) span,body .chapter-panel :is(h2,h3) em{color:var(--lm-accent)!important}
body .chapter-panel *{text-shadow:none!important}
body .chapter-panel :is([class*="cover"],[class*="hero"],[class*="intro"]){background-image:none!important}
body .chapter-panel :is([class*="cover"]),body .chapter-panel [class*="-hero"]{background-color:#0B0B1A!important;border-radius:0!important}
body .chapter-panel :is(section,article,aside,details,fieldset)[class]{border-radius:0}
body .chapter-tag{background:transparent!important;color:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;transform:none!important;box-shadow:none!important;font-family:var(--lm-mono)!important;font-weight:700!important;letter-spacing:.14em!important}
body .chapter-panel :is(.section-kicker,.chapter-eyebrow,[class*="kicker"],[class*="eyebrow"]){color:var(--lm-accent)!important}
body .chapter-panel :is(a.chapter-cta,.cta-link){color:#050506!important}
body .chapter-panel table{border-radius:0}
body .chapter-panel :is(th){font-family:var(--lm-mono)!important;color:var(--lm-accent)!important;letter-spacing:.1em;text-transform:uppercase;font-size:.7rem}
body .chapter-panel :is(select,input,textarea){border-radius:0!important;background:var(--lm-panel)!important;color:var(--lm-ink)!important;border:1px solid var(--lm-rule)!important}
/* roster: tarjetas oscuras, retrato en gris que se colorea al pasar */
body .comic-roster-card,body .roster-selector-tile{background:var(--lm-panel)!important;color:var(--lm-ink)!important;border:1px solid var(--lm-rule)!important;border-top:3px solid var(--creator-color,var(--lm-accent))!important;border-radius:0!important;box-shadow:none!important;transform:none!important}
body .comic-roster-card:hover,body .comic-roster-card:focus-visible{border-color:var(--creator-color,var(--lm-accent))!important}
body .comic-roster-photo img{filter:grayscale(1) brightness(.88)!important;transition:filter .3s}
body .comic-roster-card:hover .comic-roster-photo img,body .comic-roster-card:focus-visible .comic-roster-photo img{filter:none!important}
body .comic-roster-card-data,body .comic-roster-card-data *{color:var(--lm-ink)}
body .comic-roster-card-data :is(small,.comic-roster-last-live,.roster-v3-next,.comic-roster-card-tagline){color:var(--lm-muted)!important}
body .comic-roster-badges b,body .comic-roster-badges>*{background:transparent!important;color:var(--lm-ink)!important;border:1px solid var(--lm-rule)!important;border-radius:0!important;box-shadow:none!important;font-family:var(--lm-mono)!important;font-size:.64rem!important;letter-spacing:.06em;text-transform:uppercase;font-weight:700!important}
body .comic-roster-photo-copy :is(small,strong,em){color:var(--lm-ink)!important;font-family:var(--lm-display)!important;text-shadow:none!important}
body .comic-roster-photo-copy small:first-child{color:var(--lm-accent)!important;font-family:var(--lm-mono)!important}
body .roster-v3-metric,body .roster-v3-metric *{background:transparent!important;color:var(--lm-ink)!important}
body .roster-v3-metric{border-left:2px solid var(--creator-color,var(--lm-accent))!important;border-radius:0!important}
body .comic-roster-card .comic-roster-view,body .comic-roster-card [class*="cta"],body .comic-roster-card .btn{background:var(--lm-accent)!important;color:#050506!important;border-radius:0!important;border:0!important}
body .comic-roster-games i{border-radius:0!important;border:1px solid var(--lm-rule)!important;background:transparent!important}
@media(prefers-reduced-motion:reduce){body .comic-roster-photo img{transition:none}}
/* portadas de capítulo, filtros y chips */
body .chapter-cover,body .collab-cover,body .origin-editorial-cover{background:#0B0B1A!important;background-image:none!important;border-bottom:1px solid var(--lm-rule)!important;box-shadow:none!important}
body .chapter-cover h2,body .chapter-cover-copy h2,body .collab-cover h2{color:var(--lm-ink)!important;font-size:clamp(2.2rem,6vw,4.4rem)!important;line-height:1!important}
body .chapter-cover-copy,body .collab-cover-copy{text-align:left!important;margin-left:0!important}
body :is(.roster-v3-filters,.roster-filters,.stats-filters,.collab-filters){background:var(--lm-panel)!important;border:1px solid var(--lm-rule)!important;border-radius:0!important}
body [class*="chip"],body [class*="pill"],body [class*="badge"]:not(.mk-badge){border-radius:0!important;font-family:var(--lm-mono)!important}
/* tarjetas del roster: datos sobre fondo oscuro. La portada conserva su composición para que los tres accesos entren en la primera pantalla. */
body .comic-roster-card-data{background:var(--lm-panel)!important}
body .comic-roster-card-data :is(span,b,i,em){background:transparent!important;box-shadow:none!important;border-radius:0!important;text-shadow:none!important}
body .comic-roster-card-data :is(.comic-roster-last-live,.roster-v3-next,.roster-v3-rhythm,.comic-roster-activity,.comic-roster-type){border:1px solid var(--lm-rule)!important;color:var(--lm-ink)!important;font-family:var(--lm-mono)!important;font-size:.66rem!important;letter-spacing:.04em}
body .roster-v3-metrics{background:transparent!important;border:0!important}
body .roster-v3-metric :is(b,strong,span,em){color:var(--lm-ink)!important}
body .roster-v3-metric :is(small,.roster-v3-note,[class*="source"]){color:var(--lm-muted)!important}
@media(max-width:1100px){
body header{padding:8px 14px!important}
body header .primary-navigation{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;gap:18px!important;width:100%!important;max-width:100%!important;overflow-x:auto!important;overflow-y:hidden!important;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:thin;padding-bottom:0!important;margin-top:2px!important}
body header .primary-navigation .nav-act{display:block!important;flex:0 0 auto!important;width:auto!important;max-width:none!important;min-width:0!important;border-left:1px solid var(--lm-rule)!important;padding-left:14px!important;height:auto!important;min-height:0!important;margin:0!important;scroll-snap-align:start}
body header .primary-navigation .nav-act:first-child{border-left:0!important;padding-left:0!important}
body header .nav-act-items{display:flex!important;flex-wrap:nowrap!important;gap:2px 14px!important;height:auto!important;min-height:0!important}
body header .nav-btn{white-space:nowrap!important;height:auto!important;min-height:0!important;padding:4px 0!important}
body header .header-top{flex-wrap:wrap}
}
}
@media(max-width:480px){body #chapter-0 .executive-hero h2,body #chapter-0 h2.comic-title,body #chapter-0 .hero-title{font-size:2rem!important;overflow-wrap:anywhere}body .chapter-panel :is(h2,h3){overflow-wrap:anywhere}}
body .home-live-strip,body .home-live-strip>*{min-width:0;max-width:100%}
body .home-follow-link{width:auto!important;max-width:100%;white-space:normal!important;overflow-wrap:anywhere;font-size:.74rem!important}
body .home-live-strip :is(strong,span,small){overflow-wrap:anywhere}
body .chapter-tag{font-size:clamp(.68rem,3.4vw,1.05rem)!important;max-width:100%!important;white-space:normal!important;box-sizing:border-box!important;letter-spacing:.1em!important}
@media(max-width:480px){html body #chapter-0 .executive-hero-copy h2,html body #chapter-0 h2{font-size:clamp(1.5rem,7.6vw,2.1rem)!important;line-height:1!important;overflow-wrap:normal!important}}
/* carnet del roster: retrato, nombre y 2 datos */
body .roster-carnet{display:flex!important;flex-direction:column;padding:0!important;text-align:left}
body .roster-carnet .comic-roster-photo{position:relative;display:block;height:auto!important;min-height:0!important;aspect-ratio:4/5!important;overflow:hidden;padding:0!important;margin:0!important}
body .roster-carnet .comic-roster-photo img{position:absolute!important;inset:0;padding:0!important;border:0!important;display:block;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center 18%!important}
body .roster-carnet-badges{position:absolute;top:10px;left:10px;right:10px;display:flex;flex-direction:column;align-items:flex-start;gap:5px}
body .roster-carnet-badges b{font-family:var(--lm-mono);font-size:.62rem;letter-spacing:.08em;background:rgba(11,11,26,.88);border:1px solid var(--lm-accent);color:var(--lm-ink);padding:3px 7px;font-weight:700}
body .roster-carnet-badges b.roster-carnet-live{border-color:var(--lm-ink)}
body .roster-carnet-copy{display:block;padding:12px 14px 14px;border-top:3px solid var(--creator-color,var(--lm-accent))}
body .roster-carnet-copy strong{display:block;font-weight:900;text-transform:uppercase;letter-spacing:.02em;margin-bottom:8px;color:var(--lm-ink)}
body .roster-carnet-data{display:flex;gap:18px}
body .roster-carnet-data small{display:block;font-family:var(--lm-mono);font-size:.6rem;color:var(--lm-muted);letter-spacing:.08em}
body .roster-carnet-data b{font-size:1.15rem;color:var(--lm-ink)}
body #chapter-2 .comic-roster-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}
@media(max-width:1050px){body #chapter-2 .comic-roster-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:420px){body #chapter-2 .comic-roster-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}body .roster-carnet-data{gap:10px}body .roster-carnet-data b{font-size:1rem}}
/* estadisticas: fichas con color del creador y foto del canal */
body .stats-channel-card.stats-dossier-card{background:var(--lm-panel)!important;border:1px solid var(--lm-rule)!important;border-top:4px solid var(--creator-color,var(--lm-accent))!important;border-radius:0!important;box-shadow:none!important}
body .stats-dossier-card.is-live{border-color:var(--creator-color,var(--lm-accent))!important;box-shadow:0 0 0 1px var(--creator-color,var(--lm-accent))!important}
body .stats-dossier-avatar{width:76px!important;height:76px!important;border:3px solid var(--creator-color,var(--lm-accent))!important;background:#000!important}
body .stats-avatar-fallback{color:var(--creator-color,var(--lm-accent))!important;font-family:var(--lm-display,Archivo,sans-serif)!important;font-weight:900}
body .stats-dossier-identity h5{font-family:Archivo,sans-serif!important;font-weight:900;text-transform:uppercase;letter-spacing:.01em;font-size:1.05rem!important}
body .stats-dossier-identity a{color:var(--creator-color,var(--lm-accent))!important}
body .stats-channel-platform{background:transparent!important;color:var(--lm-ink)!important;border:1px solid var(--creator-color,var(--lm-accent))!important;border-radius:0!important;font-family:var(--lm-mono)}
body .stats-dossier-card dl>div{background:#0B0B1A!important;border-color:var(--lm-rule)!important;border-radius:0!important}
body .stats-dossier-card dd{font-family:Archivo,sans-serif!important;font-weight:900}
body .stats-dossier-card [data-stats-fill]{background:var(--creator-color,var(--lm-accent))!important}
body .stats-filter.is-active{background:var(--lm-accent)!important;color:#050506!important;border-color:var(--lm-accent)!important}
body .impact-kpi{background:var(--lm-panel)!important;border:1px solid var(--lm-rule)!important;border-top:3px solid var(--lm-accent)!important;border-radius:0!important}
body .impact-kpi strong{font-family:Archivo,sans-serif!important;font-weight:900;color:var(--lm-ink)!important}
body .impact-kpi-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px}
body .impact-kpi strong{font-size:clamp(1.6rem,3vw,2.3rem)!important;line-height:1.1}
body .stats-dossier-identity h5{overflow-wrap:anywhere!important;min-width:0;font-size:.95rem!important}
@media(max-width:900px){body .impact-kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
/* EN DIRECTO: el rótulo del capítulo no se pisa con la franja */
body #chapter-0 .chapter-tag{display:none!important}
body .chapter-panel:not(#chapter-0)>.chapter-tag{position:static!important;display:inline-block;margin:0 0 14px!important;left:auto!important;top:auto!important;right:auto!important;width:fit-content!important;align-self:flex-start}
body #chapter-0.executive-home{padding-top:clamp(16px,2.5vw,28px)!important}
body .home-live-copy{gap:8px!important;min-height:0!important}
body .home-live-copy strong{font-family:var(--lm-mono)!important;font-size:.72rem!important;letter-spacing:.14em;color:var(--lm-muted)!important;font-weight:700}
body #home-live-status{min-height:0!important;font-family:var(--lm-display)!important;font-weight:900;font-size:clamp(1rem,1.8vw,1.35rem);color:var(--lm-ink)!important;text-transform:uppercase;line-height:1.15}
body .home-live-copy small{font-size:.74rem!important;color:var(--lm-muted)!important}
/* franja EN DIRECTO compacta: una linea, chips inline */
body #chapter-0.executive-home{padding-top:12px!important}
body .home-live-strip{display:flex!important;flex-wrap:wrap;align-items:center!important;justify-content:space-between;gap:8px 16px!important;padding:10px 14px!important;margin:0 0 12px!important;min-height:0!important}
body .home-live-copy{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 14px!important;flex:1 1 320px;min-height:0!important}
body .home-live-copy strong{font-size:.62rem!important}
body #home-live-status{display:inline!important;font-size:clamp(.95rem,1.4vw,1.15rem)!important}
body .home-live-copy small{flex:1 0 100%;font-size:.62rem!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
body .lm-live-chips{display:flex!important;flex-wrap:nowrap!important;gap:8px;margin:0!important;overflow-x:auto}
body .lm-live-chip{padding:4px 8px!important;flex:0 0 auto}
body .lm-live-chip img{width:24px!important;height:24px!important}
body .home-live-strip .executive-button{padding:9px 14px!important;min-height:0!important;font-size:.72rem!important}
body #chapter-0 .executive-hero h2,body #chapter-0 h2.comic-title,body #chapter-0 .hero-title{font-size:clamp(2.2rem,4.6vw,3.7rem)!important}
@media(max-width:600px){body .home-live-copy{flex:0 0 auto!important}body .home-live-copy small{display:none}body .home-live-strip .executive-button{display:none!important}body #home-live-title,body .lm-live-chips{display:none!important}body .home-live-strip{margin-top:0!important}body #chapter-0 .executive-hero{padding-top:10px!important;padding-bottom:12px!important}body #chapter-0 .executive-hero-copy{gap:8px}body #chapter-0 .executive-proofline{display:flex!important;flex-wrap:wrap!important;gap:6px!important;margin:0!important}@media(max-width:600px){body #chapter-0 .executive-proofline{display:none!important}}body #chapter-0 .executive-proofline>*{font-size:.58rem!important;padding:4px 6px!important}body #chapter-0.executive-home>:first-child{margin-top:0!important}body #chapter-0.executive-home{padding-top:6px!important}body .home-live-strip{margin-bottom:8px!important}}
@media(min-width:1101px){body .primary-navigation{display:flex!important;flex-wrap:nowrap!important;gap:14px!important;justify-content:flex-start}body .primary-navigation .nav-act{flex:0 1 auto;min-width:0}body .primary-navigation .nav-act-items,body .primary-navigation .nav-act>div{flex-wrap:nowrap!important;gap:5px!important}body .primary-navigation .nav-btn{padding:8px 9px!important;font-size:.62rem!important;letter-spacing:.04em!important;white-space:nowrap}}
@media(min-width:901px) and (max-width:1100px){body header .primary-navigation{flex-wrap:wrap!important;overflow-x:visible!important;justify-content:center!important}}
body header .primary-navigation{scroll-snap-type:none!important}
@media(max-width:480px){body header .primary-navigation .nav-btn{padding:8px 9px!important;letter-spacing:.03em!important}body header .primary-navigation .nav-act-items{gap:5px!important}}
/* banners de los tres actos: recortes de la ilustracion de la sala retro */
body #chapter-0 .lm-act-banner{min-height:clamp(210px,27vw,300px)!important;border-radius:0!important}
body #chapter-0 .lm-act-banner:before{opacity:1!important;background-image:url(assets/banner-legion-1440.webp)!important;background-repeat:no-repeat!important;background-size:cover!important}
body #chapter-0 .lm-act-one .lm-act-banner:before{background-position:50% 0%!important}
body #chapter-0 .lm-act-two .lm-act-banner:before{background-image:url(image_20261106_125112.jpg)!important;background-position:50% 100%!important}
body #chapter-0 .lm-act-three .lm-act-banner:before{background-image:url(image_20261107_184728.jpg)!important;background-position:50% 55%!important}
/* Carga diferida (rendimiento móvil): los fondos de los actos II y III y del expediente BarFender no se piden hasta que el elemento se acerca a la pantalla. Solo con JavaScript e IntersectionObserver (clase lm-lazy-bg); al activarse (lm-bg-ready) rigen las reglas originales, sin cambio visual. */
html.lm-lazy-bg body #chapter-0 .lm-act-two .lm-act-banner:not(.lm-bg-ready):before,html.lm-lazy-bg body #chapter-0 .lm-act-three .lm-act-banner:not(.lm-bg-ready):before{background-image:none!important}
html.lm-lazy-bg .executive-case-art.executive-case-summary:not(.lm-bg-ready){background-image:linear-gradient(180deg,rgba(6,10,20,.2),rgba(6,10,20,.92))!important}
body #chapter-0 .lm-act-banner:after{background:linear-gradient(90deg,rgba(11,11,26,.9) 0%,rgba(11,11,26,.6) 40%,rgba(11,11,26,.05) 72%)!important}
body #chapter-0 .lm-act-banner svg{display:none!important}
body #chapter-0 .lm-act-banner h3{font-family:Archivo,sans-serif!important;font-weight:900;text-transform:uppercase;letter-spacing:-.01em;text-shadow:0 2px 14px rgba(0,0,0,.8)!important;color:var(--lm-ink)!important}
body #chapter-0 .lm-act-kicker{color:var(--lm-accent)!important}

body header .primary-navigation .nav-act-label{color:#c9d3e3!important;font-size:.72rem!important;letter-spacing:.12em!important;font-weight:700!important}
body header .primary-navigation .nav-btn{color:#f4f5f8!important;font-weight:700!important;letter-spacing:.04em!important;border-color:rgba(201,211,227,.45)!important}
body header .primary-navigation .nav-btn.active{background:#A78BFA!important;border-color:#A78BFA!important;color:#050506!important}
body header .primary-navigation .nav-btn-live{position:relative;z-index:0;max-width:100%!important;overflow:hidden!important;white-space:nowrap!important;background:rgba(255,42,42,.16)!important;border-color:#ff5a5a!important;color:#fff!important}
body header .primary-navigation .nav-btn-live.is-live{animation:none!important;background:#c62a2a!important;box-shadow:0 0 0 2px rgba(255,90,90,.45)!important}
body header .primary-navigation .nav-btn-live.is-live:before{display:none!important}
@media(min-width:1101px){body header .primary-navigation .nav-act{flex:0 0 auto!important;width:max-content!important;max-width:none!important}}
@media(min-width:901px){body header .primary-navigation .nav-act-items{flex-wrap:nowrap!important}}
@media(max-width:900px){body header .primary-navigation .nav-act-identity{flex:0 0 auto!important;width:min(100%,max-content)!important;max-width:calc(100vw - 46px)!important;box-sizing:border-box}body header .primary-navigation .nav-act-identity .nav-act-items{flex-wrap:wrap!important}}
body #chapter-0 .lm-act-kicker{color:#e6ecf7!important;text-shadow:0 1px 6px rgba(0,0,0,.9)!important;font-weight:700!important}
body #chapter-0 .lm-act-banner p{text-shadow:0 1px 8px rgba(0,0,0,.95)!important;color:#f4f5f8!important}
body .home-live-strip.lm-live-on{border:2px solid #ff4d4d!important;border-left:8px solid #ff4d4d!important;background:linear-gradient(90deg,rgba(255,60,60,.22),rgba(11,11,26,.96) 55%)!important;box-shadow:0 0 0 0 rgba(255,77,77,.5);animation:lmLivePulse 2.4s ease-out infinite}
body .home-live-strip.lm-live-on strong#home-live-title{font-size:clamp(1.1rem,2vw,1.5rem)!important;color:#fff!important;letter-spacing:.03em}
body .home-live-strip.lm-live-on .executive-button{background:#ff4d4d!important;border-color:#ff4d4d!important;color:#050506!important;font-weight:900!important}
@keyframes lmLivePulse{0%{box-shadow:0 0 0 0 rgba(255,77,77,.5)}70%{box-shadow:0 0 0 14px rgba(255,77,77,0)}100%{box-shadow:0 0 0 0 rgba(255,77,77,0)}}
@media(prefers-reduced-motion:reduce){body .home-live-strip.lm-live-on{animation:none}}
body .lm-chapter-banner{position:relative;z-index:0;display:flex;flex-direction:column;justify-content:center;gap:6px;min-height:clamp(230px,24vw,300px);margin:0 0 18px;padding:clamp(18px,3vw,34px) clamp(18px,4vw,44px);border-bottom:1px solid rgba(167,139,250,.45);overflow:hidden;background:#0B0B1A}
body .lm-chapter-banner:before{content:"";position:absolute;inset:0;z-index:-2;background:var(--lm-banner-img,url(assets/banner-legion-1440.webp)) no-repeat;background-size:cover;background-position:var(--lm-banner-pos,50% 30%)}
body .lm-chapter-banner:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(11,11,26,.9) 0%,rgba(11,11,26,.5) 30%,rgba(11,11,26,0) 58%),linear-gradient(90deg,rgba(11,11,26,.7) 0%,rgba(11,11,26,.3) 45%,rgba(11,11,26,0) 80%)}
body .lm-chapter-banner .lm-chapter-kicker{display:block!important;position:static!important;margin:0!important;padding:0!important;background:none!important;transform:none!important;font:700 .78rem "Space Mono",monospace!important;letter-spacing:.14em!important;color:#e6ecf7!important;text-shadow:0 1px 6px rgba(0,0,0,.9)}
body .lm-chapter-banner .lm-chapter-title{display:block!important;position:static!important;margin:0!important;padding:0!important;text-align:left!important;transform:none!important;font:900 clamp(1.7rem,4.4vw,3rem)/1 Archivo,sans-serif!important;text-transform:uppercase;letter-spacing:.01em!important;color:#fff!important;text-shadow:0 2px 12px rgba(0,0,0,.85)}
body .lm-chapter-banner .lm-chapter-title{text-shadow:0 2px 14px rgba(0,0,0,.95)!important}
body .lm-chapter-banner{align-items:flex-start!important;justify-content:flex-end!important;text-align:left!important}
body .lm-chapter-banner p{margin:0!important;max-width:52ch;color:#f4f5f8;font-size:clamp(.9rem,1.6vw,1.05rem);text-shadow:0 1px 8px rgba(0,0,0,.95)}
body .chapter-panel>.lm-chapter-banner~.chapter-tag{display:none!important}
.roster-week-section{margin-top:28px}
.roster-week-links{display:flex;flex-wrap:wrap;gap:16px;margin:0 0 12px}
.roster-week-links a{color:#A78BFA;font:700 .8rem "Space Mono",monospace;letter-spacing:.08em;text-decoration:none;border-bottom:1px solid currentColor}
body .stats-week-name{display:flex!important;align-items:center;gap:10px;border-left:4px solid var(--creator-color,#A78BFA)}
body .stats-week-name span{display:flex;flex-direction:column;gap:2px}
body .stats-week-name small{font-size:.68rem;color:#c9d3e3;font-weight:400}
body .stats-week-avatar{width:38px;height:38px;border-radius:50%;object-fit:cover;border:2px solid var(--creator-color,#A78BFA);flex:none}
body .stats-week-cell.is-declared{border-color:var(--creator-color,#A78BFA)!important;color:#fff!important;background:rgba(167,139,250,.14)!important}
@media(min-width:1101px) and (max-width:1319px){body header .primary-navigation .nav-btn{font-size:.72rem!important;padding:8px 9px!important;letter-spacing:.02em!important}body header .primary-navigation .nav-act-items{gap:6px!important}body header .primary-navigation{gap:14px!important}}
body #chapter-12 .collab-ficha>summary,body #chapter-12 .collab-arsenal-link,body #chapter-12 .arsenal-store-link,body #chapter-12 .collab-bit-id,body #chapter-12 .collab-game-cover>span,body #chapter-12 .collab-tablist [role="tab"][aria-selected="true"]{background:#A78BFA!important;border-color:#A78BFA!important;color:#050506!important;font-family:Archivo,sans-serif!important;font-weight:900!important}
body #chapter-12 .collab-registry-summary strong,body #chapter-12 .collab-catalog-summary strong,body #chapter-12 .collab-principles strong,body #chapter-12 [class*="summary"] strong{font-family:Archivo,sans-serif!important;font-weight:900!important;color:#fff!important}
body #chapter-12 .collab-cover-stamp,body #chapter-12 .collab-registry-stamp,body #chapter-12 .collab-timeline-title,body #chapter-12 .collab-panel-title,body #chapter-12 .collab-log-status,body #chapter-12 .collab-next-stamp,body #chapter-12 .campaign-edition,body #chapter-12 .collab-moment-time{color:#c9d3e3!important}
body #chapter-12 .collab-poster-pending{background:linear-gradient(135deg,#0d1118 0%,#161c28 55%,#0a0d13 100%)!important;position:relative}
body #chapter-12 .collab-poster-pending .collab-poster-fallback{position:absolute!important;top:34%;left:12px;right:12px;text-align:left;color:rgba(167,139,250,.55)!important;font:900 clamp(1.4rem,3.2vw,2.2rem)/1 Archivo,sans-serif!important;letter-spacing:.02em!important;z-index:0}
body #chapter-12 .collab-cover{display:grid!important;grid-template-columns:minmax(0,1.4fr) minmax(0,.7fr)!important;gap:clamp(20px,3vw,40px);align-items:center}
body #chapter-12 .collab-cover h2{font-size:clamp(2rem,4.6vw,3.4rem)!important}
body #chapter-12 .collab-cover-art{max-width:320px;justify-self:end;transform:none!important;padding:6px!important}
body #chapter-12 .collab-cover-art img{max-height:200px!important;object-fit:cover!important}
@media(max-width:900px){body #chapter-12 .collab-cover{grid-template-columns:minmax(0,1fr)!important}body #chapter-12 .collab-cover-art{justify-self:start;max-width:100%}}
body .lm-chapter-banner{display:flex!important;flex-direction:column!important;gap:6px!important}
body .lm-chapter-banner:after{opacity:1!important;top:0!important;right:0!important;bottom:0!important;left:0!important;width:auto!important;height:auto!important;transform:none!important}
body .lm-chapter-banner .lm-chapter-kicker{color:#c9d3e3!important;text-shadow:0 1px 8px rgba(0,0,0,.95)!important;line-height:1.2!important}
body .lm-chapter-banner .lm-chapter-title{line-height:1.02!important}
body #chapter-6.recruitment-chapter{max-width:none!important;margin-left:0!important;margin-right:0!important}
body .lm-week-strip{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:18px 0 0}
body .lm-week-strip article{display:flex;flex-direction:column;gap:6px;padding:16px 18px;background:#0b0c10;border:1px solid rgba(167,139,250,.4);border-left:3px solid #A78BFA;border-radius:6px}
body .lm-week-strip span{font:700 .72rem "Space Mono",monospace;letter-spacing:.14em;color:#c9d3e3}
body .lm-week-strip strong{font:900 clamp(1.05rem,2vw,1.4rem)/1.1 Archivo,sans-serif;color:#fff;text-transform:uppercase}
body .lm-week-strip p{margin:0;color:#c9d3e3;font-size:.92rem}
body .lm-week-strip button{align-self:flex-start;margin-top:4px;padding:8px 12px;background:#A78BFA;color:#050506;border:0;border-radius:4px;font:900 .74rem Archivo,sans-serif;letter-spacing:.06em;cursor:pointer}
@media(max-width:700px){body .lm-week-strip{grid-template-columns:minmax(0,1fr)}}
.hero-timeline-sessions-link{justify-self:start;margin-top:8px;padding:8px 12px;border:1px solid #A78BFA;background:#A78BFA;color:#080a0e;font-family:var(--lm-mono);font-size:.72rem;font-weight:700;letter-spacing:.06em;cursor:pointer;border-radius:0}.hero-timeline-sessions-link:hover{background:#fff}body .lm-week-strip{grid-column:1/-1!important;width:100%!important;max-width:none!important;box-sizing:border-box}
body #chapter-transition{background:#000!important}
body #chapter-transition::before{opacity:.06!important}
body #chapter-transition::after{font:900 clamp(1.6rem,5vw,3.6rem)/1.1 Archivo,sans-serif!important;color:#fff!important;text-shadow:none!important;letter-spacing:.02em!important;text-transform:uppercase;border-top:2px solid #A78BFA!important;border-bottom:2px solid #A78BFA!important}
body .impact-hero-mark{border:1px solid #A78BFA!important;box-shadow:none!important;border-radius:6px!important;background:transparent!important}
body .impact-hero-mark span{font:900 3.4rem/.9 Archivo,sans-serif!important;color:#fff!important}
body .impact-hero-mark small{color:#c9d3e3!important;font-family:"Space Mono",monospace!important}
body #chapter-3 .impact-hero-mark{display:none!important}
body .executive-credential-strip article{background:#0b0c10!important;border:1px solid rgba(167,139,250,.4)!important;border-top:2px solid #A78BFA!important;border-radius:6px!important;box-shadow:none!important}
body .executive-credential-strip strong{color:#fff!important;font:900 .95rem/1.2 Archivo,sans-serif!important;letter-spacing:.04em!important}
body .executive-credential-strip span{color:#c9d3e3!important;font-family:Archivo,sans-serif!important}
body #chapter-12 .collab-cover{grid-template-columns:minmax(0,1fr)!important}
body #chapter-12 .collab-cover-art,body #chapter-12 .collab-cover-stamp,body #chapter-12 .collab-principles{display:none!important}
body .chapter-pager-button,body .chapter-pager-index,body .roster-v3-toolbar,body .supplementary-return,body .collab-store-link,body .collab-bitacora-link,body .lp-q,body .lp-card,body .lp-status,body .lp-queue,body .lp-btn:not(.is-primary){background:#0b0c10!important;border-color:rgba(167,139,250,.4)!important;box-shadow:none!important}
body .collab-cover,body .collab-registry,body .alliance-credential,body .alliance-contact,body .alliance-stamp,body .stats-game-tag,body .stats-channel-card{border-color:rgba(167,139,250,.4)!important}
body .roster-v3-count{color:#c9d3e3!important}
body .lp-badge,body .lp-chip,body .lp-btn{background:#A78BFA!important;color:#080a0e!important;border-color:#A78BFA!important}
body .lp-card-tag{color:#c9d3e3!important}
body .epic-code-copy{border-color:#A78BFA!important;color:#fff!important}
body .alliance-stamp{color:#c9d3e3!important}

/* banners de capítulo estilo "Capítulo 04": foto grande, kicker amarillo con raya, titular Bangers */
body .lm-chapter-banner{min-height:clamp(300px,31vw,420px)!important;justify-content:center!important;border-bottom:3px solid #FFD700!important}
body .lm-chapter-banner:after{background:linear-gradient(90deg,rgba(11,11,26,.82) 0%,rgba(11,11,26,.55) 42%,rgba(11,11,26,.05) 80%)!important}
body .lm-chapter-banner .lm-chapter-kicker{color:#FFD700!important;font:700 .8rem "Barlow Condensed","Roboto Condensed",Archivo,sans-serif!important;letter-spacing:.16em!important;display:flex!important;align-items:center;gap:12px}
body .lm-chapter-banner .lm-chapter-kicker:before{content:"";width:48px;height:2px;background:#FFD700;flex:none}
body .chapter-panel .lm-chapter-banner .lm-chapter-title,body .lm-chapter-banner h2.lm-chapter-title{font:400 clamp(2.6rem,7vw,5.2rem)/.98 Bangers,"Roboto Condensed",Impact,sans-serif!important;letter-spacing:.01em!important;max-width:9.5ch;transform:skew(-4deg)!important;margin:4px 0 6px!important}
body .lm-chapter-banner p{max-width:46ch}
/* menú de navegación con color */
body header .nav-act-title,body header .primary-navigation [class*="act-label"]{color:#FFD700!important}
body header .primary-navigation .nav-act .nav-btn{font-family:"Roboto Condensed",Archivo,sans-serif!important;font-size:.82rem!important;letter-spacing:.05em!important;color:#f4f5f8!important;background:rgba(255,215,0,.07)!important;border:1px solid rgba(255,215,0,.35)!important;padding:6px 10px!important}
body header .primary-navigation .nav-act .nav-btn:hover,body header .primary-navigation .nav-act .nav-btn:focus-visible{background:#FFD700!important;color:#050506!important;border-color:#FFD700!important}
body header .primary-navigation .nav-act .nav-btn.active{background:#FFD700!important;color:#050506!important;border-color:#FFD700!important;box-shadow:0 0 14px rgba(255,215,0,.35)!important}
body header .primary-navigation .nav-act .nav-btn-live{background:rgba(208,90,90,.18)!important;border-color:#d05a5a!important}
body header .logo-container h1,body header h1{font-family:Bangers,"Roboto Condensed",sans-serif!important;font-weight:400!important;letter-spacing:.04em!important;color:#FFD700!important}
/* portada: titular de cómic, segunda mitad en amarillo, botón principal amarillo */
body #chapter-0 .executive-hero h2,body #chapter-0 h2.comic-title,body #chapter-0 .hero-title{font:400 clamp(2.3rem,5.2vw,4.4rem)/.95 Bangers,"Roboto Condensed",Impact,sans-serif!important;letter-spacing:.01em!important;text-transform:uppercase;transform:skew(-4deg)}
body #chapter-0 .executive-hero h2 :is(em,span,mark,strong),body #chapter-0 .hero-title :is(em,span,mark,strong){color:#FFD700!important}
body #chapter-0 .executive-hero-copy .executive-kicker,body #chapter-0 .executive-hero-copy [class*="kicker"]{color:#FFD700!important}
body #chapter-0 .executive-hero-actions a:first-child{background:#FFD700!important;border-color:#FFD700!important;color:#050506!important}
/* portada a pantalla completa: foto del grupo a sangre y texto encima */
body #chapter-0 .executive-hero{position:relative;overflow:hidden;min-height:0!important;display:flex!important;align-items:center;background:#0B0B1A!important;border:0!important}
body #chapter-0 .executive-hero-art.executive-hero-banner{opacity:1!important;z-index:0!important}
body #chapter-0 .executive-hero-art.executive-hero-banner img{filter:none!important;object-position:center 30%!important}
body #chapter-0 .executive-hero:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(11,11,26,.88) 0%,rgba(11,11,26,.6) 38%,rgba(11,11,26,.05) 72%),linear-gradient(0deg,rgba(11,11,26,.7) 0%,rgba(11,11,26,0) 35%)}
body #chapter-0 .executive-hero-copy{position:relative;z-index:2;background:transparent!important;border:0!important;box-shadow:none!important;max-width:min(620px,92%)!important;padding:clamp(14px,2.4vw,32px) clamp(16px,4vw,56px)!important}
body #chapter-0 .executive-hero-index{z-index:2}
/* una ficha por juego: un capítulo por noche */
body .collab-chapter{border-top:1px solid rgba(255,215,0,.35);margin-top:14px;padding-top:12px}
body .collab-chapter:first-of-type{border-top:0;margin-top:0;padding-top:0}
body .collab-chapter-title{color:#FFD700!important;font:400 1.5rem/1 Bangers,"Roboto Condensed",sans-serif!important;letter-spacing:.04em;margin:0 0 8px!important}
/* redes del perfil: dos filas de dos */
body .hero-profile-socials .social-links{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
body .hero-profile-socials .social-links .soc{width:auto!important;min-width:0;padding:6px 8px!important;font-size:.72rem!important;gap:6px}
/* portadas completas: la imagen entera arriba y el título abajo, sin recortar */
body #chapter-12 .collab-poster{aspect-ratio:4/3!important;background:#080e18!important}
body #chapter-12 .collab-poster img{inset:0 0 auto 0!important;height:68%!important;object-fit:contain!important;object-position:center!important;background:#05080d}
body #chapter-12 .collab-poster:after{background:linear-gradient(180deg,rgba(4,8,15,.35) 0,rgba(4,8,15,0) 18%,rgba(4,8,15,0) 62%,rgba(4,8,15,.96) 100%)!important}
/* marca más visible: emblema y nombre grandes */
body header .logo-container{gap:16px!important}
body header .logo-container .header-brand-emblem{width:88px!important;height:88px!important;max-width:none!important;flex:none}
body header .logo-container h1{font-size:clamp(2rem,3.6vw,3rem)!important;line-height:.95!important;letter-spacing:.03em!important}
body header .logo-container p{font-size:.72rem!important;color:#c9d3e3!important}
@media(max-width:640px){body header .logo-container .header-brand-emblem{width:52px!important;height:52px!important}body header .logo-container h1{font-size:1.5rem!important}body header .logo-container p{font-size:.58rem!important}}
body #chapter-2 .lm-chapter-banner{min-height:clamp(380px,40vw,520px)!important}
/* Alianzas: tablas y cifras grandes */
body .alliance-table-wrap{overflow-x:auto;margin:14px 0}
body .alliance-table{width:100%;border-collapse:collapse;background:rgba(12,16,24,.9);border:1px solid rgba(255,215,0,.25)}
body .alliance-table th,body .alliance-table td{padding:14px 16px;text-align:left;vertical-align:middle;border-bottom:1px solid rgba(167,139,250,.25);font-size:.95rem;line-height:1.4}
body .alliance-table thead th{color:#FFD700;font:700 .75rem "Roboto Condensed",Archivo,sans-serif;letter-spacing:.14em;text-transform:uppercase;background:rgba(255,215,0,.06)}
body .alliance-table tbody th{font:400 1.6rem/1 Bangers,"Roboto Condensed",sans-serif;color:#FFD700;letter-spacing:.04em;white-space:nowrap}
body .alliance-table td strong{color:#fff}
body .alliance-table .chapter-cta{white-space:nowrap}
body .alliance-figures{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:14px 0}
body .alliance-figures article{padding:18px 16px;background:rgba(12,16,24,.9);border:1px solid rgba(255,215,0,.3);border-top:3px solid #FFD700}
body .alliance-figures strong{display:block;font:400 clamp(2.4rem,5vw,3.6rem)/1 Bangers,"Roboto Condensed",sans-serif;color:#FFD700;letter-spacing:.02em}
body .alliance-figures span{display:block;margin-top:6px;font:700 .8rem "Roboto Condensed",Archivo,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#fff}
body .alliance-figures small{display:block;margin-top:4px;color:#aeb8c9;font-size:.8rem}
@media(max-width:760px){body .alliance-figures{grid-template-columns:repeat(2,minmax(0,1fr))}body .alliance-table th,body .alliance-table td{padding:10px;font-size:.85rem}}
/* Semana de la Legión: horarios legibles */
body .stats-week-cell{min-height:64px!important;border-radius:6px!important}
body .stats-week-cell:not(.is-declared){opacity:.45}
body .stats-week-cell.is-declared{background:color-mix(in srgb,var(--creator-color,#A78BFA) 24%,#0b0f17)!important;font-size:clamp(.78rem,1.5vw,1.05rem)!important;line-height:1.15;text-align:center;font-weight:800!important;letter-spacing:0;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--creator-color,#A78BFA) 70%,transparent)}
body .stats-week-name b{font:400 1.3rem/1 Bangers,"Roboto Condensed",sans-serif!important;letter-spacing:.04em}
body .stats-week-day-head,body .stats-week-name-head{color:#FFD700!important;font:700 .8rem "Roboto Condensed",Archivo,sans-serif!important;letter-spacing:.14em}
/* semana: creadores solo YouTube */
body .stats-week-table .stats-week-cell.is-ondemand{color:#fff!important;opacity:1!important;grid-column:span 7;display:flex;align-items:center;justify-content:center;background:linear-gradient(90deg,rgba(255,0,51,.16),rgba(255,0,51,.05))!important;border:1px solid rgba(255,0,51,.5)!important;color:#f4f5f8!important;font:400 1.15rem Bangers,"Roboto Condensed",sans-serif!important;letter-spacing:.08em;min-height:52px}
body .stats-week-yt{display:inline-flex;width:34px;height:34px;flex:none}
body .stats-week-yt svg{width:100%;height:100%}
.stats-panel-monthly{margin-top:28px}.stats-panel-monthly .spm-list{list-style:none;margin:14px 0;padding:0;display:grid;gap:10px}.stats-panel-monthly .spm-list li{display:grid;grid-template-columns:7.5rem 1fr 3.5rem;gap:4px 12px;align-items:center}.stats-panel-monthly .spm-list b{font-family:Bangers,Impact,sans-serif;letter-spacing:.04em;font-size:1.15rem;font-weight:400}.stats-panel-monthly .spm-bar{height:16px;background:rgba(255,255,255,.08);border-radius:3px;overflow:hidden}.stats-panel-monthly .spm-bar i{display:block;height:100%;background:#FFD700}.stats-panel-monthly .spm-list strong{font-size:1.1rem;text-align:right}.stats-panel-monthly .spm-list small{grid-column:2 / 4;opacity:.7}@media(max-width:640px){.stats-panel-monthly .spm-list li{grid-template-columns:5.5rem 1fr 3rem}}
.hero-profile-share-actions{display:grid;gap:8px;margin:14px 0}.hero-profile-share-actions small{font-family:Bangers,Impact,sans-serif;letter-spacing:.08em;color:#FFD700;font-size:1rem}.hero-profile-share-actions button{padding:10px 12px;font-weight:800;letter-spacing:.04em;cursor:pointer;border:2px solid #FFD700;background:transparent;color:#FFD700}.hero-profile-share-actions .hero-profile-print-btn{background:#FFD700;color:#111}.lm-print-stamp{display:none}
@media print{@page{size:A4 portrait;margin:12mm}body.lm-print-profile{background:#fff!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}body.lm-print-profile *{visibility:hidden!important}body.lm-print-profile #hero-profile-page,body.lm-print-profile #hero-profile-page *{visibility:visible!important}body.lm-print-profile #hero-profile-page{position:absolute!important;left:0;top:0;width:100%!important;display:block!important;padding:0!important}body.lm-print-profile #hero-profile-page *{background:#fff!important;color:#111!important;box-shadow:none!important;text-shadow:none!important;animation:none!important}body.lm-print-profile .hero-profile-reference-layout{display:block!important}body.lm-print-profile #hero-profile-page,body.lm-print-profile .hero-profile-reference-layout,body.lm-print-profile .hero-profile-main,body.lm-print-profile .hero-profile-tabs-wrap{height:auto!important;max-height:none!important;overflow:visible!important;margin:0!important;padding:0!important;min-height:0!important;position:static}body.lm-print-profile #hero-profile-page{position:absolute!important}body.lm-print-profile .hero-profile-sidebar{width:100%!important;position:static!important;height:auto!important;max-height:none!important;overflow:visible!important;display:flex!important;flex-wrap:wrap;gap:4mm;border-bottom:3px solid #FFD700;padding:0 0 4mm!important;margin-bottom:5mm!important}body.lm-print-profile #hero-modal{display:none!important}body.lm-print-profile .chapter-panel,body.lm-print-profile .main-content,body.lm-print-profile #chapter-2{overflow:visible!important;height:auto!important;max-height:none!important;min-height:0!important}body.lm-print-profile .hero-profile-id-card,body.lm-print-profile .hero-profile-id-image{width:40mm!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important}body.lm-print-profile .hero-profile-id-image img{position:static!important;width:100%!important;height:auto!important;max-height:52mm;object-fit:cover}body.lm-print-profile .hero-profile-id-name{position:static!important}body.lm-print-profile .hero-profile-sidebar-quote{flex:1 1 90mm!important;width:auto!important;height:auto!important;min-height:0!important;align-self:flex-start}body.lm-print-profile .hero-profile-socials{flex-basis:100%}body.lm-print-profile .hero-profile-id-image img{max-height:48mm;width:auto}body.lm-print-profile .hero-profile-tabs,body.lm-print-profile .hero-profile-share-actions,body.lm-print-profile .hero-profile-back,body.lm-print-profile .comic-profile-breadcrumb,body.lm-print-profile .hero-profile-character-card-link,body.lm-print-profile .comic-profile-channel-cta,body.lm-print-profile .hero-profile-collab-cta,body.lm-print-profile .hero-profile-id-live{display:none!important}body.lm-print-profile .hero-profile-tab-panel{display:block!important;break-inside:auto;margin-bottom:5mm}body.lm-print-profile .hero-profile-tab-panel h4{font-family:Bangers,Impact,sans-serif;font-size:15pt;border-bottom:3px solid #FFD700;letter-spacing:.05em}body.lm-print-profile .hero-profile-clips-grid img{display:none}body.lm-print-profile #hero-profile-page [class*=border],body.lm-print-profile .hero-profile-sidebar *,body.lm-print-profile .hero-profile-main *{border-width:1px!important;border-color:#bbb!important}body.lm-print-profile .hero-profile-sidebar{border-bottom:3px solid #FFD700!important}body.lm-print-profile .hero-profile-tab-panel h4{border-bottom:3px solid #FFD700!important}body.lm-print-profile .hero-profile-reference-layout{margin-top:-18mm!important}body.lm-print-profile .lm-print-stamp{display:block!important;font-size:8pt;border-top:1px solid #999;margin-top:6mm;padding-top:2mm}}
/* botón principal de la portada: oro con texto negro (la regla anterior apuntaba a <a> y el botón es un <button>) */
body #chapter-0 .executive-hero-actions .executive-button:first-child{background:#FFD700!important;border-color:#FFD700!important;color:#050506!important}
/* celular: cada banner muestra la ilustración completa (se ven las caras del grupo) y el texto va debajo, sobre fondo oscuro. La portada conserva su composición para que los tres accesos entren en la primera pantalla. */
@media(max-width:640px){html body #chapter-0 .executive-hero-art.executive-hero-banner img{object-position:72% 30%!important}}
@media(max-width:900px){
html body .lm-chapter-banner{min-height:0!important;justify-content:flex-start!important;padding:calc(100% / var(--lm-banner-r,1.778) + 14px) 16px 16px!important;background:var(--lm-panel)!important}
html body .lm-chapter-banner:before,html body .lm-chapter-banner:after{top:0!important;left:0!important;right:0!important;bottom:auto!important;width:auto!important;height:auto!important;aspect-ratio:var(--lm-banner-r,1.778)!important}
html body .lm-chapter-banner:before{background-size:cover!important;background-position:50% 50%!important}
html body .lm-chapter-banner:after{background:linear-gradient(0deg,#0b0d11 0%,rgba(11,13,17,0) 20%)!important}
html body .chapter-panel .lm-chapter-banner .lm-chapter-title,html body .lm-chapter-banner h2.lm-chapter-title{max-width:none!important}
html body #chapter-0 .lm-act-banner{--lm-act-r:1.778;min-height:0!important;justify-content:flex-start!important;padding:calc(100% / var(--lm-act-r) + 12px) 16px 16px!important;background:var(--lm-panel)!important}
html body #chapter-0 .lm-act-two .lm-act-banner{--lm-act-r:1.9}
html body #chapter-0 .lm-act-banner:before,html body #chapter-0 .lm-act-banner:after{top:0!important;left:0!important;right:0!important;bottom:auto!important;width:auto!important;height:auto!important;aspect-ratio:var(--lm-act-r)!important}
html body #chapter-0 .lm-act-banner:before{background-size:cover!important;background-position:50% 50%!important}
html body #chapter-0 .lm-act-banner:after{background:linear-gradient(0deg,#0b0d11 0%,rgba(11,13,17,0) 20%)!important}
}
/* pantallas medianas: banners más altos para que el recorte no corte las caras */
@media(min-width:901px) and (max-width:1180px){
html body .lm-chapter-banner{min-height:44vw!important}
html body #chapter-0 .lm-act-banner{min-height:36vw!important}
}

/* Menú v2: escritorio = enlaces de texto + 2 botones (Para marcas, Sumate); móvil = una sola fila de pestañas que se desplaza. Solo CSS: la estructura en tres actos no cambia. */
@media(min-width:901px){
html body header .primary-navigation .nav-btn,html body header .primary-navigation .nav-act .nav-btn{background:transparent!important;border:0!important;border-bottom:2px solid transparent!important;box-shadow:none!important;border-radius:0!important;padding:6px 2px!important;color:#c9d3e3!important;font-size:.76rem!important;letter-spacing:.1em!important}
html body header .primary-navigation .nav-btn:hover,html body header .primary-navigation .nav-btn:focus-visible,html body header .primary-navigation .nav-act .nav-btn:hover,html body header .primary-navigation .nav-act .nav-btn:focus-visible{background:transparent!important;color:#fff!important;border-bottom-color:#FFD700!important;box-shadow:none!important}
html body header .primary-navigation .nav-btn.active,html body header .primary-navigation .nav-act .nav-btn.active{background:transparent!important;color:#fff!important;border-bottom-color:#FFD700!important;box-shadow:none!important}
html body header .primary-navigation .nav-btn-live,html body header .primary-navigation .nav-act .nav-btn-live{background:transparent!important;border-color:transparent!important;border-bottom:2px solid transparent!important;color:#fff!important}
html body header .primary-navigation .nav-btn-live.is-live{background:transparent!important;box-shadow:none!important}
html body header .primary-navigation .nav-btn-live span{color:#ff5264!important}
html body header .primary-navigation a.nav-btn[href*="marcas"],html body header .primary-navigation .nav-act a.nav-btn[href*="marcas"]{border:1px solid #FFD700!important;border-radius:0!important;padding:8px 14px!important;color:#FFD700!important;margin-left:auto!important}
html body header .primary-navigation a.nav-btn[href*="marcas"]:hover,html body header .primary-navigation a.nav-btn[href*="marcas"]:focus-visible{background:#FFD700!important;color:#050506!important}
html body header .primary-navigation .nav-btn[data-chapter="6"],html body header .primary-navigation .nav-act .nav-btn[data-chapter="6"]{background:#FFD700!important;border:1px solid #FFD700!important;color:#050506!important;padding:8px 14px!important;font-weight:800!important}
html body header .primary-navigation .nav-btn[data-chapter="6"]:hover,html body header .primary-navigation .nav-btn[data-chapter="6"]:focus-visible{background:#fff!important;border-color:#fff!important;color:#050506!important}
}
@media(max-width:900px){
html body header{padding:6px 12px 0!important}
html body header .header-top{gap:8px!important}
html body header .title-group h1{font-size:clamp(1.05rem,5.4vw,1.45rem)!important}
html body header .title-group p{font-size:.5rem!important;letter-spacing:.06em!important;line-height:1.3!important}
html body header .sound-toggle{font-size:0!important;width:38px;height:34px;padding:0!important;display:inline-flex;align-items:center;justify-content:center}
html body header .sound-toggle:before{content:"♫";font-size:1.05rem;color:#c9d3e3}
html body header .sound-toggle[aria-pressed="true"]:before{color:#FFD700}
html body header .primary-navigation.primary-navigation{display:flex!important;flex-wrap:nowrap!important;gap:2px!important;align-items:stretch;overflow-x:auto!important;overflow-y:hidden!important;height:46px!important;min-height:46px!important;max-height:46px!important;padding:0!important;margin:0 -12px!important;padding:0 12px!important;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;border-top:1px solid rgba(201,211,227,.18)}
html body header .primary-navigation::-webkit-scrollbar{display:none}
html body header .primary-navigation .nav-act,html body header .primary-navigation .nav-act-items{display:contents!important}
html body header .primary-navigation .nav-act-label{display:none!important}
html body header .primary-navigation .nav-btn,html body header .primary-navigation .nav-act .nav-btn{flex:0 0 auto!important;align-self:stretch;display:inline-flex!important;align-items:center;background:transparent!important;border:0!important;border-bottom:3px solid transparent!important;border-radius:0!important;box-shadow:none!important;padding:0 11px!important;min-height:44px!important;height:auto!important;font-size:.7rem!important;letter-spacing:.08em!important;color:#c9d3e3!important;scroll-snap-align:start}
html body header .primary-navigation .nav-btn.active{color:#fff!important;border-bottom-color:#FFD700!important;background:transparent!important}
html body header .primary-navigation .nav-btn-live,html body header .primary-navigation .nav-act .nav-btn-live{color:#fff!important;background:transparent!important}
html body header .primary-navigation .nav-btn-live span{color:#ff5264!important;margin-left:5px}
html body header .primary-navigation a.nav-btn[href*="marcas"]{color:#FFD700!important}
html body header .primary-navigation .nav-btn[data-chapter="6"],html body header .primary-navigation .nav-act .nav-btn[data-chapter="6"]{background:#FFD700!important;color:#050506!important;margin:6px 0 6px 6px;min-height:32px!important;padding:0 12px!important;border-bottom:0!important;font-weight:800!important}
}
/* CLS: styles.css llega tarde y cambia los accesos del hero de grilla a columna; se fija el estado final desde el primer pintado. */
@media(max-width:640px){html body #chapter-0 .executive-hero-actions{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;gap:4px!important;margin-top:0!important}html body #chapter-0 .executive-hero-actions>*{min-height:38px}}
/* Franja de transmisiones: en vivo y sin directos comparten la misma jerarquía compacta (título chico, estado en una línea, aviso completo sin cortar). */
body .home-live-strip.lm-live-on{border:1px solid #ff4d4d!important;border-left:4px solid #ff4d4d!important;padding:10px 14px!important}
body .home-live-strip #home-live-title{flex:1 0 100%!important}
body .home-live-strip.lm-live-on strong#home-live-title{font-size:.62rem!important;letter-spacing:.14em!important;color:#ff9a9a!important}
body .home-live-strip #home-live-status{color:#fff!important;font-weight:800!important;font-size:clamp(.95rem,1.3vw,1.1rem)!important}
body .home-live-copy small{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.35!important}
@media(max-width:600px){body .home-live-strip.lm-live-on #home-live-title{display:block!important}body .home-live-copy small{display:block!important}body .home-live-strip #home-live-status{display:block!important}}
/* Paleta unificada: una superficie (#17172E con borde #2D2D52), dorado solo para acciones, pizarra para estructura, rojo solo para "en vivo". Sin azul marino, cian ni violeta de estructura. */
body #chapter-2.comic-page{background:#17172E!important;background-image:none!important;border:1px solid #2D2D52!important}
body .executive-contact{background:#17172E!important;background-image:none!important;border:1px solid #2D2D52!important;border-top:3px solid #FFD700!important;box-shadow:none!important}
body .executive-contact-link{background:#FFD700!important;color:#050506!important;border:1px solid #FFD700!important;box-shadow:none!important;font-family:"Space Mono",monospace!important;font-size:.82rem!important;font-weight:800!important;letter-spacing:.1em!important;text-transform:uppercase}
body .executive-contact-link:hover,body .executive-contact-link:focus-visible{background:#fff!important;border-color:#fff!important}
body .recruitment-path-card,body .recruitment-brand-path{background:#17172E!important;background-image:none!important;border:1px solid #2D2D52!important;border-top:3px solid #A78BFA!important;border-radius:0!important;box-shadow:none!important}
body .recruitment-path-number,body .recruitment-brand-path .recruitment-path-number{color:#A78BFA!important}
body .recruitment-path-link{background:#FFD700!important;color:#050506!important;border:1px solid #FFD700!important;border-radius:0!important;filter:none!important}
body .recruitment-brand-path .recruitment-path-link{background:transparent!important;color:#FFD700!important}
body .recruitment-path-link:hover,body .recruitment-path-link:focus-visible{background:#fff!important;border-color:#fff!important;color:#050506!important;filter:none!important}
body .campaign-case-index{color:#A78BFA!important}
/* Banners: el degradado cubre todo el ancho del texto (subtítulo incluido) y el rótulo se lee mejor. */
body #chapter-0 .lm-act-banner:after{background:linear-gradient(90deg,rgba(11,11,26,.92) 0%,rgba(11,11,26,.78) 45%,rgba(11,11,26,.2) 80%)!important}
body #chapter-0 .lm-act-banner p{max-width:46ch}
body #chapter-0 .lm-act-kicker{font-size:.82rem!important;letter-spacing:.14em!important;color:#fff!important;text-shadow:0 1px 8px rgba(0,0,0,.95)}
@media(min-width:901px){body .lm-chapter-banner:after{background:linear-gradient(0deg,rgba(11,11,26,.9) 0%,rgba(11,11,26,.5) 30%,rgba(11,11,26,0) 58%),linear-gradient(90deg,rgba(11,11,26,.86) 0%,rgba(11,11,26,.6) 42%,rgba(11,11,26,0) 80%)}}
body .lm-chapter-banner>:not(.lm-chapter-kicker):not(.lm-chapter-title){max-width:46ch;text-shadow:0 1px 8px rgba(0,0,0,.95);color:#f4f5f8}

/* Paleta unificada (restos): etiquetas y estructura en pizarra, bordes neutros, numeros en blanco */
body .executive-hero-index,body .origin-editorial-stepno,body .manifesto-section-heading>span,body .manifesto-practice-heading>span,body .manifesto-practice-grid article>span,body .manifesto-history-line>li>span,body .manifesto-values-grid article>small strong,body .manifesto-offer article>span,body .manifesto-history-link,body .manifesto-faq-list a,body .manifesto-faq-list details[open] summary,body .arsenal-quick-picks>span,body .collab-timeline-list time,body .collab-bitacora-link,body .roster-bitacora-link,body .collab-category-chip,body .impact-kicker,body .impact-section-heading>span,body .impact-story-index,body .impact-proof-line,body .impact-highlight-copy>span,body .impact-game-list>span,body .belonging-kicker,body .belonging-index,body .belonging-path-card>span,body .belonging-community-archive span,body .alliance-code-meta b,body .collab-log-participants a span,body .executive-case-summary>span:first-child,body .home-follow-link,body .stats-channel-card>a,body .barfender-reading-body strong,body .alliance-info-link,body .multiverse-kicker,body .multiverse-section-heading>span,body .multiverse-node em,body .community-mission-top,body .community-achievement small,body .legion-news-card a{color:#A78BFA!important}
body .impact-kpi strong,body .stats-channel-viewers strong,body .barfender-summary-grid strong,body .stats-average-peak b,body .impact-hero .comic-title em,body .belonging-hero-copy h2 em,body .manifesto-hero h2 em,body .belonging-principles-heading h3 em,body .belonging-principles-grid article>span,body .manifesto-onboarding-grid article>b,body .recruitment-form-section b{color:#fff!important}
body .impact-hero .comic-title em,body .belonging-hero-copy h2 em,body .manifesto-hero h2 em,body .belonging-principles-heading h3 em{color:#FFD700!important}
body .manifesto-people-grid article,body .manifesto-faq-list details,body .manifesto-hero,body .impact-hero,body .belonging-hero,body .belonging-path-card,body .origin-editorial-founders,body .executive-credential-strip article,body .manifesto-history-line li,body .manifesto-promise,body .collab-log-metrics>div,body .impact-highlight-copy,body .impact-game-list{background-image:none!important;background-color:#17172E!important;border-color:#2D2D52!important}
body .manifesto-history-line li,body .manifesto-promise,body .collab-log-metrics>div,body .impact-highlight-copy,body .impact-game-list,body .manifesto-practice-footnote,body .contact-form-status{border-left-color:#A78BFA!important}
body .belonging-path-card.belonging-path-featured{border-color:#FFD700!important}
body .manifesto-phase-tabs button[aria-selected="true"]{border-color:#FFD700!important;background:transparent!important;box-shadow:inset 0 -3px #FFD700!important}
body .recruitment-tabs button,body .recruitment-form-section button{background:transparent!important;color:#f4f5f8!important;border:1px solid #3A404B!important}
body .recruitment-tabs button[aria-selected="true"],body .recruitment-tabs button.active,body .recruitment-form-section button[aria-pressed="true"]{background:#FFD700!important;color:#050506!important;border-color:#FFD700!important}
body .recruitment-form-section,body .recruitment-form-section *{border-color:#2D2D52}
body .recruitment-steps article,body .recruitment-form-section article{background:#17172E!important;background-image:none!important;border-color:#2D2D52!important}
body .recruitment-steps article b,body .recruitment-form-section article b{color:#A78BFA!important}

body .manifesto-clarity-is,body .manifesto-clarity-is *,body .collab-filter-search,body .collab-filter-search *,body .collab-filters label,body .collab-filters label *,body .stats-dossier-card span:not(.stats-channel-platform),body .stats-dossier-card strong,body .recruitment-form-section a,body .belonging-principles-grid article,body .belonging-bottom,body .belonging-bottom a,body .origin-editorial-stepno{border-color:#2D2D52!important}
body .manifesto-clarity-is span,body .collab-filter-search span,body .collab-filters label>span,body .stats-dossier-card span:not(.stats-channel-platform):not([class]),body .recruitment-form-section a,body .origin-editorial-stepno{color:#A78BFA!important}
body .stats-dossier-card strong:not([class]){color:#fff!important}

/* Home: una entrada de intencion por Acto + links secundarios */
body #chapter-0 .lm-act-links{display:flex!important;flex-direction:column;gap:10px;padding:clamp(12px,2vw,18px)}
body #chapter-0 .lm-act-intent{min-height:0!important;flex-direction:row!important;align-items:center;justify-content:flex-start;gap:16px!important;padding:16px 20px!important;border:1px solid #2D2D52!important;border-left:4px solid #FFD700!important;background:#17172E!important}
body #chapter-0 .lm-act-intent strong{flex:0 0 auto;font:1.5rem Bangers,cursive!important;color:#fff!important}
body #chapter-0 .lm-act-intent small{flex:1 1 auto;color:#B9C2D0!important;font-size:.9rem!important}
body #chapter-0 .lm-act-intent>span{flex:0 0 auto;color:#FFD700!important;font-size:1.4rem!important}
body #chapter-0 .lm-act-intent:hover{border-color:#FFD700!important;background:#12151c!important}
body #chapter-0 .lm-act-more{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0;font-size:.85rem;color:#8c97a8}
body #chapter-0 .lm-act-more a{color:#A78BFA;font-weight:800;text-decoration:underline;text-underline-offset:4px;min-height:32px;display:inline-flex;align-items:center}
body #chapter-0 .lm-act-more a:hover,body #chapter-0 .lm-act-more a:focus-visible{color:#FFD700}
@media(max-width:640px){body #chapter-0 .lm-act-intent{flex-wrap:wrap}body #chapter-0 .lm-act-intent small{flex-basis:100%}}

/* Tipografia: Bangers solo para marca, hero y titulos de banner/capitulo; Archivo para todo lo demas (datos, botones, etiquetas, texto) */
html body :is(p,label,a,b,button,small,strong,td,th,li,.stats-week-cell,.stats-week-name,.lm-log-action,.lm-act-intent strong):not(h1 *):not(h2 *):not(.lm-chapter-title):not(.executive-case-summary *):not(.logo-container *):not([class*="stats-"] *):not([class*="roster-"] *){font-family:var(--lm-display)!important}
html body .stats-average-peak b{letter-spacing:0;font-size:.9em}
html body :is(.lm-act-intent strong,b,.lm-log-action){font-weight:900}

/* Chips de portada neutros + altura de banners uniforme en escritorio */
body .executive-proofline span{color:#B9C2D0!important;border:1px solid #2D2D52!important;background:transparent!important}
@media(min-width:901px){body .lm-chapter-banner,body #chapter-0 .lm-act-banner{min-height:340px!important}}

body .executive-contact-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px}
body .executive-contact-actions .executive-contact-link{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;cursor:pointer}
body .executive-contact-link-alt{background:transparent!important;color:#FFD700!important}
body .executive-contact-link-alt:hover,body .executive-contact-link-alt:focus-visible{background:#FFD700!important;color:#050506!important;border-color:#FFD700!important}

/* portada: ocho universos en viñetas */
html body #chapter-0 .executive-hero{display:block!important;padding:0!important;overflow:hidden!important;border:0!important}
html body #chapter-0 .executive-hero:before{display:none!important}
html body #chapter-0 .lm-universos{display:flex;gap:6px;height:clamp(400px,calc(100svh - 370px),600px);overflow:hidden;background:#0B0B1A}
html body #chapter-0 .lm-universo{--corte:40px;position:relative;flex:1;min-width:0;margin-inline:calc(var(--corte)/-2);padding:0;border:0;background:var(--u);cursor:pointer;overflow:hidden;clip-path:polygon(var(--corte) 0,100% 0,calc(100% - var(--corte)) 100%,0 100%);transition:flex .35s ease}
html body #chapter-0 .lm-universo:first-child{margin-left:0;clip-path:polygon(0 0,100% 0,calc(100% - var(--corte)) 100%,0 100%)}
html body #chapter-0 .lm-universo:last-child{margin-right:0;clip-path:polygon(var(--corte) 0,100% 0,100% 100%,0 100%)}
html body #chapter-0 .lm-universo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 14%}
html body #chapter-0 .lm-universo:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 50%,var(--u));opacity:.35;pointer-events:none}
html body #chapter-0 .lm-universo span{position:absolute;z-index:1;top:14px;left:50%;transform:translateX(-50%);padding:3px 10px;background:var(--u);color:#0B0B1A;border:2px solid #000;font:400 1.15rem/1.1 Bangers,Impact,sans-serif;letter-spacing:.03em;white-space:nowrap;opacity:0;transition:opacity .2s}
html body #chapter-0 .lm-universo:focus-visible{outline:3px solid #FFD700;outline-offset:-6px}
@media(hover:hover){html body #chapter-0 .lm-universo:hover{flex:1.7}html body #chapter-0 .lm-universo:hover span{opacity:1}}
html body #chapter-0 .lm-universo:focus-visible{flex:1.7}
html body #chapter-0 .lm-universo:focus-visible span{opacity:1}
html body #chapter-0 .executive-hero-copy{position:absolute!important;left:0;right:0;bottom:0;z-index:2;max-width:none!important;width:auto!important;margin:0!important;padding:110px clamp(16px,5vw,64px) 16px!important;background:linear-gradient(transparent,rgba(11,11,26,.9) 48%,#0B0B1A)!important;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);column-gap:32px;align-items:end}
html body #chapter-0 .executive-hero-copy>*{grid-column:1}
html body #chapter-0 .executive-hero-copy .executive-emblem{display:none!important}
html body #chapter-0 .executive-hero-copy .executive-proofline,html body #chapter-0 .executive-hero-copy .executive-hero-actions{grid-column:2}
html body #chapter-0 .executive-hero-copy .executive-kicker{grid-row:1}
html body #chapter-0 .executive-hero-copy h2{grid-row:2}
html body #chapter-0 .executive-hero-copy .executive-lead{grid-row:3;margin:0}
html body #chapter-0 .executive-hero-copy .executive-proofline{grid-row:2/3;align-self:end}
html body #chapter-0 .executive-hero-copy .executive-hero-actions{grid-row:3;margin:0}
@media(min-width:901px){html body #chapter-0 .executive-hero-copy{pointer-events:none}html body #chapter-0 .executive-hero-copy .executive-hero-actions{pointer-events:auto}}
@media(min-width:901px) and (max-width:1250px){html body #chapter-0 .executive-hero-copy{grid-template-columns:minmax(0,.8fr) minmax(0,1.3fr);column-gap:20px}html body #chapter-0 .executive-hero-actions .executive-button{padding-inline:10px!important;letter-spacing:.04em!important;font-size:.7rem!important}html body #chapter-0 .executive-hero-copy .executive-proofline{display:none!important}}
@media(min-width:901px){html body #chapter-0 .executive-hero .executive-hero-copy h2{font-size:clamp(1.9rem,3.3vw,3rem)!important;line-height:1!important;margin:0 0 8px!important}html body #chapter-0 .executive-hero-copy .executive-lead{font-size:.95rem!important;line-height:1.4!important}html body #chapter-0 .executive-hero-copy .executive-proofline{flex-wrap:nowrap}html body #chapter-0 .executive-hero-copy .executive-proofline span{white-space:nowrap}}
@media(max-width:640px){html body #chapter-0 .executive-hero-copy .executive-lead{display:none!important}}
@media(min-width:901px) and (max-width:1380px){html body #chapter-0 .executive-hero .executive-hero-copy{padding-inline:28px!important;grid-template-columns:minmax(0,1fr)!important}html body #chapter-0 .executive-hero-copy>*{grid-column:1!important}html body #chapter-0 .executive-hero-copy .executive-hero-actions{grid-row:auto;justify-content:flex-start;flex-wrap:wrap;margin-top:14px!important}html body #chapter-0 .executive-hero .executive-hero-actions .executive-button{flex:0 0 auto!important;padding:13px 14px!important;font-size:.85rem!important}}
@media(max-width:900px){html body #chapter-0 .lm-universos{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,90px);height:184px;gap:4px}html body #chapter-0 .lm-universo,html body #chapter-0 .lm-universo:first-child,html body #chapter-0 .lm-universo:last-child{--corte:0px;margin:0;clip-path:none}html body #chapter-0 .executive-hero-copy{position:relative!important;display:block;padding:12px 14px!important;background:#0B0B1A!important}html body #chapter-0 .executive-hero-copy .executive-emblem,html body #chapter-0 .executive-hero-copy .executive-proofline,html body #chapter-0 .lm-universo span{display:none!important}}

/* portada v2: a pantalla completa, como la maqueta */
@media(min-width:1100px){
html body>header{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;justify-content:flex-start!important;align-items:center;gap:22px;padding:0 clamp(16px,3.5vw,56px)!important;height:64px;min-height:0}
html body>header .header-top{display:contents!important}
html body>header .logo-container{flex:0 0 auto!important;gap:10px;margin:0!important;padding:0!important;justify-content:flex-start!important;width:auto!important}
html body>header .logo-container .header-brand-emblem{width:42px!important;height:42px!important;max-width:42px!important;min-width:0!important}
html body>header .logo-container{min-width:0!important;max-width:none!important;height:auto!important}
html body>header .title-group{min-width:0!important;margin:0!important;padding:0!important;text-align:left!important}
html body>header .title-group p{display:none!important}
html body>header .title-group h1{font-size:1.3rem!important;letter-spacing:0!important}
html body #chapter-0 .executive-hero-index{display:none!important}
html body>header h1{font-size:clamp(1.15rem,1.6vw,1.45rem)!important;line-height:1!important;margin:0!important;white-space:nowrap}
html body>header .primary-navigation{flex:1 1 auto!important;width:auto!important;justify-content:flex-end!important;margin:0!important;padding:0!important;gap:2px!important;min-width:0;overflow:visible!important;flex-wrap:nowrap!important;height:auto!important;max-height:none!important}
html body>header .primary-navigation .nav-btn{font-size:.7rem!important;padding:9px 9px!important;letter-spacing:.05em!important;white-space:nowrap}
}
@media(min-width:901px){
html body main:has(#chapter-0.active){margin-top:0!important;max-width:none!important;margin-inline:0!important;padding-inline:0!important}
html body #chapter-0.active{padding:0!important;display:flex;flex-direction:column}
html body #chapter-0.active>*:not(.executive-hero){margin-inline:auto;width:min(1260px,calc(100% - 40px))}
html body #chapter-0 .executive-hero{order:-2;width:100%;margin:0!important}
html body #chapter-0 .lm-universos{height:clamp(480px,calc(100svh - 190px),900px)}
@media(min-width:1100px){html body #chapter-0 .lm-universos{height:clamp(520px,calc(100svh - 64px),900px)}}
html body #chapter-0 .lm-universo:first-child span{opacity:1}
html body #chapter-0 .lm-universos:hover .lm-universo:first-child:not(:hover) span{opacity:0}
html body #chapter-0 .lm-universo span{top:22px;left:22px;transform:none;font-size:1.3rem}
html body #chapter-0 .lm-universo:after{background:linear-gradient(transparent 45%,rgba(11,11,26,.92) 92%);opacity:1}
html body #chapter-0 .executive-hero-copy{padding:140px clamp(24px,12vw,230px) clamp(24px,4vh,44px)!important;background:none!important;grid-template-columns:minmax(0,1fr) auto!important;column-gap:40px}
html body #chapter-0 .executive-hero-copy .executive-kicker,html body #chapter-0 .executive-hero-copy .executive-proofline{display:none!important}
html body #chapter-0 .executive-hero .executive-hero-copy h2{font-size:clamp(3rem,6.3vw,6.2rem)!important;line-height:.92!important;color:#F5F2E8!important;margin:0 0 16px!important;text-shadow:0 3px 18px rgba(0,0,0,.6)}
html body #chapter-0 .executive-hero .executive-hero-copy h2 span{color:#F5F2E8!important}
html body #chapter-0 .executive-hero .executive-hero-copy h2{grid-column:1/-1!important}
html body #chapter-0 .executive-hero-copy .executive-lead{font-size:1.05rem!important;max-width:36rem;color:#F5F2E8!important}
html body #chapter-0 .executive-hero-copy .executive-hero-actions{align-self:end;justify-content:flex-end;flex-wrap:nowrap;gap:12px}
html body #chapter-0 .executive-hero-actions .executive-button{white-space:nowrap;text-transform:none!important;font:800 .95rem/1 var(--lm-display)!important;letter-spacing:0!important;padding:13px 18px!important;min-height:0!important;border-radius:2px!important;width:auto!important;min-width:0!important;gap:8px}
html body #chapter-0 .executive-hero-actions .executive-button:nth-child(1){background:#FFD700!important;color:#050506!important;border:0!important}
html body #chapter-0 .executive-hero-actions .executive-button:nth-child(2){background:#F5F2E8!important;color:#0B0B1A!important;border:0!important}
html body #chapter-0 .executive-hero-actions .executive-button:nth-child(n+3){background:rgba(11,11,26,.55)!important;color:#F5F2E8!important;border:1px solid rgba(245,242,232,.6)!important}
}
@media(min-width:1100px){html body>header .sound-toggle{order:3;flex:0 0 auto;font-size:0!important;width:36px;height:34px;padding:0!important;display:inline-flex!important;align-items:center;justify-content:center}html body>header .sound-toggle:before{content:"♫";font-size:1.05rem;color:#c9d3e3}html body>header .sound-toggle[aria-pressed="true"]:before{color:#FFD700}}
/* ficha de creador: tema oscuro con el color de cada creador */
html body #hero-profile-page{--ac:var(--hero-accent,#A78BFA);color:var(--lm-ink)}
html body #hero-profile-page .hero-profile-reference-layout{background:#17172E!important;border:2px solid var(--ac)!important;border-top:6px solid var(--ac)!important;box-shadow:none!important;color:var(--lm-ink)!important}
html body #hero-profile-page :is(.hero-profile-sidebar,.hero-profile-main,.hero-profile-tab-panel,.hero-profile-character-card-link){background:transparent!important;box-shadow:none!important;color:var(--lm-ink)!important}
html body #hero-profile-page :is(.hero-profile-sidebar-quote,.hero-profile-integrated-games,.hero-profile-tab,.hero-bitacora-subtab,.hero-timeline-card,.hero-growth-stamp,.hero-growth-window-tab,.hero-growth-card,.hero-growth-comparison,.hero-growth-comparison-pending,.hero-growth-content-card,.hero-growth-case,.hero-growth-audience,.hero-growth-method,.hero-profile-game-grid article,.hero-profile-brand,.hero-profile-clip,.soc){background:#1E1E3A!important;color:var(--lm-ink)!important;border:1px solid #2D2D52!important;box-shadow:none!important}
html body #hero-profile-page .hero-profile-bio{background:#1E1E3A!important;color:var(--lm-ink)!important;border:1px solid #2D2D52!important;border-left:4px solid var(--ac)!important;box-shadow:none!important;padding:14px 16px}
html body #hero-profile-page :is(h3,h4,h5,strong,b,p,li,dt,dd,small,span,td,th,blockquote,summary,label):not(.hero-profile-live *):not(.hero-profile-tab.is-active *):not(.comic-profile-channel-cta *):not(.hero-profile-id-image *){color:inherit}
html body #hero-profile-page .hero-profile-integrated-games h4{color:var(--ac)!important;opacity:1!important}
html body #hero-profile-page :is(.hero-profile-sidebar-quote small,.hero-profile-character-card-link small,.comic-profile-breadcrumb){color:var(--ac)!important}
html body #hero-profile-page .hero-profile-tab.is-active,html body #hero-profile-page .hero-profile-tab[aria-selected="true"]{background:var(--ac)!important;color:#0B0B1A!important;border-color:var(--ac)!important}
html body #hero-profile-page :is(.hero-profile-tabs,.hero-profile-reference-head){border-color:#2D2D52!important}
html body #hero-profile-page .hero-profile-live:not(.is-live){background:#1E1E3A!important;color:var(--lm-ink)!important;border:1px solid #2D2D52!important}
html body #hero-profile-page .hero-profile-id-image .hero-profile-live:not(.is-live){background:#0B0B1A!important}
html body #hero-profile-page .hero-profile-sidebar-quote blockquote{background:#17172E!important;color:var(--lm-ink)!important;border:1px solid var(--ac)!important;box-shadow:none!important}
html body #hero-profile-page :is(em,i,cite){color:var(--lm-muted)!important}
html body #hero-profile-page .hero-profile-id-image img{width:100%;height:100%;object-fit:cover;object-position:50% 18%}
html body #hero-profile-page .hero-profile-id-name{background:linear-gradient(transparent,rgba(11,11,26,.88) 45%,#0B0B1A)!important;padding-top:34px!important}
html body #hero-profile-page .hero-profile-id-card{width:100%;align-self:stretch;border:2px solid var(--ac)!important;box-shadow:none!important}
/* cuando los universos se cruzan */
html body .collab-crossings{margin:28px 0}
html body .collab-crossings-title{font:400 clamp(1.6rem,3.4vw,2.4rem)/1 var(--lm-display);color:#FFD700;letter-spacing:.02em;margin:0 0 14px}
html body .collab-crossings-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px}
html body .collab-crossing{background:#17172E;border:1px solid #2D2D52;padding:14px;display:flex;flex-direction:column;gap:12px}
html body .collab-crossing .collab-crossing-head{background:none;border:0;padding:0;margin:0;display:flex;justify-content:space-between;gap:8px;align-items:baseline;flex-wrap:wrap}
html body .collab-crossing .collab-crossing-head strong{font:400 1.35rem/1.1 var(--lm-display);color:#F5F2E8}
html body .collab-crossing .collab-crossing-head span{font:600 .72rem/1 var(--lm-mono);color:var(--lm-muted)}
html body .collab-crossing-cards{list-style:none;margin:0;padding:0;display:flex;gap:6px}
html body .collab-crossing-card{flex:1 1 0;min-width:0;position:relative;aspect-ratio:2/3;overflow:hidden;border-bottom:3px solid var(--cc,#91a9bf);background:#0B0B1A}
html body .collab-crossing-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
html body .collab-crossing-card span{position:absolute;left:0;right:0;bottom:0;padding:14px 4px 5px;background:linear-gradient(transparent,rgba(11,11,26,.92));font:700 .6rem/1.1 var(--lm-mono);color:#F5F2E8;text-align:center;overflow-wrap:normal}
@media(max-width:640px){html body .collab-crossing-card span{font-size:.5rem;letter-spacing:-.02em}}
html body .collab-crossing>a{align-self:flex-start;color:#FFD700;font:800 .8rem/1 var(--lm-display);text-decoration:none;letter-spacing:.04em}
html body .collab-crossing>a:hover,html body .collab-crossing>a:focus-visible{text-decoration:underline}
/* accesibilidad: objetivos táctiles de al menos 24 px (WCAG 2.2) */
html body .chapter-pager-button,html body .chapter-pager-index,html body .modal-tab-btn,html body .close-modal-btn,html body .twitch-link-btn{min-height:44px;display:inline-flex;align-items:center;justify-content:center}
html body .close-modal-btn{min-width:44px}
html body .twitch-link-btn{padding-block:10px}
html body #modal-print-btn,html body .hero-profile-print-btn{min-height:44px}
html body .site-technical-footer a{display:inline-block;padding-block:12px}
`;(document.head||document.documentElement).appendChild(s);})();
/* Activa la carga diferida de fondos pesados (ver reglas lm-lazy-bg / lm-bg-ready en el tema). Sin IntersectionObserver no se hace nada y los fondos cargan como siempre. */
(function(){"use strict";if(!("IntersectionObserver" in window)||!("MutationObserver" in window))return;
var root=document.documentElement,SEL="#chapter-0 .lm-act-two .lm-act-banner,#chapter-0 .lm-act-three .lm-act-banner,.executive-case-art.executive-case-summary",seen=[],mo=null,timer=0;
root.classList.add("lm-lazy-bg");
var io=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add("lm-bg-ready");io.unobserve(entry.target);}});},{rootMargin:"700px 0px"});
function scan(){var nodes=document.querySelectorAll(SEL);for(var i=0;i<nodes.length;i++){if(seen.indexOf(nodes[i])<0){seen.push(nodes[i]);io.observe(nodes[i]);}}
 if(document.querySelector("#chapter-0 .lm-act-three .lm-act-banner")&&document.querySelector(".executive-case-art.executive-case-summary")&&mo){mo.disconnect();mo=null;}}
function schedule(){if(timer)return;timer=window.requestAnimationFrame?window.requestAnimationFrame(function(){timer=0;scan();}):window.setTimeout(function(){timer=0;scan();},50);}
function start(){scan();if(mo)return;mo=new MutationObserver(schedule);mo.observe(document.body,{childList:true,subtree:true});window.setTimeout(function(){if(mo){mo.disconnect();mo=null;}},20000);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();})();
