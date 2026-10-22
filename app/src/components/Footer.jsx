import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <img src="/church-logo.png" alt="CAC Emancipation Center" className="w-10 h-10 object-contain" />
            <div>
              <p className="text-white font-bold text-sm">CAC Emancipation Center</p>
              <p className="text-gold text-xs">Where Lives Are Transformed</p>
            </div>
          </div>
          <p className="text-muted text-sm leading-relaxed max-w-sm">
            A community of believers committed to worship, discipleship and impacting lives through the power of the gospel.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { label: 'Home', to: '/' },
              { label: 'Live Church', to: '/live' },
              { label: 'Programs', to: '/programs' },
              { label: 'Appointments', to: '/appointments' },
            ].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="text-muted text-sm hover:text-gold transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
          <ul className="space-y-2 text-muted text-sm">
            <li>Sunday Service: 8am and 10am</li>
            <li>Wednesday: 6pm</li>
            <li className="pt-2">
              <a href="mailto:info@cacemancipation.org" className="hover:text-gold transition-colors">
                info@cacemancipation.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted text-xs">
            &copy; {year} CAC Emancipation Center. All rights reserved.
          </p>
          <div className="w-8 h-0.5 bg-gold rounded-full" />
        </div>
      </div>
    </footer>
  )
}
