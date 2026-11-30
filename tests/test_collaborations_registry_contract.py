import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
GAMES = json.loads((ROOT / "data" / "games.json").read_text(encoding="utf-8"))
SCRIPT = (ROOT / "arsenal-registry.js").read_text(encoding="utf-8")
CSS = (ROOT / "styles.css").read_text(encoding="utf-8")


class CollaborationsRegistryContractTests(unittest.TestCase):
    def test_chapter_07_uses_the_shared_games_and_roster_sources(self):
        chapter = HTML.split('id="chapter-12"', 1)[1].split('id="chapter-6"', 1)[0]
        self.assertIn('id="collab-catalog"', chapter)
        self.assertIn('id="arsenal-registry"', chapter)
        self.assertIn('src="./arsenal-registry.js?v=20261130-integral-1"', HTML)
        self.assertIn("shared('./data/games.json')", SCRIPT)
        self.assertIn("shared('./data/roster.json')", SCRIPT)
        self.assertIn("fetch('./data/games.json'", SCRIPT)
        self.assertIn("fetch('./data/roster.json'", SCRIPT)
        self.assertNotIn('src="./games-registry.js', HTML)

    def test_single_catalog_controls_and_live_results_are_accessible(self):
        for marker in ('id="arsenal-search"', 'id="arsenal-status-filter"',
                       'id="arsenal-category-filter"', 'id="arsenal-players-filter"',
                       'id="arsenal-registry-status"', 'aria-live="polite"',
                       'aria-labelledby="arsenal-registry-title"'):
            self.assertIn(marker, HTML)
        self.assertIn("data-session-id", SCRIPT)
        self.assertIn("data-game-id", SCRIPT)
        self.assertIn("aria-busy", SCRIPT)
        self.assertIn("role=\"status\"", HTML)

    def test_all_documented_sessions_come_from_one_master_catalog(self):
        sessions = [session for game in GAMES["juegos"] for session in game["sesiones"]]
        self.assertEqual(len(sessions), 11)
        self.assertEqual(sum(len(session["pov"]) for session in sessions), 14)
        self.assertEqual(len({session["bit"] for session in sessions}), 11)
        self.assertEqual(HTML.count('class="arsenal-game-session"'), 11)
        self.assertIn("games.json", SCRIPT)

    def test_among_us_keeps_participants_separate_from_pov_channels(self):
        game = next(game for game in GAMES["juegos"] if game["id"] == "among-us")
        session = game["sesiones"][0]
        self.assertEqual(len(session["participantes"]), 4)
        self.assertNotIn("moriartys", session["participantes"])
        self.assertEqual([pov["canal"] for pov in session["pov"]], ["moriartys", "rod3r1k"])
        card = HTML.split('data-game-id="among-us"', 1)[1].split('id="arsenal-game-', 1)[0]
        participants = card.split("<h5>PARTICIPANTES</h5>", 1)[1].split("</ul>", 1)[0]
        self.assertIn("AKUMA", participants)
        self.assertIn("HABITOS", participants)
        self.assertNotIn("Los Moriartys", participants)

    def test_barfender_is_nested_in_the_bitacora_and_keeps_its_exp001_link(self):
        game = next(game for game in GAMES["juegos"] if game["id"] == "barfender")
        card = HTML.split('data-game-id="barfender"', 1)[1].split('id="arsenal-game-', 1)[0]
        self.assertEqual(game["expediente_comercial"], "EXP-001")
        self.assertEqual([session["bit"] for session in game["sesiones"]], ["BIT-011"])
        self.assertIn('data-session-id="BIT-011"', card)
        self.assertIn('href="#barfender-expediente"', card)
        self.assertIn('id="barfender-expediente"', HTML)

    def test_backrooms_alias_is_not_rendered_as_a_second_session(self):
        backrooms = [game for game in GAMES["juegos"] if "Backrooms" in game["aliases"]]
        self.assertEqual(len(backrooms), 1)
        self.assertEqual(backrooms[0]["nombre"], "Escape the Backrooms")
        self.assertEqual(backrooms[0]["sesiones"][0]["bit"], "BIT-001")
        self.assertEqual(HTML.count('data-game-id="escape-the-backrooms"'), 1)

    def test_cover_fallbacks_do_not_repeat_placeholder_art_or_roster_portraits(self):
        catalog = HTML.split("<!-- GAMES_PRERENDER:ARSENAL:START -->", 1)[1].split("<!-- GAMES_PRERENDER:ARSENAL:END -->", 1)[0]
        self.assertNotIn("PORTADA OFICIAL PENDIENTE", catalog)
        self.assertNotIn("assets/carnet/", SCRIPT)
        self.assertIn("arsenal-registry-cover-fallback", SCRIPT)
        self.assertIn(".arsenal-registry-cover-fallback", CSS)

    def test_chapter_07_uses_the_integrated_game_and_bitacora_registry(self):
        chapter = HTML.split('id="chapter-12"', 1)[1].split('id="chapter-6"', 1)[0]
        self.assertIn('id="collab-catalog"', chapter)
        self.assertIn('id="arsenal-registry"', chapter)
        self.assertIn('id="arsenal-grid"', chapter)
        self.assertIn('data-session-id="BIT-011"', chapter)
        self.assertNotIn('id="collab-games-registry"', chapter)
        self.assertNotIn('id="collab-registry-grid"', chapter)


if __name__ == "__main__":
    unittest.main()
