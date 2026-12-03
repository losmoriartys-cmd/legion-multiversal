(() => {
  const $ = (id) => document.getElementById(id);
  const state = { items: [], editingId: null };
  const api = async (method, body, query = "") => {
    const response = await fetch("/api/admin/roster" + query, {
      method,
      headers: { ...(body ? { "content-type": "application/json" } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
      cache: "no-store"
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "La solicitud no pudo completarse.");
    return result;
  };
  const setStatus = (message, detail = "") => { $("status").textContent = message; $("summary").textContent = detail; };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[char]);

  function resetForm() {
    state.editingId = null;
    $("editor-title").textContent = "Nuevo perfil";
    $("profile-form").reset();
    $("profile-id").disabled = false;
    $("profile-json").value = JSON.stringify({
      id: "", slug: "", name: "", display_name: "", identity_scope: "individual_creator",
      role: "member", creator_type: "live_streamer", accounts: [], links: [], schedule: "", bio: ""
    }, null, 2);
    $("archive").hidden = true;
  }

  function selectProfile(id) {
    const item = state.items.find((entry) => entry.id === id);
    if (!item) return;
    state.editingId = id;
    $("editor-title").textContent = "Editar · " + item.display_name;
    $("profile-id").value = item.id;
    $("profile-id").disabled = true;
    $("profile-slug").value = item.slug || "";
    $("display-name").value = item.display_name || item.name || "";
    $("section").value = item.roster_section || "main";
    $("public-status").value = item.public_status || "active";
    $("profile-json").value = JSON.stringify(item, null, 2);
    $("archive").hidden = false;
  }

  function renderList() {
    const main = state.items.filter((item) => item.roster_section === "main");
    const collaborators = state.items.filter((item) => item.roster_section === "collaborator");
    const renderGroup = (title, items) => '<h3>' + title + '</h3>' + (items.length ? items.map((item) =>
      '<div class="profile-item"><div><strong>' + escapeHtml(item.display_name || item.name) +
      '</strong><small>' + escapeHtml(item.id) + ' · ' + escapeHtml(item.public_status) +
      '</small></div><button class="button secondary" type="button" data-edit="' + escapeHtml(item.id) + '">Editar</button></div>'
    ).join("") : '<p class="empty">Todavía no hay perfiles en esta sección.</p>');
    $("profiles").innerHTML = renderGroup("Integrantes principales · " + main.length, main) +
      renderGroup("Colaboradores · " + collaborators.length, collaborators);
    $("profiles").querySelectorAll("[data-edit]").forEach((button) => button.addEventListener("click", () => selectProfile(button.dataset.edit)));
    setStatus("Conectado a D1", state.items.length + " perfiles guardados · " + main.length + " principales · " + collaborators.length + " colaboradores");
  }

  async function load() {
    setStatus("Consultando D1…");
    const result = await api("GET");
    state.items = result.items || [];
    renderList();
  }

  $("profile-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    let profile;
    try { profile = JSON.parse($("profile-json").value); }
    catch { setStatus("JSON inválido", "Corregí la sintaxis antes de guardar."); return; }
    profile.id = $("profile-id").value.trim();
    profile.slug = $("profile-slug").value.trim();
    profile.display_name = $("display-name").value.trim();
    if (!profile.name) profile.name = profile.display_name;
    try {
      await api(state.editingId ? "PUT" : "POST", {
        profile, section: $("section").value, public_status: $("public-status").value
      });
      await load();
      selectProfile(profile.id);
      setStatus("Perfil guardado", "El registro quedó actualizado en D1.");
    } catch (error) { setStatus("No se pudo guardar", error.message); }
  });

  $("archive").addEventListener("click", async () => {
    if (!state.editingId || !confirm("¿Archivar este perfil? No se eliminarán sus datos.")) return;
    try { await api("DELETE", null, "?id=" + encodeURIComponent(state.editingId)); await load(); resetForm(); }
    catch (error) { setStatus("No se pudo archivar", error.message); }
  });
  $("resolve-twitch").addEventListener("click", async () => {
    const login = $("twitch-login").value.trim();
    $("twitch-result").textContent = "Consultando Twitch Helix…";
    try {
      const response = await fetch("/api/admin/twitch", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ login }), cache: "no-store"
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo resolver el canal.");
      const profile = JSON.parse($("profile-json").value || "{}");
      profile.accounts = Array.isArray(profile.accounts) ? profile.accounts : [];
      const index = profile.accounts.findIndex((account) => account.platform === "twitch" &&
        String(account.login || account.handle || "").toLowerCase() === result.account.login.toLowerCase());
      if (index >= 0) profile.accounts[index] = result.account;
      else profile.accounts.push(result.account);
      profile.platforms = [...new Set([...(profile.platforms || []), "twitch"])];
      profile.twitch = result.account.url;
      profile.socials = { ...(profile.socials || {}), twitch: result.account.url };
      $("profile-json").value = JSON.stringify(profile, null, 2);
      $("twitch-login").value = result.account.login;
      $("twitch-result").textContent = "Canal validado: " + result.channel.display_name + " · ID " + result.channel.id + ". Guardá el perfil para conservar el vínculo.";
    } catch (error) {
      $("twitch-result").textContent = error.message;
    }
  });

  $("new-profile").addEventListener("click", resetForm);
  $("cancel").addEventListener("click", resetForm);
  $("refresh").addEventListener("click", () => load().catch((error) => setStatus("Error de conexión", error.message)));
  $("import").addEventListener("click", async () => {
    if (!confirm("Se importarán los ocho perfiles de data/roster.json únicamente si D1 está vacío. ¿Continuar?")) return;
    try {
      const response = await fetch("/api/admin/import", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ confirm: true }), cache: "no-store"
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo importar.");
      await load();
      setStatus("Importación completada", result.imported + " perfiles importados sin reemplazar datos existentes.");
    } catch (error) { setStatus("Importación no completada", error.message); }
  });

  resetForm();
  load().catch((error) => setStatus("Acceso o conexión no disponible", error.message));
})();
