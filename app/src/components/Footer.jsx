import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <img src="/church-logo.png" alt="CAC Emancipation Center" className="w-12 h-12 object-contain" />
            <div>
              <p className="text-white font-bold">CAC Emancipation Center</p>
              <p className="text-gold text-xs font-medium mt-0.5">Where Lives Are Transformed</p>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-sm">
            A community of believers committed to worship, discipleship and impacting lives through the power of the gospel.
          </p>
          <div className="flex gap-3 mt-6">
            {['Facebook', 'Instagram', 'YouTube'].map((s) => (
              <a key={s} href="#" className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-gold hover:text-gold transition-all duration-200 text-xs font-medium">
                {s[0]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-3">
            {[
              { label: 'Home', to: '/' },
              { label: 'Live Church', to: '/live' },
              { label: 'Programs', to: '/programs' },
              { label: 'Appointments', to: '/appointments' },
              { label: 'Books & Store', to: '/books' },
            ].map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="text-white/60 text-sm hover:text-gold transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Service Times</h4>
          <ul className="space-y-3 text-white/60 text-sm">
            <li>Sunday First Service <span className="text-gold block">8:00 AM</span></li>
            <li>Sunday Second Service <span className="text-gold block">10:00 AM</span></li>
            <li>Wednesday Bible Study <span className="text-gold block">6:00 PM</span></li>
            <li>Friday Prayer <span className="text-gold block">6:00 AM</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-xs">
            &copy; {year} CAC Emancipation Center. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">Built with faith and purpose</p>
        </div>
      </div>
    </footer>
  )
}
