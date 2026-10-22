import ScrollReveal from '../components/ScrollReveal'

const schedule = [
  { day: 'Sunday', time: '8:00 AM', title: 'First Service', type: 'Worship' },
  { day: 'Sunday', time: '10:00 AM', title: 'Second Service', type: 'Worship' },
  { day: 'Wednesday', time: '6:00 PM', title: 'Bible Study', type: 'Teaching' },
  { day: 'Friday', time: '6:00 AM', title: 'Prayer & Intercession', type: 'Prayer' },
]

const pastSermons = [
  { title: 'Walking in Divine Purpose', date: 'Dec 15, 2024', duration: '52 min' },
  { title: 'The Power of Covenant', date: 'Dec 8, 2024', duration: '48 min' },
  { title: 'Faith That Moves Mountains', date: 'Dec 1, 2024', duration: '55 min' },
  { title: 'Positioned for Breakthrough', date: 'Nov 24, 2024', duration: '50 min' },
  { title: 'The Grace to Finish Strong', date: 'Nov 17, 2024', duration: '46 min' },
  { title: 'Rooted and Grounded in Love', date: 'Nov 10, 2024', duration: '53 min' },
]

export default function LiveChurch() {
  return (
    <main className="pt-16 overflow-hidden">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Stream</span>
            <h1 className="section-title mt-3">Live Church</h1>
            <div className="gold-line mx-auto" />
            <p className="text-muted mt-4 max-w-xl mx-auto">
              Join us live from anywhere in the world. Experience the presence of God with our global community.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="scale-up" delay={100}>
            <div className="relative w-full aspect-video bg-card border border-border rounded-2xl overflow-hidden max-w-5xl mx-auto">
              <iframe
                src="https://www.youtube.com/embed/live_stream?channel=UCxxxxxx"
                title="CAC Emancipation Center Live Stream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-bg/80 pointer-events-none" id="stream-placeholder">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-4">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[20px] border-l-gold ml-1.5" />
                  </div>
                  <p className="text-white font-semibold">Stream will appear here</p>
                  <p className="text-muted text-sm mt-1">Join us during service times</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={200} className="mt-6 flex items-center justify-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-muted text-sm">Live stream is active during scheduled service times</span>
          </ScrollReveal>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Service Times</span>
            <h2 className="section-title mt-3">Weekly Schedule</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {schedule.map((s, i) => (
              <ScrollReveal key={`${s.day}-${s.time}`} animation="fade-up" delay={i * 80}>
                <div className="card text-center hover:border-gold/40 transition-all duration-300">
                  <span className="inline-block text-xs font-semibold text-gold bg-gold/10 px-3 py-1 rounded-full mb-3">
                    {s.type}
                  </span>
                  <h3 className="text-white font-semibold">{s.title}</h3>
                  <p className="text-muted text-sm mt-1">{s.day}</p>
                  <p className="text-gold font-bold text-lg mt-2">{s.time}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Past Sermons */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Archive</span>
            <h2 className="section-title mt-3">Past Sermons</h2>
            <div className="gold-line mx-auto" />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {pastSermons.map((s, i) => (
              <ScrollReveal key={s.title} animation="fade-up" delay={i * 80}>
                <div className="card group hover:border-gold/40 transition-all duration-300 cursor-pointer flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-gold ml-0.5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-medium text-sm truncate">{s.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-muted text-xs">{s.date}</span>
                      <span className="text-border">·</span>
                      <span className="text-muted text-xs">{s.duration}</span>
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
