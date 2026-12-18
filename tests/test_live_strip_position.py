import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class LiveStripPositionTest(unittest.TestCase):
    """La franja de transmisiones se ve antes del hero (order:-1). Si en el HTML viene después,
    el navegador pinta el hero primero y lo empuja cuando llega la franja (cambio de diseño)."""

    def test_strip_is_before_hero_in_html(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        home = html.split('<section id="chapter-0"', 1)[1]
        self.assertLess(home.index('class="home-live-strip"'), home.index('class="executive-hero"'))

    def test_scripts_do_not_move_it_after_load(self):
        streaming = (ROOT / "streaming-ui.js").read_text(encoding="utf-8")
        self.assertIn('classList.contains("executive-hero")', streaming)
        editorial = (ROOT / "home-editorial.js").read_text(encoding="utf-8")
        self.assertIn('$(".executive-credential-strip", home) || $(".home-live-strip", home)', editorial)


if __name__ == "__main__":
    unittest.main()
