import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Modal that pops up when user tries to sign up via Google or Facebook
function TermsModal({ provider, onAccept, onDecline }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onDecline} />
      <div className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-sm z-10">
        <div className="flex items-center gap-3 mb-4">
          {provider === 'google' ? (
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" className="w-5 h-5">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-[#1877F2] flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </div>
          )}
          <div>
            <h3 className="text-white font-bold text-base">Before you continue</h3>
            <p className="text-muted text-xs">
              Signing up with {provider === 'google' ? 'Google' : 'Facebook'}
            </p>
          </div>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-5">
          By creating an account you agree to our{' '}
          <Link to="/terms" target="_blank" className="text-gold hover:underline font-semibold">
            Terms and Conditions
          </Link>{' '}
          and{' '}
          <Link to="/privacy" target="_blank" className="text-gold hover:underline font-semibold">
            Privacy Policy
          </Link>
          . Your data will be handled in accordance with our privacy practices.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onDecline}
            className="flex-1 py-2.5 rounded-xl border border-border text-muted text-sm font-semibold hover:border-gold/40 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onAccept}
            className="flex-1 btn-gold text-center"
          >
            I Agree
          </button>
        </div>
      </div>
    </div>
  )
}

export default function CreateAccount() {
  const [form, setForm]         = useState({ name: '', email: '', password: '', confirm: '' })
  const [agreed, setAgreed]     = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [oauthLoading, setOauthLoading] = useState('')
  const [termsModal, setTermsModal]     = useState(null) // 'google' | 'facebook' | null
  const { register, loginWithGoogle, loginWithFacebook } = useAuth()
  const navigate   = useNavigate()
  const location   = useLocation()
  const from       = location.state?.from?.pathname || '/books'
  const googleBtnRef = useRef(null)

  useEffect(() => {
    if (!window.google) return
    window.google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID',
      callback: (response) => {
        // Store credential temporarily, show terms modal first
        window._pendingGoogleCredential = response.credential
        setTermsModal('google')
      },
    })
    window.google.accounts.id.renderButton(googleBtnRef.current, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      width: googleBtnRef.current?.offsetWidth || 320,
      text: 'signup_with',
    })
  }, [])

  const handleTermsAccept = async () => {
    const provider = termsModal
    setTermsModal(null)
    setError('')
    setOauthLoading(provider)

    try {
      if (provider === 'google') {
        const credential = window._pendingGoogleCredential
        window._pendingGoogleCredential = null
        await loginWithGoogle(credential)
      } else {
        await new Promise((resolve, reject) => {
          window.FB.login(async (response) => {
            if (response.authResponse) {
              try {
                await loginWithFacebook(response.authResponse.accessToken, response.authResponse.userID)
                resolve()
              } catch (e) { reject(e) }
            } else {
              reject(new Error('Facebook login was cancelled.'))
            }
          }, { scope: 'public_profile,email' })
        })
      }
      navigate(from, { replace: true })
    } catch (err) {
      setError(err?.message || `${provider === 'google' ? 'Google' : 'Facebook'} sign-up failed. Please try again.`)
    } finally {
      setOauthLoading('')
    }
  }

  const handleFacebook = () => {
    if (!window.FB) { setError('Facebook SDK not loaded. Please refresh.'); return }
    setTermsModal('facebook')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!agreed) { setError('Please agree to the Terms and Conditions to continue'); return }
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
    <main className="min-h-screen bg-bg flex items-center justify-center px-4 pt-14 pb-10">
      {termsModal && (
        <TermsModal
          provider={termsModal}
          onAccept={handleTermsAccept}
          onDecline={() => { setTermsModal(null); window._pendingGoogleCredential = null }}
        />
      )}

      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-7">
          <img src="/church-logo-main.png" alt="CAC Logo" className="h-14 w-auto mb-3" />
          <h1 className="text-xl font-bold text-white">Create Your Account</h1>
          <p className="text-muted text-xs mt-1">Join for orders, appointments and more</p>
        </div>

        <div className="card space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-3 py-2.5 rounded-lg">
              {error}
            </div>
          )}

          {/* Google button rendered by SDK */}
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

            {/* Terms checkbox */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative flex-shrink-0 mt-0.5">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-150 ${
                  agreed ? 'bg-gold border-gold' : 'border-border group-hover:border-gold/50'
                }`}>
                  {agreed && (
                    <svg className="w-2.5 h-2.5 text-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-muted text-xs leading-relaxed">
                I agree to the{' '}
                <Link to="/terms" target="_blank" onClick={(e) => e.stopPropagation()} className="text-gold hover:underline font-semibold">
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link to="/privacy" target="_blank" onClick={(e) => e.stopPropagation()} className="text-gold hover:underline font-semibold">
                  Privacy Policy
                </Link>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full text-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center text-muted text-xs">
            Already have an account?{' '}
            <Link to="/signin" state={{ from: location.state?.from }} className="text-gold font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
