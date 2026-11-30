"""Generate and validate the single static game catalogue.

The canonical games registry remains the source of truth. Each game has one
card; sessions, participants, VODs and clips are nested inside that card.
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
GAMES_PATH = ROOT / "data/games.json"
ROSTER_PATH = ROOT / "data/roster.json"
INDEX_PATH = ROOT / "index.html"
MONTHS_ES = ("ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC")
BIT_RE = re.compile(r"^BIT-\d{3}$")
MARKERS = {
    "arsenal_summary": ("<!-- GAMES_PRERENDER:ARSENAL_SUMMARY:START -->", "<!-- GAMES_PRERENDER:ARSENAL_SUMMARY:END -->"),
    "arsenal": ("<!-- GAMES_PRERENDER:ARSENAL:START -->", "<!-- GAMES_PRERENDER:ARSENAL:END -->"),
}


def esc(value: object) -> str:
    return html.escape("" if value is None else str(value), quote=True)


def safe_url(value: object, allowed_suffixes: set[str] | None = None) -> str:
    if not isinstance(value, str):
        return ""
    try:
        parsed = urlparse(value)
    except ValueError:
        return ""
    host = (parsed.hostname or "").lower()
    if parsed.scheme != "https" or not host:
        return ""
    if allowed_suffixes and not any(host == suffix or host.endswith("." + suffix) for suffix in allowed_suffixes):
        return ""
    return value


def date_label(value: object) -> str:
    try:
        parsed = date.fromisoformat(str(value))
    except (TypeError, ValueError):
        return "Fecha no disponible"
    return f"{parsed.day} {MONTHS_ES[parsed.month - 1]} {parsed.year}"


def image_dimensions(url: str) -> tuple[int, int]:
    if "285x380" in url:
        return 285, 380
    if "minecraft.net" in url:
        return 1920, 1080
    return 460, 215


def creator_names(roster: dict) -> dict[str, str]:
    names = {}
    for hero in roster.get("heroes") or []:
        creator_id = str(hero.get("id") or hero.get("slug") or "")
        if creator_id:
            names[creator_id] = str(hero.get("display_name") or hero.get("name") or creator_id)
    return names


def sessions_for(games: dict) -> list[tuple[dict, dict]]:
    entries = []
    for game in games.get("juegos") or []:
        for session in game.get("sesiones") or []:
            if not BIT_RE.fullmatch(str(session.get("bit") or "")):
                raise ValueError(f"Identificador BIT inválido: {session.get('bit')!r}")
            entries.append((game, session))
    return sorted(entries, key=lambda item: item[1]["bit"])


def render_session(game: dict, session: dict, names: dict[str, str]) -> str:
    participants = session.get("participantes") or []
    povs = session.get("pov") or []
    clips = session.get("clips") or []
    pov_ids = {str(pov.get("canal") or "") for pov in povs}
    participant_items = "".join(
        f'<li><strong>{esc(names.get(str(creator_id), creator_id))}</strong>'
        f'<small>{"POV DISPONIBLE" if str(creator_id) in pov_ids else "PARTICIPÓ"}</small></li>'
        for creator_id in participants
    )
    pov_links = []
    for pov in povs:
        href = safe_url(pov.get("url"), {"twitch.tv"})
        if not href:
            continue
        channel = str(pov.get("canal") or "")
        name = names.get(channel, channel or "Canal")
        pov_links.append(
            f'<a class="arsenal-session-link" href="{esc(href)}" target="_blank" rel="noopener noreferrer">'
            f'<span>POV · {esc(name)}</span><strong>ABRIR VOD ↗</strong></a>'
        )
    clip_links = []
    for clip in clips:
        href = safe_url(clip.get("url"), {"twitch.tv"})
        if not href:
            continue
        channel = str(clip.get("canal") or "")
        clip_links.append(
            f'<a class="arsenal-session-link" href="{esc(href)}" target="_blank" rel="noopener noreferrer">'
            f'<span>CLIP · {esc(clip.get("titulo") or "Momento destacado")} · {esc(names.get(channel, channel))}</span>'
            f'<strong>VER CLIP ↗</strong></a>'
        )
    note = session.get("resumen") or session.get("nota") or ""
    date_source = safe_url(session.get("fuente_fecha"), {"twitch.tv"})
    date_link = (
        f'<a class="arsenal-session-source" href="{esc(date_source)}" target="_blank" rel="noopener noreferrer">FUENTE DE FECHA ↗</a>'
        if date_source else ""
    )
    archive_link = (
        '<a class="arsenal-session-source" href="#barfender-expediente" data-open-commercial="true">ARCHIVO HISTÓRICO · EXP-001 ↗</a>'
        if game.get("expediente_comercial") else ""
    )
    numbers = session.get("numeros") or {}
    number_parts = []
    if numbers.get("duracion_vod_s") is not None:
        seconds = int(numbers["duracion_vod_s"])
        hours, remainder = divmod(seconds, 3600)
        minutes, seconds = divmod(remainder, 60)
        number_parts.append("Duración VOD: " + (f"{hours} h " if hours else "") + f"{minutes} min {seconds} s")
    if numbers.get("vistas_vod") is not None:
        number_parts.append("Vistas VOD: " + str(numbers["vistas_vod"]))
    if numbers.get("fuente"):
        number_parts.append("Fuente: " + str(numbers["fuente"]))
    if numbers.get("capturado"):
        number_parts.append("Capturado: " + date_label(numbers["capturado"]))
    numbers_html = f'<p class="arsenal-session-source">{" · ".join(esc(item) for item in number_parts)}</p>' if number_parts else ""
    moments = session.get("momentos") or []
    moments_html = (
        '<ul class="arsenal-session-participants">' + "".join(
            f'<li><strong>{esc(moment.get("t"))}</strong><small>{esc(moment.get("texto"))} · '
            f'{esc(names.get(str(moment.get("canal") or ""), moment.get("canal") or "Canal"))}</small></li>'
            for moment in moments
        ) + '</ul>'
    ) if moments else ""
    return (
        f'<article class="arsenal-game-session" data-session-id="{esc(session.get("bit"))}">'
        f'<header><strong>{esc(session.get("bit") or "SESIÓN")}</strong><span>{esc(date_label(session.get("fecha")))}</span></header>'
        f'{"<p>" + esc(note) + "</p>" if note else ""}{numbers_html}'
        f'{"<h5>PARTICIPANTES</h5><ul class=\"arsenal-session-participants\">" + participant_items + "</ul>" if participant_items else ""}'
        f'{"<h5>PUNTOS DE VISTA</h5><div class=\"arsenal-session-links\">" + "".join(pov_links) + "</div>" if pov_links else ""}'
        f'{"<h5>CLIPS</h5><div class=\"arsenal-session-links\">" + "".join(clip_links) + "</div>" if clip_links else ""}'
        f'{moments_html}{date_link}{archive_link}</article>'
    )


def render_game(game: dict, index: int, names: dict[str, str]) -> str:
    sessions = game.get("sesiones") or []
    state = "documented" if sessions else "discovery"
    label = "CON SESIÓN DOCUMENTADA" if sessions else "POR DESCUBRIR"
    title = esc(game.get("nombre") or "Juego sin título")
    cover_url = safe_url(game.get("portada"))
    if cover_url:
        width, height = image_dimensions(cover_url)
        cover = (
            f'<div class="arsenal-registry-cover"><img src="{esc(cover_url)}" alt="Portada de {title}" '
            f'width="{width}" height="{height}" loading="lazy" decoding="async"><span>{label}</span></div>'
        )
    else:
        cover = (
            f'<div class="arsenal-registry-cover arsenal-registry-cover-fallback"><span>{label}</span>'
            f'<strong>{title}</strong></div>'
        )
    categories = "".join(
        f'<span class="arsenal-category-chip">{esc(item)}</span>' for item in (game.get("categorias") or [])
    )
    description = (
        f'<p class="arsenal-registry-description">{esc(game.get("descripcion"))}</p>'
        if game.get("descripcion") else ""
    )
    metadata = []
    if game.get("plataformas"):
        metadata.append("Plataforma · " + ", ".join(str(item) for item in game["plataformas"]))
    if game.get("ediciones"):
        metadata.append("Ediciones · " + " / ".join(str(item) for item in game["ediciones"]))
    if game.get("modalidad"):
        metadata.append("Modalidad · " + str(game["modalidad"]))
    players = game.get("jugadores")
    if isinstance(players, dict) and players.get("min") is not None and players.get("max") is not None:
        low, high = players["min"], players["max"]
        metadata.append("Jugadores · " + (str(low) if low == high else f"{low}–{high}"))
    meta_html = (
        '<ul class="arsenal-registry-meta">' + "".join(f"<li>{esc(item)}</li>" for item in metadata) + "</ul>"
        if metadata else ""
    )
    pov_count = sum(len(session.get("pov") or []) for session in sessions)
    evidence = (
        f'{len(sessions)} {"sesión" if len(sessions) == 1 else "sesiones"} · {pov_count} POV'
        if sessions else "Todavía no hay sesiones registradas para este juego."
    )
    session_html = (
        f'<details class="arsenal-game-sessions"><summary><span>SESIONES Y POV</span>'
        f'<strong>{len(sessions)} {"SESIÓN" if len(sessions) == 1 else "SESIONES"} · {pov_count} POV</strong>'
        f'</summary><div class="arsenal-game-session-list">'
        + "".join(render_session(game, session, names) for session in sessions)
        + "</div></details>"
        if sessions else f'<p class="arsenal-registry-evidence">{esc(evidence)}</p>'
    )
    links = []
    store = safe_url(game.get("tienda"))
    if store:
        links.append(f'<a class="arsenal-store-link" href="{esc(store)}" target="_blank" rel="noopener noreferrer">FICHA OFICIAL ↗</a>')
    source = safe_url(game.get("fuente_jugadores"))
    if source:
        links.append(f'<a class="arsenal-player-source" href="{esc(source)}" target="_blank" rel="noopener noreferrer">FUENTE DE JUGADORES ↗</a>')
    return (
        f'<article class="premium-card arsenal-card arsenal-registry-card" id="arsenal-game-{esc(game.get("id"))}" '
        f'data-arsenal-game="{esc(game.get("id"))}" data-game-id="{esc(game.get("id"))}" '
        f'data-arsenal-state="{state}" data-prerendered="true">{cover}'
        f'<div class="arsenal-registry-card-body"><div class="premium-kicker">JUEGO {index + 1:02d} · {label}</div>'
        f'<h3>{title}</h3><div class="arsenal-registry-categories">{categories}</div>{description}{meta_html}'
        f'<div class="arsenal-registry-evidence"><span>{esc(evidence)}</span></div>{session_html}'
        f'<div class="arsenal-registry-links">{"".join(links)}</div></div></article>'
    )


def render_summary(games: dict) -> str:
    catalog = games.get("juegos") or []
    documented = sum(1 for game in catalog if game.get("sesiones"))
    session_count = sum(len(game.get("sesiones") or []) for game in catalog)
    pov_count = sum(len(session.get("pov") or []) for game in catalog for session in (game.get("sesiones") or []))
    values = (len(catalog), documented, session_count, pov_count)
    labels = ("JUEGOS REGISTRADOS", "CON SESIONES", "SESIONES BIT", "POV REGISTRADOS")
    return "\n".join(f"<article><strong>{value}</strong><span>{label}</span></article>" for value, label in zip(values, labels))


def generated_blocks(games: dict, roster: dict) -> dict[str, str]:
    names = creator_names(roster)
    return {
        "arsenal_summary": render_summary(games),
        "arsenal": "\n".join(render_game(game, index, names) for index, game in enumerate(games.get("juegos") or [])),
    }


def replace_marked(source: str, key: str, generated: str) -> str:
    start_marker, end_marker = MARKERS[key]
    if source.count(start_marker) != 1 or source.count(end_marker) != 1:
        raise ValueError(f"index.html debe contener una sola pareja de marcadores para {key}.")
    start = source.index(start_marker)
    end = source.index(end_marker)
    if end <= start:
        raise ValueError(f"Los marcadores para {key} están invertidos.")
    return source[:start] + start_marker + "\n" + generated + "\n" + end_marker + source[end + len(end_marker):]


def validate_index(source: str, games: dict, roster: dict) -> None:
    names = creator_names(roster)
    blocks = {}
    for key, (start_marker, end_marker) in MARKERS.items():
        if source.count(start_marker) != 1 or source.count(end_marker) != 1:
            raise ValueError(f"index.html debe contener una sola pareja de marcadores para {key}.")
        left = source.index(start_marker) + len(start_marker)
        right = source.index(end_marker, left)
        blocks[key] = source[left:right]
    catalog = games.get("juegos") or []
    sessions = sessions_for(games)
    arsenal = blocks["arsenal"]
    summary_values = [int(value) for value in re.findall(r"<strong>(\d+)</strong>", blocks["arsenal_summary"])]
    expected_documented = sum(1 for game in catalog if game.get("sesiones"))
    expected_sessions = len(sessions)
    expected_povs = sum(len(session.get("pov") or []) for _, session in sessions)
    if summary_values != [len(catalog), expected_documented, expected_sessions, expected_povs]:
        raise ValueError("El resumen del catálogo no coincide con games.json.")
    if arsenal.count('data-prerendered="true"') != len(catalog):
        raise ValueError("El número de fichas prerenderizadas no coincide con games.json.")
    if arsenal.count('class="arsenal-game-session"') != expected_sessions:
        raise ValueError("Las sesiones prerenderizadas no coinciden con games.json.")
    expected_links = sum(
        len(session.get("pov") or []) + len(session.get("clips") or [])
        for _, session in sessions
    )
    if arsenal.count('class="arsenal-session-link"') != expected_links:
        raise ValueError("Los enlaces POV y clips prerenderizados no coinciden con games.json.")
    for game in catalog:
        game_id = str(game.get("id") or "")
        if arsenal.count(f'data-game-id="{game_id}"') != 1:
            raise ValueError(f"La ficha {game_id!r} no aparece exactamente una vez.")
        for session in game.get("sesiones") or []:
            if arsenal.count(f'data-session-id="{session.get("bit")}"') != 1:
                raise ValueError(f"La sesión {session.get('bit')!r} no aparece exactamente una vez.")
            for creator_id in session.get("participantes") or []:
                name = names.get(str(creator_id), str(creator_id))
                if name not in arsenal:
                    raise ValueError(f"Falta el participante {name!r} en el catálogo.")
            for link in (session.get("pov") or []) + (session.get("clips") or []):
                href = safe_url(link.get("url"), {"twitch.tv"})
                if href and href not in arsenal:
                    raise ValueError(f"Falta un enlace audiovisual de {session.get('bit')}.")
    if "collab-games-registry" in source or "collab-registry-grid" in source:
        raise ValueError("El catálogo duplicado por sesión no debe seguir en el HTML.")
    if "PORTADA OFICIAL PENDIENTE" in arsenal or "Descripción pendiente" in arsenal or "FECHA SIN VERIFICAR" in arsenal:
        raise ValueError("El catálogo público contiene textos de placeholder.")
    images = re.findall(r'<img\b[^>]*>', arsenal)
    for image in images:
        if not re.search(r'\bwidth="[1-9][0-9]*"', image) or not re.search(r'\bheight="[1-9][0-9]*"', image):
            raise ValueError("Cada portada estática debe declarar dimensiones intrínsecas.")
    if "barfender-expediente" not in arsenal:
        raise ValueError("La sesión de BarFender debe enlazar al expediente histórico EXP-001.")


def main() -> int:
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true")
    mode.add_argument("--write", action="store_true")
    args = parser.parse_args()
    try:
        games = json.loads(GAMES_PATH.read_text(encoding="utf-8"))
        roster = json.loads(ROSTER_PATH.read_text(encoding="utf-8"))
        source = INDEX_PATH.read_text(encoding="utf-8")
        if args.check:
            validate_index(source, games, roster)
        else:
            for key, generated in generated_blocks(games, roster).items():
                source = replace_marked(source, key, generated)
            INDEX_PATH.write_text(source, encoding="utf-8")
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2
    entries = sessions_for(games)
    print(
        "OK: catálogo único validado: {} juegos, {} sesiones BIT, {} POV.".format(
            len(games.get("juegos") or []),
            len(entries),
            sum(len(session.get("pov") or []) for _, session in entries),
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
