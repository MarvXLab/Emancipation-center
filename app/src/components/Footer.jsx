import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <img src="/church-logo.png" alt="CAC Emancipation Center" className="w-10 h-10 object-contain" />
            <div>
              <p className="text-white font-bold text-sm leading-tight">CAC Emancipation</p>
              <p className="text-gold text-xs font-medium">Center</p>
            </div>
          </div>
          <p className="text-muted text-xs leading-relaxed mb-5">
            A community of believers committed to worship, discipleship and impacting lives through the power of the gospel.
          </p>
          <div className="flex gap-2">
            {['f', 'in', 'yt', 'x'].map((s) => (
              <a key={s} href="#" className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted hover:border-gold hover:text-gold transition-all duration-200 text-xs font-bold uppercase">
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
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
        <div>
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
        <div>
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

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted text-xs">&copy; {year} CAC Emancipation Center. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-muted text-xs hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="text-muted text-xs hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
