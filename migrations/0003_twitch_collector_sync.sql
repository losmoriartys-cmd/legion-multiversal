-- Collector Twitch D1 sync; requires migrations 0001 and 0002.
CREATE TABLE IF NOT EXISTS twitch_channel_snapshots (
  account_id TEXT NOT NULL REFERENCES creator_accounts(account_id) ON DELETE CASCADE,
  creator_id TEXT NOT NULL REFERENCES creators(creator_id) ON DELETE CASCADE,
  login TEXT NOT NULL,
  sampled_at_ms INTEGER NOT NULL,
  snapshot_json TEXT NOT NULL CHECK (json_valid(snapshot_json)),
  collector_run_id TEXT NOT NULL REFERENCES collector_runs(collector_run_id),
  created_at_ms INTEGER NOT NULL,
  PRIMARY KEY (account_id, sampled_at_ms)
);
CREATE INDEX IF NOT EXISTS idx_twitch_channel_snapshots_creator_time
  ON twitch_channel_snapshots(creator_id, sampled_at_ms DESC);
CREATE INDEX IF NOT EXISTS idx_twitch_channel_snapshots_login_time
  ON twitch_channel_snapshots(login, sampled_at_ms DESC);

CREATE TABLE IF NOT EXISTS twitch_channel_states (
  account_id TEXT PRIMARY KEY REFERENCES creator_accounts(account_id) ON DELETE CASCADE,
  creator_id TEXT NOT NULL REFERENCES creators(creator_id) ON DELETE CASCADE,
  login TEXT NOT NULL,
  captured_at_ms INTEGER NOT NULL,
  state_json TEXT NOT NULL CHECK (json_valid(state_json)),
  collector_run_id TEXT NOT NULL REFERENCES collector_runs(collector_run_id)
);
CREATE INDEX IF NOT EXISTS idx_twitch_channel_states_creator
  ON twitch_channel_states(creator_id, captured_at_ms DESC);
