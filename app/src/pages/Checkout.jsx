import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ScrollReveal from '../components/ScrollReveal'

export default function Checkout() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const cart = state?.cart || []

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    paymentMethod: 'transfer',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = subtotal > 10000 ? 0 : 1500
  const total = subtotal + shipping

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  if (cart.length === 0 && !submitted) {
    return (
      <main className="min-h-screen pt-16 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted mb-4">Your cart is empty.</p>
          <Link to="/books" className="btn-gold">Browse Books</Link>
        </div>
      </main>
    )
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
            <h2 className="text-white text-2xl font-bold mb-3">Order Placed!</h2>
            <p className="text-muted mb-6">
              Thank you for your order. We will contact you at <span className="text-gold">{form.email}</span> with delivery details.
            </p>
            <Link to="/books" className="btn-gold">Continue Shopping</Link>
          </div>
        </ScrollReveal>
      </main>
    )
  }

  return (
    <main className="pt-16 min-h-screen">
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal animation="fade-up" className="mb-10">
            <h1 className="section-title">Checkout</h1>
            <div className="gold-line" />
          </ScrollReveal>

          <div className="grid lg:grid-cols-5 gap-8">
            <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
              <div className="card">
                <h2 className="text-white font-semibold mb-5">Shipping Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm text-muted mb-2">Full Name</label>
                    <input type="text" required className="input-field" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2">Email</label>
                    <input type="email" required className="input-field" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2">Phone</label>
                    <input type="tel" required className="input-field" placeholder="08012345678" value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm text-muted mb-2">Delivery Address</label>
                    <input type="text" required className="input-field" placeholder="Street address" value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2">City</label>
                    <input type="text" required className="input-field" value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2">State</label>
                    <input type="text" required className="input-field" value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })} />
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="text-white font-semibold mb-5">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { value: 'transfer', label: 'Bank Transfer', desc: 'Transfer to our church account' },
                    { value: 'paystack', label: 'Pay Online (Paystack)', desc: 'Debit/credit card or USSD' },
                    { value: 'pickup', label: 'Pay on Pickup', desc: 'Pay when you collect at church' },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                        form.paymentMethod === opt.value ? 'border-gold bg-gold/5' : 'border-border hover:border-gold/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.value}
                        checked={form.paymentMethod === opt.value}
                        onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                        className="mt-1 accent-gold"
                      />
                      <div>
                        <p className="text-white font-medium text-sm">{opt.label}</p>
                        <p className="text-muted text-xs mt-0.5">{opt.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full text-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : `Place Order — ₦${total.toLocaleString()}`}
              </button>
            </form>

            <div className="lg:col-span-2">
              <ScrollReveal animation="slide-left">
                <div className="card sticky top-24">
                  <h2 className="text-white font-semibold mb-5">Order Summary</h2>
                  <div className="space-y-3 mb-5">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-white text-sm truncate">{item.title}</p>
                          <p className="text-muted text-xs">Qty: {item.qty}</p>
                        </div>
                        <span className="text-gold text-sm font-medium whitespace-nowrap">
                          ₦{(item.price * item.qty).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Subtotal</span>
                      <span className="text-white">₦{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Shipping</span>
                      <span className={shipping === 0 ? 'text-gold' : 'text-white'}>
                        {shipping === 0 ? 'Free' : `₦${shipping.toLocaleString()}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold pt-2 border-t border-border">
                      <span className="text-white">Total</span>
                      <span className="text-gold text-lg">₦{total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
