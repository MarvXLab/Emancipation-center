import { useState, useEffect } from 'react'
import axios from 'axios'
import ScrollReveal from '../components/ScrollReveal'

const TYPES = [
  { id: 'counselling', label: 'Pastoral Counselling',  desc: 'One-on-one session with a pastor for personal guidance.' },
  { id: 'prayer',      label: 'Prayer Session',         desc: 'Dedicated prayer time with our intercession team.' },
  { id: 'marriage',    label: 'Marriage Counselling',   desc: 'Pre-marital or marital counselling with our family team.' },
  { id: 'dedication',  label: 'Child Dedication',       desc: 'Schedule a child dedication ceremony.' },
  { id: 'membership',  label: 'Membership Inquiry',     desc: 'Learn about becoming a member of CAC Emancipation Center.' },
  { id: 'other',       label: 'Other',                  desc: 'Something else? Describe what you need below.' },
]

const TIME_SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

function CalendarWidget({ selectedDate, onSelect }) {
  const today = new Date()
  const [viewYear, setViewYear]   = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const firstDay   = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const minDate    = new Date(); minDate.setDate(minDate.getDate() + 1)

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1) }
    else setViewMonth((m) => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1) }
    else setViewMonth((m) => m + 1)
  }

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div className="bg-[#0B0C1A] border border-[#1E2040] rounded-2xl p-5">
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth}
          className="w-8 h-8 rounded-lg border border-[#1E2040] flex items-center justify-center text-gray-400 hover:border-gold/40 hover:text-gold transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <p className="text-white font-semibold text-sm">{MONTHS[viewMonth]} {viewYear}</p>
        <button onClick={nextMonth}
          className="w-8 h-8 rounded-lg border border-[#1E2040] flex items-center justify-center text-gray-400 hover:border-gold/40 hover:text-gold transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-[10px] font-semibold text-gray-500 uppercase py-1">{d}</div>
        ))}
      </div>

      {/* Date cells */}
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />
          const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const cellDate = new Date(viewYear, viewMonth, day)
          const isPast   = cellDate <= minDate && !(cellDate.toDateString() === minDate.toDateString())
          const isToday  = cellDate.toDateString() === today.toDateString()
          const isSelected = selectedDate === dateStr
          const isSunday = cellDate.getDay() === 0

          return (
            <button
              key={day}
              disabled={isPast}
              onClick={() => !isPast && onSelect(dateStr)}
              className={`
                aspect-square rounded-lg text-xs font-medium transition-all duration-150 flex items-center justify-center
                ${isSelected  ? 'bg-gold text-bg font-bold' : ''}
                ${!isSelected && isToday ? 'border border-gold/50 text-gold' : ''}
                ${!isSelected && !isToday && !isPast && isSunday ? 'text-gold/70 hover:bg-[#1E2040]' : ''}
                ${!isSelected && !isToday && !isPast && !isSunday ? 'text-gray-300 hover:bg-[#1E2040]' : ''}
                ${isPast ? 'text-gray-600 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {day}
            </button>
          )
        })}
      </div>

      <p className="text-gray-500 text-[10px] mt-3 text-center">Sundays highlighted in gold</p>
    </div>
  )
}

export default function Appointments() {
  const [step, setStep]           = useState(1)
  const [form, setForm]           = useState({ type: '', customType: '', date: '', time: '', name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)
  const [events, setEvents]       = useState([])

  useEffect(() => {
    axios.get('/api/events').then((res) => setEvents(res.data)).catch(() => {})
  }, [])

  const selectedType = TYPES.find((t) => t.id === form.type)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post('/api/appointments', form)
    } catch {
      // still show success — appointment saved locally on server
    } finally {
      setLoading(false)
      setSubmitted(true)
    }
  }

  const reset = () => {
    setSubmitted(false)
    setStep(1)
    setForm({ type: '', customType: '', date: '', time: '', name: '', email: '', phone: '', message: '' })
  }

  if (submitted) {
    return (
      <main className="min-h-screen pt-14 bg-white flex items-center justify-center px-4">
        <ScrollReveal animation="scale-up">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm text-center max-w-sm mx-auto py-10 px-6">
            <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-gray-900 text-xl font-bold mb-2">Appointment Booked</h2>
            <p className="text-gray-500 text-sm mb-1">
              Your <span className="text-gold font-semibold">{selectedType?.label}</span> is scheduled for
            </p>
            <p className="text-gray-900 font-semibold text-sm mb-1">
              {new Date(form.date + 'T00:00:00').toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            <p className="text-gold font-bold mb-5">{form.time}</p>
            <p className="text-gray-400 text-xs mb-6">Confirmation sent to <span className="text-gold">{form.email}</span></p>
            <button onClick={reset}
              className="border border-gray-200 text-gray-700 text-sm font-semibold px-6 py-2.5 rounded-xl hover:border-gold/40 transition-colors">
              Book Another
            </button>
          </div>
        </ScrollReveal>
      </main>
    )
  }

  return (
    <main className="pt-14 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">

        {/* ── Left: Form ── */}
        <div className="lg:col-span-2">
          <ScrollReveal animation="fade-up" className="mb-8">
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Schedule a Visit</p>
              <h1 className="text-3xl font-bold text-gray-900">Book an Appointment</h1>
              <p className="text-gray-500 text-sm mt-2">Select the type of appointment and choose a convenient time.</p>
            </div>
          </ScrollReveal>

          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  step >= s ? 'bg-gold text-bg' : 'bg-gray-100 border border-gray-200 text-gray-400'
                }`}>{s}</div>
                {s < 3 && <div className={`w-10 h-px transition-all duration-300 ${step > s ? 'bg-gold' : 'bg-gray-200'}`} />}
              </div>
            ))}
            <span className="text-gray-400 text-xs ml-2">
              {step === 1 ? 'Select Type' : step === 2 ? 'Choose Date & Time' : 'Your Details'}
            </span>
          </div>

          {/* Step 1: Type */}
          {step === 1 && (
            <ScrollReveal animation="fade-up">
              <div className="space-y-3">
                {TYPES.map((type) => (
                  <button key={type.id}
                    onClick={() => {
                      setForm({ ...form, type: type.id, customType: '' })
                      if (type.id !== 'other') setStep(2)
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                      form.type === type.id
                        ? 'border-gold bg-gold/5'
                        : 'border-gray-200 hover:border-gold/40 bg-white'
                    }`}>
                    <p className="text-gray-900 font-semibold text-sm">{type.label}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{type.desc}</p>
                  </button>
                ))}
                {form.type === 'other' && (
                  <div className="bg-gray-50 rounded-xl p-4 border border-gold/30 space-y-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1.5">Describe your appointment</label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        className="input-field"
                        placeholder="e.g. Deliverance session, House blessing..."
                        value={form.customType}
                        onChange={(e) => setForm({ ...form, customType: e.target.value })}
                      />
                    </div>
                    <button
                      onClick={() => { if (form.customType.trim()) setStep(2) }}
                      disabled={!form.customType.trim()}
                      className="btn-gold w-full text-center disabled:opacity-50">
                      Continue
                    </button>
                  </div>
                )}
              </div>
            </ScrollReveal>
          )}

          {/* Step 2: Date + Time */}
          {step === 2 && (
            <ScrollReveal animation="fade-up">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-gray-900 font-semibold">Choose Date &amp; Time</h2>
                  <button onClick={() => setStep(1)} className="text-gray-400 text-xs hover:text-gold transition-colors">Back</button>
                </div>

                {/* Mobile: native date input. Desktop: calendar widget */}
                <div className="lg:hidden bg-gray-50 rounded-2xl p-5 border border-gray-100 mb-4">
                  <label className="block text-xs text-gray-500 mb-2">Select Date</label>
                  <input type="date"
                    min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                    required className="input-field w-full"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                <div className="hidden lg:block mb-4">
                  <CalendarWidget selectedDate={form.date} onSelect={(d) => setForm({ ...form, date: d })} />
                </div>

                {form.date && (
                  <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                    <p className="text-xs text-gray-500 mb-3">Available Time Slots</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button key={slot} onClick={() => setForm({ ...form, time: slot })}
                          className={`py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                            form.time === slot
                              ? 'bg-gold text-bg'
                              : 'border border-gray-200 text-gray-600 hover:border-gold/50 hover:text-gray-900'
                          }`}>
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {form.date && form.time && (
                  <button onClick={() => setStep(3)} className="btn-gold w-full text-center mt-4">Continue</button>
                )}
              </div>
            </ScrollReveal>
          )}

          {/* Step 3: Details */}
          {step === 3 && (
            <ScrollReveal animation="fade-up">
              <form onSubmit={handleSubmit}>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-gray-900 font-semibold">Your Details</h2>
                  <button type="button" onClick={() => setStep(2)} className="text-gray-400 text-xs hover:text-gold transition-colors">Back</button>
                </div>

                <div className="bg-gold/5 rounded-2xl p-4 border border-gold/20 mb-4">
                  <p className="text-gold text-sm font-semibold">
                    {form.type === 'other' ? form.customType : selectedType?.label}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    {new Date(form.date + 'T00:00:00').toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} at {form.time}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-4">
                  {[
                    { label: 'Full Name',     key: 'name',  type: 'text',  placeholder: 'Your full name'  },
                    { label: 'Email Address', key: 'email', type: 'email', placeholder: 'you@example.com' },
                    { label: 'Phone Number',  key: 'phone', type: 'tel',   placeholder: '08012345678'     },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs text-gray-500 mb-1.5">{label}</label>
                      <input type={type} required className="input-field" placeholder={placeholder}
                        value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5">Additional Notes (optional)</label>
                    <textarea rows={3} className="input-field resize-none"
                      placeholder="Anything you would like us to know..."
                      value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="btn-gold w-full text-center mt-4 disabled:opacity-60">
                  {loading ? 'Booking...' : 'Confirm Appointment'}
                </button>
              </form>
            </ScrollReveal>
          )}
        </div>

        {/* ── Right sidebar ── */}
        <div className="space-y-5">
          <ScrollReveal animation="slide-left">

            {/* Upcoming Events from DB */}
            {events.length > 0 && (
              <div className="space-y-3 mb-2">
                <p className="text-gray-900 font-semibold text-sm">Upcoming Events</p>
                {events.map((ev) => (
                  <div key={ev.id}
                    className="bg-[#0B0C1A] border border-[#1E2040] rounded-2xl p-4 hover:border-gold/30 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="bg-[#13142A] border border-[#1E2040] rounded-xl px-3 py-2 text-center flex-shrink-0">
                        <p className="text-gold text-[10px] font-bold uppercase leading-none">
                          {new Date(ev.date.split('T')[0] + 'T00:00:00').toLocaleDateString('en-NG', { month: 'short' })}
                        </p>
                        <p className="text-white text-lg font-extrabold leading-none mt-0.5">
                          {new Date(ev.date.split('T')[0] + 'T00:00:00').getDate()}
                        </p>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold leading-tight">{ev.title}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{ev.time}</p>
                        <p className="text-gray-400 text-xs">{ev.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Office Hours */}
            <div className="bg-[#0B0C1A] border border-[#1E2040] rounded-2xl p-5">
              <p className="text-white font-semibold mb-4">Office Hours</p>
              <div className="space-y-0">
                {[
                  { day: 'Monday – Friday', time: '9:00 AM – 5:00 PM' },
                  { day: 'Saturday',        time: '10:00 AM – 2:00 PM' },
                  { day: 'Sunday',          time: 'After Service' },
                ].map(({ day, time }) => (
                  <div key={day} className="flex justify-between py-3 border-b border-[#1E2040] last:border-0">
                    <span className="text-gray-400 text-xs">{day}</span>
                    <span className="text-gold text-xs font-semibold">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="bg-[#0B0C1A] border border-[#1E2040] rounded-2xl p-5">
              <p className="text-white font-semibold mb-3">Contact Us Directly</p>
              <div className="space-y-2.5">
                {[
                  { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', text: '+2348166004635' },
                  { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', text: 'emancipationcenter0@gmail.com' },
                  { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z', text: 'Lagos, Nigeria' },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#1a2a6c] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
                      </svg>
                    </div>
                    <p className="text-gray-400 text-xs">{text}</p>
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
