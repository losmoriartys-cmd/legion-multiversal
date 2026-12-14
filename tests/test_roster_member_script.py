import copy
import importlib.util
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("roster_member", ROOT / "scripts" / "roster_member.py")
roster_member = importlib.util.module_from_spec(spec)
spec.loader.exec_module(roster_member)


class RosterMemberScriptTests(unittest.TestCase):
    def setUp(self):
        self.roster = json.loads((ROOT / "data/roster.json").read_text(encoding="utf-8"))

    def test_roster_file_round_trips_byte_for_byte(self):
        raw = (ROOT / "data/roster.json").read_text(encoding="utf-8")
        self.assertEqual(json.dumps(self.roster, ensure_ascii=False, indent=2) + "\n", raw)

    def test_archive_marks_the_member_and_never_removes_anyone(self):
        before = len(self.roster["heroes"])
        roster_member.archive_member(self.roster, "dave-nexus", "2027-03-01", "pausa por inactividad")
        hero = roster_member.find_hero(self.roster, "dave-nexus")
        self.assertEqual((hero["public_status"], hero["archived_at"]), ("archived", "2027-03-01"))
        self.assertEqual(hero["archived_note"], "pausa por inactividad")
        self.assertEqual(len(self.roster["heroes"]), before)

    def test_restore_returns_the_member_to_active(self):
        roster_member.archive_member(self.roster, "dave-nexus", "2027-03-01", "x")
        roster_member.restore_member(self.roster, "dave-nexus")
        hero = roster_member.find_hero(self.roster, "dave-nexus")
        self.assertEqual(hero["public_status"], "active")
        self.assertNotIn("archived_at", hero)
        self.assertNotIn("archived_note", hero)

    def test_invalid_requests_are_rejected(self):
        with self.assertRaises(roster_member.RosterError):
            roster_member.archive_member(self.roster, "no-existe", "2027-03-01")
        with self.assertRaises(roster_member.RosterError):
            roster_member.archive_member(self.roster, "dave-nexus", "01/03/2027")
        with self.assertRaises(roster_member.RosterError):
            roster_member.archive_member(self.roster, "dave-nexus", "2027-13-45")
        with self.assertRaises(roster_member.RosterError):
            roster_member.restore_member(self.roster, "dave-nexus")
        roster_member.archive_member(self.roster, "dave-nexus", "2027-03-01")
        with self.assertRaises(roster_member.RosterError):
            roster_member.archive_member(self.roster, "dave-nexus", "2027-03-02")

    def test_the_last_active_member_cannot_be_archived(self):
        roster = copy.deepcopy(self.roster)
        ids = [hero["id"] for hero in roster["heroes"]]
        for member_id in ids[:-1]:
            roster_member.archive_member(roster, member_id, "2027-03-01")
        with self.assertRaises(roster_member.RosterError):
            roster_member.archive_member(roster, ids[-1], "2027-03-01")

    def test_archived_roster_still_passes_the_data_contracts(self):
        import sys
        sys.path.insert(0, str(ROOT / "scripts"))
        import validate_data_contracts as contracts
        documents = {path: contracts.read_json(path) for path in contracts.DATA_FILES}
        roster_member.archive_member(documents["data/roster.json"], "dave-nexus", "2027-03-01")
        self.assertEqual(contracts.validate_documents(documents), [])

    def test_draft_and_activate_round_trip(self):
        roster = copy.deepcopy(self.roster)
        target = roster["heroes"][0]["id"]
        roster_member.draft_member(roster, target)
        self.assertEqual(roster["heroes"][0]["public_status"], "draft")
        with self.assertRaises(roster_member.RosterError):
            roster_member.draft_member(roster, target)
        with self.assertRaises(roster_member.RosterError):
            roster_member.archive_member(roster, target, "2027-03-01")
        roster_member.activate_member(roster, target)
        self.assertEqual(roster["heroes"][0]["public_status"], "active")
        with self.assertRaises(roster_member.RosterError):
            roster_member.activate_member(roster, target)

    def _documents_with_draft(self):
        """Alta completa en los archivos manuales, sin datos del colector todavía."""
        import sys
        sys.path.insert(0, str(ROOT / "scripts"))
        import validate_data_contracts as contracts
        documents = {path: contracts.read_json(path) for path in contracts.DATA_FILES}
        roster = documents["data/roster.json"]
        new = copy.deepcopy(next(h for h in roster["heroes"] if h["id"] == "dave-nexus"))
        new.update(id="alta-prueba", slug="alta-prueba", name="ALTA PRUEBA", display_name="ALTA PRUEBA",
                   codename="EL PROBADOR", public_status="draft", twitch="https://twitch.tv/alta_prueba")
        for key in ("archived_at", "archived_note"):
            new.pop(key, None)
        for account in new["accounts"]:
            account.update(handle="alta_prueba", login="alta_prueba", url="https://twitch.tv/alta_prueba")
        roster["heroes"].append(new)
        registry = copy.deepcopy(roster["name_registry"]["dave-nexus"])
        registry.update(display_name="ALTA PRUEBA", username="alta_prueba", character_alias="EL PROBADOR",
                        variants=["ALTA PRUEBA"])
        roster["name_registry"]["alta-prueba"] = registry
        documents["data/creator-colors.json"]["creators"]["alta-prueba"] = {"color": "#ff00aa", "name": "Magenta"}
        records = documents["data/creator-records.json"]["channels"]
        records["alta-prueba"] = copy.deepcopy(records["dave-nexus"])
        return contracts, documents, new

    def test_draft_member_passes_the_contracts_without_collector_data(self):
        contracts, documents, new = self._documents_with_draft()
        self.assertEqual(contracts.validate_documents(documents), [])

    def test_activating_without_collector_data_is_still_rejected(self):
        contracts, documents, new = self._documents_with_draft()
        new["public_status"] = "active"
        errors = contracts.validate_documents(documents)
        self.assertTrue(any(e.startswith("clips-data.json") for e in errors), errors)
        self.assertTrue(any(e.startswith("creator-metrics.json") for e in errors), errors)

    def test_draft_still_requires_the_manual_files(self):
        contracts, documents, new = self._documents_with_draft()
        del documents["data/creator-colors.json"]["creators"]["alta-prueba"]
        errors = contracts.validate_documents(documents)
        self.assertTrue(any("creator-colors" in e for e in errors), errors)

    def test_tolerant_validation_accepts_either_complete_state_but_not_a_partial_one(self):
        import sys
        sys.path.insert(0, str(ROOT / "scripts"))
        import validate_data_contracts as contracts
        roster = {"heroes": [{"id": "a"}, {"id": "b", "public_status": "draft"}]}

        def validator(data, current_roster):
            ids = {h["id"] for h in current_roster["heroes"]}
            return [] if set(data) == ids else ["no coincide"]

        run = lambda data: contracts._validate_tolerating_drafts(validator, data, roster, data_first=True)
        self.assertEqual(run({"a": 1}), [])
        self.assertEqual(run({"a": 1, "b": 2}), [])
        self.assertEqual(run({"b": 2}), ["no coincide"])


if __name__ == "__main__":
    unittest.main()
