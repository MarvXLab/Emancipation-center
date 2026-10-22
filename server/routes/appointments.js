import { Router } from 'express'
import { v4 as uuid } from 'uuid'
import { readData, writeData } from '../middleware/fileStore.js'
import { authenticate, adminOnly } from '../middleware/auth.js'

const router = Router()

router.get('/', authenticate, adminOnly, (req, res) => {
  res.json(readData('appointments.json'))
})

router.post('/', (req, res) => {
  const { type, date, time, name, email, phone, message } = req.body
  if (!type || !date || !time || !name || !email || !phone) {
    return res.status(400).json({ message: 'Missing required fields' })
  }
  const appointments = readData('appointments.json')
  const newAppt = {
    id: uuid(),
    type,
    date,
    time,
    name,
    email,
    phone,
    message: message || '',
    status: 'pending',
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
  appointments[idx] = { ...appointments[idx], ...req.body, id: appointments[idx].id }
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
