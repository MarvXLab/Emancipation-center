import { Router } from 'express'
import { readData } from '../middleware/fileStore.js'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

router.get('/stats', authenticate, adminOnly, async (req, res) => {
  const books = readData('books.json')
  const appointments = readData('appointments.json')
  const pending = appointments.filter((a) => a.status === 'pending').length

  let userCount = 0
  try {
    const [row] = await sql`SELECT COUNT(*) as count FROM users`
    userCount = parseInt(row.count)
  } catch { userCount = 0 }

  res.json({
    books: books.length,
    appointments: appointments.length,
    users: userCount,
    pending,
  })
})

export default router
