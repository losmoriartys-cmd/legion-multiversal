import json
import pathlib
import re
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]


class SiteEditorialImageContract(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = (ROOT / "index.html").read_text(encoding="utf-8")
        cls.css = (ROOT / "styles.css").read_text(encoding="utf-8")

    def test_panorama_images_keep_intrinsic_ratio(self):
        for selector in (
            ".executive-hero-banner img",
            ".origin-editorial-founders img",
            ".executive-case-art img",
            ".belonging-hero > img",
            ".collaboration-chapter .campaign-wide-art img",
        ):
            self.assertIn(selector, self.css)
        self.assertIn("aspect-ratio: auto;", self.css)
        self.assertIn("object-fit: contain;", self.css)

    def test_comic_preview_uses_clean_moriartys_cover_asset(self):
        expected = "assets/heroes/moriartys_dark.jpg"
        content = (ROOT / "comic-moriartys.html").read_text(encoding="utf-8")
        self.assertIn(expected, content)
        self.assertNotIn("image_20261103_160331-y-ahora", content)
        self.assertNotIn("%20(1).jpg", content)
        self.assertTrue((ROOT / expected).is_file())

    def test_all_static_images_declare_verified_intrinsic_dimensions(self):
        images = re.findall(r"<img\b[^>]*>", self.html, flags=re.IGNORECASE)
        games = json.loads((ROOT / "data" / "games.json").read_text(encoding="utf-8"))["juegos"]
        expected = 24 + sum(bool(game.get("portada")) for game in games)
        self.assertEqual(len(images), expected)
        for image in images:
            self.assertRegex(image, r'\bwidth="[1-9][0-9]*"')
            self.assertRegex(image, r'\bheight="[1-9][0-9]*"')

    def test_home_banner_is_an_eight_portrait_collage_from_official_assets(self):
        home = self.html.split('<section id="chapter-0"', 1)[1].split('<section id="chapter-1"', 1)[0]
        self.assertIn('class="lm-home-portrait-collage"', home)
        for creator in ("moriartys", "rod3r1k", "lady", "ardipii", "akuma", "dave", "pato", "habitos"):
            self.assertIn("lm-home-portrait--" + creator, home)
        theme = (ROOT / "site-theme.js").read_text(encoding="utf-8")
        for asset in ("DemuianCarnet.jpg", "rod3r1k.jpg", "LadyCarnet.jpg", "ardipii.jpg", "Akuma_dark.jpg", "nexus.jpg", "oratoris.jpg", "habitos.jpg"):
            self.assertIn("assets/carnet/" + asset, theme)
        self.assertNotIn("image_20261106_124855-960.webp", home)

    def test_origin_comic_cover_remains_vertical_and_uncropped(self):
        self.assertIn('src="image_20261107_021355.jpg', self.html)
        self.assertIn(".origin-editorial-cover img", self.css)

    def test_home_exposes_live_status_updated_from_public_capture(self):
        for marker in (
            'class="home-live-strip"',
            'id="home-live-status"',
            'id="home-live-updated"',
            'id="home-follow-link"',
            'onclick="openLiveDrawer()"',
        ):
            self.assertIn(marker, self.html)
        self.assertIn("home-live-status", (ROOT / "app.js").read_text(encoding="utf-8"))
        self.assertIn("home-live-updated", (ROOT / "app.js").read_text(encoding="utf-8"))
        self.assertIn("home-follow-link", (ROOT / "app.js").read_text(encoding="utf-8"))

    def test_barfender_is_documented_as_collaboration_not_paid_campaign(self):
        self.assertIn("CASO COLABORATIVO DOCUMENTADO · N.º 001 · EXP-001", self.html)
        self.assertIn("EXPERIENCIA<br><strong>001</strong>", self.html)
        self.assertIn("<small>EXP-001</small>", self.html)
        self.assertIn("no se presenta como patrocinio ni como campaña remunerada", self.html)
        self.assertNotIn("EXPEDIENTE COMERCIAL · N.º 001", self.html)
        self.assertNotIn("EL JUEGO DE LA CAMPAÑA", self.html)

    def test_recruitment_and_campaign_archive_disclaimers_are_explicit(self):
        self.assertIn("requiere una decisión compartida", self.html)
        self.assertNotIn('id="chapter-14"', self.html)
        self.assertNotIn("El historial de campañas y accesos se retiró", self.html)
        self.assertNotIn("El historial de campañas y accesos se retiró", self.html)


    def test_collaboration_archive_uses_one_game_card_with_nested_bitacora(self):
        chapter = self.html.split('<section id="chapter-12"', 1)[1].split('<section id="chapter-6"', 1)[0]
        self.assertIn('href="#collab-catalog"', chapter)
        self.assertIn('id="collab-catalog"', chapter)
        self.assertIn('id="arsenal-registry"', chapter)
        self.assertIn('id="arsenal-grid"', chapter)
        self.assertIn('data-arsenal-ready="prerendered"', chapter)
        self.assertIn('data-session-id="BIT-011"', chapter)
        self.assertNotIn('id="collab-games-registry"', chapter)
        self.assertNotIn('id="collab-registry-grid"', chapter)
        self.assertNotIn('assets/carnet/', chapter)
        self.assertNotIn('assets/ladymoriarty.jpg', chapter)
        self.assertNotIn('assets/rod3r1k.jpg', chapter)
        self.assertNotIn('assets/akuma.jpg', chapter)
        self.assertIn('BarFenderLos4.jpg', chapter)
        self.assertEqual(self.html.count('image_20261107_184951-si-que-tenga-referencias-y-el-titutlo-del-juego-ba.jpg'), 1)

    def test_editorial_chapter_labels_and_numbers_are_present(self):
        expected = {
            "CAPÍTULO 00 · INICIO": 'data-editorial-number="0"',
            "CAPÍTULO 01 · ORIGEN": 'data-editorial-number="1"',
            "CAPÍTULO 02 · QUIÉNES SOMOS": 'data-editorial-number="2"',
            "CAPÍTULO 03 · ROSTER": 'data-editorial-number="3"',
            "CAPÍTULO 04 · ESTADÍSTICAS": 'data-editorial-number="4"',
            "CAPÍTULO 05 · COMUNIDAD Y ALIANZAS": 'data-editorial-number="5"',
            "CAPÍTULO 07 · JUEGOS Y EXPERIENCIAS": 'data-editorial-number="7"',
            "CAPÍTULO 08 · EN VIVO": 'data-editorial-number="8"',
            "CAPÍTULO 09 · RECLUTAMIENTO": 'data-editorial-number="9"',
        }
        for label, number in expected.items():
            self.assertIn(label, self.html)
            position = self.html.index(label)
            opening = self.html.rfind("<section", 0, position)
            self.assertGreaterEqual(opening, 0)
            self.assertIn(number, self.html[opening:position])


class CommercialPortfolioContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = (ROOT / "index.html").read_text(encoding="utf-8")
    def test_roster_has_thematic_audience_fit_for_all_eight_profiles(self):
        import json
        roster = json.loads((ROOT / "data/roster.json").read_text(encoding="utf-8"))
        self.assertEqual(len(roster["heroes"]), 8)
        for hero in roster["heroes"]:
            self.assertTrue(hero["mediaProfile"]["audience_fit"].startswith("Afinidad temática"))
        self.assertIn("No implica, por sí sola", self.html)

    def test_barfender_case_has_participants_objective_content_results_and_learning(self):
        for term in ("PARTICIPANTES", "OBJETIVO DE LA EXPERIENCIA", "CONTENIDO REGISTRADO", "RESULTADO DOCUMENTABLE", "APRENDIZAJE"):
            self.assertIn(term, self.html)
        self.assertIn("EXPERIENCIA 001 · 4 CREADORES · 4 CANALES", self.html)
        self.assertNotIn("CAMPAÑA 001 · 4 CREADORES · 4 CANALES", self.html)

    def test_three_modular_formats_and_community_growth_are_present(self):
        for term in ("FORMATO 01 · INDIVIDUAL", "FORMATO 02 · COOPERATIVO", "FORMATO 03 · MULTIPLATAFORMA", "NO SUMAMOS NOMBRES. CONSTRUIMOS VÍNCULOS."):
            self.assertIn(term, self.html)

if __name__ == "__main__":
    unittest.main()
