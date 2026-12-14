import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# Quien sale del proyecto se archiva (public_status: "archived"), no se borra.
# Estos archivos arman listas o conteos "actuales" del roster y deben respetarlo.
CURRENT_ROSTER_CONSUMERS = ["app.js", "home-editorial.js", "brand-media-kit.js", "chapters-refresh.js", "marcas/media-kit.js"]
# El registro de colaboraciones conserva a todos para no perder el historial.
HISTORY_CONSUMERS = ["games-registry.js"]


class RosterArchiveContractTests(unittest.TestCase):
    def test_schema_defines_archive_fields_and_requires_a_date(self):
        schema = json.loads((ROOT / "schemas/roster-data.schema.json").read_text(encoding="utf-8"))
        hero = schema["properties"]["heroes"]["items"]
        self.assertEqual(hero["properties"]["public_status"]["enum"], ["active", "archived", "draft"])
        self.assertIn("archived_at", hero["properties"])
        self.assertIn("archived_at", json.dumps(hero["allOf"]))

    def test_current_roster_views_skip_archived_members(self):
        for name in CURRENT_ROSTER_CONSUMERS:
            text = (ROOT / name).read_text(encoding="utf-8")
            self.assertIn("archived", text, f"{name} debe excluir a los integrantes archivados")

    def test_collaboration_history_keeps_every_member(self):
        for name in HISTORY_CONSUMERS:
            text = (ROOT / name).read_text(encoding="utf-8")
            self.assertNotIn("public_status", text, f"{name} guarda el historial de todos: no debe filtrar archivados")

    def test_nobody_is_archived_without_a_date(self):
        roster = json.loads((ROOT / "data/roster.json").read_text(encoding="utf-8"))
        for hero in roster["heroes"]:
            if hero.get("public_status") == "archived":
                self.assertTrue(hero.get("archived_at"), hero["id"])


if __name__ == "__main__":
    unittest.main()
