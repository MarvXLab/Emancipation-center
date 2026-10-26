import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// SVG icons for bottom tab bar
function HomeIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  )
}
function BooksIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  )
}
function CalendarIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/>
      <line x1="3" y1="10" x2="21" y2="10"/>
    </svg>
  )
}
function ProgramsIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <line x1="8" y1="6" x2="21" y2="6"/>
      <line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/>
      <line x1="3" y1="6" x2="3.01" y2="6"/>
      <line x1="3" y1="12" x2="3.01" y2="12"/>
      <line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  )
}

function LogoMark() {
  return (
    <div className="flex items-center gap-2.5 flex-shrink-0">
      <img src="/church-logo-main.png" alt="C.A.C Logo" className="h-9 w-auto" />
      <div className="leading-tight">
        <p className="text-white font-bold text-[11px] sm:text-xs whitespace-nowrap">C.A.C Emancipation Center</p>
      </div>
    </div>
  )
}

const desktopLinks = [
  { label: 'Home',         to: '/' },
  { label: 'Live',         to: '/live',         icon: '/live-stream.png' },
  { label: 'Watch',        to: '/watch' },
  { label: 'Books',        to: '/books' },
  { label: 'Appointments', to: '/appointments' },
  { label: 'Programs',     to: '/programs' },
]

const mobileTabLinks = [
  { label: 'Home',         to: '/',              Icon: HomeIcon },
  { label: 'Books',        to: '/books',         Icon: BooksIcon },
  { label: 'Live',         to: '/live',          isCenter: true },
  { label: 'Appointments', to: '/appointments',  Icon: CalendarIcon },
  { label: 'Programs',     to: '/programs',      Icon: ProgramsIcon },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { user, logout }        = useAuth()
  const location                = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      {/* ── Desktop / Tablet top navbar ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-navy backdrop-blur-md border-b border-white/10 shadow-lg' : 'bg-navy/95 backdrop-blur-sm'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-6">

          <Link to="/"><LogoMark /></Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-6 flex-1 justify-center">
            {desktopLinks.map(({ label, to, icon }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/'}
                  className={({ isActive }) => `flex items-center gap-1.5 transition-colors duration-200 text-sm font-medium ${
                    isActive ? 'text-gold font-semibold' : 'text-muted hover:text-white'
                  }`}>
                  {icon
                    ? <img src={icon} alt={label} className="w-4 h-4 object-contain" />
                    : null}
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop right auth */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-xs font-semibold text-gold border border-gold/30 rounded-lg px-3 py-1.5 hover:bg-gold/10 transition-colors">Admin</Link>
                )}
                <Link to="/my-orders" className="text-xs font-medium text-muted border border-border rounded-lg px-3 py-1.5 hover:border-gold/40 hover:text-white transition-colors">My Orders</Link>
                <span className="text-muted text-xs truncate max-w-[100px] border border-border rounded-lg px-3 py-1.5">{user.name}</span>
                <button onClick={logout} className="text-xs font-semibold text-muted border border-border rounded-lg px-3 py-1.5 hover:border-red-400/50 hover:text-red-400 transition-colors">Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/signin" className="text-muted hover:text-white transition-colors text-sm font-medium border border-border rounded-lg px-3 py-1.5 hover:border-gold/40">Sign In</Link>
                <Link to="/create-account" className="btn-gold py-2 px-4">Join Us</Link>
              </>
            )}
          </div>

          {/* Mobile top bar: just logo + auth */}
          <div className="flex md:hidden items-center gap-2 ml-auto">
            {user ? (
              <>
                <Link to="/my-orders" className="text-xs text-muted hover:text-white border border-border rounded-lg px-3 py-1.5">Orders</Link>
                <button onClick={logout} className="text-xs text-muted hover:text-white border border-border rounded-lg px-3 py-1.5">
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/signin" className="text-xs btn-gold py-1.5 px-3">Sign In</Link>
            )}
          </div>
        </nav>
      </header>

      {/* ── Mobile bottom tab bar ── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pointer-events-none">
        <div className="pointer-events-auto bg-navy/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl
          flex items-center justify-around px-2 py-2">
          {mobileTabLinks.map(({ label, to, Icon, isCenter }) => {
            const isActive = to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(to)

            if (isCenter) {
              return (
                <Link key={to} to={to}
                  className="relative -mt-6 flex flex-col items-center">
                  <div className={`w-14 h-14 rounded-full border-4 flex items-center justify-center shadow-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gold border-bg scale-110'
                      : 'bg-[#1a2a6c] border-bg hover:bg-gold/80'
                  }`}>
                    <img src="/live-stream.png" alt="Live" className="w-7 h-7 object-contain" />
                  </div>
                  <span className={`text-[10px] font-semibold mt-1 ${isActive ? 'text-gold' : 'text-muted'}`}>
                    Live
                  </span>
                </Link>
              )
            }

            return (
              <Link key={to} to={to}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 ${
                  isActive ? 'text-gold' : 'text-muted hover:text-white'
                }`}>
                <Icon active={isActive} />
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            )
          })}

          {/* Admin shortcut — only visible to admin users */}
          {user?.role === 'admin' && (
            <Link to="/admin"
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 ${
                location.pathname.startsWith('/admin') ? 'text-gold' : 'text-muted hover:text-white'
              }`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M12 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>
                <path d="M20 21a8 8 0 1 0-16 0"/>
                <circle cx="19" cy="8" r="3" fill="currentColor" stroke="none" className="text-gold"/>
                <path d="M19 6v2m0 2v.01" stroke="currentColor" strokeWidth="2.5"/>
              </svg>
              <span className="text-[10px] font-medium">Admin</span>
            </Link>
          )}
        </div>
      </nav>

      {/* Bottom tab bar raises content via pb-24 in AppShell */}
    </>
  )
}
