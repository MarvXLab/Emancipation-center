import { Router } from 'express'
import { v4 as uuid } from 'uuid'
import { authenticate } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

// POST /api/orders — place a new order (requires auth)
router.post('/', authenticate, async (req, res) => {
  try {
    const { items, form, subtotal, shipping, total } = req.body
    if (!items?.length || !form || total == null) {
      return res.status(400).json({ message: 'Missing order data' })
    }

    const id = `CAC${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 100)}`

    await sql`
      INSERT INTO orders (id, user_id, user_email, items, form, subtotal, shipping, total, status)
      VALUES (
        ${id},
        ${req.user.id},
        ${req.user.email},
        ${JSON.stringify(items)},
        ${JSON.stringify(form)},
        ${subtotal},
        ${shipping},
        ${total},
        'in_transit'
      )
    `

    res.status(201).json({ id })
  } catch (err) {
    console.error('Order save error:', err)
    res.status(500).json({ message: 'Failed to save order' })
  }
})

// GET /api/orders — get all orders for the logged-in user
router.get('/', authenticate, async (req, res) => {
  try {
    const rows = await sql`
      SELECT id, items, form, subtotal, shipping, total, status, created_at
      FROM orders
      WHERE user_id = ${req.user.id}
      ORDER BY created_at DESC
    `

    const orders = rows.map((r) => ({
      id:        r.id,
      date:      r.created_at,
      items:     r.items,
      form:      r.form,
      subtotal:  r.subtotal,
      shipping:  r.shipping,
      total:     r.total,
      status:    r.status,
    }))

    res.json(orders)
  } catch (err) {
    console.error('Order fetch error:', err)
    res.status(500).json({ message: 'Failed to fetch orders' })
  }
})

export default router
