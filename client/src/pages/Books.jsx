import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import ScrollReveal from '../components/ScrollReveal'

const FALLBACK_BOOKS = [
  { id: 1, title: 'The Power of Faith', author: 'Pastor Emmanuel', price: 2500, category: 'Faith', description: 'A deep dive into the principles of faith that move mountains.' },
  { id: 2, title: 'Walking in Purpose', author: 'Pastor Emmanuel', price: 3000, category: 'Purpose', description: 'Discover and walk in the divine purpose God has for your life.' },
  { id: 3, title: 'Covenant Secrets', author: 'Pastor Emmanuel', price: 2000, category: 'Covenant', description: 'Understanding the power of covenant relationships with God.' },
  { id: 4, title: 'Prayers That Work', author: 'Pastor Emmanuel', price: 1500, category: 'Prayer', description: 'Practical guide to effective and fervent prayer.' },
  { id: 5, title: 'Grace for the Race', author: 'Pastor Emmanuel', price: 2800, category: 'Grace', description: 'How to access and sustain the grace needed to finish strong.' },
  { id: 6, title: 'Kingdom Finances', author: 'Pastor Emmanuel', price: 3500, category: 'Finance', description: 'Biblical principles for financial freedom and stewardship.' },
]

export default function Books() {
  const { user } = useAuth()
  const [books, setBooks] = useState(FALLBACK_BOOKS)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    axios.get('/api/books').then(res => setBooks(res.data)).catch(() => setBooks(FALLBACK_BOOKS))
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem('cac_cart')
    if (stored) setCart(JSON.parse(stored))
  }, [])

  const saveCart = (updated) => {
    setCart(updated)
    localStorage.setItem('cac_cart', JSON.stringify(updated))
  }

  const addToCart = (book) => {
    const existing = cart.find(i => i.id === book.id)
    if (existing) {
      saveCart(cart.map(i => i.id === book.id ? { ...i, qty: i.qty + 1 } : i))
    } else {
      saveCart([...cart, { ...book, qty: 1 }])
    }
  }

  const removeFromCart = (id) => saveCart(cart.filter(i => i.id !== id))

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase()) ||
    b.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="pt-16 overflow-hidden">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal animation="fade-up" className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Resources</span>
            <h1 className="section-title mt-3">Books and Store</h1>
            <div className="gold-line mx-auto" />
            <p className="text-muted mt-4 max-w-xl mx-auto">
              Equip yourself with anointed resources to grow in faith and purpose.
            </p>
          </ScrollReveal>

          {!user && (
            <ScrollReveal animation="scale-up" className="mb-10">
              <div className="max-w-2xl mx-auto card border-gold/30 text-center py-8">
                <p className="text-white font-semibold mb-2">Sign in to purchase books</p>
                <p className="text-muted text-sm mb-6">Create an account or sign in to add items to your cart and checkout.</p>
                <div className="flex gap-3 justify-center">
                  <Link to="/signin" className="btn-gold">Sign In</Link>
                  <Link to="/create-account" className="btn-outline">Create Account</Link>
                </div>
              </div>
            </ScrollReveal>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <input
              type="text"
              placeholder="Search books..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field max-w-sm"
            />
            {user && (
              <button onClick={() => setCartOpen(true)} className="relative btn-outline flex items-center gap-2">
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-gold text-bg text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((book, i) => (
              <ScrollReveal key={book.id} animation="fade-up" delay={i * 70}>
                <div className="card group hover:border-gold/40 transition-all duration-300 flex flex-col h-full">
                  <div className="w-full aspect-[3/4] bg-bg rounded-lg mb-4 flex items-center justify-center border border-border overflow-hidden">
                    <div className="text-center p-6">
                      <div className="w-16 h-1 bg-gold rounded-full mx-auto mb-3" />
                      <p className="text-white font-bold text-sm leading-tight">{book.title}</p>
                      <p className="text-muted text-xs mt-2">{book.author}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gold bg-gold/10 px-2 py-0.5 rounded-full self-start mb-2">{book.category}</span>
                  <h3 className="text-white font-semibold mb-1">{book.title}</h3>
                  <p className="text-muted text-sm leading-relaxed flex-1">{book.description}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <span className="text-gold font-bold text-lg">₦{book.price.toLocaleString()}</span>
                    {user ? (
                      <button onClick={() => addToCart(book)} className="btn-gold py-2 px-4 text-sm">Add to Cart</button>
                    ) : (
                      <Link to="/signin" className="btn-outline py-2 px-4 text-sm">Sign In to Buy</Link>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setCartOpen(false)} />
          <div className="w-full max-w-md bg-card border-l border-border flex flex-col h-full overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-white font-bold text-lg">Your Cart</h2>
              <button onClick={() => setCartOpen(false)} className="text-muted hover:text-white transition-colors text-xl">✕</button>
            </div>
            {cart.length === 0 ? (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-muted">Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className="flex-1 p-6 space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between gap-4 p-4 bg-bg rounded-lg border border-border">
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium text-sm truncate">{item.title}</p>
                        <p className="text-muted text-xs mt-0.5">Qty: {item.qty}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-gold font-semibold text-sm">₦{(item.price * item.qty).toLocaleString()}</span>
                        <button onClick={() => removeFromCart(item.id)} className="text-muted hover:text-red-400 transition-colors text-sm">✕</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-6 border-t border-border">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-muted">Total</span>
                    <span className="text-gold font-bold text-xl">₦{cartTotal.toLocaleString()}</span>
                  </div>
                  <Link to="/checkout" state={{ cart }} onClick={() => setCartOpen(false)} className="btn-gold w-full text-center block">
                    Proceed to Checkout
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
