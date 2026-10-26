import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || ''
axios.defaults.baseURL = API
// FIX: Always send cookies — the httpOnly cookie is the sole auth mechanism
axios.defaults.withCredentials = true

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Restore cached profile immediately for instant UI render
    const stored = localStorage.getItem('cac_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch { localStorage.removeItem('cac_user') }
    }
    // Re-validate session against server — syncs role changes without requiring re-login
    // If the cookie is gone or role changed, this corrects the local state
    axios.get('/api/auth/me')
      .then((res) => persist(res.data.user))
      .catch(() => {
        // Cookie expired or invalid — clear stale local profile
        setUser(null)
        localStorage.removeItem('cac_user')
      })
      .finally(() => setLoading(false))
  }, [])

  // FIX: persist only stores user profile, never the token
  function persist(userData) {
    setUser(userData)
    localStorage.setItem('cac_user', JSON.stringify(userData))
    return userData
  }

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password })
    return persist(res.data.user)
  }

  const register = async (name, email, password) => {
    const res = await axios.post('/api/auth/register', { name, email, password })
    return persist(res.data.user)
  }

  const loginWithGoogle = async (credential) => {
    const res = await axios.post('/api/auth/google', { credential })
    return persist(res.data.user)
  }

  const loginWithFacebook = async (accessToken, userID) => {
    const res = await axios.post('/api/auth/facebook', { accessToken, userID })
    return persist(res.data.user)
  }

  const logout = async () => {
    try { await axios.post('/api/auth/logout') } catch { /* ignore */ }
    setUser(null)
    localStorage.removeItem('cac_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, loginWithGoogle, loginWithFacebook, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
