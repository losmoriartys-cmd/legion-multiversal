const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60, stale-while-revalidate=300", "x-content-type-options": "nosniff" }
});

export async function onRequestGet({ request, env }) {
  if (!env.ROSTER_DB) return json({ error: "Roster database unavailable." }, 503);
  const result = await env.ROSTER_DB.prepare(`
    SELECT creator_id, slug, display_name, identity_scope, roster_section, profile_json
    FROM creators
    WHERE public_status = 'active'
    ORDER BY roster_section, sort_order, display_name COLLATE NOCASE
  `).all();
  const rows = result.results || [];
  if (!rows.length) return json({ error: "Roster has not been initialized." }, 503);

  const sourceResponse = await fetch(new URL("/data/roster.json", request.url));
  let nameRegistry = {};
  if (sourceResponse.ok) {
    const source = await sourceResponse.json();
    nameRegistry = source.name_registry || {};
  }

  const heroes = rows.map((row) => {
    let profile = {};
    try { profile = JSON.parse(row.profile_json || "{}"); } catch { profile = {}; }
    return {
      ...profile,
      id: row.creator_id,
      slug: row.slug,
      display_name: row.display_name,
      identity_scope: row.identity_scope,
      roster_section: row.roster_section,
      role: row.roster_section === "collaborator" ? "collaborator" : "member"
    };
  });
  return json({ schema_version: 2, identity_model_version: 1, heroes, name_registry: nameRegistry });
}
