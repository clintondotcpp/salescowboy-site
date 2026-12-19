-- Ebook Online Shop & Paystack Checkout tables for Sales Cowboy Marketing Solutions
CREATE TABLE IF NOT EXISTS ebooks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT DEFAULT '',
  description TEXT NOT NULL,
  price_ngn INTEGER NOT NULL,
  original_price_ngn INTEGER DEFAULT 0,
  cover_url TEXT DEFAULT '',
  file_r2_key TEXT DEFAULT '',
  file_name TEXT DEFAULT '',
  category TEXT DEFAULT 'Digital Growth',
  pages_count INTEGER DEFAULT 0,
  featured INTEGER DEFAULT 0,
  status TEXT DEFAULT 'published',
  downloads_count INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ebook_orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reference TEXT UNIQUE NOT NULL,
  ebook_id INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT DEFAULT '',
  amount_ngn INTEGER NOT NULL,
  status TEXT DEFAULT 'pending',
  download_token TEXT UNIQUE,
  download_count INTEGER DEFAULT 0,
  max_downloads INTEGER DEFAULT 5,
  paid_at TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ebook_id) REFERENCES ebooks(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_ebooks_slug ON ebooks(slug);
CREATE INDEX IF NOT EXISTS idx_ebooks_status ON ebooks(status);
CREATE INDEX IF NOT EXISTS idx_ebook_orders_ref ON ebook_orders(reference);
CREATE INDEX IF NOT EXISTS idx_ebook_orders_token ON ebook_orders(download_token);

-- Seed 3 starter Sales Cowboy ebooks (editable/replaceable anytime in /dashboard -> Ebook Shop)
INSERT OR IGNORE INTO ebooks (slug, title, subtitle, description, price_ngn, original_price_ngn, category, pages_count, featured, status)
VALUES
(
  'whatsapp-ai-sales-playbook-nigeria',
  'The WhatsApp AI Sales & Follow-Up Playbook',
  'How Nigerian Businesses Close Leads 24/7 Without Hiring Extra Staff',
  'Step-by-step blueprint for turning Meta ads and website traffic into instant WhatsApp conversations, automated 3-second AI replies, Paystack payment links, and compliant 0-60 day follow-up sequences.',
  7500,
  15000,
  'AI & Automation',
  64,
  1,
  'published'
),
(
  'nigerian-local-seo-google-maps-blueprint',
  'Dominate Google Maps & Local SEO in Nigeria',
  'Rank #1 in Lagos, Abuja, Port Harcourt & Owerri Without Burning Ad Spend',
  'The exact Google Business Profile optimization checklist, high-intent Nigerian keyword map, and weekly publishing system we use to generate inbound organic leads for Nigerian SMEs.',
  5000,
  10000,
  'SEO & Organic Growth',
  48,
  0,
  'published'
),
(
  'direct-booking-playbook-hotels-shortlets',
  'Zero-Commission Direct Bookings for Hotels & Shortlets',
  'Stop Losing 20% to OTAs and Fill Mid-Week Rooms Automatically',
  'A practical operational guide for Nigerian hoteliers and shortlet hosts covering direct booking funnels, Paystack checkout setup, Google Hotel search visibility, and automated WhatsApp guest concierges.',
  10000,
  20000,
  'Hospitality & Real Estate',
  72,
  0,
  'published'
);

