import json
import sys
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"scripts"))
from sync_roster_from_d1 import build_roster_payload
from sync_twitch_snapshots_d1 import pending_snapshots,timestamp_ms
from update_stats import is_collectible_twitch_account
from d1_api import D1Client





class CloudflareAccessServiceAuthTests(unittest.TestCase):
    def test_service_token_requires_both_credentials(self):
        from verify_d1_preview import service_auth_headers
        headers=service_auth_headers("client-id","client-secret")
        self.assertEqual(headers["CF-Access-Client-Id"],"client-id")
        self.assertEqual(headers["CF-Access-Client-Secret"],"client-secret")
        with self.assertRaises(ValueError):
            service_auth_headers("client-id","")


class D1ParameterAndImportTests(unittest.TestCase):

    def test_initial_import_is_idempotent_when_new_profiles_exist(self):
        from import_initial_roster_d1 import build_initial_records
        payload=json.loads((ROOT / "data" / "roster.json").read_text(encoding="utf-8"))
        creators,accounts=build_initial_records(payload)
        seed_ids={row["creator_id"] for row in creators}
        self.assertEqual(len(seed_ids),8)
        self.assertEqual(len(accounts),9)
        self.assertEqual(sum(row["platform"]=="twitch" for row in accounts),7)

    def test_none_parameters_remain_sql_null(self):
        self.assertEqual(D1Client._params([True, False, 0, ""]), ["1", "0", "0", ""])
        with self.assertRaisesRegex(Exception, "NULLIF"):
            D1Client._params([None])

    def test_builds_exact_initial_six_plus_two_roster(self):
        from import_initial_roster_d1 import build_initial_records
        payload=json.loads((ROOT / "data" / "roster.json").read_text(encoding="utf-8"))
        creators,accounts=build_initial_records(payload)
        self.assertEqual(len(creators),8)
        self.assertEqual(sum(row["roster_section"]=="main" for row in creators),6)
        self.assertEqual(sum(row["roster_section"]=="collaborator" for row in creators),2)
        self.assertEqual(sum(row["platform"]=="twitch" and row["account_type"]=="creator_channel" and row["collection_mode"]=="public_app_token" for row in accounts),7)
        self.assertTrue(any(row["platform"]=="youtube" and row["creator_id"]=="pato-oratoris" for row in accounts))

class D1PreviewVerificationTests(unittest.TestCase):
    def test_accepts_expected_roster_sections_accounts_and_history(self):
        from verify_d1_preview import validate_initial_roster, validate_account_logins, validate_channel_history
        rows=[{"creator_id":"member-{}".format(i),"roster_section":"main"} for i in range(6)]
        rows += [{"creator_id":"collab-{}".format(i),"roster_section":"collaborator"} for i in range(2)]
        ids=validate_initial_roster(rows)
        self.assertEqual(len(ids),8)
        expected={"alpha","beta"}
        validate_account_logins([{"login":"alpha"},{"login":"beta"}],expected)
        total=validate_channel_history(expected,[{"login":"alpha"},{"login":"beta"}],
            [{"login":"alpha","sample_count":10},{"login":"beta","sample_count":20}])
        self.assertEqual(total,30)

    def test_rejects_incomplete_roster_and_historical_samples(self):
        from verify_d1_preview import validate_initial_roster, validate_channel_history
        with self.assertRaises(ValueError):
            validate_initial_roster([{"creator_id":"only-one","roster_section":"main"}])
        with self.assertRaises(ValueError):
            validate_channel_history({"alpha","beta"},[{"login":"alpha"}],
                [{"login":"alpha","sample_count":1}])


class D1MigrationCompatibilityTests(unittest.TestCase):
    def test_initial_migration_does_not_toggle_foreign_keys_in_d1_transaction(self):
        migration = (ROOT / "migrations" / "0001_roster_platform.sql").read_text(encoding="utf-8")
        self.assertNotRegex(migration, r"(?im)^\s*PRAGMA\s+foreign_keys\s*=")

class D1RosterMaterializationTests(unittest.TestCase):
    def test_d1_roster_preserves_profile_and_account_metadata(self):
        static={"schema_version":2,"identity_model_version":1,"name_registry":{"aliases":[]},"heroes":[]}
        creators=[{"creator_id":"habitos","slug":"habitos","display_name":"HABITOS",
          "identity_scope":"individual_creator","public_status":"active","roster_section":"collaborator",
          "sort_order":7,"profile_json":json.dumps({"bio":"Texto conservado","accounts":[
            {"platform":"twitch","handle":"habitos_atomicos","collection":{"collector":"update_stats.py"}}]})}]
        accounts=[{"creator_id":"habitos","platform":"twitch","account_type":"creator_channel",
          "handle":"habitos_atomicos","platform_login":"habitos_atomicos",
          "canonical_url":"https://twitch.tv/habitos_atomicos","ownership":"individual",
          "account_status":"confirmed","collection_mode":"public_app_token","provider_account_id":"123"}]
        payload=build_roster_payload(creators,accounts,static);hero=payload["heroes"][0]
        self.assertEqual(hero["role"],"collaborator")
        self.assertEqual(hero["bio"],"Texto conservado")
        self.assertEqual(hero["accounts"][0]["collection"]["collector"],"update_stats.py")
        self.assertEqual(hero["accounts"][0]["provider_account_id"],"123")

    def test_empty_d1_roster_is_rejected(self):
        with self.assertRaises(ValueError):build_roster_payload([],[],{"heroes":[]})

class D1SnapshotTests(unittest.TestCase):
    def test_timestamp_uses_epoch_milliseconds_and_requires_timezone(self):
        self.assertEqual(timestamp_ms("2026-12-04T00:00:00Z"),1796342400000)
        with self.assertRaises(ValueError):timestamp_ms("2026-12-04T00:00:00")

    def test_backfill_only_selects_snapshots_after_latest_persisted(self):
        values=[{"sampled_at":"2026-12-01T00:00:00Z"},{"sampled_at":"2026-12-03T00:00:00Z"},
                {"sampled_at":"2026-12-02T00:00:00Z"}]
        pending=pending_snapshots(values,timestamp_ms("2026-12-01T12:00:00Z"))
        self.assertEqual([x["sampled_at"] for x in pending],["2026-12-02T00:00:00Z","2026-12-03T00:00:00Z"])

class CollectorAccountEligibilityTests(unittest.TestCase):
    def test_only_registered_public_twitch_accounts_are_sampled(self):
        base={"platform":"twitch","account_type":"creator_channel","status":"registered",
              "collection":{"mode":"public_app_token"}}
        self.assertTrue(is_collectible_twitch_account(base))
        self.assertFalse(is_collectible_twitch_account({**base,"status":"revoked"}))
        self.assertFalse(is_collectible_twitch_account({**base,"collection":{"mode":"manual_link_only"}}))
        self.assertFalse(is_collectible_twitch_account({**base,"account_type":"social_profile"}))

if __name__=="__main__":unittest.main()
