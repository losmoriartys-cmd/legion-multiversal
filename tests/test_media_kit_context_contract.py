import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]


class MediaKitContextContract(unittest.TestCase):
    def test_media_kit_uses_canonical_identity_catalog_and_experience_sources(self):
        source = (ROOT / "marcas" / "media-kit.js").read_text(encoding="utf-8")
        for path in ("../data/roster.json", "../data/games.json",
                     "../creator-metrics.json", "../data/creator-records.json"):
            self.assertIn(path, source)
        self.assertIn("roster.heroes", source)
        self.assertIn("games.juegos", source)
        self.assertIn("collaboration_results", source)
        self.assertNotIn("../data.json", source)
        self.assertNotIn("platform-stats.json", source)
        self.assertNotIn("Keymailer", source)

    def test_media_kit_is_a_four_indicator_summary_not_a_second_roster_or_stats_table(self):
        html = (ROOT / "marcas" / "index.html").read_text(encoding="utf-8")
        source = (ROOT / "marcas" / "media-kit.js").read_text(encoding="utf-8")
        self.assertIn('id="mk-kpis"', html)
        self.assertIn('id="mk-collage"', html)
        self.assertIn('id="brand-updated-at"', html)
        self.assertIn("Perfiles del roster", source)
        self.assertIn("Canales Twitch", source)
        self.assertIn("Canales YouTube", source)
        self.assertIn("Juegos registrados", source)
        self.assertIn("roster.updated_at", source)
        self.assertIn("games.updated_at", source)
        self.assertIn("Roster · ", source)
        self.assertIn("Catálogo · ", source)
        self.assertIn("generated_at", source)
        self.assertIn("FUENTE · ROSTER · 30/11/2026", html)
        self.assertIn("FUENTE · CATÁLOGO · 26/11/2026", html)
        self.assertEqual(html.count('href="../#chapter-3"'), 1)
        self.assertNotIn("<table", html)
        self.assertNotIn("creator-media-kit", html)
        self.assertNotIn("ABRIR EXPEDIENTE INDIVIDUAL", source)
        self.assertIn("no se suman como alcance conjunto", html)

    def test_media_kit_script_is_cache_busted(self):
        html = (ROOT / "marcas" / "index.html").read_text(encoding="utf-8")
        self.assertIn("media-kit.js?v=20261130-summary-2", html)


if __name__ == "__main__":
    unittest.main()
