import { Router } from 'express'
import { readData, writeData } from '../middleware/fileStore.js'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'
import { cacheGet, cacheSet, cacheDel } from '../middleware/cache.js'

const BOOKS_KEY = 'books:all'

const router = Router()

router.get('/', async (req, res) => {
  const cached = cacheGet(BOOKS_KEY)
  if (cached) return res.set('Cache-Control', 'public, max-age=60').json(cached)

  const books = readData('books.json')
  try {
    const rows = await sql`
      SELECT book_id, ROUND(AVG(stars)::numeric, 1) as avg, COUNT(*) as count
      FROM ratings GROUP BY book_id
    `
    const ratingMap = {}
    rows.forEach((r) => { ratingMap[r.book_id] = { avg: parseFloat(r.avg), count: parseInt(r.count) } })
    const enriched = books.map((b) => ({ ...b, rating: ratingMap[b.id]?.avg || 0, ratingCount: ratingMap[b.id]?.count || 0 }))
    cacheSet(BOOKS_KEY, enriched, 60_000)
    res.set('Cache-Control', 'public, max-age=60').json(enriched)
  } catch {
    const fallback = books.map((b) => ({ ...b, rating: 0, ratingCount: 0 }))
    res.json(fallback)
  }
})

router.get('/:id', (req, res) => {
  const books = readData('books.json')
  const book = books.find((b) => b.id === Number(req.params.id))
  if (!book) return res.status(404).json({ message: 'Book not found' })
  res.json(book)
})

router.post('/', authenticate, adminOnly, (req, res) => {
  const { title, author, price, category, description, image } = req.body
  if (!title || !author || !price || !category) return res.status(400).json({ message: 'Missing required fields' })
  const books = readData('books.json')
  const newBook = { id: Date.now(), title, author, price: Number(price), category, description: description || '', image: image || '' }
  books.push(newBook)
  writeData('books.json', books)
  cacheDel(BOOKS_KEY)
  res.status(201).json(newBook)
})

router.put('/:id', authenticate, adminOnly, (req, res) => {
  const books = readData('books.json')
  const idx = books.findIndex((b) => b.id === Number(req.params.id))
  if (idx === -1) return res.status(404).json({ message: 'Book not found' })
  // FIX: Whitelist fields — never spread req.body directly (prototype pollution / field injection)
  const { title, author, price, category, description, image } = req.body
  books[idx] = { ...books[idx], title, author, price: Number(price), category, description: description || '', image: image || '', id: books[idx].id }
  writeData('books.json', books)
  cacheDel(BOOKS_KEY)
  res.json(books[idx])
})

router.delete('/:id', authenticate, adminOnly, (req, res) => {
  const books = readData('books.json')
  const filtered = books.filter((b) => b.id !== Number(req.params.id))
  if (filtered.length === books.length) return res.status(404).json({ message: 'Book not found' })
  writeData('books.json', filtered)
  cacheDel(BOOKS_KEY)
  res.json({ message: 'Book deleted' })
})

// POST /api/books/:id/rate — submit or update a rating (must have purchased the book)
router.post('/:id/rate', authenticate, async (req, res) => {
  try {
    const bookId = Number(req.params.id)
    if (!Number.isInteger(bookId) || bookId <= 0) {
      return res.status(400).json({ message: 'Invalid book ID' })
    }

    const stars  = Number(req.body.stars)
    // Strip all HTML tags from review to prevent stored XSS
    const review = req.body.review
      ? String(req.body.review).replace(/<[^>]*>/g, '').trim().slice(0, 500)
      : null

    if (!stars || stars < 1 || stars > 5) {
      return res.status(400).json({ message: 'Stars must be 1–5' })
    }

    // Verify user has purchased AND paid for this book
    const purchased = await sql`
      SELECT id FROM orders
      WHERE user_id = ${req.user.id}
        AND status = 'paid'
        AND items @> ${JSON.stringify([{ id: bookId }])}
      LIMIT 1
    `
    if (!purchased.length) {
      return res.status(403).json({ message: 'You can only rate books you have purchased' })
    }

    await sql`
      INSERT INTO ratings (book_id, user_id, stars, review)
      VALUES (${bookId}, ${req.user.id}, ${stars}, ${review})
      ON CONFLICT (book_id, user_id) DO UPDATE SET stars = ${stars}, review = ${review}
    `

    const [updated] = await sql`
      SELECT ROUND(AVG(stars)::numeric, 1) as avg, COUNT(*) as count
      FROM ratings WHERE book_id = ${bookId}
    `
    cacheDel(BOOKS_KEY)
    res.json({ avg: parseFloat(updated.avg), count: parseInt(updated.count) })
  } catch (err) {
    console.error('Rating error:', err)
    res.status(500).json({ message: 'Failed to save rating' })
  }
})

// GET /api/books/:id/my-rating — get logged-in user's rating for a book
router.get('/:id/my-rating', authenticate, async (req, res) => {
  try {
    const [row] = await sql`
      SELECT stars, review FROM ratings
      WHERE book_id = ${Number(req.params.id)} AND user_id = ${req.user.id}
    `
    res.json(row || null)
  } catch {
    res.json(null)
  }
})

export default router
