#!/usr/bin/env python3
"""Archiva o restaura integrantes del Roster sin editar el JSON a mano.

Regla del proyecto: quien sale NO se borra. Se archiva (public_status="archived"),
conserva sus estadísticas e historial y deja de figurar como integrante actual.

Uso:
    python3 scripts/roster_member.py list
    python3 scripts/roster_member.py archive dave-nexus --date 2027-03-01 [--note "motivo interno"]
    python3 scripts/roster_member.py restore dave-nexus
    (agregar --dry-run para ver el cambio sin escribir)
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROSTER = ROOT / "data" / "roster.json"
DATE_RE = re.compile(r"^[0-9]{4}-[0-9]{2}-[0-9]{2}$")


class RosterError(ValueError):
    pass


def is_active(hero: dict) -> bool:
    return hero.get("public_status", "active") == "active"


def find_hero(roster: dict, member_id: str) -> dict:
    for hero in roster.get("heroes", []):
        if hero.get("id") == member_id:
            return hero
    known = ", ".join(sorted(hero.get("id", "?") for hero in roster.get("heroes", [])))
    raise RosterError(f"No existe el integrante {member_id!r}. IDs válidos: {known}.")


def archive_member(roster: dict, member_id: str, date: str, note: str | None = None) -> None:
    if not DATE_RE.match(date):
        raise RosterError("La fecha debe tener el formato AAAA-MM-DD.")
    try:
        dt.date.fromisoformat(date)
    except ValueError as exc:
        raise RosterError(f"Fecha inválida: {date}.") from exc
    hero = find_hero(roster, member_id)
    if hero.get("public_status") == "archived":
        raise RosterError(f"{member_id} ya está archivado desde {hero.get('archived_at')}.")
    if hero.get("public_status") == "draft":
        raise RosterError(f"{member_id} es un alta en preparación: actívalo con 'activate' antes de archivarlo.")
    others = [item for item in roster["heroes"] if item is not hero and is_active(item)]
    if not others:
        raise RosterError("No se puede archivar al último integrante activo.")
    hero["public_status"] = "archived"
    hero["archived_at"] = date
    if note:
        hero["archived_note"] = note


def restore_member(roster: dict, member_id: str) -> None:
    hero = find_hero(roster, member_id)
    if hero.get("public_status") != "archived":
        raise RosterError(f"{member_id} no está archivado.")
    hero["public_status"] = "active"
    hero.pop("archived_at", None)
    hero.pop("archived_note", None)


def draft_member(roster: dict, member_id: str) -> None:
    """Marca un alta como 'en preparación': no figura en el sitio y sus datos medidos pueden faltar."""
    hero = find_hero(roster, member_id)
    state = hero.get("public_status", "active")
    if state == "archived":
        raise RosterError(f"{member_id} está archivado; usa 'restore'.")
    if state == "draft":
        raise RosterError(f"{member_id} ya está en preparación.")
    others = [item for item in roster["heroes"] if item is not hero and is_active(item)]
    if not others:
        raise RosterError("No se puede dejar sin integrantes activos al Roster.")
    hero["public_status"] = "draft"


def activate_member(roster: dict, member_id: str) -> None:
    """Pasa un alta en preparación a integrante activo (figura en el sitio)."""
    hero = find_hero(roster, member_id)
    if hero.get("public_status") != "draft":
        raise RosterError(f"{member_id} no está en preparación.")
    hero["public_status"] = "active"


def read_roster(path: Path = ROSTER) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def write_roster(roster: dict, path: Path = ROSTER) -> None:
    path.write_text(json.dumps(roster, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def run_validators() -> int:
    status = 0
    for script in ("validate_roster_data.py", "validate_data_contracts.py"):
        result = subprocess.run([sys.executable, str(ROOT / "scripts" / script)], cwd=ROOT)
        status = status or result.returncode
    return status


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("list", help="muestra cada integrante y su estado")
    archive = sub.add_parser("archive", help="archiva a un integrante (no lo borra)")
    archive.add_argument("member_id")
    archive.add_argument("--date", default=dt.date.today().isoformat(), help="AAAA-MM-DD (por defecto, hoy)")
    archive.add_argument("--note", help="nota interna opcional (no se publica)")
    restore = sub.add_parser("restore", help="vuelve a activar a un integrante archivado")
    restore.add_argument("member_id")
    draft = sub.add_parser("draft", help="deja a un integrante como alta en preparación (oculto)")
    draft.add_argument("member_id")
    activate = sub.add_parser("activate", help="activa un alta en preparación: pasa a figurar en el sitio")
    activate.add_argument("member_id")
    for command in (archive, restore, draft, activate):
        command.add_argument("--dry-run", action="store_true", help="no escribe archivos")
    args = parser.parse_args(argv)

    roster = read_roster()
    if args.command == "list":
        for hero in roster["heroes"]:
            state = hero.get("public_status", "active")
            since = f" desde {hero['archived_at']}" if state == "archived" else ""
            print(f"{hero['id']:<16} {state}{since}")
        return 0
    try:
        if args.command == "archive":
            archive_member(roster, args.member_id, args.date, args.note)
            print(f"Archivado: {args.member_id} (desde {args.date}). Sus estadísticas e historial se conservan.")
        elif args.command == "draft":
            draft_member(roster, args.member_id)
            print(f"En preparación: {args.member_id} no figura en el sitio hasta que lo actives.")
        elif args.command == "activate":
            activate_member(roster, args.member_id)
            print(f"Activado: {args.member_id} figura como integrante activo.")
        else:
            restore_member(roster, args.member_id)
            print(f"Restaurado: {args.member_id} vuelve a figurar como integrante activo.")
    except RosterError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2
    if args.dry_run:
        print("(dry-run: no se escribió nada)")
        return 0
    write_roster(roster)
    return run_validators()


if __name__ == "__main__":
    raise SystemExit(main())
