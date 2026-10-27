import { Router } from 'express'
import { authenticate } from '../middleware/auth.js'
import { sql } from '../db.js'
import { readData } from '../middleware/fileStore.js'
import crypto from 'crypto'

const router = Router()

const MAX_ITEMS = 20

// FIX: Server-side price calculation — never trust client-sent prices
// Looks up real prices from books.json by item ID
function calculateOrder(items) {
  if (!Array.isArray(items) || items.length > MAX_ITEMS) return null
  const books = readData('books.json')
  let subtotal = 0
  const validatedItems = []

  for (const item of items) {
    const book = books.find((b) => b.id === Number(item.id))
    if (!book) return null // unknown book ID — reject entire order
    const qty = Math.max(1, Math.floor(Number(item.qty) || 1))
    subtotal += book.price * qty
    validatedItems.push({ id: book.id, title: book.title, price: book.price, qty, img: book.image || '' })
  }

  const shipping = subtotal > 10000 ? 0 : 1500
  const total = subtotal + shipping
  return { validatedItems, subtotal, shipping, total }
}

async function verifyPaystack(reference) {
  const secret = process.env.PAYSTACK_SECRET_KEY
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` },
  })
  const data = await res.json()
  return data?.data?.status === 'success' ? data.data : null
}

// POST /api/orders/preview — returns server-calculated totals without creating an order
router.post('/preview', authenticate, (req, res) => {
  const { items } = req.body
  if (!items?.length) return res.status(400).json({ message: 'No items' })
  if (items.length > MAX_ITEMS) return res.status(400).json({ message: `Maximum ${MAX_ITEMS} items per order` })
  const order = calculateOrder(items)
  if (!order) return res.status(400).json({ message: 'One or more items are invalid' })
  res.json({ subtotal: order.subtotal, shipping: order.shipping, total: order.total })
})

// POST /api/orders/initialize-payment
router.post('/initialize-payment', authenticate, async (req, res) => {
  try {
    const { items, form } = req.body
    if (!items?.length || !form) {
      return res.status(400).json({ message: 'Missing order data' })
    }
    if (items.length > MAX_ITEMS) return res.status(400).json({ message: `Maximum ${MAX_ITEMS} items per order` })

    const secret = process.env.PAYSTACK_SECRET_KEY
    if (!secret) return res.status(500).json({ message: 'Payment not configured' })

    // FIX: Recalculate prices server-side — ignore any prices sent by the client
    const order = calculateOrder(items)
    if (!order) return res.status(400).json({ message: 'One or more items are invalid' })

    const { validatedItems, subtotal, shipping, total } = order

    // FIX: Whitelist and sanitize form fields — never store raw req.body JSONB
    const safeForm = {
      name:    String(form.name    || '').replace(/<[^>]*>/g, '').trim().slice(0, 100),
      email:   String(form.email   || '').toLowerCase().trim().slice(0, 254),
      phone:   String(form.phone   || '').replace(/[^0-9+\-\s()]/g, '').trim().slice(0, 20),
      address: String(form.address || '').replace(/<[^>]*>/g, '').trim().slice(0, 200),
      city:    String(form.city    || '').replace(/<[^>]*>/g, '').trim().slice(0, 100),
      state:   String(form.state   || '').replace(/<[^>]*>/g, '').trim().slice(0, 50),
    }

    const id = `CAC${crypto.randomBytes(6).toString('hex').toUpperCase()}`

    await sql`
      INSERT INTO orders (id, user_id, user_email, items, form, subtotal, shipping, total, status)
      VALUES (
        ${id}, ${req.user.id}, ${req.user.email},
        ${JSON.stringify(validatedItems)}, ${JSON.stringify(safeForm)},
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
        email: safeForm.email,
        amount: total * 100,
        currency: 'NGN',
        reference: id,
        metadata: { order_id: id, name: safeForm.name, phone: safeForm.phone },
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
router.post('/verify', authenticate, async (req, res) => {
  try {
    const { reference, orderId } = req.body
    if (!reference || !orderId) return res.status(400).json({ message: 'Missing reference or orderId' })

    const [order] = await sql`SELECT id, user_id, total, status, form, paystack_ref FROM orders WHERE id = ${orderId}`
    if (!order) return res.status(404).json({ message: 'Order not found' })

    if (order.user_id !== req.user.id) return res.status(403).json({ message: 'Forbidden' })

    // Already paid — idempotent response
    if (order.status !== 'pending_payment') {
      return res.json({ message: 'Payment verified', order: { id: order.id, form: order.form, total: order.total } })
    }

    // The order ID is used as the Paystack reference — verify the reference matches the orderId
    // paystack_ref is null until payment is confirmed, so we compare against the order ID itself
    if (reference !== orderId) {
      console.warn(`Verify reference mismatch: orderId=${orderId}, reference=${reference}`)
      return res.status(400).json({ message: 'Reference does not match this order' })
    }

    const tx = await verifyPaystack(reference)
    if (!tx) return res.status(402).json({ message: 'Payment could not be verified' })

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

// GET /api/orders/admin — paginated, default 50 most recent
router.get('/admin', authenticate, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' })
  try {
    const limit  = Math.min(parseInt(req.query.limit)  || 50, 100)
    const offset = Math.max(parseInt(req.query.offset) || 0,  0)
    const rows = await sql`
      SELECT
        o.id, o.user_email, o.items, o.form, o.subtotal, o.shipping,
        o.total, o.status, o.paystack_ref, o.created_at,
        COUNT(c.id) AS complaint_count
      FROM orders o
      LEFT JOIN complaints c ON c.order_id = o.id
      GROUP BY o.id
      ORDER BY o.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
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
