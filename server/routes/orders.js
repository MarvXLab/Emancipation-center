import { Router } from 'express'
import { authenticate } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

async function verifyPaystack(reference) {
  const secret = process.env.PAYSTACK_SECRET_KEY
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` },
  })
  const data = await res.json()
  return data?.data?.status === 'success' ? data.data : null
}

// POST /api/orders/initialize-payment
router.post('/initialize-payment', authenticate, async (req, res) => {
  try {
    const { items, form, subtotal, shipping, total } = req.body
    if (!items?.length || !form || total == null) {
      return res.status(400).json({ message: 'Missing order data' })
    }

    const secret = process.env.PAYSTACK_SECRET_KEY
    if (!secret) return res.status(500).json({ message: 'Payment not configured' })

    const id = `CAC${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 100)}`

    await sql`
      INSERT INTO orders (id, user_id, user_email, items, form, subtotal, shipping, total, status)
      VALUES (
        ${id}, ${req.user.id}, ${req.user.email},
        ${JSON.stringify(items)}, ${JSON.stringify(form)},
        ${subtotal}, ${shipping}, ${total}, 'pending_payment'
      )
    `

    const paystackRes = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: form.email,
        amount: total * 100,
        currency: 'NGN',
        reference: id,
        metadata: { order_id: id, name: form.name, phone: form.phone },
        callback_url: `${process.env.CLIENT_URL?.split(',')[0]}/payment-callback?order=${id}`,
      }),
    })

    const paystackData = await paystackRes.json()
    if (!paystackData.status) {
      await sql`DELETE FROM orders WHERE id = ${id}`
      return res.status(502).json({ message: paystackData.message || 'Payment initialization failed' })
    }

    res.json({ authorization_url: paystackData.data.authorization_url, orderId: id })
  } catch (err) {
    console.error('Initialize payment error:', err)
    res.status(500).json({ message: 'Server error' })
  }
})

// POST /api/orders/verify
// FIX 1: Added authenticate middleware — unauthenticated callers are rejected
// FIX 2: Verify tx.amount matches order total (kobo) — prevents paying ₦1 for a ₦50k order
// FIX 3: Assert order.user_id === req.user.id — prevents IDOR
router.post('/verify', authenticate, async (req, res) => {
  try {
    const { reference, orderId } = req.body
    if (!reference || !orderId) return res.status(400).json({ message: 'Missing reference or orderId' })

    // Fetch the order first to validate ownership and amount
    const [order] = await sql`SELECT id, user_id, total, status, form FROM orders WHERE id = ${orderId}`
    if (!order) return res.status(404).json({ message: 'Order not found' })

    // FIX: Ownership check — only the order owner can verify it
    if (order.user_id !== req.user.id) return res.status(403).json({ message: 'Forbidden' })

    // Already paid — return existing order data
    if (order.status !== 'pending_payment') {
      return res.json({ message: 'Payment verified', order: { id: order.id, form: order.form, total: order.total } })
    }

    const tx = await verifyPaystack(reference)
    if (!tx) return res.status(402).json({ message: 'Payment could not be verified' })

    // FIX: Amount check — Paystack amount is in kobo, order total is in naira
    if (tx.amount !== order.total * 100) {
      console.warn(`Payment amount mismatch: expected ${order.total * 100} kobo, got ${tx.amount}`)
      return res.status(402).json({ message: 'Payment amount mismatch' })
    }

    const result = await sql`
      UPDATE orders SET status = 'paid', paystack_ref = ${reference}
      WHERE id = ${orderId} AND status = 'pending_payment'
      RETURNING id, form, total
    `

    res.json({ message: 'Payment verified', order: result[0] || { id: order.id, form: order.form, total: order.total } })
  } catch (err) {
    console.error('Verify error:', err)
    res.status(500).json({ message: 'Verification failed' })
  }
})

// GET /api/orders/admin
router.get('/admin', authenticate, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' })
  try {
    const rows = await sql`
      SELECT
        o.id, o.user_email, o.items, o.form, o.subtotal, o.shipping,
        o.total, o.status, o.paystack_ref, o.created_at,
        COUNT(c.id) AS complaint_count
      FROM orders o
      LEFT JOIN complaints c ON c.order_id = o.id
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `
    res.json(rows)
  } catch (err) {
    console.error('Admin orders fetch error:', err)
    res.status(500).json({ message: 'Server error' })
  }
})

// GET /api/orders
router.get('/', authenticate, async (req, res) => {
  try {
    const rows = await sql`
      SELECT id, items, form, subtotal, shipping, total, status, created_at
      FROM orders
      WHERE user_id = ${req.user.id}
      ORDER BY created_at DESC
    `
    res.json(rows.map((r) => ({
      id:           r.id,
      date:         r.created_at,
      items:        r.items,
      form:         r.form,
      subtotal:     r.subtotal,
      shipping:     r.shipping,
      total:        r.total,
      status:       r.status,
      paystack_ref: r.paystack_ref,
    })))
  } catch (err) {
    console.error('Order fetch error:', err)
    res.status(500).json({ message: 'Failed to fetch orders' })
  }
})

// POST /api/orders/:id/complaint
router.post('/:id/complaint', authenticate, async (req, res) => {
  try {
    const { message } = req.body
    if (!message?.trim()) return res.status(400).json({ message: 'Complaint message is required' })

    const [order] = await sql`SELECT id, user_id FROM orders WHERE id = ${req.params.id}`
    if (!order) return res.status(404).json({ message: 'Order not found' })
    if (order.user_id !== req.user.id) return res.status(403).json({ message: 'Not your order' })

    const [existing] = await sql`SELECT id FROM complaints WHERE order_id = ${req.params.id}`
    if (existing) return res.status(409).json({ message: 'A complaint already exists for this order' })

    await sql`
      INSERT INTO complaints (order_id, user_id, user_email, message)
      VALUES (${req.params.id}, ${req.user.id}, ${req.user.email}, ${message.trim().slice(0, 1000)})
    `
    res.status(201).json({ message: 'Complaint filed' })
  } catch (err) {
    console.error('Complaint error:', err)
    res.status(500).json({ message: 'Server error' })
  }
})

export default router
