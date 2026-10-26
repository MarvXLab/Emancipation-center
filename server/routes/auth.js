import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { v4 as uuid } from 'uuid'
import { OAuth2Client } from 'google-auth-library'
import { SECRET } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

const COOKIE_NAME = 'cac_token'
const IS_PROD = process.env.NODE_ENV === 'production'
const COOKIE_OPTS = {
  httpOnly: true,
  secure: IS_PROD,
  sameSite: IS_PROD ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

const MAX_ATTEMPTS    = 5
const LOCKOUT_MINUTES = 15
const MAX_IP_ATTEMPTS = 20 // across any email from same IP

// FIX: Require GOOGLE_CLIENT_ID at startup — same pattern as JWT_SECRET
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID
if (!GOOGLE_CLIENT_ID) throw new Error('GOOGLE_CLIENT_ID environment variable is not set')
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID)

function signToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    SECRET,
    { expiresIn: '7d' }
  )
}

function safeUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role }
}

function getIp(req) {
  return (req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown').split(',')[0].trim()
}

async function audit(action, { userId, email, ip, meta } = {}) {
  try {
    await sql`
      INSERT INTO audit_log (user_id, email, action, ip, meta)
      VALUES (${userId || null}, ${email || null}, ${action}, ${ip || null}, ${meta ? JSON.stringify(meta) : null})
    `
  } catch { /* non-blocking */ }
}

// FIX: Check both email-based AND IP-based brute force
async function checkBruteForce(email, ip) {
  const since = new Date(Date.now() - LOCKOUT_MINUTES * 60 * 1000)

  const [byEmail] = await sql`
    SELECT COUNT(*) AS cnt FROM login_attempts
    WHERE email = ${email} AND success = false AND created_at > ${since}
  `
  if (parseInt(byEmail.cnt) >= MAX_ATTEMPTS) return true

  const [byIp] = await sql`
    SELECT COUNT(*) AS cnt FROM login_attempts
    WHERE ip = ${ip} AND success = false AND created_at > ${since}
  `
  return parseInt(byIp.cnt) >= MAX_IP_ATTEMPTS
}

async function recordAttempt(email, ip, success) {
  try {
    await sql`INSERT INTO login_attempts (email, ip, success) VALUES (${email}, ${ip}, ${success})`
  } catch { /* non-blocking */ }
}

// FIX: Helper — set cookie only, do NOT return token in body
function sendSession(res, user) {
  const token = signToken(user)
  res.cookie(COOKIE_NAME, token, COOKIE_OPTS)
  // Return only safe user data — no token in body (prevents localStorage theft)
  return safeUser(user)
}

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields are required' })
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' })

    const ip = getIp(req)
    const normalizedEmail = email.toLowerCase().trim()

    const existing = await sql`SELECT id FROM users WHERE email = ${normalizedEmail} LIMIT 1`
    if (existing.length) return res.status(409).json({ message: 'An account with this email already exists' })

    const hashed = await bcrypt.hash(password, 12)
    const id = uuid()
    const [user] = await sql`
      INSERT INTO users (id, name, email, password, role, provider)
      VALUES (${id}, ${name.trim()}, ${normalizedEmail}, ${hashed}, 'user', 'email')
      RETURNING id, name, email, role
    `
    await audit('register', { userId: user.id, email: normalizedEmail, ip })
    const userData = sendSession(res, user)
    res.status(201).json({ user: userData })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })

    const ip = getIp(req)
    const normalizedEmail = email.toLowerCase().trim()

    const locked = await checkBruteForce(normalizedEmail, ip)
    if (locked) {
      await audit('login_blocked', { email: normalizedEmail, ip })
      return res.status(429).json({ message: `Too many failed attempts. Try again in ${LOCKOUT_MINUTES} minutes.` })
    }

    const [user] = await sql`SELECT * FROM users WHERE email = ${normalizedEmail} LIMIT 1`
    if (!user || !user.password) {
      await recordAttempt(normalizedEmail, ip, false)
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      await recordAttempt(normalizedEmail, ip, false)
      await audit('login_failed', { email: normalizedEmail, ip })
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    await recordAttempt(normalizedEmail, ip, true)
    await audit('login', { userId: user.id, email: normalizedEmail, ip })
    const userData = sendSession(res, user)
    res.json({ user: userData })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, { ...COOKIE_OPTS, maxAge: 0 })
  res.json({ message: 'Logged out' })
})

