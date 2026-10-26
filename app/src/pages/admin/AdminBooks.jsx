import { useState, useEffect } from 'react'
import axios from 'axios'

const CATEGORIES = ['Devotional', 'Teaching', 'Prayer', 'Leadership', 'Children']
const emptyBook = { title: '', author: '', price: '', stock: '', category: 'Teaching', description: '', image: '' }
const emptyBanner = { img: '', title: '', subtitle: '' }

const HERO_PLACEHOLDER = 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&q=85'

export default function AdminBooks() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyBook)
  const [imagePreview, setImagePreview] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [banners, setBanners] = useState([])
  const [bannerForm, setBannerForm] = useState(emptyBanner)
  const [bannerSaving, setBannerSaving] = useState(false)
  const [heroImage, setHeroImage] = useState('')
  const [heroSaving, setHeroSaving] = useState(false)
  const [heroPreview, setHeroPreview] = useState('')
  const [deleteAllConfirm, setDeleteAllConfirm] = useState(false)
  const [deletingAll, setDeletingAll] = useState(false)

  const fetchBooks = () => {
    setLoading(true)
    axios.get('/api/books')
      .then((res) => setBooks(res.data))
      .catch(() => setBooks(fallbackBooks))
      .finally(() => setLoading(false))
  }

  const fetchBanners = () => {
    axios.get('/api/banners').then((res) => setBanners(res.data)).catch(() => {})
  }

  const fetchHeroImage = () => {
    axios.get('/api/settings').then((res) => {
      if (res.data?.hero_image) setHeroImage(res.data.hero_image)
    }).catch(() => {})
  }

  useEffect(() => { fetchBooks(); fetchBanners(); fetchHeroImage() }, [])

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

  const handleHeroFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setHeroImage(ev.target.result)
      setHeroPreview(ev.target.result)
    }
    reader.readAsDataURL(file)
  }

  const saveHeroImage = async (e) => {
    e.preventDefault()
    if (!heroImage.trim()) return
    setHeroSaving(true)
    try {
      await axios.put('/api/settings', { hero_image: heroImage })
    } catch { /* ignore */ } finally {
      setHeroSaving(false)
    }
  }

  const handleDeleteAll = async () => {
    setDeletingAll(true)
    try {
      const current = await axios.get('/api/books')
      await Promise.all(current.data.map((b) => axios.delete(`/api/books/${b.id}`)))
      fetchBooks()
    } catch {
      setBooks([])
    } finally {
      setDeletingAll(false)
      setDeleteAllConfirm(false)
    }
  }

  const addBanner = async (e) => {
    e.preventDefault()
    if (!bannerForm.img.trim()) return
    setBannerSaving(true)
    try {
      await axios.post('/api/banners', bannerForm)
      fetchBanners()
      setBannerForm(emptyBanner)
    } catch {
      setBanners((prev) => [...prev, { id: Date.now(), ...bannerForm }])
      setBannerForm(emptyBanner)
    } finally {
      setBannerSaving(false)
    }
  }

  const deleteBanner = async (id) => {
    try {
      await axios.delete(`/api/banners/${id}`)
      fetchBanners()
    } catch {
      setBanners((prev) => prev.filter((b) => b.id !== id))
    }
  }

  const openAdd = () => {
    setEditing(null)
    setForm(emptyBook)
    setImagePreview('')
    setModalOpen(true)
  }

  const openEdit = (book) => {
    setEditing(book.id)
    setForm({ title: book.title, author: book.author, price: book.price, stock: book.stock ?? '', category: book.category, description: book.description || '', image: book.image || '' })
    setImagePreview(book.image || '')
    setModalOpen(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) {
        await axios.put(`/api/books/${editing}`, { ...form, price: Number(form.price), stock: form.stock !== '' ? Number(form.stock) : null })
      } else {
        await axios.post('/api/books', { ...form, price: Number(form.price), stock: form.stock !== '' ? Number(form.stock) : null })
      }
      fetchBooks()
      setModalOpen(false)
    } catch {
      if (editing) {
        setBooks((prev) => prev.map((b) => b.id === editing ? { ...b, ...form, price: Number(form.price) } : b))
      } else {
        setBooks((prev) => [...prev, { id: Date.now(), ...form, price: Number(form.price) }])
      }
      setModalOpen(false)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/books/${id}`)
      fetchBooks()
    } catch {
      setBooks((prev) => prev.filter((b) => b.id !== id))
    }
    setDeleteId(null)
  }

  return (
    <main className="min-h-screen">
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">Admin</span>
              <h1 className="text-3xl font-bold text-white mt-1">Manage Books</h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setDeleteAllConfirm(true)} className="border border-red-500/40 text-red-400 hover:bg-red-500/10 text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">Delete All</button>
              <button onClick={openAdd} className="btn-gold">Add Book</button>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="bg-navy border border-white/10 rounded-xl overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10 bg-[#13142A]">
                      <th className="text-left text-muted text-xs font-semibold uppercase tracking-wider px-6 py-4">Image</th>
                      <th className="text-left text-muted text-xs font-semibold uppercase tracking-wider px-6 py-4">Title</th>
                      <th className="text-left text-muted text-xs font-semibold uppercase tracking-wider px-6 py-4">Author</th>
                      <th className="text-left text-muted text-xs font-semibold uppercase tracking-wider px-6 py-4">Category</th>
                      <th className="text-left text-muted text-xs font-semibold uppercase tracking-wider px-6 py-4">Price</th>
                      <th className="text-left text-muted text-xs font-semibold uppercase tracking-wider px-6 py-4">Stock</th>
                      <th className="text-right text-muted text-xs font-semibold uppercase tracking-wider px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.map((book) => (
                      <tr key={book.id} className="border-b border-white/10 last:border-0 hover:bg-[#13142A] transition-colors">
                        <td className="px-6 py-4">
                          {book.image
                            ? <img src={book.image} alt={book.title} className="w-10 h-14 object-cover rounded" />
                            : <div className="w-10 h-14 bg-[#13142A] rounded flex items-center justify-center text-muted text-[10px]">No img</div>
                          }
                        </td>
                        <td className="px-6 py-4 text-white font-medium text-sm">{book.title}</td>
                        <td className="px-6 py-4 text-muted text-sm">{book.author}</td>
                        <td className="px-6 py-4">
                          <span className="text-xs text-gold bg-gold/10 px-2 py-0.5 rounded-full">{book.category}</span>
                        </td>
                        <td className="px-6 py-4 text-white text-sm">₦{Number(book.price).toLocaleString()}</td>
                        <td className="px-6 py-4">
                          {book.stock != null
                            ? <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${ book.stock === 0 ? 'text-red-400 bg-red-400/10' : 'text-green-400 bg-green-400/10'}`}>{book.stock === 0 ? 'Out of stock' : `${book.stock} copies`}</span>
                            : <span className="text-muted text-xs">—</span>
                          }
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button onClick={() => openEdit(book)} className="text-muted hover:text-gold transition-colors text-sm">Edit</button>
                            <button onClick={() => setDeleteId(book.id)} className="text-muted hover:text-red-400 transition-colors text-sm">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Hero Image Management */}
          <div className="mt-12">
            <h2 className="text-white font-bold text-xl mb-6">Hero Section Image</h2>
            <form onSubmit={saveHeroImage} className="bg-navy border border-white/10 rounded-xl p-5 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-40 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-[#13142A] border border-white/10">
                  <img
                    src={heroPreview || heroImage || HERO_PLACEHOLDER}
                    alt="Hero preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <label className="block text-sm text-muted mb-2">Upload Image File</label>
                    <label className="cursor-pointer border-2 border-dashed border-white/10 hover:border-gold/50 rounded-xl p-3 text-center transition-colors block">
                      <input type="file" accept="image/*" className="hidden" onChange={handleHeroFile} />
                      <p className="text-muted text-sm">Click to upload hero image</p>
                      <p className="text-muted text-xs mt-0.5 opacity-60">JPG, PNG, WEBP</p>
                    </label>
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-2">Or paste image URL</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="https://..."
                      value={heroPreview ? '' : heroImage}
                      onChange={(e) => { setHeroImage(e.target.value); setHeroPreview('') }}
                    />
                  </div>
                </div>
              </div>
              <button type="submit" disabled={heroSaving || !heroImage.trim()} className="btn-gold disabled:opacity-60">
                {heroSaving ? 'Saving...' : 'Update Hero Image'}
              </button>
            </form>
          </div>

          {/* Banner Management */}
          <div className="mt-12">
            <h2 className="text-white font-bold text-xl mb-6">Banner Management</h2>
            <form onSubmit={addBanner} className="bg-navy border border-white/10 rounded-xl p-5 mb-6 space-y-4">
              <h3 className="text-white font-semibold">Add Banner</h3>
              <div>
                <label className="block text-sm text-muted mb-2">Image URL</label>
                <input type="url" required className="input-field" placeholder="https://..." value={bannerForm.img}
                  onChange={(e) => setBannerForm({ ...bannerForm, img: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-muted mb-2">Title</label>
                  <input type="text" className="input-field" placeholder="e.g. New Arrivals" value={bannerForm.title}
                    onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2">Subtitle</label>
                  <input type="text" className="input-field" placeholder="e.g. Fresh titles added" value={bannerForm.subtitle}
                    onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })} />
                </div>
              </div>
              <button type="submit" disabled={bannerSaving} className="btn-gold disabled:opacity-60">
                {bannerSaving ? 'Adding...' : 'Add Banner'}
              </button>
            </form>

            {banners.length > 0 && (
              <div className="space-y-3">
                {banners.map((b) => (
                  <div key={b.id} className="bg-navy border border-white/10 rounded-xl p-4 flex items-center gap-4">
                    <img src={b.img} alt={b.title} className="w-20 h-12 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold truncate">{b.title || 'No title'}</p>
                      <p className="text-muted text-xs truncate">{b.subtitle || 'No subtitle'}</p>
                    </div>
                    <button onClick={() => deleteBanner(b.id)} className="text-muted hover:text-red-400 transition-colors text-sm flex-shrink-0">Remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Add/Edit Book Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative w-full max-w-lg bg-navy border border-white/10 rounded-2xl p-6 z-10 max-h-[90vh] overflow-y-auto">
            <h2 className="text-white font-bold text-xl mb-6">{editing ? 'Edit Book' : 'Add New Book'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm text-muted mb-2">Book Cover Image</label>
                <div className="flex items-center gap-4">
                  {imagePreview && (
                    <img src={imagePreview} alt="Preview" className="w-16 object-cover rounded-lg border border-white/10 flex-shrink-0" style={{ height: '88px' }} />
                  )}
                  <label className="flex-1 cursor-pointer border-2 border-dashed border-white/10 hover:border-gold/50 rounded-xl p-4 text-center transition-colors">
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageFile} />
                    <p className="text-muted text-sm">{imagePreview ? 'Click to change image' : 'Click to upload cover image'}</p>
                    <p className="text-muted text-xs mt-1 opacity-60">JPG, PNG, WEBP</p>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">Title</label>
                <input type="text" required className="input-field" value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">Author</label>
                <input type="text" required className="input-field" value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-muted mb-2">Price (₦)</label>
                  <input type="number" required min="0" className="input-field" value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm text-muted mb-2">Category</label>
                  <select className="input-field" value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">Copies in Stock</label>
                <input type="number" min="0" className="input-field" placeholder="e.g. 50" value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-muted mb-2">Description</label>
                <textarea rows={3} className="input-field resize-none" value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline flex-1 text-center">Cancel</button>
                <button type="submit" disabled={saving} className="btn-gold flex-1 text-center disabled:opacity-60">
                  {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete All Confirm Modal */}
      {deleteAllConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDeleteAllConfirm(false)} />
          <div className="relative w-full max-w-sm bg-navy border border-white/10 rounded-2xl p-6 z-10 text-center">
            <h2 className="text-white font-bold text-lg mb-3">Delete All Books?</h2>
            <p className="text-muted text-sm mb-6">This will permanently remove all {books.length} books. This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteAllConfirm(false)} className="btn-outline flex-1 text-center">Cancel</button>
              <button onClick={handleDeleteAll} disabled={deletingAll} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors disabled:opacity-60">
                {deletingAll ? 'Deleting...' : 'Delete All'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative w-full max-w-sm bg-navy border border-white/10 rounded-2xl p-6 z-10 text-center">
            <h2 className="text-white font-bold text-lg mb-3">Delete Book?</h2>
            <p className="text-muted text-sm mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="btn-outline flex-1 text-center">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

const fallbackBooks = [
  { id: 1, title: 'Walking in Divine Purpose', author: 'Pastor Emmanuel', price: 3500, category: 'Teaching' },
  { id: 2, title: 'The Power of Prayer', author: 'Pastor Emmanuel', price: 2500, category: 'Prayer' },
  { id: 3, title: 'Faith That Moves Mountains', author: 'Pastor Emmanuel', price: 3000, category: 'Devotional' },
  { id: 4, title: 'Raising Godly Children', author: 'Pastor Emmanuel', price: 2800, category: 'Children' },
  { id: 5, title: 'Leadership by the Spirit', author: 'Pastor Emmanuel', price: 4000, category: 'Leadership' },
  { id: 6, title: 'The Covenant Life', author: 'Pastor Emmanuel', price: 3200, category: 'Teaching' },
  { id: 7, title: 'Daily Bread Devotional', author: 'CAC Emancipation', price: 1500, category: 'Devotional' },
  { id: 8, title: 'Intercession Manual', author: 'Pastor Emmanuel', price: 2000, category: 'Prayer' },
]
