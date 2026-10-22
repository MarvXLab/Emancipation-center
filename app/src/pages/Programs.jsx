import { useRef, useEffect } from 'react'
import ScrollReveal from '../components/ScrollReveal'

const WEEKLY = [
  {
    day: 'Monday',
    short: 'MON',
    dayIndex: 1,
    programs: [
      {
        title: 'Bible Study',
        time: '6:00 PM',
        endTime: '8:00 PM',
        desc: 'An in-depth study of the scriptures to deepen your understanding of God\'s word and strengthen your faith walk.',
        location: 'Main Auditorium',
        leader: 'Pastor Emmanuel',
      },
    ],
  },
  {
    day: 'Tuesday',
    short: 'TUE',
    dayIndex: 2,
    programs: [
      {
        title: 'Deliverance Program',
        time: '8:00 AM',
        endTime: '12:00 PM',
        desc: 'A powerful time of prayer, deliverance and spiritual breakthrough. Come expecting a move of God in your life.',
        location: 'Main Auditorium',
        leader: 'Pastor Emmanuel',
      },
    ],
  },
  {
    day: 'Wednesday',
    short: 'WED',
    dayIndex: 3,
    programs: [],
  },
  {
    day: 'Thursday',
    short: 'THU',
    dayIndex: 4,
    programs: [
      {
        title: 'Women Prayer Meeting',
        time: '6:00 PM',
        endTime: '7:30 PM',
        desc: 'A dedicated prayer gathering for the women of CAC Emancipation Center. A time of intercession, fellowship and encouragement.',
        location: 'Prayer Hall',
        leader: 'Women\'s Ministry',
      },
    ],
  },
  {
    day: 'Friday',
    short: 'FRI',
    dayIndex: 5,
    programs: [
      {
        title: 'Night Vigil',
        time: '11:30 PM',
        endTime: '3:00 AM',
        desc: 'An all-night prayer and worship session. Come tarry before the Lord and experience His presence in a powerful way.',
        location: 'Main Auditorium',
        leader: 'Prayer Team',
      },
    ],
  },
  {
    day: 'Saturday',
    short: 'SAT',
    dayIndex: 6,
    programs: [],
  },
  {
    day: 'Sunday',
    short: 'SUN',
    dayIndex: 0,
    programs: [
      {
        title: 'Sunday Service',
        time: '8:00 AM',
        endTime: '12:00 PM',
        desc: 'Our main weekly worship service. Come and experience spirit-filled praise, powerful preaching and the presence of God.',
        location: 'Main Auditorium',
        leader: 'Pastor Emmanuel',
      },
    ],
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

const UPCOMING = [
  {
    id: 1,
    title: 'Annual Convention 2025',
    date: '2025-01-10',
    endDate: '2025-01-12',
    time: '9:00 AM',
    location: 'Main Auditorium',
    desc: 'A three-day convention of worship, teaching and fellowship.',
    featured: true,
  },
  {
    id: 2,
    title: 'Youth Summit 2025',
    date: '2025-01-24',
    time: '10:00 AM',
    location: 'Youth Hall',
    desc: 'Empowering the next generation with purpose and vision.',
    featured: true,
  },
  {
    id: 3,
    title: 'Marriage Enrichment Seminar',
    date: '2025-02-07',
    time: '9:00 AM',
    location: 'Conference Room A',
    desc: 'Building stronger homes through godly principles.',
    featured: false,
  },
  {
    id: 4,
    title: 'Women of Virtue Conference',
    date: '2025-02-21',
    time: '10:00 AM',
    location: 'Main Auditorium',
    desc: 'A gathering of women to celebrate, encourage and equip one another.',
    featured: false,
  },
]

function formatUpcomingDate(dateStr, endDateStr) {
  const date = new Date(dateStr)
  if (endDateStr) {
    const end = new Date(endDateStr)
    return `${date.toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}`
  }
  return date.toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

export default function Programs() {
  const todayIndex = new Date().getDay()
  const scrollRef = useRef(null)
  const todayRef = useRef(null)

  useEffect(() => {
    if (todayRef.current && scrollRef.current) {
      const container = scrollRef.current
      const card = todayRef.current
      const offset = card.offsetLeft - container.offsetWidth / 2 + card.offsetWidth / 2
      container.scrollTo({ left: offset, behavior: 'smooth' })
    }
  }, [])

  return (
    <main className="pt-16 min-h-screen bg-white overflow-hidden">

      {/* Hero */}
      <section className="relative py-20 px-4 bg-dark overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1200&q=80)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <ScrollReveal animation="fade-up">
            <span className="tag border border-gold/40 bg-transparent text-gold-light">Stay Connected</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4">Programs & Announcements</h1>
            <div className="w-16 h-1 bg-gold rounded-full mx-auto mt-4" />
            <p className="text-white/70 mt-4 max-w-xl mx-auto">
              Stay up to date with everything happening at CAC Emancipation Center.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="py-16 px-4 bg-bg-soft">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="mb-10">
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <span className="tag">Every Week</span>
                <h2 className="section-title mt-3">Weekly Schedule</h2>
                <div className="gold-line" />
              </div>
              <p className="text-muted text-sm">
                Today is{' '}
                <span className="text-gold font-semibold">
                  {new Date().toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric' })}
                </span>
              </p>
            </div>
          </ScrollReveal>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scroll-smooth"
            style={{ scrollbarWidth: 'thin', scrollbarColor: '#C9A84C #F3F0EA' }}
          >
            {WEEKLY.map((item) => {
              const isToday = item.dayIndex === todayIndex
              const hasProgram = item.programs.length > 0

              return (
                <div
                  key={item.day}
                  ref={isToday ? todayRef : null}
                  className={`flex-shrink-0 rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                    isToday
                      ? 'border-gold shadow-xl shadow-gold/20 w-72'
                      : 'border-border hover:border-gold/40 w-56 opacity-80 hover:opacity-100'
                  }`}
                  style={{ minHeight: '280px' }}
                >
                  {/* Day header */}
                  <div className={`px-5 py-4 ${isToday ? 'bg-gold' : 'bg-white border-b border-border'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-xs font-bold tracking-widest uppercase ${isToday ? 'text-white/80' : 'text-muted'}`}>
                          {item.short}
                        </p>
                        <p className={`text-xl font-extrabold leading-tight ${isToday ? 'text-white' : 'text-dark'}`}>
                          {item.day}
                        </p>
                      </div>
                      {isToday && (
                        <span className="bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                          Today
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Programs */}
                  <div className={`p-5 flex flex-col gap-4 h-full ${isToday ? 'bg-white' : 'bg-white'}`}>
                    {hasProgram ? (
                      item.programs.map((prog, i) => (
                        <div key={i} className={`rounded-xl p-4 border ${isToday ? 'border-gold/30 bg-gold/5' : 'border-border bg-bg-soft'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isToday ? 'bg-gold' : 'bg-muted'}`} />
                            <p className={`font-bold text-sm leading-tight ${isToday ? 'text-dark' : 'text-dark'}`}>
                              {prog.title}
                            </p>
                          </div>
                          <p className={`text-xs font-semibold mb-1 ${isToday ? 'text-gold' : 'text-gold'}`}>
                            {prog.time} - {prog.endTime}
                          </p>
                          <p className="text-muted text-xs leading-relaxed mb-2">{prog.desc}</p>
                          <div className="flex flex-col gap-1 pt-2 border-t border-border">
                            <p className="text-xs text-muted">
                              <span className="font-medium text-dark">Location:</span> {prog.location}
                            </p>
                            <p className="text-xs text-muted">
                              <span className="font-medium text-dark">Led by:</span> {prog.leader}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="flex-1 flex items-center justify-center py-8">
                        <p className="text-muted text-sm text-center">No scheduled program</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <p className="text-muted text-xs text-center mt-4">Scroll horizontally to see all days of the week</p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="mb-10">
            <span className="tag">Coming Up</span>
            <h2 className="section-title mt-3">Upcoming Events</h2>
            <div className="gold-line" />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {UPCOMING.map((event, i) => (
              <ScrollReveal key={event.id} animation="fade-up" delay={i * 80}>
                <div className={`card-hover h-full ${event.featured ? 'border-gold/30' : ''}`}>
                  <div className="flex items-start gap-5">
                    <div className={`flex-shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center ${event.featured ? 'bg-gold' : 'bg-bg-soft border border-border'}`}>
                      <span className={`text-xs font-bold leading-none ${event.featured ? 'text-white/80' : 'text-muted'}`}>
                        {new Date(event.date).toLocaleDateString('en-NG', { month: 'short' }).toUpperCase()}
                      </span>
                      <span className={`text-2xl font-extrabold leading-none ${event.featured ? 'text-white' : 'text-dark'}`}>
                        {new Date(event.date).getDate()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      {event.featured && (
                        <span className="text-xs bg-gold text-white px-2 py-0.5 rounded-full font-semibold mb-2 inline-block">Featured</span>
                      )}
                      <h3 className="text-dark font-bold text-lg leading-tight">{event.title}</h3>
                      <p className="text-gold text-sm font-medium mt-1">{formatUpcomingDate(event.date, event.endDate)}</p>
                      <p className="text-muted text-xs mt-0.5">{event.time} &bull; {event.location}</p>
                      <p className="text-muted text-sm mt-3 leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="py-16 px-4 bg-bg-soft">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="mb-10">
            <span className="tag">Notice Board</span>
            <h2 className="section-title mt-3">Announcements</h2>
            <div className="gold-line" />
          </ScrollReveal>

          <div className="space-y-4 max-w-3xl">
            {ANNOUNCEMENTS.map((ann, i) => (
              <ScrollReveal key={ann.id} animation="fade-up" delay={i * 80}>
                <div className="card-hover">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-1 h-full min-h-12 bg-gold rounded-full" />
                      <div>
                        <h3 className="text-dark font-bold">{ann.title}</h3>
                        <p className="text-muted text-sm mt-2 leading-relaxed">{ann.body}</p>
                      </div>
                    </div>
                    <span className="text-muted text-xs whitespace-nowrap flex-shrink-0 bg-bg-soft px-2 py-1 rounded-lg border border-border">
                      {new Date(ann.date).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
