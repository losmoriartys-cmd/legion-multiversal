import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class MarcasCountsSyncTests(unittest.TestCase):
    def test_brand_page_counts_match_games_registry(self):
        result = subprocess.run(
            [sys.executable, "scripts/sync_marcas_counts.py", "--check"],
            cwd=ROOT, capture_output=True, text=True, check=False,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
