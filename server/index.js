import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import { rateLimit } from 'express-rate-limit'
import settingsRoutes from './routes/settings.js'
import complaintsRoutes from './routes/complaints.js'
import paymentsRoutes from './routes/payments.js'
import authRoutes from './routes/auth.js'
import booksRoutes from './routes/books.js'
import appointmentsRoutes from './routes/appointments.js'
import adminRoutes from './routes/admin.js'
import ordersRoutes from './routes/orders.js'
import liveRoutes from './routes/live.js'
import sermonsRoutes from './routes/sermons.js'
import bannersRoutes from './routes/banners.js'
import eventsRoutes from './routes/events.js'
import { initDb } from './db.js'

const app = express()
const PORT = process.env.PORT || 5000

// Trust the first proxy (Render's load balancer) so rate limiters
// see the real client IP from X-Forwarded-For, not the shared proxy IP
app.set('trust proxy', 1)

// Security headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  // Allow popups (Google OAuth) to postMessage back to the opener
  crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc:  ["'self'"],
      styleSrc:   ["'self'", "'unsafe-inline'"],
      imgSrc:     ["'self'", 'data:', 'https:'],
      connectSrc: ["'self'"],
      frameSrc:   ["'none'"],
      objectSrc:  ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
}))

// Explicit allowed origins from env + always allow localhost dev
const explicitOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((o) => o.trim())
  : []

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true)
    // FIX: Restrict localhost to specific dev ports only
    const allowedLocalPorts = ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173', 'http://127.0.0.1:3000']
    if (allowedLocalPorts.includes(origin)) return callback(null, true)
    if (explicitOrigins.includes(origin)) return callback(null, true)
    callback(new Error(`CORS: origin ${origin} not allowed`))
  },
  credentials: true,
}))

// Webhook needs raw body for HMAC verification — must be before express.json()
app.use('/api/payments/webhook', express.raw({ type: 'application/json' }))
app.use('/api/payments', paymentsRoutes)

app.use(cookieParser())

// Image upload routes get 5mb, everything else gets 100kb
app.use('/api/events',  express.json({ limit: '5mb' }))
app.use('/api/banners', express.json({ limit: '5mb' }))
app.use('/api/admin',   express.json({ limit: '5mb' }))
app.use(express.json({ limit: '100kb' }))

// Rate limiters
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'Too many attempts, please try again in 15 minutes' },
  standardHeaders: true,
  legacyHeaders: false,
})

const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 120,
  message: { message: 'Too many requests' },
  standardHeaders: true,
  legacyHeaders: false,
})

app.use('/api/auth', authLimiter, authRoutes)
app.use('/api/books', apiLimiter, booksRoutes)
app.use('/api/appointments', apiLimiter, appointmentsRoutes)
app.use('/api/admin', apiLimiter, adminRoutes)
app.use('/api/orders', apiLimiter, ordersRoutes)
app.use('/api/live', apiLimiter, liveRoutes)
app.use('/api/events',   apiLimiter, eventsRoutes)
app.use('/api/sermons',  apiLimiter, sermonsRoutes)
app.use('/api/banners',  apiLimiter, bannersRoutes)
app.use('/api/complaints', apiLimiter, complaintsRoutes)
app.use('/api/settings', apiLimiter, settingsRoutes)

app.get('/api/health', (_, res) => res.json({ status: 'ok' }))

// Keep-alive ping every 10 minutes to prevent Render free tier spin-down
setInterval(async () => {
  try {
    await fetch(`http://localhost:${PORT}/api/health`)
  } catch { /* ignore */ }
}, 10 * 60 * 1000)

initDb()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((err) => { console.error('DB init failed:', err); process.exit(1) })
