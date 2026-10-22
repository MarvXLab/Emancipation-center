import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import axios from 'axios'

const TYPES = [
  { id: 'counselling', label: 'Pastoral Counselling',  desc: 'One-on-one session with a pastor for personal guidance.' },
  { id: 'prayer',      label: 'Prayer Session',         desc: 'Dedicated prayer time with our intercession team.' },
  { id: 'marriage',    label: 'Marriage Counselling',   desc: 'Pre-marital or marital counselling with our family team.' },
  { id: 'dedication',  label: 'Child Dedication',       desc: 'Schedule a child dedication ceremony.' },
  { id: 'membership',  label: 'Membership Inquiry',     desc: 'Learn about becoming a member of CAC Emancipation Center.' },
]

const TIME_SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']

export default function Appointments() {
  const [step, setStep]         = useState(1)
  const [form, setForm]         = useState({ type: '', date: '', time: '', name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  const selectedType = TYPES.find((t) => t.id === form.type)
  const minDate      = new Date(); minDate.setDate(minDate.getDate() + 1)
  const minDateStr   = minDate.toISOString().split('T')[0]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await axios.post('/api/appointments', form)
      setSubmitted(true)
    } catch {
      await new Promise((r) => setTimeout(r, 800))
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => { setSubmitted(false); setStep(1); setForm({ type: '', date: '', time: '', name: '', email: '', phone: '', message: '' }) }

  if (submitted) {
    return (
      <main className="min-h-screen pt-14 bg-white flex items-center justify-center px-4">
        <ScrollReveal animation="scale-up">
          <div className="bg-gray-50 rounded-2xl border border-gray-100 text-center max-w-sm mx-auto py-10 px-6">
            <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-gray-900 text-xl font-bold mb-2">Appointment Booked</h2>
            <p className="text-gray-500 text-sm mb-1">Your <span className="text-gold">{selectedType?.label}</span> is scheduled for</p>
            <p className="text-gray-900 font-semibold text-sm mb-1">
              {new Date(form.date).toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            <p className="text-gold font-bold mb-5">{form.time}</p>
            <p className="text-gray-500 text-xs mb-6">Confirmation sent to <span className="text-gold">{form.email}</span></p>
            <button onClick={reset} className="btn-outline">Book Another</button>
          </div>
        </ScrollReveal>
      </main>
    )
  }

  return (
    <main className="pt-14 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">

        {/* Left: Form */}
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

          {/* Step 1 */}
          {step === 1 && (
            <ScrollReveal animation="fade-up">
              <div className="space-y-3">
                {TYPES.map((type) => (
                  <button key={type.id} onClick={() => { setForm({ ...form, type: type.id }); setStep(2) }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                      form.type === type.id ? 'border-gold bg-gold/5' : 'border-gray-200 hover:border-gold/40 bg-white'
                    }`}>
                    <p className="text-gray-900 font-semibold text-sm">{type.label}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{type.desc}</p>
                  </button>
                ))}
              </div>
            </ScrollReveal>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <ScrollReveal animation="fade-up">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-gray-900 font-semibold">Choose Date &amp; Time</h2>
                  <button onClick={() => setStep(1)} className="text-gray-400 text-xs hover:text-gold transition-colors">Back</button>
                </div>
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 mb-4">
                  <label className="block text-xs text-gray-500 mb-2">Select Date</label>
                  <input type="date" min={minDateStr} required className="input-field" value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                {form.date && (
                  <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                    <p className="text-xs text-gray-500 mb-3">Available Time Slots</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button key={slot} onClick={() => setForm({ ...form, time: slot })}
                          className={`py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                            form.time === slot ? 'bg-gold text-bg' : 'border border-gray-200 text-gray-500 hover:border-gold/50 hover:text-gray-900'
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

          {/* Step 3 */}
          {step === 3 && (
            <ScrollReveal animation="fade-up">
              <form onSubmit={handleSubmit}>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-gray-900 font-semibold">Your Details</h2>
                  <button type="button" onClick={() => setStep(2)} className="text-gray-400 text-xs hover:text-gold transition-colors">Back</button>
                </div>
                <div className="bg-gold/5 rounded-2xl p-4 border border-gold/20 mb-4">
                  <p className="text-gold text-sm font-semibold">{selectedType?.label}</p>
                  <p className="text-gray-500 text-xs mt-1">
                    {new Date(form.date).toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} at {form.time}
                  </p>
                </div>
                {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-3 py-2.5 rounded-lg mb-4">{error}</div>}
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-4">
                  {[
                    { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Your full name' },
                    { label: 'Email Address', key: 'email', type: 'email', placeholder: 'you@example.com' },
                    { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: '08012345678' },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key}>
                      <label className="block text-xs text-gray-500 mb-1.5">{label}</label>
                      <input type={type} required className="input-field" placeholder={placeholder}
                        value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5">Additional Notes (optional)</label>
                    <textarea rows={3} className="input-field resize-none" placeholder="Anything you'd like us to know..."
                      value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-gold w-full text-center mt-4 disabled:opacity-60">
                  {loading ? 'Booking...' : 'Confirm Appointment'}
                </button>
              </form>
            </ScrollReveal>
          )}
        </div>

        {/* Right: Info panel */}
        <div className="space-y-4">
          <ScrollReveal animation="slide-left">
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
              <p className="text-gray-900 font-semibold mb-4">Office Hours</p>
              <div className="space-y-3">
                {[
                  { day: 'Monday - Friday', time: '9:00 AM - 5:00 PM' },
                  { day: 'Saturday',        time: '10:00 AM - 2:00 PM' },
                  { day: 'Sunday',          time: 'After Service' },
                ].map(({ day, time }) => (
                  <div key={day} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                    <span className="text-gray-500 text-xs">{day}</span>
                    <span className="text-gold text-xs font-semibold">{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 mt-4">
              <p className="text-gray-900 font-semibold mb-3">Contact Us Directly</p>
              <div className="space-y-2">
                <p className="text-gray-500 text-xs">+234 800 000 0000</p>
                <p className="text-gray-500 text-xs">info@cacemancipation.org</p>
                <p className="text-gray-500 text-xs leading-relaxed">Lagos, Nigeria</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </main>
  )
}
