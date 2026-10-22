import ScrollReveal from '../components/ScrollReveal'

const schedule = [
  { day: 'Sunday', time: '8:00 AM', title: 'First Service', type: 'Worship' },
  { day: 'Sunday', time: '10:00 AM', title: 'Second Service', type: 'Worship' },
  { day: 'Wednesday', time: '6:00 PM', title: 'Bible Study', type: 'Teaching' },
  { day: 'Friday', time: '6:00 AM', title: 'Prayer & Intercession', type: 'Prayer' },
]

const pastSermons = [
  { title: 'Walking in Divine Purpose', date: 'Dec 15, 2024', duration: '52 min', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&q=80' },
  { title: 'The Power of Covenant', date: 'Dec 8, 2024', duration: '48 min', img: 'https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=400&q=80' },
  { title: 'Faith That Moves Mountains', date: 'Dec 1, 2024', duration: '55 min', img: 'https://images.unsplash.com/photo-1438232992991-995b671e4668?w=400&q=80' },
  { title: 'Positioned for Breakthrough', date: 'Nov 24, 2024', duration: '50 min', img: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400&q=80' },
  { title: 'The Grace to Finish Strong', date: 'Nov 17, 2024', duration: '46 min', img: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=400&q=80' },
  { title: 'Rooted and Grounded in Love', date: 'Nov 10, 2024', duration: '53 min', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&q=80' },
]

export default function LiveChurch() {
  return (
    <main className="pt-16 overflow-hidden bg-white">

      {/* Hero */}
      <section className="relative py-20 px-4 bg-dark overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1438232992991-995b671e4668?w=1200&q=80)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <ScrollReveal animation="fade-up">
            <span className="tag border border-gold/40 bg-transparent text-gold-light">Live Stream</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4">Live Church</h1>
            <div className="w-16 h-1 bg-gold rounded-full mx-auto mt-4" />
            <p className="text-white/70 mt-4 max-w-xl mx-auto">
              Join us live from anywhere in the world. Experience the presence of God with our global community.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Stream Player */}
      <section className="py-16 px-4 bg-bg-soft">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal animation="scale-up">
            <div className="relative w-full aspect-video bg-dark rounded-2xl overflow-hidden shadow-2xl border border-border">
              <iframe
                src="https://www.youtube.com/embed/live_stream?channel=UCxxxxxx"
                title="CAC Emancipation Center Live Stream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-dark/90">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center mx-auto mb-4">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[20px] border-l-gold ml-1.5" />
                  </div>
                  <p className="text-white font-bold text-lg">Stream will appear here</p>
                  <p className="text-white/50 text-sm mt-1">Join us during service times</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={200} className="mt-5 flex items-center justify-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-muted text-sm">Live stream is active during scheduled service times</span>
          </ScrollReveal>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="tag">Service Times</span>
            <h2 className="section-title mt-4">Weekly Schedule</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {schedule.map((s, i) => (
              <ScrollReveal key={`${s.day}-${s.time}`} animation="fade-up" delay={i * 80}>
                <div className="card-hover text-center">
                  <span className="inline-block text-xs font-semibold text-gold bg-gold/10 px-3 py-1 rounded-full mb-3">
                    {s.type}
                  </span>
                  <h3 className="text-dark font-bold">{s.title}</h3>
                  <p className="text-muted text-sm mt-1">{s.day}</p>
                  <p className="text-gold font-extrabold text-xl mt-2">{s.time}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Past Sermons */}
      <section className="py-20 px-4 bg-bg-soft">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="tag">Archive</span>
            <h2 className="section-title mt-4">Past Sermons</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pastSermons.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 80}>
                <div className="card-hover group cursor-pointer flex items-center gap-4 p-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-dark font-semibold text-sm leading-tight truncate">{s.title}</h3>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-muted text-xs">{s.date}</span>
                      <span className="text-border">·</span>
                      <span className="text-muted text-xs">{s.duration}</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                    <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[9px] border-l-gold group-hover:border-l-white ml-0.5 transition-colors duration-300" />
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
