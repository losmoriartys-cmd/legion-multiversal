#!/usr/bin/env python3
"""Build a lightweight Twitch summary feed for home/live UI; history remains in data.json."""
from __future__ import annotations
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data.json"
TARGET = ROOT / "data-resumen.json"

def build(data: dict) -> dict:
    active = data.get("active_channels") or []
    source_channels = data.get("channels") or {}
    channels = {}
    for login in active:
        channel = source_channels.get(login)
        if not isinstance(channel, dict):
            continue
        schedule = channel.get("schedule") or {}
        segments = schedule.get("segments") if isinstance(schedule.get("segments"), list) else []
        channels[login] = {
            "login": channel.get("login"),
            "display_name": channel.get("display_name"),
            "profile_image_url": channel.get("profile_image_url"),
            "broadcaster_type": channel.get("broadcaster_type") or "",
            "twitch_url": channel.get("twitch_url"),
            "followers_total": channel.get("followers_total"),
            "followers_captured_at": channel.get("followers_captured_at"),
            "followers_status": channel.get("followers_status"),
            "live": channel.get("live"),
            "current_viewers": channel.get("current_viewers"),
            "current_game": channel.get("current_game"),
            "current_title": channel.get("current_title"),
            "stream_started_at": channel.get("stream_started_at"),
            "last_status_at": channel.get("last_status_at"),
            "updated_at": channel.get("updated_at"),
            "window": channel.get("window"),
            "schedule": {
                "status": schedule.get("status", "unavailable"),
                "captured_at": schedule.get("captured_at"),
                "segments": segments[:3],
            },
        }
    collection = data.get("collection") or {}
    return {
        "schema_version": 1,
        "source": "data.json",
        "updated_at": data.get("updated_at"),
        "sampling_interval_minutes": data.get("sampling_interval_minutes"),
        "active_channels": active,
        "collection": {
            "expected_channels": collection.get("expected_channels"),
            "resolved_channels": collection.get("resolved_channels"),
            "status_complete": collection.get("status_complete"),
            "coverage_complete": collection.get("coverage_complete"),
            "sampled_channels": collection.get("sampled_channels") or [],
            "skipped_channels": collection.get("skipped_channels") or [],
        },
        "channels": channels,
    }

def validate(summary: dict) -> None:
    required = {"schema_version", "source", "updated_at", "sampling_interval_minutes", "active_channels", "collection", "channels"}
    if not required.issubset(summary) or summary.get("schema_version") != 1:
        raise ValueError("Resumen Twitch: contrato superior inválido.")
    active = summary.get("active_channels")
    channels = summary.get("channels")
    if not isinstance(active, list) or len(active) != len(set(active)) or not isinstance(channels, dict):
        raise ValueError("Resumen Twitch: active_channels/channels inválidos.")
    if set(channels) != set(active):
        raise ValueError("Resumen Twitch: el conjunto de canales no coincide con active_channels.")
    for login, channel in channels.items():
        if channel.get("login") != login or not isinstance(channel.get("live"), bool):
            raise ValueError(f"Resumen Twitch: identidad/estado inválido para {login}.")
        count = channel.get("current_viewers")
        if count is not None and (not isinstance(count, int) or isinstance(count, bool) or count < 0):
            raise ValueError(f"Resumen Twitch: espectadores inválidos para {login}.")
        followers = channel.get("followers_total")
        if followers is not None and (not isinstance(followers, int) or isinstance(followers, bool) or followers < 0):
            raise ValueError(f"Resumen Twitch: seguidores inválidos para {login}.")
        schedule = channel.get("schedule")
        if not isinstance(schedule, dict) or not isinstance(schedule.get("segments"), list):
            raise ValueError(f"Resumen Twitch: horario inválido para {login}.")

def main() -> None:
    data = json.loads(SOURCE.read_text(encoding="utf-8"))
    summary = build(data)
    validate(summary)
    TARGET.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    source_bytes = SOURCE.stat().st_size
    target_bytes = TARGET.stat().st_size
    print(f"OK: resumen Twitch generado; {target_bytes} bytes vs {source_bytes} bytes históricos ({target_bytes/source_bytes:.1%}).")

if __name__ == "__main__":
    main()
