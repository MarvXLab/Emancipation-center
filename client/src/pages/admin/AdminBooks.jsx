import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../../context/AuthContext'
import ScrollReveal from '../../components/ScrollReveal'

const EMPTY = { title: '', author: '', price: '', category: '', description: '' }

export default function AdminBooks() {
  const { user } = useAuth()
  const headers = { 'x-user': JSON.stringify(user) }

  const [books, setBooks] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)

  const fetchBooks = () => {
    axios.get('/api/books').then(res => setBooks(res.data)).catch(() => {})
  }

  useEffect(() => { fetchBooks() }, [])

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const openAdd = () => { setForm(EMPTY); setEditing(null); setShowForm(true); setError('') }
  const openEdit = (book) => { setForm({ ...book, price: String(book.price) }); setEditing(book.id); setShowForm(true); setError('') }
  const closeForm = () => { setShowForm(false); setEditing(null); setForm(EMPTY) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const payload = { ...form, price: Number(form.price) }
      if (editing) {
        await axios.put(`/api/books/${editing}`, payload, { headers })
      } else {
        await axios.post('/api/books', payload, { headers })
      }
      fetchBooks()
      closeForm()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save book.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this book?')) return
    try {
      await axios.delete(`/api/books/${id}`, { headers })
      fetchBooks()
    } catch {
      alert('Failed to delete book.')
    }
  }

  return (
    <main className="pt-16 overflow-hidden">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="flex items-center justify-between mb-12">
            <div>
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">Admin</span>
              <h1 className="section-title mt-1">Manage Books</h1>
              <div className="gold-line" />
            </div>
            <button onClick={openAdd} className="btn-gold">Add Book</button>
          </ScrollReveal>

          {showForm && (
            <ScrollReveal animation="scale-up" className="mb-10">
              <div className="card max-w-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white font-semibold text-lg">{editing ? 'Edit Book' : 'Add New Book'}</h2>
                  <button onClick={closeForm} className="text-muted hover:text-white transition-colors">✕</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { name: 'title', label: 'Title', type: 'text' },
                      { name: 'author', label: 'Author', type: 'text' },
                      { name: 'price', label: 'Price (₦)', type: 'number' },
                      { name: 'category', label: 'Category', type: 'text' },
                    ].map(({ name, label, type }) => (
                      <div key={name}>
                        <label className="block text-muted text-sm mb-1.5">{label}</label>
                        <input type={type} name={name} value={form[name]} onChange={handleChange} required className="input-field" placeholder={label} />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-muted text-sm mb-1.5">Description</label>
                    <textarea name="description" value={form.description} onChange={handleChange} rows={3} required className="input-field resize-none" placeholder="Book description" />
                  </div>
                  {error && <p className="text-red-400 text-sm">{error}</p>}
                  <div className="flex gap-3">
                    <button type="submit" disabled={loading} className="btn-gold flex items-center gap-2">
                      {loading && <span className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin" />}
                      {loading ? 'Saving...' : editing ? 'Update Book' : 'Add Book'}
                    </button>
                    <button type="button" onClick={closeForm} className="btn-outline">Cancel</button>
                  </div>
                </form>
              </div>
            </ScrollReveal>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-muted font-medium py-3 pr-4">Title</th>
                  <th className="text-left text-muted font-medium py-3 pr-4">Author</th>
                  <th className="text-left text-muted font-medium py-3 pr-4">Category</th>
                  <th className="text-left text-muted font-medium py-3 pr-4">Price</th>
                  <th className="text-left text-muted font-medium py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book, i) => (
                  <ScrollReveal key={book.id} animation="fade-up" delay={i * 40}>
                    <tr className="border-b border-border/50 hover:bg-card/50 transition-colors">
                      <td className="py-4 pr-4 text-white font-medium">{book.title}</td>
                      <td className="py-4 pr-4 text-muted">{book.author}</td>
                      <td className="py-4 pr-4">
                        <span className="text-xs text-gold bg-gold/10 px-2 py-0.5 rounded-full">{book.category}</span>
                      </td>
                      <td className="py-4 pr-4 text-white">₦{Number(book.price).toLocaleString()}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <button onClick={() => openEdit(book)} className="text-gold hover:text-gold-dark transition-colors text-xs font-medium">Edit</button>
                          <button onClick={() => handleDelete(book.id)} className="text-red-400 hover:text-red-300 transition-colors text-xs font-medium">Delete</button>
                        </div>
                      </td>
                    </tr>
                  </ScrollReveal>
                ))}
              </tbody>
            </table>
            {books.length === 0 && (
              <p className="text-muted text-center py-12">No books found. Add your first book above.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
