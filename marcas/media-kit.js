(function () {
  "use strict";
  var fmt = function (n) { return Number(n || 0).toLocaleString("es-AR"); };
  var formatDate = function (value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) return "fecha no declarada";
    var parts = String(value).split("-");
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  };
  var getJson = function (path) {
    return fetch(path, { cache: "no-store" }).then(function (response) {
      if (!response.ok) throw new Error("No se pudo cargar " + path);
      return response.json();
    });
  };
  var esc = function (value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var loadedRecords = null, loadedRoster = null;
  function renderCases(records, roster) {
    var host = document.getElementById("mk-cases");
    if (!host) return;
    var names = {};
    (roster.heroes || []).forEach(function (hero) { names[hero.id] = hero.display_name || hero.name || hero.id; });
    var cases = new Map();
    Object.keys(records.channels || {}).forEach(function (creatorId) {
      ((records.channels[creatorId] || {}).collaboration_results || []).forEach(function (item) {
        if (!item.case_id) return;
        if (!cases.has(item.case_id)) cases.set(item.case_id, []);
        cases.get(item.case_id).push({ creatorId: creatorId, item: item });
      });
    });
    if (!cases.size) {
      host.innerHTML = '<p class="mk-note">' + (document.documentElement.lang === "en" ? "No experiences with published results are available at this time." : "No hay experiencias con resultados publicados en este momento.") + '</p>';
      return;
    }
    host.innerHTML = Array.from(cases.values()).map(function (entries) {
      var first = entries[0].item;
      var en = document.documentElement.lang === "en";
      var channels = entries.map(function (entry) {
        var item = entry.item;
        var metrics = (item.metrics || []).filter(function (metric) {
          return metric.value !== null && metric.value !== undefined && Number.isFinite(Number(metric.value));
        });
        var avg = metrics.find(function (metric) { return metric.key === "average_viewers"; });
        var peak = metrics.find(function (metric) { return metric.key === "peak_viewers"; });
        return '<article class="mk-case-channel"><h3>' + esc(names[entry.creatorId] || entry.creatorId) + '</h3><div class="mk-case-metrics">' +
          (avg ? '<span><strong>' + esc(fmt(avg.value)) + '</strong><small>' + (en ? 'Average · viewers' : 'Promedio · espectadores') + '</small></span>' : '') +
          (peak ? '<span><strong>' + esc(fmt(peak.value)) + '</strong><small>' + (en ? 'Peak · viewers' : 'Pico · espectadores') + '</small></span>' : '') +
          '</div><p class="mk-note">' + esc(item.format || (en ? "Individual channel record" : "Registro individual por canal")) + ' · ' + esc(item.verification_status === "creator_reported" ? (en ? "Creator-reported data" : "Dato declarado por el creador") : (en ? "Documented record" : "Registro documentado")) + '</p></article>';
      }).join("");
      return '<div class="mk-case-channel"><p class="mk-eyebrow">' + esc(first.date || (en ? "Date not listed" : "Fecha no indicada")) + '</p><h3>' + esc(first.title || (en ? "Documented experience" : "Experiencia documentada")) + '</h3><p>' + esc(first.format || (en ? "Recorded collaboration" : "Colaboración registrada")) + '</p><p class="mk-note">' + (en ? "The following data is reported separately for each channel. It does not represent unique reach and is not aggregated across participants." : "Los datos siguientes corresponden a cada canal por separado. No representan alcance único ni se suman entre participantes.") + '</p></div>' + channels;
    }).join("");
  }

  var languageToggle = document.querySelector(".language-toggle");
  var translations = {
    "hero-title": {es:"Diferentes mundos.<br>Una misma Legión.",en:"Different worlds.<br>One Legion."},
    "hero-kicker": {es:"Presentación comercial · 6 integrantes + 2 colaboradores",en:"Media kit · 6 members + 2 collaborators"},
    "hero-copy": {es:"Una comunidad de creadores que conecta videojuegos, entretenimiento, conocimiento y experiencias colaborativas. Diseñamos propuestas individuales, cooperativas y multiplataforma con participantes, objetivos y entregables definidos antes de cada acción.",en:"A creator community connecting gaming, entertainment, knowledge and collaborative experiences. We design individual, cooperative and cross-platform activations with participants, goals and deliverables agreed in advance."},
    "section-overview": {es:"Una mirada general",en:"At a glance"},
    "section-experiences": {es:"Experiencias documentadas",en:"Documented experiences"},
    "section-partnerships": {es:"Formatos posibles",en:"Available formats"},
    "section-contact": {es:"Hablemos de tu próxima experiencia",en:"Let's plan your next experience"}
  };
  function setLanguage(language) {
    document.documentElement.lang = language;
    Object.keys(translations).forEach(function (key) {
      var node = document.querySelector('[data-translate="' + key + '"]');
      if (node) node.innerHTML = translations[key][language];
    });
    if (languageToggle) languageToggle.textContent = language === "es" ? "ENGLISH" : "ESPAÑOL";
    var navLabels = language === "en" ? ["Overview", "Experiences", "Partnerships", "Contact", "Home"] : ["Resumen", "Experiencias", "Alianzas", "Contacto", "Sitio"];
    document.querySelectorAll(".mk-nav-links a").forEach(function (node, index) { if (navLabels[index]) node.textContent = navLabels[index]; });
    var kpiLabels = language === "en" ? ["Roster profiles", "Twitch channels", "YouTube channels", "Registered games"] : ["Perfiles del roster", "Canales Twitch", "Canales YouTube", "Juegos registrados"];
    document.querySelectorAll(".mk-kpi span").forEach(function (node, index) { if (kpiLabels[index]) node.textContent = kpiLabels[index]; });
    var stripLabels = language === "en" ? ["Documented sessions", "POV records", "Games to discover", "Clips / highlights", "Archived experiences"] : ["Sesiones documentadas", "POV registrados", "Juegos por descubrir", "Clips / destacados", "Experiencias con archivo"];
    document.querySelectorAll(".media-data-cell small").forEach(function (node, index) { if (stripLabels[index]) node.textContent = stripLabels[index]; });
    var serviceTitles = language === "en" ? ["Individual", "Co-op", "Cross-platform"] : ["Individual", "Cooperativo", "Multiplataforma"];
    document.querySelectorAll(".mk-service h3").forEach(function (node, index) { if (serviceTitles[index]) node.textContent = serviceTitles[index]; });
    if (loadedRecords && loadedRoster) renderCases(loadedRecords, loadedRoster);
  }
  if (languageToggle) languageToggle.addEventListener("click", function () {
    setLanguage(document.documentElement.lang === "es" ? "en" : "es");
  });
  Promise.all([
    getJson("../data/roster.json"),
    getJson("../data/games.json"),
    getJson("../creator-metrics.json"),
    getJson("../data/creator-records.json")
  ]).then(function (data) {
    var roster = data[0], games = data[1], metrics = data[2], records = data[3];
    loadedRecords = records; loadedRoster = roster;
    var heroes = roster.heroes || [];
    var twitch = 0, youtube = 0;
    heroes.forEach(function (hero) {
      (hero.accounts || []).filter(function (account) { return account.account_type === "creator_channel"; }).forEach(function (account) {
        if (account.platform === "twitch") twitch += 1;
        if (account.platform === "youtube") youtube += 1;
      });
    });
    var rosterCut = formatDate(roster.updated_at);
    var gamesCut = formatDate(games.updated_at);
    var values = [
      { value: heroes.length, label: "Perfiles del roster", source: "Roster · " + rosterCut },
      { value: twitch, label: "Canales Twitch", source: "Roster · " + rosterCut },
      { value: youtube, label: "Canales YouTube", source: "Roster · " + rosterCut },
      { value: (games.juegos || []).length, label: "Juegos registrados", source: "Catálogo · " + gamesCut }
    ];
    var kpis = document.getElementById("mk-kpis");
    if (kpis) kpis.innerHTML = values.map(function (item) {
      return '<article class="mk-kpi"><strong>' + esc(fmt(item.value)) + '</strong><span>' + esc(item.label) + '</span><small>FUENTE · ' + esc(item.source) + '</small></article>';
    }).join("");
    var dataStrip = document.getElementById("media-data-strip");
    if (dataStrip) {
      var sessions = (games.juegos || []).flatMap(function (game) { return game.sesiones || []; });
      var sessionIds = new Set(sessions.map(function (session) { return session.bit; }).filter(Boolean));
      var povCount = sessions.reduce(function (sum, session) { return sum + (session.pov || []).length; }, 0);
      var discoveryCount = (games.juegos || []).filter(function (game) { return !(game.sesiones || []).length; }).length;
      var highlightCount = Object.values(records.channels || {}).reduce(function (sum, channel) { return sum + (channel.highlights || []).length; }, 0);
      var experienceCount = new Set(Object.values(records.channels || {}).flatMap(function (channel) { return (channel.collaboration_results || []).map(function (item) { return item.case_id; }).filter(Boolean); })).size;
      var stripValues = [sessionIds.size, povCount, discoveryCount, highlightCount, experienceCount];
      var stripLabels = ["Sesiones documentadas", "POV registrados", "Juegos por descubrir", "Clips / destacados", "Experiencias con archivo"];
      dataStrip.innerHTML = stripValues.map(function (value, index) {
        return '<div class="media-data-cell"><span class="media-stat">' + esc(fmt(value)) + '</span><small>' + esc(stripLabels[index]) + '</small></div>';
      }).join("");
    }
    var updated = document.getElementById("brand-updated-at");
    if (updated && metrics.generated_at) {
      var date = new Date(metrics.generated_at);
      updated.textContent = "Las fechas de corte de cada recuento figuran debajo de su indicador. Última generación de métricas de rendimiento: " +
        (Number.isNaN(date.getTime()) ? "fecha no disponible" : date.toLocaleString("es-AR")) +
        ". Los datos de audiencia y las comparativas completas están en Estadísticas.";
      updated.hidden = false;
    }
    var collage = document.getElementById("mk-collage");
    if (collage) collage.innerHTML = heroes.map(function (hero) {
      return '<figure><img src="../' + esc(hero.portrait || "") + '" alt="Retrato oficial de ' + esc(hero.display_name || hero.name || "creador") + '" loading="lazy" decoding="async"></figure>';
    }).join("");
    renderCases(records, roster);
  }).catch(function (error) {
    console.error("No se pudo completar el media kit:", error);
    var updated = document.getElementById("brand-updated-at");
    if (updated) {
      updated.textContent = "No se pudo actualizar la fecha de métricas en esta visita. Los recuentos muestran la fecha de corte de sus fuentes.";
      updated.hidden = false;
    }
  });
}());