import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]


class PublicSubpagesContractTests(unittest.TestCase):
    def test_brand_page_is_lightweight_with_four_sourced_indicators(self):
        html = (ROOT / "marcas" / "index.html").read_text(encoding="utf-8")
        self.assertEqual(html.count("<h1"), 1)
        self.assertEqual(html.count('class="brand-metric"'), 4)
        self.assertEqual(html.count('class="brand-metric-source"'), 4)
        self.assertIn("data/roster.json", html)
        self.assertIn("17/11/2026", html)
        self.assertIn("data/games.json", html)
        self.assertIn("26/11/2026", html)
        self.assertIn("../#chapter-3", html)
        self.assertIn("../assets/banner-legion.jpg", html)
        self.assertNotIn("window.print()", html)
        self.assertNotIn("7 + 1", html)
        self.assertNotIn("<table", html)
        self.assertNotIn("mk-roster", html)
        self.assertNotIn("<script", html)
    def test_resources_and_methodology_are_separate_pages(self):
        resources = (ROOT / "recursos" / "index.html").read_text(encoding="utf-8")
        methodology = (ROOT / "metodologia" / "index.html").read_text(encoding="utf-8")
        self.assertIn("KEYMAILER", resources)
        self.assertIn("LURKIT", resources)
        self.assertIn("Twitch Helix API", methodology)
        self.assertIn("No sumar", methodology)

    def test_root_metadata_and_footer_use_selected_public_domain(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('rel="canonical" href="https://legion-multiversal.pages.dev/"', html)
        self.assertIn('property="og:url" content="https://legion-multiversal.pages.dev/"', html)
        self.assertIn('href="./metodologia/"', html)
        self.assertNotIn('href="./recursos/"', html)
        self.assertIn('name="robots" content="noindex,nofollow"', (ROOT / "recursos" / "index.html").read_text(encoding="utf-8"))

    def test_brand_update_date_comes_from_latest_public_data_capture(self):
        html = (ROOT / "marcas" / "index.html").read_text(encoding="utf-8")
        script = (ROOT / "brand-media-kit.js").read_text(encoding="utf-8")
        self.assertIn('id="brand-updated-at"', html)
        self.assertNotIn("Actualizada 16/11/2026", html)
        self.assertIn("creatorData.generated_at", script)
        self.assertIn("platformData.updated_at", script)
        self.assertIn("activityData.updated_at", script)
        self.assertIn("Math.max(...updateTimes)", script)
