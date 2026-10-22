import { Router } from 'express'
import { readData } from '../middleware/fileStore.js'
import { authenticate, adminOnly } from '../middleware/auth.js'

const router = Router()

router.get('/stats', authenticate, adminOnly, (req, res) => {
  const books = readData('books.json')
  const appointments = readData('appointments.json')
  const users = readData('users.json')
  const pending = appointments.filter((a) => a.status === 'pending').length

  res.json({
    books: books.length,
    appointments: appointments.length,
    users: users.length,
    pending,
  })
})

export default router
