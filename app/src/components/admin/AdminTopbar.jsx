import { useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const PAGE_TITLES = {
  '/admin':              'Dashboard',
  '/admin/live':         'Live Streaming',
  '/admin/events':       'Events & Programs',
  '/admin/books':        'Book Management',
  '/admin/orders':       'Orders & Transactions',
  '/admin/appointments': 'Appointments',
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function Clock() {
  const now = new Date()
  return (
    <div className="hidden sm:flex flex-col items-end">
      <p className="text-white text-xs font-semibold">
        {now.toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
      </p>
      <p className="text-muted text-[10px]">
        {now.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })} (WAT)
      </p>
    </div>
  )
}

export default function AdminTopbar({ onMenuClick }) {
  const { user } = useAuth()
  const location = useLocation()
  const title = PAGE_TITLES[location.pathname] || 'Admin'
  const firstName = user?.name?.split(' ')[0] || 'Admin'

  return (
    <header className="fixed top-0 left-0 md:left-60 right-0 z-30 h-14 bg-navy/95 backdrop-blur-md border-b border-white/10 flex items-center px-4 gap-4">
      {/* Hamburger — mobile only */}
      <button
        onClick={onMenuClick}
        className="md:hidden text-muted hover:text-white transition-colors flex-shrink-0"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Page title + greeting */}
      <div className="flex-1 min-w-0">
        <p className="text-white font-bold text-sm truncate">{title}</p>
        <p className="text-muted text-[10px] hidden sm:block">
          {getGreeting()}, {firstName}
        </p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4 flex-shrink-0">
        <Clock />
        {/* Scripture badge */}
        <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 max-w-xs">
          <svg className="w-3 h-3 text-gold flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
          </svg>
          <p className="text-white/60 text-[10px] italic truncate">"I can do all things through Christ" — Phil 4:13</p>
        </div>
      </div>
    </header>
  )
}
