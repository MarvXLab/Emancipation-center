import { Router } from 'express'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

function extractYouTubeId(url) {
  try {
    const parsed = new URL(url.trim())
    let id = null
    if (parsed.hostname.includes('youtu.be')) {
      id = parsed.pathname.slice(1).split('/')[0]
    } else if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) id = parsed.pathname.split('/embed/')[1]?.split('/')[0]
      else if (parsed.pathname.startsWith('/live/')) id = parsed.pathname.split('/live/')[1]?.split('/')[0]
      else id = parsed.searchParams.get('v')
    }
    return id && /^[\w-]{6,20}$/.test(id) ? id : null
  } catch { return null }
}

// GET /api/sermons — public
router.get('/', async (req, res) => {
  try {
    const rows = await sql`SELECT * FROM sermons ORDER BY date DESC, created_at DESC`
    res.json(rows.map((r) => ({
      id:    r.id,
      title: r.title,
      date:  r.date,
      videoId: extractYouTubeId(r.youtube_url),
      embedUrl: `https://www.youtube.com/embed/${extractYouTubeId(r.youtube_url)}?rel=0&modestbranding=1`,
      thumbnail: `https://img.youtube.com/vi/${extractYouTubeId(r.youtube_url)}/hqdefault.jpg`,
    })))
  } catch (err) {
    console.error('Sermons fetch error:', err)
    res.status(500).json({ message: 'Failed to fetch sermons' })
  }
})

// POST /api/sermons — admin only
router.post('/', authenticate, adminOnly, async (req, res) => {
  try {
    const { title, youtube_url, date } = req.body
    if (!title?.trim() || !youtube_url?.trim()) {
      return res.status(400).json({ message: 'Title and YouTube URL are required' })
    }
    const id = extractYouTubeId(youtube_url)
    if (!id) return res.status(400).json({ message: 'Could not extract a valid YouTube video ID from that URL' })

    const [row] = await sql`
      INSERT INTO sermons (title, youtube_url, date)
      VALUES (${title.trim()}, ${youtube_url.trim()}, ${date || new Date().toISOString().slice(0, 10)})
      RETURNING *
    `
    res.status(201).json(row)
  } catch (err) {
    console.error('Sermon add error:', err)
    res.status(500).json({ message: 'Failed to add sermon' })
  }
})

// DELETE /api/sermons/:id — admin only
router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    // FIX: Validate ID as integer before passing to SQL
    const id = parseInt(req.params.id, 10)
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: 'Invalid sermon ID' })
    await sql`DELETE FROM sermons WHERE id = ${id}`
    res.json({ message: 'Deleted' })
  } catch (err) {
    console.error('Sermon delete error:', err)
    res.status(500).json({ message: 'Failed to delete sermon' })
  }
})

export default router
