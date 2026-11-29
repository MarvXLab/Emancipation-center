import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function EventDetail() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    axios.get('/api/events')
      .then((res) => {
        const found = res.data.find((e) => String(e.id) === String(id))
        if (!found) setNotFound(true)
        else setEvent(found)
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (notFound || !event) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-4">
        <p className="text-white text-lg font-semibold">Event not found</p>
        <Link to="/programs" className="btn-gold">Back to Events</Link>
      </div>
    )
  }

  const d = new Date(event.date.split('T')[0] + 'T00:00:00')
  const fullDate = d.toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const month = d.toLocaleDateString('en-NG', { month: 'short' }).toUpperCase()
  const day = d.getDate()

  return (
    <main className="min-h-screen bg-bg">

      {/* Hero */}
      <section className="relative w-full" style={{ minHeight: '420px' }}>
        <div className="absolute inset-0 bg-[#0a1550]" />
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="absolute inset-0 w-full h-full object-contain"
          />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(11,12,26,0.4) 0%, rgba(11,12,26,0.95) 100%)' }} />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-28 pb-12">
          <Link to="/programs" className="inline-flex items-center gap-1.5 text-muted text-xs hover:text-gold transition-colors mb-6">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Events
          </Link>
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">Upcoming Event</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">{event.title}</h1>
        </div>
      </section>

      {/* Details */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-navy border border-white/10 rounded-2xl p-6 sm:p-8 space-y-8">

          {/* Date time location row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 bg-[#13142A] border border-white/10 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                <span className="text-gold text-[8px] font-bold uppercase leading-none">{month}</span>
                <span className="text-white text-lg font-extrabold leading-none mt-0.5">{day}</span>
              </div>
              <div>
                <p className="text-muted text-xs uppercase tracking-widest mb-0.5">Date</p>
                <p className="text-white text-sm font-semibold">{fullDate}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-11 h-11 bg-[#13142A] border border-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                </svg>
              </div>
              <div>
                <p className="text-muted text-xs uppercase tracking-widest mb-0.5">Time</p>
                <p className="text-white text-sm font-semibold">{event.time}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-11 h-11 bg-[#13142A] border border-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-muted text-xs uppercase tracking-widest mb-0.5">Location</p>
                <p className="text-white text-sm font-semibold">{event.location}</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10" />

          {/* Description */}
          {event.description ? (
            <div>
              <p className="text-muted text-xs uppercase tracking-widest mb-3">About this Event</p>
              <p className="text-white/80 text-sm leading-relaxed whitespace-pre-line">{event.description}</p>
            </div>
          ) : (
            <p className="text-muted text-sm">No additional details provided for this event.</p>
          )}

          {/* CTA */}
          <div className="pt-2">
            <Link to="/appointments" className="btn-gold inline-block px-8 py-3 text-sm font-semibold">
              Book an Appointment
            </Link>
          </div>

        </div>
      </section>

    </main>
  )
}
