import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('cac_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch { localStorage.removeItem('cac_user') }
    }
    setLoading(false)
  }, [])

  const persist = (userData) => {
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

  const loginWithGoogle = () => {
    window.location.href = '/api/auth/google'
  }

  const loginWithFacebook = () => {
    window.location.href = '/api/auth/facebook'
  }

  const handleOAuthCallback = (userData) => {
    return persist(userData)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('cac_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, loginWithGoogle, loginWithFacebook, handleOAuthCallback, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
