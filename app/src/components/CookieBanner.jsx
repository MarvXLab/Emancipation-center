import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cac_cookie_consent')
    if (!consent) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('cac_cookie_consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('cac_cookie_consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto bg-[#0B0C1A] border border-[#1E2040] rounded-2xl p-5 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Cookie icon */}
        <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
          <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
            <path d="M8.5 8.5v.01" />
            <path d="M16 15.5v.01" />
            <path d="M12 12v.01" />
          </svg>
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-semibold mb-1">We use cookies</p>
          <p className="text-gray-400 text-xs leading-relaxed">
            We use cookies to enhance your experience, analyse site traffic, and personalise content. By clicking "Accept", you consent to our use of cookies.{' '}
            <Link to="/cookies" className="text-gold hover:underline">Cookie Policy</Link>
            {' '}&bull;{' '}
            <Link to="/privacy" className="text-gold hover:underline">Privacy Policy</Link>
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={decline}
            className="text-xs text-gray-400 hover:text-white border border-[#1E2040] hover:border-gray-500 px-4 py-2 rounded-lg transition-all duration-200"
          >
            Decline
          </button>
          <button
            onClick={accept}
            className="btn-gold text-xs px-5 py-2"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}
