import { useState, useEffect } from 'react'
import axios from 'axios'

const STATUS_COLORS = {
  pending: 'text-orange-400 bg-orange-400/10',
  confirmed: 'text-green-400 bg-green-400/10',
  cancelled: 'text-red-400 bg-red-400/10',
  completed: 'text-blue-400 bg-blue-400/10',
}

const STATUSES = ['all', 'pending', 'confirmed', 'cancelled', 'completed']

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const fetchAppointments = () => {
    setLoading(true)
    axios.get('/api/appointments')
      .then((res) => setAppointments(res.data))
      .catch(() => setAppointments(fallbackAppointments))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAppointments() }, [])

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`/api/appointments/${id}`, { status })
      fetchAppointments()
    } catch {
      setAppointments((prev) => prev.map((a) => a.id === id ? { ...a, status } : a))
    }
    setSelected(null)
  }

  const filtered = appointments.filter((a) => filter === 'all' || a.status === filter)

  return (
    <main className="pt-14 min-h-screen bg-bg">
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Admin</span>
            <h1 className="text-3xl font-bold text-white mt-1">Manage Appointments</h1>
          </div>

          <div className="flex gap-2 flex-wrap mb-8">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all duration-200 ${
                  filter === s ? 'bg-gold text-bg' : 'border border-border text-muted hover:border-gold/50 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.length === 0 && (
                <p className="text-muted text-center py-10">No appointments found.</p>
              )}
              {filtered.map((appt) => (
                <div key={appt.id} className="card hover:border-gold/30 transition-all duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-white font-semibold">{appt.name}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${STATUS_COLORS[appt.status] || STATUS_COLORS.pending}`}>
                          {appt.status}
                        </span>
                      </div>
                      <p className="text-gold text-sm">{appt.type}</p>
                      <div className="flex flex-wrap gap-4 mt-2">
                        <span className="text-muted text-xs">{new Date(appt.date).toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} at {appt.time}</span>
                        <span className="text-muted text-xs">{appt.email}</span>
                        <span className="text-muted text-xs">{appt.phone}</span>
                      </div>
                      {appt.message && (
                        <p className="text-muted text-xs mt-2 italic">"{appt.message}"</p>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      {appt.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateStatus(appt.id, 'confirmed')}
                            className="text-xs px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/20 transition-colors"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => updateStatus(appt.id, 'cancelled')}
                            className="text-xs px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {appt.status === 'confirmed' && (
                        <button
                          onClick={() => updateStatus(appt.id, 'completed')}
                          className="text-xs px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

const fallbackAppointments = [
  { id: 1, name: 'John Adeyemi', email: 'john@example.com', phone: '08012345678', type: 'Pastoral Counselling', date: '2025-01-15', time: '10:00 AM', status: 'pending', message: 'Need guidance on a family matter.' },
  { id: 2, name: 'Grace Okonkwo', email: 'grace@example.com', phone: '08098765432', type: 'Prayer Session', date: '2025-01-16', time: '9:00 AM', status: 'confirmed', message: '' },
  { id: 3, name: 'Samuel Bello', email: 'samuel@example.com', phone: '08055544433', type: 'Marriage Counselling', date: '2025-01-18', time: '2:00 PM', status: 'pending', message: 'Pre-marital counselling for upcoming wedding.' },
  { id: 4, name: 'Blessing Nwosu', email: 'blessing@example.com', phone: '08077766655', type: 'Child Dedication', date: '2025-01-20', time: '11:00 AM', status: 'confirmed', message: '' },
  { id: 5, name: 'David Eze', email: 'david@example.com', phone: '08033322211', type: 'Membership Inquiry', date: '2025-01-10', time: '3:00 PM', status: 'completed', message: 'Interested in joining the church.' },
]
