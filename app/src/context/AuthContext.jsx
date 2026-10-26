import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const API = import.meta.env.VITE_API_URL || ''
axios.defaults.baseURL = API
axios.defaults.withCredentials = true

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

const AuthContext = createContext(null)

// Initialize Google SDK exactly once at module level — avoids the
// "initialize() called multiple times" warning when both SignIn and
// CreateAccount mount in the same session
let googleInitialized = false
function ensureGoogleInit(callback) {
  if (!GOOGLE_CLIENT_ID || !window.google) return
  if (!googleInitialized) {
    window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback })
    googleInitialized = true
  }
}

export function AuthProvider({ children }) {
  const [user, setUser]   = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('cac_user')
    let parsedUser = null
    if (stored) {
      try { parsedUser = JSON.parse(stored) } catch { localStorage.removeItem('cac_user') }
    }

    if (!parsedUser) {
      setLoading(false)
      return
    }

    setUser(parsedUser)
    axios.get('/api/auth/me')
      .then((res) => persist(res.data.user))
      .catch(() => { setUser(null); localStorage.removeItem('cac_user') })
      .finally(() => setLoading(false))
  }, [])

  function persist(userData) {
    setUser(userData)
    localStorage.setItem('cac_user', JSON.stringify(userData))
    return userData
  }

  // Renders the Google button into a ref'd container.
  // Pages call this instead of calling initialize() themselves.
  const renderGoogleButton = useCallback((containerRef, callback, text = 'signin_with') => {
    if (!GOOGLE_CLIENT_ID || !window.google || !containerRef?.current) return
    ensureGoogleInit(callback)
    // Re-render button into the new container (safe to call multiple times)
    window.google.accounts.id.renderButton(containerRef.current, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      width: containerRef.current.offsetWidth || 320,
      text,
    })
  }, [])

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password })
    return persist(res.data.user)
  }

  const register = async (name, email, password) => {
    const res = await axios.post('/api/auth/register', { name, email, password })
    if (!res.data.user) return null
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
    googleInitialized = false // allow re-init after logout
    setUser(null)
    localStorage.removeItem('cac_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, loginWithGoogle, loginWithFacebook, logout, renderGoogleButton }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
