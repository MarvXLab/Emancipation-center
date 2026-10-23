import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import ScrollReveal from '../components/ScrollReveal'

const schedule = [
  { day: 'Monday',   time: '6:00 PM – 8:00 PM',   title: 'Bible Study',          type: 'Teaching'    },
  { day: 'Tuesday',  time: '8:00 AM – 12:00 PM',  title: 'Deliverance Program',  type: 'Deliverance' },
  { day: 'Thursday', time: '6:00 PM – 7:30 PM',   title: 'Women Prayer Meeting', type: 'Prayer'      },
  { day: 'Friday',   time: '11:30 PM – 3:00 AM',  title: 'Night Vigil',          type: 'Prayer'      },
  { day: 'Sunday',   time: '8:00 AM – 12:00 PM',  title: 'Sunday Service',       type: 'Worship'     },
]

const pastSermons = [
  { title: 'Walking in Divine Purpose',   date: 'Dec 15, 2024', duration: '52 min', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&q=80' },
  { title: 'The Power of Covenant',       date: 'Dec 8, 2024',  duration: '48 min', img: 'https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=400&q=80' },
  { title: 'Faith That Moves Mountains',  date: 'Dec 1, 2024',  duration: '55 min', img: 'https://images.unsplash.com/photo-1438232992991-995b671e4668?w=400&q=80' },
  { title: 'Positioned for Breakthrough', date: 'Nov 24, 2024', duration: '50 min', img: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400&q=80' },
  { title: 'The Grace to Finish Strong',  date: 'Nov 17, 2024', duration: '46 min', img: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=400&q=80' },
  { title: 'Rooted and Grounded in Love', date: 'Nov 10, 2024', duration: '53 min', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=400&q=80' },
]

const platforms = [
  { name: 'YouTube',  handle: '@CACEmancipation', icon: '/youtube.png',     href: '#' },
  { name: 'Facebook', handle: 'CAC Emancipation', icon: '/facebook.png',    href: '#' },
  { name: 'TikTok',   handle: '@cacemancipation',  icon: '/tik-tok.png',     href: '#' },
]

// Next Sunday at 8:00 AM
function getNextSunday() {
  const now  = new Date()
  const day  = now.getDay()
  const diff = day === 0 ? 7 : 7 - day
  const next = new Date(now)
  next.setDate(now.getDate() + diff)
  next.setHours(8, 0, 0, 0)
  return next
}

function useCountdown(target) {
  const calc = useCallback(() => {
    const diff = target - Date.now()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000)  / 60000),
      seconds: Math.floor((diff % 60000)    / 1000),
    }
  }, [target])

  const [time, setTime] = useState(calc)
  useEffect(() => {
    const iv = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(iv)
  }, [calc])
  return time
}

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-[#13142A] border border-border rounded-xl w-16 h-16 flex items-center justify-center">
        <span className="text-white font-extrabold text-2xl tabular-nums">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-muted text-[10px] font-semibold uppercase tracking-widest mt-2">{label}</span>
    </div>
  )
}

