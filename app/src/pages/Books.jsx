import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import axios from 'axios'

const CATEGORIES = ['All', 'Faith', 'Prayer', 'Purpose', 'Marriage', 'Leadership']

const fallbackBooks = [
  { id: 1, title: 'The Power of Faith',    author: 'Pastor Emmanuel', price: 3500, category: 'Faith',      img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80' },
  { id: 2, title: 'Kingdom Living',        author: 'Pastor Emmanuel', price: 2500, category: 'Purpose',    img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80' },
  { id: 3, title: 'Destined for More',     author: 'Pastor Emmanuel', price: 3000, category: 'Purpose',    img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&q=80' },
  { id: 4, title: 'Prayer Changes Things', author: 'Pastor Emmanuel', price: 2800, category: 'Prayer',     img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80' },
  { id: 5, title: 'Faith Pure Faith',      author: 'Pastor Emmanuel', price: 4000, category: 'Faith',      img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80' },
  { id: 6, title: 'Raising in Purpose',    author: 'Pastor Emmanuel', price: 3200, category: 'Purpose',    img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80' },
  { id: 7, title: 'The Covenant Life',     author: 'Pastor Emmanuel', price: 1500, category: 'Marriage',   img: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&q=80' },
  { id: 8, title: 'Intercession Manual',   author: 'Pastor Emmanuel', price: 2000, category: 'Prayer',     img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80' },
]

export default function Books() {
  const navigate = useNavigate()
  const [books, setBooks]       = useState([])
  const [cart, setCart]         = useState([])
  const [category, setCategory] = useState('All')
  const [search, setSearch]     = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    axios.get('/api/books')
      .then((res) => setBooks(res.data))
      .catch(() => setBooks(fallbackBooks))
      .finally(() => setLoading(false))
  }, [])

  const filtered = books.filter((b) => {
    const matchCat    = category === 'All' || b.category === category
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const addToCart = (book) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === book.id)
      if (existing) return prev.map((i) => i.id === book.id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...book, qty: 1 }]
    })
    setCartOpen(true)
  }

  const updateQty = (id, qty) => {
    if (qty < 1) return setCart((prev) => prev.filter((i) => i.id !== id))
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i))
  }

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <main className="pt-14 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <ScrollReveal animation="fade-up" className="mb-8">
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Resources</p>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <h1 className="text-3xl font-bold text-gray-900">Books &amp; Store</h1>
              <button onClick={() => setCartOpen(true)} className="relative btn-outline flex items-center gap-2">
                Cart
                {cartCount > 0 && (
                  <span className="bg-gold text-bg text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
                )}
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-2">Get life-changing books from our ministry store.</p>
          </div>
        </ScrollReveal>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input type="text" placeholder="Search books or authors..." className="input-field flex-1" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="input-field sm:w-48" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                category === cat ? 'bg-gold text-bg' : 'border border-gray-200 text-gray-500 hover:border-gold/50 hover:text-gray-900'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((book, i) => (
              <ScrollReveal key={book.id} animation="fade-up" delay={i * 50}>
                <div className="group cursor-pointer overflow-hidden rounded-xl border border-gray-200 hover:border-gold/40 hover:shadow-md transition-all duration-200 bg-white flex flex-col">
                  <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                    {book.img ? (
                      <img src={book.img} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-10 h-1 bg-gold rounded-full" />
                      </div>
                    )}
                  </div>
                  <div className="p-3 flex flex-col flex-1">
                    <span className="text-[10px] text-gold bg-gold/10 px-2 py-0.5 rounded-full w-fit mb-1.5">{book.category}</span>
                    <h3 className="text-gray-900 font-semibold text-xs leading-tight mb-1 flex-1">{book.title}</h3>
                    <p className="text-gray-400 text-[10px] mb-2">{book.author}</p>
                    <div className="flex flex-col gap-1.5 mt-auto">
                      <span className="text-gold font-bold text-sm">&#8358;{Number(book.price).toLocaleString()}</span>
                      <button onClick={() => addToCart(book)} className="w-full text-center bg-gold text-bg text-[11px] font-semibold py-1.5 rounded-lg hover:bg-gold-dark transition-colors">Add to Cart</button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20"><p className="text-gray-400">No books found.</p></div>
        )}

        {/* Need Assistance */}
        <ScrollReveal animation="fade-up" className="mt-12">
          <div className="bg-gray-50 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 p-6">
            <div>
              <h3 className="text-gray-900 font-bold mb-1">Need Assistance?</h3>
              <p className="text-gray-500 text-sm">Have a question about a book or order?</p>
            </div>
            <a href="mailto:info@cacemancipation.org" className="btn-gold whitespace-nowrap">Contact Us</a>
          </div>
        </ScrollReveal>
      </div>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-md bg-card border-l border-border flex flex-col h-full">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="text-white font-bold">Your Cart ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)} className="text-muted hover:text-white text-2xl leading-none">&times;</button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <p className="text-muted text-center py-10 text-sm">Your cart is empty</p>
              ) : cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 bg-card-2 rounded-xl p-3 border border-border">
                  <div className="w-10 h-14 bg-bg rounded overflow-hidden flex-shrink-0">
                    {item.img && <img src={item.img} alt={item.title} className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{item.title}</p>
                    <p className="text-gold text-xs font-bold mt-0.5">₦{item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-6 h-6 rounded border border-border text-muted hover:border-gold hover:text-white transition-colors text-xs">-</button>
                    <span className="text-white text-xs w-4 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-6 h-6 rounded border border-border text-muted hover:border-gold hover:text-white transition-colors text-xs">+</button>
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
