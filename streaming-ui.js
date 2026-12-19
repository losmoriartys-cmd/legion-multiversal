/* Legión Multiversal · mejoras en vivo (2026-11-30) */
(function () {
  "use strict";

  function promoteLiveStrip() {
    var strip = document.querySelector(".home-live-strip");
    var credentials = document.querySelector(".executive-credential-strip");
    if (!strip || !credentials || !credentials.parentNode) return;
    // La franja ya viene en el HTML antes del hero (mismo orden que el visual): no se mueve, para no cambiar el diseño al cargar.
    if (strip.nextElementSibling && strip.nextElementSibling.classList.contains("executive-hero")) return;
    if (strip.nextElementSibling === credentials) return;
    credentials.parentNode.insertBefore(strip, credentials);
  }

  function renderLive() {
    var strip = document.querySelector(".home-live-strip");
    if (!strip) return;
    var copy = strip.querySelector(".home-live-copy");
    if (!copy) return;
    var box = copy.querySelector(".lm-live-chips");
    if (!box) {
      box = document.createElement("div");
      box.className = "lm-live-chips";
      copy.appendChild(box);
    }

    fetch("./data-resumen.json", { cache: "no-store" })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        var keys = Array.isArray(data.active_channels) && data.active_channels.length ? data.active_channels : Object.keys(data.channels || {});
        var channels = keys.map(function (key) { return (data.channels || {})[key]; });
        var live = channels.filter(function (channel) {
          return channel && (channel.live === true || channel.is_live === true || channel.live_status === "live");
        });

        strip.classList.toggle("lm-live-on", live.length > 0);

        box.innerHTML = live.map(function (channel) {
          var name = channel.display_name || channel.login || "Canal";
          var viewers = channel.viewers != null ? channel.viewers
            : channel.viewer_count != null ? channel.viewer_count
            : channel.current_viewers != null ? channel.current_viewers : null;
          var url = channel.twitch_url || (channel.login ? "https://twitch.tv/" + channel.login : "https://twitch.tv/");
          var avatar = channel.profile_image_url
            ? '<img src="' + channel.profile_image_url + '" alt="" loading="lazy" decoding="async">'
            : "";
          var meta = viewers != null ? Number(viewers).toLocaleString("es-AR") + " espectadores" : "en directo";
          return '<a class="lm-live-chip" href="' + url + '" target="_blank" rel="noopener noreferrer">' +
            avatar + "<span><b>" + name + "</b><small>" + meta + "</small></span></a>";
        }).join("");
      })
      .catch(function () {});
  }

  function start() {
    promoteLiveStrip();
    renderLive();

    var attempts = 0;
    var timer = window.setInterval(function () {
      promoteLiveStrip();
      attempts += 1;
      if (attempts >= 40) window.clearInterval(timer);
    }, 500);

    var home = document.getElementById("chapter-0") || document.querySelector(".executive-home");
    if (home && window.MutationObserver) {
      var pending = null;
      new MutationObserver(function () {
        if (pending) window.clearTimeout(pending);
        pending = window.setTimeout(promoteLiveStrip, 60);
      }).observe(home, { childList: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
