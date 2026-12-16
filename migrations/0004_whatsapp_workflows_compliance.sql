-- Compliance, Opt-In/Opt-Out, AI Snooze, Cloudflare Workflow tracking & Daily Tier Cap tables
ALTER TABLE whatsapp_leads ADD COLUMN opted_in INTEGER DEFAULT 1;
ALTER TABLE whatsapp_leads ADD COLUMN opt_in_source TEXT DEFAULT 'whatsapp_inbound';
ALTER TABLE whatsapp_leads ADD COLUMN opted_out INTEGER DEFAULT 0;
ALTER TABLE whatsapp_leads ADD COLUMN opted_out_at TEXT;
ALTER TABLE whatsapp_leads ADD COLUMN snooze_until TEXT;
ALTER TABLE whatsapp_leads ADD COLUMN workflow_instance_id TEXT DEFAULT '';

CREATE TABLE IF NOT EXISTS whatsapp_broadcast_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date_utc TEXT NOT NULL,
  lead_id INTEGER,
  phone TEXT NOT NULL,
  template_name TEXT NOT NULL,
  kind TEXT DEFAULT 'broadcast',
  status TEXT DEFAULT 'sent',
  wa_message_id TEXT,
  error_code TEXT DEFAULT '',
  error_message TEXT DEFAULT '',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS whatsapp_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO whatsapp_settings (key, value) VALUES ('daily_tier_cap', '220');
INSERT OR IGNORE INTO whatsapp_settings (key, value) VALUES ('default_followup_template', 'salescowboy_followup_nudge');
INSERT OR IGNORE INTO whatsapp_settings (key, value) VALUES ('template_pacing_alert', '');

CREATE INDEX IF NOT EXISTS idx_wa_leads_optin ON whatsapp_leads(opted_in, opted_out);
CREATE INDEX IF NOT EXISTS idx_wa_broadcast_date ON whatsapp_broadcast_logs(date_utc);
