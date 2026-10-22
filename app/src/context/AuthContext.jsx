import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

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

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password })
    const { user: userData, token } = res.data
    setUser(userData)
    localStorage.setItem('cac_user', JSON.stringify(userData))
    localStorage.setItem('cac_token', token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    return userData
  }

  const register = async (name, email, password) => {
    const res = await axios.post('/api/auth/register', { name, email, password })
    const { user: userData, token } = res.data
    setUser(userData)
    localStorage.setItem('cac_user', JSON.stringify(userData))
    localStorage.setItem('cac_token', token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    return userData
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('cac_user')
    localStorage.removeItem('cac_token')
    delete axios.defaults.headers.common['Authorization']
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
