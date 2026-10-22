import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'

const PROGRAMS = [
  {
    id: 1,
    title: 'Annual Convention 2025',
    category: 'Convention',
    date: '2025-01-10',
    endDate: '2025-01-12',
    time: '9:00 AM',
    location: 'CAC Emancipation Center Main Auditorium',
    desc: 'A three-day convention of worship, teaching and fellowship. Featuring guest ministers from across the nation. Come expecting a move of God.',
    featured: true,
  },
  {
    id: 2,
    title: 'Youth Summit 2025',
    category: 'Youth',
    date: '2025-01-24',
    time: '10:00 AM',
    location: 'Youth Hall',
    desc: 'Empowering the next generation with purpose, vision and the word of God. A full-day event for young people aged 13 to 35.',
    featured: true,
  },
  {
    id: 3,
    title: 'Marriage Enrichment Seminar',
    category: 'Family',
    date: '2025-02-07',
    time: '9:00 AM',
    location: 'Conference Room A',
    desc: 'Building stronger homes through godly principles. Open to married couples and those preparing for marriage.',
    featured: false,
  },
  {
    id: 4,
    title: 'Women of Virtue Conference',
    category: 'Women',
    date: '2025-02-21',
    time: '10:00 AM',
    location: 'Main Auditorium',
    desc: 'A gathering of women to celebrate, encourage and equip one another in faith and purpose.',
    featured: false,
  },
  {
    id: 5,
    title: 'Men of Valour Retreat',
    category: 'Men',
    date: '2025-03-08',
    time: '8:00 AM',
    location: 'Retreat Centre',
    desc: 'A weekend retreat for men to reconnect with God, strengthen their faith and build brotherhood.',
    featured: false,
  },
  {
    id: 6,
    title: 'Easter Celebration Service',
    category: 'Special Service',
    date: '2025-04-20',
    time: '8:00 AM',
    location: 'Main Auditorium',
    desc: 'Join us as we celebrate the resurrection of our Lord Jesus Christ with special worship and ministration.',
    featured: false,
  },
]

const ANNOUNCEMENTS = [
  {
    id: 1,
    title: 'New Service Time Update',
    date: '2025-01-05',
    body: 'Please note that our Sunday second service has been moved from 10:00 AM to 10:30 AM effective from January 12, 2025.',
  },
  {
    id: 2,
    title: 'Choir Auditions Open',
    date: '2025-01-03',
    body: 'The music department is holding auditions for new choir members every Saturday in January from 2:00 PM to 4:00 PM. All voices welcome.',
  },
  {
    id: 3,
    title: 'Church Library Now Open',
    date: '2024-12-28',
    body: 'Our church library is now open to all members. Visit the library desk after Sunday services to register and borrow books.',
  },
]

const CATEGORIES = ['All', 'Convention', 'Youth', 'Family', 'Women', 'Men', 'Special Service']

function formatDate(dateStr, endDateStr) {
  const date = new Date(dateStr)
  const opts = { month: 'long', day: 'numeric', year: 'numeric' }
  if (endDateStr) {
    const end = new Date(endDateStr)
    return `${date.toLocaleDateString('en-NG', { month: 'long', day: 'numeric' })} - ${end.toLocaleDateString('en-NG', opts)}`
  }
  return date.toLocaleDateString('en-NG', opts)
}

function getDay(dateStr) {
  return new Date(dateStr).getDate()
}

function getMonth(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-NG', { month: 'short' }).toUpperCase()
}

export default function Programs() {
  const [category, setCategory] = useState('All')

  const filtered = PROGRAMS.filter((p) => category === 'All' || p.category === category)
  const featured = filtered.filter((p) => p.featured)
  const regular = filtered.filter((p) => !p.featured)

  return (
    <main className="pt-16 min-h-screen">
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Stay Connected</span>
            <h1 className="section-title mt-3">Programs & Announcements</h1>
            <div className="gold-line mx-auto" />
            <p className="text-muted mt-4 max-w-xl mx-auto">
              Stay up to date with everything happening at CAC Emancipation Center.
            </p>
          </ScrollReveal>

          <div className="flex gap-2 flex-wrap justify-center mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  category === cat
                    ? 'bg-gold text-bg'
                    : 'border border-border text-muted hover:border-gold/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {featured.length > 0 && (
            <div className="mb-12">
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-5">Featured Events</p>
              <div className="grid md:grid-cols-2 gap-6">
                {featured.map((program, i) => (
                  <ScrollReveal key={program.id} animation="fade-up" delay={i * 100}>
                    <div className="card border-gold/20 hover:border-gold/50 transition-all duration-300 h-full">
                      <div className="flex items-start gap-5">
                        <div className="flex-shrink-0 w-16 h-16 bg-gold/10 border border-gold/30 rounded-xl flex flex-col items-center justify-center">
                          <span className="text-gold text-xs font-bold">{getMonth(program.date)}</span>
                          <span className="text-white text-2xl font-extrabold leading-none">{getDay(program.date)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-gold bg-gold/10 px-2 py-0.5 rounded-full">{program.category}</span>
                            <span className="text-xs bg-gold text-bg px-2 py-0.5 rounded-full font-semibold">Featured</span>
                          </div>
                          <h3 className="text-white font-bold text-lg leading-tight">{program.title}</h3>
                          <p className="text-muted text-sm mt-1">{formatDate(program.date, program.endDate)} &bull; {program.time}</p>
                          <p className="text-muted text-xs mt-1">{program.location}</p>
                          <p className="text-muted text-sm mt-3 leading-relaxed">{program.desc}</p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {regular.length > 0 && (
            <div className="mb-16">
              <p className="text-muted text-xs font-semibold tracking-widest uppercase mb-5">Upcoming Programs</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {regular.map((program, i) => (
                  <ScrollReveal key={program.id} animation="fade-up" delay={i * 80}>
                    <div className="card hover:border-gold/40 transition-all duration-300 h-full flex flex-col">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex flex-col items-center justify-center">
                          <span className="text-gold text-xs font-bold leading-none">{getMonth(program.date)}</span>
                          <span className="text-white text-lg font-extrabold leading-none">{getDay(program.date)}</span>
                        </div>
                        <span className="text-xs text-gold bg-gold/10 px-2 py-0.5 rounded-full">{program.category}</span>
                      </div>
                      <h3 className="text-white font-semibold mb-1">{program.title}</h3>
                      <p className="text-muted text-xs mb-2">{program.time} &bull; {program.location}</p>
                      <p className="text-muted text-sm leading-relaxed flex-1">{program.desc}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          <div>
            <ScrollReveal animation="fade-up">
              <div className="flex items-center gap-4 mb-6">
                <p className="text-white font-semibold text-lg">Announcements</p>
                <div className="flex-1 h-px bg-border" />
              </div>
            </ScrollReveal>
            <div className="space-y-4">
              {ANNOUNCEMENTS.map((ann, i) => (
                <ScrollReveal key={ann.id} animation="fade-up" delay={i * 80}>
                  <div className="card hover:border-gold/30 transition-all duration-300">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-white font-semibold">{ann.title}</h3>
                        <p className="text-muted text-sm mt-2 leading-relaxed">{ann.body}</p>
                      </div>
                      <span className="text-muted text-xs whitespace-nowrap flex-shrink-0">
                        {new Date(ann.date).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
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
