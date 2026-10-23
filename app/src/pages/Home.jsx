import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import ScrollReveal from '../components/ScrollReveal'

const quickStats = [
  {
    label: 'Sunday Service', time: '8:00 AM – 12:00 PM', sub: 'Main Sanctuary',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gold"><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>),
  },
  {
    label: 'Midweek Service', time: 'Wednesday • 6:00 PM', sub: 'Main Sanctuary',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gold"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>),
  },
  {
    label: 'Night Vigil', time: 'Friday • 11:30 PM – 3:00 AM', sub: 'Online & Physical',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gold"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>),
  },
]

const events = [
  { month: 'APR', day: '26', title: 'Annual Revival Conference', time: '10:00 AM – 4:00 PM', location: 'Main Sanctuary',
    img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600&q=80' },
  { month: 'MAY', day: '03', title: 'Youth Fellowship', time: '2:00 PM – 5:00 PM', location: 'Youth Hall',
    img: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=600&q=80' },
  { month: 'MAY', day: '10', title: 'Marriage Seminar', time: '9:00 AM – 1:00 PM', location: 'Conference Room',
    img: 'https://images.unsplash.com/photo-1438232992991-995b671e4668?w=600&q=80' },
]

const sermons = [
  { title: 'Walking in Faith',      speaker: 'Pastor John Doe', date: 'Apr 20, 2025', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=500&q=80' },
  { title: 'The Power of Prayer',   speaker: 'Pastor John Doe', date: 'Apr 13, 2025', img: 'https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=500&q=80' },
  { title: "Living God's Purpose",  speaker: 'Pastor John Doe', date: 'Apr 06, 2025', img: 'https://images.unsplash.com/photo-1438232992991-995b671e4668?w=500&q=80' },
  { title: 'Overcoming Trials',     speaker: 'Pastor John Doe', date: 'Mar 30, 2025', img: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=500&q=80' },
]

const books = [
  { title: 'The Power of Faith',    price: '₦1,500', img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80' },
  { title: 'Kingdom Living',        price: '₦1,500', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80' },
  { title: 'Destined for More',     price: '₦1,500', img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&q=80' },
  { title: 'Prayer Changes Things', price: '₦1,500', img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80' },
]

const HERO_IMG = 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&q=85'

export default function Home() {
  const [isLive, setIsLive] = useState(false)

  useEffect(() => {
    axios.get('/api/live')
      .then((res) => setIsLive(res.data?.is_live === true))
      .catch(() => {})
  }, [])

  return (
    <main className="overflow-hidden bg-white">

      {/* ── Hero ── */}
      <section className="relative flex items-center" style={{ minHeight: 'clamp(520px, 80vh, 100vh)' }}>
        {/* Base dark bg */}
        <div className="absolute inset-0 bg-[#0B0C1A]" />

        {/* Desktop: right-side photo; Mobile: full-bleed photo behind everything */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat lg:hidden"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        {/* Mobile dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-[#0B0C1A]/75 lg:hidden" />

        {/* Desktop background scene (church crowd) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden lg:block"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1438232992991-995b671e4668?w=1600&q=80)' }}
        />
        <div className="absolute inset-0 hidden lg:block" style={{ background: 'linear-gradient(to right, #0B0C1A 40%, #0B0C1Acc 65%, #0B0C1A55 85%, transparent 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0B0C1A 0%, transparent 40%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 lg:pt-24 lg:pb-20 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left: text */}
          <div>
            <ScrollReveal animation="fade-in">
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-4">
                Welcome to CAC Emancipation Center
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={100}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                A Place to Belong,<br />
                Grow and <span className="text-gold">Make an Impact</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={200}>
              <p className="text-muted mt-5 text-sm sm:text-base leading-relaxed max-w-md">
                We are a family, calling people to know God, grow in faith and make a difference in the world.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={300}>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/live" className="btn-gold px-7 py-3 text-sm font-semibold flex items-center gap-2">
                  {isLive && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
                  {isLive ? 'Watch Live Now' : 'Watch Live'}
                </Link>
                <Link to="/programs" className="btn-ghost px-7 py-3 text-sm font-semibold">Our Beliefs</Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: hero image panel — desktop only */}
          <ScrollReveal animation="slide-left" delay={200}>
            <div className="hidden lg:block relative rounded-2xl overflow-hidden shadow-2xl" style={{ height: '420px' }}>
              <img
                src={HERO_IMG}
                alt="Church worship"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-bold"
                style={{ background: isLive ? 'rgba(239,68,68,0.9)' : 'rgba(26,42,108,0.9)' }}>
                <span className={`w-1.5 h-1.5 rounded-full bg-white ${isLive ? 'animate-pulse' : ''}`} />
                {isLive ? 'LIVE NOW' : 'LIVE SUNDAYS'}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Quick Stats Strip ── */}
      <section className="bg-white border-b border-gray-200 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex divide-x divide-gray-200 min-w-max sm:min-w-0 sm:grid sm:grid-cols-3">
            {quickStats.map((s) => (
              <div key={s.label} className="flex items-center gap-3 py-5 px-6 first:pl-4 last:pr-4 sm:px-10 sm:first:pl-0 sm:last:pr-0 flex-shrink-0">
                <div className="w-11 h-11 rounded-xl bg-[#1a2a6c] flex items-center justify-center flex-shrink-0">
                  {s.icon}
                </div>
                <div>
                  <p className="text-gray-900 text-sm font-bold whitespace-nowrap">{s.label}</p>
                  <p className="text-gray-500 text-xs mt-0.5 whitespace-nowrap">{s.time}</p>
                  <p className="text-gray-500 text-xs whitespace-nowrap">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Upcoming Events</h2>
              <Link to="/programs" className="text-[#1a2a6c] text-xs font-semibold hover:opacity-70 transition-colors">
                View All Events &rarr;
              </Link>
            </div>
          </ScrollReveal>

          {/* Mobile: horizontal scroll row; Desktop: 3-col grid */}
          <div className="flex gap-3 overflow-x-auto pb-2 sm:pb-0 sm:grid sm:grid-cols-3 sm:gap-4"
            style={{ scrollbarWidth: 'none' }}>
            {events.map((e, i) => (
              <ScrollReveal key={e.title} animation="fade-up" delay={i * 80}
                className="flex-shrink-0 w-56 sm:w-auto">
                <div className="relative rounded-2xl overflow-hidden group cursor-pointer" style={{ aspectRatio: '4/5' }}>
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${e.img})` }}
                  />
                  {/* Transparent top, dark bottom for text readability */}
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(10,21,80,0.97) 100%)' }} />
                  <div className="absolute inset-0 z-10 flex flex-col justify-between p-4">
                    <div className="w-11 h-11 bg-[#0d1640]/90 rounded-xl flex flex-col items-center justify-center border border-white/10">
                      <span className="text-gold text-[8px] font-bold leading-none uppercase">{e.month}</span>
                      <span className="text-white text-base font-extrabold leading-none mt-0.5">{e.day}</span>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-xs leading-tight mb-1">{e.title}</h3>
                      <p className="text-white/60 text-[11px]">{e.time}</p>
                      <p className="text-white/60 text-[11px] mb-3">{e.location}</p>
                      <button className="w-full text-center text-[11px] font-semibold text-gold border border-gold/40 rounded-lg py-1.5 hover:bg-gold/15 transition-colors">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Scripture + Featured Sermon ── */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1400&q=85)' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(11,12,26,0.82) 0%, rgba(11,12,26,0.92) 100%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <ScrollReveal animation="slide-right">
            <blockquote>
              <p className="text-white text-xl md:text-2xl font-serif italic leading-relaxed">
                "For I know the plans I have for you, plans to prosper you and not to harm you, plans to give you hope and a future."
              </p>
              <cite className="text-gold text-sm font-semibold mt-5 block not-italic">— Jeremiah 29:11</cite>
              <Link to="/live" className="inline-block mt-6 text-xs font-semibold text-gold border border-gold/30 rounded-lg px-5 py-2.5 hover:bg-gold/10 transition-colors">
                Watch Latest Sermon
              </Link>
            </blockquote>
          </ScrollReveal>

          <ScrollReveal animation="slide-left">
            <div className="bg-[#0d0e1f]/70 border border-border rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:border-gold/30 transition-all duration-300">
              <div className="relative w-36 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400&q=85"
                  alt="Walking in Faith"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-bg/40 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[9px] border-l-bg ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-gold font-semibold uppercase tracking-widest mb-1">Watch Latest Sermon</p>
                <p className="text-white font-bold text-sm leading-tight">Walking in Faith</p>
                <p className="text-muted text-xs mt-1">Pastor John Doe &nbsp;|&nbsp; Apr 20, 2025</p>
              </div>
              <div className="flex-shrink-0 text-gold text-lg">&rsaquo;</div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Previous Messages ── */}
      <section className="py-16 px-4 bg-white" style={{ marginTop: 0 }}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Archive</p>
                <h2 className="text-2xl font-bold text-gray-900">Previous Messages</h2>
              </div>
              <Link to="/live" className="text-[#1a2a6c] text-xs font-semibold hover:opacity-70 transition-colors">
                View All &rarr;
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sermons.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 70}>
                <div className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 hover:border-gold/40 hover:shadow-md transition-all duration-200 bg-white">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-[#0B0C1A] ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-gray-900 font-semibold text-sm leading-tight mb-1">{s.title}</h3>
                    <p className="text-gray-500 text-xs">{s.speaker} &bull; {s.date}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Books ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Resources</p>
                <h2 className="text-2xl font-bold text-gray-900">Featured Books</h2>
              </div>
              <Link to="/books" className="text-[#1a2a6c] text-xs font-semibold hover:opacity-70 transition-colors">
                View All Books &rarr;
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {books.map((b, i) => (
              <ScrollReveal key={b.title} animation="fade-up" delay={i * 70}>
                <div className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 hover:border-gold/40 hover:shadow-md transition-all duration-200 bg-white">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img
                      src={b.img}
                      alt={b.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}
                    />
                    <div className="w-full h-full bg-[#1a2a6c] items-center justify-center hidden absolute inset-0">
                      <img src="/book.png" alt="book" className="w-12 h-12 object-contain opacity-40" />
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="text-gray-900 font-semibold text-xs leading-tight mb-2">{b.title}</h3>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-gold font-bold text-sm">{b.price}</span>
                      <Link to="/books" className="w-full text-center bg-gold text-bg text-[11px] font-semibold py-1.5 rounded-lg hover:bg-gold-dark transition-colors">Order Now</Link>
                    </div>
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
