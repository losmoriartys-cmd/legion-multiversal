import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
GAMES = json.loads((ROOT / "data" / "games.json").read_text(encoding="utf-8"))
SCRIPT = (ROOT / "arsenal-registry.js").read_text(encoding="utf-8")
CSS = (ROOT / "styles.css").read_text(encoding="utf-8")


class ArsenalRegistryContractTests(unittest.TestCase):
    APP = (ROOT / "app.js").read_text(encoding="utf-8")

    def test_games_and_experiences_use_one_shared_catalog(self):
        chapter = HTML.split('id="collab-catalog"', 1)[1].split('id="barfender-expediente"', 1)[0]
        self.assertIn('id="arsenal-registry"', chapter)
        self.assertIn('src="./arsenal-registry.js?v=20261130-integral-1"', HTML)
        self.assertNotIn('src="./games-registry.js', HTML)
        self.assertIn("fetch('./data/games.json'", SCRIPT)
        self.assertIn("fetch('./data/roster.json'", SCRIPT)
        self.assertIn("LegionCreatorProfiles", SCRIPT)

    def test_catalog_summary_matches_the_master_registry(self):
        sessions = [session for game in GAMES["juegos"] for session in game["sesiones"]]
        self.assertEqual(len(GAMES["juegos"]), 18)
        self.assertEqual(len(sessions), 11)
        self.assertEqual(sum(len(session["pov"]) for session in sessions), 14)
        self.assertIn("renderSummary", SCRIPT)
        self.assertIn("SESIONES BIT", SCRIPT)
        self.assertIn("POV REGISTRADOS", SCRIPT)

    def test_escape_the_backrooms_has_one_canonical_game_entry(self):
        game = next(item for item in GAMES["juegos"] if item["id"] == "escape-the-backrooms")
        self.assertEqual(game["nombre"], "Escape the Backrooms")
        self.assertEqual(game["tienda"], "https://store.steampowered.com/app/1943950/")
        self.assertNotIn("2141730", SCRIPT)
        catalog = HTML.split("<!-- GAMES_PRERENDER:ARSENAL:START -->", 1)[1].split("<!-- GAMES_PRERENDER:ARSENAL:END -->", 1)[0]
        self.assertEqual(catalog.count('data-game-id="escape-the-backrooms"'), 1)
        self.assertNotIn("Backrooms: Escape Together", catalog)

    def test_barfender_is_a_regular_bit_session_linked_to_its_dossier(self):
        game = next(item for item in GAMES["juegos"] if item["id"] == "barfender")
        self.assertEqual(game["expediente_comercial"], "EXP-001")
        self.assertEqual([session["bit"] for session in game["sesiones"]], ["BIT-011"])
        self.assertIn("barfender-expediente", SCRIPT)
        self.assertIn('href="#barfender-expediente"', HTML)
        self.assertIn('data-session-id="BIT-011"', HTML)

    def test_status_filters_and_player_filter_are_data_driven(self):
        for marker in ("documented", "discovery", "arsenal-players-filter", "arsenal-category-filter"):
            self.assertIn(marker, HTML + SCRIPT)
        self.assertIn("game.jugadores.max<minPlayers", SCRIPT.replace(" ", ""))
        self.assertIn("stateOf(game)", SCRIPT)

    def test_roulette_uses_only_current_filter_results(self):
        self.assertIn("visibleGames[Math.floor(Math.random()*visibleGames.length)]", SCRIPT.replace(" ", ""))
        self.assertIn("filtered()", SCRIPT)

    def test_sessions_povs_and_clips_are_nested_inside_game_cards(self):
        for marker in ("arsenal-game-sessions", "arsenal-game-session", "arsenal-session-participants",
                       "arsenal-session-links", "data-session-id", "session.pov", "session.clips"):
            self.assertIn(marker, SCRIPT)
        self.assertIn('class="arsenal-game-sessions"', HTML)
        self.assertIn('class="arsenal-session-link"', HTML)
        self.assertNotIn('id="collab-games-registry"', HTML)
        self.assertNotIn('id="collab-registry-grid"', HTML)

    def test_missing_cover_and_player_data_are_not_invented(self):
        self.assertIn("game.portada", SCRIPT)
        self.assertIn("game.jugadores", SCRIPT)
        self.assertIn(".arsenal-registry-cover-fallback", SCRIPT)
        catalog = HTML.split("<!-- GAMES_PRERENDER:ARSENAL:START -->", 1)[1].split("<!-- GAMES_PRERENDER:ARSENAL:END -->", 1)[0]
        self.assertNotIn("PORTADA OFICIAL PENDIENTE", catalog)
        self.assertNotIn("cantidad sin verificar", catalog)
        self.assertIn(".arsenal-registry-cover-fallback", CSS)


if __name__ == "__main__":
    unittest.main()
