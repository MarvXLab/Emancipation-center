import { Router } from 'express'
import { authenticate, adminOnly } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

// GET /api/complaints — admin gets all complaints with order info
router.get('/', authenticate, adminOnly, async (req, res) => {
  try {
    const rows = await sql`
      SELECT
        c.id, c.order_id, c.user_email, c.message, c.admin_reply,
        c.status, c.created_at, c.resolved_at,
        o.total, o.items, o.paystack_ref, o.status AS order_status
      FROM complaints c
      JOIN orders o ON o.id = c.order_id
      ORDER BY c.created_at DESC
    `
    res.json(rows)
  } catch (err) {
    console.error('Complaints fetch error:', err)
    res.status(500).json({ message: 'Server error' })
  }
})

// PATCH /api/complaints/:id — admin replies and/or resolves a complaint
router.patch('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10)
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ message: 'Invalid complaint ID' })

    const { admin_reply, status } = req.body
    const allowed = ['open', 'resolved', 'refunded']
    if (status && !allowed.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' })
    }

    // FIX: Sanitize and length-limit admin_reply to prevent stored XSS
    const safeReply = admin_reply
      ? String(admin_reply).replace(/<[^>]*>/g, '').trim().slice(0, 2000)
      : null

    const resolvedAt = status === 'resolved' || status === 'refunded' ? new Date() : null

    await sql`
      UPDATE complaints
      SET
        admin_reply = COALESCE(${safeReply}, admin_reply),
        status      = COALESCE(${status ?? null}, status),
        resolved_at = COALESCE(${resolvedAt}, resolved_at)
      WHERE id = ${id}
    `
    res.json({ message: 'Complaint updated' })
  } catch (err) {
    console.error('Complaint update error:', err)
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
