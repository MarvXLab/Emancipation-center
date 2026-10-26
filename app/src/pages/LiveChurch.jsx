import { useState, useEffect, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import ScrollReveal from '../components/ScrollReveal'
import { useToast } from '../components/Toast'

const schedule = [
  { day: 'Monday',   time: '6:00 PM to 8:00 PM',   title: 'Bible Study',          type: 'Teaching'    },
  { day: 'Tuesday',  time: '8:00 AM to 12:00 PM',  title: 'Deliverance Program',  type: 'Deliverance' },
  { day: 'Thursday', time: '6:00 PM to 7:30 PM',   title: 'Women Prayer Meeting', type: 'Prayer'      },
  { day: 'Friday',   time: '11:30 PM to 3:00 AM',  title: 'Night Vigil',          type: 'Prayer'      },
  { day: 'Sunday',   time: '8:00 AM to 12:00 PM',  title: 'Sunday Service',       type: 'Worship'     },
]

const platforms = [
  { name: 'YouTube',  handle: '@emancipation-center', icon: '/youtube.png',  href: 'https://www.youtube.com/@emancipation-center' },
  { name: 'Facebook', handle: 'CAC Emancipation',     icon: '/facebook.png', href: '#' },
  { name: 'TikTok',   handle: '@cacemancipation',     icon: '/tik-tok.png',  href: '#' },
]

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

function extractVideoId(embedUrl) {
  try {
    const match = embedUrl.match(/\/embed\/([\w-]{6,20})/)
    return match ? match[1] : null
  } catch { return null }
}

function CountdownUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-[#13142A] rounded-xl w-14 h-14 flex items-center justify-center border border-[#1E2040]">
        <span className="text-white font-extrabold text-xl tabular-nums">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-gray-400 text-[10px] font-semibold uppercase tracking-widest mt-1.5">{label}</span>
    </div>
  )
}

