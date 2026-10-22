import { Link } from 'react-router-dom'

const socials = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      {/* Top grid: brand full-width on mobile, 4-col on desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Brand row */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <img src="/church-logo-main.png" alt="CAC Logo" className="h-12 w-auto" />
            <div>
              <p className="text-white font-bold text-sm leading-tight">CAC Emancipation</p>
              <p className="text-gold text-xs font-medium">Center</p>
            </div>
          </div>
          <p className="text-muted text-xs leading-relaxed mb-5 max-w-sm">
            A community of believers committed to worship, discipleship and impacting lives through the power of the gospel.
          </p>
          <div className="flex gap-2">
            {socials.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted hover:border-gold hover:text-gold transition-all duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns: horizontal scroll on mobile, 3-col grid on desktop */}
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-10 sm:grid sm:grid-cols-3 min-w-max sm:min-w-0">

            {/* Quick Links */}
            <div className="min-w-[140px] sm:min-w-0">
              <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest">Quick Links</h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Home',          to: '/' },
                  { label: 'Live Church',   to: '/live' },
                  { label: 'Programs',      to: '/programs' },
                  { label: 'Appointments',  to: '/appointments' },
                  { label: 'Books & Store', to: '/books' },
                ].map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className="text-muted text-sm hover:text-gold transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="min-w-[140px] sm:min-w-0">
              <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest">Resources</h4>
              <ul className="space-y-2.5">
                {['Sermons', 'Bible Study', 'Prayer Requests', 'Give Online', 'Contact Us'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-muted text-sm hover:text-gold transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="min-w-[160px] sm:min-w-0">
              <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest">Contact Us</h4>
              <ul className="space-y-3 text-muted text-sm">
                <li>+234 800 000 0000</li>
                <li>info@cacemancipation.org</li>
                <li className="leading-relaxed">Lagos, Nigeria</li>
              </ul>
              <div className="mt-5 pt-5 border-t border-border">
                <p className="text-muted text-xs mb-1">Sunday Service</p>
                <p className="text-gold text-sm font-semibold">8:00 AM &amp; 10:00 AM</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted text-xs">&copy; {year} CAC Emancipation Center. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="text-muted text-xs hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-muted text-xs hover:text-gold transition-colors">Terms of Service</Link>
            <Link to="/cookies" className="text-muted text-xs hover:text-gold transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
