const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  }
});

const MAX_BODY_BYTES = 100_000;
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validProfile(profile) {
  return profile && typeof profile === "object" && !Array.isArray(profile) &&
    typeof profile.id === "string" && ID_PATTERN.test(profile.id) &&
    typeof profile.slug === "string" && ID_PATTERN.test(profile.slug) &&
    typeof profile.name === "string" && profile.name.trim().length > 0 &&
    typeof profile.display_name === "string" && profile.display_name.trim().length > 0 &&
    ["individual_creator", "shared_project"].includes(profile.identity_scope) &&
    Array.isArray(profile.accounts) && Array.isArray(profile.links);
}

function normalizeSection(value) {
  return value === "collaborator" ? "collaborator" : "main";
}

async function readBody(request) {
  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BODY_BYTES) throw new Error("El perfil supera el tamaño permitido.");
  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) throw new Error("El perfil supera el tamaño permitido.");
  return JSON.parse(raw);
}

async function recordAudit(db, actor, action, resourceId, outcome, metadata = {}) {
  await db.prepare(\`
    INSERT INTO audit_events
      (audit_event_id, actor_subject, actor_role, action, resource_type, resource_id, outcome, created_at_ms, metadata_json)
    VALUES (?, ?, 'administrator', ?, 'creator', ?, ?, ?, ?)
  \`).bind(crypto.randomUUID(), actor?.email || "unknown", action, resourceId, outcome, Date.now(), JSON.stringify(metadata)).run();
}

export async function onRequestGet({ env }) {
  if (!env.ROSTER_DB) return json({ error: "Falta configurar el binding ROSTER_DB de D1." }, 503);
  const result = await env.ROSTER_DB.prepare(\`
    SELECT creator_id, slug, display_name, identity_scope, public_status,
           roster_section, profile_json, sort_order, created_at_ms, updated_at_ms
    FROM creators
    ORDER BY roster_section, sort_order, display_name COLLATE NOCASE
  \`).all();
  const items = (result.results || []).map((row) => {
    let profile = {};
    try { profile = JSON.parse(row.profile_json || "{}"); } catch { profile = {}; }
    return {
      ...profile,
      id: row.creator_id,
      slug: row.slug,
      display_name: row.display_name,
      identity_scope: row.identity_scope,
      public_status: row.public_status,
      roster_section: row.roster_section,
      sort_order: row.sort_order
    };
  });
  return json({ items, total: items.length });
}

export async function onRequestPost(context) {
  return saveProfile(context, false);
}

export async function onRequestPut(context) {
  return saveProfile(context, true);
}

async function saveProfile({ request, env, data }, updating) {
  if (!env.ROSTER_DB) return json({ error: "Falta configurar el binding ROSTER_DB de D1." }, 503);
  let payload;
  try { payload = await readBody(request); }
  catch { return json({ error: "El cuerpo JSON no es válido o supera el tamaño permitido." }, 400); }

  const profile = payload?.profile;
  if (!validProfile(profile)) return json({ error: "El perfil debe incluir ID, slug, nombre, identidad, cuentas y enlaces válidos." }, 422);
  const section = normalizeSection(payload.section);
  profile.role = section === "collaborator" ? "collaborator" : "member";
  const status = ["active", "paused", "archived"].includes(payload.public_status) ? payload.public_status : "active";
  const sortOrder = Number.isInteger(payload.sort_order) ? payload.sort_order : 0;
  const now = Date.now();
  const db = env.ROSTER_DB;

  try {
    let creatorStatement;
    if (updating) {
      const existing = await db.prepare("SELECT creator_id, sort_order FROM creators WHERE creator_id = ?").bind(profile.id).first();
      if (!existing) return json({ error: "No existe un perfil con ese ID." }, 404);
      const preservedSortOrder = Number.isInteger(payload.sort_order) ? payload.sort_order : Number(existing.sort_order || 0);
      creatorStatement = db.prepare(\`
        UPDATE creators SET slug = ?, display_name = ?, identity_scope = ?, represented_people_json = ?,
          public_status = ?, roster_section = ?, profile_json = ?, sort_order = ?, updated_at_ms = ?
        WHERE creator_id = ?
      \`).bind(profile.slug, profile.display_name, profile.identity_scope,
        JSON.stringify(profile.represented_people || []), status, section, JSON.stringify(profile), preservedSortOrder, now, profile.id);
    } else {
      creatorStatement = db.prepare(\`
        INSERT INTO creators
          (creator_id, slug, display_name, identity_scope, represented_people_json, public_status,
           roster_section, profile_json, sort_order, created_at_ms, updated_at_ms)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      \`).bind(profile.id, profile.slug, profile.display_name, profile.identity_scope,
        JSON.stringify(profile.represented_people || []), status, section, JSON.stringify(profile), sortOrder, now, now);
    }

    const accountStatements = [];
    for (const account of profile.accounts || []) {
      if (!["twitch", "youtube", "kick", "instagram"].includes(account.platform)) continue;
      const handle = String(account.handle || account.login || "").trim();
      if (!handle) continue;
      const accountId = profile.id + ":" + account.platform + ":" + handle.toLowerCase();
      const accountType = account.account_type === "social_profile" ? "social_profile" : "creator_channel";
      const ownership = account.ownership === "shared" ? "shared" : "individual";
      const accountStatus = ["registered", "confirmed", "needs_review", "revoked"].includes(account.status) ? account.status : "registered";
      const mode = ["manual_link_only", "public_app_token", "public_api_key", "public_client_credentials", "oauth_user_consent"].includes(account.collection?.mode)
        ? account.collection.mode : "manual_link_only";
      const url = String(account.url || "");
      if (!url.startsWith("https://")) continue;
      const collision = await db.prepare("SELECT creator_id FROM creator_accounts WHERE platform = ? AND handle = ? AND creator_id <> ?").bind(account.platform, handle, profile.id).first();
      if (collision) return json({ error: "La cuenta " + handle + " ya está vinculada a otro perfil." }, 409);
      accountStatements.push(db.prepare(\`
        INSERT INTO creator_accounts
          (account_id, creator_id, platform, account_type, handle, platform_login, canonical_url,
           ownership, account_status, collection_mode, provider_account_id, created_at_ms, updated_at_ms)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(platform, handle) DO UPDATE SET
          creator_id = excluded.creator_id, account_type = excluded.account_type,
          platform_login = excluded.platform_login, canonical_url = excluded.canonical_url,
          ownership = excluded.ownership, account_status = excluded.account_status,
          collection_mode = excluded.collection_mode, provider_account_id = excluded.provider_account_id,
          updated_at_ms = excluded.updated_at_ms
        WHERE creator_accounts.creator_id = excluded.creator_id
      \`).bind(accountId, profile.id, account.platform, accountType, handle,
        account.login || null, url, ownership, accountStatus, mode, account.provider_account_id || null, now, now));
    }

    // D1 batch executes all statements transactionally: a failed account write
    // cannot leave the creator row partially updated.
    await db.batch([creatorStatement, ...accountStatements]);
    await recordAudit(db, data?.rosterAdmin, updating ? "profile.updated" : "profile.created", profile.id, "success", { section });
    return json({ ok: true, id: profile.id, section }, updating ? 200 : 201);
  } catch (error) {
    const message = String(error?.message || "");
    const conflict = /UNIQUE constraint failed/i.test(message);
    await recordAudit(db, data?.rosterAdmin, updating ? "profile.updated" : "profile.created", profile.id, "failure", { reason: conflict ? "unique_conflict" : "database_error" }).catch(() => {});
    return json({ error: conflict ? "El ID, slug o cuenta ya está asociado a otro perfil." : "No se pudo guardar el perfil en D1." }, conflict ? 409 : 500);
  }
}

export async function onRequestDelete({ request, env, data }) {
  if (!env.ROSTER_DB) return json({ error: "Falta configurar el binding ROSTER_DB de D1." }, 503);
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!ID_PATTERN.test(id)) return json({ error: "ID inválido." }, 400);
  const result = await env.ROSTER_DB.prepare(
    "UPDATE creators SET public_status = 'archived', updated_at_ms = ? WHERE creator_id = ?"
  ).bind(Date.now(), id).run();
  if (!result.meta?.changes) return json({ error: "No existe ese perfil." }, 404);
  await recordAudit(env.ROSTER_DB, data?.rosterAdmin, "profile.archived", id, "success");
  return json({ ok: true, id, public_status: "archived" });
}
