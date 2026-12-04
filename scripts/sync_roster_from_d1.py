"""Materialize active creator profiles from D1 into the collector workspace."""
from __future__ import annotations
import json
from pathlib import Path
from typing import Any
from d1_api import D1Client

ROOT=Path(__file__).resolve().parents[1]
ROSTER_PATH=ROOT/"data"/"roster.json"

def _norm(value:Any)->str:
    return str(value or "").strip().lower()

def build_roster_payload(creator_rows,account_rows,static_payload):
    if not creator_rows:
        raise ValueError("D1 no contiene perfiles activos; no se reemplazó el roster local.")
    accounts_by_creator={}
    for row in account_rows:
        creator_id=str(row.get("creator_id") or "")
        if not creator_id:raise ValueError("D1 devolvió una cuenta sin creator_id.")
        accounts_by_creator.setdefault(creator_id,[]).append(row)
    heroes=[];seen=set()
    for row in creator_rows:
        creator_id=str(row.get("creator_id") or "")
        if not creator_id or creator_id in seen:raise ValueError("D1 devolvió perfiles sin ID o con ID duplicado.")
        seen.add(creator_id)
        try:profile=json.loads(row.get("profile_json") or "{}")
        except (TypeError,json.JSONDecodeError) as exc:raise ValueError("profile_json inválido para "+creator_id) from exc
        if not isinstance(profile,dict):raise ValueError("El perfil "+creator_id+" no es un objeto JSON.")
        previous={}
        for account in profile.get("accounts") or []:
            previous[(_norm(account.get("platform")),_norm(account.get("handle") or account.get("login")))]=account
        materialized=[]
        for item in accounts_by_creator.get(creator_id,[]):
            key=(_norm(item.get("platform")),_norm(item.get("handle")))
            account=dict(previous.get(key) or {})
            account.update({
                "platform":item.get("platform"),"account_type":item.get("account_type"),
                "handle":item.get("handle"),"login":item.get("platform_login") or item.get("handle"),
                "url":item.get("canonical_url"),"ownership":item.get("ownership"),
                "status":item.get("account_status"),
                "collection":{**(account.get("collection") or {}),"mode":item.get("collection_mode")}
            })
            if item.get("provider_account_id"):account["provider_account_id"]=item["provider_account_id"]
            materialized.append(account)
        profile.update({
            "id":creator_id,"slug":row.get("slug"),"display_name":row.get("display_name"),
            "identity_scope":row.get("identity_scope"),"public_status":row.get("public_status"),
            "roster_section":row.get("roster_section") or "main","sort_order":row.get("sort_order") or 0,
            "role":"collaborator" if row.get("roster_section")=="collaborator" else "member",
            "accounts":materialized
        })
        heroes.append(profile)
    heroes.sort(key=lambda item:(0 if item.get("roster_section")=="main" else 1,
                                 int(item.get("sort_order") or 0),_norm(item.get("display_name"))))
    return {"schema_version":static_payload.get("schema_version",2),
            "identity_model_version":static_payload.get("identity_model_version",1),
            "heroes":heroes,"name_registry":static_payload.get("name_registry") or {}}

def sync_roster(client):
    creators=client.query("""
      SELECT creator_id,slug,display_name,identity_scope,public_status,roster_section,profile_json,sort_order
      FROM creators WHERE public_status='active'
      ORDER BY roster_section,sort_order,display_name COLLATE NOCASE
    """)
    accounts=client.query("""
      SELECT ca.creator_id,ca.platform,ca.account_type,ca.handle,ca.platform_login,
             ca.canonical_url,ca.ownership,ca.account_status,ca.collection_mode,ca.provider_account_id
      FROM creator_accounts ca JOIN creators c ON c.creator_id=ca.creator_id
      WHERE c.public_status='active'
      ORDER BY ca.creator_id,ca.platform,ca.handle COLLATE NOCASE
    """)
    with ROSTER_PATH.open("r",encoding="utf-8") as handle:static=json.load(handle)
    payload=build_roster_payload(creators,accounts,static)
    ROSTER_PATH.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    return len(payload["heroes"])

def main():
    count=sync_roster(D1Client.from_env())
    print("Roster materializado desde D1: {} perfiles activos.".format(count))

if __name__=="__main__":main()
