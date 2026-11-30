/* Tema unificado de Legión Multiversal: negro editorial, acentos oficiales y lenguaje de cómic preservado.
   Se inyecta en el <head> antes del primer render para evitar el salto de estilos. */
(function(){"use strict";if(document.getElementById("lm-site-theme"))return;var s=document.createElement("style");s.id="lm-site-theme";s.textContent=`/* Tema unificado: superficies oscuras y jerarquía editorial; conserva la identidad de cómic. */
@font-face{font-family:"Archivo";font-weight:400;font-display:swap;src:url(./fonts/archivo-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-weight:700;font-display:swap;src:url(./fonts/archivo-latin-700-normal.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-weight:800;font-display:swap;src:url(./fonts/archivo-latin-800-normal.woff2) format("woff2")}
@font-face{font-family:"Archivo";font-weight:900;font-display:swap;src:url(./fonts/archivo-latin-900-normal.woff2) format("woff2")}
@font-face{font-family:"Space Mono";font-weight:400;font-display:swap;src:url(./fonts/space-mono-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Space Mono";font-weight:700;font-display:swap;src:url(./fonts/space-mono-latin-700-normal.woff2) format("woff2")}
:root{
  --lm-accent:#7C8DA8;--lm-bg:#050506;--lm-panel:#0b0d11;--lm-panel-2:#10131a;--lm-ink:#f4f5f8;--lm-muted:#9aa3b2;--lm-rule:#22262e;
  --bg-color:#050506;--panel-bg:#0b0d11;--card-bg:#0b0d11;--text-color:#f4f5f8;--border-color:#22262e;
  --yellow-accent:#7C8DA8;--blue-accent:#7C8DA8;--red-accent:#d05a5a;
  --lm-night:#050506;--lm-panel-raised:#10131a;--lm-ice:#f4f5f8;--lm-cyan:#7C8DA8;--lm-violet:#7C8DA8;--lm-magenta:#7C8DA8;--lm-muted:#9aa3b2;--lm-line:#22262e;
  --ui-surface-border:#22262e;--ui-surface-shadow:none;--ui-focus-ring:#7C8DA8;--ui-muted-text:#9aa3b2;
  --lm-display:"Barlow Condensed",system-ui,sans-serif;--lm-body:"Inter",system-ui,sans-serif;--lm-comic:"Bangers",cursive;--lm-mono:"Space Mono",ui-monospace,monospace;
}
html body{background:#050506!important;background-image:none!important;color:#f4f5f8;font-family:var(--lm-display)}
html body::before,html body::after{display:none!important}
/* tipografía */
body h1,body h2,body h3,body h4,body .comic-title,body .chapter-tag,body .hero-card-info h3,body .premium-panel h3,body .premium-panel h4,
body .chapter-main-title,body .section-heading h3,body .lm-act-banner h3,body .lm-indicator strong,body .lm-subheading h4,body .lm-act-link strong{
  font-family:var(--lm-display)!important;font-weight:900!important;text-transform:uppercase;letter-spacing:-.015em!important;text-shadow:none!important}
body p,body li,body label,body input,body textarea,body select,body small,body td,body th{font-family:var(--lm-body)}
body .chapter-eyebrow,body .section-kicker,body .premium-kicker,body .stats-methodology summary,body .chapter-cover-meta,body .origin-kicker,
body .origin-section-heading>span,body .lm-act-kicker,body .lm-act-link span,body .nav-act-label,body .badge-comic,body .hero-click-hint{
  font-family:var(--lm-mono)!important;letter-spacing:.14em!important;text-transform:uppercase;color:var(--lm-accent)!important}
/* encabezado y navegación */
html body > header{position:sticky;top:0;z-index:60;background:rgba(5,5,6,.94)!important;backdrop-filter:blur(8px);border-bottom:1px solid var(--lm-rule)!important;box-shadow:none!important}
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
/* La tipografía de cómic se reserva para títulos de identidad, no para lectura continua. */
body .comic-title,body h1.comic-title,body h2.comic-title{font-family:var(--lm-comic)!important;font-weight:400!important;letter-spacing:.02em!important}
body .chapter-tag,body .chapter-eyebrow,body .section-kicker{font-family:var(--lm-mono)!important}
@media(prefers-reduced-motion:reduce){body *{transition-duration:.01ms!important;animation-duration:.01ms!important}}
/* navegación principal: siempre visible, sin recortes */
body header{display:block!important;padding:10px max(18px,calc((100% - 1180px)/2))!important}
body header .primary-navigation{height:auto!important;min-height:0!important;overflow:visible!important;flex:none!important;margin-top:8px}
body header .primary-navigation .nav-act{overflow:visible!important;border-left:1px solid var(--lm-rule)!important;padding-left:14px}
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
body .lm-act-banner:after{background:linear-gradient(90deg,#050506,rgba(5,5,6,.6))!important}
body .lm-act-one,body .lm-act-two,body .lm-act-three{border-color:var(--lm-rule)!important}
body #chapter-0 .executive-proof article,body #chapter-0 [class*="proof"] article{background:var(--lm-panel)!important;border:1px solid var(--lm-rule)!important;border-top:2px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important}
body #chapter-0 [class*="proof"] article strong{color:var(--lm-ink)!important;font-family:var(--lm-display)!important;font-weight:900!important}
body #chapter-0 [class*="proof"] article span{color:var(--lm-muted)!important}
body #chapter-0 .executive-hero{background:#050506!important;border:1px solid var(--lm-rule)!important;border-radius:0!important;box-shadow:none!important}
body .executive-hero-copy{background:rgba(5,5,6,.72)!important;border:1px solid var(--lm-rule)!important;box-shadow:none!important;border-radius:0!important}
body .executive-hero-copy .executive-kicker,body .executive-hero-copy [class*="kicker"]{font-family:var(--lm-mono)!important;color:var(--lm-accent)!important}
body .executive-tags span,body [class*="executive-tag"]{border:1px solid var(--lm-rule)!important;background:transparent!important;color:var(--lm-muted)!important;border-radius:0!important;font-family:var(--lm-mono)!important}
/* capítulos: tipografía, color y fondos unificados */
body .chapter-panel :is(h1,h2,h3,h4,h5,h6,[class*="title"],[class*="heading"],[class*="cover"] strong,[class*="stamp"],.chapter-tag){font-family:var(--lm-display)!important;text-shadow:none!important}
body .chapter-panel :is(h2,h3,h4){color:var(--lm-ink)!important}
body .chapter-panel :is(h2,h3) span,body .chapter-panel :is(h2,h3) em{color:var(--lm-accent)!important}
body .chapter-panel *{text-shadow:none!important}
body .chapter-panel :is([class*="cover"],[class*="hero"],[class*="intro"]){background-image:none!important}
body .chapter-panel :is([class*="cover"]),body .chapter-panel [class*="-hero"]{background-color:#050506!important;border-radius:0!important}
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
body .chapter-cover,body .collab-cover,body .origin-editorial-cover{background:#050506!important;background-image:none!important;border-bottom:1px solid var(--lm-rule)!important;box-shadow:none!important}
body .chapter-cover h2,body .chapter-cover-copy h2,body .collab-cover h2{color:var(--lm-ink)!important;font-size:clamp(2.2rem,6vw,4.4rem)!important;line-height:1!important}
body .chapter-cover-copy,body .collab-cover-copy{text-align:left!important;margin-left:0!important}
body :is(.roster-v3-filters,.roster-filters,.stats-filters,.collab-filters){background:var(--lm-panel)!important;border:1px solid var(--lm-rule)!important;border-radius:0!important}
body [class*="chip"],body [class*="pill"],body [class*="badge"]:not(.mk-badge){border-radius:0!important;font-family:var(--lm-mono)!important}
/* tarjetas del roster: datos sobre fondo oscuro */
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

/* Roster unificado: ocho carnets, cuatro por fila en escritorio. */
#chapter-2 .lm-roster-grid:not(.roster-v3-groups){display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:clamp(12px,1.6vw,22px)!important;align-items:stretch}
#chapter-2 .lm-roster-grid.roster-v3-groups{display:block!important;width:100%!important;max-width:none!important}
#chapter-2 .roster-v3-group{width:100%!important;max-width:none!important}
#chapter-2 .roster-v3-group-grid{width:100%!important}
#chapter-2 .lm-roster-card{display:flex!important;flex-direction:column!important;min-width:0!important;padding:0!important;overflow:hidden!important;text-align:left!important;background:#090b0f!important;border:1px solid #272d38!important;border-radius:12px!important;color:var(--lm-ink)!important;cursor:pointer!important;transition:border-color .22s ease,transform .22s ease,box-shadow .22s ease!important}
#chapter-2 .lm-roster-card:hover,#chapter-2 .lm-roster-card:focus-visible{border-color:var(--creator-color,var(--lm-accent))!important;box-shadow:0 0 0 1px var(--creator-color,var(--lm-accent)),0 12px 32px rgba(0,0,0,.28)!important;transform:translateY(-2px)}
#chapter-2 .lm-roster-card .comic-roster-photo{display:block!important;position:relative!important;aspect-ratio:4/5!important;min-height:0!important;overflow:hidden!important;background:#11151d!important}
#chapter-2 .lm-roster-card .comic-roster-photo img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center 18%!important;filter:grayscale(1) brightness(.86)!important;transition:filter .28s ease,transform .35s ease!important}
#chapter-2 .lm-roster-card:hover .comic-roster-photo img,#chapter-2 .lm-roster-card:focus-visible .comic-roster-photo img{filter:grayscale(0) brightness(1)!important;transform:scale(1.025)}
#chapter-2 .lm-roster-card .comic-roster-photo-shade{position:absolute!important;inset:35% 0 0!important;background:linear-gradient(180deg,transparent,rgba(0,0,0,.82))!important;pointer-events:none}
#chapter-2 .lm-roster-card .comic-roster-photo-copy{position:absolute!important;inset:auto 14px 13px!important;display:block!important;color:#fff!important}
#chapter-2 .lm-roster-card .comic-roster-photo-copy strong{display:block!important;font-family:var(--lm-display)!important;font-size:clamp(1.2rem,1.7vw,1.8rem)!important;font-weight:800!important;line-height:1!important;letter-spacing:.035em!important;text-shadow:0 2px 12px #000!important}
#chapter-2 .lm-roster-card-info{display:flex!important;flex:1!important;flex-direction:column!important;gap:10px!important;padding:12px 14px 14px!important}
#chapter-2 .lm-roster-role{align-self:flex-start!important;padding:3px 7px!important;border:1px solid #3a424f!important;color:var(--lm-muted)!important;font:700 .62rem/1.3 var(--lm-mono)!important;letter-spacing:.1em!important}
#chapter-2 .lm-roster-card-metrics{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
#chapter-2 .lm-roster-metric{display:flex!important;min-width:0!important;flex-direction:column!important;gap:4px!important}
#chapter-2 .lm-roster-metric small{color:var(--lm-muted)!important;font:600 .62rem/1.25 var(--lm-mono)!important;letter-spacing:.06em!important}
#chapter-2 .lm-roster-metric strong{color:#fff!important;font:800 clamp(1.05rem,1.5vw,1.4rem)/1.1 var(--lm-display)!important;font-variant-numeric:tabular-nums!important}
#chapter-2 .lm-roster-card.is-live{border-color:#e64d59!important}
#chapter-2 .lm-roster-card .roster-selector-tile-live{position:absolute!important;top:10px!important;left:10px!important;z-index:2!important;padding:5px 8px!important;background:#b51f2b!important;color:#fff!important;font:700 .62rem var(--lm-mono)!important;letter-spacing:.08em!important}
@media(max-width:900px){#chapter-2 .lm-roster-grid:not(.roster-v3-groups){grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:420px){
#chapter-2 .lm-roster-grid{gap:10px!important}
#chapter-2 .lm-roster-card-info{padding:10px!important}
#chapter-2 .lm-roster-card-metrics{grid-template-columns:minmax(0,1fr)!important;gap:5px!important}
#chapter-2 .lm-roster-metric{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:baseline!important;gap:4px!important;min-width:0!important}
#chapter-2 .lm-roster-metric small{font-size:.5rem!important;white-space:nowrap!important;word-break:normal!important;overflow-wrap:normal!important;min-width:0!important}
#chapter-2 .lm-roster-metric strong{font-size:.96rem!important;white-space:nowrap!important;overflow-wrap:normal!important}
#chapter-2 .lm-roster-role{max-width:none!important;min-width:0!important;white-space:nowrap!important;overflow-wrap:normal!important;word-break:normal!important;flex:none!important;font-size:.5rem!important;letter-spacing:0!important}
#chapter-2 .lm-roster-card .comic-roster-photo-copy{inset:auto 8px 9px!important}
#chapter-2 .lm-roster-card .comic-roster-photo-copy strong{font-size:clamp(.88rem,3.6vw,1rem)!important;letter-spacing:0!important;overflow-wrap:normal!important;word-break:normal!important}
}
@media(hover:none){#chapter-2 .lm-roster-card .comic-roster-photo img{filter:grayscale(0) brightness(1)!important}}
@media(prefers-reduced-motion:reduce){#chapter-2 .lm-roster-card,#chapter-2 .lm-roster-card .comic-roster-photo img{transition:none!important}#chapter-2 .lm-roster-card:hover{transform:none!important}}

/* Roster unificado: carnets de Inicio con la misma fuente y comportamiento que el Roster. */
#chapter-0 .lm-roster-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:clamp(12px,1.6vw,22px)!important;align-items:stretch}
#chapter-0 .lm-roster-card{display:flex!important;flex-direction:column!important;min-width:0!important;padding:0!important;overflow:hidden!important;text-align:left!important;background:#090b0f!important;border:1px solid #272d38!important;border-radius:12px!important;color:var(--lm-ink)!important;cursor:pointer!important;transition:border-color .22s ease,transform .22s ease,box-shadow .22s ease!important}
#chapter-0 .lm-roster-card:hover,#chapter-0 .lm-roster-card:focus-visible{border-color:var(--creator-color,var(--lm-accent))!important;box-shadow:0 0 0 1px var(--creator-color,var(--lm-accent)),0 12px 32px rgba(0,0,0,.28)!important;transform:translateY(-2px)}
#chapter-0 .lm-roster-card .comic-roster-photo{display:block!important;position:relative!important;aspect-ratio:4/5!important;min-height:0!important;overflow:hidden!important;background:#11151d!important}
#chapter-0 .lm-roster-card .comic-roster-photo img{display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center 18%!important;filter:grayscale(1) brightness(.86)!important;transition:filter .28s ease,transform .35s ease!important}
#chapter-0 .lm-roster-card:hover .comic-roster-photo img,#chapter-0 .lm-roster-card:focus-visible .comic-roster-photo img{filter:grayscale(0) brightness(1)!important;transform:scale(1.025)}
#chapter-0 .lm-roster-card .comic-roster-photo-shade{position:absolute!important;inset:35% 0 0!important;background:linear-gradient(180deg,transparent,rgba(0,0,0,.82))!important;pointer-events:none}
#chapter-0 .lm-roster-card .comic-roster-photo-copy{position:absolute!important;inset:auto 14px 13px!important;display:block!important;color:#fff!important}
#chapter-0 .lm-roster-card .comic-roster-photo-copy strong{display:block!important;font-family:var(--lm-display)!important;font-size:clamp(1.2rem,1.7vw,1.8rem)!important;font-weight:800!important;line-height:1!important;letter-spacing:.035em!important;text-shadow:0 2px 12px #000!important}
#chapter-0 .lm-roster-card-info{display:flex!important;flex:1!important;flex-direction:column!important;gap:10px!important;padding:12px 14px 14px!important}
#chapter-0 .lm-roster-role{align-self:flex-start!important;padding:3px 7px!important;border:1px solid #3a424f!important;color:var(--lm-muted)!important;font:700 .62rem/1.3 var(--lm-mono)!important;letter-spacing:.1em!important}
#chapter-0 .lm-roster-card-metrics{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
#chapter-0 .lm-roster-metric{display:flex!important;min-width:0!important;flex-direction:column!important;gap:4px!important}
#chapter-0 .lm-roster-metric small{color:var(--lm-muted)!important;font:600 .62rem/1.25 var(--lm-mono)!important;letter-spacing:.06em!important}
#chapter-0 .lm-roster-metric strong{color:#fff!important;font:800 clamp(1.05rem,1.5vw,1.4rem)/1.1 var(--lm-display)!important;font-variant-numeric:tabular-nums!important}
#chapter-0 .lm-roster-card.is-live{border-color:#e64d59!important}
#chapter-0 .lm-roster-card .roster-selector-tile-live{position:absolute!important;top:10px!important;left:10px!important;z-index:2!important;padding:5px 8px!important;background:#b51f2b!important;color:#fff!important;font:700 .62rem var(--lm-mono)!important;letter-spacing:.08em!important}
@media(max-width:900px){#chapter-0 .lm-roster-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:420px){#chapter-0 .lm-roster-grid{gap:10px!important}#chapter-0 .lm-roster-card-info{padding:10px!important}#chapter-0 .lm-roster-card-metrics{gap:7px!important}#chapter-0 .lm-roster-metric small{font-size:.56rem!important}#chapter-0 .lm-roster-metric strong{font-size:1.05rem!important}}
@media(hover:none){#chapter-0 .lm-roster-card .comic-roster-photo img{filter:grayscale(0) brightness(1)!important}}
@media(prefers-reduced-motion:reduce){#chapter-0 .lm-roster-card,#chapter-0 .lm-roster-card .comic-roster-photo img{transition:none!important}#chapter-0 .lm-roster-card:hover{transform:none!important}}



#chapter-0 .home-roster-showcase{margin:clamp(28px,4vw,56px) 0;padding:clamp(20px,3.5vw,38px);background:#080b10;border:1px solid #252c36;border-radius:12px}
#chapter-0 .home-roster-showcase>.executive-section-heading{max-width:760px;margin-bottom:18px}
#chapter-0 .home-roster-showcase>.executive-text-link{margin-top:18px}
#chapter-0 .home-roster-showcase .lm-roster-grid{margin-top:0}
/* Portada: collage de los ocho retratos oficiales, sin crear una falsa fotografía grupal. */
#chapter-0 .executive-hero-banner{display:block!important;position:relative!important;overflow:hidden!important;aspect-ratio:1.9!important;min-height:0!important;background:#07090d!important;border:1px solid #252c36!important}
#chapter-0 .lm-home-portrait-collage{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr))!important;gap:3px!important;width:100%!important;height:100%!important;min-height:0!important;background:#07090d!important}
#chapter-0 .lm-home-portrait{position:relative!important;display:block!important;min-width:0!important;min-height:0!important;overflow:hidden!important;background-color:#10141c!important;background-size:cover!important;background-position:center 28%!important;border-bottom:3px solid var(--creator-color,var(--lm-accent))!important;filter:saturate(.86)!important}
#chapter-0 .lm-home-portrait::after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(180deg,transparent,rgba(0,0,0,.24))!important;pointer-events:none}
#chapter-0 .lm-home-portrait--moriartys{background-image:url("assets/carnet/DemuianCarnet.jpg")!important}
#chapter-0 .lm-home-portrait--rod3r1k{background-image:url("assets/carnet/rod3r1k.jpg")!important}
#chapter-0 .lm-home-portrait--lady{background-image:url("assets/carnet/LadyCarnet.jpg")!important}
#chapter-0 .lm-home-portrait--ardipii{background-image:url("assets/carnet/ardipii.jpg")!important}
#chapter-0 .lm-home-portrait--akuma{background-image:url("assets/carnet/Akuma_dark.jpg")!important}
#chapter-0 .lm-home-portrait--dave{background-image:url("assets/carnet/nexus.jpg")!important}
#chapter-0 .lm-home-portrait--pato{background-image:url("assets/carnet/oratoris.jpg")!important}
#chapter-0 .lm-home-portrait--habitos{background-image:url("assets/carnet/habitos.jpg")!important}
@media(max-width:640px){#chapter-0 .executive-hero-banner{aspect-ratio:1.25!important}#chapter-0 .lm-home-portrait-collage{gap:2px!important}}
@media(prefers-reduced-motion:reduce){#chapter-0 .lm-home-portrait{filter:none!important}}

/* Comparativas de industria: única ubicación pública, dentro de Estadísticas. */
#chapter-3 .stats-market-context .alliance-market-benchmark{background:#090c11!important;color:var(--lm-ink)!important;border:1px solid var(--lm-rule)!important;border-radius:12px!important}
#chapter-3 .stats-market-context .alliance-benchmark-label{background:#161e29!important;color:var(--lm-accent)!important}
#chapter-3 .stats-market-context .alliance-market-stat{background:#10151c!important;border:1px solid var(--lm-rule)!important;color:var(--lm-ink)!important}
#chapter-3 .stats-market-context .alliance-market-stat strong,#chapter-3 .stats-market-context .alliance-market-stat span,#chapter-3 .stats-market-context .alliance-market-stat small{color:var(--lm-ink)!important}
#chapter-3 .stats-market-context .alliance-market-stat small,#chapter-3 .stats-market-context .alliance-market-label{color:var(--lm-muted)!important}
#chapter-3 .stats-market-context .alliance-market-stat-accent{border-color:var(--lm-accent)!important;background:#131b25!important}
#chapter-3 .stats-market-context .alliance-market-reading>div{background:#10151c!important;border:1px solid var(--lm-rule)!important;color:var(--lm-ink)!important}
#chapter-3 .stats-market-context .alliance-market-reading p,#chapter-3 .stats-market-context .alliance-market-caveat{color:var(--lm-muted)!important}
#chapter-3 .stats-market-context a{color:var(--lm-accent)!important}
#chapter-3 .stats-market-context{scroll-margin-top:104px}
/* Comunidad y Alianzas es un solo capítulo; el bloque de alianzas conserva anclas históricas. */
#chapter-9 .community-alliance-divider{margin:clamp(34px,5vw,64px) 0 18px;padding:24px clamp(18px,3vw,32px);border-top:1px solid var(--lm-rule);border-bottom:1px solid var(--lm-rule);background:linear-gradient(110deg,#0b0e13,#080a0e)}
#chapter-9 .community-alliance-divider h3{margin:10px 0;color:var(--lm-ink);font-family:var(--lm-display);font-size:clamp(1.7rem,3vw,2.6rem);line-height:1.05}
#chapter-9 .community-alliance-divider p{max-width:760px;color:var(--lm-muted)}
#chapter-9 .community-alliance-content{margin-top:18px}
#chapter-9 .community-alliance-content .alliance-hero{scroll-margin-top:96px}
#chapter-9 .community-alliance-content .chapter-tag{font-family:var(--lm-mono)}
@media(max-width:640px){#chapter-9 .community-alliance-divider{padding:20px 14px}}
/* Ficha única por juego: las sesiones, participantes, POV y clips viven dentro de la misma tarjeta. */
#chapter-12 .arsenal-game-sessions{margin-top:16px;border:1px solid var(--lm-rule);background:#080a0e}
#chapter-12 .arsenal-game-sessions>summary{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;list-style:none;font:700 .68rem var(--lm-mono);letter-spacing:.08em;color:var(--lm-ink)}
#chapter-12 .arsenal-game-sessions>summary::-webkit-details-marker{display:none}
#chapter-12 .arsenal-game-sessions>summary strong{color:var(--lm-accent);font-size:.62rem;text-align:right}
#chapter-12 .arsenal-game-session-list{padding:0 14px 14px}
#chapter-12 .arsenal-game-session{padding:16px 0;border-top:1px solid var(--lm-rule)}
#chapter-12 .arsenal-game-session>header{display:flex;justify-content:space-between;gap:12px;color:var(--lm-muted);font:600 .68rem var(--lm-mono)}
#chapter-12 .arsenal-game-session>header strong{color:var(--lm-accent)}
#chapter-12 .arsenal-game-session>p{margin:10px 0;color:#c7ced8;font-size:.92rem}
#chapter-12 .arsenal-game-session h5{margin:14px 0 7px;color:var(--lm-muted);font:700 .62rem var(--lm-mono);letter-spacing:.1em}
#chapter-12 .arsenal-session-participants{display:flex;flex-wrap:wrap;gap:7px;padding:0;list-style:none}
#chapter-12 .arsenal-session-participants li{display:flex;flex-direction:column;gap:2px;padding:7px 9px;background:var(--lm-panel);border:1px solid var(--lm-rule)}
#chapter-12 .arsenal-session-participants li strong{font-size:.78rem}
#chapter-12 .arsenal-session-participants li small{font: .58rem var(--lm-mono);color:var(--lm-muted)}
#chapter-12 .arsenal-session-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
#chapter-12 .arsenal-session-link{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 10px;background:var(--lm-panel);border:1px solid var(--lm-rule);text-decoration:none;font-size:.76rem}
#chapter-12 .arsenal-session-link strong{color:var(--lm-accent);font:700 .6rem var(--lm-mono);white-space:nowrap}
#chapter-12 .arsenal-session-source{display:inline-block;margin-top:10px;color:var(--lm-muted);font: .6rem var(--lm-mono)}
@media(max-width:560px){#chapter-12 .arsenal-session-links{grid-template-columns:1fr}#chapter-12 .arsenal-game-session>header{flex-direction:column;gap:4px}}

/* Portada · collage horizontal para mantener el título y los accesos en el primer pliegue. */
#chapter-0 .executive-hero-banner{aspect-ratio:6/1!important}
#chapter-0 .lm-home-portrait-collage{grid-template-columns:repeat(8,minmax(0,1fr))!important;grid-template-rows:minmax(0,1fr)!important}
@media(max-width:900px){
  #chapter-0 .executive-hero-banner{aspect-ratio:2.35/1!important}
  #chapter-0 .lm-home-portrait-collage{grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr))!important}
}
@media(max-width:640px){
  #chapter-0 .executive-hero-banner{aspect-ratio:1.9/1!important}
}

`;(document.head||document.documentElement).appendChild(s);})();
