import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { label: 'Home',         to: '/' },
  { label: 'Live',         to: '/live' },
  { label: 'Books',        to: '/books' },
  { label: 'Appointments', to: '/appointments' },
  { label: 'Programs',     to: '/programs' },
]

function LogoMark() {
  const [imgError, setImgError] = useState(false)
  return (
    <div className="flex items-center gap-2.5 flex-shrink-0">
      {!imgError ? (
        <img
          src="/church-logo.png"
          alt="CAC Emancipation Center"
          className="w-8 h-8 object-contain"
          onError={() => setImgError(true)}
        />
      ) : (
        /* Fallback: gold cross shape */
        <div className="w-8 h-8 flex-shrink-0 relative flex items-center justify-center">
          <div className="absolute w-1.5 h-7 bg-gold rounded-sm" />
          <div className="absolute w-5 h-1.5 bg-gold rounded-sm -translate-y-1" />
        </div>
      )}
      <div className="leading-tight">
        <p className="text-white font-bold text-xs">CAC Emancipation</p>
        <p className="text-gold text-xs font-medium">Center</p>
      </div>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout }        = useAuth()
  const location                = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-bg/95 backdrop-blur-md border-b border-border shadow-lg' : 'bg-bg/80 backdrop-blur-sm'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-6">

        <Link to="/">
          <LogoMark />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-6 flex-1 justify-center">
          {navLinks.map(({ label, to }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-gold text-xs font-semibold hover:text-gold-dark transition-colors">Admin</Link>
              )}
              <span className="text-muted text-xs">{user.name}</span>
              <button onClick={logout} className="text-xs text-muted hover:text-white transition-colors">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/signin" className="nav-link">Sign In</Link>
              <Link to="/create-account" className="btn-gold py-2 px-4">Join Us</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 py-5 flex flex-col gap-4">
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `text-sm font-medium ${isActive ? 'text-gold' : 'text-muted'}`}
            >
              {label}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-border flex flex-col gap-3">
            {user ? (
              <>
                {user.role === 'admin' && <Link to="/admin" className="text-gold text-sm font-semibold">Admin Dashboard</Link>}
                <button onClick={logout} className="text-muted text-sm text-left">Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/signin" className="text-muted text-sm">Sign In</Link>
                <Link to="/create-account" className="btn-gold text-center">Join Us</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
