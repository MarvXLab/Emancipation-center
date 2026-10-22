import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

const quickStats = [
  { label: 'Sunday Service',       time: '8:00 AM – 12:00 PM',  sub: 'Main Auditorium' },
  { label: 'Bible Study',          time: '6:00 PM – 8:00 PM',   sub: 'Mondays • Main Auditorium' },
  { label: 'Night Vigil',          time: '11:30 PM – 3:00 AM',  sub: 'Fridays • Main Auditorium' },
]

const events = [
  { month: 'APR', day: '26', title: 'Annual Revival Conference', time: '10:00 AM – 4:00 PM', location: 'Main Sanctuary' },
  { month: 'MAY', day: '03', title: 'Youth Fellowship',          time: '2:00 PM – 5:00 PM',  location: 'Youth Hall' },
  { month: 'MAY', day: '10', title: 'Marriage Seminar',          time: '9:00 AM – 1:00 PM',  location: 'Conference Room' },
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

export default function Home() {
  return (
    <main className="overflow-hidden bg-bg">

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center">
        {/* Gradient fallback always visible behind image */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B0C1A] via-[#0F1020] to-[#1A1B35]" />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1438232992991-995b671e4668?w=1600&q=80)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 w-full">
          <div className="max-w-2xl">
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
                <Link to="/live" className="btn-gold px-7 py-3 text-sm font-semibold">Watch Live</Link>
                <Link to="/programs" className="btn-ghost px-7 py-3 text-sm font-semibold">Our Beliefs</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Quick Stats Strip ── */}
      <section className="bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {quickStats.map((s) => (
            <div key={s.label} className="flex items-center gap-4 py-5 sm:px-8 first:pl-0 last:pr-0">
              <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-gold" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">{s.label}</p>
                <p className="text-muted text-xs mt-0.5">{s.time} &bull; {s.sub}</p>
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
              <Link to="/programs" className="text-gold text-xs font-semibold hover:text-gold-dark transition-colors">
                View All &rarr;
              </Link>
            </div>
          </ScrollReveal>

          {/* Always 3 columns on desktop, stack on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {events.map((e, i) => (
              <ScrollReveal key={e.title} animation="fade-up" delay={i * 80}>
                <div className="card-hover group h-full flex flex-col">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-gold/10 border border-gold/20 rounded-xl flex flex-col items-center justify-center">
                      <span className="text-gold text-[10px] font-bold leading-none uppercase">{e.month}</span>
                      <span className="text-white text-xl font-extrabold leading-none mt-0.5">{e.day}</span>
                    </div>
                    <div className="min-w-0 flex-1">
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

      {/* ── Scripture + Featured Sermon (side by side) ── */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1400&q=85)' }}
        />
        <div className="absolute inset-0 bg-bg/85" />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Scripture */}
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

          {/* Featured sermon card */}
          <ScrollReveal animation="slide-left">
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=700&q=85"
                alt="Walking in Faith"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/30 to-transparent flex flex-col justify-end p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
                    <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-bg ml-0.5" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">Walking in Faith</p>
                    <p className="text-muted text-xs">Pastor John Doe &bull; Apr 20, 2025</p>
                  </div>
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
              <Link to="/live" className="text-gold text-xs font-semibold hover:text-gold-dark transition-colors">
                View All &rarr;
              </Link>
            </div>
          </ScrollReveal>

          {/* 4 columns on desktop, 2 on tablet, 1 on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sermons.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 70}>
                <div className="card-hover group cursor-pointer overflow-hidden p-0">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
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
              <Link to="/books" className="text-gold text-xs font-semibold hover:text-gold-dark transition-colors">
                View All Books &rarr;
              </Link>
            </div>
          </ScrollReveal>

          {/* 4 columns on desktop, 2 on mobile — horizontal row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {books.map((b, i) => (
              <ScrollReveal key={b.title} animation="fade-up" delay={i * 70}>
                <div className="card-hover group cursor-pointer overflow-hidden p-0">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={b.img}
                      alt={b.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-sm leading-tight mb-1">{b.title}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-gold font-bold text-sm">{b.price}</span>
                      <Link to="/books" className="text-xs btn-gold py-1.5 px-3">Order Now</Link>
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
