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


if __name__ == "__main__":
    unittest.main()
