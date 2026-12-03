const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" }
});

export async function onRequestPost({ request, env, data }) {
  if (!env.ROSTER_DB) return json({ error: "Falta configurar el binding ROSTER_DB de D1." }, 503);
  let payload;
  try { payload = await request.json(); } catch { return json({ error: "Solicitud JSON inválida." }, 400); }
  if (payload?.confirm !== true) return json({ error: "Confirmá la importación inicial." }, 400);

  const db = env.ROSTER_DB;
  const count = await db.prepare("SELECT COUNT(*) AS total FROM creators").first();
  if (Number(count?.total || 0) !== 0) {
    return json({ error: "La importación inicial solo se permite cuando D1 está vacío. No se modificó ningún perfil." }, 409);
  }

  const sourceUrl = new URL("/data/roster.json", request.url);
  const response = await fetch(sourceUrl.toString(), { headers: { accept: "application/json" } });
  if (!response.ok) return json({ error: "No se pudo leer la fuente pública data/roster.json." }, 502);
  const source = await response.json();
  if (!Array.isArray(source.heroes) || source.heroes.length !== 8) {
    return json({ error: "La fuente debe contener exactamente los ocho perfiles actuales. No se importó nada." }, 422);
  }

  const now = Date.now();
  const statements = [];
  for (const profile of source.heroes) {
    if (!profile?.id || !profile?.slug || !profile?.display_name || !Array.isArray(profile.accounts)) {
      return json({ error: "La fuente contiene un perfil incompleto. No se importó nada." }, 422);
    }
    const collaboratorIds = new Set(["habitos", "pato-oratoris"]);
    const section = profile.role === "collaborator" || collaboratorIds.has(profile.id) ? "collaborator" : "main";
    profile.role = section === "collaborator" ? "collaborator" : "member";
    statements.push(db.prepare(`
      INSERT INTO creators
        (creator_id, slug, display_name, identity_scope, represented_people_json, public_status,
         roster_section, profile_json, sort_order, created_at_ms, updated_at_ms)
      VALUES (?, ?, ?, ?, ?, 'active', ?, ?, ?, ?, ?)
    `).bind(profile.id, profile.slug, profile.display_name, profile.identity_scope || "individual_creator",
      JSON.stringify(profile.represented_people || []), section, JSON.stringify(profile), statements.length, now, now));

    for (const account of profile.accounts) {
      const handle = String(account.handle || account.login || "").trim();
      if (!handle || !account.platform || !String(account.url || "").startsWith("https://")) continue;
      const accountId = profile.id + ":" + account.platform + ":" + handle.toLowerCase();
      const mode = ["manual_link_only", "public_app_token", "public_api_key", "public_client_credentials", "oauth_user_consent"].includes(account.collection?.mode)
        ? account.collection.mode : "manual_link_only";
      statements.push(db.prepare(`
        INSERT INTO creator_accounts
          (account_id, creator_id, platform, account_type, handle, platform_login, canonical_url,
           ownership, account_status, collection_mode, created_at_ms, updated_at_ms)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(accountId, profile.id, account.platform,
        account.account_type === "social_profile" ? "social_profile" : "creator_channel",
        handle, account.login || null, account.url,
        account.ownership === "shared" ? "shared" : "individual",
        ["registered", "confirmed", "needs_review", "revoked"].includes(account.status) ? account.status : "registered",
        mode, now, now));
    }
  }

  try {
    await db.batch(statements);
    await db.prepare(`
      INSERT INTO audit_events
        (audit_event_id, actor_subject, actor_role, action, resource_type, resource_id, outcome, created_at_ms, metadata_json)
      VALUES (?, ?, 'administrator', 'roster.imported', 'roster', 'initial', 'success', ?, ?)
    `).bind(crypto.randomUUID(), data?.rosterAdmin?.email || "unknown", now,
      JSON.stringify({ profiles: source.heroes.length, source: "data/roster.json" })).run();
    return json({ ok: true, imported: source.heroes.length, sections: { main: source.heroes.filter(p => p.role !== "collaborator").length, collaborator: source.heroes.filter(p => p.role === "collaborator").length } }, 201);
  } catch {
    return json({ error: "Falló la importación transaccional a D1. Revisá la migración y los registros antes de reintentar." }, 500);
  }
}
