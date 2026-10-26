import { Router } from 'express'
import crypto from 'crypto'
import { sql } from '../db.js'

const router = Router()

router.post('/webhook', async (req, res) => {
  const secret = process.env.PAYSTACK_SECRET_KEY
  if (!secret) return res.sendStatus(400)

  const rawBody = req.body
  if (!rawBody || !Buffer.isBuffer(rawBody)) return res.sendStatus(400)

  const signature = req.headers['x-paystack-signature']
  const hash = crypto
    .createHmac('sha512', secret)
    .update(rawBody)
    .digest('hex')

  if (hash !== signature) {
    console.warn('Paystack webhook: invalid signature')
    return res.sendStatus(401)
  }

  let payload
  try {
    payload = JSON.parse(rawBody.toString('utf8'))
  } catch {
    return res.sendStatus(400)
  }

  const { event, data } = payload

  // Deduplicate by event ID — Paystack sends id on every event
  const eventId = data?.id ? String(data.id) : null
  if (eventId) {
    try {
      await sql`INSERT INTO webhook_events (event_id) VALUES (${eventId})`
    } catch {
      // Unique constraint violation = already processed — safe to ack
      return res.sendStatus(200)
    }
  }

  if (event === 'charge.success') {
    try {
      const ref = data?.reference
      const paidKobo = data?.amount

      if (!ref || !paidKobo) {
        console.warn('Webhook charge.success missing ref or amount')
        return res.sendStatus(200)
      }

      const [order] = await sql`
        SELECT id, total FROM orders
        WHERE paystack_ref = ${ref} AND status = 'pending_payment'
      `

      if (!order) return res.sendStatus(200) // already paid or unknown

      // FIX: Verify paid amount matches expected order total
      if (paidKobo !== order.total * 100) {
        console.warn(`Webhook amount mismatch for ${ref}: expected ${order.total * 100}, got ${paidKobo}`)
        return res.sendStatus(200)
      }

      await sql`
        UPDATE orders SET status = 'paid', paystack_ref = ${ref}
        WHERE id = ${order.id} AND status = 'pending_payment'
      `
    } catch (err) {
      console.error('Webhook order update error:', err)
    }
  }

  res.sendStatus(200)
})

export default router
