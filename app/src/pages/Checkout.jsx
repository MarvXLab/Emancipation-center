import { useState, useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import ScrollReveal from '../components/ScrollReveal'
import OrderSuccess from './OrderSuccess'

const STEPS = ['Shipping', 'Payment', 'Review']

export default function Checkout() {
  const { state }   = useLocation()
  const navigate    = useNavigate()
  const { user }    = useAuth()
  const cart        = state?.cart || []

  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '',
    phone: '', address: '', city: '', state: '',
    paymentMethod: 'transfer',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')

  // Load Paystack inline script once
  useEffect(() => {
    if (document.getElementById('paystack-js')) return
    const s = document.createElement('script')
    s.id  = 'paystack-js'
    s.src = 'https://js.paystack.co/v1/inline.js'
    s.async = true
    document.body.appendChild(s)
  }, [])

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = subtotal > 10000 ? 0 : 1500
  const total    = subtotal + shipping

  const placeOrder = async (paystackRef = null) => {
    setLoading(true)
    setError('')
    try {
      await axios.post('/api/orders', { items: cart, form, subtotal, shipping, total, paystackRef })
      setSubmitted(true)
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.paymentMethod === 'paystack') {
      const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY
      if (!publicKey || !window.PaystackPop) {
        setError('Payment system not ready. Please refresh and try again.')
        return
      }
      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: form.email,
        amount: total * 100, // kobo
        currency: 'NGN',
        ref: `CAC-${Date.now()}`,
        metadata: { name: form.name, phone: form.phone },
        onSuccess: (tx) => placeOrder(tx.reference),
        onCancel: () => setError('Payment was cancelled.'),
      })
      handler.openIframe()
    } else {
      placeOrder(null)
    }
  }

  if (cart.length === 0 && !submitted) {
    return (
      <main className="min-h-screen pt-14 bg-bg flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted mb-4 text-sm">Your cart is empty.</p>
          <Link to="/books" className="btn-gold">Browse Books</Link>
        </div>
      </main>
    )
  }

  if (submitted) {
    return <OrderSuccess form={form} total={total} />
  }

  return (
    <main className="pt-14 min-h-screen bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <ScrollReveal animation="fade-up" className="mb-8">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Store</p>
          <h1 className="text-3xl font-bold text-white">Checkout</h1>
        </ScrollReveal>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                i === step ? 'bg-gold text-bg' : i < step ? 'bg-gold/20 text-gold' : 'bg-card border border-border text-muted'
              }`}>
                <span>{i + 1}</span>
                <span>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`w-8 h-px ${i < step ? 'bg-gold' : 'bg-border'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-5">

            {step === 0 && (
              <div className="card space-y-4">
                <h2 className="text-white font-semibold mb-2">Shipping Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-muted mb-1.5">Full Name</label>
                    <input type="text" required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Email</label>
                    <input type="email" required className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Phone</label>
                    <input type="tel" required className="input-field" placeholder="08012345678" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-muted mb-1.5">Delivery Address</label>
                    <input type="text" required className="input-field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">City</label>
                    <input type="text" required className="input-field" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">State</label>
                    <input type="text" required className="input-field" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                  </div>
                </div>
                <button type="button" onClick={() => setStep(1)} className="btn-gold w-full text-center mt-2">Continue to Payment</button>
              </div>
            )}

            {step === 1 && (
              <div className="card space-y-3">
                <h2 className="text-white font-semibold mb-2">Payment Method</h2>
                {[
                  { value: 'transfer', label: 'Bank Transfer',          desc: 'Transfer to our church account' },
                  { value: 'paystack', label: 'Pay Online (Paystack)',   desc: 'Debit/credit card or USSD' },
                  { value: 'pickup',  label: 'Pay on Pickup',           desc: 'Pay when you collect at church' },
                ].map((opt) => (
                  <label key={opt.value} className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                    form.paymentMethod === opt.value ? 'border-gold bg-gold/5' : 'border-border hover:border-gold/40'
                  }`}>
                    <input type="radio" name="payment" value={opt.value} checked={form.paymentMethod === opt.value}
                      onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} className="mt-0.5 accent-gold" />
                    <div>
                      <p className="text-white font-medium text-sm">{opt.label}</p>
                      <p className="text-muted text-xs mt-0.5">{opt.desc}</p>
                    </div>
                  </label>
                ))}
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setStep(0)} className="btn-ghost flex-1 text-center">Back</button>
                  <button type="button" onClick={() => setStep(2)} className="btn-gold flex-1 text-center">Review Order</button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="card space-y-4">
                <h2 className="text-white font-semibold mb-2">Review &amp; Confirm</h2>
                <div className="bg-card-2 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted">Name</span><span className="text-white">{form.name}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Email</span><span className="text-white">{form.email}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Phone</span><span className="text-white">{form.phone}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Address</span><span className="text-white text-right max-w-xs">{form.address}, {form.city}, {form.state}</span></div>
                  <div className="flex justify-between pt-2 border-t border-border"><span className="text-muted">Payment</span><span className="text-gold font-semibold capitalize">{form.paymentMethod}</span></div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="btn-ghost flex-1 text-center">Back</button>
                  <button type="submit" disabled={loading} className="btn-gold flex-1 text-center disabled:opacity-60">
                    {loading ? 'Processing...' : `Place Order — ₦${total.toLocaleString()}`}
                  </button>
                </div>
                {error && <p className="text-red-400 text-xs text-center mt-2">{error}</p>}
              </div>
            )}
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <ScrollReveal animation="slide-left">
              <div className="card sticky top-20">
                <h2 className="text-white font-semibold mb-4">Order Summary</h2>
                <div className="space-y-3 mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-10 h-14 bg-card-2 rounded overflow-hidden flex-shrink-0">
                        {item.img && <img src={item.img} alt={item.title} className="w-full h-full object-cover" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-xs font-medium truncate">{item.title}</p>
                        <p className="text-muted text-xs">Qty: {item.qty}</p>
                      </div>
                      <span className="text-gold text-xs font-semibold whitespace-nowrap">₦{(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-xs"><span className="text-muted">Subtotal</span><span className="text-white">₦{subtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-xs"><span className="text-muted">Shipping</span><span className={shipping === 0 ? 'text-gold' : 'text-white'}>{shipping === 0 ? 'Free' : `₦${shipping.toLocaleString()}`}</span></div>
                  <div className="flex justify-between font-bold pt-2 border-t border-border">
                    <span className="text-white text-sm">Total</span>
                    <span className="text-gold">₦{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </main>
  )
}
