"""Backfill and incrementally store Twitch snapshots and current state in D1."""
from __future__ import annotations
import json
import os
import uuid
from datetime import datetime,timedelta,timezone
from pathlib import Path
from typing import Any
from d1_api import D1Client

ROOT=Path(__file__).resolve().parents[1]
DATA_PATH=ROOT/"data.json"
HISTORY_DAYS=180
BATCH_SIZE=50

def timestamp_ms(value:str)->int:
    try:parsed=datetime.fromisoformat(str(value).replace("Z","+00:00"))
    except (TypeError,ValueError) as exc:raise ValueError("sampled_at inválido: "+str(value)) from exc
    if parsed.tzinfo is None:raise ValueError("sampled_at debe incluir zona horaria.")
    return int(parsed.timestamp()*1000)

def pending_snapshots(snapshots:list[dict[str,Any]],last_sampled_at_ms:int|None):
    unique={}
    for sample in snapshots:
        stamp=timestamp_ms(sample.get("sampled_at"))
        if last_sampled_at_ms is None or stamp>last_sampled_at_ms:unique[stamp]=sample
    return [unique[key] for key in sorted(unique)]

def _chunks(items,size):
    for start in range(0,len(items),size):yield items[start:start+size]

def sync_snapshots(client,data):
    channels=data.get("channels");active=data.get("active_channels")
    if not isinstance(channels,dict) or not isinstance(active,list) or not active:
        raise ValueError("data.json no contiene canales e histórico activos válidos.")
    accounts=client.query("""
      SELECT ca.account_id,ca.creator_id,
             lower(COALESCE(NULLIF(ca.platform_login,''),ca.handle)) AS login
      FROM creator_accounts ca JOIN creators c ON c.creator_id=ca.creator_id
      WHERE c.public_status='active' AND ca.platform='twitch'
        AND ca.account_type='creator_channel'
        AND ca.account_status IN ('registered','confirmed')
        AND ca.collection_mode='public_app_token'
      ORDER BY login
    """)
    if not accounts:raise ValueError("D1 no tiene canales Twitch activos habilitados para muestreo.")
    account_by_login={str(row["login"]).lower():row for row in accounts}
    missing=sorted(set(str(x).lower() for x in active)-set(account_by_login))
    if missing:raise ValueError("Canales de data.json ausentes en el registro D1: "+", ".join(missing))
    absent=sorted(set(account_by_login)-set(channels))
    if absent:raise ValueError("Canales D1 sin estado en data.json: "+", ".join(absent))
    ids=[str(row["account_id"]) for row in accounts]
    markers=",".join("?" for _ in ids)
    existing=client.query(
      "SELECT account_id,MAX(sampled_at_ms) AS last_sampled_at_ms FROM twitch_channel_snapshots "
      "WHERE account_id IN ("+markers+") GROUP BY account_id",ids)
    last={str(row["account_id"]):row.get("last_sampled_at_ms") for row in existing}
    now=datetime.now(timezone.utc).replace(microsecond=0);now_ms=int(now.timestamp()*1000)
    run_id=str(uuid.uuid4())
    client.query("""INSERT INTO collector_runs
      (collector_run_id,platform,collector_name,started_at_ms,run_status,expected_accounts,code_version)
      VALUES (?,'twitch','github-actions:update_stats.py',?,'running',?,?)""",
      [run_id,now_ms,len(accounts),os.environ.get("GITHUB_SHA","preview")[:40]])
    commands=[];total_new=0
    try:
        for row in accounts:
            login=str(row["login"]).lower();channel=channels[login]
            state={key:value for key,value in channel.items() if key!="snapshots"}
            captured=timestamp_ms(channel.get("updated_at") or data.get("updated_at"))
            commands.append({
              "sql":"""INSERT INTO twitch_channel_states
                (account_id,creator_id,login,captured_at_ms,state_json,collector_run_id)
                VALUES (?,?,?,?,?,?)
                ON CONFLICT(account_id) DO UPDATE SET creator_id=excluded.creator_id,
                login=excluded.login,captured_at_ms=excluded.captured_at_ms,
                state_json=excluded.state_json,collector_run_id=excluded.collector_run_id""",
              "params":[row["account_id"],row["creator_id"],login,captured,
                        json.dumps(state,ensure_ascii=False,separators=(",",":")),run_id]})
            new_items=pending_snapshots(channel.get("snapshots") or [],last.get(str(row["account_id"])))
            for sample in new_items:
                commands.append({
                  "sql":"""INSERT OR IGNORE INTO twitch_channel_snapshots
                    (account_id,creator_id,login,sampled_at_ms,snapshot_json,collector_run_id,created_at_ms)
                    VALUES (?,?,?,?,?,?,?)""",
                  "params":[row["account_id"],row["creator_id"],login,timestamp_ms(sample["sampled_at"]),
                            json.dumps(sample,ensure_ascii=False,separators=(",",":")),run_id,now_ms]})
            total_new+=len(new_items)
        for chunk in _chunks(commands,BATCH_SIZE):client.batch(chunk)
        cutoff=int((now-timedelta(days=HISTORY_DAYS)).timestamp()*1000)
        client.query("DELETE FROM twitch_channel_snapshots WHERE sampled_at_ms < ?",[cutoff])
        finished=int(datetime.now(timezone.utc).timestamp()*1000)
        client.query("""UPDATE collector_runs SET finished_at_ms=?,run_status='success',
          successful_accounts=?,failed_accounts=0,result_count=?,safe_error_summary=NULL
          WHERE collector_run_id=?""",[finished,len(accounts),total_new,run_id])
    except Exception as exc:
        finished=int(datetime.now(timezone.utc).timestamp()*1000)
        client.query("""UPDATE collector_runs SET finished_at_ms=?,run_status='failed',
          failed_accounts=expected_accounts,safe_error_summary=? WHERE collector_run_id=?""",
          [finished,str(exc)[:400],run_id])
        raise
    return {"accounts":len(accounts),"new_snapshots":total_new,"run_id":run_id}

def main():
    with DATA_PATH.open("r",encoding="utf-8") as handle:data=json.load(handle)
    result=sync_snapshots(D1Client.from_env(),data)
    print("D1 Twitch sincronizado: {accounts} canales, {new_snapshots} muestras nuevas/históricas; run={run_id}".format(**result))

if __name__=="__main__":main()
