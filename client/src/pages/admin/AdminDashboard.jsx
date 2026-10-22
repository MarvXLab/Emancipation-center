import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../../context/AuthContext'
import ScrollReveal from '../../components/ScrollReveal'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ books: 0, appointments: 0, users: 0, pending: 0 })

  useEffect(() => {
    axios.get('/api/admin/stats', { headers: { 'x-user': JSON.stringify(user) } })
      .then(res => setStats(res.data))
      .catch(() => {})
  }, [])

  const cards = [
    { label: 'Total Books', value: stats.books, to: '/admin/books', color: 'text-gold' },
    { label: 'Appointments', value: stats.appointments, to: '/admin/appointments', color: 'text-blue-400' },
    { label: 'Registered Users', value: stats.users, to: '/admin/users', color: 'text-green-400' },
    { label: 'Pending Appointments', value: stats.pending, to: '/admin/appointments', color: 'text-orange-400' },
  ]

  return (
    <main className="pt-16 overflow-hidden">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Admin</span>
            <h1 className="section-title mt-3">Dashboard</h1>
            <div className="gold-line" />
            <p className="text-muted mt-3">Welcome back, {user?.name}. Here is an overview of the ministry platform.</p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {cards.map((c, i) => (
              <ScrollReveal key={c.label} animation="fade-up" delay={i * 80}>
                <Link to={c.to} className="card hover:border-gold/40 transition-all duration-300 block">
                  <p className="text-muted text-sm mb-2">{c.label}</p>
                  <p className={`text-4xl font-extrabold ${c.color}`}>{c.value}</p>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <ScrollReveal animation="slide-right">
              <div className="card">
                <h2 className="text-white font-semibold mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Link to="/admin/books" className="flex items-center justify-between p-3 bg-bg rounded-lg border border-border hover:border-gold/40 transition-colors">
                    <span className="text-white text-sm">Manage Books</span>
                    <span className="text-gold text-sm">→</span>
                  </Link>
                  <Link to="/admin/appointments" className="flex items-center justify-between p-3 bg-bg rounded-lg border border-border hover:border-gold/40 transition-colors">
                    <span className="text-white text-sm">View Appointments</span>
                    <span className="text-gold text-sm">→</span>
                  </Link>
                  <Link to="/admin/books" className="flex items-center justify-between p-3 bg-bg rounded-lg border border-border hover:border-gold/40 transition-colors">
                    <span className="text-white text-sm">Add New Book</span>
                    <span className="text-gold text-sm">→</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-left">
              <div className="card">
                <h2 className="text-white font-semibold mb-4">System Info</h2>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span className="text-muted">Admin</span>
                    <span className="text-white">{user?.name}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted">Email</span>
                    <span className="text-white">{user?.email}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted">Role</span>
                    <span className="text-gold font-semibold capitalize">{user?.role}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted">Platform</span>
                    <span className="text-white">CAC Emancipation Center</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  )
}
