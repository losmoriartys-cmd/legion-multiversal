/* LEGIÓN MULTIVERSAL · reconstrucción de experiencia Base44
 * Implementa la arquitectura visual y mecánica de las referencias adjuntas.
 * Las fuentes canónicas, los motores de datos y los expedientes existentes se conservan.
 */
(() => {
  "use strict";

  const home = document.getElementById("chapter-0");
  const header = document.querySelector("body > header");
  const footer = document.querySelector(".site-technical-footer");
  if (!home || !header || document.getElementById("lm-product-experience")) return;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const list = value => Array.isArray(value) ? value : [];
  const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[ch]);
  const fmt = (value, digits = 0) => value === null || value === undefined || value === ""
    ? "—"
    : Number.isFinite(Number(value))
      ? Number(value).toLocaleString("es-AR", { maximumFractionDigits: digits })
      : "—";
  const metricValue = (metrics, key) => {
    const found = list(metrics).find(item => item && (
      item.key === key || String(item.metric_id || "").endsWith(":" + key)
    ));
    return found && typeof found.value === "number" ? found.value : null;
  };
  const loadJson = path => {
    const shared = window.LegionCreatorProfiles && window.LegionCreatorProfiles.sharedJson;
    if (shared) return shared(path);
    return fetch(path, { cache:"no-store" }).then(response => {
      if (!response.ok) throw new Error("No se pudo cargar " + path + " (" + response.status + ").");
      return response.json();
    });
  };

  const style = document.createElement("style");
  style.id = "lm-product-experience";
  style.textContent = "\n:root{color-scheme:dark;--lm-bg:#08090b;--lm-surface:#101216;--lm-border:rgba(235,242,247,.14);--lm-text:#f3f5f7;--lm-muted:#a3abb4;--lm-accent:#69d9ed;--lm-content:1440px}\nhtml{scroll-behavior:smooth;background:var(--lm-bg)}body{background:#08090b!important;background-image:none!important;color:var(--lm-text)!important;font-family:Inter,\"Roboto Condensed\",Arial,sans-serif!important;font-size:15px!important;line-height:1.55!important;-webkit-font-smoothing:antialiased}body:before{display:none!important}\nbody>header{position:fixed!important;top:0!important;left:0!important;right:0!important;z-index:1000!important;display:block!important;width:100%!important;padding:0 28px!important;background:rgba(8,9,11,.98)!important;border:0!important;border-bottom:1px solid var(--lm-border)!important;box-shadow:none!important;backdrop-filter:none!important;filter:none!important}\nbody>header .header-top{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto!important;align-items:center!important;gap:26px!important;min-height:68px!important;width:100%!important;max-width:var(--lm-content);margin:0 auto!important}\nbody>header .logo-container{display:flex!important;align-items:center!important;gap:11px!important;min-width:160px!important;cursor:pointer;user-select:none}\nbody>header .header-brand-emblem{width:34px!important;height:34px!important;flex:0 0 34px!important;filter:none!important;object-fit:contain!important}\nbody>header .title-group h1{color:#f4f6f8!important;font:800 13px/1.05 Inter,Arial,sans-serif!important;letter-spacing:.17em!important;text-shadow:none!important}\nbody>header .title-group p{margin-top:4px!important;color:#707983!important;font:700 8px/1.1 Inter,Arial,sans-serif!important;letter-spacing:.3em!important}\nbody>header .sound-toggle{display:none!important}\nbody>header .primary-navigation{display:flex!important;align-items:center!important;justify-content:center!important;flex-wrap:nowrap!important;gap:clamp(14px,2.25vw,34px)!important;width:100%!important;min-width:0!important;margin:0!important;padding:0!important;overflow:visible!important;background:transparent!important}\nbody>header .primary-navigation .nav-btn{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;min-height:68px!important;padding:0 1px!important;color:#929aa3!important;background:transparent!important;border:0!important;border-bottom:2px solid transparent!important;border-radius:0!important;box-shadow:none!important;transform:none!important;text-shadow:none!important;font:800 9px/1 Inter,Arial,sans-serif!important;letter-spacing:.19em!important;text-transform:uppercase!important;white-space:nowrap!important}\nbody>header .primary-navigation .nav-btn:hover,body>header .primary-navigation .nav-btn:focus-visible,body>header .primary-navigation .nav-btn.active,body>header .primary-navigation .nav-btn[aria-current=page]{color:#f5f7f8!important;background:transparent!important;border-bottom-color:var(--lm-accent)!important}\nbody>header .lm-brand-cta{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-width:130px;min-height:38px;padding:0 17px!important;color:#061014!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;border-radius:0!important;font:800 9px/1 Inter,Arial,sans-serif!important;letter-spacing:.18em!important;text-transform:uppercase!important;text-decoration:none!important;white-space:nowrap!important;cursor:pointer}\nbody>header .lm-brand-cta:hover{background:#a8edf7!important;border-color:#a8edf7!important}body>header #mission-progress-trigger{display:none!important}\nbody>header .primary-navigation .nav-btn:focus-visible,body>header .lm-brand-cta:focus-visible,body>header .logo-container:focus-visible{outline:2px solid var(--lm-accent)!important;outline-offset:4px!important}\n#main-content{max-width:none!important;margin:0!important;padding:0!important}\n.chapter-panel{display:none;width:min(100%,var(--lm-content))!important;max-width:var(--lm-content)!important;margin:0 auto!important;padding:clamp(30px,4vw,58px) clamp(18px,3.4vw,50px)!important;color:var(--lm-text)!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;animation:none!important;scroll-margin-top:84px!important}\n.chapter-panel.active{display:block}.chapter-panel>.chapter-tag{position:static!important;display:block!important;width:max-content!important;margin:0 0 15px!important;padding:0!important;color:var(--lm-accent)!important;background:transparent!important;border:0!important;box-shadow:none!important;transform:none!important;font:800 9px/1.4 Inter,Arial,sans-serif!important;letter-spacing:.25em!important}\n.chapter-panel h2.comic-title,.chapter-panel h2,.chapter-panel h3,.chapter-panel h4{color:var(--lm-text);text-shadow:none!important}.chapter-panel .comic-title{font:850 clamp(32px,5vw,64px)/.98 Inter,Arial,sans-serif!important;letter-spacing:-.055em!important;text-transform:uppercase}.chapter-panel p{color:#b7bec6}.chapter-panel a{text-underline-offset:4px}\n.chapter-panel button:focus-visible,.chapter-panel a:focus-visible,.chapter-panel input:focus-visible,.chapter-panel textarea:focus-visible,.chapter-panel select:focus-visible{outline:2px solid var(--lm-accent)!important;outline-offset:3px!important}\n#chapter-0{width:100%!important;max-width:none!important;min-height:0!important;padding:0!important;margin:0!important;background:#08090b!important}#chapter-0 .chapter-tag{display:none!important}\n.lm-home-hero{position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);align-items:center;width:100%;min-height:clamp(510px,49vw,660px);overflow:hidden;padding:clamp(52px,7vw,108px) max(5vw,calc((100vw - var(--lm-content))/2));isolation:isolate;border-bottom:1px solid var(--lm-border);background:linear-gradient(90deg,#08090b 0%,rgba(8,9,11,.98) 35%,rgba(8,9,11,.72) 58%,rgba(8,9,11,.28) 100%),radial-gradient(ellipse at 82% 38%,rgba(72,139,164,.13),transparent 38%),#08090b}\n.lm-home-hero:after{content:\"\";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.26;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:52px 52px}\n.lm-home-copy{position:relative;z-index:2;width:min(100%,850px)}.lm-eyebrow{display:inline-flex;align-items:center;gap:9px;margin-bottom:28px;color:var(--lm-accent);font:800 9px/1.4 Inter,Arial,sans-serif;letter-spacing:.25em}.lm-eyebrow:before{content:\"\";width:6px;height:6px;border-radius:50%;background:var(--lm-accent);box-shadow:0 0 12px rgba(105,217,237,.6)}\n.lm-home-title{max-width:820px;margin:0 0 28px!important;color:#f6f7f8!important;font:900 clamp(48px,5.7vw,82px)/.9 Inter,Arial,sans-serif!important;letter-spacing:-.075em!important;text-transform:uppercase}.lm-home-title span{display:block;color:var(--lm-accent)!important}\n.lm-home-lead{max-width:570px;margin:0 0 31px!important;color:#c0c6cc!important;font:400 clamp(15px,1.2vw,18px)/1.72 Inter,Arial,sans-serif!important}.lm-home-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px}\n.lm-action-primary,.lm-action-secondary{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:48px;padding:0 21px;border:1px solid rgba(235,242,247,.24);border-radius:0;color:#eef2f5;background:transparent;text-decoration:none;font:800 9px/1 Inter,Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;cursor:pointer}\n.lm-action-primary{color:#061014;background:var(--lm-accent);border-color:var(--lm-accent)}.lm-action-primary:hover{background:#a8edf7;border-color:#a8edf7}.lm-action-secondary:hover{color:var(--lm-accent);border-color:var(--lm-accent)}\n.lm-home-art{position:absolute;z-index:0;inset:0 0 0 38%;display:flex;justify-content:flex-end;align-items:stretch;pointer-events:none;overflow:hidden}.lm-home-art img{display:block;width:min(100%,1000px);height:100%;object-fit:cover;object-position:center 26%;opacity:.48;filter:saturate(.68) contrast(1.06);mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.25) 18%,#000 56%)}\n.lm-home-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));max-width:var(--lm-content);margin:0 auto;border-bottom:1px solid var(--lm-border)}.lm-home-kpi{min-width:0;padding:26px clamp(14px,2vw,30px) 28px;border-right:1px solid var(--lm-border)}.lm-home-kpi:last-child{border-right:0}\n.lm-home-kpi small{display:block;margin-bottom:12px;color:#747d86;font:800 8px/1.4 Inter,Arial,sans-serif;letter-spacing:.19em;text-transform:uppercase}.lm-home-kpi strong{display:block;color:#f4f6f8;font:850 clamp(25px,3vw,38px)/1 Inter,Arial,sans-serif;letter-spacing:-.055em;font-variant-numeric:tabular-nums}.lm-home-kpi em{display:block;margin-top:8px;color:#77818b;font:400 10px/1.45 Inter,Arial,sans-serif;font-style:normal}\n.lm-home-ticker{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 22px;padding:15px max(5vw,calc((100vw - var(--lm-content))/2));border-bottom:1px solid var(--lm-border);background:#0b0d10}.lm-home-ticker span{display:inline-flex;align-items:center;gap:9px;color:#8d98a2;font:800 8px/1.4 Inter,Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase}.lm-home-ticker span:before{content:\"\";width:4px;height:4px;background:var(--lm-accent);border-radius:50%}\n.lm-home-live{max-width:var(--lm-content);margin:26px auto 0!important;padding:0 clamp(18px,3.4vw,50px)}.lm-home-live .home-live-strip{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:18px!important;padding:18px 20px!important;border:1px solid var(--lm-border)!important;border-left:2px solid var(--lm-accent)!important;background:#0e1115!important;box-shadow:none!important}.lm-home-live .home-live-copy strong{color:#f2f5f7!important;font:800 10px/1.4 Inter,Arial,sans-serif!important;letter-spacing:.17em!important}.lm-home-live .home-live-copy span,.lm-home-live .home-live-copy small{color:#98a2ab!important}\n.lm-editorial-acts{display:grid;gap:clamp(42px,6vw,78px);max-width:var(--lm-content);margin:0 auto;padding:clamp(46px,6vw,80px) clamp(18px,3.4vw,50px) 80px}\n.lm-section-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin:0 0 23px;padding-bottom:15px;border-bottom:1px solid var(--lm-border)}.lm-section-head>div{min-width:0}.lm-section-head small{display:block;margin-bottom:10px;color:var(--lm-accent);font:800 8px/1.4 Inter,Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase}.lm-section-head h3{margin:0!important;color:#f4f6f8!important;font:850 clamp(24px,3vw,40px)/1 Inter,Arial,sans-serif!important;letter-spacing:-.045em!important}.lm-section-head p{max-width:470px;margin:0!important;color:#8f99a3!important;font:400 12px/1.6 Inter,Arial,sans-serif!important}\n.lm-roster-rail{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.lm-roster-card{--creator-color:#69d9ed;display:flex;min-width:0;flex-direction:column;overflow:hidden;border:1px solid var(--lm-border);border-bottom:2px solid var(--creator-color);background:#0e1115;color:#f1f4f6;text-decoration:none}.lm-roster-card:hover,.lm-roster-card:focus-visible{border-color:var(--creator-color);transform:translateY(-3px);background:#14181d}.lm-roster-media{position:relative;display:block;overflow:hidden;background:#090a0d}.lm-roster-card img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:center 22%;filter:grayscale(1) contrast(1.05);transition:filter .22s ease,transform .28s ease}.lm-roster-card:hover img,.lm-roster-card:focus-visible img{filter:none;transform:scale(1.025)}\n.lm-roster-badges{position:absolute;top:7px;left:7px;display:flex;flex-direction:column;gap:4px}.lm-roster-badge{padding:4px 6px;color:#e9eef2;background:rgba(5,7,9,.88);border-left:2px solid var(--creator-color);font:800 7px/1.1 Inter,Arial,sans-serif;letter-spacing:.11em}.lm-roster-card-copy{display:grid;gap:4px;padding:10px}.lm-roster-card-copy strong{color:#f4f6f8;font:850 12px/1.2 Inter,Arial,sans-serif}.lm-roster-card-copy small{color:#818b95;font:700 7px/1.4 Inter,Arial,sans-serif;letter-spacing:.1em}.lm-roster-data{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px;padding-top:8px;border-top:1px solid var(--lm-border)}.lm-roster-data small{display:block;color:#69737d;font:700 6px/1.2 Inter,Arial,sans-serif}.lm-roster-data b{color:var(--creator-color);font:800 12px/1.2 Inter,Arial,sans-serif;font-variant-numeric:tabular-nums}\n.lm-home-acts-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.lm-home-act{display:flex;flex-direction:column;min-height:218px;padding:22px;border:1px solid var(--lm-border);background:linear-gradient(145deg,#12161b,#0a0c0e)}.lm-home-act>small{color:var(--lm-accent);font:800 8px/1.4 Inter,Arial,sans-serif;letter-spacing:.2em}.lm-home-act h4{margin:15px 0 8px!important;color:#f4f6f8!important;font:850 20px/1.1 Inter,Arial,sans-serif!important}.lm-home-act p{margin:0 0 17px!important;color:#929ca6!important;font:400 11px/1.55 Inter,Arial,sans-serif!important}.lm-home-act nav{display:flex;flex-wrap:wrap;gap:7px;margin-top:auto}.lm-home-act nav button{padding:7px 9px;color:#c3cbd2;background:#11151a;border:1px solid var(--lm-border);font:800 7px/1.2 Inter,Arial,sans-serif;letter-spacing:.09em;cursor:pointer}.lm-home-act nav button:hover{color:var(--lm-accent);border-color:var(--lm-accent)}\n.lm-session-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.lm-session-card{min-width:0;overflow:hidden;border:1px solid var(--lm-border);background:#0e1115}.lm-session-art{position:relative;display:block;height:150px;background:#151a20;overflow:hidden}.lm-session-art img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.75)}.lm-session-art span{position:absolute;top:10px;left:10px;padding:5px 7px;color:#e6ebef;background:rgba(8,9,11,.86);font:800 7px/1 Inter,Arial,sans-serif;letter-spacing:.15em}.lm-session-copy{display:grid;gap:8px;padding:15px}.lm-session-copy h4{margin:0!important;color:#f5f6f7!important;font:850 16px/1.15 Inter,Arial,sans-serif!important}.lm-session-copy p{margin:0!important;color:#929da7!important;font:400 10px/1.5 Inter,Arial,sans-serif!important}.lm-session-copy small{color:#69747e;font:700 7px/1.3 Inter,Arial,sans-serif;letter-spacing:.14em}.lm-session-copy a{width:max-content;color:var(--lm-accent);font:800 8px/1.2 Inter,Arial,sans-serif;letter-spacing:.12em;text-decoration:none}\n.lm-footer{width:100%;padding:46px max(5vw,calc((100vw - var(--lm-content))/2)) 25px;border-top:1px solid var(--lm-border);background:#090a0c}.lm-footer-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:28px;padding-bottom:36px}.lm-footer-brand strong{display:block;color:#f1f4f6;font:900 15px/1.1 Inter,Arial,sans-serif;letter-spacing:.2em}.lm-footer-brand p{max-width:280px;color:#818c96;font:400 11px/1.6 Inter,Arial,sans-serif}.lm-footer h4{margin:0 0 12px!important;color:#707b85!important;font:800 8px/1.2 Inter,Arial,sans-serif!important;letter-spacing:.2em;text-transform:uppercase}.lm-footer-links{display:grid;gap:9px}.lm-footer-links button,.lm-footer-links a{width:max-content;max-width:100%;padding:0;color:#bdc5cc;background:transparent;border:0;text-align:left;text-decoration:none;font:500 11px/1.4 Inter,Arial,sans-serif;cursor:pointer}.lm-footer-links button:hover,.lm-footer-links a:hover{color:var(--lm-accent)}.lm-footer-wordmark{padding:25px 0 20px;border-top:1px solid var(--lm-border);color:transparent;-webkit-text-stroke:1px rgba(220,230,237,.23);font:900 clamp(36px,8vw,105px)/.88 Inter,Arial,sans-serif;letter-spacing:-.08em;white-space:nowrap;overflow:hidden}.lm-footer-bottom{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-top:17px;border-top:1px solid var(--lm-border);color:#69737d;font:700 7px/1.5 Inter,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase}\n/* Roster y expedientes */\n#chapter-2 .comic-roster-heading{display:flex;justify-content:space-between;align-items:end;gap:20px;margin:0 0 25px!important;padding-bottom:18px;border-bottom:1px solid var(--lm-border)}#chapter-2 .comic-roster-heading h2,#chapter-2 .comic-roster-heading h3{color:#f3f5f7!important;font:850 clamp(30px,4vw,52px)/1 Inter,Arial,sans-serif!important;letter-spacing:-.055em}#chapter-2 .comic-roster-heading p{max-width:430px;color:#929ca6!important;font:400 12px/1.6 Inter,Arial,sans-serif!important}\n#chapter-2 .roster-v3-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid var(--lm-border);margin:0 0 20px!important}#chapter-2 .roster-v3-kpi{padding:15px;border-right:1px solid var(--lm-border);background:#0d1013!important}#chapter-2 .roster-v3-kpi:last-child{border-right:0}#chapter-2 .roster-v3-kpi small{color:#76818b!important;letter-spacing:.16em}#chapter-2 .roster-v3-kpi b{color:#f3f5f7!important;font:850 23px/1.1 Inter,Arial,sans-serif!important}\n#chapter-2 .roster-v3-toolbar{display:grid!important;grid-template-columns:minmax(220px,1.6fr) repeat(3,minmax(120px,.7fr)) auto!important;gap:10px!important;align-items:end!important;margin:0 0 27px!important;padding:14px!important;border:1px solid var(--lm-border)!important;background:#0d1013!important}#chapter-2 .roster-v3-toolbar label{color:#7f8992!important;font:800 8px/1.3 Inter,Arial,sans-serif!important;letter-spacing:.15em!important}#chapter-2 .roster-v3-toolbar input,#chapter-2 .roster-v3-toolbar select{display:block;width:100%;min-height:39px;margin-top:7px;padding:8px 10px;color:#e8edf1!important;background:#090b0e!important;border:1px solid var(--lm-border)!important;border-radius:0!important;font:500 11px Inter,Arial,sans-serif!important}#chapter-2 .roster-v3-count{color:#8e98a2!important;font:700 8px/1.4 Inter,Arial,sans-serif!important}\n#chapter-2 .roster-v3-group{margin:0 0 36px!important}#chapter-2 .roster-v3-group>h3{color:#f2f5f7!important;font:850 20px/1.1 Inter,Arial,sans-serif!important}#chapter-2 .roster-v3-group>p{color:#89939d!important;font:400 11px/1.5 Inter,Arial,sans-serif!important}\n#chapter-2 .roster-v3-group-grid,.comic-roster-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important;margin-top:16px!important}#chapter-2 .comic-roster-card{--creator-color:var(--lm-accent);min-width:0!important;overflow:hidden!important;border:1px solid var(--lm-border)!important;border-bottom:2px solid var(--creator-color)!important;border-radius:0!important;background:#0e1115!important;box-shadow:none!important;transform:none!important}#chapter-2 .comic-roster-card:hover,#chapter-2 .comic-roster-card:focus-within{border-color:var(--creator-color)!important;background:#161a1f!important;transform:translateY(-2px)!important}#chapter-2 .comic-roster-card img,#chapter-2 .roster-card-front img{filter:grayscale(1) contrast(1.05);transition:filter .2s ease,transform .25s ease}#chapter-2 .comic-roster-card:hover img,#chapter-2 .comic-roster-card:focus-within img{filter:none;transform:scale(1.02)}#chapter-2 .comic-roster-card h3,#chapter-2 .comic-roster-card strong{color:#f4f6f8!important;text-shadow:none!important}#chapter-2 .comic-roster-card .roster-card-back{background:#101419!important}\n#hero-profile-page[hidden]{display:none!important}#hero-profile-page.is-active{display:block!important}#hero-profile-page .comic-profile-layout{display:grid!important;grid-template-columns:minmax(270px,38%) minmax(0,1fr)!important;gap:clamp(22px,3.8vw,54px)!important;align-items:start!important;max-width:1320px!important;margin:0 auto!important}#hero-profile-page .comic-profile-sidebar{min-width:0!important}#hero-profile-page .hero-profile-id-image{position:relative;overflow:hidden;border:1px solid var(--lm-border)!important;background:#0d1014!important;box-shadow:none!important}#hero-profile-page .hero-profile-id-image img{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;object-position:center 18%}#hero-profile-page .hero-profile-id-name{padding:16px!important;background:#0d1014!important}#hero-profile-page .hero-profile-id-name small{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.2em}#hero-profile-page .hero-profile-id-name strong{color:#f4f6f8!important;font:900 clamp(24px,3vw,38px)/1 Inter,Arial,sans-serif!important;letter-spacing:-.05em}\n#hero-profile-page .comic-profile-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:0 0 20px;padding-bottom:13px;border-bottom:1px solid var(--lm-border)}#hero-profile-page .comic-profile-breadcrumb{color:#98a2ab!important;background:transparent!important;border:0!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.14em;cursor:pointer}\n#hero-profile-page .hero-profile-metric-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0!important;margin:20px 0!important;border:1px solid var(--lm-border)!important;background:#0c0f12!important}#hero-profile-page .hero-profile-metric{min-width:0;padding:20px!important;border-right:1px solid var(--lm-border)!important;border-bottom:1px solid var(--lm-border)!important;background:transparent!important;box-shadow:none!important}#hero-profile-page .hero-profile-metric:nth-child(2n){border-right:0!important}#hero-profile-page .hero-profile-metric small{color:#77828c!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.18em!important}#hero-profile-page .hero-profile-metric strong{color:#f3f6f8!important;font:850 25px/1.1 Inter,Arial,sans-serif!important;font-variant-numeric:tabular-nums}#hero-profile-page .hero-profile-metric span{color:#87929d!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n#hero-profile-page .hero-profile-tabs{display:flex!important;flex-wrap:wrap!important;gap:5px!important;border-bottom:1px solid var(--lm-border)!important}#hero-profile-page .hero-profile-tabs button{padding:12px 15px!important;color:#919ba5!important;background:transparent!important;border:0!important;border-bottom:2px solid transparent!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.15em}#hero-profile-page .hero-profile-tabs button[aria-selected=true]{color:var(--lm-accent)!important;border-bottom-color:var(--lm-accent)!important}#hero-profile-page .profile-overview-section,#hero-profile-page .profile-sessions-section{padding:18px 0!important;border-bottom:1px solid var(--lm-border)!important}#hero-profile-page .profile-overview-section h4{color:#f0f3f5!important;font:850 14px Inter,Arial,sans-serif!important}\n/* Estadísticas */\n#chapter-3 .impact-hero{display:flex!important;align-items:end!important;justify-content:space-between!important;gap:28px!important;padding:25px 0 30px!important;margin:0 0 32px!important;border:0!important;border-bottom:1px solid var(--lm-border)!important;background:transparent!important;box-shadow:none!important}#chapter-3 .impact-hero-copy{max-width:850px}#chapter-3 .impact-kicker,#chapter-3 .impact-section-heading>span{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.22em!important}#chapter-3 .impact-hero h2{color:#f4f6f8!important;font:900 clamp(34px,5vw,62px)/.95 Inter,Arial,sans-serif!important;letter-spacing:-.06em!important;text-shadow:none!important}#chapter-3 .impact-hero h2 em{color:var(--lm-accent)!important;font-style:normal}#chapter-3 .impact-hero p{max-width:680px;color:#a0aab3!important;font:400 12px/1.7 Inter,Arial,sans-serif!important}#chapter-3 .impact-hero-mark{border:1px solid var(--lm-border)!important;background:#0e1115!important;box-shadow:none!important}#chapter-3 .impact-hero-mark span{color:var(--lm-accent)!important}\n#chapter-3 .impact-kpi-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:0!important;border:1px solid var(--lm-border)!important;background:#0c0e11!important}#chapter-3 .impact-kpi{padding:19px!important;border:0!important;border-right:1px solid var(--lm-border)!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}#chapter-3 .impact-kpi:last-child{border-right:0!important}#chapter-3 .impact-kpi strong{color:#f2f5f7!important;font:850 28px/1.1 Inter,Arial,sans-serif!important}#chapter-3 .impact-kpi span{color:#7f8a94!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.17em!important}#chapter-3 .impact-kpi small{color:#818b95!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n#chapter-3 .impact-section-heading{margin:36px 0 20px!important}#chapter-3 .impact-section-heading h3{margin:10px 0!important;color:#f1f4f6!important;font:850 25px/1.08 Inter,Arial,sans-serif!important;letter-spacing:-.04em}#chapter-3 .impact-section-heading p{max-width:760px;color:#89949e!important;font:400 11px/1.65 Inter,Arial,sans-serif!important}\n#chapter-3 .stats-directory-controls{display:flex!important;align-items:center!important;justify-content:space-between!important;flex-wrap:wrap!important;gap:12px!important;padding:12px 14px!important;border:1px solid var(--lm-border)!important;background:#0d1013!important}#chapter-3 .stats-filter-group{display:flex;flex-wrap:wrap;gap:5px}#chapter-3 .stats-filter,#chapter-3 .stats-sort-control select{padding:9px 12px!important;color:#aab3bb!important;background:#0a0c0f!important;border:1px solid var(--lm-border)!important;border-radius:0!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.11em!important}#chapter-3 .stats-filter.is-active,#chapter-3 .stats-filter[aria-pressed=true]{color:#061014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important}#chapter-3 .stats-sort-control{color:#76818a!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.16em}\n#chapter-3 .stats-channel-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}#chapter-3 .stats-channel-grid>article,#chapter-3 .stats-channel-card{min-width:0;border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0e1115!important;box-shadow:none!important}#chapter-3 .stats-chart,#chapter-3 .stats-chart-card,#chapter-3 .stats-comparison{padding:18px!important;border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0d1013!important;box-shadow:none!important}#chapter-3 .stats-chart-title span{color:#f0f3f5!important;font:850 15px Inter,Arial,sans-serif!important}#chapter-3 .stats-bar-track,#chapter-3 .stats-comparison-track{background:#242a30!important}#chapter-3 .stats-bar-fill{background:var(--lm-accent)!important}#chapter-3 .stats-bar-label,#chapter-3 .stats-bar-value{color:#aeb7bf!important;font-family:Inter,Arial,sans-serif!important}\n#chapter-3 .stats-table-wrap{width:100%;overflow-x:auto;border:1px solid var(--lm-border)}#chapter-3 .stats-table{width:100%;min-width:780px;border-collapse:collapse;background:#0a0c0f!important}#chapter-3 .stats-table th{padding:12px 14px!important;color:#78838d!important;background:#0e1115!important;border-bottom:1px solid var(--lm-border)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.17em!important;text-align:left!important}#chapter-3 .stats-table td{padding:14px!important;color:#c7ced4!important;border-bottom:1px solid rgba(255,255,255,.08)!important;font:500 10px Inter,Arial,sans-serif!important}#chapter-3 .stats-table tr:hover td{background:#12161a!important}\n/* Experiencias y Bitácora */\n#chapter-12 .collab-cover{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(300px,.95fr)!important;align-items:center!important;gap:34px!important;padding:24px 0 38px!important;border:0!important;border-bottom:1px solid var(--lm-border)!important;background:transparent!important;box-shadow:none!important}#chapter-12 .collab-cover-copy{min-width:0}#chapter-12 .collab-kicker{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.22em!important}#chapter-12 .collab-cover h2{color:#f2f5f7!important;font:900 clamp(34px,5vw,64px)/.95 Inter,Arial,sans-serif!important;letter-spacing:-.06em!important;text-shadow:none!important}#chapter-12 .collab-cover h2 span{color:var(--lm-accent)!important}#chapter-12 .collab-cover-copy>p{color:#a0aab3!important;font:400 12px/1.7 Inter,Arial,sans-serif!important}#chapter-12 .collab-cover-stamp{color:var(--lm-accent)!important;border-color:var(--lm-border)!important;background:#0e1115!important}#chapter-12 .collab-cover-art{margin:0!important;border:1px solid var(--lm-border)!important;box-shadow:none!important;transform:none!important;background:#0a0c0f!important}#chapter-12 .collab-cover-art img{display:block;width:100%;max-height:380px;object-fit:cover}\n#chapter-12 .collab-intro,#chapter-12 .collab-how,#chapter-12 .collab-registry,#chapter-12 .arsenal-registry{padding:34px 0!important;border-bottom:1px solid var(--lm-border)!important;background:transparent!important}#chapter-12 .section-kicker{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.2em!important}#chapter-12 .section-heading h3,#chapter-12 .collab-registry-heading h3{color:#f2f5f7!important;font:850 clamp(24px,3vw,38px)/1.05 Inter,Arial,sans-serif!important;letter-spacing:-.045em!important}#chapter-12 .section-heading h3 span{color:var(--lm-accent)!important}#chapter-12 .collab-principles{gap:10px!important}#chapter-12 .collab-principles article,#chapter-12 .collab-poster{min-width:0;border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0e1115!important;box-shadow:none!important}#chapter-12 .collab-poster{overflow:hidden!important}#chapter-12 .collab-poster img,#chapter-12 .collab-game-cover img{display:block;width:100%;object-fit:cover}#chapter-12 .collab-poster h3,#chapter-12 .collab-poster h4{color:#f3f5f7!important;font:850 16px Inter,Arial,sans-serif!important}#chapter-12 .collab-registry-toolbar,#chapter-12 .arsenal-registry-toolbar{padding:12px!important;border:1px solid var(--lm-border)!important;background:#0d1013!important}#chapter-12 .collab-tablist [role=tab]{color:#aab4bd!important;background:transparent!important;border:1px solid var(--lm-border)!important;border-radius:0!important}#chapter-12 .collab-tablist [role=tab][aria-selected=true]{color:#071014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important}#chapter-12 .collab-session-actions a,#chapter-12 .collab-contact a,#chapter-12 .arsenal-registry-links a{color:var(--lm-accent)!important;border-color:var(--lm-border)!important;background:#0b0e11!important}#chapter-12 .collab-bit-id,#chapter-12 .collab-kicker,#chapter-12 .arsenal-registry-card .premium-kicker{color:var(--lm-accent)!important}\n.lm-experience-nav{display:flex;flex-wrap:wrap;gap:6px;margin:20px 0 0;padding:12px 0;border-bottom:1px solid var(--lm-border)}.lm-experience-nav button{padding:9px 12px;color:#aab4bd;background:#0e1115;border:1px solid var(--lm-border);font:800 8px Inter,Arial,sans-serif;letter-spacing:.13em;cursor:pointer}.lm-experience-nav button:hover{color:var(--lm-accent);border-color:var(--lm-accent)}\n/* Alianzas y contacto */\n#chapter-8 .alliance-hero{padding:28px 0!important;border:0!important;border-bottom:1px solid var(--lm-border)!important;background:transparent!important;box-shadow:none!important}#chapter-8 .alliance-eyebrow{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.22em!important}#chapter-8 .alliance-hero .comic-title{color:#f2f5f7!important;font:900 clamp(34px,5vw,62px)/.95 Inter,Arial,sans-serif!important;letter-spacing:-.06em!important}#chapter-8 .alliance-lead{color:#eef2f5!important;font:600 16px/1.4 Inter,Arial,sans-serif!important}#chapter-8 .alliance-intro{max-width:850px;color:#a2acb5!important;font:400 12px/1.7 Inter,Arial,sans-serif!important}#chapter-8 .alliance-quick-nav{display:flex!important;flex-wrap:wrap!important;gap:7px!important;margin-top:24px!important}#chapter-8 .alliance-quick-nav a{padding:9px 11px!important;color:#aab4bd!important;background:#0e1115!important;border:1px solid var(--lm-border)!important;border-radius:0!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.08em!important;text-decoration:none!important}#chapter-8 .alliance-quick-nav a:hover{color:var(--lm-accent)!important;border-color:var(--lm-accent)!important}\n#chapter-8 .alliance-section{padding:34px 0!important;border-bottom:1px solid var(--lm-border)!important}#chapter-8 .alliance-section-heading h3{color:#f2f5f7!important;font:850 clamp(24px,3vw,38px)/1.05 Inter,Arial,sans-serif!important;letter-spacing:-.04em!important}#chapter-8 .alliance-section-heading>span{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.2em!important}#chapter-8 .alliance-paths-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}#chapter-8 .alliance-path-card,#chapter-8 .alliance-section article{border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0e1115!important;box-shadow:none!important}#chapter-8 .alliance-path-card h4{color:#f2f5f7!important;font:850 15px Inter,Arial,sans-serif!important}#chapter-8 .alliance-path-card p{color:#929da7!important;font:400 11px/1.6 Inter,Arial,sans-serif!important}#chapter-8 .chapter-cta{color:#071014!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.13em!important;text-shadow:none!important}\n#chapter-6 .chapter-tag{margin-bottom:18px!important}#chapter-6>h2,#chapter-6 .comic-title{color:#f2f5f7!important;font:900 clamp(34px,5vw,62px)/.95 Inter,Arial,sans-serif!important;letter-spacing:-.06em!important}#chapter-6 #brand-proposal,#chapter-6 #creator-application{border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0e1115!important;box-shadow:none!important}#chapter-6 form{gap:13px}#chapter-6 label{color:#7f8993!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.16em!important}#chapter-6 input,#chapter-6 textarea,#chapter-6 select{width:100%;min-height:43px;padding:11px 12px!important;color:#eff2f4!important;background:#080a0d!important;border:1px solid var(--lm-border)!important;border-radius:0!important;box-shadow:none!important;font:500 12px Inter,Arial,sans-serif!important}#chapter-6 textarea{min-height:120px;resize:vertical}#chapter-6 button[type=submit]{min-height:48px;color:#061014!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important;font:800 9px Inter,Arial,sans-serif!important;letter-spacing:.18em!important}#chapter-6 .recruitment-tabs button[aria-selected=true],#chapter-6 [role=tab][aria-selected=true]{color:#061014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important}\n/* Origen, valores, comunidad, en vivo y mapa */\n#chapter-1 .chapter-cover,#chapter-11 .manifesto-hero,#chapter-9 .community-hero,#chapter-10 .live-program-hero{border:0!important;border-bottom:1px solid var(--lm-border)!important;background:transparent!important;box-shadow:none!important}#chapter-1 .chapter-main-title,#chapter-11 .comic-title,#chapter-9 .comic-title,#chapter-10 .comic-title{color:#f4f6f8!important;font:900 clamp(34px,5vw,62px)/.96 Inter,Arial,sans-serif!important;letter-spacing:-.06em!important;text-shadow:none!important}#chapter-1 .chapter-main-title span,#chapter-11 .comic-title span,#chapter-9 .comic-title span,#chapter-10 .comic-title span{color:var(--lm-accent)!important}\n#chapter-1 .dimension,#chapter-1 .timeline-entry,#chapter-11 .value-card,#chapter-9 .community-missions article,#chapter-9 .community-achievements article,#chapter-10 .live-program-card,#chapter-13 .multiverse-node{border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0f1216!important;box-shadow:none!important}#chapter-13 .multiverse-map-canvas,#chapter-13 .multiverse-core,#chapter-13 .community-missions,#chapter-13 .community-achievements,#chapter-13 .community-progress-note{border-color:var(--lm-border)!important;background:#0e1115!important;box-shadow:none!important}#chapter-13 .multiverse-node.is-active,#chapter-13 .multiverse-node:focus-visible{border-color:var(--lm-accent)!important}\n@media(max-width:1050px){body>header{padding:0 16px!important}body>header .header-top{gap:14px!important}body>header .primary-navigation{gap:14px!important}body>header .primary-navigation .nav-btn{font-size:8px!important;letter-spacing:.13em!important}.lm-home-hero{min-height:520px}.lm-roster-rail{grid-template-columns:repeat(4,minmax(0,1fr))}#chapter-2 .roster-v3-group-grid,.comic-roster-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}}\n@media(max-width:760px){body>header{padding:0 12px!important}body>header .header-top{grid-template-columns:auto minmax(0,1fr) auto!important;gap:10px!important;min-height:62px!important}body>header .logo-container{min-width:0!important;gap:7px!important}body>header .header-brand-emblem{width:29px!important;height:29px!important;flex-basis:29px!important}body>header .title-group h1{font-size:10px!important;letter-spacing:.12em!important}body>header .title-group p{font-size:6px!important}body>header .primary-navigation{justify-content:flex-start!important;gap:13px!important;overflow-x:auto!important;scrollbar-width:none!important}body>header .primary-navigation::-webkit-scrollbar{display:none}body>header .primary-navigation .nav-btn{min-height:62px!important;font-size:7px!important;letter-spacing:.1em!important}body>header .lm-brand-cta{min-width:0;min-height:34px;padding:0 9px!important;font-size:7px!important;letter-spacing:.1em!important}.lm-home-hero{display:block;min-height:590px;padding:55px 22px 45px}.lm-home-art{inset:20% 0 0 10%;opacity:.72}.lm-home-art img{object-position:60% center}.lm-home-copy{width:100%}.lm-home-title{max-width:640px;font-size:clamp(48px,13vw,78px)!important}.lm-home-lead{max-width:540px;font-size:14px!important}.lm-home-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.lm-home-kpi{padding:18px 16px;border-bottom:1px solid var(--lm-border)}.lm-home-kpi:nth-child(2){border-right:0}.lm-home-kpi:nth-child(3),.lm-home-kpi:nth-child(4){border-bottom:0}.lm-home-ticker{justify-content:flex-start;gap:12px 18px;padding:14px 18px}.lm-editorial-acts{gap:42px;padding:42px 18px 55px}.lm-section-head{align-items:flex-start;flex-direction:column}.lm-roster-rail{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.lm-home-acts-grid{grid-template-columns:1fr}.lm-home-act{min-height:0}.lm-session-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.lm-session-art{height:120px}.lm-footer{padding:36px 18px 20px}.lm-footer-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:25px 18px}.lm-footer-brand{grid-column:1/-1}.lm-footer-wordmark{font-size:12vw}.chapter-panel{padding:34px 18px!important}#chapter-2 .comic-roster-heading{align-items:flex-start;flex-direction:column}#chapter-2 .roster-v3-toolbar{grid-template-columns:repeat(2,minmax(0,1fr))!important}#chapter-2 .roster-v3-search,#chapter-2 .roster-v3-count{grid-column:1/-1}#chapter-2 .roster-v3-group-grid,.comic-roster-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}#hero-profile-page .comic-profile-layout{grid-template-columns:1fr!important}#hero-profile-page .comic-profile-sidebar{display:grid;grid-template-columns:minmax(130px,.7fr) minmax(0,1fr);gap:12px}#hero-profile-page .hero-profile-id-image img{aspect-ratio:4/5}#hero-profile-page .hero-profile-back{grid-column:1/-1}#chapter-3 .impact-hero{align-items:flex-start!important;flex-direction:column!important}#chapter-3 .impact-kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}#chapter-3 .impact-kpi:nth-child(2){border-right:0!important}#chapter-3 .impact-kpi:nth-child(3),#chapter-3 .impact-kpi:nth-child(4){border-top:1px solid var(--lm-border)!important}#chapter-3 .impact-kpi:nth-child(4){border-right:0!important}#chapter-3 .stats-channel-grid{grid-template-columns:1fr!important}#chapter-12 .collab-cover{grid-template-columns:1fr!important}#chapter-12 .collab-cover-art{order:-1}#chapter-8 .alliance-paths-grid{grid-template-columns:1fr!important}}\n@media(max-width:480px){body>header .header-top{gap:7px!important}body>header .title-group h1{font-size:8px!important}body>header .title-group p{display:none!important}body>header .primary-navigation{gap:10px!important}body>header .primary-navigation .nav-btn{font-size:6px!important;letter-spacing:.07em!important}body>header .lm-brand-cta{padding:0 7px!important;font-size:6px!important}.lm-home-hero{min-height:560px;padding:45px 18px 35px}.lm-home-title{font-size:clamp(42px,12.5vw,58px)!important}.lm-home-actions{display:grid;grid-template-columns:1fr 1fr}.lm-action-primary,.lm-action-secondary{min-height:44px;padding:0 10px;font-size:7px;letter-spacing:.1em}.lm-home-kpi{padding:15px 12px}.lm-home-kpi strong{font-size:24px}.lm-roster-rail{grid-template-columns:repeat(2,minmax(0,1fr))}.lm-session-grid{grid-template-columns:1fr}.lm-session-art{height:155px}#chapter-2 .roster-v3-group-grid,.comic-roster-grid{gap:8px!important}#hero-profile-page .comic-profile-sidebar{grid-template-columns:1fr}#hero-profile-page .hero-profile-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}#chapter-3 .impact-kpi{padding:13px!important}#chapter-3 .impact-kpi strong{font-size:22px!important}}\n@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}.lm-roster-card:hover,.lm-session-card:hover .lm-session-art img{transform:none!important}}\n\n/* Gráfico comparable y tabla editorial de canales: plataforma y unidad siempre visibles. */\n#chapter-3 .impact-live-board{padding-top:18px!important}\n#chapter-3 .impact-proof-line{display:flex!important;flex-wrap:wrap!important;gap:7px!important;margin-top:20px!important}\n#chapter-3 .impact-proof-line span{padding:7px 9px!important;color:#9da8b1!important;border:1px solid var(--lm-border)!important;background:#0d1013!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.14em!important}\n#chapter-3 .stats-channel-heading{display:flex!important;align-items:end!important;justify-content:space-between!important;gap:18px!important;margin:26px 0 13px!important;padding-bottom:11px!important;border-bottom:1px solid var(--lm-border)!important}\n#chapter-3 .stats-channel-heading h4{margin:0!important;color:#f2f5f7!important;font:850 14px Inter,Arial,sans-serif!important;letter-spacing:.02em!important}\n#chapter-3 .stats-channel-heading p{max-width:560px!important;margin:0!important;color:#84909a!important;font:400 10px/1.55 Inter,Arial,sans-serif!important}\n#chapter-3 .stats-channel-card,#chapter-3 .stats-platform-card,#chapter-3 .stats-channel-grid article,#chapter-3 .stats-platform-grid article{border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0e1115!important;box-shadow:none!important}\n#chapter-3 .stats-platform-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n#chapter-3 .stats-twitch-comparison,#chapter-3 .stats-game-performance,#chapter-3 .stats-evolution-chart,#chapter-3 .stats-week-grid,#chapter-3 .impact-highlights{padding:16px!important;border:1px solid var(--lm-border)!important;background:#0d1013!important}\n#chapter-3 .stats-comparison-section,#chapter-3 .stats-games-section,#chapter-3 .stats-evolution-section,#chapter-3 .stats-week-section,#chapter-3 .legion-news-section{margin-top:34px!important}\n#chapter-3 .legion-news-feed{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}\n#chapter-3 .legion-news-feed article{border:1px solid var(--lm-border)!important;background:#0e1115!important;box-shadow:none!important}\n#chapter-3 .impact-story-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;margin-top:34px!important}\n#chapter-3 .impact-story-card{padding:22px!important;border:1px solid var(--lm-border)!important;background:#101419!important;box-shadow:none!important}\n#chapter-3 .impact-story-index{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.18em!important}\n#chapter-3 .impact-story-card h3{color:#f2f5f7!important;font:850 21px/1.12 Inter,Arial,sans-serif!important;letter-spacing:-.035em!important}\n#chapter-3 .impact-story-card p{color:#9ca6af!important;font:400 11px/1.65 Inter,Arial,sans-serif!important}\n#chapter-3 .lm-audience-panel,#chapter-3 .lm-metrics-table-panel{margin:25px 0 0!important;border:1px solid var(--lm-border)!important;background:#0d1013!important}\n#chapter-3 .lm-audience-head,#chapter-3 .lm-metrics-table-head{display:flex!important;justify-content:space-between!important;align-items:center!important;flex-wrap:wrap!important;gap:12px!important;padding:16px 18px!important;border-bottom:1px solid var(--lm-border)!important}\n#chapter-3 .lm-audience-head h3,#chapter-3 .lm-metrics-table-head h3{margin:0!important;color:#f1f4f6!important;font:850 15px Inter,Arial,sans-serif!important}\n#chapter-3 .lm-audience-head p,#chapter-3 .lm-metrics-table-head p{margin:4px 0 0!important;color:#73808a!important;font:700 7px Inter,Arial,sans-serif!important;letter-spacing:.14em!important}\n#chapter-3 .lm-chart-switches{display:flex;gap:5px;flex-wrap:wrap}\n#chapter-3 .lm-chart-switches button{min-height:32px;padding:0 12px;color:#9ba6af;background:transparent;border:1px solid var(--lm-border);font:800 7px Inter,Arial,sans-serif;letter-spacing:.13em;cursor:pointer}\n#chapter-3 .lm-chart-switches button[aria-pressed=true]{color:#071014;background:var(--lm-accent);border-color:var(--lm-accent)}\n#chapter-3 .lm-audience-plot{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));align-items:end;gap:clamp(8px,2vw,24px);min-height:265px;padding:24px 24px 14px}\n#chapter-3 .lm-audience-item{display:flex;min-width:0;height:220px;flex-direction:column;align-items:center;justify-content:end;gap:8px}\n#chapter-3 .lm-audience-value{color:#dce4e9;font:800 9px Inter,Arial,sans-serif;font-variant-numeric:tabular-nums}\n#chapter-3 .lm-audience-track{display:flex;align-items:end;justify-content:center;width:min(100%,48px);height:170px;background:rgba(255,255,255,.025);border-bottom:1px solid rgba(255,255,255,.12)}\n#chapter-3 .lm-audience-bar{display:block;width:100%;min-height:0;background:var(--lm-accent);transition:height .2s ease}\n#chapter-3 .lm-audience-item[data-empty=true] .lm-audience-bar{background:#343c43}\n#chapter-3 .lm-audience-item small{max-width:100%;overflow:hidden;color:#81909b;font:800 7px/1.25 Inter,Arial,sans-serif;letter-spacing:.09em;text-align:center;text-overflow:ellipsis;text-transform:uppercase}\n#chapter-3 .lm-chart-note{margin:0!important;padding:12px 18px 16px!important;color:#6f7a84!important;border-top:1px solid var(--lm-border)!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n#chapter-3 .lm-table-scroll{width:100%;overflow-x:auto}\n#chapter-3 .lm-metrics-table{width:100%;min-width:780px;border-collapse:collapse;background:#090b0e}\n#chapter-3 .lm-metrics-table th{padding:12px 14px;color:#73808b;background:#0d1013;border-bottom:1px solid var(--lm-border);font:800 7px Inter,Arial,sans-serif;letter-spacing:.17em;text-align:left;white-space:nowrap}\n#chapter-3 .lm-metrics-table td{padding:14px;color:#c4cdd4;border-bottom:1px solid rgba(255,255,255,.08);font:500 10px Inter,Arial,sans-serif;white-space:nowrap}\n#chapter-3 .lm-metrics-table tr:hover td{background:#13181d}\n#chapter-3 .lm-metrics-table .lm-channel-name{display:inline-flex;align-items:center;gap:9px;color:#f1f4f6;font-weight:800;text-decoration:none}\n#chapter-3 .lm-metrics-table .lm-channel-dot{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:var(--creator-color)}\n#chapter-3 .lm-metrics-table .lm-platform{color:#87939d;font:800 7px Inter,Arial,sans-serif;letter-spacing:.12em}\n#chapter-3 .lm-metrics-table .lm-number{font-variant-numeric:tabular-nums;color:#ecf1f4}\n#chapter-3 .lm-metrics-table-foot{padding:13px 15px;color:#72808a;font:400 9px/1.55 Inter,Arial,sans-serif;border-top:1px solid var(--lm-border)}\n#chapter-12 #collab-games-registry,#chapter-12 #collab-catalog,#chapter-12 #arsenal-registry,#chapter-12 #barfender-expediente{scroll-margin-top:94px}\n@media(max-width:760px){#chapter-3 .impact-proof-line{gap:5px}#chapter-3 .impact-proof-line span{font-size:6px}#chapter-3 .stats-channel-heading{align-items:flex-start;flex-direction:column}#chapter-3 .stats-platform-grid,#chapter-3 .impact-story-grid,#chapter-3 .legion-news-feed{grid-template-columns:1fr!important}#chapter-3 .lm-audience-plot{gap:5px;padding:20px 10px 12px;min-height:220px}#chapter-3 .lm-audience-item{height:180px}#chapter-3 .lm-audience-track{height:135px;width:min(100%,32px)}#chapter-3 .lm-audience-item small{font-size:6px;letter-spacing:0}#chapter-3 .lm-audience-value{font-size:7px}}\n\n/* Contacto comercial: composición de dos columnas del media kit. */\n#chapter-6{width:100%!important;max-width:var(--lm-content)!important;padding:clamp(32px,4vw,60px) clamp(18px,3.2vw,46px)!important}\n.lm-contact-layout{display:grid;grid-template-columns:minmax(280px,.84fr) minmax(0,1.16fr);gap:clamp(30px,5vw,64px);align-items:start;max-width:1380px;margin:0 auto}\n.lm-contact-copy{position:sticky;top:104px;padding:8px 0 0}\n.lm-contact-kicker{display:block;margin:0 0 20px;color:var(--lm-accent);font:800 9px/1.4 Inter,Arial,sans-serif;letter-spacing:.23em}\n.lm-contact-copy h2{max-width:560px;margin:0 0 24px!important;color:#f4f6f8!important;font:900 clamp(36px,4.7vw,62px)/.96 Inter,Arial,sans-serif!important;letter-spacing:-.065em!important;text-transform:uppercase;text-shadow:none!important}\n.lm-contact-copy h2 span{color:var(--lm-accent)}\n.lm-contact-copy>p{max-width:550px;margin:0 0 28px!important;color:#a3adb6!important;font:400 13px/1.7 Inter,Arial,sans-serif!important}\n.lm-contact-steps{display:grid;border-top:1px solid var(--lm-border)}\n.lm-contact-step{display:grid;grid-template-columns:28px minmax(0,1fr);gap:12px;padding:18px 0;border-bottom:1px solid var(--lm-border)}\n.lm-contact-step>span{color:var(--lm-accent);font:800 9px/1.3 Inter,Arial,sans-serif;letter-spacing:.16em}\n.lm-contact-step strong{display:block;margin:0 0 6px;color:#f0f3f5;font:850 12px/1.3 Inter,Arial,sans-serif}\n.lm-contact-step p{margin:0!important;color:#87929c!important;font:400 10px/1.55 Inter,Arial,sans-serif!important}\n.lm-contact-form-shell{min-width:0;padding:clamp(18px,2.4vw,32px);border:1px solid var(--lm-border);background:#101216}\n.lm-contact-form-shell .recruitment-tabs{display:grid!important;grid-template-columns:1fr 1fr!important;gap:6px!important;margin:0 0 22px!important;padding:0!important;border:0!important;background:transparent!important}\n.lm-contact-form-shell .recruitment-tabs button{min-height:42px!important;padding:9px 12px!important;color:#a1abb4!important;background:#0b0d10!important;border:1px solid var(--lm-border)!important;border-radius:0!important;font:800 8px/1.35 Inter,Arial,sans-serif!important;letter-spacing:.12em!important;text-shadow:none!important;box-shadow:none!important}\n.lm-contact-form-shell .recruitment-tabs button[aria-selected=true]{color:#061014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important}\n.lm-contact-form-shell .recruitment-form-heading{margin:0 0 22px!important;padding:0 0 16px!important;border-bottom:1px solid var(--lm-border)!important}\n.lm-contact-form-shell .recruitment-form-heading .recruitment-path-number{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.18em!important}\n.lm-contact-form-shell .recruitment-form-heading h3{margin:10px 0!important;color:#f0f3f5!important;font:850 18px/1.1 Inter,Arial,sans-serif!important;letter-spacing:-.025em!important}\n.lm-contact-form-shell .recruitment-form-heading p{margin:0!important;color:#8d98a2!important;font:400 10px/1.6 Inter,Arial,sans-serif!important}\n.lm-contact-form-shell .recruitment-contact-form{display:grid!important;gap:14px!important}\n.lm-contact-form-shell .recruitment-fields-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px 13px!important}\n.lm-contact-form-shell .form-group{min-width:0!important;margin:0!important}\n.lm-contact-form-shell .form-group label{display:block!important;margin:0 0 7px!important;color:#7d8892!important;font:800 8px/1.3 Inter,Arial,sans-serif!important;letter-spacing:.17em!important;text-transform:uppercase}\n.lm-contact-form-shell .form-group input,.lm-contact-form-shell .form-group select,.lm-contact-form-shell .form-group textarea{display:block!important;width:100%!important;min-height:43px!important;padding:11px 13px!important;color:#eef2f4!important;background:#090b0e!important;border:1px solid rgba(235,242,247,.16)!important;border-radius:0!important;box-shadow:none!important;font:500 11px Inter,Arial,sans-serif!important}\n.lm-contact-form-shell .form-group textarea{min-height:125px!important;resize:vertical!important}\n.lm-contact-form-shell .form-group input::placeholder,.lm-contact-form-shell .form-group textarea::placeholder{color:#525e68!important}\n.lm-contact-form-shell .contact-privacy-note{margin:0!important;color:#65717b!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n.lm-contact-form-shell .comic-submit-btn{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;min-height:49px!important;margin:2px 0 0!important;color:#061014!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important;font:800 8px/1 Inter,Arial,sans-serif!important;letter-spacing:.2em!important;text-transform:uppercase!important}\n.lm-contact-form-shell .comic-submit-btn:hover{background:#a9eef8!important;border-color:#a9eef8!important}\n.lm-contact-form-shell .contact-verification{margin:0 auto}\n#chapter-6 .recruitment-contact-note{max-width:1380px;margin:16px auto 0!important;color:#5e6973!important;font:400 9px/1.5 Inter,Arial,sans-serif!important;text-align:right}\n#chapter-6 .contact-honeypot{position:absolute!important;left:-10000px!important}\n#chapter-12 #collab-games-registry{padding-top:30px!important}\n#chapter-12 .collab-registry-heading{display:flex!important;align-items:end!important;justify-content:space-between!important;gap:20px!important;margin:0 0 22px!important;padding:0 0 16px!important;border-bottom:1px solid var(--lm-border)!important}\n#chapter-12 .collab-registry-heading .collab-kicker{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.2em!important}\n#chapter-12 .collab-registry-heading h3{margin:8px 0!important;color:#f4f6f8!important;font:900 clamp(28px,3.5vw,44px)/.97 Inter,Arial,sans-serif!important;letter-spacing:-.055em!important}\n#chapter-12 .collab-registry-heading p{max-width:680px!important;margin:0!important;color:#929da7!important;font:400 11px/1.65 Inter,Arial,sans-serif!important}\n#chapter-12 .collab-registry-summary{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;margin:0 0 18px!important;border:1px solid var(--lm-border)!important;background:#0c0f12!important}\n#chapter-12 .collab-registry-summary article{padding:13px!important;border-right:1px solid var(--lm-border)!important;background:transparent!important;box-shadow:none!important}\n#chapter-12 .collab-registry-summary article:last-child{border-right:0!important}\n#chapter-12 .collab-registry-summary strong{display:block;color:#f0f3f5!important;font:850 22px/1.1 Inter,Arial,sans-serif!important}\n#chapter-12 .collab-registry-summary span{display:block;margin-top:6px;color:#78838d!important;font:800 7px/1.4 Inter,Arial,sans-serif!important;letter-spacing:.15em!important}\n#chapter-12 .collab-registry-controls{display:grid!important;grid-template-columns:minmax(220px,1.5fr) repeat(2,minmax(160px,.75fr))!important;gap:12px!important;margin:0 0 16px!important;padding:13px!important;border:1px solid var(--lm-border)!important;background:#0d1013!important}\n#chapter-12 .collab-registry-controls label{display:block!important;color:#7f8992!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.15em!important}\n#chapter-12 .collab-registry-controls input,#chapter-12 .collab-registry-controls select{display:block!important;width:100%!important;min-height:39px!important;margin-top:7px!important;padding:8px 10px!important;color:#e8edf1!important;background:#090b0e!important;border:1px solid var(--lm-border)!important;border-radius:0!important;font:500 10px Inter,Arial,sans-serif!important}\n#chapter-12 .collab-registry-status{margin:10px 0!important;color:#7f8a94!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n#chapter-12 .collab-session-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important;margin-top:18px!important}\n#chapter-12 .collab-session-card{min-width:0!important;overflow:hidden!important;border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0e1115!important;box-shadow:none!important}\n#chapter-12 .collab-poster{position:relative!important;min-height:230px!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;padding:13px!important;overflow:hidden!important;background-color:#171b20!important;background-size:cover!important;background-position:center!important;border:0!important;border-radius:0!important;box-shadow:none!important}\n#chapter-12 .collab-poster:after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,7,9,.35),transparent 35%,rgba(5,7,9,.88));pointer-events:none}\n#chapter-12 .collab-poster-top,#chapter-12 .collab-poster-bottom{position:relative;z-index:1}\n#chapter-12 .collab-poster-top{display:flex;justify-content:space-between;align-items:start;gap:8px}\n#chapter-12 .collab-bit-id,#chapter-12 .collab-session-date{padding:6px 7px!important;color:#e6edf1!important;background:rgba(5,7,9,.82)!important;border:1px solid rgba(255,255,255,.13)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.12em!important}\n#chapter-12 .collab-poster-bottom h4{margin:0 0 8px!important;color:#fff!important;font:850 21px/1.05 Inter,Arial,sans-serif!important;letter-spacing:-.03em!important;text-shadow:none!important}\n#chapter-12 .collab-category-chip{padding:5px 7px!important;color:#d7e0e5!important;background:rgba(5,7,9,.8)!important;border:1px solid rgba(255,255,255,.14)!important;font:700 7px Inter,Arial,sans-serif!important}\n#chapter-12 .collab-card-strip{padding:10px 13px!important;background:#0d1013!important;border-top:1px solid var(--lm-border)!important}\n#chapter-12 .collab-card-count{color:#96a1aa!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.14em!important}\n#chapter-12 .collab-ficha{border-top:1px solid var(--lm-border)!important}\n#chapter-12 .collab-ficha>summary{display:flex!important;justify-content:space-between!important;gap:10px!important;padding:12px 13px!important;color:var(--lm-accent)!important;background:#0b0e11!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.12em!important;cursor:pointer}\n#chapter-12 .collab-session-content{padding:14px!important;background:#0b0e11!important}\n@media(max-width:760px){#chapter-6 .lm-contact-layout{grid-template-columns:1fr!important;gap:25px!important}.lm-contact-copy{position:static!important}.lm-contact-copy h2{max-width:650px;font-size:clamp(36px,9vw,52px)!important}.lm-contact-form-shell{padding:18px!important}#chapter-12 .collab-session-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}#chapter-12 .collab-registry-controls{grid-template-columns:1fr 1fr!important}#chapter-12 .collab-registry-controls .collab-filter-search{grid-column:1/-1}}\n@media(max-width:520px){#chapter-6 .lm-contact-layout{gap:22px!important}.lm-contact-form-shell .recruitment-tabs{grid-template-columns:1fr!important}.lm-contact-form-shell .recruitment-fields-grid{grid-template-columns:1fr!important}.lm-contact-form-shell{padding:14px!important}#chapter-12 .collab-session-grid{grid-template-columns:1fr!important}#chapter-12 .collab-poster{min-height:210px!important}#chapter-12 .collab-registry-summary{grid-template-columns:repeat(2,minmax(0,1fr))!important}#chapter-12 .collab-registry-summary article:nth-child(2){border-right:0!important}#chapter-12 .collab-registry-summary article:nth-child(3),#chapter-12 .collab-registry-summary article:nth-child(4){border-top:1px solid var(--lm-border)!important}}\n\n#chapter-12 .collab-poster>img{position:absolute!important;inset:0!important;z-index:0!important;display:block!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important}\n#chapter-12 .collab-poster-fallback{position:absolute!important;inset:0!important;display:grid!important;place-items:center!important;color:#87939d!important;background:linear-gradient(145deg,#171c22,#0b0e11)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.15em!important}\n#chapter-12 .collab-session-date{display:inline-flex!important;max-width:68%!important;text-align:right!important;text-decoration:none!important}\n#chapter-12 .collab-registry-stamp{flex:0 0 auto!important;color:#78838d!important;border:1px solid var(--lm-border)!important;background:#0e1115!important;font:800 8px/1.5 Inter,Arial,sans-serif!important;letter-spacing:.14em!important;text-align:center!important;padding:14px!important}\n#chapter-12 .collab-registry-stamp strong{display:block!important;color:var(--lm-accent)!important;font:900 34px/1 Inter,Arial,sans-serif!important}\n\n#chapter-6 .contact-honeypot{position:absolute!important;left:0!important;top:0!important;right:auto!important;bottom:auto!important;width:1px!important;height:1px!important;min-width:1px!important;max-width:1px!important;margin:-1px!important;padding:0!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;border:0!important}\n#chapter-8 .chapter-tag,#chapter-8 .alliance-hero .chapter-tag{position:static!important;display:inline-flex!important;width:max-content!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;white-space:normal!important;overflow-wrap:anywhere!important;padding:6px 10px!important;transform:none!important;font:800 9px/1.4 Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-8 .alliance-hero{min-width:0!important;max-width:100%!important;overflow:hidden!important}\n\n/* ROSTER · reconstrucción 4 × 2 basada en las ocho fichas de referencia. */\n#chapter-2 #roster-home{width:100%!important;max-width:100%!important;margin:0!important;padding:0!important}\n#chapter-2 #lm-roster-directory{display:block!important;width:100%!important;max-width:100%!important;margin:0!important}\n#chapter-2 .lm-roster-heading{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(240px,.9fr);align-items:end;gap:30px;margin:0 0 27px;padding:0 0 18px;border-bottom:1px solid var(--lm-border)}\n#chapter-2 .lm-roster-heading small{display:block;margin:0 0 11px;color:var(--lm-accent);font:800 8px/1.4 Inter,Arial,sans-serif;letter-spacing:.22em}\n#chapter-2 .lm-roster-heading h2{margin:0!important;color:#f4f6f8!important;font:900 clamp(34px,4.8vw,62px)/.94 Inter,Arial,sans-serif!important;letter-spacing:-.065em!important;text-transform:uppercase;text-shadow:none!important}\n#chapter-2 .lm-roster-heading p{max-width:520px;margin:0!important;color:#929ca6!important;font:400 12px/1.7 Inter,Arial,sans-serif!important}\n#chapter-2 .lm-roster-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:13px!important;width:100%!important;max-width:100%!important;margin:0!important;padding:0!important}\n#chapter-2 .lm-roster-profile{--creator-color:var(--lm-accent);display:flex!important;flex-direction:column!important;min-width:0!important;overflow:hidden!important;padding:0!important;border:1px solid var(--lm-border)!important;border-bottom:2px solid var(--creator-color)!important;border-radius:0!important;background:#0d1013!important;box-shadow:none!important;text-align:left!important;cursor:pointer!important;transition:border-color .18s ease,background .18s ease,transform .18s ease!important}\n#chapter-2 .lm-roster-profile:hover,#chapter-2 .lm-roster-profile:focus-visible{border-color:var(--creator-color)!important;background:#14181d!important;transform:translateY(-3px)!important}\n#chapter-2 .lm-roster-profile-media{position:relative!important;display:block!important;width:100%!important;overflow:hidden!important;background:#090b0e!important}\n#chapter-2 .lm-roster-profile-media img{display:block!important;width:100%!important;aspect-ratio:4/4.5!important;max-height:350px!important;object-fit:cover!important;object-position:center 20%!important;filter:grayscale(1) contrast(1.06)!important;transition:filter .22s ease,transform .26s ease!important}\n#chapter-2 .lm-roster-profile:hover .lm-roster-profile-media img,#chapter-2 .lm-roster-profile:focus-visible .lm-roster-profile-media img{filter:none!important;transform:scale(1.025)!important}\n#chapter-2 .lm-roster-profile:focus-visible .lm-roster-profile-media img{filter:none!important}\n#chapter-2 .lm-roster-profile-overlay{position:absolute!important;inset:auto 0 0!important;display:flex!important;flex-direction:column!important;gap:6px!important;padding:45px 13px 13px!important;background:linear-gradient(0deg,rgba(4,6,8,.96),rgba(4,6,8,.72) 58%,transparent)!important}\n#chapter-2 .lm-roster-platform{display:flex!important;align-items:center!important;gap:7px!important;color:#c1cbd2!important;font:800 7px/1.3 Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-2 .lm-roster-platform:before{content:\"\";width:6px;height:6px;border-radius:50%;background:var(--creator-color)!important}\n#chapter-2 .lm-roster-name{color:#fff!important;font:900 clamp(17px,1.6vw,23px)/1.02 Inter,Arial,sans-serif!important;letter-spacing:-.035em!important;text-shadow:none!important}\n#chapter-2 .lm-roster-handle{color:#a5afb8!important;font:500 9px/1.35 Inter,Arial,sans-serif!important}\n#chapter-2 .lm-roster-badges{position:absolute!important;top:10px!important;left:10px!important;right:10px!important;display:flex!important;flex-wrap:wrap!important;gap:5px!important}\n#chapter-2 .lm-roster-badge{padding:5px 7px!important;color:#dbe4e9!important;background:rgba(5,7,9,.86)!important;border:1px solid rgba(255,255,255,.15)!important;border-left:2px solid var(--creator-color)!important;font:800 7px/1 Inter,Arial,sans-serif!important;letter-spacing:.13em!important}\n#chapter-2 .lm-roster-card-metrics{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;margin:0!important;padding:12px 13px 13px!important;background:#0d1013!important}\n#chapter-2 .lm-roster-card-metrics>span{display:grid!important;gap:5px!important;min-width:0!important}\n#chapter-2 .lm-roster-card-metrics>span+span{padding-left:12px!important;border-left:1px solid var(--lm-border)!important}\n#chapter-2 .lm-roster-card-metrics small{color:#707b85!important;font:800 6px/1.3 Inter,Arial,sans-serif!important;letter-spacing:.15em!important}\n#chapter-2 .lm-roster-card-metrics b{color:var(--creator-color)!important;font:850 17px/1 Inter,Arial,sans-serif!important;font-variant-numeric:tabular-nums!important}\n#chapter-2 .lm-roster-card-foot{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;margin:0!important;padding:10px 13px!important;border-top:1px solid var(--lm-border)!important;color:#76828c!important;font:800 7px/1.3 Inter,Arial,sans-serif!important;letter-spacing:.13em!important}\n#chapter-2 .lm-roster-card-foot span:last-child{color:var(--creator-color)!important}\n#chapter-2 .roster-v3-kpis,#chapter-2 .roster-v3-toolbar,#chapter-2 .roster-v3-group,#chapter-2 .roster-v3-group-grid,#chapter-2 #roster-selector[hidden]{display:none!important}\n#chapter-2 #hero-profile-page{width:100%!important;max-width:100%!important}\n#chapter-2 .hero-profile-reference-layout{max-width:1320px!important;margin:0 auto!important;gap:clamp(22px,4vw,56px)!important}\n#chapter-2 .hero-profile-sidebar{gap:16px!important}\n#chapter-2 .hero-profile-id-card{border:1px solid var(--lm-border)!important;background:#0e1115!important;box-shadow:none!important}\n#chapter-2 .hero-profile-id-image img{display:block;width:100%;max-height:680px;object-fit:cover;object-position:center 16%;filter:grayscale(1) contrast(1.06);transition:filter .2s ease}\n#chapter-2 .hero-profile-id-live{position:absolute;top:12px;left:12px;z-index:2}\n#chapter-2 .hero-profile-id-name{display:grid!important;gap:7px!important;padding:17px!important;background:#0e1115!important}\n#chapter-2 .hero-profile-id-name small{color:var(--hero-accent,var(--lm-accent))!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.2em!important}\n#chapter-2 .hero-profile-id-name strong{color:#f3f6f8!important;font:900 clamp(25px,3vw,42px)/.98 Inter,Arial,sans-serif!important;letter-spacing:-.055em!important}\n#chapter-2 .hero-profile-id-name>span{color:#919ca5!important;font:500 10px/1.5 Inter,Arial,sans-serif!important}\n#chapter-2 .hero-profile-reference-head{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:13px!important;padding:0 0 15px!important;border-bottom:1px solid var(--lm-border)!important}\n#chapter-2 .hero-profile-head-right{display:flex!important;flex-wrap:wrap!important;gap:8px!important}\n#chapter-2 .comic-profile-rhythm,#chapter-2 .hero-profile-live{padding:6px 9px!important;color:#aeb9c1!important;background:#11161a!important;border:1px solid var(--lm-border)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.1em!important}\n#chapter-2 .comic-profile-channel-cta,#chapter-2 .hero-profile-collab-cta{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:37px!important;padding:0 12px!important;color:#061014!important;background:var(--hero-accent,var(--lm-accent))!important;border:1px solid var(--hero-accent,var(--lm-accent))!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.12em!important;text-decoration:none!important}\n#chapter-2 .hero-profile-tabs{display:flex!important;flex-wrap:wrap!important;gap:4px!important;margin:16px 0 0!important;border-bottom:1px solid var(--lm-border)!important}\n#chapter-2 .hero-profile-tabs button{padding:12px 13px!important;color:#8d98a2!important;background:transparent!important;border:0!important;border-bottom:2px solid transparent!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.12em!important}\n#chapter-2 .hero-profile-tabs button[aria-selected=true]{color:var(--hero-accent,var(--lm-accent))!important;border-bottom-color:var(--hero-accent,var(--lm-accent))!important}\n#chapter-2 .hero-profile-main h3,#chapter-2 .hero-profile-main h4{color:#f2f5f7!important;font-family:Inter,Arial,sans-serif!important}\n#chapter-2 .hero-profile-brand-summary,#chapter-2 .hero-profile-identity,#chapter-2 .hero-profile-metric-card,#chapter-2 .hero-profile-timeline{border:1px solid var(--lm-border)!important;background:#0e1115!important;box-shadow:none!important}\n#chapter-2 .hero-profile-brand-slots{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0!important;border:1px solid var(--lm-border)!important}\n#chapter-2 .hero-profile-brand-slots article{min-width:0!important;padding:16px!important;border:0!important;border-right:1px solid var(--lm-border)!important;border-bottom:1px solid var(--lm-border)!important;background:transparent!important;box-shadow:none!important}\n#chapter-2 .hero-profile-brand-slots article:nth-child(2n){border-right:0!important}\n#chapter-2 .hero-profile-brand-slots small{color:#7e8993!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.16em!important}\n#chapter-2 .hero-profile-brand-slots strong{color:#f3f5f7!important;font:850 22px Inter,Arial,sans-serif!important}\n#chapter-2 .hero-profile-brand-meta{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0!important}\n#chapter-2 .hero-profile-brand-meta>div{padding:12px 0!important;border-bottom:1px solid var(--lm-border)!important}\n#chapter-2 .hero-profile-brand-meta dt{color:#74808a!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.14em!important}\n#chapter-2 .hero-profile-brand-meta dd{color:#c7d0d6!important;font:500 10px/1.5 Inter,Arial,sans-serif!important}\n#chapter-2 .hero-profile-sidebar-quote,#chapter-2 .hero-profile-socials,#chapter-2 .hero-profile-character-card-link{padding:17px!important;border:1px solid var(--lm-border)!important;background:#0e1115!important}\n#chapter-2 .hero-profile-sidebar-quote small,#chapter-2 .hero-profile-socials>small,#chapter-2 .hero-profile-character-card-link>small{color:var(--hero-accent,var(--lm-accent))!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.16em!important}\n#chapter-2 .hero-profile-sidebar-quote blockquote{margin:10px 0!important;color:#e3e8ec!important;font:600 15px/1.5 Inter,Arial,sans-serif!important}\n#chapter-2 .hero-profile-back,#chapter-2 .comic-profile-back{width:100%!important;min-height:41px!important;color:#c4ccd2!important;background:#11161a!important;border:1px solid var(--lm-border)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.13em!important}\n#chapter-2 .hero-profile-id-image:hover img{filter:none!important}\n@media(max-width:900px){#chapter-2 .lm-roster-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}#chapter-2 .lm-roster-heading{grid-template-columns:1fr!important;gap:12px!important}#chapter-2 .hero-profile-reference-layout{grid-template-columns:minmax(220px,.8fr) minmax(0,1.2fr)!important}}\n@media(max-width:620px){#chapter-2 .lm-roster-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}#chapter-2 .lm-roster-profile-media img{aspect-ratio:4/5!important;max-height:260px!important}#chapter-2 .lm-roster-card-metrics{padding:9px!important}#chapter-2 .lm-roster-card-metrics b{font-size:14px!important}#chapter-2 .hero-profile-reference-layout{grid-template-columns:1fr!important}#chapter-2 .hero-profile-sidebar{display:grid!important;grid-template-columns:1fr!important}#chapter-2 .hero-profile-id-image img{max-height:520px}#chapter-2 .hero-profile-brand-meta{grid-template-columns:1fr!important}}\n@media(max-width:760px){body{padding-top:62px!important}body>header .header-top{min-height:62px!important}body>header .primary-navigation .nav-btn{min-height:62px!important}}\n@media(max-width:760px){.lm-home-title{font-size:clamp(45px,8.3vw,66px)!important}.lm-home-title span{white-space:normal!important}}\n/* Estadísticas: portada de datos + gráfico comparable + registro por canal. */\n#chapter-3{width:100%!important;max-width:var(--lm-content)!important;padding:clamp(30px,4vw,56px) clamp(18px,3.2vw,46px)!important}\n#chapter-3 .lm-statistics-hero{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(190px,.36fr)!important;align-items:end!important;gap:30px!important;padding:18px 0 29px!important;margin:0 0 20px!important;border:0!important;border-bottom:1px solid var(--lm-border)!important;background:transparent!important}\n#chapter-3 .lm-statistics-hero-copy>small{display:block;margin:0 0 14px!important;color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.23em!important}\n#chapter-3 .lm-statistics-hero h2{max-width:880px!important;margin:0!important;color:#f4f6f8!important;font:900 clamp(36px,5.6vw,72px)/.92 Inter,Arial,sans-serif!important;letter-spacing:-.07em!important;text-transform:uppercase!important;text-shadow:none!important}\n#chapter-3 .lm-statistics-hero h2 span{color:var(--lm-accent)!important}\n#chapter-3 .lm-statistics-hero-copy p{max-width:750px!important;margin:17px 0 0!important;color:#a1abb4!important;font:400 12px/1.7 Inter,Arial,sans-serif!important}\n#chapter-3 .lm-statistics-reference{padding:14px!important;border:1px solid var(--lm-border)!important;background:#0e1115!important}\n#chapter-3 .lm-statistics-reference strong{display:block;color:var(--lm-accent)!important;font:900 32px/1 Inter,Arial,sans-serif!important}\n#chapter-3 .lm-statistics-reference span{display:block;margin-top:8px;color:#7f8993!important;font:800 7px/1.5 Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-3 .lm-statistics-summary{margin:0 0 22px!important}\n#chapter-3 .impact-live-board{padding:0!important;border:0!important;background:transparent!important;box-shadow:none!important}\n#chapter-3 .impact-kpi-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:0!important;margin:0 0 22px!important;border:1px solid var(--lm-border)!important;background:#0c0e11!important}\n#chapter-3 .impact-kpi{min-width:0!important;padding:17px!important;border:0!important;border-right:1px solid var(--lm-border)!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}\n#chapter-3 .impact-kpi:last-child{border-right:0!important}\n#chapter-3 .impact-kpi strong{color:#f2f5f7!important;font:850 27px/1.1 Inter,Arial,sans-serif!important}\n#chapter-3 .impact-kpi span{color:#7f8a94!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-3 .impact-kpi small{color:#818b95!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n#chapter-3 .lm-audience-panel,#chapter-3 .lm-metrics-table-panel{margin:20px 0 0!important;border:1px solid var(--lm-border)!important;background:#0d1013!important}\n#chapter-3 .lm-audience-head,#chapter-3 .lm-metrics-table-head{display:flex!important;justify-content:space-between!important;align-items:center!important;flex-wrap:wrap!important;gap:12px!important;padding:16px 18px!important;border-bottom:1px solid var(--lm-border)!important}\n#chapter-3 .lm-audience-head h3,#chapter-3 .lm-metrics-table-head h3{margin:0!important;color:#f1f4f6!important;font:850 15px Inter,Arial,sans-serif!important}\n#chapter-3 .lm-audience-head p,#chapter-3 .lm-metrics-table-head p{margin:4px 0 0!important;color:#73808a!important;font:700 7px Inter,Arial,sans-serif!important;letter-spacing:.14em!important}\n#chapter-3 .lm-chart-switches{display:flex;gap:5px;flex-wrap:wrap}\n#chapter-3 .lm-chart-switches button{min-height:32px;padding:0 12px;color:#9ba6af;background:transparent;border:1px solid var(--lm-border);font:800 7px Inter,Arial,sans-serif;letter-spacing:.13em;cursor:pointer}\n#chapter-3 .lm-chart-switches button[aria-pressed=true]{color:#071014;background:var(--lm-accent);border-color:var(--lm-accent)}\n#chapter-3 .lm-audience-plot{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));align-items:end;gap:clamp(8px,2vw,24px);min-height:265px;padding:24px 24px 14px}\n#chapter-3 .lm-audience-item{display:flex;min-width:0;height:220px;flex-direction:column;align-items:center;justify-content:end;gap:8px}\n#chapter-3 .lm-audience-value{color:#dce4e9;font:800 9px Inter,Arial,sans-serif;font-variant-numeric:tabular-nums}\n#chapter-3 .lm-audience-track{display:flex;align-items:end;justify-content:center;width:min(100%,48px);height:170px;background:rgba(255,255,255,.025);border-bottom:1px solid rgba(255,255,255,.12)}\n#chapter-3 .lm-audience-bar{display:block;width:100%;min-height:0;background:var(--lm-accent);transition:height .2s ease}\n#chapter-3 .lm-audience-item[data-empty=true] .lm-audience-bar{background:#343c43}\n#chapter-3 .lm-audience-item small{max-width:100%;overflow:hidden;color:#81909b;font:800 7px/1.25 Inter,Arial,sans-serif;letter-spacing:.09em;text-align:center;text-overflow:ellipsis;text-transform:uppercase}\n#chapter-3 .lm-chart-note{margin:0!important;padding:12px 18px 16px!important;color:#6f7a84!important;border-top:1px solid var(--lm-border)!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n#chapter-3 .lm-table-scroll{width:100%;overflow-x:auto}\n#chapter-3 .lm-metrics-table{width:100%;min-width:780px;border-collapse:collapse;background:#090b0e}\n#chapter-3 .lm-metrics-table th{padding:12px 14px;color:#73808b;background:#0d1013;border-bottom:1px solid var(--lm-border);font:800 7px Inter,Arial,sans-serif;letter-spacing:.17em;text-align:left;white-space:nowrap}\n#chapter-3 .lm-metrics-table td{padding:14px;color:#c4cdd4;border-bottom:1px solid rgba(255,255,255,.08);font:500 10px Inter,Arial,sans-serif;white-space:nowrap}\n#chapter-3 .lm-metrics-table tr:hover td{background:#13181d}\n#chapter-3 .lm-metrics-table .lm-channel-name{display:inline-flex;align-items:center;gap:9px;color:#f1f4f6;font-weight:800;text-decoration:none}\n#chapter-3 .lm-metrics-table .lm-channel-dot{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:var(--creator-color)}\n#chapter-3 .lm-metrics-table .lm-platform{color:#87939d;font:800 7px Inter,Arial,sans-serif;letter-spacing:.12em}\n#chapter-3 .lm-metrics-table .lm-number{font-variant-numeric:tabular-nums;color:#ecf1f4}\n#chapter-3 .lm-metrics-table-foot{padding:13px 15px;color:#72808a;font:400 9px/1.55 Inter,Arial,sans-serif;border-top:1px solid var(--lm-border)}\n#chapter-3 .lm-stats-expanded{margin-top:24px;border:1px solid var(--lm-border);background:#0c0f12}\n#chapter-3 .lm-stats-expanded>summary{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px 18px;color:#c1cad1;font:800 8px Inter,Arial,sans-serif;letter-spacing:.18em;cursor:pointer;list-style:none}\n#chapter-3 .lm-stats-expanded>summary::-webkit-details-marker{display:none}\n#chapter-3 .lm-stats-expanded>summary:after{content:\"+\";color:var(--lm-accent);font:900 18px Inter,Arial,sans-serif}\n#chapter-3 .lm-stats-expanded[open]>summary:after{content:\"−\"}\n#chapter-3 .lm-stats-expanded-content{padding:18px!important;border-top:1px solid var(--lm-border)!important}\n#chapter-3 .lm-stats-expanded .impact-section-heading h3{color:#f2f5f7!important;font:850 20px Inter,Arial,sans-serif!important}\n#chapter-3 .lm-stats-expanded .stats-channel-heading h4{color:#f2f5f7!important;font:850 13px Inter,Arial,sans-serif!important}\n#chapter-3 .lm-stats-expanded .stats-channel-grid,#chapter-3 .lm-stats-expanded .stats-platform-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n#chapter-3 .lm-stats-expanded .stats-channel-grid>article,#chapter-3 .lm-stats-expanded .stats-platform-grid>article{background:#101419!important;border:1px solid var(--lm-border)!important;box-shadow:none!important}\n#chapter-3 .lm-stats-expanded .stats-methodology{border-top:1px solid var(--lm-border)!important;color:#87939d!important}\n@media(max-width:900px){#chapter-3 .lm-statistics-hero{grid-template-columns:1fr!important;gap:16px!important}#chapter-3 .lm-statistics-reference{max-width:220px}#chapter-3 .impact-kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}#chapter-3 .impact-kpi:nth-child(2){border-right:0!important}#chapter-3 .impact-kpi:nth-child(3),#chapter-3 .impact-kpi:nth-child(4){border-top:1px solid var(--lm-border)!important}#chapter-3 .impact-kpi:nth-child(4){border-right:0!important}}\n@media(max-width:760px){#chapter-3 .lm-audience-plot{gap:5px;padding:20px 10px 12px;min-height:220px}#chapter-3 .lm-audience-item{height:180px}#chapter-3 .lm-audience-track{height:135px;width:min(100%,32px)}#chapter-3 .lm-audience-item small{font-size:6px;letter-spacing:0}#chapter-3 .lm-audience-value{font-size:7px}#chapter-3 .lm-stats-expanded .stats-channel-grid,#chapter-3 .lm-stats-expanded .stats-platform-grid{grid-template-columns:1fr!important}}\n/* Contact: despejar estilos heredados para que el formulario sea parte del sistema nuevo. */\n.lm-contact-form-shell{padding:clamp(18px,2.4vw,32px)!important;background:#0f1216!important;border:1px solid var(--lm-border)!important;box-shadow:none!important}\n.lm-contact-form-shell .comic-form,.lm-contact-form-shell .premium-panel,.lm-contact-form-shell .recruitment-form-section,.lm-contact-form-shell .recruitment-form-card{background:#0f1216!important;border:0!important;border-radius:0!important;box-shadow:none!important}\n.lm-contact-form-shell .comic-form{padding:0!important}\n.lm-contact-form-shell .recruitment-fields-grid{background:transparent!important}\n.lm-contact-form-shell .form-group{background:transparent!important;box-shadow:none!important;border:0!important}\n.lm-contact-form-shell .form-group input,.lm-contact-form-shell .form-group textarea,.lm-contact-form-shell .form-group select{background:#080a0d!important;color:#eef2f4!important;border-color:rgba(235,242,247,.16)!important}\n.lm-contact-form-shell .contact-verification{color:#84909a!important}\n.lm-contact-form-shell .comic-submit-btn:disabled{opacity:.45!important;filter:none!important}\n\n/* Navegación móvil en dos niveles: marca + CTA arriba, los cinco destinos completos abajo. */\n@media(max-width:760px){\n body{padding-top:100px!important}\n body>header{padding:0 12px!important}\n body>header .header-top{\n  display:grid!important;\n  grid-template-columns:minmax(0,1fr) auto!important;\n  grid-template-rows:56px 42px!important;\n  align-items:center!important;\n  gap:0 10px!important;\n  min-height:98px!important;\n  width:100%!important;\n }\n body>header .logo-container{grid-column:1!important;grid-row:1!important;min-width:0!important;gap:8px!important}\n body>header .header-brand-emblem{width:30px!important;height:30px!important;flex-basis:30px!important}\n body>header .title-group h1{font-size:10px!important;letter-spacing:.12em!important}\n body>header .title-group p{font-size:6px!important}\n body>header .lm-brand-cta{grid-column:2!important;grid-row:1!important;justify-self:end!important;min-width:0!important;min-height:32px!important;padding:0 11px!important;font-size:7px!important;letter-spacing:.1em!important}\n body>header .primary-navigation{\n  grid-column:1/-1!important;grid-row:2!important;\n  display:flex!important;align-items:center!important;justify-content:flex-start!important;\n  flex-wrap:nowrap!important;gap:clamp(16px,5vw,25px)!important;\n  width:100%!important;max-width:100%!important;min-width:0!important;min-height:42px!important;\n  margin:0!important;padding:0 1px 6px!important;\n  overflow-x:auto!important;overflow-y:hidden!important;\n  scrollbar-width:none!important;overscroll-behavior-x:contain;\n }\n body>header .primary-navigation::-webkit-scrollbar{display:none!important}\n body>header .primary-navigation .nav-btn{\n  display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;\n  justify-content:center!important;min-height:34px!important;padding:0 1px!important;\n  font-size:8px!important;letter-spacing:.11em!important;white-space:nowrap!important;\n  border-bottom-width:2px!important;\n }\n}\n@media(max-width:480px){\n body{padding-top:94px!important}\n body>header .header-top{grid-template-rows:52px 40px!important;min-height:92px!important}\n body>header .header-brand-emblem{width:26px!important;height:26px!important;flex-basis:26px!important}\n body>header .title-group h1{font-size:8px!important;letter-spacing:.1em!important}\n body>header .title-group p{display:none!important}\n body>header .lm-brand-cta{min-height:30px!important;padding:0 8px!important;font-size:6px!important}\n body>header .primary-navigation{min-height:40px!important;gap:19px!important}\n body>header .primary-navigation .nav-btn{font-size:7px!important;letter-spacing:.09em!important}\n}\n@media(prefers-reduced-motion:reduce){\n body>header .primary-navigation .nav-btn{transition:none!important}\n}\n\n/* Limpiar los fondos heredados punteados/azul marino de los capítulos renovados. */\nbody:after,body::after{display:none!important;content:none!important}\nbody>main .comic-page:before,body>main .comic-page:after,\nbody>main .comic-page::before,body>main .comic-page::after{\n display:none!important;content:none!important;background:none!important;box-shadow:none!important;\n}\n#chapter-2.comic-page,#chapter-3.comic-page,#chapter-6.comic-page,\n#chapter-8.comic-page,#chapter-12.comic-page{\n background:#08090b!important;background-image:none!important;box-shadow:none!important;\n}\n#chapter-2 #roster-home,#chapter-2 #lm-roster-directory,\n#chapter-3 .impact-live-board,#chapter-6 .lm-contact-layout,\n#chapter-8 .alliance-hero,#chapter-12 .collab-cover{\n background:transparent!important;background-image:none!important;box-shadow:none!important;\n}\n#chapter-2 .lm-roster-heading{background:transparent!important;background-image:none!important}\n#chapter-3 .lm-audience-head,#chapter-3 .lm-metrics-table-head{\n background:#0e1115!important;background-image:none!important;\n}\n#chapter-6 .lm-contact-form-shell,#chapter-6 .lm-contact-form-shell .comic-form,\n#chapter-6 .lm-contact-form-shell .premium-panel,\n#chapter-6 .lm-contact-form-shell .recruitment-form-section,\n#chapter-6 .lm-contact-form-shell .recruitment-form-card{\n background:#0f1216!important;background-image:none!important;box-shadow:none!important;\n}\n#chapter-6 .lm-contact-form-shell{border:1px solid var(--lm-border)!important}\n\n/* La navegación de capítulos anterior se conserva funcional, con tratamiento neutral. */\n.comic-page-navigation,.chapter-page-navigation,.page-chapter-controls{\n background:#090b0e!important;background-image:none!important;border-top:1px solid var(--lm-border)!important;\n border-bottom:1px solid var(--lm-border)!important;box-shadow:none!important;\n}\n.comic-page-navigation a,.comic-page-navigation button,\n.chapter-page-navigation a,.chapter-page-navigation button,\n.page-chapter-controls a,.page-chapter-controls button{\n color:#a8b2ba!important;background:#0e1115!important;border:1px solid var(--lm-border)!important;\n border-radius:0!important;box-shadow:none!important;text-shadow:none!important;\n}\n.comic-page-navigation a:hover,.comic-page-navigation button:hover,\n.chapter-page-navigation a:hover,.chapter-page-navigation button:hover,\n.page-chapter-controls a:hover,.page-chapter-controls button:hover{\n color:var(--lm-accent)!important;border-color:var(--lm-accent)!important;\n}\n#chapter-0 .comic-page-navigation,#chapter-0 .chapter-page-navigation,#chapter-0 .page-chapter-controls{display:none!important}\n\n/* Experiencias: Bitácora, Catálogo, Arsenal y Caso BarFender como vistas separadas. */\n.lm-experience-nav{\n display:flex!important;flex-wrap:wrap!important;gap:6px!important;\n margin:20px 0 16px!important;padding:0 0 12px!important;\n border-bottom:1px solid var(--lm-border)!important;background:transparent!important;\n}\n.lm-experience-nav button{\n min-height:38px!important;padding:0 13px!important;color:#aab4bd!important;\n background:#0e1115!important;border:1px solid var(--lm-border)!important;\n border-radius:0!important;box-shadow:none!important;\n font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.13em!important;cursor:pointer!important;\n}\n.lm-experience-nav button[aria-pressed=true]{\n color:#061014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important;\n}\n.lm-experience-method{\n margin:0 0 20px!important;border:1px solid var(--lm-border)!important;background:#0b0e11!important;\n}\n.lm-experience-method>summary{\n display:flex!important;align-items:center!important;justify-content:space-between!important;\n gap:12px!important;padding:12px 15px!important;color:#aab4bd!important;\n font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.15em!important;cursor:pointer!important;\n list-style:none!important;\n}\n.lm-experience-method>summary::-webkit-details-marker{display:none!important}\n.lm-experience-method>summary:after{content:\"+\";color:var(--lm-accent)!important;font-size:16px}\n.lm-experience-method[open]>summary:after{content:\"−\"}\n.lm-experience-method-content{padding:8px 16px 16px!important;border-top:1px solid var(--lm-border)!important}\n#chapter-12 [data-experience-view][hidden]{display:none!important}\n#chapter-12 #collab-games-registry,#chapter-12 #collab-catalog,\n#chapter-12 #arsenal-registry,#chapter-12 #barfender-expediente{\n scroll-margin-top:110px!important;\n}\n#chapter-12 #collab-games-registry{padding-top:10px!important}\n#chapter-12 .collab-session-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}\n#chapter-12 .collab-poster{min-height:225px!important}\n@media(max-width:760px){\n .lm-experience-nav{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}\n .lm-experience-nav button{width:100%!important;min-height:40px!important}\n #chapter-12 .collab-session-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n}\n@media(max-width:520px){\n #chapter-12 .collab-session-grid{grid-template-columns:1fr!important}\n .lm-experience-method>summary{font-size:7px!important}\n}\n\n/* CAPÍTULOS EDITORIALES · Origen, Quiénes somos, Comunidad, En vivo y Mapa. */\n.lm-chapter-nav{\n display:flex!important;align-items:center!important;gap:6px!important;flex-wrap:wrap!important;\n margin:18px 0 28px!important;padding:0 0 13px!important;border-bottom:1px solid var(--lm-border)!important;\n background:transparent!important;\n}\n.lm-chapter-nav-label{\n flex:0 0 100%!important;margin:0 0 5px!important;color:#6f7b85!important;\n font:800 7px/1.4 Inter,Arial,sans-serif!important;letter-spacing:.2em!important;\n}\n.lm-chapter-nav button{\n display:inline-flex!important;align-items:center!important;justify-content:center!important;\n min-height:35px!important;padding:0 12px!important;color:#a8b2bb!important;\n background:#0e1115!important;border:1px solid var(--lm-border)!important;border-radius:0!important;\n box-shadow:none!important;font:800 7px/1 Inter,Arial,sans-serif!important;letter-spacing:.12em!important;\n text-transform:uppercase!important;cursor:pointer!important;\n}\n.lm-chapter-nav button:hover,.lm-chapter-nav button[aria-current=location]{\n color:#061014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important;\n}\n.lm-chapter-nav button:focus-visible{outline:2px solid var(--lm-accent)!important;outline-offset:3px!important}\n#chapter-1,#chapter-11,#chapter-9,#chapter-10,#chapter-13{\n width:100%!important;max-width:var(--lm-content)!important;\n padding:clamp(30px,4vw,58px) clamp(18px,3.2vw,46px)!important;\n background:#08090b!important;background-image:none!important;\n}\n#chapter-1>.chapter-tag,#chapter-11>.chapter-tag,#chapter-9>.chapter-tag,\n#chapter-10>.chapter-tag,#chapter-13>.chapter-tag{\n display:block!important;margin:0 0 12px!important;padding:0!important;\n color:var(--lm-accent)!important;background:transparent!important;border:0!important;\n font:800 8px/1.4 Inter,Arial,sans-serif!important;letter-spacing:.22em!important;\n}\n#chapter-1 .supplementary-return,#chapter-11 .supplementary-return,#chapter-9 .supplementary-return,\n#chapter-13 .supplementary-return{\n position:absolute!important;right:clamp(18px,3.2vw,46px)!important;top:34px!important;\n min-height:32px!important;padding:0 10px!important;color:#98a3ac!important;\n background:#0c0f12!important;border:1px solid var(--lm-border)!important;border-radius:0!important;\n box-shadow:none!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.1em!important;\n}\n#chapter-1 .supplementary-return:hover,#chapter-11 .supplementary-return:hover,\n#chapter-9 .supplementary-return:hover,#chapter-13 .supplementary-return:hover{\n color:var(--lm-accent)!important;border-color:var(--lm-accent)!important;\n}\n\n/* 01 · ORIGEN — portada de archivo, cronología y evolución de identidad. */\n#chapter-1 .origin-editorial-hero{\n display:grid!important;grid-template-columns:minmax(0,1.08fr) minmax(320px,.92fr)!important;\n align-items:stretch!important;gap:clamp(22px,4vw,54px)!important;\n min-height:430px!important;padding:clamp(28px,4.3vw,58px)!important;\n border:1px solid var(--lm-border)!important;border-radius:0!important;\n background:linear-gradient(125deg,#101419 0%,#0a0d10 60%,#101a20 100%)!important;\n box-shadow:none!important;overflow:hidden!important;\n}\n#chapter-1 .origin-editorial-copy{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;min-width:0!important}\n#chapter-1 .origin-editorial-kicker{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.22em!important}\n#chapter-1 .origin-editorial-number{margin:13px 0 14px!important;color:#6d7882!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-1 #origin-title{max-width:780px!important;margin:0 0 20px!important;color:#f3f6f8!important;font:900 clamp(42px,5.8vw,78px)/.91 Inter,Arial,sans-serif!important;letter-spacing:-.07em!important;text-shadow:none!important}\n#chapter-1 #origin-title span{color:var(--lm-accent)!important}\n#chapter-1 .origin-editorial-lead{max-width:650px!important;margin:0!important;color:#a7b1ba!important;font:400 13px/1.72 Inter,Arial,sans-serif!important}\n#chapter-1 .origin-editorial-stamp{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:7px!important;margin-top:23px!important;padding-top:15px!important;border-top:1px solid var(--lm-border)!important}\n#chapter-1 .origin-editorial-stamp span{color:#73808a!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.16em!important}\n#chapter-1 .origin-editorial-stamp b{padding:6px 8px!important;color:#e4ebef!important;background:#171d23!important;border:1px solid var(--lm-border)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.1em!important}\n#chapter-1 .origin-editorial-stamp b:last-child{color:#061014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important}\n#chapter-1 .origin-editorial-founders{position:relative!important;display:flex!important;flex-direction:column!important;justify-content:flex-end!important;min-width:0!important;min-height:300px!important;margin:0!important;overflow:hidden!important;border:1px solid var(--lm-border)!important;background:#11161b!important}\n#chapter-1 .origin-editorial-founders img{display:block!important;width:100%!important;height:100%!important;min-height:300px!important;max-height:470px!important;object-fit:cover!important;object-position:center!important;filter:saturate(.72) contrast(1.04)!important}\n#chapter-1 .origin-editorial-founders figcaption,#chapter-1 .origin-editorial-cover figcaption,\n#chapter-1 .origin-editorial-current figcaption{\n padding:10px 12px!important;color:#84909a!important;background:#0b0e11!important;\n border-top:1px solid var(--lm-border)!important;font:500 8px/1.5 Inter,Arial,sans-serif!important;\n}\n#chapter-1 .origin-editorial-founders figcaption span{color:var(--lm-accent)!important;font-weight:800;letter-spacing:.13em}\n#chapter-1 .lm-origin-summary{\n display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;\n margin:18px 0 30px!important;border:1px solid var(--lm-border)!important;background:#0d1013!important;\n}\n#chapter-1 .lm-origin-summary article{padding:15px 18px!important;border-right:1px solid var(--lm-border)!important}\n#chapter-1 .lm-origin-summary article:last-child{border-right:0!important}\n#chapter-1 .lm-origin-summary small{display:block;margin-bottom:7px!important;color:#77838d!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.16em!important}\n#chapter-1 .lm-origin-summary strong{display:block;color:#eff3f5!important;font:850 21px/1.1 Inter,Arial,sans-serif!important;letter-spacing:-.03em!important}\n#chapter-1 .origin-editorial-chapter,#chapter-1 .origin-editorial-evolution,\n#chapter-1 .origin-editorial-present{margin:32px 0 0!important;padding:clamp(20px,3vw,34px)!important;border:1px solid var(--lm-border)!important;background:#0d1013!important;box-shadow:none!important}\n#chapter-1 .origin-editorial-heading{max-width:780px!important;margin-bottom:24px!important}\n#chapter-1 .origin-editorial-heading>span,#chapter-1 .origin-editorial-present-heading>span{\n color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.2em!important;\n}\n#chapter-1 .origin-editorial-heading h3,#chapter-1 .origin-editorial-evolution h3,\n#chapter-1 .origin-editorial-present-heading h3{\n margin:10px 0 12px!important;color:#f3f6f8!important;\n font:900 clamp(27px,3.4vw,44px)/.98 Inter,Arial,sans-serif!important;letter-spacing:-.055em!important;\n}\n#chapter-1 .origin-editorial-heading h3 em,#chapter-1 .origin-editorial-evolution h3 em,\n#chapter-1 .origin-editorial-present-heading h3 em{color:var(--lm-accent)!important;font-style:normal!important}\n#chapter-1 .origin-editorial-heading p,#chapter-1 .origin-editorial-evolution p,\n#chapter-1 .origin-editorial-present-heading p{max-width:800px!important;color:#9da8b1!important;font:400 11px/1.7 Inter,Arial,sans-serif!important}\n#chapter-1 .origin-editorial-timeline{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n#chapter-1 .origin-editorial-step{\n display:grid!important;grid-template-columns:37px minmax(0,1fr)!important;gap:14px!important;\n min-width:0!important;padding:19px!important;border:1px solid var(--lm-border)!important;\n border-left:2px solid var(--lm-accent)!important;background:#11161a!important;\n}\n#chapter-1 .origin-editorial-stepno{color:var(--lm-accent)!important;font:900 18px/1 Inter,Arial,sans-serif!important}\n#chapter-1 .origin-editorial-label{color:#75818b!important;font:800 7px/1.4 Inter,Arial,sans-serif!important;letter-spacing:.14em!important}\n#chapter-1 .origin-editorial-step h4{margin:7px 0!important;color:#eef2f4!important;font:850 13px/1.15 Inter,Arial,sans-serif!important}\n#chapter-1 .origin-editorial-step p{margin:0!important;color:#9ca7b0!important;font:400 10px/1.65 Inter,Arial,sans-serif!important}\n#chapter-1 .origin-editorial-evolution{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(220px,.58fr)!important;gap:30px!important;align-items:center!important}\n#chapter-1 .origin-editorial-evolution-copy{min-width:0!important}\n#chapter-1 .origin-editorial-evolution-copy>strong{display:block;margin-top:15px!important;color:var(--lm-accent)!important;font:800 9px Inter,Arial,sans-serif!important;letter-spacing:.16em!important}\n#chapter-1 .origin-editorial-cover{max-width:340px!important;margin:0 auto!important;border:1px solid var(--lm-border)!important;background:#0b0e11!important}\n#chapter-1 .origin-editorial-cover img{display:block;width:100%!important;max-height:440px!important;object-fit:cover!important}\n#chapter-1 .origin-editorial-present-heading{max-width:800px!important;margin:0 auto 20px!important;text-align:center!important}\n#chapter-1 .origin-editorial-current{max-width:1100px!important;margin:0 auto!important;overflow:hidden!important;border:1px solid var(--lm-border)!important;background:#0b0e11!important}\n#chapter-1 .origin-editorial-current img{display:block;width:100%!important;max-height:500px!important;object-fit:cover!important}\n#chapter-1 .origin-editorial-cta{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:center!important;gap:9px!important;margin-top:18px!important}\n#chapter-1 .origin-editorial-cta p{flex:1 1 100%!important;margin:0 0 7px!important;color:#9da8b1!important;text-align:center!important;font:400 11px Inter,Arial,sans-serif!important}\n#chapter-1 .origin-editorial-cta .chapter-cta{min-height:42px!important;padding:0 14px!important;border-radius:0!important;box-shadow:none!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.12em!important}\n\n/* 02 · QUIÉNES SOMOS — manifiesto, personas, valores y proceso. */\n#chapter-11 .manifesto-hero{\n position:relative!important;display:flex!important;flex-direction:column!important;justify-content:center!important;\n min-height:350px!important;padding:clamp(28px,5vw,65px)!important;overflow:hidden!important;\n border:1px solid var(--lm-border)!important;border-radius:0!important;\n background:radial-gradient(ellipse at 82% 15%,rgba(105,217,237,.13),transparent 35%),linear-gradient(120deg,#11161b,#090b0e 75%)!important;\n box-shadow:none!important;\n}\n#chapter-11 .manifesto-kicker{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.22em!important}\n#chapter-11 #manifesto-title{max-width:1000px!important;margin:18px 0!important;color:#f3f6f8!important;font:900 clamp(36px,5.5vw,72px)/.94 Inter,Arial,sans-serif!important;letter-spacing:-.065em!important;text-shadow:none!important}\n#chapter-11 #manifesto-title em{color:var(--lm-accent)!important;font-style:normal!important}\n#chapter-11 .manifesto-hero>p{max-width:680px!important;color:#aab4bd!important;font:400 14px/1.65 Inter,Arial,sans-serif!important}\n#chapter-11 .lm-manifesto-foundation{display:grid!important;grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr)!important;gap:12px!important;margin:18px 0 0!important}\n#chapter-11 .manifesto-origin,#chapter-11 .manifesto-clarity,#chapter-11 .manifesto-people,\n#chapter-11 .manifesto-history,#chapter-11 .manifesto-values,#chapter-11 .manifesto-practice,\n#chapter-11 .manifesto-offer,#chapter-11 .manifesto-onboarding,#chapter-11 .manifesto-faq,\n#chapter-11 .manifesto-invitation{\n min-width:0!important;margin:14px 0 0!important;padding:clamp(18px,2.8vw,30px)!important;\n border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0d1013!important;box-shadow:none!important;\n}\n#chapter-11 .lm-manifesto-foundation .manifesto-origin,#chapter-11 .lm-manifesto-foundation .manifesto-clarity{margin:0!important}\n#chapter-11 .manifesto-origin>span,#chapter-11 .manifesto-section-heading>span,\n#chapter-11 .manifesto-practice-heading>span{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.2em!important}\n#chapter-11 .manifesto-origin h3,#chapter-11 .manifesto-section-heading h3,\n#chapter-11 .manifesto-practice-heading h3{\n margin:9px 0 12px!important;color:#f2f5f7!important;\n font:900 clamp(22px,2.8vw,34px)/1 Inter,Arial,sans-serif!important;letter-spacing:-.045em!important;text-shadow:none!important;\n}\n#chapter-11 .manifesto-origin p,#chapter-11 .manifesto-section-heading p,\n#chapter-11 .manifesto-practice-heading p{color:#9ca7b0!important;font:400 10px/1.65 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-clarity{margin:0!important}\n#chapter-11 .manifesto-clarity-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}\n#chapter-11 .manifesto-clarity-grid article,#chapter-11 .manifesto-clarity-grid .manifesto-clarity-isnt{\n min-width:0!important;padding:14px!important;border:1px solid var(--lm-border)!important;border-radius:0!important;background:#11161a!important;\n}\n#chapter-11 .manifesto-clarity-grid article>span{color:var(--lm-accent)!important;font:850 12px Inter,Arial,sans-serif!important;letter-spacing:.13em!important}\n#chapter-11 .manifesto-clarity-grid .manifesto-clarity-isnt>span{color:#e5a5b7!important}\n#chapter-11 .manifesto-clarity-grid ul{gap:8px!important}\n#chapter-11 .manifesto-clarity-grid li{padding-left:20px!important;color:#aeb8c0!important;font:400 9px/1.55 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-clarity-grid li:before{color:var(--lm-accent)!important;font-size:11px!important}\n#chapter-11 .manifesto-clarity-grid .manifesto-clarity-isnt li:before{color:#e5a5b7!important}\n#chapter-11 .manifesto-people-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:9px!important}\n#chapter-11 .manifesto-people-grid article{\n display:flex!important;flex-direction:column!important;min-width:0!important;overflow:hidden!important;\n padding:0!important;border:1px solid var(--lm-border)!important;border-bottom:2px solid var(--creator-color,var(--lm-accent))!important;\n border-radius:0!important;background:#11161a!important;\n}\n#chapter-11 .manifesto-people-grid article img{display:block!important;width:100%!important;aspect-ratio:4/4.4!important;object-fit:cover!important;filter:grayscale(1)!important;transition:filter .2s ease!important}\n#chapter-11 .manifesto-people-grid article:hover img{filter:none!important}\n#chapter-11 .manifesto-people-grid article h4{margin:0!important;padding:10px 10px 3px!important;color:#f0f3f5!important;font:850 10px Inter,Arial,sans-serif!important;letter-spacing:.03em!important}\n#chapter-11 .manifesto-people-grid article p{margin:0!important;padding:4px 10px 12px!important;color:#87929c!important;font:400 8px/1.5 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-history-line{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important;margin:20px 0 0!important;padding:0!important;list-style:none!important}\n#chapter-11 .manifesto-history-line li{min-width:0!important;padding:18px!important;border:1px solid var(--lm-border)!important;border-left:2px solid var(--lm-accent)!important;background:#11161a!important}\n#chapter-11 .manifesto-history-line li>span{color:var(--lm-accent)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.15em!important}\n#chapter-11 .manifesto-history-line li h4{margin:9px 0!important;color:#f2f5f7!important;font:850 15px Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-history-line li p{margin:0!important;color:#9da7b0!important;font:400 9px/1.6 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-values-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:9px!important}\n#chapter-11 .manifesto-values-grid article{min-width:0!important;padding:17px!important;border:1px solid var(--lm-border)!important;background:#11161a!important}\n#chapter-11 .manifesto-values-grid article>b{color:var(--lm-accent)!important;font:900 17px Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-values-grid article h4{margin:10px 0!important;color:#f0f3f5!important;font:850 11px Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-values-grid article p,#chapter-11 .manifesto-values-grid article small{color:#9ba6af!important;font:400 9px/1.6 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-values-grid article small strong{color:var(--lm-accent)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.12em!important}\n#chapter-11 .manifesto-phase-tabs{display:flex!important;flex-wrap:wrap!important;gap:6px!important;margin:18px 0 10px!important}\n#chapter-11 .manifesto-phase-tabs button{min-height:40px!important;padding:0 13px!important;color:#aeb8c0!important;background:#0a0d10!important;border:1px solid var(--lm-border)!important;border-radius:0!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.1em!important}\n#chapter-11 .manifesto-phase-tabs button[aria-selected=true]{color:#061014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important}\n#chapter-11 .manifesto-phase-panel{padding:20px!important;border:1px solid var(--lm-border)!important;background:#11161a!important}\n#chapter-11 .manifesto-phase-panel h4{color:#f2f5f7!important;font:850 13px Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-phase-panel p{color:#a4aeb7!important;font:400 10px/1.65 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-offer{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}\n#chapter-11 .manifesto-offer article{min-width:0!important;padding:18px!important;border:1px solid var(--lm-border)!important;background:#11161a!important}\n#chapter-11 .manifesto-offer article>span{color:var(--lm-accent)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-11 .manifesto-offer article h3{margin:11px 0!important;color:#eef2f4!important;font:850 16px/1.15 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-offer article p{color:#9ca7b0!important;font:400 9px/1.6 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-onboarding-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:9px!important}\n#chapter-11 .manifesto-onboarding-grid article{min-width:0!important;padding:17px!important;border:1px solid var(--lm-border)!important;background:#11161a!important}\n#chapter-11 .manifesto-onboarding-grid article>b{color:var(--lm-accent)!important;font:900 18px Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-onboarding-grid article h4{margin:9px 0!important;color:#eef2f4!important;font:850 11px Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-onboarding-grid article p{color:#9da7b0!important;font:400 9px/1.6 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-faq-list{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;max-width:none!important}\n#chapter-11 .manifesto-faq-list details{border:1px solid var(--lm-border)!important;background:#11161a!important}\n#chapter-11 .manifesto-faq-list summary{min-height:48px!important;padding:12px!important;color:#e9eef1!important;font:800 9px/1.4 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-faq-list details[open] summary{color:var(--lm-accent)!important}\n#chapter-11 .manifesto-faq-list details p{padding:0 12px 14px!important;color:#9da7b0!important;font:400 9px/1.6 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-history-link{display:inline-flex!important;margin-top:15px!important;color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.1em!important}\n#chapter-11 .manifesto-invitation{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center!important;gap:18px!important}\n#chapter-11 .manifesto-invitation h3{color:#f0f3f5!important;font:850 19px/1.1 Inter,Arial,sans-serif!important}\n#chapter-11 .manifesto-invitation .chapter-actions{display:flex!important;flex-direction:column!important;gap:7px!important}\n#chapter-11 .manifesto-invitation .chapter-cta{min-height:38px!important;padding:0 12px!important;color:#071014!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important;font:800 7px Inter,Arial,sans-serif!important}\n\n/* 05 · COMUNIDAD — puerta de entrada, participación y pertenencia. */\n#chapter-9 .belonging-hero{\n position:relative!important;display:flex!important;align-items:flex-end!important;min-height:430px!important;\n padding:clamp(26px,5vw,62px)!important;overflow:hidden!important;border:1px solid var(--lm-border)!important;\n border-radius:0!important;background:#0b0e11!important;box-shadow:none!important;\n}\n#chapter-9 .belonging-hero>img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center 42%!important;filter:saturate(.58) contrast(1.06)!important}\n#chapter-9 .belonging-hero-shade{position:absolute!important;inset:0!important;background:linear-gradient(90deg,rgba(5,7,9,.96),rgba(5,7,9,.72) 54%,rgba(5,7,9,.12))!important}\n#chapter-9 .belonging-hero-copy{position:relative!important;z-index:1!important;max-width:780px!important}\n#chapter-9 .belonging-kicker{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.2em!important}\n#chapter-9 .belonging-hero h2{margin:16px 0!important;color:#f2f5f7!important;font:900 clamp(44px,6.2vw,82px)/.9 Inter,Arial,sans-serif!important;letter-spacing:-.07em!important;text-shadow:none!important}\n#chapter-9 .belonging-hero h2 em{color:var(--lm-accent)!important;font-style:normal!important}\n#chapter-9 .belonging-hero-copy p{max-width:620px!important;color:#c1c9cf!important;font:400 13px/1.7 Inter,Arial,sans-serif!important}\n#chapter-9 .lm-community-foundation{display:grid!important;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)!important;gap:10px!important;margin-top:14px!important}\n#chapter-9 .belonging-intro,#chapter-9 .belonging-growth,\n#chapter-9 .belonging-community-principles,#chapter-9 .belonging-bottom{\n min-width:0!important;margin:14px 0 0!important;padding:clamp(18px,2.7vw,28px)!important;\n border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0e1115!important;box-shadow:none!important;\n}\n#chapter-9 .lm-community-foundation .belonging-intro,#chapter-9 .lm-community-foundation .belonging-growth{margin:0!important}\n#chapter-9 .belonging-index{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.18em!important}\n#chapter-9 .belonging-intro h3,#chapter-9 .belonging-growth h3,\n#chapter-9 .belonging-principles-heading h3{\n margin:11px 0!important;color:#f1f4f6!important;font:850 clamp(22px,2.8vw,34px)/1.03 Inter,Arial,sans-serif!important;letter-spacing:-.04em!important;text-shadow:none!important;\n}\n#chapter-9 .belonging-intro p,#chapter-9 .belonging-growth p,\n#chapter-9 .belonging-principles-heading p{color:#9da8b1!important;font:400 10px/1.7 Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-growth ul{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important;margin:17px 0 0!important;padding:0!important;list-style:none!important}\n#chapter-9 .belonging-growth li{position:relative!important;min-width:0!important;padding:10px 10px 10px 24px!important;color:#b3bdc5!important;background:#12171c!important;border:1px solid var(--lm-border)!important;font:400 8px/1.5 Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-growth li:before{content:\"↗\"!important;position:absolute!important;left:9px!important;top:9px!important;color:var(--lm-accent)!important;font-weight:900!important}\n#chapter-9 .belonging-path-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important;margin:14px 0 0!important}\n#chapter-9 .belonging-path-card{\n display:flex!important;flex-direction:column!important;min-width:0!important;padding:21px!important;\n border:1px solid var(--lm-border)!important;border-top:2px solid var(--lm-accent)!important;\n border-radius:0!important;background:#11161a!important;box-shadow:none!important;\n}\n#chapter-9 .belonging-path-card>span{color:var(--lm-accent)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-9 .belonging-path-card h3{margin:13px 0!important;color:#f1f4f6!important;font:850 17px/1.12 Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-path-card p{margin:0 0 20px!important;color:#9da7b0!important;font:400 9px/1.65 Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-path-card .chapter-cta{margin-top:auto!important;min-height:40px!important;padding:0 10px!important;color:#071014!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important;font:800 7px Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-path-featured{background:linear-gradient(145deg,#13232a,#11161a)!important}\n#chapter-9 .belonging-principles-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:9px!important;margin-top:17px!important}\n#chapter-9 .belonging-principles-grid article{min-width:0!important;padding:17px!important;border:1px solid var(--lm-border)!important;background:#11161a!important}\n#chapter-9 .belonging-principles-grid article>span{color:var(--lm-accent)!important;font:900 18px Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-principles-grid h4{margin:10px 0!important;color:#eef2f4!important;font:850 11px Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-principles-grid p{color:#9da7b0!important;font:400 9px/1.6 Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-community-archive{display:flex!important;justify-content:space-between!important;align-items:center!important;gap:16px!important;margin-top:14px!important;padding:18px!important;border:1px solid var(--lm-border)!important;background:#11161a!important}\n#chapter-9 .belonging-community-archive span{color:var(--lm-accent)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.15em!important}\n#chapter-9 .belonging-community-archive strong{display:block;margin:8px 0!important;color:#f1f4f6!important;font:850 14px Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-community-archive p{margin:0!important;color:#929da6!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-bottom{display:flex!important;justify-content:space-between!important;align-items:center!important;gap:16px!important}\n#chapter-9 .belonging-bottom p{margin:0!important;color:#e8edf0!important;font:850 15px Inter,Arial,sans-serif!important}\n#chapter-9 .belonging-bottom .chapter-cta{min-height:40px!important;padding:0 12px!important;color:#061014!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important;font:800 7px Inter,Arial,sans-serif!important}\n\n/* 08 · EN VIVO — escenario activo, cola, canales y archivo integrado. */\n#chapter-10{max-width:var(--lm-content)!important}\n#chapter-10 .lm-live-hero{\n display:grid!important;grid-template-columns:minmax(0,1fr) minmax(210px,.38fr)!important;\n align-items:end!important;gap:25px!important;padding:clamp(22px,3.5vw,44px)!important;\n border:1px solid var(--lm-border)!important;background:linear-gradient(120deg,#10161b,#090c0f)!important;\n}\n#chapter-10 .lm-live-kicker{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.22em!important}\n#chapter-10 #en-vivo{margin:13px 0!important;color:#f1f4f6!important;font:900 clamp(36px,5.2vw,66px)/.94 Inter,Arial,sans-serif!important;letter-spacing:-.06em!important;text-shadow:none!important}\n#chapter-10 .live-lead{max-width:750px!important;margin:0!important;color:#a2adb6!important;font:400 12px/1.7 Inter,Arial,sans-serif!important}\n#chapter-10 .lm-live-reference{padding:16px!important;border:1px solid var(--lm-border)!important;background:#0b0f12!important}\n#chapter-10 .lm-live-reference strong{display:block;color:var(--lm-accent)!important;font:900 26px Inter,Arial,sans-serif!important}\n#chapter-10 .lm-live-reference span{display:block;margin-top:6px;color:#7f8a94!important;font:800 7px/1.5 Inter,Arial,sans-serif!important;letter-spacing:.16em!important}\n#chapter-10 .lm-live-status{display:flex!important;flex-wrap:wrap!important;gap:8px!important;margin:12px 0!important}\n#chapter-10 .lm-live-status span{padding:8px 10px!important;color:#aeb8c0!important;border:1px solid var(--lm-border)!important;background:#0d1114!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.12em!important}\n#chapter-10 .lm-live-status .is-live{color:#f4f7f8!important;border-color:#b44c60!important;background:#28151a!important}\n#chapter-10 .live-program{display:flex!important;flex-direction:column!important;gap:18px!important;margin:0!important;padding:18px!important;border:1px solid var(--lm-border)!important;background:#0c1013!important;color:#eef2f4!important}\n#chapter-10 .live-program .lp-status{display:flex!important;align-items:center!important;gap:9px 13px!important;padding:13px 15px!important;color:#c4ced5!important;background:#11171c!important;border:1px solid var(--lm-border)!important;border-left:2px solid var(--lm-accent)!important;border-radius:0!important;box-shadow:none!important;font:800 8px/1.5 Inter,Arial,sans-serif!important;letter-spacing:.11em!important}\n#chapter-10 .live-program .lp-status.is-live{color:#fff!important;background:#201318!important;border-left-color:#e55b73!important}\n#chapter-10 .live-program .lp-status small{color:#89959e!important;font:400 9px/1.5 Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-dot{width:7px!important;height:7px!important;background:#77838c!important}\n#chapter-10 .live-program .lp-status.is-live .lp-dot,#chapter-10 .live-program .lp-badge.is-live .lp-dot{background:#ee657d!important}\n#chapter-10 .live-program .lp-stage{display:grid!important;grid-template-columns:minmax(0,1.55fr) minmax(250px,.72fr)!important;gap:13px!important;align-items:start!important}\n#chapter-10 .live-program .lp-stage-main{min-width:0!important;display:flex!important;flex-direction:column!important;gap:10px!important}\n#chapter-10 .live-program .lp-screen{width:100%!important;aspect-ratio:16/9!important;border:1px solid var(--lm-border)!important;border-radius:0!important;background:#050708!important;box-shadow:none!important}\n#chapter-10 .live-program .lp-screen-title{color:#fff!important;font:850 clamp(20px,2.8vw,36px)/1.05 Inter,Arial,sans-serif!important;letter-spacing:-.03em!important;text-shadow:0 2px 12px rgba(0,0,0,.7)!important}\n#chapter-10 .live-program .lp-eyebrow{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-10 .live-program .lp-badge{padding:6px 9px!important;color:#071014!important;background:var(--lm-accent)!important;border:0!important;border-radius:0!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.1em!important}\n#chapter-10 .live-program .lp-badge.is-live{color:#fff!important;background:#b43b54!important}\n#chapter-10 .live-program .lp-badge.is-dark{color:#e0e6ea!important;background:rgba(5,8,11,.78)!important}\n#chapter-10 .live-program .lp-controls{display:flex!important;flex-wrap:wrap!important;gap:7px!important}\n#chapter-10 .live-program .lp-btn{min-height:39px!important;padding:0 12px!important;color:#c9d1d7!important;background:#12181d!important;border:1px solid var(--lm-border)!important;border-radius:0!important;box-shadow:none!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.1em!important}\n#chapter-10 .live-program .lp-btn.is-primary{color:#071014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important}\n#chapter-10 .live-program .lp-btn.is-ghost{color:#b4bec6!important;background:#0a0d10!important;border-color:var(--lm-border)!important}\n#chapter-10 .live-program .lp-queue{min-width:0!important;padding:13px!important;background:#10161b!important;border:1px solid var(--lm-border)!important;border-radius:0!important;box-shadow:none!important}\n#chapter-10 .live-program .lp-queue-head{align-items:center!important}\n#chapter-10 .live-program .lp-queue-head h3{color:#f0f4f6!important;font:850 13px Inter,Arial,sans-serif!important;letter-spacing:.01em!important}\n#chapter-10 .live-program .lp-queue-head span{color:#78848e!important;font:700 7px Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-queue-list{gap:6px!important;max-height:465px!important}\n#chapter-10 .live-program .lp-q{display:flex!important;align-items:center!important;gap:9px!important;min-width:0!important;min-height:60px!important;padding:7px!important;color:#e8edf0!important;background:#0b1014!important;border:1px solid var(--lm-border)!important;border-radius:0!important;box-shadow:none!important}\n#chapter-10 .live-program .lp-q.is-current{background:#142127!important;border-color:var(--lm-accent)!important}\n#chapter-10 .live-program .lp-q-img{width:68px!important;height:45px!important;border:0!important;border-radius:0!important}\n#chapter-10 .live-program .lp-q-title{color:#e8edf0!important;font:750 8px/1.35 Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-q-meta{color:#77848d!important;font:500 7px Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-section{gap:11px!important}\n#chapter-10 .live-program .lp-section-head h2{color:#f0f4f6!important;font:850 18px Inter,Arial,sans-serif!important;letter-spacing:-.02em!important;text-shadow:none!important}\n#chapter-10 .live-program .lp-section-head p,#chapter-10 .live-program .lp-section-head span{color:#89959e!important;font:400 9px/1.55 Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-section-head a{color:var(--lm-accent)!important}\n#chapter-10 .live-program .lp-chips{gap:7px!important}\n#chapter-10 .live-program .lp-chip{min-height:54px!important;padding:5px 10px 5px 5px!important;color:#dbe2e7!important;background:#11171c!important;border:1px solid var(--lm-border)!important;border-radius:0!important;box-shadow:none!important}\n#chapter-10 .live-program .lp-chip.is-on{border-color:var(--lm-accent)!important;background:#142027!important}\n#chapter-10 .live-program .lp-chip.is-live{border-color:#a83e56!important;background:#25151a!important}\n#chapter-10 .live-program .lp-chip.is-all{min-width:72px!important}\n#chapter-10 .live-program .lp-chip-all{font:850 13px Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-chip-img{width:38px!important;height:38px!important;border:1px solid var(--lm-border)!important;filter:grayscale(.65)!important}\n#chapter-10 .live-program .lp-chip-name{color:#eaf0f3!important;font:800 8px Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-chip-sub{color:#89949e!important;font:500 7px Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-rails{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:13px!important}\n#chapter-10 .live-program .lp-rail,#chapter-10 .live-program .lp-rail.is-side{min-width:0!important}\n#chapter-10 .live-program .lp-cards{gap:7px!important}\n#chapter-10 .live-program .lp-card{display:flex!important;gap:10px!important;min-width:0!important;padding:8px!important;color:#e6ecef!important;background:#11171c!important;border:1px solid var(--lm-border)!important;border-radius:0!important;box-shadow:none!important;text-decoration:none!important}\n#chapter-10 .live-program .lp-card.is-dark{color:#e6ecef!important;background:#11171c!important}\n#chapter-10 .live-program .lp-card-img{width:62px!important;height:62px!important;border:0!important;border-radius:0!important}\n#chapter-10 .live-program .lp-card-title,#chapter-10 .live-program .lp-card-title.is-plain{color:#eaf0f3!important;font:750 9px/1.4 Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-card-tag,#chapter-10 .live-program .lp-card-tag.is-cyan{color:var(--lm-accent)!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.13em!important}\n#chapter-10 .live-program .lp-card-note{color:#77838d!important;font:400 7px Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-when{min-width:0!important;padding:10px!important;background:#11171c!important;border:1px solid var(--lm-border)!important;border-radius:0!important}\n#chapter-10 .live-program .lp-when-img{width:38px!important;height:38px!important;border:1px solid var(--lm-border)!important}\n#chapter-10 .live-program .lp-when strong{color:#eaf0f3!important;font:800 8px Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-when span span{color:#8e99a2!important;font:400 8px/1.45 Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-footer{display:flex!important;gap:14px!important;padding:17px!important;color:#dce4e8!important;background:#11171c!important;border:1px solid var(--lm-border)!important;border-radius:0!important;box-shadow:none!important}\n#chapter-10 .live-program .lp-footer strong{color:#f1f4f6!important;font:850 14px Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-footer span{color:#919ca5!important;font:400 9px/1.55 Inter,Arial,sans-serif!important}\n#chapter-10 .live-program .lp-note{color:#75818b!important;font:400 8px/1.5 Inter,Arial,sans-serif!important}\n#chapter-10 .lm-live-reference .is-live{color:#fff!important}\n@media(max-width:900px){\n #chapter-10 .lm-live-hero{grid-template-columns:1fr!important}\n #chapter-10 .live-program .lp-stage{grid-template-columns:minmax(0,1fr)!important}\n #chapter-10 .live-program .lp-queue-list{max-height:320px!important}\n}\n@media(max-width:760px){\n #chapter-10 .live-program{padding:10px!important}\n #chapter-10 .live-program .lp-rails{grid-template-columns:1fr!important}\n #chapter-10 .live-program .lp-screen{aspect-ratio:16/10!important}\n #chapter-10 .live-program .lp-card-cta{display:none!important}\n #chapter-10 .live-program .lp-footer{flex-direction:column!important;align-items:flex-start!important}\n}\n\n/* 11 · MAPA MULTIVERSAL — constelación conectada y progreso personal. */\n#chapter-13 .multiverse-hero{\n display:grid!important;grid-template-columns:minmax(0,1fr) minmax(180px,.35fr)!important;\n align-items:end!important;gap:25px!important;padding:clamp(24px,4vw,46px)!important;\n border:1px solid var(--lm-border)!important;border-radius:0!important;\n background:radial-gradient(ellipse at 82% 10%,rgba(105,217,237,.12),transparent 34%),linear-gradient(125deg,#10161b,#090c0f)!important;\n box-shadow:none!important;\n}\n#chapter-13 .multiverse-kicker{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.21em!important}\n#chapter-13 #multiverse-title{margin:13px 0!important;color:#f3f6f8!important;font:900 clamp(34px,5.1vw,66px)/.94 Inter,Arial,sans-serif!important;letter-spacing:-.065em!important;text-shadow:none!important}\n#chapter-13 #multiverse-title em{color:var(--lm-accent)!important;font-style:normal!important}\n#chapter-13 .multiverse-hero p{max-width:760px!important;color:#a1acb5!important;font:400 11px/1.7 Inter,Arial,sans-serif!important}\n#chapter-13 .lm-map-reference{padding:15px!important;border:1px solid var(--lm-border)!important;background:#0d1114!important}\n#chapter-13 .lm-map-reference strong{display:block;color:var(--lm-accent)!important;font:900 25px Inter,Arial,sans-serif!important}\n#chapter-13 .lm-map-reference span{display:block;margin-top:7px;color:#7e8993!important;font:800 7px/1.5 Inter,Arial,sans-serif!important;letter-spacing:.15em!important}\n#chapter-13 .lm-map-layout{display:grid!important;grid-template-columns:minmax(0,1.45fr) minmax(280px,.75fr)!important;gap:13px!important;align-items:start!important;margin-top:14px!important}\n#chapter-13 .multiverse-map-section,#chapter-13 .multiverse-progress-section,#chapter-13 .multiverse-achievements-section{\n min-width:0!important;margin:0!important;padding:clamp(16px,2.3vw,25px)!important;\n border:1px solid var(--lm-border)!important;border-radius:0!important;background:#0d1013!important;box-shadow:none!important;\n}\n#chapter-13 .lm-map-main{min-width:0!important}\n#chapter-13 .lm-map-side{display:grid!important;gap:12px!important;min-width:0!important}\n#chapter-13 .lm-map-legend{padding:15px!important;border:1px solid var(--lm-border)!important;background:#11171c!important}\n#chapter-13 .lm-map-legend>small{display:block;color:var(--lm-accent)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-13 .lm-map-legend h3{margin:8px 0!important;color:#f0f4f6!important;font:850 14px Inter,Arial,sans-serif!important}\n#chapter-13 .lm-map-legend p{margin:0!important;color:#8d98a1!important;font:400 9px/1.6 Inter,Arial,sans-serif!important}\n#chapter-13 .multiverse-section-heading{margin:0 0 16px!important}\n#chapter-13 .multiverse-section-heading>span{color:var(--lm-accent)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.17em!important}\n#chapter-13 .multiverse-section-heading h3{margin:9px 0!important;color:#f1f4f6!important;font:850 clamp(18px,2.3vw,27px)/1.05 Inter,Arial,sans-serif!important;letter-spacing:-.035em!important}\n#chapter-13 .multiverse-section-heading p{color:#8f9aa3!important;font:400 9px/1.6 Inter,Arial,sans-serif!important}\n#chapter-13 .multiverse-map{min-width:0!important;border:1px solid var(--lm-border)!important;background:#090d10!important;overflow:hidden!important}\n#chapter-13 .multiverse-map-canvas{\n position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;\n gap:16px!important;min-width:0!important;padding:15px!important;background:\n radial-gradient(circle at 50% 50%,rgba(105,217,237,.08),transparent 35%),#090d10!important;\n}\n#chapter-13 .multiverse-connections{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:0!important;opacity:.65!important;pointer-events:none!important}\n#chapter-13 .multiverse-connections line{stroke:rgba(105,217,237,.32)!important;stroke-width:1.5!important;stroke-dasharray:5 7!important}\n#chapter-13 .multiverse-node-row{position:relative!important;z-index:1!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;align-items:stretch!important}\n#chapter-13 .multiverse-core{\n position:relative!important;z-index:1!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;\n width:min(100%,230px)!important;min-height:94px!important;align-self:center!important;margin:0 auto!important;padding:15px!important;\n border:1px solid rgba(105,217,237,.55)!important;border-radius:0!important;background:#10191e!important;box-shadow:0 0 38px rgba(105,217,237,.09)!important;\n}\n#chapter-13 .multiverse-core>span{display:grid!important;place-items:center!important;width:32px!important;height:32px!important;margin-bottom:6px!important;color:#061014!important;background:var(--lm-accent)!important;font:900 13px Inter,Arial,sans-serif!important}\n#chapter-13 .multiverse-core strong{color:#eff4f6!important;font:850 9px Inter,Arial,sans-serif!important;letter-spacing:.15em!important}\n#chapter-13 .multiverse-core small{margin-top:5px!important;color:#87949d!important;font:700 6px Inter,Arial,sans-serif!important;letter-spacing:.13em!important}\n#chapter-13 .multiverse-node{\n --creator-color:var(--lm-accent);position:relative!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important;\n min-width:0!important;overflow:hidden!important;padding:0!important;color:#eaf0f3!important;\n border:1px solid var(--lm-border)!important;border-bottom:2px solid var(--creator-color)!important;border-radius:0!important;\n background:#11171b!important;box-shadow:none!important;text-align:left!important;cursor:pointer!important;\n}\n#chapter-13 .multiverse-node:hover,#chapter-13 .multiverse-node:focus-visible{\n border-color:var(--creator-color)!important;background:#171f24!important;transform:translateY(-2px)!important;\n}\n#chapter-13 .multiverse-node img{display:block!important;width:100%!important;aspect-ratio:1/1!important;object-fit:cover!important;filter:grayscale(1)!important;transition:filter .18s ease!important}\n#chapter-13 .multiverse-node:hover img,#chapter-13 .multiverse-node:focus-visible img{filter:none!important}\n#chapter-13 .multiverse-node-number{display:block!important;margin:8px 8px 4px!important;color:#7f8b94!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.13em!important}\n#chapter-13 .multiverse-node strong{display:block!important;margin:0 8px 5px!important;color:#eff3f5!important;font:850 8px/1.2 Inter,Arial,sans-serif!important}\n#chapter-13 .multiverse-node-role{display:block!important;margin:0 8px 6px!important;color:var(--creator-color)!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.07em!important}\n#chapter-13 .multiverse-node-areas{display:flex!important;flex-direction:column!important;gap:3px!important;width:100%!important;padding:0 8px 8px!important}\n#chapter-13 .multiverse-node-areas i{display:block!important;overflow:hidden!important;color:#8f9aa3!important;font:400 6px/1.35 Inter,Arial,sans-serif!important;font-style:normal!important;text-overflow:ellipsis!important}\n#chapter-13 .multiverse-node em{display:block!important;margin-top:auto!important;width:100%!important;padding:8px!important;color:#071014!important;background:var(--creator-color)!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.08em!important;font-style:normal!important;text-align:center!important}\n#chapter-13 .community-missions,#chapter-13 .community-achievements{display:grid!important;grid-template-columns:1fr!important;gap:7px!important}\n#chapter-13 .community-mission,#chapter-13 .community-achievement{\n min-width:0!important;padding:13px!important;border:1px solid var(--lm-border)!important;border-radius:0!important;background:#11171b!important;box-shadow:none!important;\n}\n#chapter-13 .community-mission-top{display:flex!important;justify-content:space-between!important;gap:8px!important}\n#chapter-13 .community-mission-top span{color:var(--lm-accent)!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.14em!important}\n#chapter-13 .community-mission-top b{color:#84909a!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.1em!important}\n#chapter-13 .community-mission h4,#chapter-13 .community-achievement h4{margin:9px 0 5px!important;color:#eff3f5!important;font:850 10px/1.25 Inter,Arial,sans-serif!important}\n#chapter-13 .community-mission p,#chapter-13 .community-achievement p{margin:0!important;color:#8f9aa3!important;font:400 8px/1.55 Inter,Arial,sans-serif!important}\n#chapter-13 .community-progress-track{height:4px!important;margin:12px 0 6px!important;border-radius:0!important;background:#283138!important}\n#chapter-13 .community-progress-track i{display:block!important;height:100%!important;background:var(--lm-accent)!important}\n#chapter-13 .community-mission small{color:#78848d!important;font:700 7px Inter,Arial,sans-serif!important}\n#chapter-13 .community-achievement{display:grid!important;grid-template-columns:32px minmax(0,1fr)!important;gap:9px!important;align-items:center!important}\n#chapter-13 .achievement-seal{display:grid!important;place-items:center!important;width:30px!important;height:30px!important;color:var(--lm-accent)!important;border:1px solid var(--lm-border)!important;background:#0a0f12!important;font:900 13px Inter,Arial,sans-serif!important}\n#chapter-13 .community-achievement.is-unlocked{border-left:2px solid var(--lm-accent)!important}\n#chapter-13 .community-achievement.is-unlocked .achievement-seal{color:#071014!important;background:var(--lm-accent)!important}\n#chapter-13 .community-achievement small{color:#7e8992!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.1em!important}\n#chapter-13 .community-progress-note{margin:14px 0 0!important;padding:11px!important;color:#77838c!important;border:1px solid var(--lm-border)!important;background:#0b0f12!important;font:400 8px/1.55 Inter,Arial,sans-serif!important}\n@media(max-width:980px){\n #chapter-1 .origin-editorial-hero{grid-template-columns:1fr!important}\n #chapter-1 .origin-editorial-founders{max-height:360px!important}\n #chapter-1 .origin-editorial-evolution{grid-template-columns:1fr!important}\n #chapter-11 .lm-manifesto-foundation{grid-template-columns:1fr!important}\n #chapter-13 .multiverse-hero{grid-template-columns:1fr!important}\n #chapter-13 .lm-map-layout{grid-template-columns:1fr!important}\n #chapter-13 .lm-map-side{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n #chapter-13 .lm-map-legend{grid-column:1/-1!important}\n}\n@media(max-width:700px){\n #chapter-1 .origin-editorial-timeline{grid-template-columns:1fr!important}\n #chapter-1 .lm-origin-summary{grid-template-columns:1fr!important}\n #chapter-1 .lm-origin-summary article{border-right:0!important;border-bottom:1px solid var(--lm-border)!important}\n #chapter-1 .lm-origin-summary article:last-child{border-bottom:0!important}\n #chapter-11 .manifesto-clarity-grid,#chapter-11 .manifesto-history-line,\n #chapter-11 .manifesto-offer,#chapter-11 .manifesto-faq-list{grid-template-columns:1fr!important}\n #chapter-11 .manifesto-people-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n #chapter-11 .manifesto-values-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n #chapter-11 .manifesto-onboarding-grid{grid-template-columns:1fr!important}\n #chapter-11 .manifesto-invitation{grid-template-columns:1fr!important}\n #chapter-11 .manifesto-invitation .chapter-actions{width:100%!important}\n #chapter-11 .manifesto-invitation .chapter-cta{width:100%!important;box-sizing:border-box!important}\n #chapter-9 .lm-community-foundation{grid-template-columns:1fr!important}\n #chapter-9 .belonging-growth ul{grid-template-columns:1fr!important}\n #chapter-9 .belonging-path-grid{grid-template-columns:1fr!important}\n #chapter-9 .belonging-principles-grid{grid-template-columns:1fr!important}\n #chapter-9 .belonging-community-archive,#chapter-9 .belonging-bottom{flex-direction:column!important;align-items:flex-start!important}\n #chapter-9 .belonging-bottom .chapter-cta,#chapter-9 .belonging-community-archive .chapter-cta{width:100%!important}\n #chapter-10 .lm-live-hero{padding:20px!important}\n #chapter-13 .lm-map-side{grid-template-columns:1fr!important}\n #chapter-13 .multiverse-node-row{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n #chapter-13 .multiverse-map-canvas{gap:10px!important;padding:9px!important}\n #chapter-13 .multiverse-core{min-height:82px!important}\n}\n@media(max-width:420px){\n #chapter-11 .manifesto-people-grid,#chapter-11 .manifesto-values-grid{grid-template-columns:1fr!important}\n #chapter-13 .multiverse-node{font-size:8px!important}\n}\n@media(prefers-reduced-motion:reduce){\n #chapter-1 *,#chapter-11 *,#chapter-9 *,#chapter-10 *,#chapter-13 *{scroll-behavior:auto!important;transition:none!important;animation:none!important}\n}\n\n#chapter-11 .lm-manifesto-facts{display:flex!important;flex-wrap:wrap!important;gap:7px!important;margin:16px 0 0!important}\n#chapter-11 .lm-manifesto-facts span{display:inline-flex!important;align-items:center!important;gap:6px!important;padding:8px 10px!important;color:#95a1aa!important;background:#0d1216!important;border:1px solid var(--lm-border)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.12em!important}\n#chapter-11 .lm-manifesto-facts b{color:var(--lm-accent)!important;font:900 13px Inter,Arial,sans-serif!important}\n#chapter-13 .lm-map-hero-copy{min-width:0!important}\n#chapter-13 .lm-map-hero-copy>#multiverse-title{max-width:960px!important}\n#chapter-13 .lm-map-hero-copy>p{max-width:740px!important;margin:12px 0 0!important}\n#chapter-13 .lm-map-reference{align-self:end!important}\n@media(max-width:980px){#chapter-13 .lm-map-reference{max-width:240px!important}}\n\n/* Pulido cromático de CTAs y paginación heredada. */\n#chapter-9 .belonging-community-archive .chapter-cta,\n#chapter-9 .belonging-bottom .chapter-cta,\n#chapter-11 .manifesto-invitation .chapter-cta,\n#chapter-1 .origin-editorial-cta .chapter-cta,\n#chapter-13 .chapter-cta{\n color:#061014!important;background:var(--lm-accent)!important;border:1px solid var(--lm-accent)!important;\n border-radius:0!important;box-shadow:none!important;text-shadow:none!important;\n}\n#chapter-9 .belonging-community-archive .chapter-cta:hover,\n#chapter-9 .belonging-bottom .chapter-cta:hover,\n#chapter-11 .manifesto-invitation .chapter-cta:hover{background:#a8edf7!important;border-color:#a8edf7!important}\n.chapter-pager{\n display:grid!important;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)!important;\n align-items:center!important;gap:8px!important;margin:28px 0 0!important;padding:12px 0 0!important;\n border-top:1px solid var(--lm-border)!important;background:transparent!important;\n}\n.chapter-pager a,.chapter-pager button{\n display:inline-flex!important;align-items:center!important;justify-content:center!important;\n min-height:38px!important;padding:0 12px!important;color:#aab4bd!important;\n background:#0e1115!important;border:1px solid var(--lm-border)!important;border-radius:0!important;\n box-shadow:none!important;text-shadow:none!important;font:800 7px/1.3 Inter,Arial,sans-serif!important;\n letter-spacing:.1em!important;text-decoration:none!important;\n}\n.chapter-pager a:hover,.chapter-pager button:hover{\n color:#061014!important;background:var(--lm-accent)!important;border-color:var(--lm-accent)!important;\n}\n.chapter-pager a:focus-visible,.chapter-pager button:focus-visible{\n outline:2px solid var(--lm-accent)!important;outline-offset:3px!important;\n}\n#chapter-11 .manifesto-people-grid article img.lm-portrait-unavailable,\n#chapter-13 .multiverse-node img.lm-portrait-unavailable{display:none!important}\n\n/* En el Mapa, la constelación ocupa todo el ancho y misiones/insignias se reparten debajo. */\n#chapter-13 .lm-map-layout{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:13px!important}\n#chapter-13 .lm-map-side{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}\n#chapter-13 .lm-map-legend{grid-column:1/-1!important}\n#chapter-13 .multiverse-map-canvas{padding:clamp(12px,2vw,24px)!important;gap:clamp(14px,2vw,22px)!important}\n#chapter-13 .multiverse-node-row{gap:clamp(9px,1.4vw,18px)!important}\n#chapter-13 .community-missions{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}\n#chapter-13 .community-achievements{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}\n@media(max-width:760px){\n #chapter-13 .lm-map-side{grid-template-columns:1fr!important}\n #chapter-13 .lm-map-legend{grid-column:auto!important}\n #chapter-13 .community-missions,#chapter-13 .community-achievements{grid-template-columns:1fr!important}\n}\n\n/* Compatibilidad visual con los contratos de navegación y capítulos originales. */\nbody>header .header-top{grid-template-columns:auto minmax(0,1fr) auto auto!important}\nbody>header .primary-navigation{\n display:flex!important;align-items:center!important;justify-content:space-between!important;\n flex-wrap:nowrap!important;gap:clamp(8px,1.2vw,17px)!important;min-width:0!important;\n overflow:visible!important;background:transparent!important;\n}\nbody>header .nav-act{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;gap:5px!important;min-width:0!important;padding:0 8px!important;border-left:1px solid var(--lm-border)!important}\nbody>header .nav-act:first-child{border-left:0!important;padding-left:0!important}\nbody>header .nav-act-label{display:block!important;color:#65727c!important;font:800 6px/1 Inter,Arial,sans-serif!important;letter-spacing:.16em!important;white-space:nowrap!important}\nbody>header .nav-act-items{display:flex!important;align-items:center!important;flex-wrap:nowrap!important;gap:clamp(7px,1vw,14px)!important;min-width:0!important}\nbody>header .primary-navigation .nav-btn{\n display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:30px!important;\n padding:0 1px!important;color:#9ba5ae!important;background:transparent!important;border:0!important;\n border-bottom:2px solid transparent!important;border-radius:0!important;box-shadow:none!important;\n font:800 8px/1 Inter,Arial,sans-serif!important;letter-spacing:.09em!important;white-space:nowrap!important;\n}\nbody>header .primary-navigation .nav-btn:hover,\nbody>header .primary-navigation .nav-btn.active,\nbody>header .primary-navigation .nav-btn[aria-current=page]{\n color:#f2f5f7!important;background:transparent!important;border-bottom-color:var(--lm-accent)!important;\n}\nbody>header .primary-navigation .nav-btn-brand{color:var(--lm-accent)!important}\nbody>header .lm-sound-control{\n display:inline-flex!important;align-items:center!important;justify-content:center!important;\n min-height:30px!important;padding:0 5px!important;color:#7f8b95!important;background:transparent!important;\n border:0!important;box-shadow:none!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.08em!important;\n}\nbody>header .lm-brand-cta{min-width:100px!important;min-height:34px!important;padding:0 12px!important;font-size:8px!important;letter-spacing:.13em!important}\n@media(max-width:1100px){\n body>header .header-top{grid-template-columns:auto minmax(0,1fr) auto!important;grid-template-rows:56px auto!important;gap:0 8px!important}\n body>header .primary-navigation{grid-column:1/-1!important;grid-row:2!important;justify-content:flex-start!important;gap:10px!important;\n  min-height:42px!important;padding:2px 0 7px!important;overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none!important;\n  overscroll-behavior-x:contain!important}\n body>header .primary-navigation::-webkit-scrollbar{display:none!important}\n body>header .nav-act{flex:0 0 auto!important;gap:4px!important;padding:0 10px!important}\n body>header .nav-act-label{font-size:6px!important}\n body>header .primary-navigation .nav-btn{font-size:7px!important;letter-spacing:.08em!important}\n body>header .lm-sound-control{display:none!important}\n body>header .lm-brand-cta{grid-column:3!important;grid-row:1!important}\n}\n@media(max-width:760px){\n body{padding-top:100px!important}\n body>header .header-top{grid-template-columns:minmax(0,1fr) auto!important;grid-template-rows:56px 42px!important;min-height:98px!important}\n body>header .logo-container{grid-column:1!important;grid-row:1!important}\n body>header .lm-brand-cta{grid-column:2!important;grid-row:1!important;min-height:32px!important}\n body>header .primary-navigation{grid-column:1/-1!important;grid-row:2!important;min-height:42px!important}\n body>header .nav-act-items{gap:15px!important}\n body>header .primary-navigation .nav-btn{font-size:7px!important}\n}\n@media(max-width:480px){\n body{padding-top:94px!important}\n body>header .header-top{grid-template-rows:52px 40px!important;min-height:92px!important}\n body>header .header-brand-emblem{width:26px!important;height:26px!important;flex-basis:26px!important}\n body>header .title-group h1{font-size:8px!important;letter-spacing:.1em!important}\n body>header .title-group p{display:none!important}\n body>header .primary-navigation{min-height:40px!important;gap:8px!important}\n body>header .nav-act{padding:0 8px!important}\n body>header .nav-act-label{font-size:5px!important}\n body>header .nav-act-items{gap:11px!important}\n body>header .primary-navigation .nav-btn{font-size:6px!important;letter-spacing:.04em!important}\n body>header .lm-brand-cta{min-height:30px!important;padding:0 8px!important;font-size:6px!important}\n}\n\n/* El Roster nativo sigue siendo la única fuente de fichas y controles. */\n#chapter-2 #roster-home{display:block!important}\n#chapter-2 #roster-selector{display:grid!important;width:100%!important;max-width:100%!important}\n#chapter-2 #roster-selector .comic-roster-heading{display:flex!important;align-items:end!important;justify-content:space-between!important;gap:20px!important;margin:0 0 18px!important;padding:0 0 15px!important;border-bottom:1px solid var(--lm-border)!important}\n#chapter-2 #roster-selector .comic-roster-heading>span{color:var(--lm-accent)!important;font:800 8px Inter,Arial,sans-serif!important;letter-spacing:.18em!important}\n#chapter-2 #roster-selector .comic-roster-heading h2{margin:8px 0!important;color:#f3f6f8!important;font:900 clamp(30px,4vw,48px)/.98 Inter,Arial,sans-serif!important;letter-spacing:-.05em!important;text-shadow:none!important}\n#chapter-2 #roster-selector .comic-roster-heading p{max-width:470px!important;color:#929da7!important;font:400 10px/1.6 Inter,Arial,sans-serif!important}\n#chapter-2 #roster-selector .roster-v3-kpis{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:0!important;border:1px solid var(--lm-border)!important;background:#0c0f12!important}\n#chapter-2 #roster-selector .roster-v3-kpi{padding:13px!important;border-right:1px solid var(--lm-border)!important;background:transparent!important;box-shadow:none!important}\n#chapter-2 #roster-selector .roster-v3-toolbar{padding:13px!important;border:1px solid var(--lm-border)!important;background:#0d1013!important;box-shadow:none!important}\n#chapter-2 #roster-selector .roster-v3-toolbar input,#chapter-2 #roster-selector .roster-v3-toolbar select{min-height:39px!important;color:#eaf0f3!important;background:#080a0d!important;border:1px solid var(--lm-border)!important;border-radius:0!important}\n#chapter-2 #roster-selector .roster-v3-group-grid,#chapter-2 #roster-selector .comic-roster-grid{\n display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important;\n width:100%!important;max-width:100%!important;\n}\n#chapter-2 #roster-selector .comic-roster-card{\n --creator-color:var(--lm-accent);display:block!important;min-width:0!important;overflow:hidden!important;\n border:1px solid var(--lm-border)!important;border-bottom:2px solid var(--creator-color)!important;\n border-radius:0!important;background:#0d1013!important;box-shadow:none!important;transform:none!important;\n}\n#chapter-2 #roster-selector .comic-roster-photo{position:relative!important;display:block!important;overflow:hidden!important;background:#090b0e!important}\n#chapter-2 #roster-selector .comic-roster-photo img{\n display:block!important;width:100%!important;aspect-ratio:4/4.5!important;height:auto!important;max-height:330px!important;\n object-fit:cover!important;object-position:center 18%!important;filter:grayscale(1) contrast(1.06)!important;\n transition:filter .2s ease,transform .25s ease!important;\n}\n#chapter-2 #roster-selector .comic-roster-card:hover .comic-roster-photo img,\n#chapter-2 #roster-selector .comic-roster-card:focus-visible .comic-roster-photo img{filter:none!important;transform:scale(1.025)!important}\n#chapter-2 #roster-selector .comic-roster-photo-shade{background:linear-gradient(0deg,rgba(4,6,8,.96),rgba(4,6,8,.05) 80%)!important}\n#chapter-2 #roster-selector .comic-roster-photo-copy{padding:42px 11px 11px!important}\n#chapter-2 #roster-selector .comic-roster-photo-copy small{color:var(--creator-color)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.13em!important}\n#chapter-2 #roster-selector .comic-roster-photo-copy strong{color:#f4f6f8!important;font:850 clamp(14px,1.5vw,21px)/1.05 Inter,Arial,sans-serif!important;letter-spacing:-.03em!important;text-shadow:none!important}\n#chapter-2 #roster-selector .comic-roster-card-data{display:grid!important;gap:8px!important;padding:11px!important;background:#0d1013!important}\n#chapter-2 #roster-selector .comic-roster-badges{display:flex!important;flex-wrap:wrap!important;gap:5px!important}\n#chapter-2 #roster-selector .comic-roster-badges b{padding:5px 6px!important;color:#adb8c1!important;background:#11171c!important;border:1px solid var(--lm-border)!important;border-radius:0!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.08em!important}\n#chapter-2 #roster-selector .roster-v3-metrics{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:6px!important}\n#chapter-2 #roster-selector .roster-v3-metric{min-width:0!important;padding:8px 6px!important;border:1px solid var(--lm-border)!important;background:#11161a!important}\n#chapter-2 #roster-selector .roster-v3-metric-label{color:#76828c!important;font:800 6px Inter,Arial,sans-serif!important;letter-spacing:.08em!important}\n#chapter-2 #roster-selector .roster-v3-metric-value{color:var(--creator-color)!important;font:850 12px Inter,Arial,sans-serif!important}\n#chapter-2 #roster-selector .roster-v3-metric-detail{color:#7f8a94!important;font:400 6px/1.4 Inter,Arial,sans-serif!important}\n#chapter-2 #roster-selector .comic-roster-card-footer strong{color:var(--creator-color)!important;font:800 7px Inter,Arial,sans-serif!important;letter-spacing:.12em!important}\n#chapter-2 #roster-selector .roster-v3-group>h3{color:#f2f5f7!important;font:850 20px Inter,Arial,sans-serif!important}\n#chapter-2 #roster-selector .roster-v3-group>p{color:#89949e!important;font:400 10px/1.5 Inter,Arial,sans-serif!important}\n#chapter-2 #roster-selector .roster-v3-group-count{color:#78848e!important;font:800 7px Inter,Arial,sans-serif!important}\n#chapter-2 #hero-profile-page.roster-selector-panel{display:block!important}\n#chapter-2 #hero-profile-page.roster-selector-panel[hidden]{display:none!important}\n@media(max-width:900px){\n #chapter-2 #roster-selector .roster-v3-group-grid,#chapter-2 #roster-selector .comic-roster-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n}\n@media(max-width:640px){\n #chapter-2 #roster-selector .roster-v3-kpis{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n #chapter-2 #roster-selector .roster-v3-toolbar{grid-template-columns:1fr 1fr!important}\n #chapter-2 #roster-selector .comic-roster-photo img{max-height:270px!important}\n #chapter-2 #roster-selector .roster-v3-metrics{grid-template-columns:1fr!important}\n}\n\n/* Portada: recuperar los tres accesos de conversión y los indicadores de datos. */\n#chapter-0 .executive-hero-copy{position:relative!important;z-index:2!important}\n#chapter-0 .executive-hero-copy h2{display:block!important}\n#chapter-0 .executive-hero-actions{display:flex!important;flex-wrap:wrap!important;gap:10px!important}\n#chapter-0 .executive-hero-actions .executive-button{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:45px!important;box-sizing:border-box!important}\n#chapter-0 .lm-home-ticker b{color:var(--lm-accent)!important;font:900 12px Inter,Arial,sans-serif!important}\n\n/* El sistema de estadísticas permanece montado y visible; el nuevo hero solo lo encabeza. */\n#chapter-3 .impact-live-board{display:block!important;visibility:visible!important}\n#chapter-3 #stats-summary{display:grid!important;visibility:visible!important}\n#chapter-3 #stats-summary .impact-kpi{display:block!important;visibility:visible!important}\n#chapter-3 #stats-channel-grid,#chapter-3 #stats-platform-grid,\n#chapter-3 #stats-twitch-comparison,#chapter-3 #stats-evolution,\n#chapter-3 #stats-week-grid,#chapter-3 #stats-table-body{visibility:visible!important}\n#chapter-3 .lm-statistics-hero{margin:0 0 20px!important}\n\n/* Experiencias navega por anclas; ningún filtro o expediente se oculta detrás de una pestaña. */\n#chapter-12 [data-experience-view][hidden]{display:initial!important}\n#chapter-12 #arsenal-registry,#chapter-12 #collab-catalog,#chapter-12 #collab-games-registry,#chapter-12 #barfender-expediente{\n display:block!important;visibility:visible!important;scroll-margin-top:115px!important;\n}\n#chapter-12 #arsenal-search,#chapter-12 #arsenal-status-filter{display:block!important;visibility:visible!important;opacity:1!important}\n#chapter-12 .arsenal-registry,#chapter-12 .collab-registry,#chapter-12 .collab-session-grid{visibility:visible!important}\n";
  document.head.appendChild(style);
  document.documentElement.style.colorScheme = "dark";

  function goChapter(number, targetId, after) {
    if (typeof window.switchChapter === "function") window.switchChapter(Number(number));
    else {
      const panel = document.getElementById("chapter-" + number);
      $$(".chapter-panel").forEach(item => item.classList.toggle("active", item === panel));
    }
    if (typeof after === "function") {
      requestAnimationFrame(() => requestAnimationFrame(() => after()));
    } else if (targetId) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior:"smooth", block:"start" });
      }));
    } else {
      window.scrollTo({
        top:0,
        behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    }
  }

  function openBrandContact() {
    goChapter(6, null, () => {
      if (typeof window.setRecruitmentMode === "function") window.setRecruitmentMode("brand");
      const brand = document.getElementById("brand-proposal");
      if (brand) {
        brand.hidden = false;
        brand.scrollIntoView({ behavior:"smooth", block:"start" });
        const first = brand.querySelector("input,select,textarea,button");
        if (first) first.focus({ preventScroll:true });
      }
    });
  }

  function buildHeader() {
    const top = $(".header-top",header);
    const nav = $(".primary-navigation",header);
    const brand = $(".logo-container",header);
    if (!top || !nav || !brand) return;

    const oldSound = $("#sound-toggle",header);
    brand.setAttribute("role","link");
    brand.setAttribute("tabindex","0");
    brand.setAttribute("aria-label","Volver al inicio de Legión Multiversal");
    if (!brand.dataset.lmHomeBound) {
      brand.dataset.lmHomeBound = "true";
      brand.addEventListener("click",() => goChapter(0));
      brand.addEventListener("keydown",event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          goChapter(0);
        }
      });
    }

    const groups = [
      {
        act:"identity",
        label:"I · IDENTIDAD",
        items:[
          {label:"ORIGEN",chapter:1},
          {label:"QUIÉNES SOMOS",chapter:11},
          {label:"ROSTER",chapter:2,className:"nav-btn-roster"}
        ]
      },
      {
        act:"action",
        label:"II · EN ACCIÓN",
        items:[
          {label:"MÉTRICAS",chapter:3},
          {label:"EXPERIENCIAS",chapter:12},
          {label:"EN VIVO",chapter:10,className:"nav-btn-live"}
        ]
      },
      {
        act:"future",
        label:"III · FUTURO Y COMUNIDAD",
        items:[
          {label:"COMUNIDAD",chapter:9},
          {label:"ALIANZAS",chapter:8},
          {label:"SUMATE",chapter:6}
        ]
      }
    ];

    nav.replaceChildren();
    groups.forEach(group => {
      const wrapper = document.createElement("section");
      wrapper.className = "nav-act";
      wrapper.dataset.act = group.act;
      wrapper.innerHTML = '<span class="nav-act-label">' + esc(group.label) + '</span>';
      const items = document.createElement("div");
      items.className = "nav-act-items";
      group.items.forEach(item => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "nav-btn" + (item.className ? " " + item.className : "");
        button.textContent = item.label;
        button.dataset.chapter = String(item.chapter);
        button.setAttribute("aria-label",item.label);
        button.addEventListener("click",event => {
          event.preventDefault();
          if (item.chapter === 6) {
            goChapter(6,null,() => {
              if (typeof window.setRecruitmentMode === "function") window.setRecruitmentMode("creator");
            });
          } else if (item.chapter === 12) {
            goChapter(12,"collab-games-registry");
          } else {
            goChapter(item.chapter);
          }
        });
        items.appendChild(button);
      });
      if (group.act === "future") {
        const brandLink = document.createElement("a");
        brandLink.className = "nav-btn nav-btn-brand";
        brandLink.href = "./marcas/";
        brandLink.textContent = "PARA MARCAS ↗";
        items.appendChild(brandLink);
      }
      wrapper.appendChild(items);
      nav.appendChild(wrapper);
    });

    const cta = document.createElement("button");
    cta.type = "button";
    cta.className = "lm-brand-cta";
    cta.textContent = "SOY MARCA ↗";
    cta.addEventListener("click",openBrandContact);

    // Mantener el botón de sonido original: cambia su ubicación, no su contrato ni su handler.
    if (oldSound) {
      oldSound.classList.add("lm-sound-control");
      top.insertBefore(nav,oldSound);
      top.appendChild(cta);
    } else {
      top.insertBefore(nav,top.querySelector(".header-brand-emblem")?.parentElement?.nextSibling || null);
      top.appendChild(cta);
    }

    const activeObserver = new MutationObserver(syncNavigation);
    $$(".chapter-panel").forEach(panel => activeObserver.observe(panel,{
      attributes:true,attributeFilter:["class"]
    }));
    window.addEventListener("hashchange",syncNavigation);
    syncNavigation();

    function syncNavigation() {
      const active = $(".chapter-panel.active");
      let activeNumber = active ? active.id.replace("chapter-","") : "0";
      const hash = location.hash || "";
      if (hash.startsWith("#roster/")) activeNumber = "2";
      if (hash === "#estadisticas") activeNumber = "3";
      if (hash === "#colaboraciones") activeNumber = "12";
      if (hash === "#alianzas") activeNumber = "8";
      if (hash === "#reclutamiento") activeNumber = "6";
      $$(".primary-navigation .nav-btn[data-chapter]").forEach(button => {
        const selected = button.dataset.chapter === activeNumber;
        button.classList.toggle("active",selected);
        if (selected) button.setAttribute("aria-current","page");
        else button.removeAttribute("aria-current");
      });
    }
  }

  function rebuildHome() {
    const oldHero = $(".executive-hero", home);
    const sourceImage = oldHero ? $("img", oldHero) : null;
    const liveStrip = $(".home-live-strip", home);
    const image = sourceImage ? sourceImage.cloneNode(true) : null;
    if (image) {
      image.loading = "eager";
      image.fetchPriority = "high";
      image.alt = "Integrantes de Legión Multiversal reunidos frente a distintos universos";
    }

    home.replaceChildren();
    const hero = document.createElement("section");
    hero.className = "lm-home-hero executive-hero";
    hero.innerHTML =
      '<div class="lm-home-copy executive-hero-copy">' +
        '<span class="lm-eyebrow">MEDIA KIT 2026 · GAMING · CULTURA POP</span>' +
        '<h2 id="home-title" class="lm-home-title">OCHO VOCES.<span>UN MULTIVERSO.</span></h2>' +
        '<p class="lm-home-lead">Legión Multiversal es un colectivo de creadores de gaming y cultura pop con audiencias propias. Este media kit reúne sus números, sus canales y las experiencias que ya ejecutaron.</p>' +
        '<div class="lm-home-actions executive-hero-actions">' +
          '<button type="button" class="lm-action-primary executive-button" data-lm-action="creators">CONOCÉ A LOS CREADORES ↘</button>' +
          '<a class="lm-action-secondary executive-button" href="./marcas/">SOY MARCA ↗</a>' +
          '<button type="button" class="lm-action-secondary executive-button" data-lm-action="recruitment">QUIERO SUMARME ↗</button>' +
        '</div>' +
      '</div><figure class="lm-home-art" aria-hidden="true"></figure>';
    if (image) $(".lm-home-art",hero).appendChild(image);

    const kpis = document.createElement("section");
    kpis.className = "lm-home-kpis";
    kpis.setAttribute("aria-label","Indicadores públicos del colectivo");
    kpis.innerHTML =
      '<article class="lm-home-kpi"><small>SEGUIDORES EN TWITCH</small><strong data-home-kpi="followers">—</strong><em>Suma de los siete canales de Twitch</em></article>' +
      '<article class="lm-home-kpi"><small>PROMEDIO SIMULTÁNEO</small><strong data-home-kpi="average">—</strong><em>Suma de promedios muestreados por canal</em></article>' +
      '<article class="lm-home-kpi"><small>PICO SUMADO POR CANAL</small><strong data-home-kpi="peak">—</strong><em>Suma de máximos individuales observados</em></article>' +
      '<article class="lm-home-kpi"><small>CAMPAÑAS COMPLETADAS</small><strong data-home-kpi="campaigns">8</strong><em>Documentadas en Lurkit</em></article>';

    const ticker = document.createElement("div");
    ticker.className = "lm-home-ticker";
    ticker.setAttribute("aria-label","Datos de contexto de la Legión");
    ticker.innerHTML =
      '<span><b data-indicator="profiles">8</b> PERFILES OFICIALES</span>' +
      '<span><b data-indicator="sessions">0</b> SESIONES REGISTRADAS</span>' +
      '<span><b data-indicator="games">0</b> JUEGOS CATALOGADOS</span>' +
      '<span><b data-indicator="pov">0</b> POV PUBLICADOS</span>' +
      '<span>BARFENDER · 4 CANALES</span>';

    const live = document.createElement("div");
    live.className = "lm-home-live";
    if (liveStrip) live.appendChild(liveStrip);

    const editorial = document.createElement("div");
    editorial.className = "lm-editorial-acts";
    editorial.id = "home-editorial-acts";
    editorial.setAttribute("aria-label","Explorá Legión Multiversal");
    editorial.innerHTML =
      '<section class="lm-home-roster">' +
        '<div class="lm-section-head"><div><small>01 / IDENTIDAD</small><h3>OCHO IDENTIDADES.</h3></div><p>Siete canales de Twitch y uno de YouTube. Cada perfil conserva su voz, su comunidad y su color propio.</p></div>' +
        '<div id="lm-roster-rail" class="lm-roster-rail" aria-label="Acceso a los ocho expedientes"><p>Consultando identidades…</p></div>' +
      '</section>' +
      '<section class="lm-home-act-overview">' +
        '<div class="lm-section-head"><div><small>02 / EL RECORRIDO</small><h3>UNA LEGIÓN. TRES ACTOS.</h3></div><p>Una historia compartida, experiencias documentadas y oportunidades para crear algo en conjunto.</p></div>' +
        '<div class="lm-home-acts-grid">' +
          '<article class="lm-home-act lm-act-one"><small>ACTO I · LA LEGIÓN</small><h4>Quiénes somos</h4><p>De dónde venimos, qué nos une y quiénes forman parte del equipo.</p><nav aria-label="Identidad"><button type="button" data-go="1">ORIGEN ↗</button><button type="button" data-go="11">VALORES ↗</button><button type="button" data-go="2" data-open-chapter="2">ROSTER ↗</button></nav></article>' +
          '<article class="lm-home-act lm-act-two"><small>ACTO II · LA EVIDENCIA</small><h4>Lo que hacemos</h4><p>Actividad pública, directos, sesiones, juegos y POV con fuente y fecha.</p><nav aria-label="Evidencia"><button type="button" data-go="3">MÉTRICAS ↗</button><button type="button" data-go="12" data-target="collab-games-registry">BITÁCORA ↗</button><button type="button" data-go="10">EN VIVO ↗</button><button type="button" data-go="9">COMUNIDAD ↗</button></nav></article>' +
          '<article class="lm-home-act lm-act-three"><small>ACTO III · EL FUTURO</small><h4>Trabajemos juntos</h4><p>Credenciales, propuestas comerciales y nuevas incorporaciones conversadas con cada creador.</p><nav aria-label="Servicios"><button type="button" data-go="8">ALIANZAS ↗</button><button type="button" data-brand="true">CONTACTO ↗</button><button type="button" data-go="6" data-mode="creator">RECLUTAMIENTO ↗</button><button type="button" data-go="13">MAPA ↗</button></nav></article>' +
        '</div>' +
      '</section>' +
      '<section class="lm-home-sessions">' +
        '<div class="lm-section-head"><div><small>03 / ARCHIVO VIVO</small><h3>ÚLTIMAS EXPERIENCIAS.</h3></div><p>Partidas compartidas, fechas, participantes y POV publicados por sus propios canales.</p></div>' +
        '<div class="lm-session-grid" id="lm-session-log"><p>Consultando la Bitácora…</p></div>' +
      '</section>';

    home.append(hero,kpis,ticker,live,editorial);
    home.querySelector('[data-lm-action="creators"]')?.addEventListener("click",() => goChapter(2));
    home.querySelector('[data-lm-action="recruitment"]')?.addEventListener("click",() => goChapter(6,null,() => { if (typeof window.setRecruitmentMode === "function") window.setRecruitmentMode("creator"); }));
    editorial.addEventListener("click",event => {
      const brandButton = event.target.closest("[data-brand]");
      if (brandButton) { event.preventDefault(); openBrandContact(); return; }
      const button = event.target.closest("[data-go]");
      if (!button) return;
      event.preventDefault();
      const chapter = Number(button.dataset.go);
      const target = button.dataset.target || null;
      if (button.dataset.mode === "creator") {
        goChapter(chapter,null,() => {
          if (typeof window.setRecruitmentMode === "function") window.setRecruitmentMode("creator");
        });
      } else goChapter(chapter,target);
    });
    return editorial;
  }

  function buildFooter() {
    if (!footer) return;
    footer.className = "lm-footer";
    footer.innerHTML =
      '<div class="lm-footer-grid">' +
        '<section class="lm-footer-brand"><strong>LEGIÓN<br>MULTIVERSAL</strong><p>Diferentes mundos. Una misma Legión. Un colectivo de creadores independientes que construye experiencias compartidas.</p></section>' +
        '<section><h4>SECCIONES</h4><div class="lm-footer-links">' +
          '<button data-footer-go="1">Origen</button><button data-footer-go="2">Roster</button><button data-footer-go="3">Métricas</button><button data-footer-go="12">Experiencias</button>' +
        '</div></section>' +
        '<section><h4>COMUNIDAD</h4><div class="lm-footer-links">' +
          '<button data-footer-go="9">Comunidad</button><button data-footer-go="10">En vivo</button><button data-footer-go="11">Valores</button><button data-footer-go="13">Mapa multiversal</button>' +
        '</div></section>' +
        '<section><h4>TRABAJEMOS JUNTOS</h4><div class="lm-footer-links">' +
          '<button data-footer-go="8">Alianzas</button><button data-footer-brand="true">Contacto comercial</button><a href="https://twitch.tv/losmoriartys" target="_blank" rel="noopener noreferrer">Twitch</a><a href="https://www.youtube.com/@patoteexplica" target="_blank" rel="noopener noreferrer">YouTube · Pato Oratoris</a>' +
        '</div></section>' +
      '</div>' +
      '<div class="lm-footer-wordmark" aria-hidden="true">LEGIÓN MULTIVERSAL</div>' +
      '<div class="lm-footer-bottom"><span>DIFERENTES MUNDOS. UNA MISMA LEGIÓN.</span><span>DATOS PÚBLICOS · FUENTES Y PERÍODOS IDENTIFICADOS</span><span>© LEGIÓN MULTIVERSAL</span></div>';
    footer.addEventListener("click",event => {
      const brandButton = event.target.closest("[data-footer-brand]");
      if (brandButton) { openBrandContact(); return; }
      const button = event.target.closest("[data-footer-go]");
      if (button) goChapter(Number(button.dataset.footerGo));
    });
  }



  function buildRosterDirectory() {
    const home = document.getElementById("roster-home");
    const selector = document.getElementById("roster-selector");
    if (!home || !selector) return selector;
    // El motor original renderRosterSelector() y roster-enhancements.js son la fuente canónica.
    // Mantener ese DOM intacto conserva filtros, estadísticas, perfiles, accesibilidad y rutas.
    selector.classList.add("lm-roster-native-directory");
    selector.removeAttribute("hidden");
    selector.removeAttribute("aria-hidden");
    home.removeAttribute("hidden");
    return selector;
  }

  function renderRosterDirectory() {
    // El Roster real se construye con renderRosterSelector() y roster-enhancements.js.
    // Esta función queda como no-op de compatibilidad para consumidores de datos de portada.
    return document.getElementById("roster-selector");
  }

    function rebuildStatisticsPage() {
    const chapter = document.getElementById("chapter-3");
    if (!chapter || chapter.dataset.lmStatisticsRebuilt === "true") return;
    const board = $(".impact-live-board",chapter);
    const summary = $("#stats-summary",chapter);
    const chart = $("#lm-audience-panel",chapter);
    const table = $("#lm-metrics-table-panel",chapter);
    if (!board || !summary) return;
    chapter.dataset.lmStatisticsRebuilt = "true";

    const hero = document.createElement("header");
    hero.className = "lm-statistics-hero";
    hero.innerHTML =
      '<div class="lm-statistics-hero-copy"><small>ESTADÍSTICAS · ACTIVIDAD Y ALCANCE</small>' +
      '<h2>NÚMEROS CON<br><span>FUENTE Y FECHA.</span></h2>' +
      '<p>Audiencia, actividad y alcance por canal. Cada cifra conserva su plataforma, período, cobertura y fecha de captura. Las métricas de Twitch son observaciones por muestreo; YouTube se presenta por separado.</p></div>' +
      '<aside class="lm-statistics-reference"><strong>LM / 04</strong><span>INFORME DE IMPACTO<br>DATOS PÚBLICOS · MÉTODO DECLARADO</span></aside>';

    const tag = $(".chapter-tag",chapter);
    if (tag) tag.insertAdjacentElement("afterend",hero);
    else chapter.insertBefore(hero,chapter.firstChild);

    // No se vacía, oculta ni mueve .impact-live-board: el colector y el dashboard
    // conservan #stats-summary, siete KPIs, directorios, filtros, tablas e historial.
    summary.classList.add("lm-statistics-summary");
    board.classList.add("lm-statistics-board");
    if (chart) chart.classList.add("lm-statistics-visual-comparison");
    if (table) table.classList.add("lm-statistics-creator-register");
  }

  function rebuildContactPage() {
    const chapter = document.getElementById("chapter-6");
    if (!chapter || chapter.dataset.lmContactRebuilt === "true") return;
    const tabs = $(".recruitment-tabs",chapter);
    const brand = $("#brand-proposal",chapter);
    const creator = $("#creator-application",chapter);
    const privacy = $(".recruitment-contact-note",chapter);
    if (!tabs || !brand || !creator) return;
    chapter.dataset.lmContactRebuilt = "true";
    const layout = document.createElement("div");
    layout.className = "lm-contact-layout";
    const copy = document.createElement("section");
    copy.className = "lm-contact-copy";
    copy.innerHTML =
      '<span class="lm-contact-kicker">06 — CONTACTO</span>' +
      '<h2>TU PRÓXIMA<br>CAMPAÑA EMPIEZA<br><span>AQUÍ.</span></h2>' +
      '<p>Contanos qué querés lograr, qué fechas manejás y qué tipo de experiencia imaginás. Revisamos cada propuesta y definimos participantes, entregables y condiciones antes de confirmar cualquier acción.</p>' +
      '<div class="lm-contact-steps">' +
        '<article class="lm-contact-step"><span>01</span><div><strong>CONTANOS EL OBJETIVO</strong><p>Juego, campaña, fechas y qué esperás de la colaboración.</p></div></article>' +
        '<article class="lm-contact-step"><span>02</span><div><strong>ARMAMOS LA PROPUESTA</strong><p>Creadores, formatos, entregables y alcance estimado por canal.</p></div></article>' +
        '<article class="lm-contact-step"><span>03</span><div><strong>CONFIRMAMOS POR ESCRITO</strong><p>Condiciones y tiempos antes de cualquier acción o publicación.</p></div></article>' +
      '</div>';
    const formShell = document.createElement("section");
    formShell.className = "lm-contact-form-shell";
    formShell.setAttribute("aria-label","Formulario de contacto");
    formShell.append(tabs,brand,creator);
    if (privacy) formShell.appendChild(privacy);
    layout.append(copy,formShell);
    chapter.replaceChildren(layout);
    if (typeof window.setRecruitmentMode === "function") window.setRecruitmentMode("brand");
  }

  function rebuildBitacoraHeading() {
    const registry = document.getElementById("collab-games-registry");
    if (!registry || registry.dataset.lmHeadingUpdated === "true") return;
    const heading = $(".collab-registry-heading",registry);
    if (!heading) return;
    heading.dataset.lmHeadingUpdated = "true";
    const summary = $("#collab-registry-summary",registry);
    const sessionCount = $(".collab-session-card",registry).length ||
      (summary && Number($("article:first-child strong",summary)?.textContent) || 0);
    heading.innerHTML =
      '<div><span class="collab-kicker">BITÁCORA DE SESIONES</span>' +
      '<h3 id="collab-registry-title">PARTIDAS QUE SE CONVIERTEN EN HISTORIAS.</h3>' +
      '<p>' + (sessionCount ? sessionCount + ' sesiones registradas. ' : '') +
      'Cada ficha conserva el juego, el BIT, la fecha, quiénes participaron y los POV disponibles. Abrí una sesión para consultar su registro completo.</p></div>' +
      '<span class="collab-registry-stamp">ARCHIVO<br><strong>BIT</strong><br>LEGIÓN MULTIVERSAL</span>';
  }



  function makeChapterNav(chapter, items, afterElement) {
    if (!chapter || $(".lm-chapter-nav",chapter)) return $(".lm-chapter-nav",chapter);
    const nav = document.createElement("nav");
    nav.className = "lm-chapter-nav";
    nav.setAttribute("aria-label","Navegación interna del capítulo");
    nav.innerHTML = '<span class="lm-chapter-nav-label">EN ESTE EXPEDIENTE</span>' +
      items.map(item => '<button type="button" data-chapter-anchor="' + esc(item.id) + '">' + esc(item.label) + '</button>').join("");
    if (afterElement && afterElement.parentNode) afterElement.insertAdjacentElement("afterend",nav);
    else chapter.insertBefore(nav,chapter.children[1] || null);
    nav.addEventListener("click",event => {
      const button = event.target.closest("[data-chapter-anchor]");
      if (!button) return;
      const target = document.getElementById(button.dataset.chapterAnchor);
      if (!target) return;
      $$("[data-chapter-anchor]",nav).forEach(item => item.removeAttribute("aria-current"));
      button.setAttribute("aria-current","location");
      target.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",block:"start"});
    });
    return nav;
  }

  function addStableSectionId(element,id) {
    if (element && !element.id) element.id = id;
    return element;
  }

  function rebuildOriginChapter() {
    const chapter = document.getElementById("chapter-1");
    if (!chapter || chapter.dataset.lmEditorialBuilt === "true") return;
    const hero = $(".origin-editorial-hero",chapter);
    const timeline = $(".origin-editorial-chapter",chapter);
    const evolution = $(".origin-editorial-evolution",chapter);
    const present = $(".origin-editorial-present",chapter);
    if (!hero || !timeline || !evolution || !present) return;
    chapter.dataset.lmEditorialBuilt = "true";
    addStableSectionId(timeline,"origin-first-stage");
    addStableSectionId(evolution,"origin-identity-change");
    addStableSectionId(present,"origin-present");
    const summary = document.createElement("div");
    summary.className = "lm-origin-summary";
    summary.setAttribute("aria-label","Resumen del archivo de origen");
    summary.innerHTML =
      '<article><small>PUNTO DE PARTIDA</small><strong>2 FUNDADORES</strong></article>' +
      '<article><small>PRIMERA FORMACIÓN</small><strong>4 INTEGRANTES</strong></article>' +
      '<article><small>ARCHIVO ACTUAL</small><strong>8 PERFILES</strong></article>';
    hero.insertAdjacentElement("afterend",summary);
    makeChapterNav(chapter,[
      {id:"origin-first-stage",label:"PRIMERA ETAPA"},
      {id:"origin-identity-change",label:"CAMBIO DE IDENTIDAD"},
      {id:"origin-present",label:"PRESENTE"}
    ],hero);
    const timelineSteps = $$(".origin-editorial-step",timeline);
    timelineSteps.forEach((step,index) => {
      step.dataset.timelineStep = String(index+1);
    });
  }

  function enhanceManifestoPeople() {
    const grid = document.getElementById("manifesto-people-grid");
    if (!grid || grid.dataset.lmPortraitsRequested === "true") return;
    grid.dataset.lmPortraitsRequested = "true";
    Promise.all([
      loadJson("./data/roster.json"),
      loadJson("./data/creator-colors.json").catch(() => ({creators:{}}))
    ]).then(([rosterData,colorData]) => {
      const heroes = list(rosterData.heroes);
      const colors = colorData.creators || {};
      const normalise = value => String(value || "")
        .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
        .toLocaleLowerCase("es").replace(/[^a-z0-9]+/g,"");
      const paint = () => {
        const cards = $$("article",grid);
        cards.forEach((card,index) => {
          const title = $("h4",card);
          if (!title) return;
          const titleKey = normalise(title.textContent);
          const hero = heroes.find(item =>
            normalise(item.display_name) === titleKey ||
            normalise(item.name) === titleKey
          ) || heroes[index];
          if (!hero) return;
          const id = hero.id || hero.slug;
          const accent = colors[id]?.color || "#69d9ed";
          card.style.setProperty("--creator-color",accent);
          card.dataset.creatorId = id;
          card.setAttribute("aria-label","Perfil de " + (hero.display_name || hero.name));
          let img = $("img",card);
          if (!img) {
            const portrait = hero.portrait || hero.character_card || hero.img;
            if (portrait) {
              img = document.createElement("img");
              img.alt = "Retrato de " + (hero.display_name || hero.name);
              img.loading = "eager";
              img.decoding = "async";
              img.dataset.primarySrc = portrait;
              img.dataset.fallbackSrc = hero.character_card || hero.img || "";
              img.src = portrait;
              img.addEventListener("error",() => {
                const fallback = img.dataset.fallbackSrc;
                if (fallback && img.src !== new URL(fallback,location.href).href) {
                  img.dataset.fallbackSrc = "";
                  img.src = fallback;
                } else {
                  img.classList.add("lm-portrait-unavailable");
                  img.alt = "Retrato no disponible de " + (hero.display_name || hero.name);
                }
              });
              card.insertBefore(img,title);
            }
          } else {
            img.loading = "eager";
            if (!img.dataset.primarySrc) img.dataset.primarySrc = img.getAttribute("src") || "";
          }
          const description = $("p",card);
          if (description && !description.textContent.trim()) {
            description.textContent = hero.tagline || hero.bio || "";
          }
        });
      };
      const observer = new MutationObserver(paint);
      observer.observe(grid,{childList:true,subtree:true});
      paint();
    }).catch(error => console.warn("No se pudieron aplicar retratos de Quiénes somos:",error));
  }

  function rebuildManifestoChapter() {
    const chapter = document.getElementById("chapter-11");
    if (!chapter || chapter.dataset.lmEditorialBuilt === "true") return;
    const hero = $(".manifesto-hero",chapter);
    const origin = $(".manifesto-origin",chapter);
    const clarity = $(".manifesto-clarity",chapter);
    if (!hero || !origin || !clarity) return;
    chapter.dataset.lmEditorialBuilt = "true";
    const sections = [
      [".manifesto-clarity","manifesto-clarity"],
      [".manifesto-people","manifesto-people"],
      [".manifesto-history","manifesto-history"],
      [".manifesto-values","manifesto-values"],
      [".manifesto-practice","manifesto-practice"],
      [".manifesto-onboarding","manifesto-onboarding"],
      [".manifesto-faq","manifesto-faq"]
    ];
    sections.forEach(([selector,id]) => addStableSectionId($(selector,chapter),id));
    const foundation = document.createElement("div");
    foundation.className = "lm-manifesto-foundation";
    origin.insertAdjacentElement("beforebegin",foundation);
    foundation.append(origin,clarity);
    const facts = document.createElement("div");
    facts.className = "lm-manifesto-facts";
    facts.innerHTML =
      '<span><b>6</b> PRINCIPIOS</span><span><b>4</b> HITOS DOCUMENTADOS</span><span><b>3</b> ETAPAS DE COLABORACIÓN</span>';
    hero.insertAdjacentElement("afterend",facts);
    makeChapterNav(chapter,[
      {id:"manifesto-clarity",label:"IDENTIDAD"},
      {id:"manifesto-people","label":"PERSONAS"},
      {id:"manifesto-history",label:"HISTORIA"},
      {id:"manifesto-values",label:"PRINCIPIOS"},
      {id:"manifesto-practice",label:"PRÁCTICA"},
      {id:"manifesto-faq",label:"PREGUNTAS"}
    ],hero);
    enhanceManifestoPeople();
  }

  function rebuildCommunityChapter() {
    const chapter = document.getElementById("chapter-9");
    if (!chapter || chapter.dataset.lmEditorialBuilt === "true") return;
    const hero = $(".belonging-hero",chapter);
    const intro = $(".belonging-intro",chapter);
    const growth = $(".belonging-growth",chapter);
    const paths = $(".belonging-path-grid",chapter);
    const principles = $(".belonging-community-principles",chapter);
    if (!hero || !intro || !growth || !paths || !principles) return;
    chapter.dataset.lmEditorialBuilt = "true";
    addStableSectionId(intro,"community-open-door");
    addStableSectionId(growth,"community-growth");
    addStableSectionId(paths,"community-pathways");
    addStableSectionId(principles,"community-principles");
    const foundation = document.createElement("div");
    foundation.className = "lm-community-foundation";
    intro.insertAdjacentElement("beforebegin",foundation);
    foundation.append(intro,growth);
    makeChapterNav(chapter,[
      {id:"community-open-door",label:"PUERTA DE ENTRADA"},
      {id:"community-growth",label:"CRECER"},
      {id:"community-pathways",label:"PARTICIPAR"},
      {id:"community-principles",label:"CONVIVENCIA"}
    ],hero);
    const index = $(".belonging-index",principles);
    if (index) index.textContent = "03 / CÓMO CONVIVIMOS";
  }

  function refreshLiveSummary(host,summary) {
    if (!host || !summary) return;
    const liveNow = Boolean($(".lp-status.is-live",host));
    const channels = $$(".lp-chip:not(.lp-chip.is-all)",host).length;
    const queue = $$(".lp-q",host).length;
    summary.innerHTML =
      '<span class="' + (liveNow ? "is-live" : "") + '">' + (liveNow ? "● HAY TRANSMISIONES ACTIVAS" : "● SIN DIRECTOS CONFIRMADOS EN LA CAPTURA") + '</span>' +
      '<span>' + (channels || "—") + ' CANALES EN EL DIRECTORIO</span>' +
      '<span>' + (queue || "—") + ' MOMENTOS EN LA COLA</span>';
  }

  function rebuildLiveChapter() {
    const chapter = document.getElementById("chapter-10");
    const host = document.getElementById("live-directory");
    if (!chapter || !host || chapter.dataset.lmEditorialBuilt === "true") return;
    const title = $("#en-vivo",chapter);
    const lead = $(".live-lead",chapter);
    const tag = $(".chapter-tag",chapter);
    if (!title || !lead || !tag) return;
    chapter.dataset.lmEditorialBuilt = "true";
    const hero = document.createElement("header");
    hero.className = "lm-live-hero";
    const copy = document.createElement("div");
    copy.className = "lm-live-copy";
    copy.innerHTML = '<span class="lm-live-kicker">CENTRAL DE TRANSMISIONES · ESTADO PÚBLICO</span>';
    copy.append(title,lead);
    const reference = document.createElement("aside");
    reference.className = "lm-live-reference";
    reference.innerHTML = '<strong>ON AIR / LM</strong><span>DIRECTOS · CLIPS · VODS · YOUTUBE<br>ESTADO SUJETO A LA ÚLTIMA CAPTURA</span>';
    hero.append(copy,reference);
    tag.insertAdjacentElement("afterend",hero);
    const summary = document.createElement("div");
    summary.className = "lm-live-status";
    summary.setAttribute("aria-live","polite");
    host.insertAdjacentElement("beforebegin",summary);
    const stage = document.createElement("section");
    stage.className = "lm-live-stage";
    host.insertAdjacentElement("beforebegin",stage);
    stage.appendChild(host);
    const refresh = () => refreshLiveSummary(host,summary);
    const observer = new MutationObserver(refresh);
    observer.observe(host,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
    refresh();
  }

  function decorateMultiverseNodes(host) {
    if (!host || host.dataset.lmPortraitsReady === "true") return;
    host.dataset.lmPortraitsReady = "true";
    Promise.all([
      loadJson("./data/roster.json"),
      loadJson("./data/creator-colors.json").catch(() => ({creators:{}}))
    ]).then(([rosterData,colorData]) => {
      const heroes = list(rosterData.heroes);
      const colors = colorData.creators || {};
      const paint = () => {
        const nodes = $$(".multiverse-node",host);
        nodes.forEach((node,index) => {
          const hero = heroes[index];
          if (!hero) return;
          const id = hero.id || hero.slug;
          const color = colors[id]?.color || "#69d9ed";
          node.style.setProperty("--creator-color",color);
          node.dataset.creatorId = id;
          let img = $("img",node);
          if (!img) {
            const portrait = hero.portrait || hero.character_card || hero.img;
            if (!portrait) return;
            img = document.createElement("img");
            img.alt = "";
            img.loading = "eager";
            img.decoding = "async";
            img.dataset.fallbackSrc = hero.character_card || hero.img || "";
            img.src = portrait;
            img.addEventListener("error",() => {
              const fallback = img.dataset.fallbackSrc;
              if (fallback && img.src !== new URL(fallback,location.href).href) {
                img.dataset.fallbackSrc = "";
                img.src = fallback;
              } else {
                img.classList.add("lm-portrait-unavailable");
                img.removeAttribute("src");
              }
            });
            node.prepend(img);
          }
        });
      };
      const observer = new MutationObserver(paint);
      observer.observe(host,{childList:true,subtree:true});
      paint();
    }).catch(error => console.warn("No se pudieron decorar los nodos del Mapa:",error));
  }

  function rebuildMultiverseChapter() {
    const chapter = document.getElementById("chapter-13");
    if (!chapter || chapter.dataset.lmEditorialBuilt === "true") return;
    const hero = $(".multiverse-hero",chapter);
    const mapSection = $(".multiverse-map-section",chapter);
    const progress = $(".multiverse-progress-section",chapter);
    const achievements = $(".multiverse-achievements-section",chapter);
    const mapHost = document.getElementById("multiverse-map");
    if (!hero || !mapSection || !progress || !achievements || !mapHost) return;
    chapter.dataset.lmEditorialBuilt = "true";
    const mapTitle = $("#multiverse-map-title",chapter);
    const progressTitle = $("#multiverse-progress-title",chapter);
    const achievementsTitle = $("#multiverse-achievements-title",chapter);
    addStableSectionId(mapSection,"map-constellation");
    addStableSectionId(progress,"map-missions");
    addStableSectionId(achievements,"map-achievements");
    const reference = document.createElement("aside");
    reference.className = "lm-map-reference";
    reference.innerHTML = '<strong>LM / NEXUS</strong><span>MAPA DE PERFILES<br>CONEXIONES SIN JERARQUÍAS</span>';
    const heroCopy = document.createElement("div");
    heroCopy.className = "lm-map-hero-copy";
    const kicker = $(".multiverse-kicker",hero);
    const description = $("p",hero);
    if (kicker) heroCopy.appendChild(kicker);
    if (mapTitle) heroCopy.appendChild(mapTitle);
    if (description) heroCopy.appendChild(description);
    hero.replaceChildren(heroCopy,reference);
    const nav = makeChapterNav(chapter,[
      {id:"map-constellation",label:"CONSTELACIÓN"},
      {id:"map-missions",label:"MISIONES"},
      {id:"map-achievements",label:"INSIGNIAS"}
    ],hero);
    const layout = document.createElement("div");
    layout.className = "lm-map-layout";
    const main = document.createElement("div");
    main.className = "lm-map-main";
    const side = document.createElement("aside");
    side.className = "lm-map-side";
    const legend = document.createElement("section");
    legend.className = "lm-map-legend";
    legend.innerHTML =
      '<small>LECTURA DEL MAPA</small><h3>UN NODO, UNA PERSONA.</h3>' +
      '<p>Seleccioná cualquier perfil para abrir su expediente. Las líneas muestran pertenencia al mismo colectivo; no representan cargos, jerarquías ni acuerdos comerciales.</p>';
    hero.insertAdjacentElement("afterend",layout);
    main.appendChild(mapSection);
    side.append(legend,progress,achievements);
    layout.append(main,side);
    decorateMultiverseNodes(mapHost);
  }

  function rebuildRemainingChapters() {
    rebuildOriginChapter();
    rebuildManifestoChapter();
    rebuildCommunityChapter();
    rebuildLiveChapter();
    rebuildMultiverseChapter();
  }


  function addChapterNavigation() {
    const chapter = document.getElementById("chapter-12");
    if (chapter) {
      let nav = $(".lm-experience-nav",chapter);
      if (!nav) {
        nav = document.createElement("nav");
        nav.className = "lm-experience-nav";
        nav.setAttribute("aria-label","Vistas de experiencias de la Legión");
        nav.setAttribute("role","group");
        const cover = $(".collab-cover",chapter) || $(".chapter-tag",chapter);
        if (cover) cover.insertAdjacentElement("afterend",nav);
      }
      const views = [
        {id:"bitacora",label:"BITÁCORA",target:"#collab-games-registry"},
        {id:"catalogo",label:"CATÁLOGO",target:"#collab-catalog"},
        {id:"arsenal",label:"ARSENAL",target:"#arsenal-registry"},
        {id:"barfender",label:"CASO BARFENDER",target:"#barfender-expediente"}
      ];
      nav.innerHTML = views.map(view =>
        '<button type="button" data-experience-tab="' + view.id + '" aria-pressed="' + String(view.id === "bitacora") + '">' +
        view.label + '</button>'
      ).join("");

      const methodNodes = [$(".collab-intro",chapter),$(".collab-how",chapter)].filter(Boolean);
      let method = $(".lm-experience-method",chapter);
      if (!method && methodNodes.length) {
        method = document.createElement("details");
        method.className = "lm-experience-method";
        method.open = true;
        method.innerHTML =
          '<summary>METODOLOGÍA · CÓMO REGISTRAMOS LAS EXPERIENCIAS</summary>' +
          '<div class="lm-experience-method-content"></div>';
        const content = $(".lm-experience-method-content",method);
        methodNodes.forEach(node => content.appendChild(node));
        nav.insertAdjacentElement("afterend",method);
      }

      const setView = id => {
        const view = views.find(item => item.id === id) || views[0];
        $$("[data-experience-tab]",nav).forEach(button => {
          const active = button.dataset.experienceTab === view.id;
          button.setAttribute("aria-pressed",String(active));
          if (active) button.setAttribute("aria-current","location");
          else button.removeAttribute("aria-current");
        });
        nav.dataset.activeView = view.id;
        return view;
      };

      nav.addEventListener("click",event => {
        const button = event.target.closest("[data-experience-tab]");
        if (!button) return;
        const view = setView(button.dataset.experienceTab);
        const target = $(view.target,chapter);
        if (target) target.scrollIntoView({
          behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block:"start"
        });
      });
      nav.addEventListener("keydown",event => {
        if (!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
        const buttons = $$("[data-experience-tab]",nav);
        const currentIndex = buttons.indexOf(document.activeElement);
        let nextIndex = currentIndex;
        if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = buttons.length - 1;
        else nextIndex = (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
        event.preventDefault();
        buttons[nextIndex]?.focus();
        buttons[nextIndex]?.click();
      });
      chapter.addEventListener("click",event => {
        const bitLink = event.target.closest('a[href^="#bit-"],a[href="#collab-games-registry"]');
        if (bitLink) setView("bitacora");
        const arsenalLink = event.target.closest('a[href^="#arsenal-"],[data-open-arsenal]');
        if (arsenalLink) setView("arsenal");
      });
      // Todos los registros continúan en el DOM y visibles; el navegador solo desplaza y marca la vista.
      $$("#collab-games-registry,#collab-catalog,#arsenal-registry,#barfender-expediente",chapter).forEach(node => {
        node.removeAttribute("hidden");
        node.removeAttribute("aria-hidden");
      });
      setView("bitacora");
    }

    const quick = $(".alliance-quick-nav",document.getElementById("chapter-8"));
    if (quick) quick.setAttribute("aria-label","Navegación de servicios y alianzas");
  }

  function addStatisticsExperience() {
    const chapter = document.getElementById("chapter-3");
    const summary = document.getElementById("stats-summary");
    if (!chapter || !summary || document.getElementById("lm-audience-panel")) return;
    const chart = document.createElement("section");
    chart.className = "lm-audience-panel";
    chart.id = "lm-audience-panel";
    chart.setAttribute("aria-labelledby","lm-audience-title");
    chart.innerHTML =
      '<header class="lm-audience-head"><div><h3 id="lm-audience-title">AUDIENCIA POR CANAL</h3><p>COMPARACIÓN POR PLATAFORMA · VENTANA Y FUENTE EN CADA MÉTRICA</p></div>' +
      '<div class="lm-chart-switches" role="group" aria-label="Elegir métrica del gráfico">' +
        '<button type="button" data-stat-metric="followers" aria-pressed="true">SEGUIDORES</button>' +
        '<button type="button" data-stat-metric="average" aria-pressed="false">PROMEDIO</button>' +
        '<button type="button" data-stat-metric="peak" aria-pressed="false">PICO</button>' +
      '</div></header><div class="lm-audience-plot" id="lm-audience-plot" role="img" aria-label="Gráfico comparativo por canal"></div>' +
      '<p class="lm-chart-note">Los valores de Twitch corresponden a capturas públicas. Los canales de YouTube conservan sus unidades propias y no se mezclan con espectadores de Twitch; por eso pueden aparecer sin barra en esta comparativa.</p>';
    const table = document.createElement("section");
    table.className = "lm-metrics-table-panel";
    table.id = "lm-metrics-table-panel";
    table.setAttribute("aria-labelledby","lm-metrics-table-title");
    table.innerHTML =
      '<header class="lm-metrics-table-head"><div><h3 id="lm-metrics-table-title">REGISTRO POR CANAL</h3><p>UNA FILA POR CREADOR · FUENTES Y UNIDADES IDENTIFICADAS</p></div></header>' +
      '<div class="lm-table-scroll"><table class="lm-metrics-table"><thead><tr><th>CANAL</th><th>PLATAFORMA</th><th>SEGUIDORES / SUSCRIPTORES</th><th>PROMEDIO</th><th>PICO</th><th>DIRECTOS</th><th>CATEGORÍA PRINCIPAL</th></tr></thead><tbody id="lm-metrics-table-body"></tbody></table></div>' +
      '<div class="lm-metrics-table-foot">Twitch: seguidores acumulados y métricas observadas por muestreo. YouTube: suscriptores públicos. No se suman plataformas ni se interpretan valores faltantes como cero.</div>';
    summary.insertAdjacentElement("afterend",chart);
    chart.insertAdjacentElement("afterend",table);
  }

  function renderStatisticsExperience(heroes, metrics, colorMap, activity) {
    const chart = document.getElementById("lm-audience-panel");
    const plot = document.getElementById("lm-audience-plot");
    const body = document.getElementById("lm-metrics-table-body");
    if (!chart || !plot || !body) return;
    const rows = heroes.map(hero => {
      const id = hero.id || hero.slug;
      const account = list(hero.accounts).find(item => item.account_type === "creator_channel") ||
        list(hero.accounts)[0] || {};
      const platform = String(account.platform || list(hero.platforms)[0] || "unknown").toLowerCase();
      const items = list((metrics[id] || {}).metrics);
      const isYoutube = platform === "youtube";
      const followers = metricValue(items,isYoutube ? "subscribers" : "followers_total");
      const average = isYoutube ? null : metricValue(items,"average_viewers_sampled");
      const peak = isYoutube ? null : metricValue(items,"peak_viewers_sampled");
      const streams = isYoutube ? null : metricValue(items,"streams_observed");
      const login = String(account.login || hero.twitch || "").split("/").filter(Boolean).pop().toLowerCase();
      const channel = Object.values(activity || {}).find(item => String(item.login || "").toLowerCase() === login) || {};
      const games = list(channel.window && channel.window.game_breakdown);
      const category = isYoutube
        ? (list(hero.areas)[0] || "Video y análisis")
        : (channel.current_game || channel.current_category || (games[0] && games[0].name) || "Sin categoría reciente");
      return {
        id,slug:hero.slug || id,name:hero.display_name || hero.name || id,
        platform:platform.toUpperCase(),isYoutube,followers,average,peak,streams,
        category,color:colorMap[id]?.color || "#69d9ed"
      };
    });
    let selectedMetric = "followers";
    const metricLabel = {followers:"seguidores",average:"promedio de espectadores muestreados",peak:"pico de espectadores observado"};
    function paintChart() {
      const max = Math.max(1,...rows.map(row => Number(row[selectedMetric]) || 0));
      plot.innerHTML = rows.map(row => {
        const value = row.isYoutube ? null : row[selectedMetric];
        const height = value === null ? 0 : Math.max(2,(Number(value)/max)*100);
        const empty = value === null || value === undefined;
        return '<div class="lm-audience-item" data-empty="' + String(empty) + '" aria-label="' +
          esc(row.name) + ': ' + (empty ? "sin métrica comparable de Twitch" : esc(fmt(value,selectedMetric === "average" ? 1 : 0))) + '">' +
          '<b class="lm-audience-value">' + (empty ? "—" : esc(fmt(value,selectedMetric === "average" ? 1 : 0))) + '</b>' +
          '<span class="lm-audience-track"><i class="lm-audience-bar" style="height:' + height + '%"></i></span>' +
          '<small>' + esc(row.name.replace(/\s+/g," ").split(" ")[0]) + '</small></div>';
      }).join("");
      plot.setAttribute("aria-label","Comparación de " + metricLabel[selectedMetric] + " por canal Twitch");
      $$(".lm-chart-switches button",chart).forEach(button => {
        const active = button.dataset.statMetric === selectedMetric;
        button.setAttribute("aria-pressed",String(active));
      });
    }
    chart.addEventListener("click",event => {
      const button = event.target.closest("[data-stat-metric]");
      if (!button) return;
      selectedMetric = button.dataset.statMetric;
      paintChart();
    });
    body.innerHTML = rows.map(row =>
      '<tr><td><a class="lm-channel-name" href="#roster/' + encodeURIComponent(row.slug) +
        '" data-home-profile="' + esc(row.slug) + '" style="--creator-color:' + esc(row.color) + '">' +
        '<span class="lm-channel-dot" aria-hidden="true"></span>' + esc(row.name) + '</a></td>' +
      '<td><span class="lm-platform">' + esc(row.platform) + '</span></td>' +
      '<td class="lm-number">' + esc(fmt(row.followers)) + '</td>' +
      '<td class="lm-number">' + esc(fmt(row.average,1)) + '</td>' +
      '<td class="lm-number">' + esc(fmt(row.peak)) + '</td>' +
      '<td class="lm-number">' + esc(fmt(row.streams)) + '</td>' +
      '<td>' + esc(row.category) + '</td></tr>'
    ).join("");
    body.addEventListener("click",event => {
      const link = event.target.closest("[data-home-profile]");
      if (!link) return;
      event.preventDefault();
      const slug = link.dataset.homeProfile;
      goChapter(2,null,() => {
        if (typeof window.openHeroFromRoute === "function") window.openHeroFromRoute(slug,true);
        else location.hash = "#roster/" + encodeURIComponent(slug);
      });
    });
    paintChart();
  }


  function populateHomeData(editorial) {
    Promise.all([
      loadJson("./data/roster.json"),
      loadJson("./data/creator-colors.json"),
      loadJson("./data/games.json"),
      loadJson("./creator-metrics.json"),
      loadJson("./data-resumen.json"),
      loadJson("./data/creator-records.json").catch(() => ({ channels:{} }))
    ]).then(([rosterData,colorData,gamesData,metricsData,activityData,recordsData]) => {
      const heroes = list(rosterData.heroes);
      const games = list(gamesData.juegos);
      const sessions = games.flatMap(game => list(game.sesiones).map(session => ({ game,session })));
      const colors = colorData.creators || {};
      const metrics = metricsData.creators || {};
      const twitchIds = heroes.filter(hero =>
        list(hero.platforms).includes("twitch") ||
        list(hero.accounts).some(account => account.platform === "twitch")
      );
      const totals = { followers:0,average:0,peak:0 };
      let followerCount = 0, averageCount = 0, peakCount = 0;
      twitchIds.forEach(hero => {
        const items = list((metrics[hero.id] || {}).metrics);
        const followers = metricValue(items,"followers_total");
        const average = metricValue(items,"average_viewers_sampled");
        const peak = metricValue(items,"peak_viewers_sampled");
        if (followers !== null) { totals.followers += followers; followerCount += 1; }
        if (average !== null) { totals.average += average; averageCount += 1; }
        if (peak !== null) { totals.peak += peak; peakCount += 1; }
      });
      const kpi = key => $("[data-home-kpi='" + key + "']",home);
      if (kpi("followers")) kpi("followers").textContent = followerCount ? fmt(totals.followers) : "—";
      if (kpi("average")) kpi("average").textContent = averageCount ? fmt(totals.average,1) : "—";
      if (kpi("peak")) kpi("peak").textContent = peakCount ? fmt(totals.peak) : "—";
      const indicator = (key,value) => {
        const node = $("[data-indicator='" + key + "']",home);
        if (node) node.textContent = String(value);
      };
      const sessionBits = new Set(sessions.map(({session}) => session.bit).filter(Boolean));
      const povCount = sessions.reduce((sum,{session}) => sum + list(session.pov).length,0);
      indicator("profiles",heroes.length);
      indicator("sessions",sessionBits.size);
      indicator("games",games.length);
      indicator("pov",povCount);

      const activity = activityData.channels || {};
      renderStatisticsExperience(heroes,metrics,colors,activity);
      const creatorBadges = hero => {
        const badges = [];
        const account = list(hero.accounts).find(item => item.account_type === "creator_channel") || list(hero.accounts)[0] || {};
        const login = String(account.login || hero.twitch || "").split("/").filter(Boolean).pop().toLowerCase();
        const channel = Object.values(activity).find(item => String(item.login || "").toLowerCase() === login);
        if (channel && channel.broadcaster_type === "partner") badges.push("PARTNER");
        else if (channel && channel.broadcaster_type === "affiliate") badges.push("AFILIADO");
        const record = (recordsData.channels || {})[hero.id] || {};
        if (list(record.collaborations).some(item => /lurkit/i.test(item.title || ""))) badges.push("LURKIT");
        return badges.slice(0,2);
      };
      const metricOf = (id,key) => metricValue(list((metrics[id] || {}).metrics),key);
      const rail = $("#lm-roster-rail",editorial);
      if (rail) {
        rail.innerHTML = heroes.map(hero => {
          const id = hero.id || hero.slug;
          const color = colors[id]?.color || "#69d9ed";
          const name = esc(hero.display_name || hero.name || id);
          const platform = list(hero.platforms).map(value => value.toUpperCase()).join(" · ") || "PLATAFORMA";
          const isYoutube = list(hero.platforms).includes("youtube");
          const firstMetric = isYoutube ? metricOf(id,"subscribers") : metricOf(id,"followers_total");
          const secondMetric = isYoutube ? metricOf(id,"total_views") : metricOf(id,"average_viewers_sampled");
          const firstLabel = isYoutube ? "SUSCRIPTORES" : "SEGUIDORES";
          const secondLabel = isYoutube ? "VISTAS" : "PROM. MUESTRA";
          const badges = creatorBadges(hero).map(label => '<span class="lm-roster-badge">' + esc(label) + '</span>').join("");
          const portrait = esc(hero.id === "pato-oratoris" ? (hero.character_card || hero.img || hero.portrait || "") : (hero.portrait || hero.character_card || hero.image || hero.img || ""));
          const slug = encodeURIComponent(hero.slug || id);
          return '<a class="lm-roster-card" href="#roster/' + slug + '" data-home-profile="' + esc(hero.slug || id) + '" style="--creator-color:' + esc(color) + '" aria-label="Abrir expediente de ' + name + '">' +
            '<span class="lm-roster-media">' + (badges ? '<span class="lm-roster-badges">' + badges + '</span>' : '') +
              '<img src="' + portrait + '" alt="Retrato de ' + name + '" loading="eager" decoding="async">' +
            '</span><span class="lm-roster-card-copy"><strong>' + name + '</strong><small>' + platform + '</small>' +
            '<span class="lm-roster-data"><span><small>' + firstLabel + '</small><b>' + fmt(firstMetric) + '</b></span><span><small>' + secondLabel + '</small><b>' + fmt(secondMetric,1) + '</b></span></span></span></a>';
        }).join("");
        rail.addEventListener("click",event => {
          const card = event.target.closest("[data-home-profile]");
          if (!card) return;
          event.preventDefault();
          const slug = card.dataset.homeProfile;
          goChapter(2,null,() => {
            if (typeof window.openHeroFromRoute === "function") window.openHeroFromRoute(slug,true);
            else if (typeof window.restoreHeroProfileFromHash === "function") {
              history.pushState({lmRosterProfile:true},"","#roster/" + encodeURIComponent(slug));
              window.restoreHeroProfileFromHash();
            } else location.hash = "#roster/" + encodeURIComponent(slug);
          });
        });
      }

      const names = Object.fromEntries(heroes.map(hero => [hero.id || hero.slug,hero.display_name || hero.name]));
      const latest = sessions.filter(entry => entry.session && entry.session.bit)
        .sort((a,b) => String(b.session.fecha || "").localeCompare(String(a.session.fecha || "")))
        .slice(0,3);
      const host = $("#lm-session-log",editorial);
      if (host) host.innerHTML = latest.map(({game,session}) => {
        const participants = list(session.participantes).map(id => names[id]).filter(Boolean);
        const povs = list(session.pov);
        const pov = povs.find(item => item && item.url);
        const parsedDate = session.fecha ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(session.fecha) ? session.fecha + "T12:00:00" : session.fecha) : null;
        const date = parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate.toLocaleDateString("es-AR",{day:"2-digit",month:"short",year:"numeric"})
          : "FECHA NO INFORMADA";
        const imageUrl = game.portada || game.cover || "";
        const art = imageUrl
          ? '<span class="lm-session-art"><img src="' + esc(imageUrl) + '" alt="" loading="eager" decoding="async"><span>' + esc(session.bit) + '</span></span>'
          : '<span class="lm-session-art"><span>' + esc(session.bit) + '</span></span>';
        return '<article class="lm-session-card lm-log-card">' + art + '<div class="lm-session-copy"><small>' + esc(session.bit) + ' · ' + esc(date) + '</small><h4>' + esc(game.nombre) + '</h4><p>' + esc(participants.join(" · ") || "Participantes registrados en el expediente") + '</p>' +
          (pov ? '<a href="' + esc(pov.url) + '" target="_blank" rel="noopener noreferrer">ABRIR POV ↗</a>' : '<a href="#colaboraciones" data-open-chapter="12">VER EXPEDIENTE ↗</a>') +
          '</div></article>';
      }).join("") || '<p>No hay sesiones publicables en la captura actual.</p>';
    }).catch(error => {
      console.warn("No se pudieron completar los módulos de portada:",error);
      const rail = $("#lm-roster-rail",editorial);
      const sessions = $("#lm-session-log",editorial);
      if (rail) rail.textContent = "Los expedientes siguen disponibles desde la sección Roster.";
      if (sessions) sessions.textContent = "La Bitácora no pudo consultarse en esta carga.";
    });
  }

  buildHeader();
  buildRosterDirectory();
  const editorial = rebuildHome();
  buildFooter();
  rebuildContactPage();
  rebuildBitacoraHeading();
  rebuildRemainingChapters();
  addChapterNavigation();
  addStatisticsExperience();
  rebuildStatisticsPage();
  populateHomeData(editorial);

  document.addEventListener("click",event => {
    const scroll = event.target.closest("[data-scroll]");
    if (scroll) {
      const target = document.getElementById(scroll.dataset.scroll);
      if (target) { event.preventDefault(); target.scrollIntoView({behavior:"smooth",block:"start"}); }
    }
    const contact = event.target.closest("[data-brand-contact]");
    if (contact) { event.preventDefault(); openBrandContact(); }
  });

  document.documentElement.classList.add("lm-base44-experience-ready");
})();