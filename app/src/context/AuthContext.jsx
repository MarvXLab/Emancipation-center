import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

// In production VITE_API_URL = https://your-server.onrender.com
// In dev it falls back to '' so Vite proxy handles /api/* → localhost:5000
const API = import.meta.env.VITE_API_URL || ''
axios.defaults.baseURL = API

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('cac_user')
    const token = localStorage.getItem('cac_token')
    if (stored && token) {
      try {
        setUser(JSON.parse(stored))
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      } catch {
        localStorage.removeItem('cac_user')
        localStorage.removeItem('cac_token')
      }
    }
    setLoading(false)
  }, [])

  function persist(userData, token) {
    setUser(userData)
    localStorage.setItem('cac_user', JSON.stringify(userData))
    localStorage.setItem('cac_token', token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    return userData
  }

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password })
    return persist(res.data.user, res.data.token)
  }

  const register = async (name, email, password) => {
    const res = await axios.post('/api/auth/register', { name, email, password })
    return persist(res.data.user, res.data.token)
  }

  const loginWithGoogle = async (credential) => {
    const res = await axios.post('/api/auth/google', { credential })
    return persist(res.data.user, res.data.token)
  }

  const loginWithFacebook = async (accessToken, userID) => {
    const res = await axios.post('/api/auth/facebook', { accessToken, userID })
    return persist(res.data.user, res.data.token)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('cac_user')
    localStorage.removeItem('cac_token')
    delete axios.defaults.headers.common['Authorization']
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
