import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { v4 as uuid } from 'uuid'
import { SECRET } from '../middleware/auth.js'
import { sql } from '../db.js'

const router = Router()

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

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields are required' })

    const existing = await sql`SELECT id FROM users WHERE email = ${email} LIMIT 1`
    if (existing.length) return res.status(409).json({ message: 'An account with this email already exists' })

    const hashed = await bcrypt.hash(password, 10)
    const id = uuid()
    const [user] = await sql`
      INSERT INTO users (id, name, email, password, role, provider)
      VALUES (${id}, ${name.trim()}, ${email.toLowerCase().trim()}, ${hashed}, 'user', 'email')
      RETURNING id, name, email, role
    `
    res.status(201).json({ token: signToken(user), user: safeUser(user) })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })

    const [user] = await sql`SELECT * FROM users WHERE email = ${email.toLowerCase().trim()} LIMIT 1`
    if (!user || !user.password) return res.status(401).json({ message: 'Invalid email or password' })

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(401).json({ message: 'Invalid email or password' })

    res.json({ token: signToken(user), user: safeUser(user) })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/google', async (req, res) => {
  try {
    const { credential } = req.body
    if (!credential || typeof credential !== 'string') return res.status(400).json({ message: 'Google credential required' })

    const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`)
    const payload = await verifyRes.json()

    if (!verifyRes.ok || payload.error) return res.status(401).json({ message: 'Invalid Google token' })

    const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID
    if (GOOGLE_CLIENT_ID && payload.aud !== GOOGLE_CLIENT_ID) return res.status(401).json({ message: 'Google token audience mismatch' })

    const { sub: googleId, email, name, picture } = payload
    if (!email) return res.status(400).json({ message: 'Could not get email from Google' })

    const normalizedEmail = email.toLowerCase().trim()
    let [user] = await sql`SELECT * FROM users WHERE email = ${normalizedEmail} LIMIT 1`

    if (!user) {
      const [created] = await sql`
        INSERT INTO users (id, name, email, google_id, picture, role, provider)
        VALUES (${uuid()}, ${name || normalizedEmail.split('@')[0]}, ${normalizedEmail}, ${googleId}, ${picture || null}, 'user', 'google')
        RETURNING id, name, email, role
      `
      user = created
    } else if (!user.google_id) {
      await sql`UPDATE users SET google_id = ${googleId}, provider = 'google' WHERE id = ${user.id}`
    }

    res.json({ token: signToken(user), user: safeUser(user) })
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
    const emailToUse = (email || `fb_${facebookId}@facebook.com`).toLowerCase().trim()

    let [user] = await sql`SELECT * FROM users WHERE facebook_id = ${facebookId} OR email = ${emailToUse} LIMIT 1`

    if (!user) {
      const [created] = await sql`
        INSERT INTO users (id, name, email, facebook_id, picture, role, provider)
        VALUES (${uuid()}, ${name || 'Facebook User'}, ${emailToUse}, ${facebookId}, ${picture?.data?.url || null}, 'user', 'facebook')
        RETURNING id, name, email, role
      `
      user = created
    } else if (!user.facebook_id) {
      await sql`UPDATE users SET facebook_id = ${facebookId}, provider = 'facebook' WHERE id = ${user.id}`
    }

    res.json({ token: signToken(user), user: safeUser(user) })
  } catch {
    res.status(500).json({ message: 'Server error during Facebook sign-in' })
  }
})

export default router