export default function LiveChurch() {
  const [liveConfig, setLiveConfig] = useState(null)
  const [loadingLive, setLoadingLive] = useState(true)
  const nextSunday = getNextSunday()
  const countdown  = useCountdown(nextSunday.getTime())

  // Poll live status every 30 seconds
  useEffect(() => {
    const fetch = () => {
      axios.get('/api/live')
        .then((res) => setLiveConfig(res.data))
        .catch(() => setLiveConfig({ is_live: false }))
        .finally(() => setLoadingLive(false))
    }
    fetch()
    const iv = setInterval(fetch, 30000)
    return () => clearInterval(iv)
  }, [])

  const isLive = liveConfig?.is_live === true

  return (
    <main className="pt-14 min-h-screen bg-[#0B0C1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid lg:grid-cols-3 gap-8">

        {/* ── Left: Player area + platforms + past sermons ── */}
        <div className="lg:col-span-2 space-y-6">

          {/* Live / Offline player */}
          <ScrollReveal animation="fade-up">
            {loadingLive ? (
              <div className="w-full aspect-video bg-card border border-border rounded-2xl flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              </div>
            ) : isLive ? (
              <div className="space-y-3">
                {/* Live badge */}
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-2 bg-red-500/15 border border-red-500/40 text-red-400 text-xs font-bold px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    LIVE NOW
                  </span>
                  <h1 className="text-white font-bold text-lg">{liveConfig.title}</h1>
                </div>

                {/* Embedded player */}
                <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-red-500/20 shadow-2xl shadow-red-500/10">
                  <iframe
                    src={liveConfig.stream_url}
                    title={liveConfig.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="w-full h-full"
                    sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                  />
                </div>

                <p className="text-muted text-xs text-center">
                  Having trouble watching?{' '}
                  <a
                    href={liveConfig.platform === 'youtube'
                      ? 'https://www.youtube.com/@CACEmancipation'
                      : 'https://www.facebook.com/CACEmancipation'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:underline"
                  >
                    Watch on {liveConfig.platform === 'youtube' ? 'YouTube' : 'Facebook'}
                  </a>
                </p>
              </div>
            ) : (
              /* Offline state */
              <div className="w-full aspect-video bg-card border border-border rounded-2xl flex flex-col items-center justify-center gap-6 px-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#1a2a6c] border border-border flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-white font-bold text-lg mb-1">Not Live Right Now</p>
                  <p className="text-muted text-sm">Join us this Sunday for our live service</p>
                </div>

                {/* Countdown */}
                <div className="flex items-center gap-3">
                  <CountdownUnit value={countdown.days}    label="Days"    />
                  <span className="text-gold font-bold text-2xl mb-4">:</span>
                  <CountdownUnit value={countdown.hours}   label="Hours"   />
                  <span className="text-gold font-bold text-2xl mb-4">:</span>
                  <CountdownUnit value={countdown.minutes} label="Minutes" />
                  <span className="text-gold font-bold text-2xl mb-4">:</span>
                  <CountdownUnit value={countdown.seconds} label="Seconds" />
                </div>

                <p className="text-muted text-xs">
                  Next service: Sunday{' '}
                  {nextSunday.toLocaleDateString('en-NG', { month: 'long', day: 'numeric', year: 'numeric' })}{' '}
                  at 8:00 AM
                </p>
              </div>
            )}
          </ScrollReveal>

          {/* Streaming platforms */}
          <ScrollReveal animation="fade-up">
            <div className="bg-card border border-border rounded-2xl p-5">
              <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-4">Also Streaming On</p>
              <div className="flex flex-col gap-2">
                {platforms.map((p) => (
                  <a key={p.name} href={p.href}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl border border-border hover:border-gold/40 hover:bg-gold/5 transition-all duration-200">
                    <div className="w-9 h-9 rounded-xl bg-[#0d0e1f] border border-border flex items-center justify-center flex-shrink-0">
                      <img src={p.icon} alt={p.name} className="w-5 h-5 object-contain" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{p.name}</p>
                      <p className="text-muted text-xs">{p.handle}</p>
                    </div>
                    <svg className="w-4 h-4 text-muted ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Past sermons */}
          <ScrollReveal animation="fade-up">
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-bold">Previous Messages</h2>
                <span className="text-muted text-xs">{pastSermons.length} messages</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pastSermons.map((s) => (
                  <div key={s.title}
                    className="group cursor-pointer overflow-hidden rounded-xl border border-border hover:border-gold/40 transition-all duration-200 bg-[#0d0e1f]">
                    <div className="relative aspect-video overflow-hidden">
                      <img src={s.img} alt={s.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                          <svg className="w-4 h-4 text-bg ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        {s.duration}
                      </div>
                    </div>
                    <div className="p-3">
                      <h3 className="text-white font-medium text-xs leading-tight mb-1 truncate">{s.title}</h3>
                      <p className="text-muted text-xs">{s.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ── Right sidebar ── */}
        <div className="space-y-5">
          <ScrollReveal animation="slide-left">

            {/* Next Service */}
            <div className="bg-[#0B0C1A] border border-[#1E2040] rounded-2xl p-5">
              <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Next Service</p>
              <h3 className="text-white font-bold mb-1">Sunday Service</h3>
              <p className="text-muted text-xs mb-1">
                {nextSunday.toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
              <p className="text-muted text-xs mb-4">8:00 AM – 12:00 PM &bull; Main Auditorium</p>
              {isLive ? (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                  <span className="text-red-400 text-sm font-bold">We are LIVE right now!</span>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-muted text-xs mb-3">Service starts in</p>
                  <div className="flex items-center justify-center gap-2">
                    <CountdownUnit value={countdown.days}    label="D" />
                    <span className="text-gold font-bold text-lg mb-3">:</span>
                    <CountdownUnit value={countdown.hours}   label="H" />
                    <span className="text-gold font-bold text-lg mb-3">:</span>
                    <CountdownUnit value={countdown.minutes} label="M" />
                  </div>
                </div>
              )}
            </div>

            {/* Weekly Schedule */}
            <div className="bg-[#0B0C1A] border border-[#1E2040] rounded-2xl p-5 mt-5">
              <p className="text-white font-semibold mb-4">Weekly Schedule</p>
              <div className="space-y-0">
                {schedule.map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-[#1E2040] last:border-0">
                    <div>
                      <p className="text-white text-sm font-medium">{s.title}</p>
                      <p className="text-muted text-xs mt-0.5">{s.day}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold text-xs font-bold">{s.time}</p>
                      <span className="text-[10px] text-muted bg-[#13142A] px-2 py-0.5 rounded-full border border-[#1E2040] mt-1 inline-block">
                        {s.type}
                      </span>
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
