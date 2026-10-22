import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

const services = [
  { title: 'Sunday Worship', desc: 'Spirit-filled worship services every Sunday at 8am and 10am.', icon: '🙏' },
  { title: 'Bible Study', desc: 'Deepen your understanding of scripture every Wednesday at 6pm.', icon: '📖' },
  { title: 'Prayer & Intercession', desc: 'Corporate prayer sessions every Friday morning at 6am.', icon: '✨' },
  { title: 'Youth Ministry', desc: 'A vibrant community for young people to grow in faith and purpose.', icon: '🔥' },
  { title: 'Counselling', desc: 'Professional and pastoral counselling available by appointment.', icon: '💬' },
  { title: 'Community Outreach', desc: 'Serving our community through food drives, health fairs and more.', icon: '❤️' },
]

const sermons = [
  {
    title: 'Walking in Divine Purpose',
    speaker: 'Pastor Emmanuel',
    date: 'Dec 15, 2024',
    duration: '52 min',
    img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600&q=80',
  },
  {
    title: 'The Power of Covenant',
    speaker: 'Pastor Emmanuel',
    date: 'Dec 8, 2024',
    duration: '48 min',
    img: 'https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=600&q=80',
  },
  {
    title: 'Faith That Moves Mountains',
    speaker: 'Pastor Emmanuel',
    date: 'Dec 1, 2024',
    duration: '55 min',
    img: 'https://images.unsplash.com/photo-1438232992991-995b671e4668?w=600&q=80',
  },
]

const events = [
  { title: 'Annual Convention 2025', date: '10', month: 'JAN', desc: 'A three-day convention of worship, teaching and fellowship.' },
  { title: 'Youth Summit', date: '24', month: 'JAN', desc: 'Empowering the next generation with purpose and vision.' },
  { title: 'Marriage Enrichment Seminar', date: '07', month: 'FEB', desc: 'Building stronger homes through godly principles.' },
]

const stats = [
  { value: '20+', label: 'Years of Ministry' },
  { value: '5K+', label: 'Members' },
  { value: '12', label: 'Ministries' },
  { value: '3', label: 'Services Weekly' },
]

