import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]


class PublicAudiencePathsContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.home = (ROOT / "index.html").read_text(encoding="utf-8")
        cls.app = (ROOT / "app.js").read_text(encoding="utf-8")
        cls.brand = (ROOT / "marcas/index.html").read_text(encoding="utf-8")
        cls.methodology = (ROOT / "metodologia/index.html").read_text(encoding="utf-8")
        cls.resources = (ROOT / "recursos/index.html").read_text(encoding="utf-8")
        cls.css = (ROOT / "public-audience-paths.css").read_text(encoding="utf-8")

    def test_multiverse_map_is_retired_and_discord_is_in_community(self):
        for token in ('id="mission-progress-trigger"', 'id="chapter-13"', "openMultiverseMap", 'id="multiverse-map"'):
            self.assertNotIn(token, self.home)
        self.assertNotIn("renderMultiverseMap", self.app)
        community = self.home.split('id="chapter-9"', 1)[1].split('id="chapter-8"', 1)[0]
        self.assertIn('href="https://discord.gg/SJaYktjHnJ"', community)
        self.assertIn('rel="noopener noreferrer"', community)

    def test_each_game_has_its_own_shareable_link(self):
        self.assertIn("async function openGameFromHash()", self.app)
        self.assertIn("window.addEventListener('hashchange'", self.app)
        self.assertIn("' | Legión Multiversal'", self.app)

    def test_brand_page_states_response_time(self):
        self.assertIn("entre 48 y 72 horas", self.brand)

    def test_internal_resources_are_not_linked_from_public_navigation(self):
        self.assertNotIn('href="./recursos/"', self.home)
        self.assertNotIn('href="../recursos/"', self.brand)
        self.assertNotIn('href="../recursos/"', self.methodology)
        self.assertIn('name="robots" content="noindex,nofollow"', self.resources)

    def test_brand_page_is_slim_and_has_no_credential_duplicates(self):
        self.assertEqual(self.brand.count('class="brand-metric"'), 4)
        self.assertEqual(self.brand.count('class="brand-metric-source"'), 4)
        self.assertIn("data/roster.json", self.brand)
        self.assertIn("data/games.json", self.brand)
        self.assertIn("../#chapter-3", self.brand)
        self.assertIn("Los Moriartys, Rod3r1k, Lady Moriarty y Akuma", self.brand)
        self.assertEqual(self.brand.count("Lurkit y Keymailer:"), 1)
        self.assertNotIn("Lurkit Partner Creator", self.brand)
        self.assertNotIn("<table", self.brand)
        self.assertNotIn("mk-roster", self.brand)
        self.assertNotIn("mk-card", self.brand)
        self.assertNotIn("<script", self.brand)

    def test_public_methodology_avoids_internal_filename_inventory(self):
        self.assertNotIn("data.json", self.methodology)
        self.assertNotIn("platform-stats.json", self.methodology)
        self.assertIn("DE DÓNDE VIENEN LOS DATOS", self.methodology)

    def test_home_paths_are_responsive_and_respect_reduced_motion(self):
        self.assertIn("grid-template-columns: repeat(3, minmax(0, 1fr))", self.css)
        self.assertIn("@media (max-width: 760px)", self.css)
        self.assertIn("@media (prefers-reduced-motion: reduce)", self.css)

    def test_home_three_entry_paths_have_distinct_destinations(self):
        home = self.home.split('id="chapter-0"', 1)[1].split('id="chapter-1"', 1)[0]
        self.assertIn('onclick="switchChapter(2)"', home)
        self.assertIn('href="./marcas/"', home)
        self.assertIn("setRecruitmentMode('creator')", home)
        self.assertIn('onclick="switchChapter(6)', home)

    def test_barfender_case_separates_session_estimate_from_public_vod_lengths(self):
        case = self.home.split('id="chapter-12"', 1)[1]
        self.assertIn("aproximadamente 90 minutos", case)
        self.assertIn("1 h 14 min cada uno", case)
        self.assertIn("no una medición de duración total ni una suma de tiempo", case)
        self.assertNotIn("VOD 01 · LOS MORIARTYS", case)
        self.assertIn("POV · LOS MORIARTYS", case.split("data-collab-session=\"BIT-011\"", 1)[1].split("</article>", 1)[0])
        self.assertIn("no hay VOD público verificado", case)


if __name__ == "__main__":
    unittest.main()
