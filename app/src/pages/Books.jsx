import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import ScrollReveal from '../components/ScrollReveal'
import { useToast } from '../components/Toast'

const CATEGORIES = ['All', 'Teaching', 'Prayer', 'Devotional', 'Leadership', 'Children']

const fallbackBooks = [
  { id: 1, title: 'Walking in Divine Purpose', author: 'Pastor Emmanuel', price: 3500, category: 'Teaching',    rating: 4.5, ratingCount: 12, img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80' },
  { id: 2, title: 'The Power of Prayer',        author: 'Pastor Emmanuel', price: 2500, category: 'Prayer',     rating: 4.8, ratingCount: 24, img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80' },
  { id: 3, title: 'Faith That Moves Mountains', author: 'Pastor Emmanuel', price: 3000, category: 'Devotional', rating: 4.2, ratingCount: 8,  img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&q=80' },
  { id: 4, title: 'Raising Godly Children',     author: 'Pastor Emmanuel', price: 2800, category: 'Children',   rating: 4.6, ratingCount: 15, img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80' },
  { id: 5, title: 'Leadership by the Spirit',   author: 'Pastor Emmanuel', price: 4000, category: 'Leadership', rating: 4.9, ratingCount: 31, img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80' },
  { id: 6, title: 'The Covenant Life',          author: 'Pastor Emmanuel', price: 3200, category: 'Teaching',   rating: 4.3, ratingCount: 9,  img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80' },
  { id: 7, title: 'Daily Bread Devotional',     author: 'CAC Emancipation', price: 1500, category: 'Devotional', rating: 4.7, ratingCount: 42, img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&q=80' },
  { id: 8, title: 'Intercession Manual',        author: 'Pastor Emmanuel', price: 2000, category: 'Prayer',     rating: 4.4, ratingCount: 18, img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80' },
]

// Skeleton card
function SkeletonCard() {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden animate-pulse">
      <div className="bg-[#1a1b2e]" style={{ aspectRatio: '3/4' }} />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-[#1a1b2e] rounded w-3/4" />
        <div className="h-2 bg-[#1a1b2e] rounded w-1/2" />
        <div className="h-2 bg-[#1a1b2e] rounded w-1/3" />
        <div className="flex justify-between items-center pt-1">
          <div className="h-4 bg-[#1a1b2e] rounded w-16" />
          <div className="w-7 h-7 bg-[#1a1b2e] rounded-lg" />
        </div>
      </div>
    </div>
  )
}

// Banner slider
function BannerSlider({ banners }) {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  const go = (idx) => {
    setCurrent((idx + banners.length) % banners.length)
  }

  useEffect(() => {
    if (banners.length < 2) return
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % banners.length), 4000)
    return () => clearInterval(timerRef.current)
  }, [banners.length])

  if (!banners.length) return null

  return (
    <div className="relative w-full rounded-2xl overflow-hidden mb-8" style={{ height: '160px' }}>
      {banners.map((b, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img src={b.img} alt={b.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(11,12,26,0.85) 0%, rgba(11,12,26,0.3) 100%)' }} />
          <div className="absolute inset-0 flex flex-col justify-center px-6">
            {b.title && <p className="text-white font-bold text-lg leading-tight">{b.title}</p>}
            {b.subtitle && <p className="text-gold text-sm mt-1">{b.subtitle}</p>}
          </div>
        </div>
      ))}
      {banners.length > 1 && (
        <>
          <button onClick={() => go(current - 1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button onClick={() => go(current + 1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {banners.map((_, i) => (
              <button key={i} onClick={() => go(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-gold w-4' : 'bg-white/40'}`} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function Stars({ rating, size = 'sm', interactive = false, onRate }) {
  const [hovered, setHovered] = useState(0)
  const sizeClass = size === 'lg' ? 'w-6 h-6' : size === 'md' ? 'w-4 h-4' : 'w-3 h-3'

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = interactive ? (hovered || rating) >= star : rating >= star
        const half   = !interactive && !filled && rating >= star - 0.5
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRate?.(star)}
            onMouseEnter={() => interactive && setHovered(star)}
            onMouseLeave={() => interactive && setHovered(0)}
            className={`${sizeClass} flex-shrink-0 ${interactive ? 'cursor-pointer' : 'cursor-default'}`}
          >
            <svg viewBox="0 0 24 24" className="w-full h-full">
              {half ? (
                <>
                  <defs>
                    <linearGradient id={`half-${star}`}>
                      <stop offset="50%" stopColor="#F5C842" />
                      <stop offset="50%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                  <path fill={`url(#half-${star})`} stroke="#F5C842" strokeWidth="1.5"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </>
              ) : (
                <path fill={filled ? '#F5C842' : 'none'} stroke="#F5C842" strokeWidth="1.5"
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              )}
            </svg>
          </button>
        )
      })}
    </div>
  )
}

// Rating modal — only shown for purchased books
function RatingModal({ book, onClose, onSubmit }) {
  const [stars, setStars]   = useState(0)
  const [review, setReview] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState('')

  const submit = async () => {
    if (!stars) return setError('Please select a star rating')
    setSaving(true)
    try {
      await onSubmit(book.id, stars, review)
      onClose()
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to save rating')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-sm z-10">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted hover:text-white text-xl leading-none">&times;</button>
        <h3 className="text-white font-bold text-lg mb-1">Rate this Book</h3>
        <p className="text-muted text-sm mb-5">{book.title}</p>

        <div className="flex justify-center mb-5">
          <Stars rating={stars} size="lg" interactive onRate={setStars} />
        </div>

        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Write a short review (optional)..."
          rows={3}
          className="input-field w-full resize-none text-sm mb-4"
        />

        {error && <p className="text-red-400 text-xs mb-3">{error}</p>}

        <button onClick={submit} disabled={saving} className="btn-gold w-full text-center disabled:opacity-60">
          {saving ? 'Saving...' : 'Submit Rating'}
        </button>
      </div>
    </div>
  )
}

// Book detail drawer
function BookDrawer({ book, onClose, onAddToCart, onRate, hasPurchased }) {
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="w-full max-w-sm bg-[#0d0e1f] border-l border-border flex flex-col h-full overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <p className="text-gold text-xs font-semibold uppercase tracking-widest">{book.category}</p>
          <button onClick={onClose} className="text-muted hover:text-white text-2xl leading-none">&times;</button>
        </div>

        {/* Cover */}
        <div className="relative mx-6 mt-6 rounded-2xl overflow-hidden shadow-2xl" style={{ aspectRatio: '3/4' }}>
          {book.img ? (
            <img src={book.img} alt={book.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-[#1a2a6c] flex items-center justify-center">
              <img src="/book.png" alt="book" className="w-16 h-16 object-contain opacity-40" />
            </div>
          )}
          <div className="absolute top-3 right-3 bg-gold text-bg text-xs font-extrabold px-3 py-1 rounded-full">
            ₦{Number(book.price).toLocaleString()}
          </div>
        </div>

        <div className="p-6 flex flex-col gap-4 flex-1">
          <div>
            <h2 className="text-white font-extrabold text-xl leading-tight">{book.title}</h2>
            <p className="text-muted text-sm mt-1">by {book.author}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <Stars rating={book.rating || 0} size="md" />
            <span className="text-gold font-bold text-sm">{book.rating ? book.rating.toFixed(1) : '0.0'}</span>
            <span className="text-muted text-xs">({book.ratingCount || 0} reviews)</span>
          </div>

          {book.description && (
            <p className="text-muted text-sm leading-relaxed">{book.description}</p>
          )}

          <div className="mt-auto space-y-3">
            <button onClick={() => { onAddToCart(book); onClose() }}
              className="btn-gold w-full text-center">
              Add to Cart
            </button>
            {hasPurchased && (
              <button onClick={() => onRate(book)}
                className="btn-ghost w-full text-center text-sm">
                Rate this Book
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Books() {
  const navigate = useNavigate()
  const toast = useToast()
  const [books, setBooks]           = useState([])
  const [cart, setCart]             = useState([])
  const [category, setCategory]     = useState('All')
  const [search, setSearch]         = useState('')
  const [cartOpen, setCartOpen]     = useState(false)
  const [loading, setLoading]       = useState(true)
  const [selectedBook, setSelected] = useState(null)
  const [ratingBook, setRatingBook] = useState(null)
  const [purchasedIds, setPurchasedIds] = useState(new Set())
  const [banners, setBanners]       = useState([
    { img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80', title: 'New Arrivals', subtitle: 'Fresh titles added to the store' },
    { img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&q=80', title: 'Ministry Resources', subtitle: 'Books to grow your faith' },
  ])

  useEffect(() => {
    axios.get('/api/books')
      .then((res) => setBooks(res.data))
      .catch(() => setBooks(fallbackBooks))
      .finally(() => setLoading(false))

    axios.get('/api/orders')
      .then((res) => {
        const ids = new Set()
        res.data.forEach((order) => order.items?.forEach((item) => ids.add(item.id)))
        setPurchasedIds(ids)
      })
      .catch(() => {})

    axios.get('/api/banners')
      .then((res) => { if (res.data?.length) setBanners(res.data) })
      .catch(() => {})
  }, [])

  const filtered = books.filter((b) => {
    const matchCat    = category === 'All' || b.category === category
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
                        b.author.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const addToCart = (book) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === book.id)
      if (existing) return prev.map((i) => i.id === book.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...book, qty: 1 }]
    })
    toast(`${book.title} added to cart`, 'success')
    setCartOpen(true)
  }

  const updateQty = (id, qty) => {
    if (qty < 1) return setCart((prev) => prev.filter((i) => i.id !== id))
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i))
  }

  const submitRating = async (bookId, stars, review) => {
    const res = await axios.post(`/api/books/${bookId}/rate`, { stars, review })
    setBooks((prev) => prev.map((b) =>
      b.id === bookId ? { ...b, rating: res.data.avg, ratingCount: res.data.count } : b
    ))
  }

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  // Featured = highest rated
  const featured = [...books].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4)

  return (
    <main className="pt-14 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <ScrollReveal animation="fade-up" className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Ministry Store</p>
              <h1 className="text-2xl font-extrabold text-white">Books</h1>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/my-orders"
                className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2 text-white text-sm font-medium hover:border-gold/40 transition-colors">
                <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                My Orders
              </Link>
              <button onClick={() => setCartOpen(true)}
                className="relative flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2 text-white text-sm font-medium hover:border-gold/40 transition-colors">
                <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Cart
                {cartCount > 0 && (
                  <span className="bg-gold text-bg text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Banner */}
        <BannerSlider banners={banners} />

        {/* Search */}
        <ScrollReveal animation="fade-up" className="mb-5">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search books or authors..."
              className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-muted focus:outline-none focus:border-gold/50 transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </ScrollReveal>

        {/* Category pills */}
        <ScrollReveal animation="fade-up" className="mb-7">
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                  category === cat
                    ? 'bg-gold text-bg'
                    : 'bg-card border border-border text-muted hover:border-gold/40 hover:text-white'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Featured row — horizontal scroll */}
        {!loading && category === 'All' && !search && (
          <ScrollReveal animation="fade-up" className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <p className="text-white font-bold text-sm">Top Rated</p>
              <span className="text-muted text-xs">Highest rated by readers</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
              {featured.map((book) => (
                <button key={book.id} onClick={() => setSelected(book)}
                  className="flex-shrink-0 w-32 group text-left">
                  <div className="relative rounded-xl overflow-hidden mb-2" style={{ aspectRatio: '3/4' }}>
                    {book.img ? (
                      <img src={book.img} alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full bg-[#1a2a6c]" />
                    )}
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C1A]/80 via-transparent to-transparent" />
                    {/* Rating badge */}
                    {book.rating > 0 && (
                      <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/60 rounded-full px-2 py-0.5">
                        <svg className="w-2.5 h-2.5 text-gold" fill="#F5C842" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span className="text-white text-[10px] font-bold">{book.rating.toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-white text-xs font-semibold leading-tight truncate">{book.title}</p>
                  <p className="text-gold text-xs font-bold mt-0.5">₦{Number(book.price).toLocaleString()}</p>
                </button>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Main grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <>
            <p className="text-muted text-xs mb-4">{filtered.length} book{filtered.length !== 1 ? 's' : ''}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((book, i) => (
                <ScrollReveal key={book.id} animation="fade-up" delay={i * 40}>
                  <div
                    onClick={() => setSelected(book)}
                    className="group cursor-pointer bg-card border border-border rounded-2xl overflow-hidden hover:border-gold/40 hover:shadow-xl hover:shadow-gold/5 transition-all duration-300"
                  >
                    {/* Cover */}
                    <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                      {book.img ? (
                        <img src={book.img} alt={book.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full bg-[#1a2a6c] flex items-center justify-center">
                          <img src="/book.png" alt="book" className="w-12 h-12 object-contain opacity-40" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#13142A]/90 via-transparent to-transparent" />
                      {/* Category pill */}
                      <div className="absolute top-2 left-2">
                        <span className="text-[9px] font-bold text-gold bg-black/60 px-2 py-0.5 rounded-full">
                          {book.category}
                        </span>
                      </div>
                      {/* Purchased badge */}
                      {purchasedIds.has(book.id) && (
                        <div className="absolute top-2 right-2">
                          <div className="w-5 h-5 rounded-full bg-gold flex items-center justify-center">
                            <svg className="w-3 h-3 text-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-3">
                      <h3 className="text-white font-semibold text-xs leading-tight mb-0.5 line-clamp-2">{book.title}</h3>
                      <p className="text-muted text-[10px] mb-2">{book.author}</p>

                      {/* Stars + count */}
                      <div className="flex items-center gap-1 mb-3">
                        <Stars rating={book.rating || 0} size="sm" />
                        <span className="text-muted text-[10px]">({book.ratingCount || 0})</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-gold font-extrabold text-sm">₦{Number(book.price).toLocaleString()}</span>
                        <button
                          onClick={(e) => { e.stopPropagation(); addToCart(book) }}
                          className="w-7 h-7 rounded-lg bg-gold flex items-center justify-center hover:bg-gold/80 transition-colors flex-shrink-0"
                        >
                          <svg className="w-3.5 h-3.5 text-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted text-sm">No books found for "{search || category}"</p>
          </div>
        )}
      </div>

      {/* Book detail drawer */}
      {selectedBook && (
        <BookDrawer
          book={selectedBook}
          onClose={() => setSelected(null)}
          onAddToCart={addToCart}
          onRate={(book) => { setSelected(null); setRatingBook(book) }}
          hasPurchased={purchasedIds.has(selectedBook.id)}
        />
      )}

      {/* Rating modal */}
      {ratingBook && (
        <RatingModal
          book={ratingBook}
          onClose={() => setRatingBook(null)}
          onSubmit={submitRating}
        />
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-md bg-card border-l border-border flex flex-col h-full">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="text-white font-bold">Cart ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)} className="text-muted hover:text-white text-2xl leading-none">&times;</button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <p className="text-muted text-center py-10 text-sm">Your cart is empty</p>
              ) : cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 bg-[#0d0e1f] rounded-xl p-3 border border-border">
                  <div className="w-10 h-14 bg-bg rounded overflow-hidden flex-shrink-0">
                    {item.img && <img src={item.img} alt={item.title} className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{item.title}</p>
                    <p className="text-gold text-xs font-bold mt-0.5">₦{item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-6 h-6 rounded border border-border text-muted hover:border-gold hover:text-white transition-colors text-xs">
                      -
                    </button>
                    <span className="text-white text-xs w-4 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-6 h-6 rounded border border-border text-muted hover:border-gold hover:text-white transition-colors text-xs">
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-border">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted text-sm">Total</span>
                  <span className="text-white font-bold text-lg">₦{cartTotal.toLocaleString()}</span>
                </div>
                <button onClick={() => navigate('/checkout', { state: { cart } })} className="btn-gold w-full text-center">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
