import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ScrollReveal from '../components/ScrollReveal'
import axios from 'axios'

const CATEGORIES = ['All', 'Devotional', 'Teaching', 'Prayer', 'Leadership', 'Children']

export default function Books() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [books, setBooks] = useState([])
  const [cart, setCart] = useState([])
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/books')
      .then((res) => setBooks(res.data))
      .catch(() => setBooks(fallbackBooks))
      .finally(() => setLoading(false))
  }, [])

  const filtered = books.filter((b) => {
    const matchCat = category === 'All' || b.category === category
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
    setCartOpen(true)
  }

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id))

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id)
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i))
  }

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  const handleCheckout = () => {
    navigate('/checkout', { state: { cart } })
  }

  return (
    <main className="pt-16 min-h-screen">
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Resources</span>
            <h1 className="section-title mt-3">Books & Store</h1>
            <div className="gold-line mx-auto" />
            <p className="text-muted mt-4 max-w-xl mx-auto">
              Equip yourself with spirit-filled resources from our ministry.
            </p>
          </ScrollReveal>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <input
              type="text"
              placeholder="Search books or authors..."
              className="input-field flex-1"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              onClick={() => setCartOpen(true)}
              className="relative btn-outline flex items-center gap-2 whitespace-nowrap"
            >
              Cart
              {cartCount > 0 && (
                <span className="bg-gold text-bg text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex gap-2 flex-wrap mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  category === cat
                    ? 'bg-gold text-bg'
                    : 'border border-border text-muted hover:border-gold/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((book, i) => (
                <ScrollReveal key={book.id} animation="fade-up" delay={i * 60}>
                  <div className="card group hover:border-gold/40 transition-all duration-300 flex flex-col h-full">
                    <div className="w-full aspect-[3/4] bg-bg rounded-lg mb-4 flex items-center justify-center border border-border overflow-hidden">
                      {book.cover ? (
                        <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-center px-4">
                          <div className="w-12 h-1 bg-gold rounded-full mx-auto mb-3" />
                          <p className="text-white text-xs font-semibold leading-tight">{book.title}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col">
                      <span className="text-xs text-gold bg-gold/10 px-2 py-0.5 rounded-full w-fit mb-2">{book.category}</span>
                      <h3 className="text-white font-semibold text-sm leading-tight mb-1">{book.title}</h3>
                      <p className="text-muted text-xs mb-3">{book.author}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="text-gold font-bold">₦{book.price.toLocaleString()}</span>
                        <button
                          onClick={() => addToCart(book)}
                          className="text-xs btn-gold py-1.5 px-3"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted">No books found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-md bg-card border-l border-border flex flex-col h-full overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-white font-bold text-lg">Your Cart ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)} className="text-muted hover:text-white text-2xl leading-none">&times;</button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <p className="text-muted text-center py-10">Your cart is empty</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 bg-bg rounded-xl p-4 border border-border">
                    <div className="w-12 h-16 bg-card rounded flex items-center justify-center flex-shrink-0 border border-border">
                      <div className="w-6 h-0.5 bg-gold rounded-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{item.title}</p>
                      <p className="text-gold text-sm font-bold mt-0.5">₦{item.price.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-7 rounded-full border border-border text-muted hover:border-gold hover:text-white transition-colors text-sm">-</button>
                      <span className="text-white text-sm w-4 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 rounded-full border border-border text-muted hover:border-gold hover:text-white transition-colors text-sm">+</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-border">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-muted">Total</span>
                  <span className="text-white font-bold text-xl">₦{cartTotal.toLocaleString()}</span>
                </div>
                <button onClick={handleCheckout} className="btn-gold w-full text-center">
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
