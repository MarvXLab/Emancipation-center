import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../../context/AuthContext'
import ScrollReveal from '../../components/ScrollReveal'

const STATUS_COLORS = {
  pending: 'text-orange-400 bg-orange-400/10',
  confirmed: 'text-green-400 bg-green-400/10',
  cancelled: 'text-red-400 bg-red-400/10',
}

export default function AdminAppointments() {
  const { user } = useAuth()
  const headers = { 'x-user': JSON.stringify(user) }

  const [appointments, setAppointments] = useState([])
  const [filter, setFilter] = useState('all')

  const fetchAppointments = () => {
    axios.get('/api/appointments', { headers }).then(res => setAppointments(res.data)).catch(() => {})
  }

  useEffect(() => { fetchAppointments() }, [])

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`/api/appointments/${id}`, { status }, { headers })
      fetchAppointments()
    } catch {
      alert('Failed to update status.')
    }
  }

  const deleteAppointment = async (id) => {
    if (!window.confirm('Delete this appointment?')) return
    try {
      await axios.delete(`/api/appointments/${id}`, { headers })
      fetchAppointments()
    } catch {
      alert('Failed to delete appointment.')
    }
  }

  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter)

  return (
    <main className="pt-16 overflow-hidden">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Admin</span>
            <h1 className="section-title mt-1">Appointments</h1>
            <div className="gold-line" />
          </ScrollReveal>

          <ScrollReveal animation="fade-up" className="flex flex-wrap gap-2 mb-8">
            {['all', 'pending', 'confirmed', 'cancelled'].map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 capitalize ${
                  filter === s ? 'bg-gold text-bg' : 'bg-card border border-border text-muted hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </ScrollReveal>

          <div className="space-y-4">
            {filtered.map((appt, i) => (
              <ScrollReveal key={appt.id} animation="fade-up" delay={i * 50}>
                <div className="card hover:border-gold/30 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-white font-semibold">{appt.name}</h3>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${STATUS_COLORS[appt.status] || STATUS_COLORS.pending}`}>
                          {appt.status || 'pending'}
                        </span>
                      </div>
                      <p className="text-muted text-sm">{appt.type}</p>
                      <div className="flex flex-wrap gap-4 mt-2 text-xs text-muted">
                        <span>{appt.email}</span>
                        <span>{appt.phone}</span>
                        <span>{appt.date} at {appt.time}</span>
                      </div>
                      {appt.message && (
                        <p className="text-muted text-xs mt-2 italic">"{appt.message}"</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {appt.status !== 'confirmed' && (
                        <button
                          onClick={() => updateStatus(appt.id, 'confirmed')}
                          className="text-xs font-medium text-green-400 hover:text-green-300 bg-green-400/10 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Confirm
                        </button>
                      )}
                      {appt.status !== 'cancelled' && (
                        <button
                          onClick={() => updateStatus(appt.id, 'cancelled')}
                          className="text-xs font-medium text-orange-400 hover:text-orange-300 bg-orange-400/10 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        onClick={() => deleteAppointment(appt.id)}
                        className="text-xs font-medium text-red-400 hover:text-red-300 bg-red-400/10 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            {filtered.length === 0 && (
              <p className="text-muted text-center py-12">No appointments found.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
