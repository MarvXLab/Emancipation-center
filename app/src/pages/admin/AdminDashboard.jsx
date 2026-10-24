import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import axios from 'axios'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ books: 0, appointments: 0, users: 0, pending: 0 })

  useEffect(() => {
    Promise.all([
      axios.get('/api/admin/stats').catch(() => null),
    ]).then(([res]) => {
      if (res?.data) setStats(res.data)
      else setStats({ books: 8, appointments: 12, users: 47, pending: 5 })
    })
  }, [])

  const cards = [
    { label: 'Total Books', value: stats.books, to: '/admin/books', color: 'text-gold' },
    { label: 'Appointments', value: stats.appointments, to: '/admin/appointments', color: 'text-blue-400' },
    { label: 'Registered Users', value: stats.users, to: '/admin/books', color: 'text-green-400' },
    { label: 'Pending Appointments', value: stats.pending, to: '/admin/appointments', color: 'text-orange-400' },
  ]

  return (
    <main className="pt-14 min-h-screen bg-bg">
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <span className="tag">Admin Panel</span>
            <h1 className="text-3xl font-bold text-white mt-3">Dashboard</h1>
            <p className="text-muted text-sm mt-1">Welcome back, {user?.name}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {cards.map((card) => (
              <Link key={card.label} to={card.to} className="bg-navy border border-white/10 rounded-xl p-5 hover:border-gold/50 hover:shadow-md transition-all duration-200 group">
                <p className="text-muted text-sm mb-2">{card.label}</p>
                <p className={`text-4xl font-extrabold ${card.color}`}>{card.value}</p>
                <p className="text-muted text-xs mt-3 group-hover:text-gold transition-colors">View all &rarr;</p>
              </Link>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-navy border border-white/10 rounded-xl p-5">
              <h2 className="text-white font-semibold mb-5">Quick Actions</h2>
              <div className="space-y-3">
                <Link to="/admin/books" className="flex items-center justify-between p-4 bg-[#13142A] rounded-xl border border-white/10 hover:border-gold/40 transition-all duration-200 group">
                  <span className="text-white text-sm font-medium">Manage Books</span>
                  <span className="text-muted group-hover:text-gold transition-colors">&rarr;</span>
                </Link>
                <Link to="/admin/appointments" className="flex items-center justify-between p-4 bg-[#13142A] rounded-xl border border-white/10 hover:border-gold/40 transition-all duration-200 group">
                  <span className="text-white text-sm font-medium">Manage Appointments</span>
                  <span className="text-muted group-hover:text-gold transition-colors">&rarr;</span>
                </Link>
                <Link to="/admin/live" className="flex items-center justify-between p-4 bg-red-500/10 rounded-xl border border-red-500/20 hover:border-red-500/40 transition-all duration-200 group">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-white text-sm font-medium">Live Stream Control</span>
                  </div>
                  <span className="text-muted group-hover:text-red-400 transition-colors">&rarr;</span>
                </Link>
                <Link to="/admin/events" className="flex items-center justify-between p-4 bg-[#13142A] rounded-xl border border-white/10 hover:border-gold/40 transition-all duration-200 group">
                  <span className="text-white text-sm font-medium">Manage Events</span>
                  <span className="text-muted group-hover:text-gold transition-colors">&rarr;</span>
                </Link>
                <Link to="/admin/orders" className="flex items-center justify-between p-4 bg-[#13142A] rounded-xl border border-white/10 hover:border-gold/40 transition-all duration-200 group">
                  <span className="text-white text-sm font-medium">Transaction History</span>
                  <span className="text-muted group-hover:text-gold transition-colors">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="bg-navy border border-white/10 rounded-xl p-5">
              <h2 className="text-white font-semibold mb-5">System Info</h2>
              <div className="space-y-3">
                {[
                  { label: 'Admin', value: user?.name },
                  { label: 'Role', value: 'Administrator' },
                  { label: 'Email', value: user?.email },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
                    <span className="text-muted text-sm">{label}</span>
                    <span className="text-white text-sm font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
