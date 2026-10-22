import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { v4 as uuid } from 'uuid'
import { readData, writeData } from '../middleware/fileStore.js'
import { SECRET } from '../middleware/auth.js'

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

    const users = readData('users.json')
    if (users.find((u) => u.email === email)) {
      return res.status(409).json({ message: 'An account with this email already exists' })
    }

    const hashed = await bcrypt.hash(password, 10)
    const user = { id: uuid(), name, email, password: hashed, role: 'user', provider: 'email', createdAt: new Date().toISOString() }
    users.push(user)
    writeData('users.json', users)

    res.status(201).json({ token: signToken(user), user: safeUser(user) })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })

    const users = readData('users.json')
    const user = users.find((u) => u.email === email)
    if (!user || !user.password) return res.status(401).json({ message: 'Invalid email or password' })

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(401).json({ message: 'Invalid email or password' })

    res.json({ token: signToken(user), user: safeUser(user) })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
})

// Google OAuth — verify token with Google's tokeninfo endpoint (prevents forged tokens)
router.post('/google', async (req, res) => {
  try {
    const { credential } = req.body
    if (!credential || typeof credential !== 'string') {
      return res.status(400).json({ message: 'Google credential required' })
    }

    // Verify with Google's tokeninfo — this validates the signature server-side
    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    )
    const payload = await verifyRes.json()

    if (!verifyRes.ok || payload.error) {
      return res.status(401).json({ message: 'Invalid Google token' })
    }

    // Verify the token was issued for our app
    const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID
    if (GOOGLE_CLIENT_ID && payload.aud !== GOOGLE_CLIENT_ID) {
      return res.status(401).json({ message: 'Google token audience mismatch' })
    }

    const { sub: googleId, email, name, picture } = payload
    if (!email) return res.status(400).json({ message: 'Could not get email from Google' })

    const users = readData('users.json')
    let user = users.find((u) => u.email === email)

    if (!user) {
      user = { id: uuid(), name: name || email.split('@')[0], email, googleId, picture, role: 'user', provider: 'google', createdAt: new Date().toISOString() }
      users.push(user)
      writeData('users.json', users)
    } else if (!user.googleId) {
      user.googleId = googleId
      user.provider = 'google'
      writeData('users.json', users)
    }

    res.json({ token: signToken(user), user: safeUser(user) })
  } catch {
    res.status(500).json({ message: 'Server error during Google sign-in' })
  }
})

// Facebook OAuth — verify token with Facebook Graph API
router.post('/facebook', async (req, res) => {
  try {
    const { accessToken, userID } = req.body
    if (!accessToken || !userID) return res.status(400).json({ message: 'Facebook token and userID required' })

    // Sanitize userID — must be numeric only to prevent path traversal
    if (!/^\d+$/.test(String(userID))) {
      return res.status(400).json({ message: 'Invalid Facebook userID' })
    }

    // Verify token with Facebook Graph API
    const fbRes = await fetch(`https://graph.facebook.com/${userID}?fields=id,name,email,picture&access_token=${encodeURIComponent(accessToken)}`)
    const fbData = await fbRes.json()

    if (fbData.error || fbData.id !== userID) {
      return res.status(401).json({ message: 'Invalid Facebook token' })
    }

    const { id: facebookId, name, email, picture } = fbData
    const emailToUse = email || `fb_${facebookId}@facebook.com`

    const users = readData('users.json')
    let user = users.find((u) => u.facebookId === facebookId || u.email === emailToUse)

    if (!user) {
      user = { id: uuid(), name: name || 'Facebook User', email: emailToUse, facebookId, picture: picture?.data?.url, role: 'user', provider: 'facebook', createdAt: new Date().toISOString() }
      users.push(user)
      writeData('users.json', users)
    } else if (!user.facebookId) {
      user.facebookId = facebookId
      user.provider = 'facebook'
      writeData('users.json', users)
    }

    res.json({ token: signToken(user), user: safeUser(user) })
  } catch {
    res.status(500).json({ message: 'Server error during Facebook sign-in' })
  }
})

export default router
