"""Contracts for the single static game catalogue and its nested Bitácora."""
from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
GAMES = ROOT / "data/games.json"


class GamesPrerenderContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = INDEX.read_text(encoding="utf-8")
        cls.games = json.loads(GAMES.read_text(encoding="utf-8"))

    def block(self, start: str, end: str) -> str:
        left = self.html.index(start) + len(start)
        right = self.html.index(end, left)
        return self.html[left:right]

    def test_generated_html_is_synchronized_with_master_json(self):
        result = subprocess.run(
            [sys.executable, "scripts/render_games_prerender.py", "--check"],
            cwd=ROOT, capture_output=True, text=True, check=False,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_one_initial_card_per_game_contains_all_sessions_povs_and_clips(self):
        arsenal = self.block(
            "<!-- GAMES_PRERENDER:ARSENAL:START -->",
            "<!-- GAMES_PRERENDER:ARSENAL:END -->",
        )
        sessions = [session for game in self.games["juegos"] for session in game.get("sesiones", [])]
        povs = [pov for session in sessions for pov in session.get("pov", [])]
        clips = [clip for session in sessions for clip in session.get("clips", [])]
        self.assertEqual(arsenal.count('data-prerendered="true"'), len(self.games["juegos"]))
        self.assertEqual(arsenal.count('data-session-id="BIT-'), len(sessions))
        self.assertEqual(arsenal.count('class="arsenal-game-session"'), len(sessions))
        self.assertEqual(arsenal.count('class="arsenal-session-link"'), len(povs) + len(clips))
        self.assertEqual(len(povs), 14)
        self.assertEqual(len(clips), 4)
        for game in self.games["juegos"]:
            self.assertEqual(arsenal.count(f'data-game-id="{game["id"]}"'), 1)
            for session in game.get("sesiones", []):
                self.assertIn(f'data-session-id="{session["bit"]}"', arsenal)
        self.assertNotIn('id="collab-games-registry"', self.html)
        self.assertNotIn('id="collab-registry-grid"', self.html)
        self.assertNotIn('src="./games-registry.js', self.html)
        self.assertIn('id="arsenal-grid" aria-live="polite" aria-busy="false"', self.html)
        self.assertIn('data-arsenal-ready="prerendered"', self.html)

    def test_static_summary_matches_current_registry_counts(self):
        summary = self.block(
            "<!-- GAMES_PRERENDER:ARSENAL_SUMMARY:START -->",
            "<!-- GAMES_PRERENDER:ARSENAL_SUMMARY:END -->",
        )
        sessions = [session for game in self.games["juegos"] for session in game.get("sesiones", [])]
        documented = sum(bool(game.get("sesiones")) for game in self.games["juegos"])
        pov_count = sum(len(session.get("pov", [])) for session in sessions)
        import re
        self.assertEqual(
            [int(value) for value in re.findall(r"<strong>(\d+)</strong>", summary)],
            [len(self.games["juegos"]), len(sessions), pov_count, len(self.games["juegos"]) - documented],
        )

    def test_no_public_placeholders_or_commercial_reclassification_are_generated(self):
        arsenal = self.block(
            "<!-- GAMES_PRERENDER:ARSENAL:START -->",
            "<!-- GAMES_PRERENDER:ARSENAL:END -->",
        )
        self.assertIn("ARCHIVO HISTÓRICO · EXP-001", arsenal)
        self.assertNotIn("PORTADA OFICIAL PENDIENTE", arsenal)
        self.assertNotIn("Descripción pendiente", arsenal)
        self.assertNotIn("FECHA SIN VERIFICAR", arsenal)
        self.assertNotIn("expediente comercial", self.html.lower())
        self.assertIn("CASO COLABORATIVO DOCUMENTADO · N.º 001 · EXP-001", self.html)
        self.assertNotIn("BIT-012", [session["bit"] for session in [s for game in self.games["juegos"] for s in game.get("sesiones", [])]])


if __name__ == "__main__":
    unittest.main()
