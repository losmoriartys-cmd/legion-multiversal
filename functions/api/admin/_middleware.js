const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  }
});

function decodeBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}

function parseJwtPart(value) {
  return JSON.parse(new TextDecoder().decode(decodeBase64Url(value)));
}

async function validateAccessJwt(token, env) {
  const teamDomain = String(env.CF_ACCESS_TEAM_DOMAIN || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
  const audience = String(env.CF_ACCESS_AUD || "");
  if (!teamDomain || !audience) throw new Error("Cloudflare Access no está configurado.");

  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("JWT inválido.");
  const header = parseJwtPart(parts[0]);
  const claims = parseJwtPart(parts[1]);
  if (header.alg !== "RS256" || !header.kid) throw new Error("Algoritmo JWT no admitido.");

  const issuer = "https://" + teamDomain;
  const now = Math.floor(Date.now() / 1000);
  const audiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (claims.iss !== issuer || !audiences.includes(audience)) throw new Error("Emisor o audiencia inválidos.");
  if (!Number.isFinite(claims.exp) || claims.exp <= now) throw new Error("Sesión vencida.");
  if (claims.nbf && claims.nbf > now + 60) throw new Error("Token todavía no válido.");

  const response = await fetch(issuer + "/cdn-cgi/access/certs", {
    headers: { accept: "application/json" },
    cf: { cacheTtl: 300, cacheEverything: true }
  });
  if (!response.ok) throw new Error("No se pudo validar la firma de Cloudflare Access.");
  const jwks = await response.json();
  const jwk = (jwks.keys || []).find((key) => key.kid === header.kid);
  if (!jwk) throw new Error("Clave de firma no encontrada.");

  const key = await crypto.subtle.importKey(
    "jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]
  );
  const valid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5",
    key,
    decodeBase64Url(parts[2]),
    new TextEncoder().encode(parts[0] + "." + parts[1])
  );
  if (!valid) throw new Error("Firma JWT inválida.");

  const allowlist = String(env.ROSTER_ADMIN_EMAILS || "")
    .split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  const email = String(claims.email || "").trim().toLowerCase();
  if (!email || !allowlist.includes(email)) throw new Error("Usuario sin autorización de administración.");
  return { email, subject: String(claims.sub || "") };
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
  }
  const token = request.headers.get("cf-access-jwt-assertion");
  if (!token) return json({ error: "Autenticación requerida." }, 401);
  try {
    context.data = context.data || {};
    context.data.rosterAdmin = await validateAccessJwt(token, env);
  } catch (error) {
    const message = String(error?.message || "");
    const status = message.includes("sin autorización") ? 403 : 401;
    return json({ error: status === 403 ? "No tenés permisos para administrar el Roster." : "No se pudo validar la sesión de administración." }, status);
  }
  return context.next();
}
