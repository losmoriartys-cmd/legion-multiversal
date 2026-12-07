#!/usr/bin/env python3
"""Mantiene los conteos de /marcas/ sincronizados con data/games.json.

Los tres indicadores (juegos, sesiones, POV) y su fecha se derivan del registro.
La fecha es la más reciente entre las fechas de sesión y las capturas de números.
Uso: --check (falla si hay diferencias) o --write (actualiza la página).
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GAMES = ROOT / "data/games.json"
PAGE = ROOT / "marcas/index.html"


def derive(games: dict) -> dict:
    sessions = [(g, s) for g in games.get("juegos") or [] for s in g.get("sesiones") or []]
    dates = [s.get("fecha") for _, s in sessions if s.get("fecha")]
    dates += [(s.get("numeros") or {}).get("capturado") for _, s in sessions if (s.get("numeros") or {}).get("capturado")]
    last = max(dates)
    y, m, d = last.split("-")
    return {
        "games": len(games.get("juegos") or []),
        "sessions": len(sessions),
        "pov": sum(len(s.get("pov") or []) for _, s in sessions),
        "date": f"{d}/{m}/{y}",
    }


def render(html: str, values: dict) -> str:
    for key in ("games", "sessions", "pov"):
        pattern = re.compile(
            r'(data-indicator="%s"><strong class="brand-metric-value">)\d+(</strong>.*?Último cambio del registro: )\d{2}/\d{2}/\d{4}' % key,
            re.S,
        )
        html, n = pattern.subn(lambda m: f'{m.group(1)}{values[key]}{m.group(2)}{values["date"]}', html, count=1)
        if n != 1:
            raise ValueError(f"No se encontró el indicador {key} en marcas/index.html")
    return html


def main() -> int:
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true")
    mode.add_argument("--write", action="store_true")
    args = parser.parse_args()
    try:
        values = derive(json.loads(GAMES.read_text(encoding="utf-8")))
        html = PAGE.read_text(encoding="utf-8")
        expected = render(html, values)
    except (OSError, ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2
    if args.check:
        if html != expected:
            print(f"ERROR: /marcas/ desactualizada; debería mostrar {values}. Corré scripts/sync_marcas_counts.py --write", file=sys.stderr)
            return 1
        print(f"OK: /marcas/ sincronizada {values}")
        return 0
    PAGE.write_text(expected, encoding="utf-8")
    print(f"Actualizado /marcas/: {values}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
