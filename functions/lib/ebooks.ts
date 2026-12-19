// Shared Ebook Shop helpers (D1 schema guard, Admin auth, Paystack verification)

export interface EbookEnv {
  DB: D1Database;
  BUCKET: R2Bucket;
  PAYSTACK_SECRET_KEY?: string;
  PAYSTACK_PUBLIC_KEY?: string;
}

export interface EbookRow {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price_ngn: number;
  original_price_ngn: number;
  cover_url: string;
  file_r2_key: string;
  file_name: string;
  category: string;
  pages_count: number;
  featured: number;
  status: string;
  downloads_count: number;
  highlights?: string;
  who_is_it_for?: string;
  created_at: string;
  updated_at: string;
}

export const EBOOK_CORS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function ensureEbookTables(db: D1Database) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS ebooks (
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
      )`
    )
    .run();

  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS ebook_orders (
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
      )`
    )
    .run();
}

export async function verifyAdminSession(request: Request, db: D1Database): Promise<boolean> {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const token = authHeader.substring(7);
  const row = await db
    .prepare("SELECT user_id FROM sessions WHERE token = ? AND expires_at > ?")
    .bind(token, new Date().toISOString())
    .first();
  return Boolean(row);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

