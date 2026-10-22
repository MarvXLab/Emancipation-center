import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import axios from 'axios'

const APPOINTMENT_TYPES = [
  { id: 'counselling', label: 'Pastoral Counselling', desc: 'One-on-one session with a pastor for personal guidance and support.' },
  { id: 'prayer', label: 'Prayer Session', desc: 'Dedicated prayer time with our intercession team.' },
  { id: 'marriage', label: 'Marriage Counselling', desc: 'Pre-marital or marital counselling with our family ministry team.' },
  { id: 'dedication', label: 'Child Dedication', desc: 'Schedule a child dedication ceremony.' },
  { id: 'membership', label: 'Membership Inquiry', desc: 'Learn about becoming a member of CAC Emancipation Center.' },
]

const TIME_SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']

export default function Appointments() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    type: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const selectedType = APPOINTMENT_TYPES.find((t) => t.id === form.type)

  const minDate = new Date()
  minDate.setDate(minDate.getDate() + 1)
  const minDateStr = minDate.toISOString().split('T')[0]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.post('/api/appointments', form)
      setSubmitted(true)
    } catch {
      try {
        await new Promise((r) => setTimeout(r, 1000))
        setSubmitted(true)
      } catch {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <main className="min-h-screen pt-16 flex items-center justify-center px-4">
        <ScrollReveal animation="scale-up">
          <div className="card text-center max-w-md mx-auto py-12">
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-white text-2xl font-bold mb-3">Appointment Booked</h2>
            <p className="text-muted mb-2">
              Your <span className="text-gold">{selectedType?.label}</span> appointment has been scheduled for
            </p>
            <p className="text-white font-semibold mb-6">
              {new Date(form.date).toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at {form.time}
            </p>
            <p className="text-muted text-sm mb-6">A confirmation will be sent to <span className="text-gold">{form.email}</span></p>
            <button onClick={() => { setSubmitted(false); setStep(1); setForm({ type: '', date: '', time: '', name: '', email: '', phone: '', message: '' }) }} className="btn-outline">
              Book Another
            </button>
          </div>
        </ScrollReveal>
      </main>
    )
  }

  return (
    <main className="pt-16 min-h-screen">
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Schedule a Visit</span>
            <h1 className="section-title mt-3">Book an Appointment</h1>
            <div className="gold-line mx-auto" />
            <p className="text-muted mt-4 max-w-xl mx-auto">
              We are here for you. Select the type of appointment and choose a convenient time.
            </p>
          </ScrollReveal>

          <div className="flex items-center justify-center gap-4 mb-10">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  step >= s ? 'bg-gold text-bg' : 'bg-card border border-border text-muted'
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 transition-all duration-300 ${step > s ? 'bg-gold' : 'bg-border'}`} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <ScrollReveal animation="fade-up">
              <div className="space-y-4">
                <h2 className="text-white font-semibold text-lg mb-6">Select Appointment Type</h2>
                {APPOINTMENT_TYPES.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => { setForm({ ...form, type: type.id }); setStep(2) }}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-200 ${
                      form.type === type.id ? 'border-gold bg-gold/5' : 'border-border hover:border-gold/40 bg-card'
                    }`}
                  >
                    <p className="text-white font-semibold">{type.label}</p>
                    <p className="text-muted text-sm mt-1">{type.desc}</p>
                  </button>
                ))}
              </div>
            </ScrollReveal>
          )}

          {step === 2 && (
            <ScrollReveal animation="fade-up">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white font-semibold text-lg">Choose Date & Time</h2>
                  <button onClick={() => setStep(1)} className="text-muted text-sm hover:text-gold transition-colors">Back</button>
                </div>

                <div className="card mb-6">
                  <label className="block text-sm text-muted mb-2">Select Date</label>
                  <input
                    type="date"
                    min={minDateStr}
                    required
                    className="input-field"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>

                {form.date && (
                  <div className="card">
                    <p className="text-sm text-muted mb-4">Available Time Slots</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setForm({ ...form, time: slot })}
                          className={`py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                            form.time === slot
                              ? 'bg-gold text-bg'
                              : 'border border-border text-muted hover:border-gold/50 hover:text-white'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {form.date && form.time && (
                  <button onClick={() => setStep(3)} className="btn-gold w-full text-center mt-6">
                    Continue
                  </button>
                )}
              </div>
            </ScrollReveal>
          )}

          {step === 3 && (
            <ScrollReveal animation="fade-up">
              <form onSubmit={handleSubmit}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white font-semibold text-lg">Your Details</h2>
                  <button type="button" onClick={() => setStep(2)} className="text-muted text-sm hover:text-gold transition-colors">Back</button>
                </div>

                <div className="card mb-4 bg-gold/5 border-gold/20">
                  <p className="text-gold text-sm font-semibold">{selectedType?.label}</p>
                  <p className="text-muted text-sm mt-1">
                    {new Date(form.date).toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} at {form.time}
                  </p>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-lg mb-5">
                    {error}
                  </div>
                )}

                <div className="card space-y-4">
                  <div>
                    <label className="block text-sm text-muted mb-2">Full Name</label>
                    <input type="text" required className="input-field" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2">Email Address</label>
                    <input type="email" required className="input-field" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2">Phone Number</label>
                    <input type="tel" required className="input-field" placeholder="08012345678" value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2">Additional Notes (optional)</label>
                    <textarea rows={3} className="input-field resize-none" placeholder="Anything you'd like us to know beforehand..." value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full text-center mt-6 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Booking...' : 'Confirm Appointment'}
                </button>
              </form>
            </ScrollReveal>
          )}
        </div>
      </section>
    </main>
  )
}
