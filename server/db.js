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
      id           INTEGER PRIMARY KEY DEFAULT 1,
      is_live      BOOLEAN NOT NULL DEFAULT FALSE,
      platform     TEXT NOT NULL DEFAULT 'youtube',
      stream_url   TEXT NOT NULL DEFAULT '',
      title        TEXT NOT NULL DEFAULT 'Sunday Service',
      updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      CHECK (id = 1)
    )
  `
  await sql`
    INSERT INTO live_config (id) VALUES (1)
    ON CONFLICT (id) DO NOTHING
  `
}
