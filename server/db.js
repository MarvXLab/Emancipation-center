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
}
