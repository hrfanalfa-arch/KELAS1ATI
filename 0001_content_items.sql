CREATE TABLE IF NOT EXISTS content_items (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('gallery','videos','announcements','students','schedules','materials')),
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_by TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS content_items_type_idx ON content_items(type);
CREATE INDEX IF NOT EXISTS content_items_published_idx ON content_items(type, is_published, updated_at DESC);
CREATE TABLE IF NOT EXISTS admin_activity (
  id BIGSERIAL PRIMARY KEY,
  actor_email TEXT NOT NULL,
  action TEXT NOT NULL,
  content_type TEXT,
  content_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
