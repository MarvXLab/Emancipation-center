import { neon } from '@neondatabase/serverless'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set')
}

export const sql = neon(process.env.DATABASE_URL)

// Create orders table on startup if it doesn't exist
export async function initDb() {
  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id            TEXT PRIMARY KEY,
      user_id       TEXT NOT NULL,
      user_email    TEXT NOT NULL,
      items         JSONB NOT NULL,
      form          JSONB NOT NULL,
      subtotal      INTEGER NOT NULL,
      shipping      INTEGER NOT NULL,
      total         INTEGER NOT NULL,
      status        TEXT NOT NULL DEFAULT 'in_transit',
      paystack_ref  TEXT,
      created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql`ALTER TABLE orders ADD COLUMN IF NOT EXISTS paystack_ref TEXT`
  await sql`
    CREATE TABLE IF NOT EXISTS ratings (
      id         SERIAL PRIMARY KEY,
      book_id    INTEGER NOT NULL,
      user_id    TEXT NOT NULL,
      stars      INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
      review     TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (book_id, user_id)
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS live_config (
      id                 INTEGER PRIMARY KEY DEFAULT 1,
      is_live            BOOLEAN NOT NULL DEFAULT FALSE,
      platform           TEXT NOT NULL DEFAULT 'youtube',
      stream_url         TEXT NOT NULL DEFAULT '',
      title              TEXT NOT NULL DEFAULT 'Sunday Service',
      last_stream_url    TEXT NOT NULL DEFAULT '',
      last_stream_title  TEXT NOT NULL DEFAULT '',
      updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      CHECK (id = 1)
    )
  `
  await sql`
    INSERT INTO live_config (id) VALUES (1)
    ON CONFLICT (id) DO NOTHING
  `
  await sql`ALTER TABLE live_config ADD COLUMN IF NOT EXISTS last_stream_url TEXT NOT NULL DEFAULT ''`
  await sql`ALTER TABLE live_config ADD COLUMN IF NOT EXISTS last_stream_title TEXT NOT NULL DEFAULT ''`
  await sql`
    CREATE TABLE IF NOT EXISTS events (
      id          SERIAL PRIMARY KEY,
      title       TEXT NOT NULL,
      date        DATE NOT NULL,
      time        TEXT NOT NULL,
      location    TEXT NOT NULL DEFAULT 'Main Auditorium',
      description TEXT NOT NULL DEFAULT '',
      image       TEXT NOT NULL DEFAULT '',
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql`ALTER TABLE events ADD COLUMN IF NOT EXISTS image TEXT NOT NULL DEFAULT ''`
  await sql`
    CREATE TABLE IF NOT EXISTS banners (
      id         SERIAL PRIMARY KEY,
      img        TEXT NOT NULL,
      title      TEXT NOT NULL DEFAULT '',
      subtitle   TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id         TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL UNIQUE,
      password   TEXT,
      role       TEXT NOT NULL DEFAULT 'user',
      provider   TEXT NOT NULL DEFAULT 'email',
      google_id  TEXT,
      facebook_id TEXT,
      picture    TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS login_attempts (
      id         SERIAL PRIMARY KEY,
      email      TEXT NOT NULL,
      ip         TEXT NOT NULL,
      success    BOOLEAN NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql`CREATE INDEX IF NOT EXISTS idx_login_attempts_email_time ON login_attempts (email, created_at)`
  await sql`
    CREATE TABLE IF NOT EXISTS audit_log (
      id         SERIAL PRIMARY KEY,
      user_id    TEXT,
      email      TEXT,
      action     TEXT NOT NULL,
      ip         TEXT,
      meta       JSONB,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql`CREATE INDEX IF NOT EXISTS idx_audit_log_user ON audit_log (user_id, created_at)`
  await sql`
    CREATE TABLE IF NOT EXISTS sermons (
      id         SERIAL PRIMARY KEY,
      title      TEXT NOT NULL,
      youtube_url TEXT NOT NULL,
      date       DATE NOT NULL DEFAULT CURRENT_DATE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql`
    CREATE TABLE IF NOT EXISTS complaints (
      id           SERIAL PRIMARY KEY,
      order_id     TEXT NOT NULL REFERENCES orders(id),
      user_id      TEXT NOT NULL,
      user_email   TEXT NOT NULL,
      message      TEXT NOT NULL,
      admin_reply  TEXT,
      status       TEXT NOT NULL DEFAULT 'open',
      created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      resolved_at  TIMESTAMPTZ
    )
  `
  await sql`CREATE INDEX IF NOT EXISTS idx_complaints_order ON complaints (order_id)`
  // Orders table indexes — critical for user order lookups and admin queries
  await sql`CREATE INDEX IF NOT EXISTS idx_orders_user_id    ON orders (user_id)`
  await sql`CREATE INDEX IF NOT EXISTS idx_orders_status     ON orders (status)`
  await sql`CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at DESC)`
  // Webhook event deduplication — prevents replay attacks
  // TTL: events older than 30 days are pruned on startup to prevent unbounded growth
  await sql`
    CREATE TABLE IF NOT EXISTS webhook_events (
      event_id   TEXT PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql`DELETE FROM webhook_events WHERE created_at < NOW() - INTERVAL '30 days'`
  await sql`
    CREATE TABLE IF NOT EXISTS site_settings (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `
  await sql`
    INSERT INTO site_settings (key, value)
    VALUES
      ('verse_text', 'For I know the plans I have for you, plans to prosper you and not to harm you, plans to give you hope and a future.'),
      ('verse_ref',  'Jeremiah 29:11')
    ON CONFLICT (key) DO NOTHING
  `
}
