import { Router } from 'express'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

// GET /api/settings — public, returns all settings as a flat object
router.get('/', async (req, res) => {
  try {
    const rows = await sql`SELECT key, value FROM site_settings`
    const settings = Object.fromEntries(rows.map((r) => [r.key, r.value]))
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=30')
    res.json(settings)
  } catch (err) {
    console.error('Settings fetch error:', err)
    res.status(500).json({ message: 'Failed to fetch settings' })
  }
})

// PUT /api/settings — admin only, upserts one or more key/value pairs
router.put('/', authenticate, adminOnly, async (req, res) => {
  try {
    const allowed = ['verse_text', 'verse_ref', 'hero_image']
    const updates = Object.entries(req.body).filter(([k]) => allowed.includes(k))
    if (!updates.length) return res.status(400).json({ message: 'No valid settings provided' })

    for (const [key, value] of updates) {
      const safe = String(value).replace(/<[^>]*>/g, '').trim().slice(0, 500)
      await sql`
        INSERT INTO site_settings (key, value) VALUES (${key}, ${safe})
        ON CONFLICT (key) DO UPDATE SET value = ${safe}
      `
    }
    res.json({ message: 'Settings updated' })
  } catch (err) {
    console.error('Settings update error:', err)
    res.status(500).json({ message: 'Failed to update settings' })
  }
})

export default router
