-- Cloudflare D1 (SQLite) schema cho hệ thống quản trị SmartTool
-- Cách chạy trên Cloudflare:
--   wrangler d1 create smarttool-db
--   wrangler d1 execute smarttool-db --file=./db/schema.sql --remote

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_type TEXT NOT NULL,          -- page_view | click_zalo | open_qr | estimate_copy | open_demo | open_chat | chat_message | form_submit
  path TEXT DEFAULT '/',
  label TEXT DEFAULT '',
  referrer TEXT DEFAULT '',
  device TEXT DEFAULT 'desktop',     -- desktop | mobile
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_events_type_date ON events(event_type, created_at);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT DEFAULT '',
  service TEXT NOT NULL,
  source TEXT DEFAULT 'Zalo',        -- Zalo | Facebook | Website | Bot Chat | Khác
  status TEXT NOT NULL DEFAULT 'new',-- new | quoted | deposited | in_progress | completed | cancelled
  total_amount INTEGER NOT NULL DEFAULT 0,
  paid_amount INTEGER NOT NULL DEFAULT 0,
  due_date TEXT DEFAULT '',
  note TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_orders_status_date ON orders(status, created_at);

CREATE TABLE IF NOT EXISTS chat_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT DEFAULT '',
  user_message TEXT NOT NULL,
  bot_reply TEXT NOT NULL,
  mode TEXT DEFAULT 'rule',          -- rule | ai
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
