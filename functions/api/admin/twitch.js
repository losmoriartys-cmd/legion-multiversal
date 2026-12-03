const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" }
});

export async function onRequestPost({ request, env }) {
  if (!env.TWITCH_CLIENT_ID || !env.TWITCH_CLIENT_SECRET) {
    return json({ error: "La integración Twitch todavía no está configurada en el backend." }, 503);
  }
  let payload;
  try { payload = await request.json(); } catch { return json({ error: "Solicitud JSON inválida." }, 400); }
  const login = String(payload?.login || "").trim().replace(/^@/, "").toLowerCase();
  if (!/^[a-z0-9_]{1,25}$/.test(login)) return json({ error: "Ingresá un usuario de Twitch válido." }, 422);

  try {
    const tokenResponse = await fetch("https://id.twitch.tv/oauth2/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: env.TWITCH_CLIENT_ID,
        client_secret: env.TWITCH_CLIENT_SECRET,
        grant_type: "client_credentials"
      })
    });
    if (!tokenResponse.ok) return json({ error: "Twitch no autorizó la consulta. Revisá las credenciales del backend." }, 502);
    const token = await tokenResponse.json();
    const userResponse = await fetch("https://api.twitch.tv/helix/users?login=" + encodeURIComponent(login), {
      headers: { "client-id": env.TWITCH_CLIENT_ID, authorization: "Bearer " + token.access_token }
    });
    if (!userResponse.ok) return json({ error: "Twitch no pudo resolver ese canal." }, 502);
    const result = await userResponse.json();
    const user = result.data?.[0];
    if (!user) return json({ error: "No se encontró ese usuario de Twitch." }, 404);

    return json({
      ok: true,
      account: {
        platform: "twitch",
        account_type: "creator_channel",
        handle: user.login,
        login: user.login,
        url: "https://www.twitch.tv/" + user.login,
        ownership: "individual",
        status: "registered",
        collection: { mode: "public_app_token", collector: "Cloudflare Pages Function", source: "Twitch Helix API", output_file: "data.json" },
        provider_account_id: user.id
      },
      channel: {
        id: user.id,
        login: user.login,
        display_name: user.display_name,
        description: user.description,
        profile_image_url: user.profile_image_url,
        broadcaster_type: user.broadcaster_type,
        view_count: user.view_count,
        created_at: user.created_at
      }
    });
  } catch {
    return json({ error: "No se pudo completar la consulta a Twitch." }, 502);
  }
}
