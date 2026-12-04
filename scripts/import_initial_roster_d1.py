"""Safely import the canonical eight-profile roster into an empty D1 Preview database."""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from d1_api import D1Client

ROOT = Path(__file__).resolve().parents[1]
ROSTER_PATH = ROOT / "data" / "roster.json"
COLLABORATOR_IDS = {"habitos", "pato-oratoris"}
VALID_PLATFORMS = {"twitch", "youtube", "kick", "instagram"}
VALID_ACCOUNT_TYPES = {"creator_channel", "social_profile"}
VALID_OWNERSHIP = {"individual", "shared"}
VALID_STATUSES = {"registered", "confirmed", "needs_review", "revoked"}
VALID_MODES = {
    "manual_link_only", "public_app_token", "public_api_key",
    "public_client_credentials", "oauth_user_consent",
}


def build_initial_records(payload: dict[str, Any]) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    profiles = payload.get("heroes")
    if not isinstance(profiles, list) or len(profiles) != 8:
        raise ValueError("La fuente canónica debe contener exactamente ocho perfiles.")
    profile_rows = []
    account_rows = []
    seen_ids = set()
    seen_accounts = set()

    for order, raw_profile in enumerate(profiles):
        if not isinstance(raw_profile, dict):
            raise ValueError("La fuente contiene un perfil que no es un objeto.")
        profile = dict(raw_profile)
        creator_id = str(profile.get("id") or "").strip()
        slug = str(profile.get("slug") or "").strip()
        display_name = str(profile.get("display_name") or "").strip()
        if not creator_id or not slug or not display_name or creator_id in seen_ids:
            raise ValueError("La fuente contiene un ID/slug/nombre vacío o un ID duplicado.")
        seen_ids.add(creator_id)

        section = "collaborator" if profile.get("role") == "collaborator" or creator_id in COLLABORATOR_IDS else "main"
        profile["role"] = "collaborator" if section == "collaborator" else "member"
        identity_scope = profile.get("identity_scope")
        if identity_scope not in {"individual_creator", "shared_project"}:
            identity_scope = "individual_creator"
        profile_rows.append({
            "creator_id": creator_id,
            "slug": slug,
            "display_name": display_name,
            "identity_scope": identity_scope,
            "represented_people_json": json.dumps(profile.get("represented_people") or [], ensure_ascii=False),
            "public_status": "active",
            "roster_section": section,
            "profile_json": json.dumps(profile, ensure_ascii=False, separators=(",", ":")),
            "sort_order": order,
        })

        accounts = profile.get("accounts")
        if not isinstance(accounts, list):
            raise ValueError("El perfil {} no contiene una lista de cuentas.".format(creator_id))
        for raw_account in accounts:
            if not isinstance(raw_account, dict):
                raise ValueError("El perfil {} contiene una cuenta inválida.".format(creator_id))
            platform = raw_account.get("platform")
            handle = str(raw_account.get("handle") or raw_account.get("login") or "").strip()
            canonical_url = str(raw_account.get("url") or "").strip()
            if platform not in VALID_PLATFORMS or not handle or not canonical_url.startswith("https://"):
                raise ValueError("El perfil {} contiene una cuenta sin plataforma, handle o URL HTTPS válidos.".format(creator_id))
            unique_key = (platform, handle.casefold())
            if unique_key in seen_accounts:
                raise ValueError("La cuenta {} está duplicada en el Roster.".format(handle))
            seen_accounts.add(unique_key)
            account_type = raw_account.get("account_type")
            account_rows.append({
                "account_id": creator_id + ":" + platform + ":" + handle.lower(),
                "creator_id": creator_id,
                "platform": platform,
                "account_type": account_type if account_type in VALID_ACCOUNT_TYPES else "creator_channel",
                "handle": handle,
                "platform_login": raw_account.get("login") or None,
                "canonical_url": canonical_url,
                "ownership": raw_account.get("ownership") if raw_account.get("ownership") in VALID_OWNERSHIP else "individual",
                "account_status": raw_account.get("status") if raw_account.get("status") in VALID_STATUSES else "registered",
                "collection_mode": raw_account.get("collection", {}).get("mode") if raw_account.get("collection", {}).get("mode") in VALID_MODES else "manual_link_only",
                "provider_account_id": raw_account.get("provider_account_id") or None,
            })

    if len(profile_rows) != 8:
        raise ValueError("No se pudo construir el conjunto completo de ocho perfiles.")
    sections = [row["roster_section"] for row in profile_rows]
    if sections.count("main") != 6 or sections.count("collaborator") != 2:
        raise ValueError("La fuente debe conservar seis integrantes principales y dos colaboradores.")
    if sum(1 for row in account_rows if row["platform"] == "twitch" and row["account_type"] == "creator_channel"
           and row["account_status"] in {"registered", "confirmed"}
           and row["collection_mode"] == "public_app_token") != 7:
        raise ValueError("La fuente debe contener los siete canales Twitch públicos esperados.")
    return profile_rows, account_rows


