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
    totalSales = index-Dn0EBxG6.js:79  GET https://emancipation-center.onrender.com/api/auth/me 401 (Unauthorized)
(anonymous) @ index-Dn0EBxG6.js:79
xhr @ index-Dn0EBxG6.js:79
zr @ index-Dn0EBxG6.js:81
_request @ index-Dn0EBxG6.js:85
request @ index-Dn0EBxG6.js:81
dn.<computed> @ index-Dn0EBxG6.js:85
(anonymous) @ index-Dn0EBxG6.js:77
(anonymous) @ index-Dn0EBxG6.js:85
Uu @ index-Dn0EBxG6.js:49
iy @ index-Dn0EBxG6.js:49
ve @ index-Dn0EBxG6.js:49
iy @ index-Dn0EBxG6.js:49
ve @ index-Dn0EBxG6.js:49
iy @ index-Dn0EBxG6.js:49
ve @ index-Dn0EBxG6.js:49
iy @ index-Dn0EBxG6.js:49
ve @ index-Dn0EBxG6.js:49
iy @ index-Dn0EBxG6.js:49
ve @ index-Dn0EBxG6.js:49
iy @ index-Dn0EBxG6.js:49
ve @ index-Dn0EBxG6.js:49
iy @ index-Dn0EBxG6.js:49
ve @ index-Dn0EBxG6.js:49
iy @ index-Dn0EBxG6.js:49
jo @ index-Dn0EBxG6.js:49
(anonymous) @ index-Dn0EBxG6.js:49
it @ index-Dn0EBxG6.js:26
postMessage
ee @ index-Dn0EBxG6.js:26
it @ index-Dn0EBxG6.js:26
postMessage
ee @ index-Dn0EBxG6.js:26
t.unstable_scheduleCallback @ index-Dn0EBxG6.js:26
Oy @ index-Dn0EBxG6.js:49
Ty @ index-Dn0EBxG6.js:49
(anonymous) @ index-Dn0EBxG6.js:49
client:395 Cross-Origin-Opener-Policy policy would block the window.postMessage call.
iv @ client:395
(anonymous) @ client:356
bg @ client:130
b @ client:127
client:395 Cross-Origin-Opener-Policy policy would block the window.postMessage call.
iv @ client:395
(anonymous) @ client:356
bg @ client:130
b @ client:127
index-Dn0EBxG6.js:79  POST https://emancipation-center.onrender.com/api/auth/google 503 (Service Unavailable)Int(row.total)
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
