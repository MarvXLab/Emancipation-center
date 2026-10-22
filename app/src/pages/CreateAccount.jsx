import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function CreateAccount() {
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)
  const [oauthLoading, setOauthLoading] = useState('')
  const { register, loginWithGoogle, loginWithFacebook } = useAuth()
  const navigate              = useNavigate()
  const location              = useLocation()
  const from                  = location.state?.from?.pathname || '/books'
  const googleBtnRef          = useRef(null)

  useEffect(() => {
    if (!window.google) return
    window.google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID',
      callback: handleGoogleResponse,
    })
    window.google.accounts.id.renderButton(googleBtnRef.current, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      width: googleBtnRef.current?.offsetWidth || 320,
      text: 'signup_with',
    })
  }, [])

  const handleGoogleResponse = async (response) => {
    setError('')
    setOauthLoading('google')
    try {
      await loginWithGoogle(response.credential)
      navigate(from, { replace: true })
    } catch {
      setError('Google sign-up failed. Please try again.')
    } finally {
      setOauthLoading('')
    }
  }

  const handleFacebook = () => {
    if (!window.FB) { setError('Facebook SDK not loaded. Please refresh.'); return }
    setError('')
    setOauthLoading('facebook')
    window.FB.login(async (response) => {
      if (response.authResponse) {
        try {
          await loginWithFacebook(response.authResponse.accessToken, response.authResponse.userID)
          navigate(from, { replace: true })
        } catch {
          setError('Facebook sign-up failed. Please try again.')
        }
      } else {
        setError('Facebook login was cancelled.')
      }
      setOauthLoading('')
    }, { scope: 'public_profile,email' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    try {
      await register(form.name, form.email, form.password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-bg flex items-center justify-center px-4 pt-14">
      <div className="w-full max-w-sm">

        <div className="flex flex-col items-center mb-7">
          <img src="/church-logo-main.png" alt="CAC Logo" className="h-14 w-auto mb-3" />
          <h1 className="text-xl font-bold text-white">Create Your Account</h1>
          <p className="text-muted text-xs mt-1">Join for orders, appointments and more</p>
        </div>

        <div className="card space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-3 py-2.5 rounded-lg">{error}</div>
          )}

          {/* Google button — rendered by Google SDK */}
          <div ref={googleBtnRef} className="w-full overflow-hidden rounded-lg" />

          {/* Facebook button */}
          <button
            type="button"
            onClick={handleFacebook}
            disabled={oauthLoading === 'facebook'}
            className="w-full flex items-center justify-center gap-3 bg-[#1877F2] hover:bg-[#166FE5] text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 disabled:opacity-60"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            {oauthLoading === 'facebook' ? 'Connecting...' : 'Continue with Facebook'}
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-muted text-xs">or sign up with email</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Full Name</label>
              <input
                type="text" required className="input-field" placeholder="Your full name"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Email Address</label>
              <input
                type="email" required className="input-field" placeholder="you@example.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Password</label>
              <input
                type="password" required className="input-field" placeholder="At least 6 characters"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Confirm Password</label>
              <input
                type="password" required className="input-field" placeholder="Repeat your password"
                value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              />
            </div>
            <button type="submit" disabled={loading} className="btn-gold w-full text-center disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center text-muted text-xs">
            Already have an account?{' '}
            <Link to="/signin" state={{ from: location.state?.from }} className="text-gold font-semibold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </main>
  )
}
