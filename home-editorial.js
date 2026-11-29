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
  const fmt = (value, digits = 0) => Number.isFinite(Number(value))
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
  style.textContent = "__CSS__";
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
    const top = $(".header-top", header);
    const nav = $(".primary-navigation", header);
    const brand = $(".logo-container", header);
    if (!top || !nav || !brand) return;
    const oldSound = $("#sound-toggle", header);
    brand.setAttribute("role","link");
    brand.setAttribute("tabindex","0");
    brand.setAttribute("aria-label","Volver al inicio de Legión Multiversal");
    brand.addEventListener("click", () => goChapter(0));
    brand.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        goChapter(0);
      }
    });

    const destinations = [
      { label:"MÉTRICAS", chapter:3 },
      { label:"ROSTER", chapter:2 },
      { label:"EXPERIENCIAS", chapter:12 },
      { label:"SERVICIOS", chapter:8 },
      { label:"CONTACTO", chapter:6 }
    ];
    nav.replaceChildren();
    destinations.forEach(destination => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "nav-btn";
      button.textContent = destination.label;
      button.dataset.lmDestination = String(destination.chapter);
      button.addEventListener("click", event => {
        event.preventDefault();
        if (destination.chapter === 6) openBrandContact();
        else if (destination.chapter === 12) goChapter(12,"collab-games-registry");
        else goChapter(destination.chapter);
      });
      nav.appendChild(button);
    });

    const cta = document.createElement("button");
    cta.type = "button";
    cta.className = "lm-brand-cta";
    cta.textContent = "SOY MARCA ↗";
    cta.addEventListener("click", openBrandContact);

    top.insertBefore(nav, oldSound || null);
    if (oldSound) oldSound.remove();
    top.appendChild(cta);

    const activeObserver = new MutationObserver(syncNavigation);
    $$(".chapter-panel").forEach(panel => activeObserver.observe(panel, {
      attributes:true, attributeFilter:["class"]
    }));
    window.addEventListener("hashchange", syncNavigation);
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
      $$(".primary-navigation .nav-btn").forEach(button => {
        const selected = button.dataset.lmDestination === activeNumber;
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
    hero.className = "lm-home-hero";
    hero.innerHTML =
      '<div class="lm-home-copy">' +
        '<span class="lm-eyebrow">MEDIA KIT 2026 · GAMING · CULTURA POP</span>' +
        '<h2 id="home-title" class="lm-home-title">OCHO VOCES.<span>UN MULTIVERSO.</span></h2>' +
        '<p class="lm-home-lead">Legión Multiversal es un colectivo de creadores de gaming y cultura pop con audiencias propias. Este media kit reúne sus números, sus canales y las experiencias que ya ejecutaron.</p>' +
        '<div class="lm-home-actions">' +
          '<button type="button" class="lm-action-primary" data-lm-action="metrics">VER MÉTRICAS ↘</button>' +
          '<button type="button" class="lm-action-secondary" data-lm-action="brand">SOY MARCA ↗</button>' +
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
      '<span>8 CAMPAÑAS COMPLETADAS EN LURKIT</span>' +
      '<span>7 CANALES DE TWITCH</span>' +
      '<span>YOUTUBE · PATO ORATORIS</span>' +
      '<span>BARFENDER · 4 CANALES</span>' +
      '<span>18 JUEGOS CATALOGADOS</span>';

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
          '<article class="lm-home-act"><small>ACTO I · LA LEGIÓN</small><h4>Quiénes somos</h4><p>De dónde venimos, qué nos une y quiénes forman parte del equipo.</p><nav aria-label="Identidad"><button type="button" data-go="1">ORIGEN ↗</button><button type="button" data-go="11">VALORES ↗</button><button type="button" data-go="2">ROSTER ↗</button></nav></article>' +
          '<article class="lm-home-act"><small>ACTO II · LA EVIDENCIA</small><h4>Lo que hacemos</h4><p>Actividad pública, directos, sesiones, juegos y POV con fuente y fecha.</p><nav aria-label="Evidencia"><button type="button" data-go="3">MÉTRICAS ↗</button><button type="button" data-go="12" data-target="collab-games-registry">BITÁCORA ↗</button><button type="button" data-go="10">EN VIVO ↗</button><button type="button" data-go="9">COMUNIDAD ↗</button></nav></article>' +
          '<article class="lm-home-act"><small>ACTO III · EL FUTURO</small><h4>Trabajemos juntos</h4><p>Credenciales, propuestas comerciales y nuevas incorporaciones conversadas con cada creador.</p><nav aria-label="Servicios"><button type="button" data-go="8">ALIANZAS ↗</button><button type="button" data-brand="true">CONTACTO ↗</button><button type="button" data-go="6" data-mode="creator">RECLUTAMIENTO ↗</button><button type="button" data-go="13">MAPA ↗</button></nav></article>' +
        '</div>' +
      '</section>' +
      '<section class="lm-home-sessions">' +
        '<div class="lm-section-head"><div><small>03 / ARCHIVO VIVO</small><h3>ÚLTIMAS EXPERIENCIAS.</h3></div><p>Partidas compartidas, fechas, participantes y POV publicados por sus propios canales.</p></div>' +
        '<div class="lm-session-grid" id="lm-session-log"><p>Consultando la Bitácora…</p></div>' +
      '</section>';

    home.append(hero,kpis,ticker,live,editorial);
    home.querySelector('[data-lm-action="metrics"]')?.addEventListener("click",() => goChapter(3));
    home.querySelector('[data-lm-action="brand"]')?.addEventListener("click",openBrandContact);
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

  function addChapterNavigation() {
    const chapter = document.getElementById("chapter-12");
    if (chapter && !$(".lm-experience-nav",chapter)) {
      const nav = document.createElement("nav");
      nav.className = "lm-experience-nav";
      nav.setAttribute("aria-label","Navegación de experiencias");
      nav.innerHTML =
        '<button type="button" data-scroll="collab-games-registry">BITÁCORA Y SESIONES</button>' +
        '<button type="button" data-scroll="collab-catalog">CATÁLOGO DE JUEGOS</button>' +
        '<button type="button" data-scroll="arsenal-registry">ARSENAL</button>' +
        '<button type="button" data-scroll="barfender-expediente">CASO BARFENDER</button>';
      const cover = $(".collab-cover",chapter) || $(".chapter-tag",chapter);
      if (cover) cover.insertAdjacentElement("afterend",nav);
      nav.addEventListener("click",event => {
        const button = event.target.closest("[data-scroll]");
        if (!button) return;
        const target = document.getElementById(button.dataset.scroll);
        if (target) target.scrollIntoView({ behavior:"smooth", block:"start" });
      });
    }
    const quick = $(".alliance-quick-nav",document.getElementById("chapter-8"));
    if (quick) quick.setAttribute("aria-label","Navegación de servicios y alianzas");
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
      const gameTicker = $(".lm-home-ticker span:last-child",home);
      if (gameTicker) gameTicker.textContent = games.length + " JUEGOS CATALOGADOS";

      const activity = activityData.channels || {};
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
          const portrait = esc(hero.portrait || hero.image || "");
          const slug = encodeURIComponent(hero.slug || id);
          return '<a class="lm-roster-card" href="#roster/' + slug + '" data-home-profile="' + esc(hero.slug || id) + '" style="--creator-color:' + esc(color) + '" aria-label="Abrir expediente de ' + name + '">' +
            '<span class="lm-roster-media">' + (badges ? '<span class="lm-roster-badges">' + badges + '</span>' : '') +
              '<img src="' + portrait + '" alt="Retrato de ' + name + '" loading="lazy" decoding="async">' +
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
        const parsedDate = session.fecha ? new Date(session.fecha) : null;
        const date = parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate.toLocaleDateString("es-AR",{day:"2-digit",month:"short",year:"numeric"})
          : "FECHA NO INFORMADA";
        const imageUrl = game.portada || game.cover || "";
        const art = imageUrl
          ? '<span class="lm-session-art"><img src="' + esc(imageUrl) + '" alt="" loading="lazy" decoding="async"><span>' + esc(session.bit) + '</span></span>'
          : '<span class="lm-session-art"><span>' + esc(session.bit) + '</span></span>';
        return '<article class="lm-session-card">' + art + '<div class="lm-session-copy"><small>' + esc(session.bit) + ' · ' + esc(date) + '</small><h4>' + esc(game.nombre) + '</h4><p>' + esc(participants.join(" · ") || "Participantes registrados en el expediente") + '</p>' +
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
  const editorial = rebuildHome();
  buildFooter();
  addChapterNavigation();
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