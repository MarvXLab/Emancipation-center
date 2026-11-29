import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const EMPTY = { title: '', date: '', time: '', location: 'Main Auditorium', description: '', image: '' }

export default function AdminEvents() {
  const [events, setEvents]     = useState([])
  const [loading, setLoading]   = useState(true)
  const [form, setForm]         = useState(EMPTY)
  const [editing, setEditing]   = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving]     = useState(false)
  const [error, setError]       = useState('')
  const [imagePreview, setImagePreview] = useState('')

  const handleImageFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setForm((f) => ({ ...f, image: ev.target.result }))
      setImagePreview(ev.target.result)
    }
    reader.readAsDataURL(file)
  }

  const fetchEvents = () => {
    setLoading(true)
    axios.get('/api/events')
      .then((res) => setEvents(res.data))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchEvents() }, [])

  const openCreate = () => {
    setEditing(null)
    setForm(EMPTY)
    setImagePreview('')
    setError('')
    setShowForm(true)
  }

  const openEdit = (ev) => {
    setEditing(ev.id)
    setForm({
      title:       ev.title,
      date:        ev.date ? ev.date.split('T')[0] : '',
      time:        ev.time,
      location:    ev.location,
      description: ev.description || '',
      image:       ev.image || '',
    })
    setImagePreview(ev.image || '')
    setError('')
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (editing) {
        await axios.put(`/api/events/${editing}`, form)
      } else {
        await axios.post('/api/events', form)
      }
      setShowForm(false)
      fetchEvents()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save event')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return
    try {
      await axios.delete(`/api/events/${id}`)
      fetchEvents()
    } catch { /* ignore */ }
  }

  return (
    <div className="min-h-screen">
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">

          <div className="flex items-center justify-between mb-8">
            <div>
              <Link to="/admin" className="text-muted text-xs hover:text-gold transition-colors">
                &larr; Dashboard
              </Link>
              <h1 className="text-3xl font-bold text-white mt-2">Upcoming Events</h1>
              <p className="text-muted text-sm mt-1">Events shown on the Appointments page</p>
            </div>
            <button onClick={openCreate} className="btn-gold">Add Event</button>
          </div>

          {/* Form modal */}
          {showForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
              <div className="bg-navy border border-white/10 rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white font-bold text-lg">
                    {editing ? 'Edit Event' : 'New Event'}
                  </h2>
                  <button onClick={() => setShowForm(false)}
                    className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-muted hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 mb-4">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Event Image Upload */}
                  <div>
                    <label className="block text-xs text-muted mb-1.5">Event Image (optional)</label>
                    <div className="flex items-center gap-3">
                      {imagePreview && (
                        <img src={imagePreview} alt="Preview" className="w-24 h-16 object-cover rounded-lg border border-white/10 flex-shrink-0" />
                      )}
                      <label className="flex-1 cursor-pointer border-2 border-dashed border-white/10 hover:border-gold/50 rounded-xl p-3 text-center transition-colors">
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageFile} />
                        <p className="text-muted text-xs">{imagePreview ? 'Click to change image' : 'Upload event image'}</p>
                        <p className="text-muted/50 text-xs mt-0.5">JPG, PNG, WEBP</p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-muted mb-1.5">Event Title</label>
                    <input
                      type="text" required maxLength={100}
                      className="input-field"
                      placeholder="e.g. Annual Thanksgiving Service"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-muted mb-1.5">Date</label>
                      <input
                        type="date" required
                        className="input-field"
                        min={new Date().toISOString().split('T')[0]}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-muted mb-1.5">Time</label>
                      <input
                        type="text" required maxLength={20}
                        className="input-field"
                        placeholder="e.g. 9:00 AM"
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-muted mb-1.5">Location</label>
                    <input
                      type="text" maxLength={100}
                      className="input-field"
                      placeholder="Main Auditorium"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-muted mb-1.5">Description (optional)</label>
                    <textarea
                      rows={3} maxLength={500}
                      className="input-field resize-none"
                      placeholder="Brief description of the event..."
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setShowForm(false)}
                      className="flex-1 py-2.5 rounded-xl border border-white/10 text-muted text-sm font-semibold hover:border-gold/40 hover:text-white transition-colors">
                      Cancel
                    </button>
                    <button type="submit" disabled={saving} className="flex-1 btn-gold disabled:opacity-60">
                      {saving ? 'Saving...' : editing ? 'Save Changes' : 'Create Event'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Events list */}
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : events.length === 0 ? (
            <div className="bg-navy border border-white/10 rounded-xl text-center py-16">
              <p className="text-muted mb-4">No upcoming events yet</p>
              <button onClick={openCreate} className="btn-gold">Create First Event</button>
            </div>
          ) : (
            <div className="space-y-3">
              {events.map((ev) => (
                <div key={ev.id} className="bg-navy border border-white/10 rounded-xl hover:border-gold/30 transition-all duration-200 p-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#13142A] border border-white/10 rounded-xl px-3 py-2 text-center flex-shrink-0 min-w-[52px]">
                      <p className="text-gold text-[10px] font-bold uppercase leading-none">
                        {new Date(ev.date.split('T')[0] + 'T00:00:00').toLocaleDateString('en-NG', { month: 'short' })}
                      </p>
                      <p className="text-white text-xl font-extrabold leading-none mt-0.5">
                        {new Date(ev.date.split('T')[0] + 'T00:00:00').getDate()}
                      </p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold">{ev.title}</h3>
                      <p className="text-gold text-xs mt-0.5">{ev.time}</p>
                      <p className="text-muted text-xs">{ev.location}</p>
                      {ev.image && (
                        <img src={ev.image} alt={ev.title} className="w-full max-w-xs h-24 object-cover rounded-lg mt-2" />
                      )}
                      {ev.description && (
                        <p className="text-muted text-xs mt-1 line-clamp-2">{ev.description}</p>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => openEdit(ev)}
                        className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-muted hover:border-gold/40 hover:text-white transition-colors">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(ev.id)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
