"""Verify Preview migrations, imported roster, Twitch persistence and public API."""
from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

from d1_api import D1Client

REQUIRED_MIGRATIONS = {
    "0001_roster_platform.sql",
    "0002_roster_admin.sql",
    "0003_twitch_collector_sync.sql",
}
EXPECTED_PROFILES = 8
EXPECTED_MAIN = 6
EXPECTED_COLLABORATORS = 2


def validate_initial_roster(rows: list[dict[str, Any]]) -> set[str]:
    ids = [str(row.get("creator_id") or "") for row in rows]
    if len(ids) != EXPECTED_PROFILES or any(not value for value in ids) or len(set(ids)) != len(ids):
        raise ValueError("D1 debe contener exactamente ocho perfiles activos con IDs únicos.")
    sections = [str(row.get("roster_section") or "main") for row in rows]
    if sections.count("main") != EXPECTED_MAIN or sections.count("collaborator") != EXPECTED_COLLABORATORS:
        raise ValueError("D1 debe clasificar seis integrantes principales y dos colaboradores.")
    return set(ids)


def validate_account_logins(rows: list[dict[str, Any]], expected_logins: set[str]) -> None:
    logins = [str(row.get("login") or "").strip().lower() for row in rows]
    if any(not value for value in logins) or len(logins) != len(set(logins)):
        raise ValueError("D1 devolvió logins Twitch vacíos o duplicados.")
    if set(logins) != expected_logins:
        missing = sorted(expected_logins - set(logins))
        extra = sorted(set(logins) - expected_logins)
        raise ValueError("Cuentas Twitch distintas al inventario activo. Faltan: {}; sobran: {}".format(
            ", ".join(missing) or "ninguna", ", ".join(extra) or "ninguna"
        ))


def validate_channel_history(
    expected_logins: set[str],
    state_rows: list[dict[str, Any]],
    snapshot_rows: list[dict[str, Any]],
) -> int:
    states = {str(row.get("login") or "").strip().lower() for row in state_rows}
    if not expected_logins.issubset(states):
        raise ValueError("Faltan estados Twitch en D1: " + ", ".join(sorted(expected_logins - states)))
    snapshots = {
        str(row.get("login") or "").strip().lower(): int(row.get("sample_count") or 0)
        for row in snapshot_rows
    }
    missing = sorted(login for login in expected_logins if snapshots.get(login, 0) < 1)
    if missing:
        raise ValueError("Falta histórico persistido para canales Twitch: " + ", ".join(missing))
    return sum(snapshots[login] for login in expected_logins)


def validate_public_payload(payload: dict[str, Any], expected_ids: set[str]) -> None:
    heroes = payload.get("heroes")
    if not isinstance(heroes, list):
        raise ValueError("GET /api/roster no devolvió la lista heroes.")
    ids = [str(hero.get("id") or "") for hero in heroes if isinstance(hero, dict)]
    if set(ids) != expected_ids or len(ids) != len(expected_ids):
        raise ValueError("GET /api/roster no coincide con los ocho perfiles leídos de D1.")
    sections = [str(hero.get("roster_section") or "main") for hero in heroes]
    if sections.count("main") < EXPECTED_MAIN or sections.count("collaborator") < EXPECTED_COLLABORATORS:
        raise ValueError("La API pública no conserva los ocho perfiles canónicos (6 principales y 2 colaboradores).")


def service_auth_headers(client_id: str, client_secret: str) -> dict[str, str]:
    if not client_id.strip() or not client_secret.strip():
        raise ValueError("Faltan CF_ACCESS_CLIENT_ID y CF_ACCESS_CLIENT_SECRET para consultar Preview protegido.")
    return {
        "CF-Access-Client-Id": client_id.strip(),
        "CF-Access-Client-Secret": client_secret.strip(),
    }


def fetch_public_roster(base_url: str, client_id: str, client_secret: str) -> dict[str, Any]:
    url = base_url.rstrip("/") + "/api/roster"
    headers = {"Accept": "application/json", "Cache-Control": "no-cache"}
    headers.update(service_auth_headers(client_id, client_secret))
    request = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            if response.status != 200:
                raise ValueError("GET /api/roster respondió HTTP {}.".format(response.status))
            payload = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        raise ValueError("GET /api/roster respondió HTTP {}.".format(exc.code)) from exc
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        raise ValueError("No se pudo consultar el endpoint público de Preview: " + str(exc)) from exc
    if not isinstance(payload, dict):
        raise ValueError("GET /api/roster no devolvió un objeto JSON.")
    return payload


