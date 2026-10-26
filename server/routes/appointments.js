import { Router } from 'express'
import { v4 as uuid } from 'uuid'
import { rateLimit } from 'express-rate-limit'
import { readData, writeData } from '../middleware/fileStore.js'
import { authenticate, adminOnly } from '../middleware/auth.js'

const router = Router()

// FIX: Strict per-IP rate limit on public booking — max 5 per hour
const bookingLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { message: 'Too many booking attempts. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

function sanitize(val, max) {
  if (!val || typeof val !== 'string') return ''
  return val.replace(/<[^>]*>/g, '').trim().slice(0, max)
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254
}

router.get('/', authenticate, adminOnly, (req, res) => {
  res.json(readData('appointments.json'))
})

router.post('/', bookingLimiter, (req, res) => {
  const { type, date, time, name, email, phone, message } = req.body

  if (!type || !date || !time || !name || !email || !phone) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  // FIX: Validate email format
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: 'Invalid email address' })
  }

  const appointments = readData('appointments.json')
  const newAppt = {
    id:        uuid(),
    type:      sanitize(type, 50),
    date:      sanitize(date, 20),
    time:      sanitize(time, 20),
    name:      sanitize(name, 100),
    email:     email.toLowerCase().trim().slice(0, 254),
    phone:     sanitize(phone, 20),
    message:   sanitize(message, 1000),
    status:    'pending',
    createdAt: new Date().toISOString(),
  }
  appointments.push(newAppt)
  writeData('appointments.json', appointments)
  res.status(201).json(newAppt)
})

router.patch('/:id', authenticate, adminOnly, (req, res) => {
  const appointments = readData('appointments.json')
  const idx = appointments.findIndex((a) => a.id === req.params.id)
  if (idx === -1) return res.status(404).json({ message: 'Appointment not found' })

  // FIX: Whitelist only updatable fields — never spread req.body (prototype pollution)
  const { status, notes } = req.body
  const allowed = ['pending', 'confirmed', 'cancelled', 'completed']
  if (status && !allowed.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' })
  }

  appointments[idx] = {
    ...appointments[idx],
    ...(status ? { status } : {}),
    ...(notes  ? { notes: sanitize(notes, 500) } : {}),
  }
  writeData('appointments.json', appointments)
  res.json(appointments[idx])
})

router.delete('/:id', authenticate, adminOnly, (req, res) => {
  const appointments = readData('appointments.json')
  const filtered = appointments.filter((a) => a.id !== req.params.id)
  if (filtered.length === appointments.length) return res.status(404).json({ message: 'Appointment not found' })
  writeData('appointments.json', filtered)
  res.json({ message: 'Appointment deleted' })
})

export default router
