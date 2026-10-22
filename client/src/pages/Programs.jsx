import ScrollReveal from '../components/ScrollReveal'

const announcements = [
  { title: 'Church Renovation Update', date: 'Dec 18, 2024', body: 'Phase two of our auditorium renovation is now complete. The new sound system and lighting have been installed. We thank everyone who contributed to this project.' },
  { title: 'New Midweek Service Venue', date: 'Dec 10, 2024', body: 'Starting January 2025, our Wednesday Bible Study will hold in the newly completed fellowship hall. Capacity has been expanded to accommodate more members.' },
  { title: 'Scholarship Applications Open', date: 'Dec 5, 2024', body: 'The CAC Emancipation Center scholarship fund is now accepting applications for the 2025 academic year. Eligible candidates should visit the church office.' },
]

const programs = [
  { title: 'Annual Convention 2025', date: 'Jan 10 to 12', month: 'JAN', day: '10', category: 'Convention', desc: 'Three days of intensive worship, teaching and fellowship with ministers from across the nation.' },
  { title: 'Youth Summit', date: 'Jan 24', month: 'JAN', day: '24', category: 'Youth', desc: 'A one-day summit designed to empower young people with purpose, vision and practical life skills.' },
  { title: 'Marriage Enrichment Seminar', date: 'Feb 7', month: 'FEB', day: '07', category: 'Family', desc: 'A seminar for couples at all stages of marriage, focused on building stronger homes through godly principles.' },
  { title: 'Healing and Deliverance Service', date: 'Feb 14', month: 'FEB', day: '14', category: 'Special Service', desc: 'A special service dedicated to prayer for healing, deliverance and restoration.' },
  { title: 'Women in Ministry Conference', date: 'Mar 8', month: 'MAR', day: '08', category: 'Women', desc: 'Celebrating and equipping women in ministry and leadership across all spheres of life.' },
  { title: 'Easter Celebration', date: 'Apr 18 to 20', month: 'APR', day: '18', category: 'Celebration', desc: 'A three-day celebration of the resurrection of Jesus Christ with special services and activities.' },
]

const categoryColors = {
  Convention: 'text-purple-400 bg-purple-400/10',
  Youth: 'text-blue-400 bg-blue-400/10',
  Family: 'text-pink-400 bg-pink-400/10',
  'Special Service': 'text-gold bg-gold/10',
  Women: 'text-rose-400 bg-rose-400/10',
  Celebration: 'text-green-400 bg-green-400/10',
}

export default function Programs() {
  return (
    <main className="pt-16 overflow-hidden">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Stay Updated</span>
            <h1 className="section-title mt-3">Programs and Announcements</h1>
            <div className="gold-line mx-auto" />
            <p className="text-muted mt-4 max-w-xl mx-auto">
              Stay connected with everything happening at CAC Emancipation Center.
            </p>
          </ScrollReveal>

          <div className="mb-20">
            <ScrollReveal animation="fade-up" className="mb-8">
              <h2 className="text-white font-bold text-2xl">Upcoming Programs</h2>
              <div className="w-10 h-0.5 bg-gold rounded-full mt-2" />
            </ScrollReveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((p, i) => (
                <ScrollReveal key={p.title} animation="fade-up" delay={i * 80}>
                  <div className="card group hover:border-gold/40 transition-all duration-300 h-full flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 w-14 h-14 bg-gold/10 border border-gold/30 rounded-xl flex flex-col items-center justify-center">
                        <span className="text-gold text-xs font-bold">{p.month}</span>
                        <span className="text-white text-lg font-extrabold leading-none">{p.day}</span>
                      </div>
                      <div>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${categoryColors[p.category] || 'text-gold bg-gold/10'}`}>
                          {p.category}
                        </span>
                        <h3 className="text-white font-semibold mt-1">{p.title}</h3>
                        <p className="text-muted text-xs mt-0.5">{p.date}</p>
                      </div>
                    </div>
                    <p className="text-muted text-sm leading-relaxed flex-1">{p.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div>
            <ScrollReveal animation="fade-up" className="mb-8">
              <h2 className="text-white font-bold text-2xl">Announcements</h2>
              <div className="w-10 h-0.5 bg-gold rounded-full mt-2" />
            </ScrollReveal>
            <div className="space-y-5 max-w-3xl">
              {announcements.map((a, i) => (
                <ScrollReveal key={a.title} animation="slide-right" delay={i * 100}>
                  <div className="card hover:border-gold/40 transition-all duration-300">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="text-white font-semibold">{a.title}</h3>
                      <span className="text-muted text-xs flex-shrink-0">{a.date}</span>
                    </div>
                    <p className="text-muted text-sm leading-relaxed">{a.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
