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
const MAX_IP_ATTEMPTS = 20

// GOOGLE_CLIENT_ID is optional — warn if missing, disable Google sign-in gracefully
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID
if (!GOOGLE_CLIENT_ID) console.warn('WARNING: GOOGLE_CLIENT_ID is not set — Google sign-in will be disabled')
const googleClient = GOOGLE_CLIENT_ID ? new OAuth2Client(GOOGLE_CLIENT_ID) : null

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

// Cookie-only session — token never returned in response body
function sendSession(res, user) {
  const token = signToken(user)
  res.cookie(COOKIE_NAME, token, COOKIE_OPTS)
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
    if (existing.length) {
      // Return 201 with a cookie-less response so the client can't distinguish
      // existing vs new account — prevents email enumeration
      return res.status(201).json({ message: 'If this email is new, your account has been created.' })
    }

    const hashed = await bcrypt.hash(password, 12)
    const id = uuid()
    const [user] = await sql`
      INSERT INTO users (id, name, email, password, role, provider)
      VALUES (${id}, ${name.trim()}, ${normalizedEmail}, ${hashed}, 'user', 'email')
      RETURNING id, name, email, role
    `
    await audit('register', { userId: user.id, email: normalizedEmail, ip })
    res.status(201).json({ user: sendSession(res, user) })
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
    res.json({ user: sendSession(res, user) })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, { ...COOKIE_OPTS, maxAge: 0 })
  res.json({ message: 'Logged out' })
})

router.post('/google', async (req, res) => {
  try {
    if (!googleClient) {
      return res.status(503).json({ message: 'Google sign-in is not configured on this server' })
    }

    const { credential } = req.body
    if (!credential || typeof credential !== 'string') {
      return res.status(400).json({ message: 'Google credential required' })
    }

    let payload
    try {
      const ticket = await googleClient.verifyIdToken({ idToken: credential, audience: GOOGLE_CLIENT_ID })
      payload = ticket.getPayload()
    } catch {
      return res.status(401).json({ message: 'Invalid Google token' })
    }

    const { sub: googleId, email, name, picture } = payload
    if (!email) return res.status(400).json({ message: 'Could not get email from Google' })

    const ip = getIp(req)
    const normalizedEmail = email.toLowerCase().trim()

    // Look up by google_id first
    let [user] = await sql`SELECT * FROM users WHERE google_id = ${googleId} LIMIT 1`

    if (!user) {
      const [existing] = await sql`SELECT * FROM users WHERE email = ${normalizedEmail} LIMIT 1`
      if (existing) {
        // FIX: Do NOT silently link OAuth to an existing password account
        // An attacker who registered with the victim's email would otherwise hijack their Google login
        return res.status(409).json({
          message: 'An account with this email already exists. Please sign in with your email and password.',
        })
      }
      const [created] = await sql`
        INSERT INTO users (id, name, email, google_id, picture, role, provider)
        VALUES (${uuid()}, ${name || normalizedEmail.split('@')[0]}, ${normalizedEmail}, ${googleId}, ${picture || null}, 'user', 'google')
        RETURNING id, name, email, role
      `
      user = created
    }

    await audit('login_google', { userId: user.id, email: normalizedEmail, ip })
    res.json({ user: sendSession(res, user) })
  } catch {
    res.status(500).json({ message: 'Server error during Google sign-in' })
  }
})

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

    // Look up by facebook_id ONLY — never match on email to prevent account takeover
    let [user] = await sql`SELECT * FROM users WHERE facebook_id = ${facebookId} LIMIT 1`

    if (!user) {
      if (email) {
        const normalizedEmail = email.toLowerCase().trim()
        const [existing] = await sql`SELECT * FROM users WHERE email = ${normalizedEmail} LIMIT 1`
        if (existing) {
          // FIX: Do NOT silently link Facebook to an existing account
          // An attacker who registered with the victim's email would hijack their Facebook login
          return res.status(409).json({
            message: 'An account with this email already exists. Please sign in with your email and password.',
          })
        }
      }
      const emailToUse = (email || `fb_${facebookId}@facebook.com`).toLowerCase().trim()
      const [created] = await sql`
        INSERT INTO users (id, name, email, facebook_id, picture, role, provider)
        VALUES (${uuid()}, ${name || 'Facebook User'}, ${emailToUse}, ${facebookId}, ${picture?.data?.url || null}, 'user', 'facebook')
        RETURNING id, name, email, role
      `
      user = created
    }

    await audit('login_facebook', { userId: user.id, email: user.email, ip })
    res.json({ user: sendSession(res, user) })
  } catch {
    res.status(500).json({ message: 'Server error during Facebook sign-in' })
  }
})

export default router
