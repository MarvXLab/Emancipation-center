import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import ScrollReveal from '../components/ScrollReveal'
import OrderSuccess from './OrderSuccess'

const STEPS = ['Shipping', 'Review & Pay']

const NIGERIAN_STATES = [
  'Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno',
  'Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','FCT','Gombe','Imo',
  'Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa',
  'Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba',
  'Yobe','Zamfara',
]

export default function Checkout() {
  const { state }  = useLocation()
  const navigate   = useNavigate()
  const { user }   = useAuth()
  const cart       = state?.cart || []

  const [step, setStep]         = useState(0)
  const [useAccount, setUseAccount] = useState(true)
  const [form, setForm]         = useState({
    name:    user?.name  || '',
    email:   user?.email || '',
    phone:   '',
    address: '',
    city:    '',
    state:   '',
  })
  const [errors, setErrors]     = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [serverError, setServerError] = useState('')

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = subtotal > 10000 ? 0 : 1500
  const total    = subtotal + shipping

  const set = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: '' }))
  }

  const toggleUseAccount = (checked) => {
    setUseAccount(checked)
    if (checked) {
      setForm((f) => ({ ...f, name: user?.name || '', email: user?.email || '' }))
    }
  }

  const validateStep0 = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Full name is required'
    if (!form.email.trim())   e.email   = 'Email is required'
    if (!form.phone.trim())   e.phone   = 'Phone number is required'
    if (!form.address.trim()) e.address = 'Delivery address is required'
    if (!form.city.trim())    e.city    = 'City is required'
    if (!form.state)          e.state   = 'State is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleContinue = () => {
    if (validateStep0()) setStep(1)
  }

  const handlePay = async () => {
    const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY
    if (!publicKey) {
      setServerError('Payment configuration missing. Please contact support.')
      return
    }

    setLoading(true)
    setServerError('')

    // Save a pending order first so webhook can update it
    let orderId
    try {
      const res = await axios.post('/api/orders', {
        items: cart, form, subtotal, shipping, total,
        paystackRef: null, // will be updated by webhook on success
      })
      orderId = res.data.id
    } catch (err) {
      setServerError(err?.response?.data?.message || 'Failed to create order. Please try again.')
      setLoading(false)
      return
    }

    // Redirect to Paystack hosted payment page
    const ref = `CAC-${orderId}-${Date.now()}`
    const params = new URLSearchParams({
      key:       publicKey,
      email:     form.email,
      amount:    String(total * 100),
      currency:  'NGN',
      ref,
      metadata:  JSON.stringify({ order_id: orderId, name: form.name, phone: form.phone }),
      callback_url: `${window.location.origin}/payment-callback?order=${orderId}`,
    })

    window.location.href = `https://checkout.paystack.com/pay?${params.toString()}`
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

  if (submitted) return <OrderSuccess form={form} total={total} />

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
          <div className="lg:col-span-3 space-y-5">

            {/* Step 0 — Shipping */}
            {step === 0 && (
              <div className="card space-y-4">
                <h2 className="text-white font-semibold">Shipping Information</h2>

                {/* Use account details toggle */}
                {user && (
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card cursor-pointer hover:border-gold/40 transition-colors">
                    <input
                      type="checkbox"
                      checked={useAccount}
                      onChange={(e) => toggleUseAccount(e.target.checked)}
                      className="accent-gold w-4 h-4"
                    />
                    <div>
                      <p className="text-white text-sm font-medium">Use my account details</p>
                      <p className="text-muted text-xs">{user.name} · {user.email}</p>
                    </div>
                  </label>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-muted mb-1.5">Full Name</label>
                    <input
                      type="text"
                      className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      readOnly={useAccount}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Email</label>
                    <input
                      type="email"
                      className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      readOnly={useAccount}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                      placeholder="08012345678"
                      value={form.phone}
                      onChange={(e) => set('phone', e.target.value)}
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-muted mb-1.5">Delivery Address</label>
                    <input
                      type="text"
                      className={`input-field ${errors.address ? 'border-red-500' : ''}`}
                      placeholder="House number, street name"
                      value={form.address}
                      onChange={(e) => set('address', e.target.value)}
                    />
                    {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">City</label>
                    <input
                      type="text"
                      className={`input-field ${errors.city ? 'border-red-500' : ''}`}
                      value={form.city}
                      onChange={(e) => set('city', e.target.value)}
                    />
                    {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1.5">State</label>
                    <select
                      className={`input-field ${errors.state ? 'border-red-500' : ''}`}
                      value={form.state}
                      onChange={(e) => set('state', e.target.value)}
                    >
                      <option value="">Select state...</option>
                      {NIGERIAN_STATES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.state && <p className="text-red-400 text-xs mt-1">{errors.state}</p>}
                  </div>
                </div>

                <button type="button" onClick={handleContinue} className="btn-gold w-full text-center mt-2">
                  Continue to Review
                </button>
              </div>
            )}

            {/* Step 1 — Review & Pay */}
            {step === 1 && (
              <div className="card space-y-4">
                <h2 className="text-white font-semibold">Review &amp; Pay</h2>

                <div className="bg-[#0d0e1f] rounded-xl p-4 space-y-2 text-sm border border-border">
                  <div className="flex justify-between"><span className="text-muted">Name</span><span className="text-white">{form.name}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Email</span><span className="text-white">{form.email}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Phone</span><span className="text-white">{form.phone}</span></div>
                  <div className="flex justify-between"><span className="text-muted">Address</span><span className="text-white text-right max-w-xs">{form.address}, {form.city}, {form.state}</span></div>
                </div>

                {/* Payment info */}
                <div className="flex items-start gap-3 p-4 rounded-xl border border-gold/30 bg-gold/5">
                  <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <div>
                    <p className="text-white text-sm font-medium">Pay securely with Paystack</p>
                    <p className="text-muted text-xs mt-0.5">Card, bank transfer, USSD, or mobile money — all supported</p>
                  </div>
                </div>

                {serverError && <p className="text-red-400 text-xs text-center">{serverError}</p>}

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(0)} className="btn-ghost flex-1 text-center">Back</button>
                  <button
                    type="button"
                    onClick={handlePay}
                    disabled={loading}
                    className="btn-gold flex-1 text-center disabled:opacity-60"
                  >
                    {loading ? 'Preparing...' : `Pay ₦${total.toLocaleString()}`}
                  </button>
                </div>
              </div>
            )}
          </div>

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
