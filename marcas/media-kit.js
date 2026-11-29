(function () {
  "use strict";
  var rows = [];
  var sortKey = "followers", dir = -1;
  function metric(c, s) {
    var m = (c.metrics || []).filter(function (x) { return String(x.metric_id).slice(-s.length) === s; })[0];
    return m && typeof m.value === "number" ? m.value : null;
  }
  var fmt = function (n) { return n == null ? "—" : Number(n).toLocaleString("es-AR"); };
  function render() {
    var body = document.getElementById("mk-tbody");
    if (!body) return;
    var s = rows.slice().sort(function (a, b) {
      var x = a[sortKey], y = b[sortKey];
      if (x == null) return 1; if (y == null) return -1;
      return (x > y ? 1 : x < y ? -1 : 0) * (sortKey === "name" ? -dir : dir);
    });
    body.innerHTML = s.map(function (r) {
      return '<tr><td><span class="mk-dot" style="--c:' + r.color + '"></span><a href="../#roster/' + r.id + '">' + r.name + '</a></td><td class="mk-num">' + fmt(r.followers) +
        '</td><td class="mk-num">' + (r.avg == null ? "—" : r.avg.toLocaleString("es-AR", { maximumFractionDigits: 1 })) +
        '</td><td class="mk-num">' + (r.spw == null ? "—" : r.spw.toLocaleString("es-AR")) + '</td><td>' + r.platform + '</td></tr>';
    }).join("");
  }
  Promise.all([
    fetch("../creator-metrics.json").then(function (r) { return r.json(); }),
    fetch("../data/creator-colors.json").then(function (r) { return r.json(); })
  ]).then(function (d) {
    var cs = d[0].creators || {}, col = d[1].creators || {};
    rows = Object.keys(cs).map(function (id) {
      var c = cs[id], w = c.growth && c.growth.windows && c.growth.windows["30d"] && c.growth.windows["30d"].metrics || {};
      var yt = metric(c, ":subscribers");
      return { id: id, name: c.display_name, color: (col[id] && col[id].color) || "#7C8DA8",
        followers: metric(c, ":followers_total") != null ? metric(c, ":followers_total") : yt,
        avg: w.average_viewers_sampled != null ? w.average_viewers_sampled : null,
        spw: w.streams_per_week != null ? w.streams_per_week : null,
        platform: yt != null && metric(c, ":followers_total") == null ? "YouTube (suscriptores)" : "Twitch" };
    });
    render();
    var note = document.getElementById("mk-table-note");
    if (note && d[0].generated_at) note.textContent += " Actualizado " + new Date(d[0].generated_at).toLocaleString("es-AR") + ".";
  }).catch(function () {
    var b = document.getElementById("mk-tbody");
    if (b) b.innerHTML = '<tr><td colspan="5">No se pudo cargar la tabla. Probá recargar.</td></tr>';
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-sort]");
    if (!b) return;
    var k = b.getAttribute("data-sort");
    dir = k === sortKey ? -dir : -1; sortKey = k; render();
  });
})();
