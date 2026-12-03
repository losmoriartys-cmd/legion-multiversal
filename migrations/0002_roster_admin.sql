-- Extiende el modelo integral existente para administrar perfiles editoriales desde D1.
-- Requiere migrations/0001_roster_platform.sql aplicada previamente.

ALTER TABLE creators ADD COLUMN roster_section TEXT NOT NULL DEFAULT 'main'
  CHECK (roster_section IN ('main', 'collaborator'));
ALTER TABLE creators ADD COLUMN profile_json TEXT NOT NULL DEFAULT '{}';
ALTER TABLE creators ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_creators_public_roster
  ON creators(roster_section, public_status, sort_order, display_name);
