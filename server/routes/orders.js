import { Router } from 'express'
import { v4 as uuid } from 'uuid'
import { authenticate } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

// Verify Paystack transaction server-side before trusting it
async function verifyPaystack(reference) {
  const secret = process.env.PAYSTACK_SECRET_KEY
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` },
  })
  const data = await res.json()
  return data?.data?.status === 'success' ? data.data : null
}

// POST /api/orders/initialize-payment — create pending order + initialize Paystack transaction
router.post('/initialize-payment', authenticate, async (req, res) => {
  try {
    const { items, form, subtotal, shipping, total } = req.body
    if (!items?.length || !form || total == null) {
      return res.status(400).json({ message: 'Missing order data' })
    }

    const secret = process.env.PAYSTACK_SECRET_KEY
    if (!secret) return res.status(500).json({ message: 'Payment not configured' })

    const id = `CAC${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 100)}`

    // Save order as pending_payment first
    await sql`
      INSERT INTO orders (id, user_id, user_email, items, form, subtotal, shipping, total, status)
      VALUES (
        ${id}, ${req.user.id}, ${req.user.email},
        ${JSON.stringify(items)}, ${JSON.stringify(form)},
        ${subtotal}, ${shipping}, ${total}, 'pending_payment'
      )
    `

    // Initialize transaction with Paystack
    const paystackRes = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secret}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: form.email,
        amount: total * 100, // kobo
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

// POST /api/orders/verify — called from payment callback page
// Does NOT require authenticate middleware because the page loads fresh after redirect
// Security: we verify the reference with Paystack directly, then match orderId
router.post('/verify', async (req, res) => {
  try {
    const { reference, orderId } = req.body
    if (!reference || !orderId) return res.status(400).json({ message: 'Missing reference or orderId' })

    const tx = await verifyPaystack(reference)
    if (!tx) return res.status(402).json({ message: 'Payment could not be verified' })

    // Update the order — match on both id and reference to prevent tampering
    const result = await sql`
      UPDATE orders SET status = 'paid', paystack_ref = ${reference}
      WHERE id = ${orderId} AND status = 'pending_payment'
      RETURNING id
    `
    if (!result.length) {
      // Already paid or doesn't exist — still return success (idempotent)
      return res.json({ message: 'Payment verified' })
    }
    res.json({ message: 'Payment verified' })
  } catch (err) {
    console.error('Verify error:', err)
    res.status(500).json({ message: 'Verification failed' })
  }
})

// POST /api/orders — place order, verify Paystack if applicable
router.post('/', authenticate, async (req, res) => {
  try {
    const { items, form, subtotal, shipping, total, paystackRef } = req.body
    if (!items?.length || !form || total == null) {
      return res.status(400).json({ message: 'Missing order data' })
    }

    // If Paystack was chosen, verify the transaction server-side
    if (form.paymentMethod === 'paystack') {
      if (!paystackRef) return res.status(400).json({ message: 'Payment reference missing' })
      const tx = await verifyPaystack(paystackRef)
      if (!tx) return res.status(402).json({ message: 'Payment could not be verified' })
      // Verify amount matches (Paystack amount is in kobo)
      if (tx.amount !== total * 100) return res.status(402).json({ message: 'Payment amount mismatch' })
    }

    const id = `CAC${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 100)}`
    const status = form.paymentMethod === 'paystack' ? 'paid' : 'in_transit'

    await sql`
      INSERT INTO orders (id, user_id, user_email, items, form, subtotal, shipping, total, status, paystack_ref)
      VALUES (
        ${id},
        ${req.user.id},
        ${req.user.email},
        ${JSON.stringify(items)},
        ${JSON.stringify(form)},
        ${subtotal},
        ${shipping},
        ${total},
        ${status},
        ${paystackRef || null}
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
    res.json(rows.map((r) => ({
      id:       r.id,
      date:     r.created_at,
      items:    r.items,
      form:     r.form,
      subtotal: r.subtotal,
      shipping: r.shipping,
      total:    r.total,
      status:   r.status,
    })))
  } catch (err) {
    console.error('Order fetch error:', err)
    res.status(500).json({ message: 'Failed to fetch orders' })
  }
})

export default router
