import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

const quickStats = [
  { label: 'Sunday Service',   time: '8:00 AM',  sub: 'Main Sanctuary' },
  { label: 'Midweek Service',  time: '6:00 PM',  sub: 'Wednesday' },
  { label: 'Prayer Meeting',   time: '6:00 AM',  sub: 'Online & Physical' },
]

const events = [
  { month: 'APR', day: '26', title: 'Annual Revival Conference', time: '10:00 AM - 4:00 PM', location: 'Main Sanctuary' },
  { month: 'MAY', day: '03', title: 'Youth Fellowship',          time: '2:00 PM - 5:00 PM',  location: 'Youth Hall' },
  { month: 'MAY', day: '10', title: 'Marriage Seminar',          time: '9:00 AM - 1:00 PM',  location: 'Conference Room' },
]

const sermons = [
  { title: 'Walking in Faith',       speaker: 'Pastor John Doe', date: 'Apr 20, 2025', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=500&q=80' },
  { title: 'The Power of Prayer',    speaker: 'Pastor John Doe', date: 'Apr 13, 2025', img: 'https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=500&q=80' },
  { title: 'Living God\'s Purpose',  speaker: 'Pastor John Doe', date: 'Apr 06, 2025', img: 'https://images.unsplash.com/photo-1438232992991-995b671e4668?w=500&q=80' },
  { title: 'Overcoming Trials',      speaker: 'Pastor John Doe', date: 'Mar 30, 2025', img: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=500&q=80' },
]

const books = [
  { title: 'The Power of Faith',    price: '₦15.00', img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80' },
  { title: 'Kingdom Living',        price: '₦15.00', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80' },
  { title: 'Destined for More',     price: '₦15.00', img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&q=80' },
  { title: 'Prayer Changes Things', price: '₦15.00', img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80' },
]

export default function Home() {
  return (
    <main className="overflow-hidden bg-bg">

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1438232992991-995b671e4668?w=1600&q=90)' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 w-full">
          <div className="max-w-xl">
            <ScrollReveal animation="fade-in">
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-4">Welcome to CAC Emancipation Center</p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={100}>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                A Place to Belong,<br />
                Grow and <span className="text-gold">Make an Impact</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={200}>
              <p className="text-muted mt-5 text-sm leading-relaxed max-w-sm">
                We are a family, calling people to know God, find their purpose and make a difference in the world.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={300}>
              <div className="flex gap-3 mt-8">
                <Link to="/live" className="btn-gold px-6 py-2.5">Watch Live</Link>
                <Link to="/appointments" className="btn-ghost px-6 py-2.5">Our Beliefs</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Quick Stats Strip ── */}
      <section className="bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {quickStats.map((s) => (
            <div key={s.label} className="flex items-center gap-4 py-3 sm:py-0 sm:px-8 first:pl-0 last:pr-0">
              <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 rounded-full bg-gold" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">{s.label}</p>
                <p className="text-muted text-xs">{s.time} &bull; {s.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">What's Coming</p>
                <h2 className="text-2xl font-bold text-white">Upcoming Events</h2>
              </div>
              <Link to="/programs" className="text-gold text-xs font-semibold hover:text-gold-dark transition-colors">View All &rarr;</Link>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-4">
            {events.map((e, i) => (
              <ScrollReveal key={e.title} animation="fade-up" delay={i * 80}>
                <div className="card-hover group">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex flex-col items-center justify-center">
                      <span className="text-gold text-xs font-bold leading-none">{e.month}</span>
                      <span className="text-white text-lg font-extrabold leading-none">{e.day}</span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-white font-semibold text-sm leading-tight mb-1">{e.title}</h3>
                      <p className="text-muted text-xs">{e.time}</p>
                      <p className="text-muted text-xs">{e.location}</p>
                    </div>
                  </div>
                  <button className="mt-4 w-full text-center text-xs font-semibold text-gold border border-gold/30 rounded-lg py-2 hover:bg-gold/10 transition-colors">
                    Learn More
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Scripture Quote ── */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1400&q=85)' }} />
        <div className="absolute inset-0 bg-bg/80" />
        <div className="relative z-10 max-w-4xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <ScrollReveal animation="slide-right">
            <blockquote>
              <p className="text-white text-xl md:text-2xl font-serif italic leading-relaxed">
                "For I know the plans I have for you, plans to prosper you and not to harm you, plans to give you hope and a future."
              </p>
              <cite className="text-gold text-sm font-semibold mt-4 block not-italic">Jeremiah 29:11</cite>
            </blockquote>
          </ScrollReveal>
          <ScrollReveal animation="slide-left">
            <div className="rounded-2xl overflow-hidden aspect-video shadow-2xl">
              <img src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=700&q=85" alt="Walking in Faith" className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-bg/80 to-transparent">
                <div>
                  <p className="text-white text-sm font-semibold">Walking in Faith</p>
                  <p className="text-muted text-xs">Pastor John Doe &bull; Apr 20, 2025</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Previous Messages ── */}
      <section className="py-16 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Archive</p>
                <h2 className="text-2xl font-bold text-white">Previous Messages</h2>
              </div>
              <Link to="/live" className="text-gold text-xs font-semibold hover:text-gold-dark transition-colors">View All &rarr;</Link>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sermons.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 70}>
                <div className="card-hover group cursor-pointer overflow-hidden p-0">
                  <div className="relative aspect-video overflow-hidden">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-bg/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-bg ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-sm leading-tight mb-1">{s.title}</h3>
                    <p className="text-muted text-xs">{s.speaker} &bull; {s.date}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Books ── */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Resources</p>
                <h2 className="text-2xl font-bold text-white">Featured Books</h2>
              </div>
              <Link to="/books" className="text-gold text-xs font-semibold hover:text-gold-dark transition-colors">View All Books &rarr;</Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {books.map((b, i) => (
              <ScrollReveal key={b.title} animation="fade-up" delay={i * 70}>
                <div className="card-hover group cursor-pointer overflow-hidden p-0">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={b.img} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-sm leading-tight mb-2">{b.title}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-gold font-bold text-sm">{b.price}</span>
                      <Link to="/books" className="text-xs btn-gold py-1.5 px-3">Add to Cart</Link>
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
