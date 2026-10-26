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
  // Server-confirmed totals — fetched when user advances to Review step
  const [serverTotals, setServerTotals] = useState(null)
  const [totalsLoading, setTotalsLoading] = useState(false)

  const subtotal = serverTotals?.subtotal ?? cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const shipping = serverTotals?.shipping ?? (subtotal > 10000 ? 0 : 1500)
  const total    = serverTotals?.total    ?? (subtotal + shipping)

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

  const handleContinue = async () => {
    if (!validateStep0()) return
    setTotalsLoading(true)
    setServerError('')
    try {
      const res = await axios.post('/api/orders/preview', { items: cart }, { withCredentials: true })
      setServerTotals(res.data)
    } catch {
      // Non-fatal — fall back to client estimate; server will re-validate on pay
    } finally {
      setTotalsLoading(false)
    }
    setStep(1)
  }

  const handlePay = async () => {
    setLoading(true)
    setServerError('')
    try {
      const res = await axios.post('/api/orders/initialize-payment', {
        items: cart, form, subtotal, shipping, total,
      })
      window.location.href = res.data.authorization_url
    } catch (err) {
      setServerError(err?.response?.data?.message || 'Failed to initialize payment. Please try again.')
      setLoading(false)
    }
  }

  if (cart.length === 0 && !submitted) {
    return (
      <main className="min-h-screen pt-14 bg-[#0B0C1A] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-gray-400 mb-4 text-sm">Your cart is empty.</p>
          <Link to="/books" className="btn-gold">Browse Books</Link>
        </div>
      </main>
    )
  }

  if (submitted) return <OrderSuccess form={form} total={total} />

  return (
    <main className="pt-14 min-h-screen bg-[#0B0C1A]">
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
                i === step ? 'bg-gold text-[#0B0C1A]' : i < step ? 'bg-gold/20 text-gold' : 'bg-[#0d0e1f] border border-white/10 text-gray-400'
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
              <div className="bg-[#13142A] border border-[#1a2a6c]/60 rounded-xl p-5 space-y-4">
                <h2 className="text-white font-semibold">Shipping Information</h2>

                {/* Use account details toggle */}
                {user && (
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-[#1a2a6c]/60 bg-[#0d0e1f] cursor-pointer hover:border-gold/40 transition-colors">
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
                    <label className="block text-xs text-gray-400 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      className={`w-full bg-[#0d0e1f] border text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 ${errors.name ? 'border-red-500' : 'border-[#1a2a6c]/60'}`}
                      value={form.name}
                      onChange={(e) => set('name', e.target.value)}
                      readOnly={useAccount}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5">Email</label>
                    <input
                      type="email"
                      className={`w-full bg-[#0d0e1f] border text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 ${errors.email ? 'border-red-500' : 'border-[#1a2a6c]/60'}`}
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      readOnly={useAccount}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      className={`w-full bg-[#0d0e1f] border text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 ${errors.phone ? 'border-red-500' : 'border-[#1a2a6c]/60'}`}
                      placeholder="08012345678"
                      value={form.phone}
                      onChange={(e) => set('phone', e.target.value)}
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-gray-400 mb-1.5">Delivery Address</label>
                    <input
                      type="text"
                      className={`w-full bg-[#0d0e1f] border text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 ${errors.address ? 'border-red-500' : 'border-[#1a2a6c]/60'}`}
                      placeholder="House number, street name"
                      value={form.address}
                      onChange={(e) => set('address', e.target.value)}
                    />
                    {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5">City</label>
                    <input
                      type="text"
                      className={`w-full bg-[#0d0e1f] border text-white placeholder-gray-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 ${errors.city ? 'border-red-500' : 'border-[#1a2a6c]/60'}`}
                      value={form.city}
                      onChange={(e) => set('city', e.target.value)}
                    />
                    {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5">State</label>
                    <select
                      className={`w-full bg-[#0d0e1f] border text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all duration-200 ${errors.state ? 'border-red-500' : 'border-[#1a2a6c]/60'}`}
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

                <button type="button" onClick={handleContinue} disabled={totalsLoading} className="btn-gold w-full text-center mt-2 disabled:opacity-60">
                  {totalsLoading ? 'Calculating...' : 'Continue to Review'}
                </button>
              </div>
            )}

            {/* Step 1 — Review & Pay */}
            {step === 1 && (
              <div className="bg-[#13142A] border border-[#1a2a6c]/60 rounded-xl p-5 space-y-4">
                <h2 className="text-white font-semibold">Review &amp; Pay</h2>

                <div className="bg-[#0d0e1f] rounded-xl p-4 space-y-2 text-sm border border-[#1a2a6c]/60">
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
                    <p className="text-muted text-xs mt-0.5">Card, bank transfer, USSD or mobile money</p>
                  </div>
                </div>

                {serverError && <p className="text-red-400 text-xs text-center">{serverError}</p>}

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(0)} className="border border-white/20 text-white font-semibold px-6 py-2.5 rounded-lg hover:border-gold/60 transition-all duration-200 flex-1 text-center text-sm">Back</button>
                  <button
                    type="button"
                    onClick={handlePay}
                    disabled={loading}
                    className="btn-gold flex-1 text-center disabled:opacity-60"
                  >
                    {loading ? 'Preparing...' : `Pay \u20a6${total.toLocaleString()}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <ScrollReveal animation="slide-left">
              <div className="bg-[#13142A] border border-[#1a2a6c]/60 rounded-xl p-5 sticky top-20">
                <h2 className="text-white font-semibold mb-4">Order Summary</h2>
                <div className="space-y-3 mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-10 h-14 bg-[#13142A] rounded overflow-hidden flex-shrink-0">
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