def verify(client: D1Client, data: dict[str, Any], preview_url: str, access_client_id: str, access_client_secret: str) -> dict[str, int]:
    migration_rows = client.query("SELECT name FROM d1_migrations")
    applied = {str(row.get("name") or "") for row in migration_rows}
    missing_migrations = sorted(REQUIRED_MIGRATIONS - applied)
    if missing_migrations:
        raise ValueError("Faltan migraciones registradas por Wrangler: " + ", ".join(missing_migrations))

    all_creator_rows = client.query("""
        SELECT creator_id, roster_section, public_status
        FROM creators
        ORDER BY creator_id
    """)
    source_ids = {
        str(profile.get("id") or "")
        for profile in (data.get("roster_seed") or [])
        if isinstance(profile, dict)
    }
    if not source_ids:
        roster_path = Path(__file__).resolve().parents[1] / "data" / "roster.json"
        with roster_path.open("r", encoding="utf-8") as handle:
            seed_payload = json.load(handle)
        source_ids = {str(profile.get("id") or "") for profile in seed_payload.get("heroes", [])}
    seed_rows = [row for row in all_creator_rows if str(row.get("creator_id") or "") in source_ids]
    if len(source_ids) != EXPECTED_PROFILES or len(seed_rows) != EXPECTED_PROFILES:
        raise ValueError("D1 no conserva los ocho perfiles canónicos iniciales.")
    seed_sections = [str(row.get("roster_section") or "main") for row in seed_rows]
    if seed_sections.count("main") != EXPECTED_MAIN or seed_sections.count("collaborator") != EXPECTED_COLLABORATORS:
        raise ValueError("Los ocho perfiles canónicos no conservan la separación 6/2.")
    expected_ids = {
        str(row.get("creator_id") or "")
        for row in all_creator_rows
        if row.get("public_status") == "active"
    }
    creator_rows = [row for row in all_creator_rows if row.get("public_status") == "active"]
    if not expected_ids:
        raise ValueError("D1 no contiene perfiles activos para publicar.")
    expected_logins = {str(login).strip().lower() for login in data.get("active_channels") or []}
    if not expected_logins:
        raise ValueError("data.json no declara canales Twitch activos.")

    account_rows = client.query("""
        SELECT lower(COALESCE(NULLIF(ca.platform_login, ''), ca.handle)) AS login
        FROM creator_accounts ca
        JOIN creators c ON c.creator_id = ca.creator_id
        WHERE c.public_status = 'active'
          AND ca.platform = 'twitch'
          AND ca.account_type = 'creator_channel'
          AND ca.account_status IN ('registered', 'confirmed')
          AND ca.collection_mode = 'public_app_token'
        ORDER BY login
    """)
    validate_account_logins(account_rows, expected_logins)

    state_rows = client.query("SELECT lower(login) AS login FROM twitch_channel_states")
    snapshot_rows = client.query("""
        SELECT lower(login) AS login, COUNT(*) AS sample_count
        FROM twitch_channel_snapshots
        GROUP BY lower(login)
    """)
    snapshot_count = validate_channel_history(expected_logins, state_rows, snapshot_rows)

    run_rows = client.query("""
        SELECT run_status, expected_accounts, successful_accounts, failed_accounts
        FROM collector_runs
        WHERE collector_name = 'github-actions:update_stats.py'
        ORDER BY started_at_ms DESC
        LIMIT 1
    """)
    if not run_rows:
        raise ValueError("D1 no contiene ejecuciones registradas del colector.")
    latest = run_rows[0]
    if (latest.get("run_status") != "success"
            or int(latest.get("expected_accounts") or 0) != len(expected_logins)
            or int(latest.get("successful_accounts") or 0) != len(expected_logins)
            or int(latest.get("failed_accounts") or 0) != 0):
        raise ValueError("La última ejecución del colector no terminó correctamente para todos los canales.")

    public_payload = fetch_public_roster(preview_url, access_client_id, access_client_secret)
    validate_public_payload(public_payload, expected_ids)
    return {
        "profiles": len(expected_ids),
        "main": EXPECTED_MAIN,
        "collaborators": EXPECTED_COLLABORATORS,
        "twitch_accounts": len(expected_logins),
        "snapshot_rows": snapshot_count,
    }


def main() -> None:
    with (Path(__file__).resolve().parents[1] / "data.json").open("r", encoding="utf-8") as handle:
        data = json.load(handle)
    preview_url = os.environ.get("ROSTER_PREVIEW_URL", "").strip()
    if not preview_url:
        raise ValueError("Falta ROSTER_PREVIEW_URL para probar la API pública de Preview.")
    access_client_id = os.environ.get("CF_ACCESS_CLIENT_ID", "").strip()
    access_client_secret = os.environ.get("CF_ACCESS_CLIENT_SECRET", "").strip()
    result = verify(D1Client.from_env(), data, preview_url, access_client_id, access_client_secret)
    print(
        "D1 Preview verificado: {profiles} perfiles ({main} principales, {collaborators} colaboradores), "
        "{twitch_accounts} canales Twitch y {snapshot_rows} capturas históricas; GET /api/roster coincide con D1."
        .format(**result)
    )


if __name__ == "__main__":
    main()
