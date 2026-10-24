import { useState, useEffect } from 'react'
import axios from 'axios'

const ORDER_STATUS_MAP = {
  pending_payment: { label: 'Pending Payment', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30' },
  paid:            { label: 'Paid',             color: 'text-green-400 bg-green-400/10 border-green-400/30' },
  in_transit:      { label: 'In Transit',       color: 'text-gold bg-gold/10 border-gold/30' },
  processing:      { label: 'Processing',       color: 'text-blue-400 bg-blue-400/10 border-blue-400/30' },
  delivered:       { label: 'Delivered',        color: 'text-green-400 bg-green-400/10 border-green-400/30' },
}

const COMPLAINT_STATUS_MAP = {
  open:     { label: 'Open',     color: 'text-red-400 bg-red-400/10 border-red-400/30' },
  resolved: { label: 'Resolved', color: 'text-green-400 bg-green-400/10 border-green-400/30' },
  refunded: { label: 'Refunded', color: 'text-blue-400 bg-blue-400/10 border-blue-400/30' },
}

function ComplaintRow({ complaint, onUpdate }) {
  const [reply, setReply]   = useState(complaint.admin_reply || '')
  const [saving, setSaving] = useState(false)
  const cs = COMPLAINT_STATUS_MAP[complaint.status] || COMPLAINT_STATUS_MAP.open

  const save = async (status) => {
    setSaving(true)
    try {
      await axios.patch(`/api/complaints/${complaint.id}`, { admin_reply: reply, status })
      onUpdate()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="bg-red-400/5 border border-red-400/20 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <p className="text-white text-xs font-semibold">Complaint #{complaint.id}</p>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cs.color}`}>{cs.label}</span>
      </div>
      <p className="text-muted text-xs">{complaint.user_email}</p>
      <p className="text-white text-sm bg-[#0d0e1f] rounded-lg p-3">{complaint.message}</p>
      <textarea
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        rows={2}
        placeholder="Write your reply to the user..."
        className="w-full bg-[#0d0e1f] border border-border rounded-xl px-3 py-2 text-white text-xs resize-none focus:outline-none focus:border-gold/50"
      />
      {complaint.status === 'open' && (
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => save('resolved')}
            disabled={saving}
            className="text-xs px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/20 transition-colors disabled:opacity-50"
          >
            Mark Resolved
          </button>
          <button
            onClick={() => save('refunded')}
            disabled={saving}
            className="text-xs px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 transition-colors disabled:opacity-50"
          >
            Mark Refunded
          </button>
          <button
            onClick={() => save('open')}
            disabled={saving || !reply.trim()}
            className="text-xs px-3 py-1.5 rounded-lg bg-gold/10 text-gold border border-gold/20 hover:bg-gold/20 transition-colors disabled:opacity-50"
          >
            Send Reply Only
          </button>
        </div>
      )}
    </div>
  )
}

function OrderRow({ order, complaints, onUpdate }) {
  const [open, setOpen] = useState(false)
  const os = ORDER_STATUS_MAP[order.status] || ORDER_STATUS_MAP.in_transit
  const orderComplaints = complaints.filter((c) => c.order_id === order.id)
  const hasOpenComplaint = orderComplaints.some((c) => c.status === 'open')

  return (
    <div className={`bg-card border rounded-2xl overflow-hidden ${hasOpenComplaint ? 'border-red-400/40' : 'border-border'}`}>
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-white font-bold text-sm font-mono">#{order.id}</p>
              {hasOpenComplaint && (
                <span className="text-xs text-red-400 bg-red-400/10 border border-red-400/30 px-2 py-0.5 rounded-full">
                  Complaint
                </span>
              )}
            </div>
            <p className="text-muted text-xs mt-0.5">{order.user_email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${os.color}`}>{os.label}</span>
          <span className="text-gold font-bold text-sm">₦{Number(order.total).toLocaleString()}</span>
          <p className="text-muted text-xs hidden sm:block">
            {new Date(order.created_at).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
          </p>
          <svg className={`w-4 h-4 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="border-t border-border p-4 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-muted mb-1">Items</p>
              {order.items?.map((item, i) => (
                <p key={i} className="text-white">{item.qty}x {item.title} — ₦{(item.price * item.qty).toLocaleString()}</p>
              ))}
            </div>
            <div>
              <p className="text-muted mb-1">Delivery</p>
              <p className="text-white">{order.form?.name}</p>
              <p className="text-muted">{order.form?.address}, {order.form?.city}, {order.form?.state}</p>
              <p className="text-muted mt-1">{order.form?.phone}</p>
            </div>
          </div>

          {order.paystack_ref && (
            <p className="text-muted text-xs">Paystack ref: <span className="text-white font-mono">{order.paystack_ref}</span></p>
          )}

          {orderComplaints.length > 0 && (
            <div className="space-y-3">
              <p className="text-white text-xs font-semibold uppercase tracking-widest">Complaints</p>
              {orderComplaints.map((c) => (
                <ComplaintRow key={c.id} complaint={c} onUpdate={onUpdate} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function AdminOrders() {
  const [orders, setOrders]         = useState([])
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading]       = useState(true)
  const [filter, setFilter]         = useState('all')

  const fetchAll = () => {
    Promise.all([
      axios.get('/api/orders/admin'),
      axios.get('/api/complaints'),
    ]).then(([o, c]) => {
      setOrders(o.data)
      setComplaints(c.data)
    }).finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  const filters = ['all', 'pending_payment', 'paid', 'in_transit', 'delivered']
  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter)
  const openComplaints = complaints.filter((c) => c.status === 'open').length

  return (
    <main className="pt-14 min-h-screen bg-bg">
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Admin</span>
            <h1 className="text-3xl font-bold text-white mt-1">Transaction History</h1>
            <p className="text-muted text-sm mt-1">
              {orders.length} total orders
              {openComplaints > 0 && (
                <span className="ml-3 text-red-400 font-semibold">{openComplaints} open complaint{openComplaints > 1 ? 's' : ''}</span>
              )}
            </p>
          </div>

          <div className="flex gap-2 flex-wrap mb-6">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-all duration-200 ${
                  filter === f ? 'bg-gold text-bg' : 'border border-border text-muted hover:border-gold/50 hover:text-white'
                }`}
              >
                {f.replace('_', ' ')}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filtered.length === 0 ? (
            <p className="text-muted text-center py-20">No orders found</p>
          ) : (
            <div className="space-y-3">
              {filtered.map((order) => (
                <OrderRow
                  key={order.id}
                  order={order}
                  complaints={complaints}
                  onUpdate={fetchAll}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
