import ScrollReveal from '../components/ScrollReveal'

const schedule = [
  { day: 'Monday',   time: '6:00 PM – 8:00 PM',   title: 'Bible Study',          type: 'Teaching' },
  { day: 'Tuesday',  time: '8:00 AM – 12:00 PM',  title: 'Deliverance Program',  type: 'Deliverance' },
  { day: 'Thursday', time: '6:00 PM – 7:30 PM',   title: 'Women Prayer Meeting', type: 'Prayer' },
  { day: 'Friday',   time: '11:30 PM – 3:00 AM',  title: 'Night Vigil',          type: 'Prayer' },
  { day: 'Sunday',   time: '8:00 AM – 12:00 PM',  title: 'Sunday Service',       type: 'Worship' },
]

const upcoming = [
  { title: 'Sunday Service',       date: 'Apr 27, 2025', time: '8:00 AM – 12:00 PM', location: 'Main Auditorium',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>) },
  { title: 'Bible Study',          date: 'Apr 28, 2025', time: '6:00 PM – 8:00 PM',  location: 'Main Auditorium',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>) },
  { title: 'Women Prayer Meeting', date: 'May 1, 2025',  time: '6:00 PM – 7:30 PM',  location: 'Prayer Hall',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>) },
  { title: 'Night Vigil',          date: 'May 2, 2025',  time: '11:30 PM – 3:00 AM', location: 'Main Auditorium',
    icon: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>) },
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
  { name: 'YouTube',  handle: '@CACEmancipation', icon: '/youtube.png',     href: '#' },
  { name: 'Facebook', handle: 'CAC Emancipation', icon: '/facebook.png',    href: '#' },
  { name: 'TikTok',   handle: '@cacemancipation',  icon: '/tiktok.png',      href: '#' },
  { name: 'Live',     handle: 'Watch us Live',     icon: '/live-stream.png', href: '#' },
]

export default function LiveChurch() {
  return (
    <main className="pt-14 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">

        {/* ── Left: Player + Platforms + Previous Messages ── */}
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
                  <a key={p.name} href={p.href} className="flex items-center gap-4 p-3 rounded-xl border border-gray-200 hover:border-gold/40 hover:bg-gold/5 transition-all duration-200">
                    <div className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center bg-gray-100">
                      <img src={p.icon} alt={p.name} className="w-full h-full object-contain" />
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

        {/* ── Right: Next Service + Upcoming (dark navy) + Schedule ── */}
        <div className="space-y-5">
          <ScrollReveal animation="slide-left">

            {/* Next Service — dark navy card */}
            <div className="bg-[#0B0C1A] rounded-2xl p-5 border border-[#1E2040]">
              <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Next Service</p>
              <h3 className="text-white font-bold mb-1">Sunday Service</h3>
              <p className="text-gray-400 text-xs mb-1">Apr 27, 2025 &bull; 8:00 AM &ndash; 12:00 PM</p>
              <p className="text-gray-400 text-xs mb-4">Main Auditorium</p>
              <button className="btn-gold w-full text-center">Set Reminder</button>
            </div>

            {/* Upcoming Services — dark navy grid */}
            <div className="bg-[#0B0C1A] rounded-2xl p-5 border border-[#1E2040] mt-5">
              <p className="text-white font-semibold mb-4">Upcoming Services</p>
              <div className="grid grid-cols-1 gap-3">
                {upcoming.map((u) => (
                  <div key={u.title}
                    className="flex items-start gap-3 bg-[#13142A] rounded-xl p-3 border border-[#1E2040] hover:border-gold/30 transition-all duration-200">
                    {/* Icon circle */}
                    <div className="w-9 h-9 rounded-lg bg-[#1a2a6c] flex items-center justify-center flex-shrink-0 text-gold">
                      {u.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold leading-tight">{u.title}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{u.date}</p>
                      <p className="text-gray-400 text-xs">{u.time}</p>
                    </div>
                    <button className="text-xs text-gold border border-gold/30 rounded-lg px-2.5 py-1 hover:bg-gold/10 transition-colors flex-shrink-0 whitespace-nowrap">
                      Remind
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Schedule — dark navy */}
            <div className="bg-[#0B0C1A] rounded-2xl p-5 border border-[#1E2040] mt-5">
              <p className="text-white font-semibold mb-4">Weekly Schedule</p>
              <div className="space-y-3">
                {schedule.map((s) => (
                  <div key={`${s.day}-${s.time}`} className="flex items-center justify-between py-2 border-b border-[#1E2040] last:border-0">
                    <div>
                      <p className="text-white text-sm font-medium">{s.title}</p>
                      <p className="text-gray-400 text-xs">{s.day}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold text-xs font-bold">{s.time}</p>
                      <span className="text-xs text-gray-400 bg-[#13142A] px-2 py-0.5 rounded-full border border-[#1E2040]">{s.type}</span>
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
