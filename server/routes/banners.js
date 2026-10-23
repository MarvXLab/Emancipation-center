import { Router } from 'express'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const banners = await sql`SELECT * FROM banners ORDER BY created_at ASC`
    res.json(banners)
  } catch {
    res.json([])
  }
})

router.post('/', authenticate, adminOnly, async (req, res) => {
  try {
    const { img, title, subtitle } = req.body
    if (!img || typeof img !== 'string') return res.status(400).json({ message: 'img is required' })
    const [banner] = await sql`
      INSERT INTO banners (img, title, subtitle) VALUES (${img.trim()}, ${title || ''}, ${subtitle || ''}) RETURNING *
    `
    res.json(banner)
  } catch (err) {
    res.status(500).json({ message: 'Failed to add banner' })
  }
})

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    await sql`DELETE FROM banners WHERE id = ${req.params.id}`
    res.json({ success: true })
  } catch {
    res.status(500).json({ message: 'Failed to delete banner' })
  }
})

export default router
