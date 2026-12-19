"""El archivo _headers de Cloudflare Pages debe ser válido y no tocar los datos vivos."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def parse(text):
    rules, current = {}, None
    for raw in text.splitlines():
        if not raw.strip() or raw.lstrip().startswith("#"):
            continue
        if not raw.startswith((" ", "\t")):
            current = raw.strip()
            rules[current] = {}
        else:
            name, _, value = raw.strip().partition(":")
            rules[current][name.strip().lower()] = value.strip()
    return rules


class CloudflareHeadersTest(unittest.TestCase):
    def setUp(self):
        self.rules = parse((ROOT / "_headers").read_text(encoding="utf-8"))

    def test_security_headers_for_all_paths(self):
        h = self.rules["/*"]
        for name in ("x-content-type-options", "referrer-policy", "x-frame-options",
                     "permissions-policy", "strict-transport-security",
                     "cross-origin-opener-policy"):
            self.assertIn(name, h)
        self.assertEqual(h["x-content-type-options"], "nosniff")
        self.assertIn("frame-ancestors", h["content-security-policy"])

    def test_no_headers_that_break_embeds_or_popups(self):
        h = self.rules["/*"]
        self.assertNotIn("cross-origin-embedder-policy", h)
        self.assertNotEqual(h["cross-origin-opener-policy"], "same-origin")
        self.assertNotIn("default-src", h["content-security-policy"])

    def test_live_data_is_never_cached_by_rule(self):
        for pattern, h in self.rules.items():
            if "cache-control" in h:
                self.assertRegex(pattern, r"\.(webp|jpg|png)$|^/assets/|^/fonts/")
                self.assertNotRegex(pattern, r"json|\.js|\.css|\.html")
                self.assertTrue(re.search(r"max-age=\d+", h["cache-control"]))

    def test_fonts_are_immutable_but_code_is_never_long_cached(self):
        fonts = self.rules["/fonts/*"]["cache-control"]
        self.assertIn("immutable", fonts)
        self.assertIn("max-age=31536000", fonts)
        # JS y CSS llevan ?v= manual: sin versión automática, una caché larga dejaría
        # a los visitantes con scripts viejos y HTML nuevo.
        for pattern in self.rules:
            self.assertNotRegex(pattern, r"\*\.(js|css|html|json)$")


if __name__ == "__main__":
    unittest.main()
