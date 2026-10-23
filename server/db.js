import { neon } from '@neondatabase/serverless'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set')
}

export const sql = neon(process.env.DATABASE_URL)

// Create orders table on startup if it doesn't exist
export async function initDb() {
  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id          TEXT PRIMARY KEY,
      user_id     TEXT NOT NULL,
      user_email  TEXT NOT NULL,
      items       JSONB NOT NULL,
      form        JSONB NOT NULL,
      subtotal    INTEGER NOT NULL,
      shipping    INTEGER NOT NULL,
      total       INTEGER NOT NULL,
      status      TEXT NOT NULL DEFAULT 'in_transit',
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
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
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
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
  // Seed default admin if not exists
  await sql`
    INSERT INTO users (id, name, email, password, role, provider)
    VALUES (
      'admin-001',
      'Admin',
      'admin@cacemancipation.org',
      '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
      'admin',
      'email'
    )
    ON CONFLICT (id) DO NOTHING
  `
}
