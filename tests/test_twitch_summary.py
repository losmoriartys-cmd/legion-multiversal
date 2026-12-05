import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_twitch_summary


class TwitchSummaryTests(unittest.TestCase):
    def setUp(self):
        self.source = {
            "schema_version": 2,
            "source": "Twitch Helix API",
            "window_days": 30,
            "history_days": 180,
            "sampling_interval_minutes": 55,
            "active_channels": ["demo"],
            "updated_at": "2026-11-28T12:00:00Z",
            "collection": {
                "expected_channels": 1,
                "resolved_channels": 1,
                "status_complete": True,
                "coverage_complete": True,
                "sampled_channels": ["demo"],
                "skipped_channels": [],
            },
            "channels": {
                "demo": {
                    "login": "demo",
                    "display_name": "Demo Channel",
                    "profile_image_url": "https://example.com/avatar.webp",
                    "twitch_url": "https://twitch.tv/demo",
                    "followers_total": 123,
                    "followers_captured_at": "2026-11-28T12:00:00Z",
                    "followers_status": "fresh",
                    "live": True,
                    "current_viewers": 9,
                    "current_game": "Test Game",
                    "current_title": "Test title",
                    "stream_started_at": "2026-11-28T11:00:00Z",
                    "last_status_at": "2026-11-28T12:00:00Z",
                    "updated_at": "2026-11-28T12:00:00Z",
                    "schedule": {"status": "published", "captured_at": "2026-11-28T12:00:00Z", "segments": [{"title": "next"}]},
                    "window": {"samples_total": 527},
                    "followers_history": [{"date": "2026-11-28", "followers_total": 123}],
                    "snapshots": [{"sampled_at": "2026-11-28T11:00:00Z", "viewer_count": 9}],
                }
            },
        }

    def test_summary_contains_active_channels_and_omits_history(self):
        summary = build_twitch_summary.build(self.source)
        build_twitch_summary.validate(summary)
        channel = summary["channels"]["demo"]
        self.assertEqual(summary["active_channels"], ["demo"])
        self.assertEqual(channel["current_viewers"], 9)
        self.assertEqual(channel["followers_total"], 123)
        self.assertNotIn("snapshots", channel)
        self.assertNotIn("followers_history", channel)
        self.assertEqual(channel["window"], {"samples_total": 527})

    def test_summary_rejects_missing_active_channel(self):
        summary = build_twitch_summary.build(self.source)
        summary["channels"].pop("demo")
        with self.assertRaises(ValueError):
            build_twitch_summary.validate(summary)

    def test_schedule_is_capped_at_three_segments(self):
        self.source["channels"]["demo"]["schedule"]["segments"] = [{"title": str(i)} for i in range(5)]
        summary = build_twitch_summary.build(self.source)
        self.assertEqual(len(summary["channels"]["demo"]["schedule"]["segments"]), 3)


if __name__ == "__main__":
    unittest.main()
