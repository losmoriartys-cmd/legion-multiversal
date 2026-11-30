(function () {
  "use strict";
  var ACCENT = "#7C8DA8";
  var rows = [], sortKey = "followers", dir = -1;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var fmt = function (n, d) { return n == null ? "—" : Number(n).toLocaleString("es-AR", { maximumFractionDigits: d || 0 }); };
  var getJson = function (p) { return fetch(p).then(function (r) { if (!r.ok) throw new Error(p); return r.json(); }); };
  var soft = function (p, fb) { return getJson(p).catch(function () { return fb; }); };
  function metric(c, s) {
    var m = ((c && c.metrics) || []).filter(function (x) { return String(x.metric_id).slice(-s.length) === s; })[0];
    return m && typeof m.value === "number" ? m.value : null;
  }
  function renderTable() {
    var body = document.getElementById("mk-tbody");
    if (!body) return;
    var s = rows.slice().sort(function (a, b) {
      var x = a[sortKey], y = b[sortKey];
      if (x == null) return 1; if (y == null) return -1;
      return (x > y ? 1 : x < y ? -1 : 0) * (sortKey === "name" ? -dir : dir);
    });
    body.innerHTML = s.map(function (r) {
      return '<tr><td><span class="mk-dot" style="--c:' + esc(r.color) + '"></span><a href="../#roster/' + esc(r.id) + '">' + esc(r.name) + '</a></td><td class="mk-num">' + fmt(r.followers) +
        '</td><td class="mk-num">' + fmt(r.avg, 1) + '</td><td class="mk-num">' + fmt(r.spw, 1) + '</td><td>' + esc(r.platform) + '</td></tr>';
    }).join("");
  }
  function renderRoster(roster, cm, col, res, rec) {
    var box = document.getElementById("mk-roster");
    if (!box) return;
    var heroes = roster.heroes || [];
    var labels = { "pato-oratoris": "PROGRAMACIÓN Y FILOSOFÍA" };
    box.innerHTML = heroes.map(function (h) {
      var acc = (h.accounts || []).filter(function (a) { return a.account_type === "creator_channel"; })[0] || (h.accounts || [])[0] || {};
      var login = String(acc.login || "").toLowerCase();
      var ch = Object.keys(res.channels || {}).map(function (k) { return res.channels[k]; }).filter(function (c) { return String(c.login).toLowerCase() === login; })[0];
      var b = [];
      if (ch && ch.broadcaster_type === "partner") b.push("TWITCH PARTNER"); else if (ch && ch.broadcaster_type === "affiliate") b.push("TWITCH AFILIADO");
      if (labels[h.id]) b.push(labels[h.id]);
      var titles = (((rec.channels || {})[h.id] || {}).collaborations || []).map(function (c) { return String(c.title || ""); });
      if (titles.some(function (t) { return /lurkit/i.test(t); })) b.push("LURKIT");
      if (titles.some(function (t) { return /keymailer/i.test(t); })) b.push("KEYMAILER");
      var c = cm.creators && cm.creators[h.id];
      var yt = String(acc.platform) === "youtube";
      var d = yt ? [["SUSCRIPTORES", metric(c, ":subscribers"), 0], ["VISTAS", metric(c, ":total_views"), 0]]
        : [["SEGUIDORES", metric(c, ":followers_total"), 0], ["PROMEDIO", metric(c, ":average_viewers_sampled"), 1]];
      var color = (col.creators && col.creators[h.id] && col.creators[h.id].color) || ACCENT;
      var name = h.display_name || h.name;
      return '<a class="mk-card lm-roster-card" data-creator-id="' + esc(h.id || h.slug) + '" href="../#roster/' + esc(h.slug || h.id) + '" aria-label="Abrir expediente de ' + esc(name) + '"><span class="mk-badges">' +
        b.map(function (x) { return '<span class="mk-badge">' + esc(x) + '</span>'; }).join("") + '</span><img src="../' + esc(h.portrait) + '" alt="Retrato de ' + esc(name) + '" loading="lazy" decoding="async"><span class="mk-card-copy"><strong>' + esc(name) +
        '</strong><span class="mk-card-data">' + d.map(function (x) { return '<span><small>' + x[0] + '</small><b>' + fmt(x[1], x[2]) + '</b></span>'; }).join("") + '</span></span></a>';
    }).join("");
  }
  function renderBitacora(games, roster) {
    var box = document.getElementById("mk-bitacora");
    if (!box) return;
    var names = {};
    (roster.heroes || []).forEach(function (h) { names[h.id] = h.display_name || h.name; });
    var items = [];
    (games.juegos || []).forEach(function (g) { (g.sesiones || []).forEach(function (s) { items.push({ g: g, s: s }); }); });
    items.sort(function (a, b) { return String(b.s.fecha).localeCompare(String(a.s.fecha)); });
    box.innerHTML = items.map(function (it) {
      var g = it.g, s = it.s;
      var who = (s.participantes || []).map(function (p) { return names[p] || p; }).join(" · ");
      var links = (s.pov || []).map(function (p) { return '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">POV ' + esc(names[p.canal] || p.canal) + ' ↗</a>'; }).join("");
      if (g.tienda) links += '<a href="' + esc(g.tienda) + '" target="_blank" rel="noopener">Tienda ↗</a>';
      var d = new Date(s.fecha + "T12:00:00");
      return '<article class="mk-exp"><img src="' + esc(g.portada || "") + '" alt="Portada de ' + esc(g.nombre) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer"><div class="mk-exp-body"><p class="mk-eyebrow">' + esc(s.bit) + ' · ' + d.toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" }) + '</p><h3>' + esc(g.nombre) + '</h3><p>' + esc(who) + '</p><p class="mk-links">' + links + '</p></div></article>';
    }).join("") || '<p class="mk-note">Todavía no hay sesiones registradas.</p>';
  }
  Promise.all([getJson("../creator-metrics.json"), soft("../data/creator-colors.json", {}), getJson("../data/roster.json"), soft("../data-resumen.json", {}), soft("../data/creator-records.json", {}), soft("../data/games.json", {})]).then(function (d) {
    var cm = d[0], col = d[1], roster = d[2];
    rows = Object.keys(cm.creators || {}).map(function (id) {
      var c = cm.creators[id], w = (c.growth && c.growth.windows && c.growth.windows["30d"] && c.growth.windows["30d"].metrics) || {};
      var tw = metric(c, ":followers_total"), yt = metric(c, ":subscribers");
      return { id: id, name: c.display_name, color: (col.creators && col.creators[id] && col.creators[id].color) || ACCENT,
        followers: tw != null ? tw : yt, avg: w.average_viewers_sampled != null ? w.average_viewers_sampled : null,
        spw: w.streams_per_week != null ? w.streams_per_week : null, platform: tw == null && yt != null ? "YouTube (suscriptores)" : "Twitch" };
    });
    renderTable();
    renderRoster(roster, cm, col, d[3], d[4]);
    renderBitacora(d[5], roster);
    var note = document.getElementById("mk-table-note");
    if (note && cm.generated_at) note.textContent += " Actualizado " + new Date(cm.generated_at).toLocaleString("es-AR") + ".";
  }).catch(function () {
    var b = document.getElementById("mk-tbody");
    if (b) b.innerHTML = '<tr><td colspan="5">No se pudo cargar la tabla. Probá recargar.</td></tr>';
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-sort]");
    if (!b) return;
    var k = b.getAttribute("data-sort");
    dir = k === sortKey ? -dir : -1; sortKey = k; renderTable();
  });
})();
