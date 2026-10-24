import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import ScrollReveal from '../components/ScrollReveal'

const STATUS_MAP = {
  pending_payment: { label: 'Pending Payment', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/30' },
  in_transit:      { label: 'In Transit',       color: 'text-gold',       bg: 'bg-gold/10 border-gold/30' },
  processing:      { label: 'Processing',       color: 'text-blue-400',   bg: 'bg-blue-400/10 border-blue-400/30' },
  paid:            { label: 'Paid',             color: 'text-green-400',  bg: 'bg-green-400/10 border-green-400/30' },
  delivered:       { label: 'Delivered',        color: 'text-green-400',  bg: 'bg-green-400/10 border-green-400/30' },
}

function TrackingBar({ status }) {
  const steps = ['Order Confirmed', 'Being Packaged', 'Out for Delivery', 'Delivered']
  const activeIndex = status === 'delivered' ? 3 : status === 'in_transit' ? 2 : 1

  return (
    <div className="bg-[#0d0e1f] rounded-xl p-4">
      <p className="text-white font-semibold text-xs mb-4 uppercase tracking-widest">Tracking</p>
      <div className="flex items-center justify-between relative">
        <div className="absolute left-4 right-4 top-4 h-px bg-border" />
        {steps.map((step, i) => {
          const done   = i < activeIndex
          const active = i === activeIndex
          return (
            <div key={step} className="flex flex-col items-center gap-2 relative z-10">
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                done   ? 'bg-gold border-gold' :
                active ? 'bg-[#1a2a6c] border-gold animate-pulse' :
                         'bg-[#0d0e1f] border-border'
              }`}>
                {done ? (
                  <svg className="w-3.5 h-3.5 text-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <div className={`w-2 h-2 rounded-full ${active ? 'bg-gold' : 'bg-border'}`} />
                )}
              </div>
              <p className={`text-[9px] font-medium text-center max-w-[56px] leading-tight ${
                done ? 'text-white' : active ? 'text-gold' : 'text-muted'
              }`}>{step}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function OrderCard({ order, onComplaintFiled }) {
  const [open, setOpen]               = useState(false)
  const [showComplaint, setShowComplaint] = useState(false)
  const [complaintMsg, setComplaintMsg]   = useState('')
  const [filing, setFiling]           = useState(false)
  const [filed, setFiled]             = useState(false)
  const status = STATUS_MAP[order.status] || STATUS_MAP.in_transit

  const fileComplaint = async () => {
    if (!complaintMsg.trim()) return
    setFiling(true)
    try {
      await axios.post(`/api/orders/${order.id}/complaint`, { message: complaintMsg })
      setFiled(true)
      setShowComplaint(false)
      onComplaintFiled()
    } catch {
      // silently keep form open
    } finally {
      setFiling(false)
    }
  }

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1a2a6c] flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div>
            <p className="text-white font-bold text-sm">#{order.id}</p>
            <p className="text-muted text-xs mt-0.5">
              {new Date(order.date).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${status.bg} ${status.color}`}>
            {status.label}
          </span>
          <span className="text-gold font-bold text-sm">₦{order.total?.toLocaleString()}</span>
          <svg className={`w-4 h-4 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="border-t border-border p-4 space-y-4">
          {/* Items */}
          <div className="space-y-3">
            {order.items?.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-10 h-14 bg-[#0d0e1f] rounded overflow-hidden flex-shrink-0">
                  {item.img && <img src={item.img} alt={item.title} className="w-full h-full object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-medium truncate">{item.title}</p>
                  <p className="text-muted text-xs">Qty: {item.qty}</p>
                </div>
                <span className="text-gold text-xs font-semibold whitespace-nowrap">
                  ₦{(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <TrackingBar status={order.status} />

          {/* Delivery address */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#1a2a6c] flex items-center justify-center flex-shrink-0">
              <svg className="w-3.5 h-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-muted text-xs">Delivering to</p>
              <p className="text-white text-sm font-semibold">{order.form?.name}</p>
              <p className="text-muted text-xs mt-0.5">
                {order.form?.address}, {order.form?.city}, {order.form?.state}
              </p>
            </div>
          </div>

          {/* Pending payment notice */}
          {order.status === 'pending_payment' && (
            <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-xl p-4">
              <p className="text-yellow-400 text-xs font-semibold mb-1">Payment Incomplete</p>
              <p className="text-muted text-xs">Your payment was not completed. If money was deducted from your account, file a complaint below and we will resolve it within 24 hours.</p>
              <p className="text-muted text-xs mt-1">Transaction reference: <span className="text-white font-mono">{order.id}</span></p>
            </div>
          )}

          {/* Complaint section */}
          {!filed ? (
            !showComplaint ? (
              <button
                onClick={() => setShowComplaint(true)}
                className="text-xs text-red-400 border border-red-400/30 rounded-lg px-4 py-2 hover:bg-red-400/10 transition-colors"
              >
                Report an issue with this order
              </button>
            ) : (
              <div className="space-y-2">
                <p className="text-white text-xs font-semibold">Describe the issue</p>
                <textarea
                  value={complaintMsg}
                  onChange={(e) => setComplaintMsg(e.target.value)}
                  rows={3}
                  maxLength={1000}
                  placeholder="e.g. Payment was deducted but order shows pending..."
                  className="w-full bg-[#0d0e1f] border border-border rounded-xl px-4 py-3 text-white text-xs resize-none focus:outline-none focus:border-gold/50"
                />
                <div className="flex gap-2">
                  <button
                    onClick={fileComplaint}
                    disabled={filing || !complaintMsg.trim()}
                    className="btn-gold text-xs py-2 px-4 disabled:opacity-50"
                  >
                    {filing ? 'Submitting...' : 'Submit Complaint'}
                  </button>
                  <button
                    onClick={() => setShowComplaint(false)}
                    className="btn-ghost text-xs py-2 px-4"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )
          ) : (
            <p className="text-green-400 text-xs">Complaint submitted. We will respond within 24 hours.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default function MyOrders() {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    axios.get('/api/orders')
      .then((res) => setOrders(res.data))
      .catch(() => setError('Could not load orders. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const refresh = () => {
    axios.get('/api/orders').then((res) => setOrders(res.data)).catch(() => {})
  }

  return (
    <main className="min-h-screen bg-bg pt-14 pb-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">

        <ScrollReveal animation="fade-up" className="mb-8">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Store</p>
          <h1 className="text-3xl font-bold text-white">My Orders</h1>
          <p className="text-muted text-sm mt-1">Track and review your book deliveries</p>
        </ScrollReveal>

        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-red-400 text-sm mb-4">{error}</p>
            <button onClick={() => window.location.reload()} className="btn-ghost text-sm">Retry</button>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <p className="text-white font-semibold mb-1">No orders yet</p>
            <p className="text-muted text-sm mb-6">Your purchased books will appear here</p>
            <Link to="/books" className="btn-gold">Browse Books</Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="space-y-3">
            {orders.map((order) => (
              <ScrollReveal key={order.id} animation="fade-up">
                <OrderCard order={order} onComplaintFiled={refresh} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