def import_initial_roster(client: D1Client, payload: dict[str, Any]) -> dict[str, int | bool]:
    profile_rows, account_rows = build_initial_records(payload)
    current = client.query("SELECT creator_id, roster_section FROM creators ORDER BY creator_id")
    expected_ids = {row["creator_id"] for row in profile_rows}

    if current:
        current_ids = {str(row.get("creator_id") or "") for row in current}
        sections = [str(row.get("roster_section") or "main") for row in current]
        if (not expected_ids.issubset(current_ids)
                or any(str(row.get("roster_section") or "main") != next(seed["roster_section"] for seed in profile_rows if seed["creator_id"] == row.get("creator_id"))
                       for row in current if row.get("creator_id") in expected_ids)):
            raise ValueError("D1 ya contiene datos que no coinciden exactamente con el Roster canónico; no se modificó nada.")
        current_accounts = client.query("SELECT platform, handle FROM creator_accounts")
        current_keys = {(str(row.get("platform") or ""), str(row.get("handle") or "").casefold())
                        for row in current_accounts}
        expected_keys = {(row["platform"], row["handle"].casefold()) for row in account_rows}
        if not expected_keys.issubset(current_keys):
            raise ValueError("D1 ya contiene cuentas distintas al Roster canónico; no se modificó nada.")
        return {"profiles": 8, "accounts": len(account_rows), "imported": False}

    now = __import__("time").time_ns() // 1_000_000
    statements = []
    for row in profile_rows:
        statements.append({
            "sql": """INSERT INTO creators
                (creator_id,slug,display_name,identity_scope,represented_people_json,public_status,
                 roster_section,profile_json,sort_order,created_at_ms,updated_at_ms)
                VALUES (?,?,?,?,?,?,?,?,?,?,?)""",
            "params": [row["creator_id"], row["slug"], row["display_name"], row["identity_scope"],
                       row["represented_people_json"], row["public_status"], row["roster_section"],
                       row["profile_json"], row["sort_order"], now, now],
        })
    for row in account_rows:
        statements.append({
            "sql": """INSERT INTO creator_accounts
                (account_id,creator_id,platform,account_type,handle,platform_login,canonical_url,
                 ownership,account_status,collection_mode,provider_account_id,created_at_ms,updated_at_ms)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)""",
            "params": [row["account_id"], row["creator_id"], row["platform"], row["account_type"],
                       row["handle"], row["platform_login"], row["canonical_url"], row["ownership"],
                       row["account_status"], row["collection_mode"], row["provider_account_id"], now, now],
        })
    client.batch(statements)
    client.query("""INSERT INTO audit_events
        (audit_event_id,actor_subject,actor_role,action,resource_type,resource_id,outcome,created_at_ms,metadata_json)
        VALUES (?, 'github-actions-preview', 'system', 'roster.imported', 'roster', 'initial', 'success', ?, ?)""",
        [__import__("uuid").uuid4().hex, now,
         json.dumps({"profiles": 8, "accounts": len(account_rows), "source": "data/roster.json"})])

    verified = client.query("SELECT creator_id, roster_section FROM creators ORDER BY creator_id")
    if {str(row.get("creator_id") or "") for row in verified} != expected_ids or len(verified) != 8:
        raise ValueError("La importación D1 no devolvió los ocho perfiles esperados.")
    return {"profiles": 8, "accounts": len(account_rows), "imported": True}


def main() -> None:
    with ROSTER_PATH.open("r", encoding="utf-8") as handle:
        payload = json.load(handle)
    result = import_initial_roster(D1Client.from_env(), payload)
    print("D1 Preview: {profiles} perfiles y {accounts} cuentas; imported={imported}.".format(**result))


if __name__ == "__main__":
    main()
