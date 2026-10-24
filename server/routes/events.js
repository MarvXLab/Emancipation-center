import { Router } from 'express'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'
import { cacheGet, cacheSet, cacheDel } from '../middleware/cache.js'

const EVENTS_KEY = 'events:upcoming'

const router = Router()

function sanitizeText(val, max = 200) {
  if (!val || typeof val !== 'string') return ''
  return val.replace(/<[^>]*>/g, '').trim().slice(0, max)
}

// GET /api/events — public
router.get('/', async (req, res) => {
  const cached = cacheGet(EVENTS_KEY)
  if (cached) return res.set('Cache-Control', 'public, max-age=60').json(cached)
  try {
    const rows = await sql`
      SELECT * FROM events
      WHERE date >= CURRENT_DATE
      ORDER BY date ASC, time ASC
      LIMIT 20
    `
    cacheSet(EVENTS_KEY, rows, 60_000)
    res.set('Cache-Control', 'public, max-age=60').json(rows)
  } catch (err) {
    console.error('Events fetch error:', err)
    res.status(500).json({ message: 'Failed to fetch events' })
  }
})

// POST /api/events — admin only
router.post('/', authenticate, adminOnly, async (req, res) => {
  try {
    const { title, date, time, location, description, image } = req.body
    if (!title || !date || !time) {
      return res.status(400).json({ message: 'Title, date and time are required' })
    }

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: 'Date must be in YYYY-MM-DD format' })
    }

    const [row] = await sql`
      INSERT INTO events (title, date, time, location, description, image)
      VALUES (
        ${sanitizeText(title, 100)},
        ${date},
        ${sanitizeText(time, 20)},
        ${sanitizeText(location, 100)},
        ${sanitizeText(description, 500)},
        ${typeof image === 'string' ? image.slice(0, 2_000_000) : ''}
      )
      RETURNING *
    `
    cacheDel(EVENTS_KEY)
    res.status(201).json(row)
  } catch (err) {
    console.error('Event create error:', err)
    res.status(500).json({ message: 'Failed to create event' })
  }
})

// PUT /api/events/:id — admin only
router.put('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10)
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: 'Invalid event ID' })

    const { title, date, time, location, description, image } = req.body
    if (!title || !date || !time) {
      return res.status(400).json({ message: 'Title, date and time are required' })
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: 'Date must be in YYYY-MM-DD format' })
    }

    const [row] = await sql`
      UPDATE events SET
        title       = ${sanitizeText(title, 100)},
        date        = ${date},
        time        = ${sanitizeText(time, 20)},
        location    = ${sanitizeText(location, 100)},
        description = ${sanitizeText(description, 500)},
        image       = ${typeof image === 'string' ? image.slice(0, 2_000_000) : ''}
      WHERE id = ${id}
      RETURNING *
    `
    if (!row) return res.status(404).json({ message: 'Event not found' })
    cacheDel(EVENTS_KEY)
    res.json(row)
  } catch (err) {
    console.error('Event update error:', err)
    res.status(500).json({ message: 'Failed to update event' })
  }
})

// DELETE /api/events/:id — admin only
router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10)
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: 'Invalid event ID' })
    await sql`DELETE FROM events WHERE id = ${id}`
    cacheDel(EVENTS_KEY)
    res.json({ message: 'Event deleted' })
  } catch (err) {
    console.error('Event delete error:', err)
    res.status(500).json({ message: 'Failed to delete event' })
  }
})

export default router
