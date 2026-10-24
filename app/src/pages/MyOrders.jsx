import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import ScrollReveal from '../components/ScrollReveal'

const STATUS_CFG = {
  pending_payment: { label: 'Pending Payment', step: 0 },
  paid:            { label: 'Paid',             step: 1 },
  processing:      { label: 'Processing',       step: 1 },
  in_transit:      { label: 'In Transit',       step: 2 },
  delivered:       { label: 'Delivered',        step: 3 },
}

const STEPS = ['Confirmed', 'Packaged', 'In Transit', 'Delivered']

function ProgressStepper({ status }) {
  const active = STATUS_CFG[status]?.step ?? 0

  if (status === 'pending_payment') {
    return (
      <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
        <svg className="w-4 h-4 text-amber-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-amber-700 text-xs font-medium">Payment was not completed. File a complaint below if money was deducted.</p>
      </div>
    )
  }

  return (
    <div className="flex items-center">
      {STEPS.map((step, i) => {
        const done    = i < active
        const current = i === active
        const last    = i === STEPS.length - 1
        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                done    ? 'bg-navy border-navy' :
                current ? 'bg-white border-gold' :
                          'bg-white border-border'
              }`}>
                {done ? (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <div className={`w-1.5 h-1.5 rounded-full ${current ? 'bg-gold' : 'bg-border'}`} />
                )}
              </div>
              <p className={`text-[9px] font-semibold whitespace-nowrap ${
                done ? 'text-navy' : current ? 'text-gold' : 'text-muted'
              }`}>{step}</p>
            </div>
            {!last && (
              <div className="flex-1 h-px mx-1 mb-4 bg-border rounded-full overflow-hidden relative">
                <div
                  className="absolute inset-y-0 left-0 bg-navy rounded-full transition-all duration-700"
                  style={{ width: done ? '100%' : '0%' }}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function OrderCard({ order, onComplaintFiled }) {
  const [open, setOpen]     = useState(false)
  const [showForm, setForm] = useState(false)
  const [msg, setMsg]       = useState('')
  const [filing, setFiling] = useState(false)
  const [filed, setFiled]   = useState(false)

  const cfg       = STATUS_CFG[order.status] || STATUS_CFG.in_transit
  const itemCount = order.items?.reduce((s, i) => s + i.qty, 0) ?? 0
  const progress  = ((cfg.step) / (STEPS.length - 1)) * 100

  const fileComplaint = async () => {
    if (!msg.trim()) return
    setFiling(true)
    try {
      await axios.post(`/api/orders/${order.id}/complaint`, { message: msg })
      setFiled(true)
      setForm(false)
      onComplaintFiled()
    } catch { /* keep form open */ }
    finally { setFiling(false) }
  }

  return (
    <div className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
      open ? 'border-gray-300 shadow-md' : 'border-border shadow-sm hover:shadow-md hover:border-gray-300'
    }`}>

      {/* Header */}
      <button onClick={() => setOpen(p => !p)} className="w-full text-left">
        <div className="flex items-center gap-4 px-5 py-4">

          {/* Book thumbnail */}
          <div className="w-10 h-14 rounded-lg overflow-hidden flex-shrink-0 border border-border bg-gray-50">
            <img
              src={order.items?.[0]?.img || '/book.png'}
              alt="order"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-navy font-bold text-sm font-mono">#{order.id}</p>
              <span className="text-[10px] font-semibold text-muted bg-gray-100 border border-border px-2 py-0.5 rounded-full">
                {cfg.label}
              </span>
            </div>
            <p className="text-muted text-xs mt-0.5">
              {new Date(order.date).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
              {' '}&bull;{' '}{itemCount} item{itemCount !== 1 ? 's' : ''}
            </p>
            {/* Progress bar */}
            {order.status !== 'pending_payment' && (
              <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden w-32">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>

          {/* Amount + chevron */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <p className="text-navy font-extrabold text-base">₦{Number(order.total).toLocaleString()}</p>
            <div className={`w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
              <svg className="w-3.5 h-3.5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </button>

      {/* Expanded */}
      {open && (
        <div className="border-t border-border">

          {/* Items */}
          <div className="px-5 pt-5 pb-4 space-y-2">
            <p className="text-muted text-[10px] font-semibold uppercase tracking-widest mb-3">Items Ordered</p>
            {order.items?.map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-border">
                <div className="w-9 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-border bg-white">
                  <img
                    src={item.img || '/book.png'}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-navy text-xs font-semibold truncate">{item.title}</p>
                  <p className="text-muted text-xs mt-0.5">Qty {item.qty} &times; ₦{Number(item.price).toLocaleString()}</p>
                </div>
                <p className="text-navy text-sm font-bold flex-shrink-0">₦{(item.price * item.qty).toLocaleString()}</p>
              </div>
            ))}
          </div>

          {/* Receipt */}
          <div className="mx-5 mb-4 rounded-xl border border-border overflow-hidden">
            <div className="divide-y divide-border">
              <div className="flex justify-between px-4 py-2.5 bg-white">
                <span className="text-muted text-xs">Subtotal</span>
                <span className="text-navy text-xs font-medium">₦{Number(order.subtotal).toLocaleString()}</span>
              </div>
              <div className="flex justify-between px-4 py-2.5 bg-white">
                <span className="text-muted text-xs">Shipping</span>
                <span className="text-navy text-xs font-medium">
                  {order.shipping === 0 ? 'Free' : `₦${Number(order.shipping).toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between px-4 py-3 bg-gray-50">
                <span className="text-navy text-xs font-bold">Total</span>
                <span className="text-navy text-sm font-extrabold">₦{Number(order.total).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Stepper */}
          <div className="px-5 mb-4">
            <p className="text-muted text-[10px] font-semibold uppercase tracking-widest mb-3">Order Status</p>
            <ProgressStepper status={order.status} />
          </div>

          {/* Delivery */}
          <div className="mx-5 mb-4 flex items-start gap-3 bg-gray-50 rounded-xl border border-border p-4">
            <div className="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center flex-shrink-0">
              <svg className="w-3.5 h-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-muted text-[10px] font-semibold uppercase tracking-widest">Delivering to</p>
              <p className="text-navy text-sm font-semibold mt-0.5">{order.form?.name}</p>
              <p className="text-muted text-xs mt-0.5">{order.form?.address}, {order.form?.city}, {order.form?.state}</p>
              <p className="text-muted text-xs">{order.form?.phone}</p>
            </div>
          </div>

          {/* Complaint */}
          <div className="px-5 pb-5">
            {filed ? (
              <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-green-700 text-xs font-medium">Complaint submitted. We will respond within 24 hours.</p>
              </div>
            ) : !showForm ? (
              <button
                onClick={() => setForm(true)}
                className="flex items-center gap-2 text-xs text-muted hover:text-red-500 border border-border hover:border-red-200 rounded-xl px-4 py-2.5 transition-all duration-200 w-full justify-center bg-white"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Report an issue with this order
              </button>
            ) : (
              <div className="bg-gray-50 border border-border rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-navy text-xs font-semibold">Describe the issue</p>
                  <button onClick={() => setForm(false)} className="text-muted hover:text-navy transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <textarea
                  value={msg}
                  onChange={e => setMsg(e.target.value)}
                  rows={3}
                  maxLength={1000}
                  placeholder="e.g. Payment was deducted but order shows pending..."
                  className="w-full bg-white border border-border rounded-xl px-4 py-3 text-navy text-xs resize-none focus:outline-none focus:border-gold/60 placeholder-muted"
                />
                <div className="flex items-center justify-between">
                  <p className="text-muted text-[10px]">{msg.length}/1000</p>
                  <button
                    onClick={fileComplaint}
                    disabled={filing || !msg.trim()}
                    className="btn-gold text-xs py-2 px-5 disabled:opacity-40"
                  >
                    {filing ? 'Submitting...' : 'Submit Complaint'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function MyOrders() {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const [filter, setFilter]   = useState('all')

  const load = () => {
    axios.get('/api/orders')
      .then(r => setOrders(r.data))
      .catch(() => setError('Could not load orders. Please try again.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const filters  = ['all', 'in_transit', 'delivered', 'pending_payment']
  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  return (
    <main className="min-h-screen bg-white pt-14 pb-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">

        {/* Header */}
        <ScrollReveal animation="fade-up" className="mb-8">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Store</p>
          <h1 className="text-3xl font-bold text-navy">My Orders</h1>
          <p className="text-muted text-sm mt-1">Track and manage your book deliveries</p>
        </ScrollReveal>

        {/* Filter tabs */}
        {!loading && !error && orders.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-6">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  filter === f
                    ? 'bg-navy text-white'
                    : 'bg-white border border-border text-muted hover:border-gray-400 hover:text-navy'
                }`}
              >
                {f === 'all' ? `All (${orders.length})` : `${STATUS_CFG[f]?.label ?? f} (${orders.filter(o => o.status === f).length})`}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            <p className="text-muted text-sm">Loading your orders...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-red-500 text-sm mb-4">{error}</p>
            <button onClick={() => window.location.reload()} className="btn-ghost text-sm">Retry</button>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-2xl bg-gray-50 border border-border flex items-center justify-center mx-auto mb-5">
              <img src="/book.png" alt="No orders" className="w-10 h-10 object-contain opacity-40" />
            </div>
            <p className="text-navy font-bold text-lg mb-1">No orders yet</p>
            <p className="text-muted text-sm mb-6">Your purchased books will appear here</p>
            <Link to="/books" className="btn-gold">Browse Books</Link>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && orders.length > 0 && (
          <p className="text-muted text-sm text-center py-10">No orders match this filter</p>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="space-y-3">
            {filtered.map((order, i) => (
              <ScrollReveal key={order.id} animation="fade-up" style={{ animationDelay: `${i * 50}ms` }}>
                <OrderCard order={order} onComplaintFiled={load} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
