/* Legión Multiversal · mejoras en vivo (2026-11-30) */
(function () {
  "use strict";

  function promoteLiveStrip() {
    var strip = document.querySelector(".home-live-strip");
    var credentials = document.querySelector(".executive-credential-strip");
    if (!strip || !credentials) return;
    if (strip.parentNode !== credentials.parentNode) return;
    if (credentials.compareDocumentPosition(strip) & Node.DOCUMENT_POSITION_FOLLOWING) {
      credentials.parentNode.insertBefore(strip, credentials);
    }
  }

  function chipsContainer() {
    var strip = document.querySelector(".home-live-strip");
    if (!strip) return null;
    var copy = strip.querySelector(".home-live-copy");
    if (!copy) return null;
    var box = copy.querySelector(".lm-live-chips");
    if (!box) {
      box = document.createElement("div");
      box.className = "lm-live-chips";
      copy.appendChild(box);
    }
    return box;
  }

  function renderLive() {
    var strip = document.querySelector(".home-live-strip");
    var box = chipsContainer();
    if (!strip || !box) return;

    fetch("./data.json", { cache: "no-store" })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        var channels = Object.keys(data.channels || {}).map(function (key) { return data.channels[key]; });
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
    window.setTimeout(promoteLiveStrip, 1200);
    window.setTimeout(promoteLiveStrip, 3200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