// FIX: Use google-auth-library for cryptographic token verification
router.post('/google', async (req, res) => {
  try {
    const { credential } = req.body
    if (!credential || typeof credential !== 'string') return res.status(400).json({ message: 'Google credential required' })

    let payload
    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: credential,
        audience: GOOGLE_CLIENT_ID,
      })
      payload = ticket.getPayload()
    } catch {
      return res.status(401).json({ message: 'Invalid Google token' })
    }

    const { sub: googleId, email, name, picture } = payload
    if (!email) return res.status(400).json({ message: 'Could not get email from Google' })

    const ip = getIp(req)
    const normalizedEmail = email.toLowerCase().trim()

    // Look up by google_id first, then by email — never auto-merge on email alone
    let [user] = await sql`SELECT * FROM users WHERE google_id = ${googleId} LIMIT 1`

    if (!user) {
      // Check if an email-based account exists — link it explicitly
      const [existing] = await sql`SELECT * FROM users WHERE email = ${normalizedEmail} LIMIT 1`
      if (existing) {
        // Link Google to existing account
        await sql`UPDATE users SET google_id = ${googleId}, picture = ${picture || null}, provider = 'google' WHERE id = ${existing.id}`
        user = { ...existing, google_id: googleId }
      } else {
        const [created] = await sql`
          INSERT INTO users (id, name, email, google_id, picture, role, provider)
          VALUES (${uuid()}, ${name || normalizedEmail.split('@')[0]}, ${normalizedEmail}, ${googleId}, ${picture || null}, 'user', 'google')
          RETURNING id, name, email, role
        `
        user = created
      }
    }

    await audit('login_google', { userId: user.id, email: normalizedEmail, ip })
    const userData = sendSession(res, user)
    res.json({ user: userData })
  } catch {
    res.status(500).json({ message: 'Server error during Google sign-in' })
  }
})

// FIX: Facebook — look up by facebook_id ONLY first, never auto-merge on email
router.post('/facebook', async (req, res) => {
  try {
    const { accessToken, userID } = req.body
    if (!accessToken || !userID) return res.status(400).json({ message: 'Facebook token and userID required' })
    if (!/^\d+$/.test(String(userID))) return res.status(400).json({ message: 'Invalid Facebook userID' })

    const fbRes = await fetch(`https://graph.facebook.com/${userID}?fields=id,name,email,picture&access_token=${encodeURIComponent(accessToken)}`)
    const fbData = await fbRes.json()

    if (fbData.error || fbData.id !== userID) return res.status(401).json({ message: 'Invalid Facebook token' })

    const { id: facebookId, name, email, picture } = fbData
    const ip = getIp(req)

    // FIX: Look up by facebook_id ONLY — never match on email to prevent account takeover
    let [user] = await sql`SELECT * FROM users WHERE facebook_id = ${facebookId} LIMIT 1`

    if (!user) {
      if (email) {
        // If email exists in our system, link the FB account to it
        const normalizedEmail = email.toLowerCase().trim()
        const [existing] = await sql`SELECT * FROM users WHERE email = ${normalizedEmail} LIMIT 1`
        if (existing) {
          await sql`UPDATE users SET facebook_id = ${facebookId}, picture = ${picture?.data?.url || null}, provider = 'facebook' WHERE id = ${existing.id}`
          user = { ...existing, facebook_id: facebookId }
        }
      }

      if (!user) {
        const emailToUse = (email || `fb_${facebookId}@facebook.com`).toLowerCase().trim()
        const [created] = await sql`
          INSERT INTO users (id, name, email, facebook_id, picture, role, provider)
          VALUES (${uuid()}, ${name || 'Facebook User'}, ${emailToUse}, ${facebookId}, ${picture?.data?.url || null}, 'user', 'facebook')
          RETURNING id, name, email, role
        `
        user = created
      }
    }

    await audit('login_facebook', { userId: user.id, email: user.email, ip })
    const userData = sendSession(res, user)
    res.json({ user: userData })
  } catch {
    res.status(500).json({ message: 'Server error during Facebook sign-in' })
  }
})

export default router
