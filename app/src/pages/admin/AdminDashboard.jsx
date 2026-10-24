import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import axios from 'axios'

const ORDER_STATUS = {
  pending_payment: { label: 'Pending',    color: 'text-yellow-400 bg-yellow-400/10' },
  paid:            { label: 'Paid',       color: 'text-green-400 bg-green-400/10' },
  processing:      { label: 'Processing', color: 'text-blue-400 bg-blue-400/10' },
  in_transit:      { label: 'In Transit', color: 'text-gold bg-gold/10' },
  delivered:       { label: 'Delivered',  color: 'text-green-400 bg-green-400/10' },
}

function StatCard({ label, value, sub, color, to }) {
  return (
    <Link to={to} className="bg-navy border border-white/10 rounded-2xl p-5 hover:border-gold/40 transition-all duration-200 group block">
      <p className="text-muted text-xs font-medium uppercase tracking-widest mb-3">{label}</p>
      <p className={`text-3xl font-extrabold ${color}`}>{value}</p>
      {sub && <p className="text-muted text-xs mt-2 group-hover:text-gold transition-colors">{sub}</p>}
    </Link>
  )
}

function LiveStatusCard({ isLive, title }) {
  return (
    <Link to="/admin/live" className={`rounded-2xl border p-5 flex items-center justify-between hover:border-gold/40 transition-all duration-200 group ${
      isLive ? 'bg-red-500/10 border-red-500/30' : 'bg-navy border-white/10'
    }`}>
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
          isLive ? 'bg-red-500/20' : 'bg-white/5'
        }`}>
          {isLive
            ? <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            : <span className="w-3 h-3 rounded-full bg-white/20" />
          }
        </div>
        <div>
          <p className={`font-bold text-sm ${isLive ? 'text-red-400' : 'text-white'}`}>
            {isLive ? 'LIVE NOW' : 'OFFLINE'}
          </p>
          <p className="text-muted text-xs mt-0.5">{isLive ? title || 'Stream active' : 'No active stream'}</p>
        </div>
      </div>
      <span className="text-muted text-xs group-hover:text-gold transition-colors">Manage &rarr;</span>
    </Link>
  )
}

export default function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [liveConfig, setLiveConfig] = useState(null)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      axios.get('/api/admin/stats').catch(() => null),
      axios.get('/api/live').catch(() => null),
      axios.get('/api/events').catch(() => null),
    ]).then(([statsRes, liveRes, eventsRes]) => {
      if (statsRes?.data) setStats(statsRes.data)
      if (liveRes?.data) setLiveConfig(liveRes.data)
      if (eventsRes?.data) setEvents(eventsRes.data.slice(0, 4))
    }).finally(() => setLoading(false))
  }, [])

  const firstName = user?.name?.split(' ')[0] || 'Admin'

  const statCards = stats ? [
    { label: 'Total Sales',       value: `₦${Number(stats.totalSales).toLocaleString()}`, color: 'text-gold',       to: '/admin/orders',       sub: `${stats.totalOrders} paid orders` },
    { label: 'Total Books',       value: stats.books,                                      color: 'text-blue-400',   to: '/admin/books',        sub: 'In catalogue' },
    { label: 'Appointments',      value: stats.appointments,                               color: 'text-green-400',  to: '/admin/appointments', sub: `${stats.pending} pending` },
    { label: 'Registered Users',  value: stats.users,                                      color: 'text-purple-400', to: '/admin/appointments', sub: 'All time' },
  ] : []

  return (
    <div className="min-h-screen">
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">

          {/* Greeting */}
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <p className="text-muted text-sm">
                {new Date().toLocaleDateString('en-NG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
              <h1 className="text-2xl font-bold text-white mt-1">Welcome back, {firstName}</h1>
              {stats?.openComplaints > 0 && (
                <Link to="/admin/orders" className="inline-flex items-center gap-1.5 mt-2 text-xs text-red-400 bg-red-400/10 border border-red-400/20 px-3 py-1 rounded-full hover:bg-red-400/20 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  {stats.openComplaints} open complaint{stats.openComplaints > 1 ? 's' : ''} need attention
                </Link>
              )}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {/* Stat cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((card) => (
                  <StatCard key={card.label} {...card} />
                ))}
              </div>

              {/* Live status + Quick actions */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <p className="text-white font-semibold text-sm">Stream Status</p>
                  <LiveStatusCard isLive={liveConfig?.is_live} title={liveConfig?.title} />
                </div>

                <div className="space-y-4">
                  <p className="text-white font-semibold text-sm">Quick Actions</p>
                  <div className="space-y-2">
                    {[
                      { label: 'Manage Books',       to: '/admin/books' },
                      { label: 'Manage Appointments', to: '/admin/appointments' },
                      { label: 'Manage Events',       to: '/admin/events' },
                      { label: 'Transaction History', to: '/admin/orders' },
                    ].map(({ label, to }) => (
                      <Link key={to} to={to} className="flex items-center justify-between px-4 py-3 bg-navy border border-white/10 rounded-xl hover:border-gold/40 transition-all duration-200 group">
                        <span className="text-white text-sm font-medium">{label}</span>
                        <span className="text-muted group-hover:text-gold transition-colors text-sm">&rarr;</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent transactions + Upcoming events */}
              <div className="grid lg:grid-cols-2 gap-6">

                {/* Recent transactions */}
                <div className="bg-navy border border-white/10 rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                    <p className="text-white font-semibold text-sm">Recent Transactions</p>
                    <Link to="/admin/orders" className="text-gold text-xs hover:underline">View all</Link>
                  </div>
                  {!stats?.recentOrders?.length ? (
                    <p className="text-muted text-sm text-center py-10">No transactions yet</p>
                  ) : (
                    <div className="divide-y divide-white/5">
                      {stats.recentOrders.map((order) => {
                        const os = ORDER_STATUS[order.status] || ORDER_STATUS.in_transit
                        const items = Array.isArray(order.items) ? order.items : []
                        const firstItem = items[0]
                        return (
                          <div key={order.id} className="flex items-center gap-3 px-5 py-3">
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-xs font-semibold truncate">
                                {firstItem ? firstItem.title : 'Order'}{items.length > 1 ? ` +${items.length - 1}` : ''}
                              </p>
                              <p className="text-muted text-[10px] truncate">{order.user_email}</p>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${os.color}`}>{os.label}</span>
                              <span className="text-gold text-xs font-bold">₦{Number(order.total).toLocaleString()}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* Upcoming events */}
                <div className="bg-navy border border-white/10 rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                    <p className="text-white font-semibold text-sm">Upcoming Events</p>
                    <Link to="/admin/events" className="text-gold text-xs hover:underline">Manage</Link>
                  </div>
                  {!events.length ? (
                    <div className="text-center py-10">
                      <p className="text-muted text-sm mb-3">No upcoming events</p>
                      <Link to="/admin/events" className="text-gold text-xs hover:underline">Add one</Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-white/5">
                      {events.map((ev) => (
                        <div key={ev.id} className="flex items-center gap-4 px-5 py-3">
                          <div className="bg-[#13142A] border border-white/10 rounded-xl px-2.5 py-1.5 text-center flex-shrink-0 min-w-[44px]">
                            <p className="text-gold text-[9px] font-bold uppercase leading-none">
                              {new Date(ev.date + 'T00:00:00').toLocaleDateString('en-NG', { month: 'short' })}
                            </p>
                            <p className="text-white text-base font-extrabold leading-none mt-0.5">
                              {new Date(ev.date + 'T00:00:00').getDate()}
                            </p>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white text-xs font-semibold truncate">{ev.title}</p>
                            <p className="text-muted text-[10px]">{ev.time} · {ev.location}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
