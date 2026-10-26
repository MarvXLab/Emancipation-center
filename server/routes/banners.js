import { Router } from 'express'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'
import { cacheGet, cacheSet, cacheDel } from '../middleware/cache.js'

const BANNERS_KEY = 'banners:all'

const router = Router()

router.get('/', async (req, res) => {
  const cached = cacheGet(BANNERS_KEY)
  if (cached) return res.set('Cache-Control', 'public, max-age=300').json(cached)
  try {
    const banners = await sql`SELECT * FROM banners ORDER BY created_at ASC`
    cacheSet(BANNERS_KEY, banners, 300_000)
    res.set('Cache-Control', 'public, max-age=300').json(banners)
  } catch {
    res.json([])
  }
})

router.post('/', authenticate, adminOnly, async (req, res) => {
  try {
    const { img, title, subtitle } = req.body
    if (!img || typeof img !== 'string') return res.status(400).json({ message: 'img is required' })

    // FIX: Validate img is a safe https:// URL or a data:image/... base64 string
    const trimmedImg = img.trim()
    const isHttps = trimmedImg.startsWith('https://')
    const isDataImage = /^data:image\/(png|jpeg|jpg|gif|webp);base64,/.test(trimmedImg)
    if (!isHttps && !isDataImage) {
      return res.status(400).json({ message: 'img must be a valid https URL or a base64 image' })
    }

    const [banner] = await sql`
      INSERT INTO banners (img, title, subtitle) VALUES (${trimmedImg}, ${title || ''}, ${subtitle || ''}) RETURNING *
    `
    cacheDel(BANNERS_KEY)
    res.json(banner)
  } catch (err) {
    res.status(500).json({ message: 'Failed to add banner' })
  }
})

router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    // FIX: Validate ID as integer before passing to SQL
    const id = parseInt(req.params.id, 10)
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: 'Invalid banner ID' })
    await sql`DELETE FROM banners WHERE id = ${id}`
    cacheDel(BANNERS_KEY)
    res.json({ success: true })
  } catch {
    res.status(500).json({ message: 'Failed to delete banner' })
  }
})

export default router
