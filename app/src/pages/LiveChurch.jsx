import ScrollReveal from '../components/ScrollReveal'

const schedule = [
  { day: 'Monday',    time: '6:00 PM – 8:00 PM',    title: 'Bible Study',          type: 'Teaching' },
  { day: 'Tuesday',   time: '8:00 AM – 12:00 PM',   title: 'Deliverance Program',  type: 'Deliverance' },
  { day: 'Thursday',  time: '6:00 PM – 7:30 PM',    title: 'Women Prayer Meeting', type: 'Prayer' },
  { day: 'Friday',    time: '11:30 PM – 3:00 AM',   title: 'Night Vigil',          type: 'Prayer' },
  { day: 'Sunday',    time: '8:00 AM – 12:00 PM',   title: 'Sunday Service',       type: 'Worship' },
]

const upcoming = [
  { title: 'Sunday Service',        date: 'Apr 27, 2025', time: '8:00 AM – 12:00 PM',  location: 'Main Auditorium' },
  { title: 'Bible Study',           date: 'Apr 28, 2025', time: '6:00 PM – 8:00 PM',   location: 'Main Auditorium' },
  { title: 'Women Prayer Meeting',  date: 'May 1, 2025',  time: '6:00 PM – 7:30 PM',   location: 'Prayer Hall' },
  { title: 'Night Vigil',           date: 'May 2, 2025',  time: '11:30 PM – 3:00 AM',  location: 'Main Auditorium' },
]

const pastSermons = [
  { title: 'Walking in Divine Purpose',   date: 'Dec 15, 2024', duration: '52 min', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&q=80' },
  { title: 'The Power of Covenant',       date: 'Dec 8, 2024',  duration: '48 min', img: 'https://images.unsplash.com/photo-1519491050282-cf00c82434b4?w=400&q=80' },
  { title: 'Faith That Moves Mountains',  date: 'Dec 1, 2024',  duration: '55 min', img: 'https://images.unsplash.com/photo-1438232992991-995b671e4668?w=400&q=80' },
  { title: 'Positioned for Breakthrough', date: 'Nov 24, 2024', duration: '50 min', img: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400&q=80' },
  { title: 'The Grace to Finish Strong',  date: 'Nov 17, 2024', duration: '46 min', img: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=400&q=80' },
  { title: 'Rooted and Grounded in Love', date: 'Nov 10, 2024', duration: '53 min', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&q=80' },
]

const platforms = [
  { name: 'YouTube',   handle: '@CACEmancipation', color: 'bg-red-600' },
  { name: 'Facebook',  handle: 'CAC Emancipation', color: 'bg-blue-600' },
  { name: 'TikTok',    handle: '@cacemancipation',  color: 'bg-zinc-800' },
]

export default function LiveChurch() {
  return (
    <main className="pt-14 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">

        {/* ── Left: Player + Platforms ── */}
        <div className="lg:col-span-2 space-y-6">

          {/* Live badge + title */}
          <ScrollReveal animation="fade-up">
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex items-center gap-1.5 bg-red-600/10 border border-red-600/30 text-red-500 text-xs font-bold px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  LIVE
                </span>
                <h1 className="text-gray-900 font-bold text-xl">Live Church</h1>
              </div>
              <p className="text-gray-500 text-sm">Join us live from anywhere in the world. Experience the presence of God with our global community.</p>
            </div>
          </ScrollReveal>

          {/* Player */}
          <ScrollReveal animation="scale-up">
            <div className="relative w-full aspect-video bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
              <iframe
                src="https://www.youtube.com/embed/live_stream?channel=UCxxxxxx"
                title="CAC Emancipation Center Live"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900/90">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center mx-auto mb-3">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[18px] border-l-gold ml-1" />
                  </div>
                  <p className="text-white font-semibold text-sm">Stream will appear here</p>
                  <p className="text-gray-400 text-xs mt-1">Join us during service times</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Watch on platforms */}
          <ScrollReveal animation="fade-up">
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-3">Also Streaming On</p>
              <div className="flex flex-col gap-2">
                {platforms.map((p) => (
                  <a key={p.name} href="#" className="flex items-center gap-4 p-3 rounded-xl border border-gray-200 hover:border-gold/40 hover:bg-gold/5 transition-all duration-200">
                    <div className={`w-8 h-8 rounded-lg ${p.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white text-xs font-bold">{p.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-gray-900 text-sm font-semibold">{p.name}</p>
                      <p className="text-gray-500 text-xs">{p.handle}</p>
                    </div>
                    <span className="ml-auto text-gray-400 text-xs">Watch &rarr;</span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Previous Messages */}
          <ScrollReveal animation="fade-up">
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-gray-900 font-bold">Previous Messages</h2>
                <span className="text-gray-400 text-xs">{pastSermons.length} messages</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pastSermons.map((s) => (
                  <div key={s.title} className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 hover:border-gold/40 hover:shadow-md transition-all duration-200 bg-white">
                    <div className="relative aspect-video overflow-hidden">
                      <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
                          <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[9px] border-l-[#0B0C1A] ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <div className="p-3">
                      <h3 className="text-gray-900 font-medium text-xs leading-tight mb-1 truncate">{s.title}</h3>
                      <p className="text-gray-500 text-xs">{s.date} &bull; {s.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ── Right: Next Service + Schedule ── */}
        <div className="space-y-5">
          <ScrollReveal animation="slide-left">

            {/* Next Service */}
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
              <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Next Service</p>
              <h3 className="text-gray-900 font-bold mb-1">Sunday Service</h3>
              <p className="text-gray-500 text-xs mb-1">Apr 27, 2025 &bull; 8:00 AM &ndash; 12:00 PM</p>
              <p className="text-gray-500 text-xs mb-4">Main Auditorium</p>
              <button className="btn-gold w-full text-center">Set Reminder</button>
            </div>

            {/* Upcoming Services */}
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 mt-5">
              <p className="text-gray-900 font-semibold mb-4">Upcoming Services</p>
              <div className="space-y-4">
                {upcoming.map((u) => (
                  <div key={u.title} className="flex items-start gap-3 pb-4 border-b border-gray-200 last:border-0 last:pb-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 text-sm font-semibold">{u.title}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{u.date}</p>
                      <p className="text-gray-500 text-xs">{u.time}</p>
                      <p className="text-gray-500 text-xs">{u.location}</p>
                    </div>
                    <button className="text-xs text-gold border border-gold/30 rounded-lg px-2.5 py-1 hover:bg-gold/10 transition-colors flex-shrink-0">Remind</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Schedule */}
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 mt-5">
              <p className="text-gray-900 font-semibold mb-4">Weekly Schedule</p>
              <div className="space-y-3">
                {schedule.map((s) => (
                  <div key={`${s.day}-${s.time}`} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                    <div>
                      <p className="text-gray-900 text-sm font-medium">{s.title}</p>
                      <p className="text-gray-500 text-xs">{s.day}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold text-sm font-bold">{s.time}</p>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{s.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </ScrollReveal>
        </div>
      </div>
    </main>
  )
}