export default function LiveChurch() {
  const [liveConfig, setLiveConfig]   = useState(null)
  // null = still loading, false = confirmed offline, object = data received
  const [loadingLive, setLoadingLive] = useState(true)
  const [sermons, setSermons]         = useState([])
  const retryRef = useRef(null)
  const navigate = useNavigate()
  const toast    = useToast()
  const nextSunday = getNextSunday()
  const countdown  = useCountdown(nextSunday.getTime())

  useEffect(() => {
    let retryCount = 0

    const fetchLive = (isRetry = false) => {
      axios.get('/api/live')
        .then((res) => {
          retryCount = 0
          setLiveConfig(res.data)
          setLoadingLive(false)
        })
        .catch(() => {
          // Server may be waking up (Render cold start) — retry up to 4 times
          // before giving up and showing offline
          if (retryCount < 4) {
            retryCount++
            retryRef.current = setTimeout(() => fetchLive(true), 8000)
          } else {
            setLiveConfig({ is_live: false })
            setLoadingLive(false)
          }
        })
    }

    fetchLive()
    const iv = setInterval(() => fetchLive(), 30000)
    return () => {
      clearInterval(iv)
      clearTimeout(retryRef.current)
    }
  }, [])

  useEffect(() => {
    axios.get('/api/sermons').then((res) => setSermons(res.data)).catch(() => {})
  }, [])

  const isLive      = liveConfig?.is_live === true
  const isFacebook  = liveConfig?.platform === 'facebook'
  const justEnded   = !isLive && !!liveConfig?.last_stream_url

  const handleShare = () => {
    const url = `${window.location.origin}/live`
    const text = isLive
      ? `We are LIVE now! Join CAC Emancipation Center: ${url}`
      : `Watch our latest service at CAC Emancipation Center: ${url}`

    const copyFallback = () => {
      try {
        const el = document.createElement('textarea')
        el.value = url
        el.style.position = 'fixed'
        el.style.opacity = '0'
        document.body.appendChild(el)
        el.focus()
        el.select()
        document.execCommand('copy')
        document.body.removeChild(el)
        toast('Link copied to clipboard', 'success')
      } catch {
        toast('Copy this link: ' + url, 'info')
      }
    }

    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
      navigator.share({ title: liveConfig?.title || 'CAC Emancipation Center', text, url }).catch(() => {})
    } else if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url)
        .then(() => toast('Link copied to clipboard', 'success'))
        .catch(copyFallback)
    } else {
      copyFallback()
    }
  }

  return (
    <main className="pt-14 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-4">

        {/* Left: Player + platforms + past sermons */}
        <div className="lg:col-span-2 space-y-4">

          {/* Header */}
          <ScrollReveal animation="fade-up">
            <div className="bg-[#0B0C1A] rounded-2xl p-5 border border-[#1E2040]">
              <div className="flex items-center gap-3 mb-2">
                {isLive ? (
                  <span className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-bold px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    LIVE NOW
                  </span>
                ) : (
                  <span className="flex items-center gap-2 bg-[#13142A] border border-[#1E2040] text-gray-400 text-xs font-bold px-3 py-1.5 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-gray-500" />
                    OFFLINE
                  </span>
                )}
                <h1 className="text-white font-bold text-xl">Live Church</h1>
              </div>
              <p className="text-gray-400 text-sm">
                Join us live from anywhere in the world. Stream quality and subtitles are available via the player settings.
              </p>
            </div>
          </ScrollReveal>

          {/* Player */}
          <ScrollReveal animation="scale-up">
            {loadingLive ? (
              <div className="w-full aspect-video bg-[#0B0C1A] rounded-2xl border border-[#1E2040] flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-400 text-xs">Connecting to server...</p>
              </div>
            ) : isLive ? (
              <div className="space-y-3">
                {isFacebook ? (
                  // Facebook blocks iframe embedding via X-Frame-Options: deny
                  // The only reliable option is to send users directly to Facebook
                  <div className="relative w-full aspect-video bg-[#0B0C1A] rounded-2xl overflow-hidden border border-[#1E2040] flex flex-col items-center justify-center gap-5 px-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#13142A] border border-[#1E2040] flex items-center justify-center">
                      <img src="/facebook.png" alt="Facebook" className="w-8 h-8 object-contain" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-bold text-lg mb-1">{liveConfig.title || 'Live Service'}</p>
                      <p className="text-gray-400 text-sm mb-4">We are streaming live on Facebook right now</p>
                      <a
                        href={liveConfig.stream_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#166FE5] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                      >
                        Watch Live on Facebook
                      </a>
                    </div>
                    <p className="text-gray-500 text-xs text-center">Facebook does not allow embedding live streams on external sites</p>
                  </div>
                ) : (
                  <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-red-500/30 shadow-lg">
                    <iframe
                      src={liveConfig.stream_url}
                      title={liveConfig.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="w-full h-full"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <p className="text-gray-400 text-xs">
                    Having trouble?{' '}
                    <a
                      href={isFacebook ? liveConfig.stream_url : 'https://www.youtube.com/@emancipation-center'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold hover:underline"
                    >
                      Watch on {isFacebook ? 'Facebook' : 'YouTube'}
                    </a>
                  </p>
                  <button
                    onClick={handleShare}
                    className="text-xs font-semibold text-gold border border-gold/30 rounded-lg px-4 py-2 hover:bg-gold/10 transition-colors"
                  >
                    Share Live
                  </button>
                </div>
              </div>
            ) : justEnded ? (
              <div className="space-y-3">
                <div className="w-full bg-[#0B0C1A] border border-gold/30 rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="w-3 h-3 rounded-full bg-gold" />
                  </div>
                  <div>
                    <p className="text-gold font-bold text-sm">You missed the live service</p>
                    <p className="text-gray-400 text-xs mt-1">The program has ended. Watch the full recording below or browse all previous messages.</p>
                  </div>
                </div>

                {/* Only show recap player if last stream was YouTube — Facebook recordings link out */}
                {liveConfig.last_stream_url?.includes('youtube') ? (
                  <div
                    className="relative w-full aspect-video bg-[#0B0C1A] rounded-2xl overflow-hidden border border-[#1E2040] cursor-pointer group"
                    onClick={() => navigate(`/watch?v=${encodeURIComponent(liveConfig.last_stream_url)}&title=${encodeURIComponent(liveConfig.last_stream_title || 'Recent Service')}`)}
                  >
                    {extractVideoId(liveConfig.last_stream_url) && (
                      <img
                        src={`https://img.youtube.com/vi/${extractVideoId(liveConfig.last_stream_url)}/hqdefault.jpg`}
                        alt={liveConfig.last_stream_title || 'Recent Service'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-3">
                      <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 text-bg ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <p className="text-white font-bold text-sm">{liveConfig.last_stream_title || 'Recent Service'}</p>
                      <p className="text-gray-300 text-xs">Watch Recap</p>
                    </div>
                  </div>
                ) : (
                  // Facebook recording — link out directly
                  <div className="w-full bg-[#0B0C1A] border border-[#1E2040] rounded-2xl p-6 flex flex-col items-center gap-4">
                    <img src="/facebook.png" alt="Facebook" className="w-10 h-10 object-contain" />
                    <div className="text-center">
                      <p className="text-white font-bold text-sm mb-1">{liveConfig.last_stream_title || 'Recent Service'}</p>
                      <p className="text-gray-400 text-xs mb-4">This recording is on Facebook</p>
                      <a
                        href={liveConfig.last_stream_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#166FE5] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
                      >
                        Watch on Facebook
                      </a>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => navigate('/watch')}
                  className="w-full text-center text-gold text-sm font-semibold border border-gold/30 rounded-xl py-3 hover:bg-gold/5 transition-colors"
                >
                  Browse all previous messages
                </button>
              </div>
            ) : (
              <div className="w-full aspect-video bg-[#0B0C1A] border border-[#1E2040] rounded-2xl flex flex-col items-center justify-center gap-6 px-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#13142A] border border-[#1E2040] flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-white font-bold text-lg mb-1">Not Live Right Now</p>
                  <p className="text-gray-400 text-sm">Join us this Sunday for our live service</p>
                </div>
                <div className="flex items-center gap-3">
                  <CountdownUnit value={countdown.days}    label="Days"    />
                  <span className="text-gold font-bold text-2xl pb-5">:</span>
                  <CountdownUnit value={countdown.hours}   label="Hours"   />
                  <span className="text-gold font-bold text-2xl pb-5">:</span>
                  <CountdownUnit value={countdown.minutes} label="Min"     />
                  <span className="text-gold font-bold text-2xl pb-5">:</span>
                  <CountdownUnit value={countdown.seconds} label="Sec"     />
                </div>
                <p className="text-gray-500 text-xs">
                  Next service: Sunday {nextSunday.toLocaleDateString('en-NG', { month: 'long', day: 'numeric', year: 'numeric' })} at 8:00 AM
                </p>
              </div>
            )}
          </ScrollReveal>

          {/* Platforms */}
          <ScrollReveal animation="fade-up">
            <div className="bg-[#0B0C1A] rounded-2xl p-5 border border-[#1E2040]">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-4">Also Streaming On</p>
              <div className="flex flex-col gap-2">
                {platforms.map((p) => (
                  <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl border border-[#1E2040] hover:border-gold/40 hover:bg-gold/5 transition-all duration-200">
                    <div className="w-9 h-9 rounded-xl bg-[#13142A] border border-[#1E2040] flex items-center justify-center flex-shrink-0">
                      <img src={p.icon} alt={p.name} className="w-5 h-5 object-contain" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{p.name}</p>
                      <p className="text-gray-400 text-xs">{p.handle}</p>
                    </div>
                    <svg className="w-4 h-4 text-gray-500 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Previous Messages */}
          <ScrollReveal animation="fade-up">
            <div className="bg-[#0B0C1A] rounded-2xl p-5 border border-[#1E2040]">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-white font-bold">Previous Messages</h2>
                <a href="/watch" className="text-gold text-xs hover:underline">
                  View all {sermons.length > 0 ? `(${sermons.length})` : ''}
                </a>
              </div>
              {sermons.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-6">No messages uploaded yet</p>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sermons.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => navigate(`/watch?v=${encodeURIComponent(s.embedUrl)}&title=${encodeURIComponent(s.title)}`)}
                      className="group cursor-pointer overflow-hidden rounded-xl border border-[#1E2040] hover:border-gold/40 hover:shadow-md transition-all duration-200 bg-[#13142A]"
                    >
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={s.thumbnail}
                          alt={s.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                            <svg className="w-4 h-4 text-bg ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="p-3">
                        <h3 className="text-white font-medium text-xs leading-tight mb-1 truncate">{s.title}</h3>
                        <p className="text-gray-400 text-xs">
                          {new Date(s.date).toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          <ScrollReveal animation="slide-left">

            {/* Next Service */}
            <div className="bg-[#0B0C1A] rounded-2xl p-5 border border-[#1E2040]">
              <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Next Service</p>
              <h3 className="text-white font-bold mb-1">Sunday Service</h3>
              <p className="text-gray-400 text-xs mb-1">
                {nextSunday.toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
              <p className="text-gray-400 text-xs mb-4">8:00 AM to 12:00 PM &bull; Main Auditorium</p>

              {/* Only show countdown when NOT live */}
              {isLive ? (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
                  <span className="text-red-400 text-sm font-bold">We are LIVE right now!</span>
                </div>
              ) : !loadingLive ? (
                <div className="flex items-center gap-2 flex-wrap">
                  <CountdownUnit value={countdown.days}    label="D" />
                  <span className="text-gold font-bold text-lg pb-4">:</span>
                  <CountdownUnit value={countdown.hours}   label="H" />
                  <span className="text-gold font-bold text-lg pb-4">:</span>
                  <CountdownUnit value={countdown.minutes} label="M" />
                </div>
              ) : null}
            </div>

            {/* Weekly Schedule */}
            <div className="bg-[#0B0C1A] rounded-2xl p-5 border border-[#1E2040] mt-4">
              <p className="text-white font-semibold mb-4">Weekly Schedule</p>
              <div className="space-y-0">
                {schedule.map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-[#1E2040] last:border-0">
                    <div>
                      <p className="text-white text-sm font-medium">{s.title}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{s.day}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold text-xs font-bold">{s.time}</p>
                      <span className="text-[10px] text-gray-400 bg-[#13142A] px-2 py-0.5 rounded-full border border-[#1E2040] mt-1 inline-block">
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
