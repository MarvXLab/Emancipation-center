import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

const services = [
  { title: 'Sunday Worship', desc: 'Join us every Sunday for spirit-filled worship services at 8am and 10am.' },
  { title: 'Bible Study', desc: 'Deepen your understanding of scripture every Wednesday at 6pm.' },
  { title: 'Prayer & Intercession', desc: 'Corporate prayer sessions held every Friday morning at 6am.' },
  { title: 'Youth Ministry', desc: 'A vibrant community for young people to grow in faith and purpose.' },
  { title: 'Counselling', desc: 'Professional and pastoral counselling available by appointment.' },
  { title: 'Community Outreach', desc: 'Serving our community through food drives, health fairs and more.' },
]

const sermons = [
  { title: 'Walking in Divine Purpose', speaker: 'Pastor Emmanuel', date: 'Dec 15, 2024', duration: '52 min' },
  { title: 'The Power of Covenant', speaker: 'Pastor Emmanuel', date: 'Dec 8, 2024', duration: '48 min' },
  { title: 'Faith That Moves Mountains', speaker: 'Pastor Emmanuel', date: 'Dec 1, 2024', duration: '55 min' },
]

const events = [
  { title: 'Annual Convention 2025', date: 'Jan 10', month: 'JAN', desc: 'A three-day convention of worship, teaching and fellowship.' },
  { title: 'Youth Summit', date: 'Jan 24', month: 'JAN', desc: 'Empowering the next generation with purpose and vision.' },
  { title: 'Marriage Enrichment Seminar', date: 'Feb 7', month: 'FEB', desc: 'Building stronger homes through godly principles.' },
]

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/80 to-bg z-0" />
        <div
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(ellipse at 50% 40%, #F5C842 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <ScrollReveal animation="fade-in" duration={800}>
            <span className="inline-block text-gold text-sm font-semibold tracking-widest uppercase mb-6 border border-gold/30 px-4 py-1.5 rounded-full">
              Welcome to CAC Emancipation Center
            </span>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={150} duration={800}>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mt-4">
              A Place of{' '}
              <span className="text-gold">Worship</span>,<br />
              Growth and{' '}
              <span className="text-gold">Community</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={300} duration={800}>
            <p className="text-muted text-lg md:text-xl mt-6 max-w-2xl mx-auto leading-relaxed">
              Experience the transforming power of God in a community that loves, prays and grows together.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={450} duration={800}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link to="/live" className="btn-gold text-center">Watch Live</Link>
              <Link to="/appointments" className="btn-outline text-center">Book Appointment</Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-0.5 h-10 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal animation="slide-right">
            <div className="relative">
              <div className="w-full aspect-square max-w-md mx-auto rounded-2xl bg-card border border-border flex items-center justify-center overflow-hidden">
                <img src="/church-logo.png" alt="CAC Emancipation Center" className="w-48 h-48 object-contain opacity-80" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-xl bg-gold/10 border border-gold/20" />
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-xl bg-gold/5 border border-gold/10" />
            </div>
          </ScrollReveal>

          <ScrollReveal animation="slide-left">
            <div>
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">About Us</span>
              <h2 className="section-title mt-3">Who We Are</h2>
              <div className="gold-line" />
              <p className="text-muted mt-6 leading-relaxed">
                CAC Emancipation Center is a Christ-centered church committed to raising disciples who impact their world. Founded on the principles of faith, love and service, we are a multigenerational community where every life matters.
              </p>
              <p className="text-muted mt-4 leading-relaxed">
                Our vision is to see lives transformed by the power of the gospel, families strengthened and communities renewed through the love of Christ.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-10">
                {[
                  { value: '20+', label: 'Years of Ministry' },
                  { value: '5K+', label: 'Members' },
                  { value: '12', label: 'Ministries' },
                ].map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="text-3xl font-extrabold text-gold">{value}</p>
                    <p className="text-muted text-sm mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">What We Offer</span>
            <h2 className="section-title mt-3">Our Ministries</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 80}>
                <div className="card group hover:border-gold/40 transition-all duration-300 h-full">
                  <div className="w-10 h-1 bg-gold rounded-full mb-4 group-hover:w-16 transition-all duration-300" />
                  <h3 className="text-white font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sermons */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Recent Messages</span>
            <h2 className="section-title mt-3">Latest Sermons</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {sermons.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 100}>
                <div className="card group hover:border-gold/40 transition-all duration-300 cursor-pointer">
                  <div className="w-full aspect-video bg-bg rounded-lg mb-4 flex items-center justify-center border border-border group-hover:border-gold/30 transition-colors">
                    <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-l-[14px] border-l-gold ml-1" />
                    </div>
                  </div>
                  <h3 className="text-white font-semibold mb-1">{s.title}</h3>
                  <p className="text-gold text-sm">{s.speaker}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                    <span className="text-muted text-xs">{s.date}</span>
                    <span className="text-muted text-xs">{s.duration}</span>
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
      <section className="py-24 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">What's Coming</span>
            <h2 className="section-title mt-3">Upcoming Events</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {events.map((e, i) => (
              <ScrollReveal key={e.title} animation="fade-up" delay={i * 100}>
                <div className="card group hover:border-gold/40 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-gold/10 border border-gold/30 rounded-xl flex flex-col items-center justify-center">
                      <span className="text-gold text-xs font-bold">{e.month}</span>
                      <span className="text-white text-lg font-extrabold leading-none">{e.date.split(' ')[1]}</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{e.title}</h3>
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
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal animation="scale-up">
            <div className="card border-gold/20 text-center py-16 relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-5"
                style={{ backgroundImage: 'radial-gradient(ellipse at 50% 50%, #F5C842 0%, transparent 70%)' }}
              />
              <div className="relative z-10">
                <span className="text-gold text-sm font-semibold tracking-widest uppercase">Support the Ministry</span>
                <h2 className="section-title mt-3">Give & Make a Difference</h2>
                <div className="gold-line mx-auto" />
                <p className="text-muted mt-6 max-w-xl mx-auto leading-relaxed">
                  Your giving enables us to reach more lives, run our programs and serve our community. Every seed sown is an investment in eternity.
                </p>
                <a
                  href="https://paystack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-8 inline-block"
                >
                  Give Now
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
