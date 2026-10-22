import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Live Church', to: '/live' },
  { label: 'Books', to: '/books' },
  { label: 'Appointments', to: '/appointments' },
  { label: 'Programs', to: '/programs' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-md border-b border-border shadow-sm'
        : 'bg-white/90 backdrop-blur-sm border-b border-border/50'
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src="/church-logo.png" alt="CAC Emancipation Center" className="w-10 h-10 object-contain" />
          <div className="hidden sm:block">
            <p className="text-dark font-bold text-sm leading-tight">CAC Emancipation</p>
            <p className="text-gold text-xs font-semibold">Center</p>
          </div>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-gold text-sm font-semibold hover:text-gold-dark transition-colors">
                  Admin
                </Link>
              )}
              <span className="text-muted text-sm">{user.name}</span>
              <button onClick={logout} className="text-sm text-muted hover:text-dark transition-colors">
                Sign Out
              </button>
            </>
          ) : (
            <Link to="/signin" className="btn-gold py-2 px-5 text-sm">Sign In</Link>
          )}
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-6 flex flex-col gap-4 shadow-lg">
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `text-base font-medium ${isActive ? 'text-gold' : 'text-dark/70'}`}
            >
              {label}
            </NavLink>
          ))}
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-gold font-semibold">Admin Dashboard</Link>
              )}
              <button onClick={logout} className="text-muted text-left">Sign Out</button>
            </>
          ) : (
            <Link to="/signin" className="btn-gold text-center">Sign In</Link>
          )}
        </div>
      )}
    </header>
  )
}
