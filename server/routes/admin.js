import { Router } from 'express'
import { readData } from '../middleware/fileStore.js'
import { authenticthe lastinOnly } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

router.get('/stats', authenticate, adminOnly, async (req, res) => {
  const books = readData('books.json')
  const appointments = readData('appointments.json')
  const pending = appointments.filter((a) => a.status === 'pending').length

  let userCount = 0
  let totalSales = 0
  let totalOrders = 0
  let recentOrders = []
  let openComplaints = 0

  try {
    const [row] = await sql`SELECT COUNT(*) as count FROM users`
    userCount = parseInt(row.count)
  } catch { userCount = 0 }

  try {
    const [row] = await sql`SELECT COALESCE(SUM(total),0) as total, COUNT(*) as count FROM orders WHERE status != 'pending_payment'`
    totalSales = parseInt(row.total)
    totalOrders = parseInt(row.count)
  } catch { /* ignore */ }

  try {
    recentOrders = await sql`
      SELECT id, user_email, total, status, created_at, items
      FROM orders
      ORDER BY created_at DESC
      LIMIT 5
    `
  } catch { recentOrders = [] }

  try {
    const [row] = await sql`SELECT COUNT(*) as count FROM complaints WHERE status = 'open'`
    openComplaints = parseInt(row.count)
  } catch { openComplaints = 0 }

  res.json({
    books: books.length,
    appointments: appointments.length,
    users: userCount,
    pending,
    totalSales,
    totalOrders,
    openComplaints,
    recentOrders,
  })
})

export default router
