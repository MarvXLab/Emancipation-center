import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import booksRoutes from './routes/books.js'
import appointmentsRoutes from './routes/appointments.js'
import adminRoutes from './routes/admin.js'
import ordersRoutes from './routes/orders.js'
import { initDb } from './db.js'

const app = express()
const PORT = process.env.PORT || 5000

// Explicit allowed origins from env + always allow localhost dev
const explicitOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((o) => o.trim())
  : []

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, Render health checks)
    if (!origin) return callback(null, true)
    // Allow localhost dev
    if (origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1')) {
      return callback(null, true)
    }
    // Allow any Cloudflare Pages subdomain
    if (origin.endsWith('.pages.dev')) return callback(null, true)
    // Allow explicitly listed origins
    if (explicitOrigins.includes(origin)) return callback(null, true)

    callback(new Error(`CORS: origin ${origin} not allowed`))
  },
  credentials: true,
}))

app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/books', booksRoutes)
app.use('/api/appointments', appointmentsRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/orders', ordersRoutes)

app.get('/api/health', (_, res) => res.json({ status: 'ok' }))

initDb()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((err) => { console.error('DB init failed:', err); process.exit(1) })