export default function Home() {
  return (
    <main className="overflow-hidden">

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center text-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1438232992991-995b671e4668?w=1600&q=90)' }}
        />
        <div className="absolute inset-0 bg-dark/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-transparent to-dark/80" />

        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <ScrollReveal animation="fade-in" duration={800}>
            <span className="inline-block text-gold-light text-sm font-semibold tracking-widest uppercase mb-6 border border-gold-light/40 px-4 py-1.5 rounded-full backdrop-blur-sm bg-white/5">
              Welcome to CAC Emancipation Center
            </span>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={150} duration={900}>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
              A Place of <span className="text-gold-light">Worship</span>,<br />
              Growth and <span className="text-gold-light">Community</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={300} duration={800}>
            <p className="text-white/80 text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
              Experience the transforming power of God in a community that loves, prays and grows together.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={450} duration={800}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/live" className="btn-gold text-center">Watch Live</Link>
              <Link to="/appointments" className="btn-white text-center">Book Appointment</Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-0.5 h-10 bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </section>

      {/* Service Times Strip */}
      <section className="bg-gold py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { label: 'Sunday First Service', time: '8:00 AM' },
            { label: 'Sunday Second Service', time: '10:00 AM' },
            { label: 'Wednesday Bible Study', time: '6:00 PM' },
            { label: 'Friday Prayer', time: '6:00 AM' },
          ].map(({ label, time }) => (
            <div key={label} className="flex items-center gap-3 text-white">
              <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
              <span className="text-sm font-medium">{label}</span>
              <span className="font-bold">{time}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal animation="slide-right">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&q=85"
                  alt="Church congregation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&q=85"
                  alt="Worship"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold/10 rounded-2xl border border-gold/20 hidden md:block" />
            </div>
          </ScrollReveal>

          <ScrollReveal animation="slide-left">
            <div className="md:pl-6">
              <span className="tag">About Us</span>
              <h2 className="section-title mt-4">Who We Are</h2>
              <div className="gold-line" />
              <p className="text-muted mt-6 leading-relaxed">
                CAC Emancipation Center is a Christ-centered church committed to raising disciples who impact their world. Founded on the principles of faith, love and service, we are a multigenerational community where every life matters.
              </p>
              <p className="text-muted mt-4 leading-relaxed">
                Our vision is to see lives transformed by the power of the gospel, families strengthened and communities renewed through the love of Christ.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
                {stats.map(({ value, label }) => (
                  <div key={label} className="text-center p-4 bg-bg-soft rounded-xl border border-border">
                    <p className="text-3xl font-extrabold text-gold">{value}</p>
                    <p className="text-muted text-xs mt-1 leading-tight">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/appointments" className="btn-gold">Get in Touch</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Ministries */}
      <section className="py-24 px-4 bg-bg-soft">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <span className="tag">What We Offer</span>
            <h2 className="section-title mt-4">Our Ministries</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 80}>
                <div className="card-hover group h-full">
                  <div className="text-3xl mb-4">{s.icon}</div>
                  <div className="w-10 h-1 bg-gold rounded-full mb-4 group-hover:w-16 transition-all duration-300" />
                  <h3 className="text-dark font-bold text-lg mb-2">{s.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width image banner */}
      <section className="relative h-80 md:h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=1600&q=85"
          alt="Church worship"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark/60 flex items-center justify-center">
          <ScrollReveal animation="scale-up">
            <blockquote className="text-center px-4 max-w-3xl mx-auto">
              <p className="text-white text-2xl md:text-4xl font-serif italic leading-relaxed">
                "For where two or three gather in my name, there am I with them."
              </p>
              <cite className="text-gold-light text-sm font-semibold mt-4 block not-italic tracking-widest uppercase">
                Matthew 18:20
              </cite>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* Sermons */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <span className="tag">Recent Messages</span>
            <h2 className="section-title mt-4">Latest Sermons</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {sermons.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 100}>
                <div className="card-hover group cursor-pointer overflow-hidden p-0">
                  <div className="relative w-full aspect-video overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-dark/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-lg">
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-l-[14px] border-l-white ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-dark font-bold mb-1 leading-tight">{s.title}</h3>
                    <p className="text-gold text-sm font-medium">{s.speaker}</p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                      <span className="text-muted text-xs">{s.date}</span>
                      <span className="text-muted text-xs">{s.duration}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal animation="fade-up" delay={300} className="text-center mt-10">
            <Link to="/live" className="btn-outline">View All Sermons</Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Events */}
      <section className="py-24 px-4 bg-bg-soft">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <span className="tag">What's Coming</span>
            <h2 className="section-title mt-4">Upcoming Events</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {events.map((e, i) => (
              <ScrollReveal key={e.title} animation="fade-up" delay={i * 100}>
                <div className="card-hover group">
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 w-16 h-16 bg-gold rounded-xl flex flex-col items-center justify-center shadow-md">
                      <span className="text-white text-xs font-bold leading-none">{e.month}</span>
                      <span className="text-white text-2xl font-extrabold leading-none">{e.date}</span>
                    </div>
                    <div>
                      <h3 className="text-dark font-bold mb-2 leading-tight">{e.title}</h3>
                      <p className="text-muted text-sm leading-relaxed">{e.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal animation="fade-up" delay={300} className="text-center mt-10">
            <Link to="/programs" className="btn-outline">View All Programs</Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Give CTA */}
      <section className="relative py-28 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1600&q=85)' }}
        />
        <div className="absolute inset-0 bg-dark/75" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <ScrollReveal animation="fade-up">
            <span className="inline-block text-gold-light text-sm font-semibold tracking-widest uppercase mb-4 border border-gold-light/40 px-4 py-1.5 rounded-full">
              Support the Ministry
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-4 leading-tight">
              Give & Make a Difference
            </h2>
            <p className="text-white/70 mt-6 text-lg max-w-xl mx-auto leading-relaxed">
              Your giving enables us to reach more lives, run our programs and serve our community. Every seed sown is an investment in eternity.
            </p>
            <a
              href="https://paystack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-8 inline-block text-lg px-10 py-4"
            >
              Give Now
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact strip */}
      <section className="py-16 px-4 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-3 gap-8 text-center">
          {[
            { label: 'Visit Us', value: 'CAC Emancipation Center, Lagos, Nigeria', icon: '📍' },
            { label: 'Call Us', value: '+234 800 000 0000', icon: '📞' },
            { label: 'Email Us', value: 'info@cacemancipation.org', icon: '✉️' },
          ].map(({ label, value, icon }) => (
            <ScrollReveal key={label} animation="fade-up">
              <div className="flex flex-col items-center gap-3">
                <span className="text-3xl">{icon}</span>
                <p className="text-dark font-bold">{label}</p>
                <p className="text-muted text-sm">{value}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

    </main>
  )
}
