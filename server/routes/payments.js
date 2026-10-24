import { Router } from 'express'
import crypto from 'crypto'
import { sql } from '../db.js'

const router = Router()

router.post('/webhook', async (req, res) => {
  const secret = process.env.PAYSTACK_SECRET_KEY
  if (!secret) return res.sendStatus(400)

  // req.body is a raw Buffer from express.raw() — use it directly for HMAC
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

  if (event === 'charge.success') {
    try {
      const ref = data?.reference
      if (ref) {
        await sql`
          UPDATE orders SET status = 'paid', paystack_ref = ${ref}
          WHERE paystack_ref = ${ref} AND status = 'pending_payment'
        `
      }
    } catch (err) {
      console.error('Webhook order update error:', err)
    }
  }

  res.sendStatus(200)
})

export default router
