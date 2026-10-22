import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'

const STATUS_MAP = {
  in_transit: { label: 'In Transit',  color: 'text-gold',       bg: 'bg-gold/10 border-gold/30' },
  delivered:  { label: 'Delivered',   color: 'text-green-400',  bg: 'bg-green-400/10 border-green-400/30' },
  processing: { label: 'Processing',  color: 'text-blue-400',   bg: 'bg-blue-400/10 border-blue-400/30' },
}

function OrderCard({ order }) {
  const [open, setOpen] = useState(false)
  const status = STATUS_MAP[order.status] || STATUS_MAP.in_transit

  const trackingSteps = [
    { label: 'Order Confirmed', done: true },
    { label: 'Being Packaged',  done: true },
    { label: 'Out for Delivery', active: order.status === 'in_transit' },
    { label: 'Delivered',       done: order.status === 'delivered' },
  ]

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      {/* Header row */}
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
          <svg
            className={`w-4 h-4 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Expanded detail */}
      {open && (
        <div className="border-t border-border p-4 space-y-4">
          {/* Items */}
          <div className="space-y-3">
            {order.items?.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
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

          {/* Tracking */}
          <div className="bg-[#0d0e1f] rounded-xl p-4">
            <p className="text-white font-semibold text-xs mb-4 uppercase tracking-widest">Tracking</p>
            <div className="flex items-center justify-between relative">
              {/* Connector line */}
              <div className="absolute left-4 right-4 top-4 h-px bg-border" />
              {trackingSteps.map((step) => (
                <div key={step.label} className="flex flex-col items-center gap-2 relative z-10">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    step.done
                      ? 'bg-gold border-gold'
                      : step.active
                        ? 'bg-[#1a2a6c] border-gold animate-pulse'
                        : 'bg-[#0d0e1f] border-border'
                  }`}>
                    {step.done ? (
                      <svg className="w-3.5 h-3.5 text-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <div className={`w-2 h-2 rounded-full ${step.active ? 'bg-gold' : 'bg-border'}`} />
                    )}
                  </div>
                  <p className={`text-[9px] font-medium text-center max-w-[56px] leading-tight ${
                    step.done ? 'text-white' : step.active ? 'text-gold' : 'text-muted'
                  }`}>{step.label}</p>
                </div>
              ))}
            </div>
          </div>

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
        </div>
      )}
    </div>
  )
}

export default function MyOrders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cac_orders') || '[]')
    setOrders(stored)
  }, [])

  return (
    <main className="min-h-screen bg-bg pt-14 pb-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">

        <ScrollReveal animation="fade-up" className="mb-8">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Store</p>
          <h1 className="text-3xl font-bold text-white">My Orders</h1>
          <p className="text-muted text-sm mt-1">Track and review your book deliveries</p>
        </ScrollReveal>

        {orders.length === 0 ? (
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
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <ScrollReveal key={order.id} animation="fade-up">
                <OrderCard order={order} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
