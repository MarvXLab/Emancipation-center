import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ScrollReveal from '../components/ScrollReveal'

export default function Checkout() {
  const { state } = useLocation()
  const { user } = useAuth()
  const navigate = useNavigate()
  const cart = state?.cart || []

  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '', address: '' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    localStorage.removeItem('cac_cart')
    setDone(true)
    setLoading(false)
  }

  if (done) {
    return (
      <main className="pt-16 min-h-screen flex items-center justify-center px-4">
        <ScrollReveal animation="scale-up">
          <div className="card text-center max-w-md mx-auto py-16">
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
              <span className="text-gold text-2xl">✓</span>
            </div>
            <h2 className="text-white font-bold text-2xl mb-3">Order Confirmed</h2>
            <p className="text-muted mb-6">Thank you for your order. We will contact you shortly with delivery details.</p>
            <button onClick={() => navigate('/books')} className="btn-gold">Continue Shopping</button>
          </div>
        </ScrollReveal>
      </main>
    )
  }

  if (cart.length === 0) {
    return (
      <main className="pt-16 min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted mb-4">Your cart is empty.</p>
          <button onClick={() => navigate('/books')} className="btn-gold">Go to Books</button>
        </div>
      </main>
    )
  }

  return (
    <main className="pt-16 overflow-hidden">
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal animation="fade-up" className="mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Purchase</span>
            <h1 className="section-title mt-3">Checkout</h1>
            <div className="gold-line" />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-10">
            <ScrollReveal animation="slide-right">
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-white font-semibold text-lg mb-4">Delivery Information</h2>
                {[
                  { name: 'name', label: 'Full Name', type: 'text' },
                  { name: 'email', label: 'Email Address', type: 'email' },
                  { name: 'phone', label: 'Phone Number', type: 'tel' },
                  { name: 'address', label: 'Delivery Address', type: 'text' },
                ].map(({ name, label, type }) => (
                  <div key={name}>
                    <label className="block text-muted text-sm mb-1.5">{label}</label>
                    <input
                      type={type}
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder={label}
                    />
                  </div>
                ))}
                <button type="submit" disabled={loading} className="btn-gold w-full mt-2 flex items-center justify-center gap-2">
                  {loading ? <span className="w-5 h-5 border-2 border-bg border-t-transparent rounded-full animate-spin" /> : null}
                  {loading ? 'Processing...' : `Pay ₦${total.toLocaleString()}`}
                </button>
              </form>
            </ScrollReveal>

            <ScrollReveal animation="slide-left">
              <div>
                <h2 className="text-white font-semibold text-lg mb-4">Order Summary</h2>
                <div className="card space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">{item.title}</p>
                        <p className="text-muted text-xs">Qty: {item.qty}</p>
                      </div>
                      <span className="text-gold font-semibold text-sm">₦{(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="border-t border-border pt-4 flex items-center justify-between">
                    <span className="text-muted font-medium">Total</span>
                    <span className="text-gold font-bold text-xl">₦{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  )
}
