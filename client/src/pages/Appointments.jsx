import { useState } from 'react'
import axios from 'axios'
import ScrollReveal from '../components/ScrollReveal'

const types = ['Pastoral Counselling', 'Prayer Session', 'Marriage Counselling', 'Business Mentorship', 'Youth Mentorship', 'General Enquiry']

export default function Appointments() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: '', date: '', time: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.post('/api/appointments', form)
      setSuccess(true)
      setForm({ name: '', email: '', phone: '', type: '', date: '', time: '', message: '' })
    } catch {
      setError('Failed to book appointment. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="pt-16 overflow-hidden">
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Meet With Us</span>
            <h1 className="section-title mt-3">Book an Appointment</h1>
            <div className="gold-line mx-auto" />
            <p className="text-muted mt-4 max-w-xl mx-auto">
              Schedule a session with our pastoral team. We are here to support, counsel and pray with you.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <ScrollReveal animation="slide-right">
              <div className="space-y-6">
                <div className="card">
                  <h3 className="text-white font-semibold mb-4">Available Sessions</h3>
                  <ul className="space-y-3">
                    {types.map(t => (
                      <li key={t} className="flex items-center gap-3 text-muted text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card">
                  <h3 className="text-white font-semibold mb-3">Office Hours</h3>
                  <ul className="space-y-2 text-muted text-sm">
                    <li className="flex justify-between"><span>Monday to Friday</span><span className="text-white">9am to 5pm</span></li>
                    <li className="flex justify-between"><span>Saturday</span><span className="text-white">10am to 2pm</span></li>
                    <li className="flex justify-between"><span>Sunday</span><span className="text-white">After Service</span></li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-left">
              {success ? (
                <div className="card text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-4">
                    <span className="text-gold text-2xl">✓</span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">Appointment Booked</h3>
                  <p className="text-muted text-sm mb-6">We will confirm your appointment via email within 24 hours.</p>
                  <button onClick={() => setSuccess(false)} className="btn-outline">Book Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card space-y-5">
                  <h3 className="text-white font-semibold text-lg">Your Details</h3>
                  {[
                    { name: 'name', label: 'Full Name', type: 'text' },
                    { name: 'email', label: 'Email Address', type: 'email' },
                    { name: 'phone', label: 'Phone Number', type: 'tel' },
                  ].map(({ name, label, type }) => (
                    <div key={name}>
                      <label className="block text-muted text-sm mb-1.5">{label}</label>
                      <input type={type} name={name} value={form[name]} onChange={handleChange} required className="input-field" placeholder={label} />
                    </div>
                  ))}

                  <div>
                    <label className="block text-muted text-sm mb-1.5">Appointment Type</label>
                    <select name="type" value={form.type} onChange={handleChange} required className="input-field">
                      <option value="">Select a session type</option>
                      {types.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-muted text-sm mb-1.5">Preferred Date</label>
                      <input type="date" name="date" value={form.date} onChange={handleChange} required className="input-field" />
                    </div>
                    <div>
                      <label className="block text-muted text-sm mb-1.5">Preferred Time</label>
                      <input type="time" name="time" value={form.time} onChange={handleChange} required className="input-field" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-muted text-sm mb-1.5">Additional Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={3} className="input-field resize-none" placeholder="Tell us briefly what you would like to discuss..." />
                  </div>

                  {error && <p className="text-red-400 text-sm">{error}</p>}

                  <button type="submit" disabled={loading} className="btn-gold w-full flex items-center justify-center gap-2">
                    {loading && <span className="w-5 h-5 border-2 border-bg border-t-transparent rounded-full animate-spin" />}
                    {loading ? 'Booking...' : 'Book Appointment'}
                  </button>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  )
}
