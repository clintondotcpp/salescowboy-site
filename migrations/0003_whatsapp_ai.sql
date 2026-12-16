-- WhatsApp AI Sales & Follow-Up Engine tables for Sales Cowboy Marketing Solutions
CREATE TABLE IF NOT EXISTS whatsapp_leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  phone TEXT UNIQUE NOT NULL,
  name TEXT DEFAULT '',
  business_name TEXT DEFAULT '',
  service_interest TEXT DEFAULT '',
  budget_range TEXT DEFAULT '',
  stage TEXT DEFAULT 'new',
  ai_enabled INTEGER DEFAULT 1,
  followup_count INTEGER DEFAULT 0,
  last_inbound_at TEXT,
  last_outbound_at TEXT,
  next_followup_at TEXT,
  notes TEXT DEFAULT '',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS whatsapp_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER NOT NULL,
  wa_message_id TEXT UNIQUE,
  direction TEXT NOT NULL,
  sender TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES whatsapp_leads(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_wa_leads_next_followup ON whatsapp_leads(next_followup_at);
CREATE INDEX IF NOT EXISTS idx_wa_leads_stage ON whatsapp_leads(stage);
CREATE INDEX IF NOT EXISTS idx_wa_messages_lead_id ON whatsapp_messages(lead_id);

